import { config } from '@vue/test-utils'
// The frontend-lib submodule ships its own @vue/test-utils copy; its
// `setupMountedComponents` mounts with that instance, so the `$t` mocks and
// the i18n plugin must be registered on both configs or mounted components
// fail with "_ctx.$t is not a function" / "Need to install with `app.use`".
// eslint-disable-next-line import/no-unresolved
import { config as extConfig } from './ext/reev-frontend-lib/node_modules/@vue/test-utils'
import { urlConfig } from '@bihealth/reev-frontend-lib/lib/urlConfig'
import 'vitest-canvas-mock'

import i18n from '@/i18n'
import es from '@/i18n/locales/es'

// `$t` in templates is provided as a global mock that resolves the Spanish
// translation, so every mounted component works regardless of how it is
// mounted (`setupMountedComponents` from the frontend-lib overrides per-mount
// plugins, so a global i18n plugin would not always reach it). Default locale
// in tests is `es`.
function lookup(keys: string, node: unknown): unknown {
  const parts = keys.split('.')
  let cur: unknown = node
  for (const part of parts) {
    if (cur && typeof cur === 'object' && part in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[part]
    } else {
      return keys
    }
  }
  return cur
}
function interpolate(text: string, params: Record<string, unknown>): string {
  return String(text).replace(/\{(\w+)\}/g, (_m, k: string) => String(params?.[k] ?? ''))
}
config.global.mocks['$t'] = (key: string, params?: Record<string, unknown>) => {
  const val = lookup(key, es)
  return typeof val === 'string' ? interpolate(val, params ?? {}) : key
}
config.global.mocks['$tc'] = (key: string) => lookup(key, es)
extConfig.global.mocks['$t'] = config.global.mocks['$t']
extConfig.global.mocks['$tc'] = config.global.mocks['$tc']

// Install the real i18n plugin so `useI18n()` works in component setup
// (LanguageSwitch and others call it directly). Cast: the plugin typing
// mismatch is pre-existing (same as router/pinia in plugins/index.ts).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
config.global.plugins.push(i18n as any)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
extConfig.global.plugins.push(i18n as any)


// Fix undefined ResizeObserver error
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = window.ResizeObserver || ResizeObserverStub

// Define base URLs for API calls in tests.
urlConfig.baseUrlAnnonars = '/internal/proxy/annonars'
urlConfig.baseUrlMehari = '/internal/proxy/mehari'
urlConfig.baseUrlViguno = '/internal/proxy/viguno'
urlConfig.baseUrlNginx = '/internal/proxy/nginx'
urlConfig.baseUrlPubtator = '/internal/remote/pubtator3-api'
urlConfig.baseUrlCadaPrio = '/internal/proxy/cada-prio'
urlConfig.baseUrlDotty = '/internal/proxy/dotty'
urlConfig.baseUrlVariantValidator = '/remote/variantvalidator'
