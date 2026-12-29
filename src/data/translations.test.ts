import { describe, expect, test } from 'vitest'
import { CATALOG } from './catalog'
import type { Texts } from './catalog/i18n/texts'
import { en } from './catalog/i18n/en'
import { ja } from './catalog/i18n/ja'
import { zh } from './catalog/i18n/zh'
import { namesOf, translatableTexts } from './translatable'

const LANGUAGES: Record<string, Texts> = { zh, ja, en }

const inCatalog = new Set(CATALOG.flatMap((entry) => translatableTexts(entry, entry.create())))

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** The numbers of a text in any order; "1인" before an amount (per person) is not a count, an English month is its number. */
const numbers = (text: string): string[] =>
  (
    text
      .replace(/1인용?(?!\*)/g, '')
      .replace(new RegExp(`\\b(${MONTHS.join('|')})[a-z]* (?=\\d)`, 'g'), (_, month: string) => `${MONTHS.indexOf(month) + 1} `)
      .match(/\d+(?:[.,:]\d+)*/g) ?? []
  ).sort()
/** In a translation: "per person" in Japanese, a Korean name kept in brackets to find on a sign, and the artist 10CM. */
const NOT_COUNTED = /10CM|1人用?(?!\*\*\D)|1つの|（[가-힣][^）]*）|\([가-힣][^)]*\)/g
const strongParts = (text: string): number => text.split('**').length

/** Artists with no Latin name we could confirm: they stay Korean. One found goes into catalog/artists.ts and off this list. */
const KOREAN_ONLY = ['리브아워티어스', '구구', '신지훈', '이석원', '바닐라유니티', '소소욘', '노야', '맥거핀', '노이', '김광진', '취향상점']

/** What the app shows of the catalog: everything of a festival still to come, only the names of one that has ended. */
const today = new Date().toLocaleDateString('sv')
const needed = new Set(
  CATALOG.flatMap((entry) => {
    const festival = entry.create()
    return festival.endDate >= today ? translatableTexts(entry, festival) : namesOf(entry, festival)
  }),
)

describe.each(Object.entries(LANGUAGES))('catalog in %s', (_, texts) => {
  test('has every text of the festivals still to come, and every name', () => {
    expect([...needed].filter((korean) => !Object.hasOwn(texts, korean) && !KOREAN_ONLY.includes(korean))).toEqual([])
  })

  test('translates only what the catalog still says (delete or redo a line whose Korean changed)', () => {
    expect(Object.keys(texts).filter((korean) => !inCatalog.has(korean))).toEqual([])
  })

  test('keeps every number, time, date and price of the Korean', () => {
    const wrong = Object.entries(texts).filter(([korean, text]) => numbers(korean).join() !== numbers(text.replace(NOT_COUNTED, '')).join())
    expect(wrong).toEqual([])
  })

  test('keeps as many bold parts as the Korean', () => {
    expect(Object.entries(texts).filter(([korean, text]) => strongParts(korean) !== strongParts(text))).toEqual([])
  })
})
