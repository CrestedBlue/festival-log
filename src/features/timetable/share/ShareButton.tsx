import { useId, useRef, useState } from 'react'
import { CloseIcon, ShareIcon } from '../../../components/icons'
import type { ResolvedFestival } from '../../../data/resolve'
import type { Festival } from '../../../data/schema'
import { formatDayLabel } from '../../../lib/time'
import { renderShareImage } from './draw'
import { canShareImages, downloadImages, shareImages } from './share'
import { t } from '../../../i18n'

/** Each day's picture, once they are all drawn. */
type Pictures = { kind: 'making' } | { kind: 'failed' } | { kind: 'ready'; files: ReadonlyMap<string, File> }

interface Props {
  festival: Festival
  /** The day on screen: the one picked when the sheet opens. */
  day: string
  favorites: readonly string[]
  edition: ResolvedFestival['edition']
  accent: string | null
  art: string | null
}

/**
 * Shares the timetable as pictures, one per day picked in the sheet. All days are drawn as soon as the sheet opens:
 * the phone's share sheet has to open right on the tap, with no drawing in between.
 */
export function ShareButton({ festival, day, favorites, edition, accent, art }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  // Bumped on every open and close, so pictures finished after their sheet closed are dropped.
  const requestRef = useRef(0)
  const [pictures, setPictures] = useState<Pictures>({ kind: 'making' })
  const [picked, setPicked] = useState<readonly string[]>([])
  const [shareFailed, setShareFailed] = useState(false)
  const titleId = useId()
  const days = [...new Set(festival.performances.map((p) => p.day))].sort()
  const files = pictures.kind === 'ready' ? days.filter((d) => picked.includes(d)).flatMap((d) => pictures.files.get(d) ?? []) : []

  const draw = async (shownDay: string): Promise<File> => {
    const blob = await renderShareImage({ festival, day: shownDay, favorites: new Set(favorites), accent, art })
    const code = edition ? `${edition.series}${edition.year}` : 'timetable'
    return new File([blob], `${code}-${shownDay}.png`, { type: 'image/png' })
  }

  const open = async () => {
    const request = ++requestRef.current
    setPictures({ kind: 'making' })
    setPicked([day])
    setShareFailed(false)
    dialogRef.current?.showModal()
    try {
      const drawn: [string, File][] = []
      // One at a time: each is a large canvas, and phones run short of memory for several.
      for (const d of days) {
        drawn.push([d, await draw(d)])
        if (request !== requestRef.current) return
      }
      setPictures({ kind: 'ready', files: new Map(drawn) })
    } catch {
      if (request === requestRef.current) setPictures({ kind: 'failed' })
    }
  }

  const close = () => dialogRef.current?.close()

  const onClosed = () => {
    requestRef.current += 1
    setPictures({ kind: 'making' }) // lets go of the pictures
  }

  const toggle = (d: string) => setPicked((now) => (now.includes(d) ? now.filter((other) => other !== d) : [...now, d]))

  const share = async () => {
    const result = await shareImages(files)
    if (result === 'shared') close()
    setShareFailed(result === 'failed')
  }

  return (
    <>
      <button type="button" className="share-button" aria-label={t.share.button} title={t.share.button} onClick={() => void open()}>
        <ShareIcon />
      </button>
      {/* A tap on the backdrop (the dialog itself, outside its body) closes it too. */}
      <dialog
        ref={dialogRef}
        className="share-sheet"
        aria-labelledby={titleId}
        onClose={onClosed}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="share-sheet__body">
          <header className="share-sheet__head">
            <h2 id={titleId} className="share-sheet__title">
              {t.share.title}
            </h2>
            <span className="share-sheet__status" role="status">
              {pictures.kind === 'making' && t.share.making}
            </span>
            <button type="button" className="share-sheet__close" aria-label={t.common.close} onClick={close}>
              <CloseIcon />
            </button>
          </header>
          <div className="share-sheet__days" role="group" aria-label={t.share.days}>
            {days.map((d) => (
              <label key={d} className="share-day">
                <input type="checkbox" checked={picked.includes(d)} onChange={() => toggle(d)} />
                {formatDayLabel(d)}
              </label>
            ))}
          </div>
          <div className="share-sheet__actions">
            {canShareImages() && (
              <button type="button" className="btn btn--primary" disabled={files.length === 0} onClick={() => void share()}>
                {t.share.send}
              </button>
            )}
            <button type="button" className="btn" disabled={files.length === 0} onClick={() => void downloadImages(files)}>
              {t.share.save}
            </button>
          </div>
          {(pictures.kind === 'failed' || shareFailed) && (
            <p className="share-sheet__error" role="alert">
              {pictures.kind === 'failed' ? t.share.failed : t.share.sendFailed}
            </p>
          )}
        </div>
      </dialog>
    </>
  )
}
