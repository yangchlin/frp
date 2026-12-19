import { ref } from 'vue'
import sharedZhCN from './locales/zh-CN'

export type Locale = 'en-US' | 'zh-CN'

export type Messages = Record<string, string>

export const SUPPORTED_LOCALES: readonly Locale[] = ['en-US', 'zh-CN']

/**
 * English is the source language. Messages are keyed by their English text,
 * so untranslated strings simply fall back to the key itself.
 */
const messages: Partial<Record<Locale, Messages>> = {
  'zh-CN': { ...sharedZhCN },
}

const STORAGE_KEY = 'frp.web.locale'

function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'en-US'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh-CN' || saved === 'en-US') return saved
  } catch {
    // Ignore storage access errors (e.g. privacy mode).
  }
  const browserLocale = (window.navigator.language || '').toLowerCase()
  if (browserLocale.startsWith('zh')) return 'zh-CN'
  return 'en-US'
}

export const locale = ref<Locale>(detectLocale())

export function registerMessages(target: Locale, entries: Messages) {
  messages[target] = { ...messages[target], ...entries }
}

export function setLocale(target: Locale) {
  locale.value = target
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, target)
    } catch {
      // Ignore storage access errors (e.g. privacy mode).
    }
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = target
  }
}

export function toggleLocale() {
  setLocale(locale.value === 'zh-CN' ? 'en-US' : 'zh-CN')
}

/**
 * Translate a message. Placeholders use `{name}` syntax and are filled from
 * `params`. Unknown messages and missing placeholders are kept verbatim.
 */
export function t(
  key: string,
  params?: Record<string, string | number>,
): string {
  const template =
    (locale.value !== 'en-US' && messages[locale.value]?.[key]) || key
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name]
    return value === undefined ? match : String(value)
  })
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = locale.value
}
