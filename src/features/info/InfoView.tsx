import { useState, type FormEvent } from 'react'
import { EditIcon, PinIcon } from '../../components/icons'
import type { NoticeBlock } from '../../data/catalog/noticeBlock'
import { sourceHref, sourceLabel } from '../../data/catalog/series/sources'
import type { CollectionSource } from '../../data/catalog/series/types'
import type { TicketSeller } from '../../data/catalog/tickets'
import { updateData } from '../../data/store'
import { setTicketLink } from '../../data/userData'
import { mapSearchLinks, venueSearchQuery } from '../../lib/mapSearch'
import type { ClosableTab } from '../../lib/route'
import { linkLabel, parseTicketLink } from '../../lib/ticketLink'
import { NoticeBlocks } from './NoticeBlocks'
import './info.css'

interface Props {
  festivalId: string
  /** The festival's venue, with Naver Map and Kakao Map searches for it. */
  venueName?: string | null
  /** Saved on this device by the user. */
  ticketLink: string | null
  /** Things to know before going, from the festival catalog (admin). */
  notices: readonly string[]
  /** Topics drawn as a picture beside a speech-bubble box, above the plain notices (admin). */
  noticeBlocks?: readonly NoticeBlock[]
  /** Official channels (Instagram, website) from the catalog (admin). */
  sources: readonly CollectionSource[]
  /** Official ticket sellers of this edition from the catalog (admin). */
  tickets: readonly TicketSeller[]
  /** Tabs this edition has not opened yet (its timetable or map is not out). */
  closedTabs?: readonly ClosableTab[]
  /** Not on my list: no ticket link to keep. */
  readOnly?: boolean
}

// what the closed tabs are called, by the closed tabs in tab order
const CLOSED_NOTE: Readonly<Record<string, string | undefined>> = {
  timetable: '타임테이블은',
  map: '지도는',
  'timetable,map': '타임테이블과 지도는',
}

const CHANNEL_NAMES: Record<CollectionSource['method'], string> = { 인스타: '인스타그램', 공홈: '공식 홈페이지' }

function TicketLink({ festivalId, ticketLink }: Pick<Props, 'festivalId' | 'ticketLink'>) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(ticketLink ?? '')
  const [error, setError] = useState<string | null>(null)

  const startEditing = () => {
    setDraft(ticketLink ?? '')
    setError(null)
    setEditing(true)
  }

  const save = (e: FormEvent) => {
    e.preventDefault()
    if (draft.trim() === '') {
      updateData((d) => setTicketLink(d, festivalId, null))
      setEditing(false)
      return
    }
    const link = parseTicketLink(draft)
    if (!link) {
      setError('http:// 나 https:// 로 시작하는 주소를 넣어 주세요.')
      return
    }
    updateData((d) => setTicketLink(d, festivalId, link))
    setEditing(false)
  }

  if (editing) {
    return (
      // noValidate: the browser would reject "nol.yanolja.com/..." before parseTicketLink can add https://
      <form className="ticket-form" onSubmit={save} noValidate>
        <label className="field">
          티켓 링크 (비우고 저장하면 지워져요)
          <input
            type="url"
            inputMode="url"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="https://..."
            autoFocus
          />
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="ticket-form__actions">
          <button type="button" className="btn btn--small" onClick={() => setEditing(false)}>
            취소
          </button>
          <button type="submit" className="btn btn--small btn--primary">
            저장
          </button>
        </div>
      </form>
    )
  }

  return (
    <div className="ticket-row">
      {ticketLink ? (
        <a className="ticket-row__link" href={ticketLink} target="_blank" rel="noopener noreferrer">
          {linkLabel(ticketLink)}
        </a>
      ) : (
        <span className="ticket-row__empty">예매한 티켓 링크를 넣어 두세요</span>
      )}
      <button type="button" className="ticket-row__edit" aria-label="티켓 링크 수정" onClick={startEditing}>
        <EditIcon />
      </button>
    </div>
  )
}

export function InfoView({ festivalId, venueName = null, ticketLink, notices, noticeBlocks = [], sources, tickets, closedTabs = [], readOnly = false }: Props) {
  const mapLinks = venueName ? mapSearchLinks(venueName) : []
  const closedNote = CLOSED_NOTE[(['timetable', 'map'] as const).filter((tab) => closedTabs.includes(tab)).join(',')]
  return (
    <div className="info">
      {closedNote && (
        <p className="hint info__closed" role="note">
          {closedNote} 올해 공식 발표가 나오면 열려요.
        </p>
      )}
      {/* option C of the Codex mockups (the user, 2026-12-03): one thin strip on top, the venue and its map searches */}
      {venueName && mapLinks.length > 0 && (
        <section className="venue-strip" aria-label="공연장">
          <PinIcon />
          {/* the name it is searched by, so hall numbers do not push it off the strip */}
          <span className="venue-strip__name">{venueSearchQuery(venueName)}</span>
          <ul className="venue-strip__links" aria-label="지도에서 찾기">
            {mapLinks.map((link) => (
              <li key={link.url}>
                <a className="venue-link" href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="panel" aria-labelledby="info-ticket">
        <div className="ticket-head">
          <h2 id="info-ticket" className="panel__title">
            티켓
          </h2>
          {tickets.length > 0 && (
            <ul className="ticket-sellers" aria-label="공식 예매처">
              {tickets.map((seller) => (
                <li key={seller.url}>
                  <a className="chip chip--compact ticket-seller" href={seller.url} target="_blank" rel="noopener noreferrer">
                    {seller.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {!readOnly && <TicketLink key={festivalId} festivalId={festivalId} ticketLink={ticketLink} />}
      </section>
      {sources.length > 0 && (
        <section className="panel" aria-labelledby="info-channels">
          <h2 id="info-channels" className="panel__title">
            공식 채널
          </h2>
          <ul className="channel-list">
            {sources.map((source) => (
              <li key={`${source.method}-${source.value}`}>
                <span className="channel-list__name">{CHANNEL_NAMES[source.method]}</span>
                <a className="channel-list__link" href={sourceHref(source)} target="_blank" rel="noopener noreferrer">
                  {sourceLabel(source)}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="panel" aria-labelledby="info-notices">
        <h2 id="info-notices" className="panel__title">
          안내
        </h2>
        <NoticeBlocks blocks={noticeBlocks} />
        {notices.length > 0 ? (
          <ul className="notice-list">
            {notices.map((notice) => (
              <li key={notice}>{notice}</li>
            ))}
          </ul>
        ) : (
          noticeBlocks.length === 0 && <p className="hint">아직 등록된 안내가 없어요.</p>
        )}
      </section>
    </div>
  )
}
