import en from '../../assets/flags/en.svg'
import ja from '../../assets/flags/ja.svg'
import ko from '../../assets/flags/ko.svg'
import zh from '../../assets/flags/zh.svg'
import { changeLanguage, language, t } from '../../i18n'
import { LANGUAGES, type Language } from '../../i18n/language'

const FLAGS: Record<Language, string> = { ko, zh, ja, en }

/** A small round flag for each language, over its name in its own words; at the end of my festivals. */
export function LanguagePicker() {
  return (
    <div className="languages" role="group" aria-label={t.manage.language}>
      {(Object.keys(LANGUAGES) as Language[]).map((id) => (
        <button key={id} type="button" aria-pressed={id === language} onClick={() => id !== language && changeLanguage(id)}>
          <img src={FLAGS[id]} alt="" width={18} height={18} />
          {LANGUAGES[id]}
        </button>
      ))}
    </div>
  )
}
