import 'quartermoon/css/quartermoon-variables.css'
import '@fontsource-variable/nunito'
import { cache, cacheReady, migrationStatus } from '@/modules/cache.js'
import { SUPPORTS } from '@/modules/support.js'
import { version } from '@/modules/appInfo.js'
import { COMMON, ELECTRON } from '@/modules/bridge.js'
import '@/css.css'
import '@/themes.css'
import '@/typography.css'

let splash
if (!SUPPORTS.isAndroid && await COMMON.isWindowVisible()) {
  const { default: Splash } = await import('./Splash.svelte')
  splash = new Splash({ target: document.body })
}

let migration = null
let migrationReady
const unsubscribe = migrationStatus.subscribe(value => {
  if (value !== null && !migrationReady) {
    migrationReady = import('./Migration.svelte').then(({ default: Migration }) => {
      migration = new Migration({ target: document.body })
    })
  }
})

await cacheReady()
await migrationReady
const [{ settings }, { debounce }] = await Promise.all([
  import('@/modules/settings.js'),
  import('@/modules/util.js')
])
const debounceRPC = debounce(state => ELECTRON.setDiscordRPC(state), 100)
settings.subscribe(value => debounceRPC(value.enableRPC))
version.set(await COMMON.getAppVersion())
ELECTRON.onFlushCache(async () => {
  try {
    await cache.flush()
  } finally {
    ELECTRON.cacheFlushed()
  }
})

unsubscribe()
const target = migration ?? splash
if (target) {
  target.$set({ done: true })
  setTimeout(() => target.$destroy(), 900).unref?.()
}

const { default: App } = await import('./App.svelte')
new App({ target: document.body })