import type { Festival } from '../schema'
import { HERO_ROCK_SEOUL_2026_ID, HERO_ROCK_SEOUL_2026_KEY as KEY } from './ids'
import { HERO_ROCK_SEOUL } from './series/heroRockSeoul'
import { stageLook } from './series/theme'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'

/**
 * 2026 서울 히어로 락 페스티벌 x 트리헌드레드 (2026-04-25/26, 문화비축기지). Source: the official final timetable post
 * (@herorockfestival, 2026-04-12: instagram.com/p/DXDiD1tiUJL — a slide a day) and its caption; the ticket terms are
 * from the 2nd line-up post (2026-03-08: instagram.com/p/DVprKdsiUoi). 58 acts, 29 a day, on four stages.
 */
export { HERO_ROCK_SEOUL_2026_ID }

export const HERO_ROCK_SEOUL_2026_NOTICES: readonly string[] = []

export const HERO_ROCK_SEOUL_2026_NOTICE_BLOCKS: readonly NoticeBlock[] = [
  noticeBlock('entry', '입장', ['**입장** 첫 공연 두 날 모두 **10:00**']),
  noticeBlock('booking', '예매', [
    '**예매** 멜론티켓',
    '1일권 **88,000원** · 2일권 **129,000원**',
    '1인 **4매**까지 · 매진 뒤엔 **취소표**만 구매 가능',
  ]),
  noticeBlock('stage', '무대', [
    '**무대** 4곳 · 문화마당(T0) 2곳, T2 야외·실내',
    '**HERO** 2곳(JOSE CUERVO · SWEDISH NUTRA) 문화마당',
    '**TREE HUNDRED**(THE OTHER WORLD) T2 야외',
    '**QUEEN**(MIRUKKU) T2 실내',
    'T2는 수용 인원 초과 시 **입장 지연·제한**',
  ]),
  noticeBlock('rules', '반입·주류', [
    '**반입·주류** T2 야외·실내 **깃발 반입 어려움**',
    'T2 공연장 안 **음식물·주류 반입 제한**(서울시 규정)',
    'T2 앞 산책로 구역 **주류 판매 어려움**',
  ]),
]

const STAGES = {
  cuervo: 'JOSE CUERVO',
  nutra: 'SWEDISH NUTRA',
  tree: 'TREE HUNDRED',
  queen: 'QUEEN',
} as const

type StageKey = keyof typeof STAGES
type Row = readonly [stage: StageKey, start: string, end: string, artist: string]

const DAY1: readonly Row[] = [
  ['cuervo', '10:30', '11:10', '피싱걸스'],
  ['cuervo', '11:50', '12:30', '가이즈'],
  ['cuervo', '13:10', '13:50', '크랙샷'],
  ['cuervo', '14:30', '15:10', '카디'],
  ['cuervo', '15:50', '16:30', '브로큰 발렌타인'],
  ['cuervo', '17:10', '17:50', '스키조'],
  ['cuervo', '18:30', '19:10', 'QWER'],
  ['cuervo', '20:00', '20:50', '체리필터'],
  ['nutra', '10:00', '10:30', '포져군단'],
  ['nutra', '11:10', '11:50', 'ABTB'],
  ['nutra', '12:30', '13:10', '더 픽스'],
  ['nutra', '13:50', '14:30', '롤링쿼츠'],
  ['nutra', '15:10', '15:50', '해리빅버튼'],
  ['nutra', '16:30', '17:10', '디아블로'],
  ['nutra', '17:50', '18:30', '로맨틱펀치'],
  ['nutra', '19:10', '20:00', '데이브레이크'],
  ['tree', '11:00', '11:30', '블루화'],
  ['tree', '12:00', '12:40', '더베인'],
  ['tree', '13:20', '14:00', '캔트비블루'],
  ['tree', '14:40', '15:20', '바닐라유니티'],
  ['tree', '16:00', '16:40', '네미시스'],
  ['tree', '17:20', '18:00', '이브'],
  ['tree', '18:50', '19:40', '소란'],
  ['queen', '11:30', '12:00', '소소욘'],
  ['queen', '12:40', '13:20', '라이엇키즈'],
  ['queen', '14:00', '14:40', '타카피'],
  ['queen', '15:20', '16:00', '딕펑스'],
  ['queen', '16:40', '17:20', '트랜스픽션'],
  ['queen', '18:00', '18:50', '솔루션스'],
]

const DAY2: readonly Row[] = [
  ['cuervo', '10:30', '11:10', '신스네이크'],
  ['cuervo', '11:50', '12:30', '스킵잭'],
  ['cuervo', '13:10', '13:50', '소음발광'],
  ['cuervo', '14:30', '15:10', '갤럭시 익스프레스'],
  ['cuervo', '15:50', '16:30', '메써드'],
  ['cuervo', '17:10', '17:50', '크래쉬'],
  ['cuervo', '18:30', '19:10', '노브레인'],
  ['cuervo', '20:00', '20:50', '국카스텐'],
  ['nutra', '10:00', '10:30', '해티스'],
  ['nutra', '11:10', '11:50', '다운헬'],
  ['nutra', '12:30', '13:10', '제로지'],
  ['nutra', '13:50', '14:30', '초록불꽃소년단'],
  ['nutra', '15:10', '15:50', '닥터코어911'],
  ['nutra', '16:30', '17:10', '블랙홀'],
  ['nutra', '17:50', '18:30', '쏜애플'],
  ['nutra', '19:10', '20:00', '크라잉넛'],
  ['tree', '11:00', '11:30', '노야'],
  ['tree', '12:00', '12:40', '맥거핀'],
  ['tree', '13:20', '14:00', '팔칠댄스'],
  ['tree', '14:40', '15:20', '안녕바다'],
  ['tree', '16:00', '16:40', '뷰렛'],
  ['tree', '17:20', '18:00', '내귀에도청장치'],
  ['tree', '18:50', '19:40', '서울전자음악단'],
  ['queen', '11:30', '12:00', '스트레이터스'],
  ['queen', '12:40', '13:20', 'WALKING AFTER U'],
  ['queen', '14:00', '14:40', '심아일랜드'],
  ['queen', '15:20', '16:00', '소닉스톤즈'],
  ['queen', '16:40', '17:20', '레이지본'],
  ['queen', '18:00', '18:50', '극동아시아타이거즈'],
]

const toPerformances = (day: string, prefix: string, rows: readonly Row[]) =>
  rows.map(([stage, start, end, artist], i) => ({ id: `${KEY}-${prefix}-${i + 1}`, stageId: `${KEY}-${stage}`, day, start, end, artist }))

export function createHeroRockSeoul2026(): Festival {
  return {
    id: HERO_ROCK_SEOUL_2026_ID,
    name: '2026 서울 히어로 락 페스티벌',
    startDate: '2026-04-25',
    endDate: '2026-04-26',
    venue: HERO_ROCK_SEOUL.venue,
    stages: (Object.keys(STAGES) as StageKey[]).map((key) => ({ id: `${KEY}-${key}`, name: STAGES[key], ...stageLook(HERO_ROCK_SEOUL, key) })),
    performances: [...toPerformances('2026-04-25', 'd1', DAY1), ...toPerformances('2026-04-26', 'd2', DAY2)],
    pins: HERO_ROCK_SEOUL.pins(),
  }
}
