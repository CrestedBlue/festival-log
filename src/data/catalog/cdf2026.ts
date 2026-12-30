import lineup1 from '../../assets/lineups/cdf2026-1.webp'
import lineup2 from '../../assets/lineups/cdf2026-2.webp'
import lineup3 from '../../assets/lineups/cdf2026-3.webp'
import type { Festival } from '../schema'
import { CDF_2026_ID, CDF_2026_KEY as KEY } from './ids'
import type { LineupImage } from './lineup'
import { CDF } from './series/cdf'
import { stageLook } from './series/theme'
import { SELLERS, type TicketSeller } from './tickets'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'

/**
 * 카운트다운 판타지 2026-2027 (COUNTDOWN FANTASY 2026-2027, 2026-12-31 13:30 – 2027-01-01 05:00, KINTEX halls 6–9).
 * Source: the official Instagram (@countdownfantasy): the first line-up post (2026-10-06), the second (2026-11-03), the final (2026-12-01), the ticket posts
 * (10-12, 10-13), the show-times post (10-21), the priority-entry ticket post (11-26), the on-site contents post (12-03), and
 * the festival map (2026-12-08: instagram.com/p/DgrqPmbEq0Y, redone with each space's hours 12-22:
 * …/p/DhPrq0Qn0M5/) and timetable (12-08: instagram.com/p/DgrqyAEErxP) posts; the MD (12-24: …/p/DhU1Ndvgb_j/, 12-25:
 * …/p/DhXaCVYH6U8/), D-5 (12-26: …/p/DhZ-xdfn1rR/, mintpaper.co.kr/posts/4895) and D-4 (12-27: …/p/DhcjnOgnwP6/,
 * mintpaper.co.kr/posts/4894) posts; the D-3 guide (12-28: …/p/DhfPTSmn5gh/, mintpaper.co.kr/posts/4896); the D-2
 * ticket and carry-in guide (12-29: …/p/DhhtMo4n6Cn/, mintpaper.co.kr/posts/4899); the door-sales post (12-30:
 * …/p/DhkM8fVyxD-/), the D-1 post (12-30: …/p/DhkbF27H22X/) and the photo booth post with PHOTOGRAY (12-30:
 * instagram.com/photogray_official/p/Dhj4tgEGDJU/); the
 * notices on the NOL ticket page (nol.yanolja.com/ticket/products/26014568).
 * One day on the official posts ("12월 31일 단 하루") though it runs past midnight, so it starts and ends on 12-31 and the
 * times after midnight are as the timetable prints them.
 * The venue and its map pins belong to the festival, not the year: see series/cdf.ts.
 */
export { CDF_2026_ID }

/** Admin notices, summarised from the official Instagram posts and the NOL ticket page (2026). */
export const CDF_2026_NOTICES: readonly string[] = [
  '12월 31일(목) 13:20 – 1월 1일 새벽 5:00\n무대 3개',
  '**VIVID PLANET 27** 카운트다운 이벤트\n**CNBLUE** 공연 뒤 **LUCY** 무대 세팅 중 진행\n두 팀 멤버가 **돌출무대**에서 함께',
  '공연 날 외부 추위 · 1월 1일 최저 **-13°C** 예보\n실내 행사장은 다소 더울 수 있음 · **옷차림** 참고',
]

/** The notices as topic blocks on the info tab (the user, 2026-11-26: every festival in this format). The pictures are the shared set. */
export const CDF_2026_NOTICE_BLOCKS: readonly NoticeBlock[] = [
  noticeBlock('entry', '입장', [
    '**입장** **6홀 티켓부스** 먼저 방문 · **12:30–05:30** · 손목밴드 착용',
    '**VIVID PLANET 27** 13:20 · 우선 2층 8A, 일반 1층 7B 게이트',
    '**STATION STARDUST** 14:50 · 우선 2층 9B, 일반 1층 10A 통과',
    '**WHITEMOON LOUNGE** 17:00 · 1층 7B 게이트',
    '모바일 티켓 QR 전날 **20:00**부터 예매처 앱 · **캡처·사본 불가** · 티켓·신분증 없으면 **입장·환불 불가**',
    '**신분증** 주민등록증·면허증·유효 여권(신여권은 여권정보증명서)·모바일 신분증(정부24·PASS)',
    '주민등록증 미발급자 청소년증·유효 여권·**사진·생년월일** 있는 학생증',
    '외국인 유효 여권·외국인등록증 · **사원증·공무원증·건강보험증·등본 인정 불가**',
    '우선입장은 **전용 부스** 지류티켓 수령 → 게이트 앞 번호순 · **일행 동반입장 불가**',
    '손목밴드 **재발급·양도·대여 불가** · 재판매 **불법**, 적발 시 **즉시 퇴장**',
    '**직계가족** 계정 예매만 대리 수령 가능 · 두 사람 **실물 신분증**·가족관계 증명 지참',
    '2매 예매 시 동행인 대신 수령 불가 · **예매자**와 함께 티켓부스 방문',
  ]),
  noticeBlock('booking', '예매', [
    '**예매** 1일권 **121,000원** · 1인 **2매**까지',
    '예매 마감 **12/30(수) 17:00**',
    '**현장 판매** 잔여 티켓 한정 **13:00**부터 · 인포메이션 부스 · **130,000원**',
    '현장 판매 티켓 **현금·카드** 결제 가능 · **취소·변경·환불 불가**',
    '개인 거래·암표로 산 티켓은 **입장 불가**',
    '우선입장권은 **NOL**에서만 판매 · 1인 **1매**',
    'NOL 공연 티켓 구매자만 구매 가능',
    '우선입장권 구매 시 공연 티켓은 NOL에서 **1매**만 구매 가능',
    '우선입장권 오픈 **12/2(수) 18:00** · **22,000원**',
    '우선입장권 2종 **VIVID PLANET 27**(8홀) · **STATION STARDUST**(9홀)',
  ], '2026-12-02'),
  noticeBlock('stage', '공연·현장 콘텐츠', [
    '**공연·현장 콘텐츠** 모든 스테이지 **스탠딩존**',
    '마지막 공연 **15분 뒤** 출입 불가 · 남은 물품 **전량 폐기**',
    '**콘텐츠존** 7홀 · **13:20–05:00**',
    '사전 접수 **13:20**부터 선착순 · **대리 신청 불가** · 빈자리는 현장 접수',
    '**소리지르는 네가 챔피언** 15:50–19:50 · 상품 **양주**',
    '상품 **새 신발**(헌신새신)·**한우**(베개싸움)·**하이디라오**(양말)',
    '깔롱 de 카다판 **14:00–02:00** · 우승자 **내년 CDF 티켓** · 무대 위 소감 발표',
    '새.복.받 세배 이벤트 · **럭키 민티 복권** · 아티스트 2팀 민티 변신',
    '유희-왕 선발대회 상품 **홍삼** · 컬링은 **팀전**',
    '베개싸움 여성부 **19:50–20:15** · 남성부 **20:15–20:40**',
    '**DIY 깃발 만들기** · **컬처부스** 7팀 · **1인용 트램펄린**(안전 유의)',
    '**슬립존** 8홀 **13:20–04:30** · VIVID 종료 후 20–30분 재정비',
  ]),
  noticeBlock('goods', 'MD·아티스트 부스', [
    '**MD·아티스트 부스** 민트샵 **7B홀** · **13:20–05:00**',
    '공식 MD·후드후드 협업·민트페이퍼 20주년·아티스트 MD',
    '수량 소진 시 **조기 품절** · 일부 바이닐은 **Record Lounge** 부스',
    '**아티스트 부스** 7B홀 · 부스별 운영 시간 상이',
    'MD can\'t be blue **14:00–18:30** · LOVE FNC·MPMG **14:00–23:00**',
    'MD 극동아시아타이거즈 **16:00–20:00** · 지소쿠리클럽 **17:00–20:00**',
    'MD 실리카겔·IDIOTAPE **17:00–02:00** · LUCY **18:00–00:00**(구매 특전)',
    '팬사인회 컨파인드 화이트 **16:00–17:00** · FuturePeerClub **19:00–20:00**',
    '팬사인회 지소쿠리클럽 **19:30–20:00** · IDIOTAPE **00:30–01:00**',
    'Tokai의 레모네이드 **17:30–19:30**',
    '팬사인회·Tokai 부스는 **사전 신청** 필요 · 방법은 아티스트 공식 SNS',
    '**미성년자 특전** 2008–2016년생 · 7B홀 **콘텐츠존** · 본인·보호자 연락처 수집 동의',
  ]),
  noticeBlock('photo', '포토부스', ['**포토부스** 포토그레이 · **7홀·10홀** · **11:00–05:30**', '카운트다운 판타지 **전용 프레임** 촬영']),
  noticeBlock('food', '푸드존', [
    '**푸드존** 10A홀 · **12:30–03:00**',
    '음식은 **지정 구역**에서만 취식 · **스테이지 반입 불가**',
    '주류는 **성인인증 손목밴드** 착용 후 구매',
    '성인인증 손목밴드 **주류 부스** 수령 · **신분증** 없으면 구매 불가',
  ]),
  noticeBlock('lockers', '물품보관소', ['**물품보관소** 6홀 · **12:30–05:30**', '보관료 **5,000원** · 재보관료 **1,000원**', '운영 시간은 공연 종료 시각에 따라 변동 가능']),
  noticeBlock('lostfound', '분실물', ['**분실물** 습득·접수는 현장 **인포메이션**']),
  noticeBlock('directions', '오는 길', [
    '**오는 길** 귀가행 **무료 셔틀버스** · 편도',
    '**유료 카카오 셔틀**과 **무료 셔틀버스**는 정차 위치 상이',
    '제2전시장 **10홀 앞** → **합정역 인근**',
    '**1월 1일(금) 00:30–05:30** 순환 운행 · 총 25대',
    '차량별 정원이 차면 **바로 출발**',
    '탑승 시 **관람 손목밴드** 확인',
    'GTX-A 서울 방면 막차 **00:42** · 첫차 **05:34**',
    'GTX-A 운정중앙 방면 막차 **00:55** · M7731 **00:45**',
  ]),
  noticeBlock('rules', '반입·금지', [
    '**반입·금지** 짐 최소화 · **500ml 이하 PET** 물·음료만 가능',
    '돗자리·피크닉 매트·의자·테이블·에어베드·에어소파 **반입 금지**',
    '장우산·장양산·화약류·위험물, 외부 음식·주류, 병·캔 **반입 금지**',
    '캐리어·자전거·킥보드 등 **바퀴 달린 물품** 반입 금지 · 휠체어·유모차 가능',
    '망원렌즈·드론·삼각대·모노포드·**전문 녹음 장비** 반입 금지',
    '입장 시 **소지품 검사** · 큰 가방·짐이 많으면 **입장 제한**',
    '**짐 방치·자리 맡기 금지** · 이동 조치, 분실·훼손 책임 없음',
    '손목밴드 **분철 금지** · 자르거나 나누면 **즉시 퇴장**·법적 조치 가능',
    '**깃발** **5m 이하** · 시야를 막지 않는 위치 · 불쾌감·혐오감 주는 깃발 **제한**',
    '공연 **촬영·녹화·생중계 금지** · 기념 촬영만 가능',
    '**슬램**은 지정된 **슬램존**에서만 가능 · 과도한 행위 자제',
    '슬램존 STATION·VIVID **콘솔 뒤편** · WHITEMOON **콘솔 좌측** · 게이트에서 먼 쪽',
  ]),
]

/** Official ticket sellers, in the order the official posts and Mint Paper's link page (linktr.ee/mintpaper) list them. */
export const CDF_2026_TICKETS: readonly TicketSeller[] = [SELLERS.nol(26014568), SELLERS.yes24(60590), SELLERS.naver(1754451, 8124828), SELLERS.twoTm(10888)]

/** Official line-up posters in the order they were announced (add each new one at the end). */
export const CDF_2026_LINEUP: readonly LineupImage[] = [
  {
    src: lineup1,
    label: '1차 라인업',
    alt:
      '카운트다운 판타지 2026-2027 1차 라인업 포스터: 극동아시아타이거즈, LOW HIGH LOW, THE SOLUTIONS, 실리카겔, AxMxP, ' +
      'FTISLAND, OYSTERS, ONEWE, IDIOTAPE, KARDI, 포져군단, 혁오 외. 2026년 12월 31일, 킨텍스 7·8홀',
    width: 700,
    height: 875,
  },
  {
    src: lineup2,
    label: '2차 라인업',
    alt:
      '카운트다운 판타지 2026-2027 2차 라인업 포스터: 극동아시아타이거즈, 까치산, Dragon Pony, Lacuna, LOW HIGH LOW, Redoor, ' +
      'THE SOLUTIONS, 실리카겔, CNBLUE, AxMxP, FTISLAND, OYSTERS, ONEWE, IDIOTAPE, 지소쿠리클럽, KARDI, 캔트비블루, 터치드, ' +
      '포져군단, 혁오 외. 2026년 12월 31일, 킨텍스 7·8홀. 최종 라인업은 12월 1일 발표',
    width: 700,
    height: 875,
  },
  {
    src: lineup3,
    label: '최종 라인업',
    alt:
      '카운트다운 판타지 2026-2027 최종 라인업 포스터. STATION STARDUST: 혁오, 실리카겔, 터치드, Lacuna, 극동아시아타이거즈, Dragon Pony, ' +
      '지소쿠리클럽, 나상현씨밴드, 까치산, Tokai. VIVID PLANET 27: LUCY, CNBLUE, FTISLAND, Redoor, ONEWE, 오월오일, 캔트비블루, AxMxP, ' +
      '컨파인드 화이트, 58D. WHITEMOON LOUNGE: THE SOLUTIONS, IDIOTAPE, 초록불꽃소년단, KARDI, LOW HIGH LOW, 포져군단, OYSTERS, LIFERADIO, 산보, ' +
      'FuturePeerClub. DJ Funkin Cat. 2026년 12월 31일, 킨텍스 6·7·8·9·10홀. 타임테이블은 12월 15일 공개',
    width: 700,
    height: 875,
  },
]

// The timetable's columns, left to right: three stages and the contents & events of hall 7.
const STAGES = {
  station: 'STATION STARDUST',
  vivid: 'VIVID PLANET 27',
  whitemoon: 'WHITEMOON LOUNGE',
  contents: 'CONTENTS & EVENT',
} as const

type StageKey = keyof typeof STAGES
type Row = readonly [start: string, end: string, artist: string]

// Names as the timetable prints them large. LUCY (00:20-) and Lacuna (02:00-) have no end printed: the ends are their
// halls' closing times on the festival map post (VIVID PLANET 27 01:10, STATION STARDUST 02:40) — 대략.
const SETS: Record<Exclude<StageKey, 'contents'>, readonly Row[]> = {
  station: [
    ['15:30', '16:10', 'Tokai'],
    ['16:30', '17:10', '까치산'],
    ['17:30', '18:10', '나상현씨밴드'],
    ['18:30', '19:10', '지소쿠리클럽'],
    ['19:30', '20:20', 'Dragon Pony'],
    ['20:40', '21:30', '극동아시아타이거즈'],
    ['22:00', '22:50', '터치드'],
    ['23:20', '00:20', '혁오'],
    ['00:50', '01:40', '실리카겔'],
    ['02:00', '02:40', 'Lacuna'],
  ],
  vivid: [
    ['14:00', '14:30', '58D'],
    ['14:50', '15:30', '컨파인드 화이트'],
    ['15:50', '16:30', 'AxMxP'],
    ['16:50', '17:30', '캔트비블루'],
    ['17:50', '18:40', '오월오일'],
    ['19:00', '19:50', 'ONEWE'],
    ['20:20', '21:10', 'Redoor'],
    ['21:40', '22:30', 'FTISLAND'],
    ['23:00', '23:50', 'CNBLUE'],
    ['00:20', '01:10', 'LUCY'],
  ],
  whitemoon: [
    ['17:30', '18:10', 'FuturePeerClub'],
    ['18:30', '19:10', '산보'],
    ['19:30', '20:10', 'OYSTERS'],
    ['20:30', '21:10', '포져군단'],
    ['21:30', '22:10', 'LOW HIGH LOW'],
    ['22:30', '23:20', '초록불꽃소년단'],
    ['23:50', '00:40', 'THE SOLUTIONS'],
    ['01:00', '01:50', 'KARDI'],
    ['02:10', '02:50', 'LIFERADIO'],
    ['03:10', '04:00', 'IDIOTAPE'],
    ['04:00', '05:00', 'DJ Funkin Cat'],
  ],
}

// The CONTENTS & EVENT column. 소리지르는 네가 챔피언 (15:50-19:50, in the all-day box) overlaps these: in the notices.
const EVENTS: readonly Row[] = [
  ['14:50', '15:20', '새·복·받'],
  ['15:50', '16:40', '밴드판 컬링 선수권 대회'],
  ['17:30', '18:00', '새·복·받'],
  ['18:30', '19:20', '헌 신 줄게 새 신 다오'],
  ['19:50', '20:40', '베 개(犬) 싸움 챔피언쉽'],
  ['21:00', '21:40', '양말의 온도'],
  ['22:10', '22:40', '새·복·받'],
  ['01:10', '01:40', '새·복·받'],
]

const DAY = '2026-12-31'
const toPerformances = (stage: StageKey, rows: readonly Row[], tag = '') =>
  rows.map(([start, end, artist], index) => ({
    id: `${KEY}-d1-${stage}${tag}-${String(index).padStart(2, '0')}`,
    stageId: `${KEY}-${stage}`,
    day: DAY,
    artist,
    start,
    end,
  }))

export function createCdf2026(): Festival {
  return {
    id: CDF_2026_ID,
    name: '카운트다운 판타지 2026-2027',
    startDate: DAY,
    endDate: DAY,
    venue: CDF.venue,
    stages: (Object.keys(STAGES) as StageKey[]).map((key) => ({ id: `${KEY}-${key}`, name: STAGES[key], ...stageLook(CDF, key) })),
    performances: [
      ...toPerformances('station', SETS.station),
      ...toPerformances('vivid', SETS.vivid),
      ...toPerformances('whitemoon', SETS.whitemoon),
      ...toPerformances('contents', EVENTS, '-event'),
    ],
    pins: CDF.pins(),
  }
}
