import { beforeEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import { registerMessages, setLocale, t } from '../shared/i18n'

describe('shared i18n', () => {
  beforeEach(() => {
    window.localStorage.clear()
    setLocale('en-US')
  })

  it('falls back to the English source string by default', () => {
    expect(t('Confirm')).toBe('Confirm')
    expect(t('Untranslated message')).toBe('Untranslated message')
  })

  it('returns Chinese messages for the zh-CN locale', () => {
    setLocale('zh-CN')

    expect(t('Confirm')).toBe('确认')
    expect(t('Cancel')).toBe('取消')
    expect(t('Search...')).toBe('搜索...')
  })

  it('fills named placeholders', () => {
    registerMessages('zh-CN', { 'Hello {name}': '你好，{name}' })
    setLocale('zh-CN')

    expect(t('Hello {name}', { name: '世界' })).toBe('你好，世界')
    expect(t('Hello {name}')).toBe('你好，{name}')
    expect(t('Hello {name}', {})).toBe('你好，{name}')
  })

  it('persists the selected locale and updates the document language', () => {
    setLocale('zh-CN')

    expect(window.localStorage.getItem('frp.web.locale')).toBe('zh-CN')
    expect(document.documentElement.lang).toBe('zh-CN')

    setLocale('en-US')

    expect(window.localStorage.getItem('frp.web.locale')).toBe('en-US')
    expect(document.documentElement.lang).toBe('en-US')
  })

  it('re-renders components when the locale changes', async () => {
    const root = document.createElement('div')
    document.body.appendChild(root)
    const app = createApp({
      setup: () => () => h('span', t('Confirm')),
    })
    app.mount(root)

    expect(root.textContent).toBe('Confirm')

    setLocale('zh-CN')
    await nextTick()

    expect(root.textContent).toBe('确认')
    app.unmount()
  })
})
