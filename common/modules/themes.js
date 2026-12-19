import { writable } from 'simple-store-svelte'
import { settings } from '@/modules/settings.js'

const style = document.createElement('style')
style.id = 'customThemes'
document.head.append(style)

export const variables = writable(settings.value.customCSS || '')

variables.subscribe(value => {
  setScale()
  setStyle(value)
})

export function setStyle(value) {
  settings.update(s => ({ ...s, customCSS: value ?? s.customCSS }))
  document.documentElement.setAttribute('data-theme', settings.value.presetTheme)
  document.querySelector('meta[name="theme-color"]').setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--theme-color').trim())
  style.textContent = `:root[data-theme='${settings.value.presetTheme}']{${(value || variables.value).replace(/{|}/g, '')}}`
}

export function setScale() {
  document.documentElement.style.setProperty('--ui-scale', settings.value.uiScale)
}
