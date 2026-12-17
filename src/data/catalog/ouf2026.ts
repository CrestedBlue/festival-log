import type { Festival } from '../schema'
import { OUF_2026_ID, OUF_2026_KEY as KEY } from './ids'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'
import { OUF } from './series/ouf'
import { stageLook } from './series/theme'
import { SELLERS, type TicketSeller } from './tickets'

/**
 * 원유니버스페스티벌 2026 (OUF; 2026-07-25/26, Paradise City, Incheon): one stage, ONE UNIVERSE STAGE, 27 acts and one stage event.
 * Sources: the official Instagram's timetable post (2026-07-18: instagram.com/p/Da9WXOKgUO6, entry booths 11:00, gates
 * 12:00) and the official ticket pages (Melon Ticket prodId 213229, NOL 티켓 26006872). The ticket page is from June,
 * so its "two stages" and place are not used. WE DEM BOYZ's Peaches Time is a stage event with no printed time: its
 * 17:30–17:50 is the gap between IDIOTAPE and THE ROSE (approximate). It is over, so no tab is closed.
 */
export { OUF_2026_ID }

export const OUF_2026_NOTICES: readonly string[] = []

export const OUF_2026_NOTICE_BLOCKS: readonly NoticeBlock[] = [
  noticeBlock('entry', '입장', [
    '**입장** 입장 부스 **11:00** · 게이트 **12:00**',
    '**입장 팔찌**로 입장 · **신분증** 지참',
    '**대리수령**은 **가족**만 가능',
    '**15세 이상** 관람 · 2011-12-31생까지',
    '**스탠딩** 선착순 입장',
  ]),
  noticeBlock('booking', '예매', [
    '**예매** 멜론티켓 · NOL 티켓',
    '1인 **4매**까지',
    '**성인인증** 팔찌 · 주류 구매 때 필요',
  ]),
  noticeBlock('rules', '반입금지', [
    '**반입금지** **500ml 이하 미개봉 생수** 외 **음식물**',
    '**음식물** 반입 금지 · **500ml 이하 미개봉 생수**만 가능',
    '**장우산** 반입 금지',
    '**전문 촬영장비** 반입 금지',
    '**캔·유리병** 반입 금지',
  ]),
]

export const OUF_2026_TICKETS: readonly TicketSeller[] = [SELLERS.melon(213229), SELLERS.nol(26006872)]

const STAGE = `${KEY}-main`
const DAY1 = '2026-07-25'
const DAY2 = '2026-07-26'

type Row = readonly [start: string, end: string, artist: string]
const SAT: readonly Row[] = [
  ['12:15', '12:45', 'ANNOYINGBOX'],
  ['12:45', '13:15', 'RESCENE'],
  ['13:15', '13:45', 'DAYANGSUNG'],
  ['13:45', '14:15', 'LATENCY'],
  ['14:15', '14:45', 'BYE BYE BADMAN'],
  ['14:45', '15:15', 'CHA CHA & THE COUSINS'],
  ['15:15', '15:45', 'YOUNG DAN'],
  ['15:45', '16:15', 'HYPNOSIS THERAPY'],
  ['16:15', '16:45', 'EFFIE'],
  ['16:50', '17:30', 'IDIOTAPE'],
  ['17:50', '18:30', 'THE ROSE'],
  ['18:35', '19:35', 'PENDULUM LIVE'],
  ['19:40', '20:40', '¥ØU$UK€ ¥UK1MAT$U'],
  ['20:45', '22:00', 'my bloody valentine'],
]
const SUN: readonly Row[] = [
  ['12:15', '12:45', 'WAH WAH WAH'],
  ['12:45', '13:15', '87DANCE'],
  ['13:15', '13:45', 'GONGWON'],
  ['13:45', '14:15', 'SNAKE CHICKEN SOUP'],
  ['14:15', '14:45', '1300'],
  ['14:45', '15:30', 'MOYO'],
  ['15:30', '16:10', 'CAR, THE GARDEN'],
  ['16:15', '16:55', 'JAGWAR TWIN'],
  ['17:00', '17:45', 'CRYING NUT'],
  ['17:55', '18:40', 'JOEY VALENCE & BRAE'],
  ['18:45', '19:35', 'AKMU'],
  ['19:40', '20:40', 'TURNSTILE'],
  ['20:45', '22:00', 'THE XX'],
]

const toPerformances = (day: string, dayKey: string, rows: readonly Row[]) =>
  rows.map(([start, end, artist], index) => ({
    id: `${KEY}-${dayKey}-main-${String(index).padStart(2, '0')}`,
    stageId: STAGE,
    day,
    artist,
    start,
    end,
  }))

export function createOuf2026(): Festival {
  return {
    id: OUF_2026_ID,
    name: '2026 원유니버스페스티벌',
    startDate: DAY1,
    endDate: DAY2,
    venue: OUF.venue,
    stages: [{ id: STAGE, name: 'ONE UNIVERSE STAGE', ...stageLook(OUF, 'main') }],
    performances: [
      ...toPerformances(DAY1, 'd1', SAT),
      // WE DEM BOYZ's Peaches Time: no time printed, so the gap between IDIOTAPE and THE ROSE (approximate)
      { id: `${KEY}-d1-event-00`, stageId: STAGE, day: DAY1, artist: 'WE DEM BOYZ (Peaches Time)', start: '17:30', end: '17:50' },
      ...toPerformances(DAY2, 'd2', SUN),
    ],
    pins: OUF.pins(),
  }
}
