import { GlobeIcon } from '../../components/icons'
import { changeLanguage, language, t } from '../../i18n'
import { LANGUAGES, type Language } from '../../i18n/language'

/** A globe that opens the phone's own list (a select laid invisibly over it); each language is in its own words. */
export function LanguagePicker() {
  return (
    <label className="language" title={t.manage.language}>
      <GlobeIcon />
      <select aria-label={t.manage.language} value={language} onChange={(e) => changeLanguage(e.target.value as Language)}>
        {Object.entries(LANGUAGES).map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
}
