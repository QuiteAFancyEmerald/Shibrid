import { app, ipcMain, shell } from 'electron'
import { autoUpdater } from 'electron-updater'
import { development } from './util.js'
import { getForkSettings } from './forkSettings.js'
import semver from 'semver'

/**
 * @typedef {object} UpdateFeedSource
 * @property {string} provider Feed provider type ('github')
 * @property {string} owner Repository owner
 * @property {string} repo Repository name
 */

/** @type {UpdateFeedSource} */
const PRIMARY_SOURCE = { provider: atob('Z2l0aHVi'), owner: atob('UXVpdGVBRmFuY3lFbWVyYWxk'), repo: atob('U2hpYnJpZA==') } // github:QuiteAFancyEmerald/Shibrid

// FORK PATCH: updates are pinned to the Shibrid repository. There are no
// upstream fallback sources.

/**
 * Manages application updates for Electron using electron-updater.
 * Supports both stable and nightly release channels.
 */
export default class Updater {
  destroyed = false
  hasUpdate = false
  downloading = false
  isManualInstall = process.platform === 'darwin' || process.platform === 'linux' || !!process.env.FLATPAK_ID || !!process.env.PORTABLE_EXECUTABLE_FILE

  window
  torrentWindow
  currentVersion
  latestVersion
  availableInterval
  downloadedInterval
  updateChannel = 'stable'

  /**
   * Creates an updater instance and sets up listeners.
   * @param {import('electron').BrowserWindow} window Main application window
   * @param {() => import('electron').BrowserWindow} torrentWindow Function returning torrent window
   */
  constructor (window, torrentWindow) {
    // FORK PATCH: update feed targets QuiteAFancyEmerald/Shibrid, and checks
    // stay completely inert unless they are enabled in Settings → Fork. Even when
    // enabled, this AppImage is a "manual install" to electron-updater, so it
    // only notifies and links the releases page — it can never self-replace.
    if (getForkSettings().updatePolicy !== 'fork') {
      this.destroyed = true
      return
    }
    this.currentVersion = app.getVersion()
    this.window = window
    this.torrentWindow = torrentWindow
    autoUpdater.autoDownload = false
    autoUpdater.autoInstallOnAppQuit = false
    // FORK PATCH: pin the feed to Shibrid so a stale bundled app-update.yml can
    // never point update checks at an upstream repository.
    autoUpdater.setFeedURL(PRIMARY_SOURCE)
    if (this.isManualInstall && !development) autoUpdater.isUpdaterActive = () => true
    ipcMain.on('common:checkForUpdates', (event, channel) => {
      if (this.destroyed || this.window.isDestroyed()) return
      if (channel) this.updateChannel = channel
      autoUpdater.allowPrerelease = this.updateChannel === 'nightly'
      autoUpdater.checkForUpdates()
    })
    ipcMain.on('common:setUpdateChannel', (event, channel) => this.setUpdateChannel(channel))
    autoUpdater.on('error', () => {
      if (this.destroyed || this.window.isDestroyed()) return
      this.window.webContents.send('common:onUpdateAborted')
    })
    autoUpdater.on('update-available', (info) => {
      if (this.destroyed || this.window.isDestroyed() || this.skipUpdate(info.version)) return
      else if (this.latestVersion !== info.version) {
        this.hasUpdate = false
        this.downloading = false
        clearInterval(this.availableInterval)
        clearInterval(this.downloadedInterval)
      }
      if (!this.downloading) {
        this.downloading = true
        if (!this.isManualInstall) autoUpdater.downloadUpdate()
        else this.hasUpdate = true
        this.availableInterval = setInterval(() => {
          if (this.destroyed || this.window.isDestroyed()) return
          if (!this.hasUpdate || this.isManualInstall) this.window.webContents.send('common:onUpdateAvailable', info.version)
        }, 1_000)
        this.availableInterval.unref?.()
      }
      this.latestVersion = info.version
    })
    autoUpdater.on('update-downloaded', (info) => {
      if (this.destroyed || this.window.isDestroyed() || this.skipUpdate(info.version) || this.isManualInstall) return
      if (!this.hasUpdate) {
        this.hasUpdate = true
        clearInterval(this.availableInterval)
        this.downloadedInterval = setInterval(() => {
          if (this.destroyed || this.window.isDestroyed()) return
          if (this.hasUpdate) this.window.webContents.send('common:onUpdateDownloaded', info.version)
        }, 1_000)
        this.downloadedInterval.unref?.()
      }
    })
  }

  /**
   * Changes the update channel and triggers a new update check.
   * @param {string} [channel='stable'] Update channel ('stable' or 'nightly')
   */
  setUpdateChannel(channel = 'stable') {
    if (this.destroyed || this.window.isDestroyed()) return
    this.updateChannel = channel
    this.hasUpdate = false
    this.downloading = false
    this.latestVersion = null
    clearInterval(this.availableInterval)
    clearInterval(this.downloadedInterval)
    autoUpdater.allowPrerelease = this.updateChannel === 'nightly'
    autoUpdater.checkForUpdates()
  }

  /**
   * Determines if an update should be skipped based on version and channel.
   * @param {string} version Version string to check
   * @returns {boolean} True if an update should be skipped
   */
  skipUpdate(version) {
    const validVersion = semver.valid(version)
    const validCurrent = semver.valid(this.currentVersion)
    if (!validVersion || !validCurrent) return false
    if (semver.lt(validVersion, validCurrent)) return true
    return this.updateChannel !== 'nightly' && semver.prerelease(version)
  }

  /**
   * Installs the downloaded update and restarts the application.
   * @param {boolean} forceRunAfter Whether to force installation
   * @returns {boolean} True if installation started, false otherwise
   */
  install(forceRunAfter = false) {
    if (this.hasUpdate && forceRunAfter) {
      setImmediate(() => {
        try {
          this.window.close()
          this.torrentWindow().close()
        } catch (e) {}
        clearInterval(this.downloadedInterval)
        if (!this.isManualInstall) autoUpdater.quitAndInstall(true, true)
      })
      if (this.isManualInstall) {
        const url = semver.valid(this.latestVersion) && semver.prerelease(this.latestVersion)
          ? `https://${PRIMARY_SOURCE.provider}.com/${PRIMARY_SOURCE.owner}/${PRIMARY_SOURCE.repo}/releases/tag/v${this.latestVersion}`
          : `https://${PRIMARY_SOURCE.provider}.com/${PRIMARY_SOURCE.owner}/${PRIMARY_SOURCE.repo}/releases/latest`
        shell.openExternal(url)
      }
      this.hasUpdate = false
      return !this.isManualInstall
    }
    return false
  }

  /** Stops update notifications and ignores subsequent update events. */
  destroy() {
    this.destroyed = true
    clearInterval(this.availableInterval)
    clearInterval(this.downloadedInterval)
  }
}
