/**
 * i18n/index.ts
 *
 * Spanish-first internationalization (es = default, en = fallback/completo).
 * The locale is persisted in localStorage under `reev.locale`.
 */
import { createI18n } from 'vue-i18n'

import en from './locales/en'
import es from './locales/es'

export const DEFAULT_LOCALE = 'es'
export const SUPPORTED_LOCALES = ['es', 'en'] as const
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]
export const LOCALE_KEY = 'reev.locale'

function getInitialLocale(): string {
  if (typeof localStorage === 'undefined') return DEFAULT_LOCALE
  const saved = localStorage.getItem(LOCALE_KEY)
  return saved && (SUPPORTED_LOCALES as readonly string[]).includes(saved) ? saved : DEFAULT_LOCALE
}

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: getInitialLocale(),
  fallbackLocale: 'en',
  // Messages are loosely typed so the translation trees can grow freely without
  // breaking `vue-tsc` as new keys are added.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messages: { en, es } as any,
})

/** Switch the active language and persist the choice. */
export function setLocale(locale: SupportedLocale): void {
  i18n.global.locale.value = locale
  if (typeof localStorage !== 'undefined') localStorage.setItem(LOCALE_KEY, locale)
}

/** Current active language code. */
export function currentLocale(): string {
  return i18n.global.locale.value
}

export default i18n
