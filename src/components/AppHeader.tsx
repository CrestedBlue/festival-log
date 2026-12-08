import type { ReactNode } from 'react'
import type { ResolvedFestival } from '../data/resolve'
import type { Festival } from '../data/schema'
import { LogoMark } from './LogoMark'

export const APP_NAME = '두두페'

interface Props {
  festival: Festival | null
  /** Catalog festivals have one; without it the app logo stands beside the title. */
  edition: ResolvedFestival['edition']
  /** The festival's picture to the right of the title. */
  art: string | null
  /** Right under the title on every tab (the add button of a festival opened to look at). */
  action?: ReactNode
}

/**
 * The festival's name, picture and add button: the same on every tab. The timetable's day tickets are a block of their
 * own under it (App), so neither changes the other (the user, 2026-11-27: "구역을 분리").
 */
export function AppHeader({ festival, edition, art, action }: Props) {
  return (
    <header className="app-header">
      <div className="app-header__text">
        <div className="app-header__title-row">
          {!edition && <LogoMark />}
          <h1 className="app-header__title">{festival?.name ?? APP_NAME}</h1>
        </div>
      </div>
      {action && <div className="app-header__action">{action}</div>}
      {art && <img className="app-header__art" src={art} alt="" width="96" height="66" />}
    </header>
  )
}
