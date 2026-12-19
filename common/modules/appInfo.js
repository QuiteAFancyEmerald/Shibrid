import { writable } from 'simple-store-svelte'

/** Current application version, populated after the desktop bridge responds. */
export const version = writable('1.0.0')

/** Human-readable platform names used by the settings UI. */
export const platformMap = {
  linux: 'Linux'
}
