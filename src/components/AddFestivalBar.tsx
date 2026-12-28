import type { Festival } from '../data/schema'
import { addFestival } from '../features/manage/addFestival'
import { PlusIcon } from './icons'
import { t } from '../i18n'

/**
 * A festival opened from the catalog but not on my list: a button right under its name on every tab, that adds it
 * (the user, 2026-11-27: "둘러보는중 >> {t.manage.addToMine}", "이름 바로 아래로").
 */
export function AddFestivalBar({ festival }: { festival: Festival }) {
  return (
    <button type="button" className="add-festival-bar" onClick={() => addFestival(festival)}>
      <PlusIcon />
      {t.manage.addToMine}
    </button>
  )
}
