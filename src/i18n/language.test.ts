import { describe, expect, test } from 'vitest'
import { pickLanguage } from './language'

describe('pickLanguage', () => {
  test('keeps the language picked in the app, whatever the phone speaks', () => {
    expect(pickLanguage('zh', ['ko-KR'])).toBe('zh')
    expect(pickLanguage('ko', ['zh-CN'])).toBe('ko')
  })

  test('follows the first of the phone languages the app speaks', () => {
    expect(pickLanguage(null, ['zh-Hant-TW', 'ko'])).toBe('zh')
    expect(pickLanguage(null, ['fr-FR', 'zh-CN'])).toBe('zh')
  })

  test('is Korean when the app speaks none of them, or the saved one is unknown', () => {
    expect(pickLanguage(null, ['fr-FR'])).toBe('ko')
    expect(pickLanguage('toString', [])).toBe('ko')
  })
})
