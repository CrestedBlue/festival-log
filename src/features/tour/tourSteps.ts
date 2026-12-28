import type { Festival } from '../../data/schema'
import type { ClosableTab, Tab } from '../../lib/route'
import { t } from '../../i18n'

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
    title: t.tour.addTitle,
    spotlights: [row(festivalId)],
    items: [{ target: `${row(festivalId)} .fest-row__state`, text: t.tour.addToMine }],
  }
  const timetableItems: TourItem[] = hasTimetable
    ? [
        { target: '.day-tickets', text: t.tour.changeDay },
        { target: '.tt-set__star', text: t.tour.favorite },
        { target: '.share-button', text: t.tour.shareDay },
      ]
    : [{ target: '.lineup', text: t.tour.lineupFirst }]
  const timetable: TourStep = {
    tab: 'timetable',
    title: hasTimetable ? t.tabs.timetable : t.timetable.lineup,
    spotlights: timetableItems.map((item) => item.target),
    items: timetableItems,
  }
  const mapItems: TourItem[] = [
    { target: `[aria-label="${t.map.locate}"]`, text: t.tour.myLocation },
    { target: `[aria-label="${t.map.addPin}"]`, text: t.tour.addPin },
    { target: '.map-panel__toggle', text: t.tour.pinList },
  ]
  const map: TourStep = { tab: 'map', title: t.tabs.map, spotlights: mapItems.map((item) => item.target), items: mapItems }
  const infoItems: TourItem[] = [
    { target: '.venue-strip', text: t.tour.venue },
    { target: '[aria-labelledby="info-ticket"]', text: t.tour.ticket },
    { target: '#info-notices', text: t.tour.notices },
  ]
  const info: TourStep = { tab: 'info', title: t.tabs.info, spotlights: infoItems.map((item) => item.target), items: infoItems }
  return [
    add,
    ...(closedTabs.includes('timetable') ? [] : [timetable]),
    ...(closedTabs.includes('map') ? [] : [map]),
    info,
  ]
}
