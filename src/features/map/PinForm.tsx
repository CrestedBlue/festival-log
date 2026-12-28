import { useState, type FormEvent } from 'react'
import { USER_PIN_KINDS, type UserPinKind } from '../../data/schema'
import { pinIconUrl } from './pinIcons'
import { t } from '../../i18n'

interface Props {
  /** The kind picked; the new pin on the map shows it. */
  kind: UserPinKind
  onKindChange: (kind: UserPinKind) => void
  onSave: (name: string, kind: UserPinKind) => void
  onCancel: () => void
}

export function PinForm({ kind, onKindChange: setKind, onSave, onCancel }: Props) {
  const [name, setName] = useState('')
  const trimmed = name.trim()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSave(trimmed || t.pinKinds[kind], kind)
  }

  return (
    <form className="pin-form" onSubmit={submit}>
      <h2 className="map-panel__title">{t.map.newPinTitle}</h2>
      <div className="chip-row" role="group" aria-label={t.map.pinKind}>
        {USER_PIN_KINDS.map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
            <img className="chip__pin" src={pinIconUrl({ kind: k })} alt="" width={20} height={20} />
            {t.pinKinds[k]}
          </button>
        ))}
      </div>
      <label className="field">
        {t.map.pinName}
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder={t.map.pinNamePlaceholder} />
      </label>
      <div className="pin-form__actions">
        <button type="button" className="btn" onClick={onCancel}>
          {t.common.cancel}
        </button>
        <button type="submit" className="btn btn--accent">
          {t.common.save}
        </button>
      </div>
    </form>
  )
}
