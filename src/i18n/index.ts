import type { Texts } from '../data/catalog/i18n/texts'
import { ko } from './ko'
import { LANGUAGE_KEY, pickLanguage, type Language, type Translated } from './language'

/** What a language has to provide: leaving out a message fails the type check. */
export type Messages = typeof ko

/** The words on screen. Read it while rendering, not into a constant at import: startLanguage swaps it. */
export let t: Messages = ko
export let language: Language = 'ko'
let texts: Texts = {}

const STATION_EXIT = /^(.+역) (?:(\d+)번 )?출구$/
const ROUGH_SPOT = ' (대략)'

/** The part of a catalog text that needs a translation of its own: a station's exits and rough spots are put together. */
export function translationKey(text: string): string {
  if (text.endsWith(ROUGH_SPOT)) return translationKey(text.slice(0, -ROUGH_SPOT.length))
  return STATION_EXIT.exec(text)?.[1] ?? text
}

/** A Korean text of the catalog (a notice, a pin, a place on the map) in the app's language; Korean while untranslated. */
export function tr(text: string): string {
  if (language === 'ko') return text
  if (Object.hasOwn(texts, text)) return texts[text]!
  if (text.endsWith(ROUGH_SPOT)) return tr(text.slice(0, -ROUGH_SPOT.length)) + t.map.rough
  const [, station, exit] = STATION_EXIT.exec(text) ?? []
  return station && Object.hasOwn(texts, station) ? t.map.exit(texts[station]!, exit ?? '') : text
}

/** Each language's words and catalog texts, in files of their own: only the picked language is loaded. */
const LOAD: Record<Translated, () => Promise<[Messages, Texts]>> = {
  zh: () => Promise.all([import('./zh').then((m) => m.zh), import('../data/catalog/i18n/zh').then((m) => m.zh)]),
  ja: () => Promise.all([import('./ja').then((m) => m.ja), import('../data/catalog/i18n/ja').then((m) => m.ja)]),
  en: () => Promise.all([import('./en').then((m) => m.en), import('../data/catalog/i18n/en').then((m) => m.en)]),
}
/** For the browser's own font choice and screen readers: which characters the page is written in. */
const HTML_LANG: Record<Language, string> = { ko: 'ko', zh: 'zh-Hans', ja: 'ja', en: 'en' }

function savedLanguage(): string | null {
  try {
    return localStorage.getItem(LANGUAGE_KEY)
  } catch {
    return null // storage blocked: the phone's language
  }
}

/** Loads the language to use, before the app is drawn. If it cannot be loaded the app stays Korean. */
export async function startLanguage(): Promise<void> {
  const picked = pickLanguage(savedLanguage(), navigator.languages)
  if (picked === 'ko') return
  try {
    const [messages, catalog] = await LOAD[picked]()
    t = messages
    texts = catalog
    language = picked
    document.documentElement.lang = HTML_LANG[picked]
  } catch (error) {
    console.error(`[festival-log] could not load the language ${picked}`, error)
  }
}

/** Keeps the pick and opens the app again in it, on the same screen. */
export function changeLanguage(next: Language): void {
  try {
    localStorage.setItem(LANGUAGE_KEY, next)
  } catch (error) {
    console.error('[festival-log] could not save the language', error)
    return
  }
  window.location.reload()
}
