import type { CSSProperties } from 'react'
import offlineArt from '../../assets/notice/offline.webp'
import type { UserData } from '../../data/schema'
import { BrowseFestivals } from './BrowseFestivals'
import { MyFestivals } from './MyFestivals'
import './manage.css'

type Section = 'mine' | 'browse'

interface Props {
  data: UserData
  /** view (mine | browse), year and q live in the address so Back and reloads keep them. */
  params: URLSearchParams
  setParams: (params: Record<string, string | undefined>) => void
  today: string
  /** Offline the catalog is closed: only my festivals are saved on the phone. */
  online: boolean
}

/** The tabs and, under them, the search and year chips stay put; only the festival list below scrolls. */
export function ManageView({ data, params, setParams, today, online }: Props) {
  const requested = params.get('view')
  // Someone with nothing added yet starts on the catalog.
  const section: Section = requested === 'browse' || requested === 'mine' ? requested : data.myFestivalIds.length > 0 ? 'mine' : 'browse'
  const update = (next: { view?: Section; year?: string; q?: string }) =>
    setParams({
      view: next.view ?? section,
      year: next.year ?? params.get('year') ?? undefined,
      q: (next.q ?? params.get('q') ?? '') || undefined,
    })

  return (
    <div className="manage">
      <div
        className="segmented"
        role="group"
        aria-label="페스티벌 목록"
        style={{ '--segment-index': section === 'mine' ? 0 : 1 } as CSSProperties}
      >
        <button type="button" aria-pressed={section === 'mine'} onClick={() => update({ view: 'mine' })}>
          내 페스티벌
        </button>
        <button type="button" aria-pressed={section === 'browse'} onClick={() => update({ view: 'browse' })}>
          둘러보기
        </button>
      </div>

      {section === 'mine' ? (
        <MyFestivals data={data} today={today} year={params.get('year')} onYear={(year) => update({ year })} onBrowse={() => update({ view: 'browse' })} />
      ) : !online ? (
        <p className="manage__offline" role="status">
          <img src={offlineArt} alt="" width={72} height={72} />
          <strong>오프라인입니다</strong>
        </p>
      ) : (
        <BrowseFestivals
          data={data}
          today={today}
          year={params.get('year')}
          query={params.get('q') ?? ''}
          onYear={(year) => update({ year })}
          onQuery={(q) => update({ q })}
        />
      )}
    </div>
  )
}
