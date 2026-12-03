import type { Festival } from '../schema'
import { JUMF_2026_ID, JUMF_2026_KEY as KEY } from './ids'
import { JUMF } from './series/jumf'
import { stageLook } from './series/theme'
import { SELLERS, type TicketSeller } from './tickets'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'

/**
 * 2026 전주얼티밋뮤직페스티벌 (JUMF, 2026-08-14 – 08-16, Jeonju University artificial-turf fields, Jeonju).
 * Source: the official homepage's notice board (jumf.co.kr/24), "[JUMF 2026] 타임테이블 공개!" of 2026-07-27: one
 * image a day, each with a grid and a list per stage (the list was read; it matches the grid). 60 acts, 20 a day,
 * on three stages. The 18:10–18:20 break on the main stages is not a set and is left out.
 * Stage and performance ids are fixed (prefixed with the yearly code) so favorites survive updates.
 * The venue, its map pins and the stage colors and icons belong to the festival, not the year: see series/jumf.ts.
 */
export { JUMF_2026_ID }

/** Admin notices, summarised from the official notice board (2026: timetable, site map, FAQ posts). */
export const JUMF_2026_NOTICES: readonly string[] = [
]

/** The notices as topic blocks on the info tab (the user, 2026-11-26: every festival in this format). The pictures are the shared set. */
export const JUMF_2026_NOTICE_BLOCKS: readonly NoticeBlock[] = [
  noticeBlock('entry', '입장', ['**입장** 게이트 사흘 모두 **13:00**', '티켓부스 **12:00–22:00**']),
  noticeBlock('stage', '무대', ['**무대** 마루·너울: 인조잔디구장에 나란히 선 야외 무대', '숨: 실내체육관(**쿨존**)']),
  noticeBlock('picnic', '반입 가능', [
    '**반입 가능** 다리 없는 좌식·등받이 의자',
    '원터치 텐트(**그늘막존 안**)',
    '보냉가방·아이스박스 **30L** 이하',
    '분무형 스프레이',
  ]),
  noticeBlock('rules', '금지', ['**금지** 다리 있는 캠핑 의자', '팩으로 고정하는 텐트', '**30L** 넘는 아이스박스', '가스충전식 스프레이']),
  noticeBlock('lockers', '물품보관소', [
    '**물품보관소** **13:00**부터 공연 끝나고 **30분**까지',
    '**3,000원**, 카드 결제만 가능 · 신분증·보관증 필요',
    '그날 찾기(다음 날이면 **20,000원**)',
  ]),
  noticeBlock('directions', '오는 길', [
    '**오는 길** 셔틀버스 전주역 ↔ 전주대, 선착순',
    '전주역 첫차 **11:50** · 전주대 막차 **24:00**',
    '전주대 정류장: 교수연구동 주차장(티켓부스 근처)',
    '돌아가는 차는 전북도청·한옥마을 경유',
    '교내 주차 **무료**(통제구역 제외) · 혼잡 · **대중교통** 권장',
  ]),
]

/** Official ticket seller: the YES24 page the official homepage links in its TICKET section. */
export const JUMF_2026_TICKETS: readonly TicketSeller[] = [SELLERS.yes24(58283)]

// Shown with both names, as the official notices call them ("마루(MARU) STAGE").
// Stage colors and icons belong to the festival's design (series/jumf.ts), keyed the same way.
const STAGES = {
  maru: 'MARU 마루',
  neoul: 'NEOUL 너울',
  soom: 'SOOM 숨',
} as const

type StageKey = keyof typeof STAGES
type Row = readonly [stage: StageKey, start: string, end: string, artist: string]

const DAY1: readonly Row[] = [
  ['maru', '14:30', '15:00', '하츠웨이브'],
  ['maru', '15:30', '16:10', '나상현씨밴드'],
  ['maru', '16:50', '17:30', '오월오일'],
  ['maru', '18:20', '19:00', 'QWER'],
  ['maru', '19:40', '20:30', '페퍼톤스'],
  ['maru', '21:20', '22:20', 'FLOW'],
  ['neoul', '14:00', '14:30', '다다다'],
  ['neoul', '15:00', '15:30', "can't be blue"],
  ['neoul', '16:10', '16:50', 'ONEWE'],
  ['neoul', '17:30', '18:10', 'SABASISTER'],
  ['neoul', '19:00', '19:40', '숀'],
  ['neoul', '20:30', '21:20', '로맨틱펀치'],
  ['neoul', '22:20', '23:20', '10CM'],
  ['soom', '14:00', '14:30', '송은채'],
  ['soom', '14:50', '15:20', 'NIBUY'],
  ['soom', '15:40', '16:10', 'Tokai'],
  ['soom', '16:30', '17:00', '그리즐리'],
  ['soom', '17:20', '17:50', '로시'],
  ['soom', '18:10', '18:50', '디에이드'],
  ['soom', '19:10', '19:50', 'KAMI WA SAIKORO WO FURANAI'],
]

const DAY2: readonly Row[] = [
  ['maru', '14:30', '15:00', 'D82'],
  ['maru', '15:30', '16:10', '까치산'],
  ['maru', '16:50', '17:30', '레이지본'],
  ['maru', '18:20', '19:00', '브로큰발렌타인'],
  ['maru', '19:50', '20:40', '극동아시아타이거즈'],
  ['maru', '21:30', '22:30', 'NELL'],
  ['neoul', '14:00', '14:30', 'Nyteh'],
  ['neoul', '15:00', '15:30', '천진우'],
  ['neoul', '16:10', '16:50', '윤마치'],
  ['neoul', '17:30', '18:10', '송소희'],
  ['neoul', '19:00', '19:50', 'Redoor'],
  ['neoul', '20:40', '21:30', '국카스텐'],
  ['neoul', '22:30', '23:30', '자우림'],
  ['soom', '14:00', '14:30', 'LIF'],
  ['soom', '14:50', '15:20', '이십사일'],
  ['soom', '15:40', '16:10', '고니'],
  ['soom', '16:30', '17:00', '밴드기린'],
  ['soom', '17:20', '17:50', '와와와'],
  ['soom', '18:10', '18:50', '신빠람 이박사'],
  ['soom', '19:10', '19:50', '블랙홀 X 방수미'],
]

const DAY3: readonly Row[] = [
  ['maru', '14:00', '14:30', 'Synsnake'],
  ['maru', '15:00', '15:30', 'Snake Chicken Soup'],
  ['maru', '16:10', '16:50', 'EMNW'],
  ['maru', '17:30', '18:10', 'Knosis'],
  ['maru', '19:00', '19:50', '너드커넥션'],
  ['maru', '20:40', '21:30', 'IDIOTAPE'],
  ['maru', '22:20', '23:20', 'YB'],
  ['neoul', '14:30', '15:00', '라이엇키즈'],
  ['neoul', '15:30', '16:10', '초록불꽃소년단'],
  ['neoul', '16:50', '17:30', '소닉스톤즈'],
  ['neoul', '18:20', '19:00', '카디'],
  ['neoul', '19:50', '20:40', 'Sable Hills'],
  ['neoul', '21:30', '22:20', '김광진'],
  ['soom', '14:00', '14:30', '우무해'],
  ['soom', '14:50', '15:20', 'BrokenTeeth'],
  ['soom', '15:40', '16:10', '루아멜'],
  ['soom', '16:30', '17:00', '드링킹소년소녀합창단'],
  ['soom', '17:20', '17:50', '타카피'],
  ['soom', '18:10', '18:50', '더 픽스'],
  ['soom', '19:10', '19:50', '스키조'],
]

const toPerformances = (day: string, dayKey: string, rows: readonly Row[]) =>
  rows.map(([stage, start, end, artist], index) => ({
    id: `${KEY}-${dayKey}-${stage}-${String(index).padStart(2, '0')}`,
    stageId: `${KEY}-${stage}`,
    day,
    artist,
    start,
    end,
  }))

export function createJumf2026(): Festival {
  return {
    id: JUMF_2026_ID,
    name: '2026 전주얼티밋뮤직페스티벌',
    startDate: '2026-08-14',
    endDate: '2026-08-16',
    venue: JUMF.venue,
    stages: (Object.keys(STAGES) as StageKey[]).map((key) => ({ id: `${KEY}-${key}`, name: STAGES[key], ...stageLook(JUMF, key) })),
    performances: [
      ...toPerformances('2026-08-14', 'd1', DAY1),
      ...toPerformances('2026-08-15', 'd2', DAY2),
      ...toPerformances('2026-08-16', 'd3', DAY3),
    ],
    pins: JUMF.pins(),
  }
}
