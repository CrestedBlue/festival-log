/** The languages the app speaks, each by its own name (the picker on the manage tab). */
export const LANGUAGES = { ko: '한국어', zh: '简体中文', ja: '日本語', en: 'English' } as const
export type Language = keyof typeof LANGUAGES
/** The ones the catalog's Korean is translated into (data/catalog/i18n). */
export type Translated = Exclude<Language, 'ko'>

/** Kept apart from the user's own data (festival-log:data). */
export const LANGUAGE_KEY = 'festival-log:lang'

const isLanguage = (value: string): value is Language => Object.hasOwn(LANGUAGES, value)

/** The one picked in the app, else the first of the phone's languages the app speaks, else Korean. */
export function pickLanguage(saved: string | null, preferred: readonly string[]): Language {
  if (saved !== null && isLanguage(saved)) return saved
  return preferred.map((tag) => tag.toLowerCase().split('-')[0] ?? '').find(isLanguage) ?? 'ko'
}
