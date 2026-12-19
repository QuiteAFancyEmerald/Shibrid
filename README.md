# Shibrid

A personal, hardened local build of [Shiru](https://github.com/RockinChaos/Shiru), focused on
incredibly fast, private Debrid playback and based on the debrid architecture from
[gabrieljcodes' PR #185](https://github.com/RockinChaos/Shiru/pull/185)
(`feat/debrid-and-hayase-v2`).

<p align="center">
  <a href="#installation"><img alt="Install Linux x64" src="https://img.shields.io/badge/Install-Linux_x64_AppImage-2ea44f?logo=gnu-bash&logoColor=white"></a>
  <a href="#build"><img alt="Build from source" src="https://img.shields.io/badge/Build-from_source-blue?logo=github&logoColor=white"></a>
  <img alt="Platform" src="https://img.shields.io/badge/Platform-Linux_x64_only-crimson?logo=linux&logoColor=white">
</p>

<p align="center">
  <strong>Built for incredibly fast performance — instant Debrid cache checks, direct provider streams, and no P2P stalls in Always Debrid mode.</strong>
</p>

This fork tracks upstream Shiru and adds the fork-specific changes below. Linux x64 AppImage is the only supported build target; Windows, macOS, and Android builds are not provided or supported.

This repository hosts no content and provides no media. It is a modified client for
an upstream GPLv3 project; you configure it with your own accounts and you are
responsible for what you watch with it.

---

## Installation

Prebuilt AppImages are published to this repository's
[**Releases** page](https://github.com/QuiteAFancyEmerald/Shibrid/releases) —
nothing is committed to the repository tree.

### Option A — prebuilt binary from GitHub Releases

1. Download the latest AppImage from the
   [Releases page](https://github.com/QuiteAFancyEmerald/Shibrid/releases/latest).
2. Install and run:
   ```bash
   mkdir -p ~/.local/bin
   install -m 0755 ~/Downloads/linux-shibrid-*.AppImage ~/.local/bin/
   ~/.local/bin/linux-shibrid-*.AppImage
   ```

<a id="build"></a>
### Option B — build from source

Requirements: Node 24+, pnpm 12.17.0.

```bash
git clone https://github.com/QuiteAFancyEmerald/Shibrid.git
cd Shibrid/electron
pnpm install --frozen-lockfile
pnpm run build
mkdir -p ~/.local/bin
install -m 0755 dist/linux-shibrid-*.AppImage ~/.local/bin/
```

On CachyOS, `scripts/build-cachyos.sh` in the repository root builds an
additionally optimized variant instead (pinned to the build CPU; local use only).

### Changes

- **Debrid providers** — TorBox (from PR #185), plus AllDebrid and Real-Debrid, with per-provider API keys, account verification, instant cache badges, and cached-release prioritization.
- **Playback modes** — Smart (cached Debrid first, P2P fallback), Always Debrid (uncached torrents are added to the provider cloud; P2P is blocked), and Manual (cache badges only).
- **Debrid-only safety** — In Always Debrid mode the WebTorrent worker is created without DHT, uTP, PEX, or NAT mapping and rejects P2P additions. Background staging and torrent session restore are disabled, Debrid API/stream responses use `no-store` caching, and streams play through a local range proxy.
- **Mullvad network gate** — Refuses to start unless the default route exits through a Mullvad tunnel or a Tailscale exit node, and closes if that path is lost. Toggle it in **Settings → Fork**; `SHIRU_FORK_NO_GUARD=1` is a one-launch escape hatch.
- **Fork settings** — A dedicated **Settings → Fork** tab persists the network gate and update-check policy in `fork-settings.json`.
- **Updates** — Off by default. When enabled, the app checks only the [Shibrid releases feed](https://github.com/QuiteAFancyEmerald/Shibrid/releases) and shows a notification linking to it; there are no upstream fallbacks and no self-install.
- **Linux-only build** — The app refuses to start on non-Linux platforms, and Windows/macOS/Android packaging targets are removed. Output is a Linux x64 AppImage.
- **Build and release tooling** — GitHub Actions builds/publishes AppImages to Shibrid Releases and runs lint/typecheck/Svelte checks; `scripts/build-cachyos.sh` produces a locally tuned variant.

## Performance

Shibrid is tuned for incredibly fast playback:

- **Instant cache checks** — Debrid availability is queried while you browse, so cached releases are marked before you click.
- **Direct Debrid streaming** — cached files stream from your provider through a local range proxy at provider speed instead of waiting for peers.
- **No P2P stalls in Always Debrid mode** — uncached torrents are submitted to your provider cloud while the local WebTorrent client is created swarm-dead, with no DHT, uTP, PEX, or NAT overhead.
- **Responsive UI** — torrent metadata, cache checks, and transfers run in a separate worker, keeping the interface responsive during playback.

## Updates

Update checks are disabled by default. When enabled in **Settings → Fork**, the app
checks only the [Shibrid releases feed](https://github.com/QuiteAFancyEmerald/Shibrid/releases)
and shows a notification with a link to the release; it never downloads or installs an update.

## Build notes

- Linux x64 AppImage is the only supported target.
- glibc floor ≈ 2.25 (runs on any modern distro; verified symbol levels).
- `scripts/build-cachyos.sh` produces a locally tuned variant on CachyOS/Arch hosts
  (`-march=native` + LTO; do not distribute that variant).

## Attribution

- Upstream project: [RockinChaos/Shiru](https://github.com/RockinChaos/Shiru) — GPLv3.
- Feature base: [gabrieljcodes/Shiru](https://github.com/gabrieljcodes/Shiru) / [PR #185](https://github.com/RockinChaos/Shiru/pull/185).

Like upstream, this fork is a media *client*: it hosts, distributes, and provides no
media, and playback is limited to files and accounts the user supplies.
