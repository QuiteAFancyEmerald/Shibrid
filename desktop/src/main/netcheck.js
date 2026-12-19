/**
 * Network compliance detection for the Linux Shibrid build.
 *
 * FORK PATCH: the app is only allowed to run while the machine's default
 * route genuinely exits through Mullvad. This can be a Tailscale exit node
 * (policy table on Linux) or the Mullvad app / another Mullvad-style tunnel.
 * A running tailnet without an exit node is NOT compliant, because internet
 * traffic would leave through the physical connection.
 *
 * This module is intentionally Electron-free so its logic can be tested
 * with plain node.
 */
import { execFile } from 'node:child_process'

const TUNNEL_INTERFACE_PREFIX = /^(mullvad|wg|tun|tailscale)/i

function sh(command, args) {
  return new Promise(resolve => {
    execFile(command, args, { timeout: 5000 }, (error, stdout) => resolve({ error, stdout }))
  })
}

async function commandExists(command) {
  const { error, stdout } = await sh('which', [command])
  return !error && String(stdout).trim().length > 0
}

/**
 * The interface carrying the default route.
 * Returns null when undetectable, in which case the caller relies on CLI checks.
 */
async function defaultRouteDevice() {
  const { error, stdout } = await sh('ip', ['route', 'show', 'default'])
  if (error) return null
  for (const match of String(stdout).matchAll(/\bdev\s+(\S+)/g)) {
    if (match[1]) return match[1]
  }
  return null
}

/**
 * Mullvad compliance: the Mullvad daemon reports a connected tunnel, or the
 * default route exits through a tunnel interface (mullvad-tun0/wg0/tunX or
 * tailscale0 with an active exit node).
 */
export async function mullvadExitActive() {
  if (await commandExists('mullvad')) {
    const { error, stdout } = await sh('mullvad', ['status'])
    if (!error && /^Connected/i.test(String(stdout).split('\n')[0].trim())) return true
    // Disconnected, Connecting, and Blocked must not short-circuit to false.
    // The Mullvad daemon can sit idle while a Tailscale exit node carries traffic.
  }
  // Modern Tailscale installs exit-node routing as a policy table
  // (rule "lookup 52" plus "default dev tailscale0" in table 52) while the
  // main table keeps the physical default. Check the policy table first.
  const policyTable = await sh('ip', ['route', 'show', 'table', '52'])
  if (!policyTable.error && /^\s*default\b/m.test(String(policyTable.stdout))) return true
  const device = await defaultRouteDevice()
  return Boolean(device && TUNNEL_INTERFACE_PREFIX.test(device))
}

export async function isCompliant() {
  let exitDevice = null

  // 1) Mullvad daemon explicitly connected (Mullvad app tunnel or CLI).
  if (await commandExists('mullvad')) {
    const { error, stdout } = await sh('mullvad', ['status'])
    if (!error && /^Connected/i.test(String(stdout).split('\n')[0].trim())) exitDevice = 'mullvad'
  }

  // 2) Tailscale exit node through the policy table.
  if (!exitDevice) {
    const policyTable = await sh('ip', ['route', 'show', 'table', '52'])
    if (!policyTable.error) {
      const match = /^\s*default\s+dev\s+(\S+)/m.exec(String(policyTable.stdout))
      if (match) exitDevice = match[1]
    }
  }

  // 3) Classic fallbacks: older Tailscale builds, wg-quick tunnels, and the
  // Mullvad app tunnel.
  if (!exitDevice) {
    const device = await defaultRouteDevice()
    if (device && TUNNEL_INTERFACE_PREFIX.test(device)) exitDevice = device
  }

  return { compliant: Boolean(exitDevice), exitDevice }
}
