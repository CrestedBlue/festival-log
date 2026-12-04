import type { Festival } from '../../data/schema'
import type { ClosableTab, Tab } from '../../lib/route'

/** One numbered spot on a tour screen: the element it points at (a CSS selector) and its line on the card. */
export interface TourItem {
  target: string
  text: string
}

/** A tour screen: the tab it opens, the card's title, what stays lit, and the numbered spots. */
export interface TourStep {
  tab: Tab
  title: string
  spotlights: readonly string[]
  items: readonly TourItem[]
}

/**
 * The festival the tour adds (the user, 2026-12-04): the one starting soonest that has not ended, whatever the year;
 * when every one has ended, the one that ended last. Festivals without dates are left out; null when there are none.
 */
export function tourFestival(festivals: readonly Festival[], today: string): Festival | null {
  const dated = festivals.filter((f) => !f.datesTbd)
  const coming = dated.filter((f) => f.endDate >= today).sort((a, b) => a.startDate.localeCompare(b.startDate))
  const past = dated.filter((f) => f.endDate < today).sort((a, b) => b.endDate.localeCompare(a.endDate))
  return coming[0] ?? past[0] ?? null
}

interface Options {
  /** Tabs this edition keeps closed: their step is left out. */
  closedTabs: readonly ClosableTab[]
  /** Before the timetable is out the tab shows the line-up posters instead. */
  hasTimetable: boolean
}

const row = (festivalId: string) => `[data-festival-id="${festivalId}"]`

/**
 * The first-visit tour (the user, 2026-12-04): add the nearest festival from the catalog, then one card on each of its
 * tabs, each card naming the spots marked ① ② ③ on the screen.
 */
export function tourSteps(festivalId: string, { closedTabs, hasTimetable }: Options): TourStep[] {
  const add: TourStep = {
    tab: 'manage',
    title: '페스티벌 추가',
    spotlights: [row(festivalId)],
    items: [{ target: `${row(festivalId)} .fest-row__state`, text: '내 페스티벌에 담기' }],
  }
  const timetableItems: TourItem[] = hasTimetable
    ? [
        { target: '.day-tickets', text: '날짜 바꾸기' },
        { target: '.tt-set__star', text: '보고 싶은 공연 찜' },
        { target: '.share-button', text: '하루 타임테이블 이미지 공유' },
      ]
    : [{ target: '.lineup', text: '라인업 · 타임테이블은 공개되면 열림' }]
  const timetable: TourStep = {
    tab: 'timetable',
    title: hasTimetable ? '타임테이블' : '라인업',
    spotlights: timetableItems.map((item) => item.target),
    items: timetableItems,
  }
  const mapItems: TourItem[] = [
    { target: '[aria-label="내 위치 보기"]', text: '내 위치' },
    { target: '[aria-label="핀 추가"]', text: '+ 로 원하는 곳에 핀 추가' },
    { target: '.map-panel__toggle', text: '누르면 지도에서 찾기 · 카카오맵 길찾기' },
  ]
  const map: TourStep = { tab: 'map', title: '지도', spotlights: mapItems.map((item) => item.target), items: mapItems }
  const infoItems: TourItem[] = [
    { target: '.venue-strip', text: '공연장 장소 화면 바로가기' },
    { target: '[aria-labelledby="info-ticket"]', text: '공식 예매처 · 예매 링크 URL 직접 저장' },
    { target: '#info-notices', text: '입장·반입·의료부스 안내' },
  ]
  const info: TourStep = { tab: 'info', title: '정보', spotlights: infoItems.map((item) => item.target), items: infoItems }
  return [
    add,
    ...(closedTabs.includes('timetable') ? [] : [timetable]),
    ...(closedTabs.includes('map') ? [] : [map]),
    info,
  ]
}
