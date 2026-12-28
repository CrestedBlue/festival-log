import type { CSSProperties, ReactNode } from 'react'
import type { Tab } from '../lib/route'
import { InfoIcon, ManageIcon, MapIcon, TimetableIcon } from './icons'
import { t } from '../i18n'

const ITEMS: ReadonlyArray<{ tab: Tab; icon: ReactNode }> = [
  { tab: 'timetable', icon: <TimetableIcon /> },
  { tab: 'map', icon: <MapIcon /> },
  { tab: 'info', icon: <InfoIcon /> },
  { tab: 'manage', icon: <ManageIcon /> },
]

interface Props {
  active: Tab
  onSelect: (tab: Tab) => void
  /** Tabs that cannot open yet: the festival tabs while my list is empty, or the ones an edition has not opened. */
  locked?: readonly Tab[]
  /** Why they are locked, for screen readers. */
  lockedNote?: string
  /** Tabs with something new (a red dot): the manage tab when a festival on my list got new content. */
  news?: Partial<Record<Tab, boolean>>
}

export function BottomNav({ active, onSelect, locked = [], lockedNote = t.nav.lockedUntilAdded, news = {} }: Props) {
  return (
    // --tab-index places the sliding highlight behind the open tab (CSS animates the move)
    <nav className="bottom-nav" aria-label={t.nav.label} style={{ '--tab-index': Math.max(0, ITEMS.findIndex((i) => i.tab === active)) } as CSSProperties}>
      {ITEMS.map((item) => (
        <button
          key={item.tab}
          type="button"
          className="bottom-nav__item"
          aria-current={active === item.tab ? 'page' : undefined}
          disabled={locked.includes(item.tab)}
          onClick={() => onSelect(item.tab)}
        >
          <span className="bottom-nav__icon">
            {item.icon}
            {news[item.tab] && <span className="new-dot" aria-hidden="true" />}
          </span>
          {t.tabs[item.tab]}
          {news[item.tab] && <span className="visually-hidden"> ({t.nav.news})</span>}
          {locked.includes(item.tab) && <span className="visually-hidden"> ({lockedNote})</span>}
        </button>
      ))}
    </nav>
  )
}
