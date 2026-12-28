import type { Texts } from '../data/catalog/i18n/texts'
import { ko } from './ko'
import { LANGUAGE_KEY, pickLanguage, type Language, type Translated } from './language'

/** What a language has to provide: leaving out a message fails the type check. */
export type Messages = typeof ko

/** The words on screen. Read it while rendering, not into a constant at import: startLanguage swaps it. */
export let t: Messages = ko
export let language: Language = 'ko'
let texts: Texts = {}

/** A Korean text of the catalog (a notice, a pin, a place on the map) in the app's language; Korean while untranslated. */
export const tr = (text: string): string => (language !== 'ko' && Object.hasOwn(texts, text) ? texts[text]! : text)

/** Each language's words and catalog texts, in files of their own: only the picked language is loaded. */
const LOAD: Record<Translated, () => Promise<[Messages, Texts]>> = {
  zh: () => Promise.all([import('./zh').then((m) => m.zh), import('../data/catalog/i18n/zh').then((m) => m.zh)]),
}
/** For the browser's own font choice and screen readers: which characters the page is written in. */
const HTML_LANG: Record<Language, string> = { ko: 'ko', zh: 'zh-Hans' }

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
