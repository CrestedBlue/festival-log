import { useState } from 'react'
import offlineArt from '../../assets/notice/offline.webp'
import type { Performance, UserData } from '../../data/schema'
import { BrowseFestivals } from './BrowseFestivals'
import { MyFestivals } from './MyFestivals'
import { openingSection, type Section } from './section'
import { SectionSwitch } from './SectionSwitch'
import './manage.css'
import { t } from '../../i18n'

interface Props {
  data: UserData
  /** view (mine | browse), year and q live in the address so Back and reloads keep them. */
  params: URLSearchParams
  setParams: (params: Record<string, string | undefined>) => void
  today: string
  /** Offline the catalog is closed: only my festivals are saved on the phone. */
  online: boolean
  /** Shows a set a search found, in its festival's timetable. */
  onOpenSet: (performance: Performance) => void
}

/** The tabs and, under them, the search and year chips stay put; only the festival list below scrolls. */
export function ManageView({ data, params, setParams, today, online, onOpenSet }: Props) {
  const requested = params.get('view')
  // Decided once, on opening the tab: adding the festival being looked at must not switch the list under the finger.
  const [opening] = useState(() => openingSection(data, online))
  const section: Section = requested === 'browse' || requested === 'mine' ? requested : data.myFestivalIds.length > 0 ? opening : 'browse'
  const update = (next: { view?: Section; year?: string; q?: string }) =>
    setParams({
      view: next.view ?? section,
      year: next.year ?? params.get('year') ?? undefined,
      q: (next.q ?? params.get('q') ?? '') || undefined,
    })

  return (
    <div className="manage">
      <SectionSwitch section={section} onSection={(view) => update({ view })} />

      {section === 'mine' ? (
        <MyFestivals data={data} today={today} year={params.get('year')} onYear={(year) => update({ year })} onBrowse={() => update({ view: 'browse' })} />
      ) : !online ? (
        <p className="manage__offline" role="status">
          <img src={offlineArt} alt="" width={72} height={72} />
          <strong>{t.manage.offline}</strong>
        </p>
      ) : (
        <BrowseFestivals
          data={data}
          today={today}
          year={params.get('year')}
          query={params.get('q') ?? ''}
          onYear={(year) => update({ year })}
          onQuery={(q) => update({ q })}
          onOpenSet={onOpenSet}
        />
      )}
    </div>
  )
}
