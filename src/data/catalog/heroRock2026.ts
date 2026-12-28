import lineup1 from '../../assets/lineups/herorock2026-1.webp'
import lineup2 from '../../assets/lineups/herorock2026-2.webp'
import lineup3 from '../../assets/lineups/herorock2026-3.webp'
import type { Festival } from '../schema'
import { HERO_ROCK_2026_ID, HERO_ROCK_2026_KEY as KEY } from './ids'
import type { LineupImage } from './lineup'
import { HERO_ROCK } from './series/heroRock'
import { stageLook } from './series/theme'
import { SELLERS, type TicketSeller } from './tickets'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'

/**
 * 2026 히어로 락 페스티벌 - 인천 (2026-12-18/20, Songdo Convensia, Incheon).
 * Source: Melon Ticket product page (ticket.melon.com/performance/index.htm?prodId=214033), the line-up posts on
 * Instagram (@herorockfestival) and the final timetable post (2026-12-03: instagram.com/p/Dgg6Eq3mFdu — a slide a day
 * in Korean, then the same in English). 49 acts (16 · 16 · 17, as the final line-up post) on two stages, CONDITION X
 * HERO and MOONBEAR X HERO, taking turns back to back; the times are as the slides print them.
 * The venue and its map pins belong to the festival, not the year: see series/heroRock.ts.
 */
export { HERO_ROCK_2026_ID }

/**
 * Admin notices, summarised from the Melon Ticket page and the Instagram posts (2026). The entry and show times come
 * from the entry guide post (2026-11-28: instagram.com/p/DgReepsmGNQ), the line-up change from instagram.com/p/DgRdCOlJ_xD;
 * the food, locker, beer-booth and directions blocks from the 2026-12-08 posts (instagram.com/p/DgrLTshGPWh, DgrL7gXmC9r,
 * DgrOsLcGKlV, DgrY_d_GB1i); the goods block and the F&B zone moving indoors from the 2026-12-10 posts
 * (instagram.com/p/DgwyTvfGArD, DgwyE3RmKwA, DgwxzN8JlRF); the flag and slam blocks from the 2026-12-14 post
 * (instagram.com/p/Dg63GYKp5TJ); the on-site
 * sale, the rest areas and the artist zone from the 2026-12-15 posts (instagram.com/p/Dg9ZYvDpvSX, Dg9a-OOpd7f); the
 * lost and found and the online goods sale from the 2026-12-24 posts (instagram.com/p/DhUNYSymClO, DhUWaIcGEGh).
 */
export const HERO_ROCK_2026_NOTICES: readonly string[] = [
  // one notice, one line per point (the user, 2026-12-03)
  '터치드 출연 취소(멤버 건강 문제)\n' +
    '일요일 1일권 전액 환불: 11/30(월) 14:00 – 12/2(수) 17:00\n' +
    '멜론티켓 고객센터(1899-0042) 접수 · 직접 취소 시 수수료 발생',
]

/** The notices as topic blocks on the info tab (the user, 2026-11-26: every festival in this format). The pictures are the shared set. */
export const HERO_ROCK_2026_NOTICE_BLOCKS: readonly NoticeBlock[] = [
  noticeBlock('entry', '입장', [
    '**입장** 메인 게이트 금 **11:00** · 토·일 **10:00**',
    '티켓부스 금 **10:30** · 토·일 **9:30**',
    '**모바일 티켓**만 입장 가능 · 멜론티켓 앱 › 마이티켓 › 예매내역',
    '할인(장애인·국가유공자·미성년자 30%)은 **증빙** 지참',
    '증빙 없으면 현장에서 **차액**',
  ]),
  noticeBlock('booking', '예매', [
    '**예매** 멜론티켓 · 일반 **10/28(수) 14:00** 오픈',
    '3일권 **129,000원** · 2일권 **119,000원** · 1일권 **77,000원**',
    '2일권은 금토·토일·금일',
    '1인 **4매**까지 · 매진 뒤엔 **취소표**만 구매 가능',
    '관람 당일·취소 마감 뒤 **취소·환불 불가**',
    '**현장 판매** 티켓존 현장판매부스 · 티켓 오픈 **30분 뒤**부터',
    '현장가 3일권 **139,000원** · 2일권 **129,000원** · 1일권 **88,000원**',
  ], '2026-10-28'),
  noticeBlock('stage', '이벤트', [
    '**이벤트** 입장 때 **깃발** 제시하면 **생수 교환권** 증정',
    '교환권 수령은 **티켓존 초대권 부스** · 1인 **1매**',
    '생수 교환은 공연장 안 **워터바**',
    '**깃발 보관함** FOH 왼편·오른편, 로비 게이트 인근',
  ]),
  noticeBlock('goods', '굿즈', [
    '**굿즈** 오피셜 MD 부스는 **FOH 뒤편**',
    '**온라인 판매** 베리즈샵·카카오톡 선물하기 · **12/24(목) 15:00**–소진 시',
    '재고는 **일자별** 운영 · 조기 품절·마감 가능',
    'LACUNA COIL·MARTY FRIEDMAN MD는 **금·토** 판매 예정',
    '**사전구매** Berriz 앱 · **12/10(목) 18:00 – 12/16(수) 23:59**',
    '현장 수령 금 **11:00–17:00** · 토·일 **10:00–17:00**',
    '**선택한 수령일**의 예약 시간에만 수령 가능',
    '**페스티벌 티켓** 소지자만 수령 가능 · 앱 **QR코드** 제시, 캡처본 제한',
    '미수령 주문은 다음 날 **자동 취소·전액 환불**',
    '**단순 변심** 교환·환불 불가',
    '**HERO 아티스트존** 아티스트별 MD·프로그램, 운영 여부 상이',
    '불량품은 **수령 당일** MD 부스 · **구매 내역·언박싱 영상** 지참',
  ]),
  noticeBlock('picnic', '휴식 공간', [
    '**휴식 공간** 로비·히어로 휴식공간, 푸드&휴식공간',
    '**로비 휴식공간** 음식물 섭취 **불가** · 음료 반입 가능',
    '**히어로 휴식공간** 스크린으로 공연 관람',
    '**히어로 휴식공간** 음식물·음료 반입 **불가** · 생수만 반입 가능',
  ]),
  noticeBlock('food', '음식', [
    '**음식** 실내공연장 안 **F&B존**',
    '야외 **포장마차존**은 행정 방침에 따라 **실내 운영**으로 변경',
    'F&B 메뉴 일부 조정 가능 · 확정 후 공지',
    '**카드·현금** 결제 모두 가능',
    '맥주는 **주류부스** 판매 · 행사장 안 **문베어 부스** 운영',
    '주류 구매는 **성인인증 손목밴드** 착용 시 가능',
    '성인인증 손목밴드는 **외부 손목밴드 부스**에서 미리 수령',
  ]),
  noticeBlock('lockers', '물품보관소', [
    '**물품보관소** 티켓부스 왼편 **2층**',
    '금 **10:00–23:00** · 토·일 **9:00–23:00**',
    '일반짐(약 50×60cm) **7,000원** · 캐리어 등 대형짐 **10,000원**',
    '**1일 기준** · 다시 맡길 때마다 **3,000원** · 카드·현금 가능',
    '**보관 번호표** 지참 · 분실 시 본인 확인 후 수령',
    '현금·귀중품·노트북·유리병·음식물·위험물 **보관 불가**',
    '운영 시간 뒤 남은 짐은 **분실물** 처리',
  ]),
  noticeBlock('directions', '오는 길', [
    '**오는 길** 인천 1호선 **인천대입구역** 도보 약 **10분**',
    '송도컨벤시아 정류장 순환41·6·6-1·8·9·303-1·4402',
    '컨벤시아 정류장 순환43·6-1·9·303-1·1301·4402·M6724',
    '송도컨벤시아남문 정류장 **16-1**',
    '더샵퍼스트월드(서문) 순환43·6-1·9·303-1·1301·4402·M6724',
    '교통 혼잡 예상, **대중교통** 권장',
    '주차·도로 사정으로 입장이 늦어도 **당일 환불 불가**',
  ]),
  noticeBlock('lostfound', '분실물', [
    '**분실물** 이메일 접수 **2026/12/24 – 2027/1/7**',
    '분실물 번호·사진·접수 주소는 공식 인스타 **12/24 글**',
    '메일 제목 **[히어로락페스티벌분실물]분실물번호**',
    '본문에 **본인 물품 증빙**·성함·연락처·주소 기재',
    '접수 마감 뒤 **착불 택배** 발송 · 국내만 가능',
    '기간 내 미접수 물품은 **폐기** · 신분증류는 **경찰서** 인계',
    '신용·체크카드는 보관 없이 **전량 파기**',
  ]),
  noticeBlock('rules', '깃발·슬램', [
    '**깃발·슬램** 타인에게 위험하지 않은 크기의 **깃발**만 반입 가능',
    '깃발은 타인의 **시야**를 가리지 않게 사용',
    '촬영·연출 방해, 혐오감 주는 그림·문구는 **제재 가능**',
    '**슬램**은 **스탠딩 구역** 안에서 허용',
    '과도한 밀치기·뛰어넘기·위험한 행동 **금지**',
    '어린이·고령자·임산부 등 **보호 대상** 주변은 참여 자제',
    '공연장 장비·조명·구조물 **손대기 금지**',
    '개인 소지품 **분실**, 신체 접촉 **부상** 주의',
  ]),
]

/** Official ticket seller: Melon Ticket, as the Instagram ticket posts say. */
export const HERO_ROCK_2026_TICKETS: readonly TicketSeller[] = [SELLERS.melon(214033)]

/** Official line-up posters in the order they were announced (add each new one at the end). */
export const HERO_ROCK_2026_LINEUP: readonly LineupImage[] = [
  {
    src: lineup1,
    label: '1차 라인업',
    alt:
      '2026 히어로 락 페스티벌 인천 1차 라인업 포스터: YB, 부활, 국카스텐, LACUNA COIL, 데이브레이크, 크라잉넛, ' +
      'MARTY FRIEDMAN, 쏜애플, 터치드, 로맨틱펀치, GUMX, QWER, HANABIE., Sable Hills, 브로큰 발렌타인, 카디, ' +
      '극동아시아타이거즈 외. 2026년 12월 18일(금)·19일(토)·20일(일), 송도컨벤시아',
    width: 700,
    height: 880,
  },
  {
    src: lineup2,
    label: '2차 라인업',
    alt:
      '2026 히어로 락 페스티벌 인천 2차 라인업 포스터. 12월 18일(금): 부활, 쏜애플, 노브레인, 카디, 솔루션스, ' +
      '너드커넥션, 송소희, 캔트비블루, 크랙샷, 롤링쿼츠, 더 픽스, 심아일랜드. 12월 19일(토): YB, LACUNA COIL, ' +
      'MARTY FRIEDMAN, 크라잉넛, GUMX, HANABIE., Sable Hills, 극동아시아타이거즈, 크래쉬, 디아블로, 메써드, ' +
      '브로큰 발렌타인. 12월 20일(일): 국카스텐, 데이브레이크, 로맨틱펀치, 터치드, QWER, 소란, 3호선 버터플라이, ' +
      '서울전자음악단, 해리빅버튼, 갤럭시익스프레스, 아시안체어샷, 아디오스오디오 외. 송도컨벤시아',
    width: 700,
    height: 875,
  },
  {
    // the final line-up (Instagram 2026-12-03, instagram.com/p/Dgg5zvpGJgG): its Korean poster, the same names as the post
    src: lineup3,
    label: '최종 라인업',
    alt:
      '2026 히어로 락 페스티벌 인천 최종 라인업 포스터. 12월 18일(금) CONDITION X HERO: 부활, 노브레인, 솔루션스, 송소희, ' +
      '크랙샷, 더 픽스, 심아일랜드, 레드씨 / MOONBEAR X HERO: 쏜애플, 카디, 너드커넥션, 캔트비블루, 롤링쿼츠, 레이지본, 루아멜, ' +
      '퓨처피어클럽. 12월 19일(토) CONDITION X HERO: YB, MARTY FRIEDMAN, GUMX, Sable Hills, 크래쉬, 메써드, 가이즈, 결 / ' +
      'MOONBEAR X HERO: LACUNA COIL, 크라잉넛, HANABIE., 극동아시아타이거즈, 디아블로, 브로큰 발렌타인, 제로지, 해티스. ' +
      '12월 20일(일) CONDITION X HERO: 국카스텐, 로맨틱펀치, QWER, 서울전자음악단, 갤럭시익스프레스, 아시안체어샷, 라쿠나, 더베인, ' +
      '아월 / MOONBEAR X HERO: 데이브레이크, 소란, 3호선 버터플라이, 해리빅버튼, 내귀에도청장치, 아디오스오디오, 드래곤포니, ' +
      '피싱걸스. 송도컨벤시아',
    width: 700,
    height: 875,
  },
]

// the sponsor part only: every stage is "… X HERO STAGE", which would only take room (the user, 2026-12-04)
const STAGES = {
  condition: 'CONDITION',
  moonbear: 'MOONBEAR',
} as const

type StageKey = keyof typeof STAGES
type Row = readonly [stage: StageKey, start: string, end: string, artist: string]

// Each stage in time order, names as the Korean slides print them.
const DAY1: readonly Row[] = [
  ['moonbear', '11:30', '12:00', '퓨처피어클럽'],
  ['condition', '12:00', '12:40', '레드씨'],
  ['moonbear', '12:40', '13:20', '루아멜'],
  ['condition', '13:20', '14:00', '심아일랜드'],
  ['moonbear', '14:00', '14:40', '레이지본'],
  ['condition', '14:40', '15:20', '더 픽스'],
  ['moonbear', '15:20', '16:00', '롤링쿼츠'],
  ['condition', '16:00', '16:40', '크랙샷'],
  ['moonbear', '16:40', '17:20', '캔트비블루'],
  ['condition', '17:20', '18:00', '송소희'],
  ['moonbear', '18:00', '18:40', '너드커넥션'],
  ['condition', '18:40', '19:20', '솔루션스'],
  ['moonbear', '19:20', '20:00', '카디'],
  ['condition', '20:00', '20:40', '노브레인'],
  ['moonbear', '20:40', '21:30', '쏜애플'],
  ['condition', '21:30', '22:20', '부활'],
]

const DAY2: readonly Row[] = [
  ['moonbear', '10:30', '11:00', '해티스'],
  ['condition', '11:00', '11:40', '결'],
  ['moonbear', '11:40', '12:20', '제로지'],
  ['condition', '12:20', '13:00', '가이즈'],
  ['moonbear', '13:00', '13:40', '브로큰 발렌타인'],
  ['condition', '13:40', '14:20', '메써드'],
  ['moonbear', '14:20', '15:00', '디아블로'],
  ['condition', '15:00', '15:40', '크래쉬'],
  ['moonbear', '15:40', '16:20', '극동아시아타이거즈'],
  ['condition', '16:25', '17:10', 'Sable Hills'],
  ['moonbear', '17:15', '18:00', 'HANABIE.'],
  ['condition', '18:00', '18:45', 'GUMX'],
  ['moonbear', '18:45', '19:30', '크라잉넛'],
  ['condition', '19:35', '20:25', 'MARTY FRIEDMAN'],
  ['moonbear', '20:30', '21:30', 'LACUNA COIL'],
  ['condition', '21:30', '22:30', 'YB'],
]

const DAY3: readonly Row[] = [
  ['condition', '10:30', '11:00', '아월'],
  ['moonbear', '11:00', '11:40', '피싱걸스'],
  ['condition', '11:40', '12:20', '더베인'],
  ['moonbear', '12:20', '13:00', '드래곤포니'],
  ['condition', '13:00', '13:40', '라쿠나'],
  ['moonbear', '13:40', '14:20', '아디오스오디오'],
  ['condition', '14:20', '15:00', '아시안체어샷'],
  ['moonbear', '15:00', '15:40', '내귀에도청장치'],
  ['condition', '15:40', '16:20', '갤럭시익스프레스'],
  ['moonbear', '16:20', '17:00', '해리빅버튼'],
  ['condition', '17:00', '17:40', '서울전자음악단'],
  ['moonbear', '17:40', '18:20', '3호선 버터플라이'],
  ['condition', '18:20', '19:00', 'QWER'],
  ['moonbear', '19:00', '19:40', '소란'],
  ['condition', '19:40', '20:20', '로맨틱펀치'],
  ['moonbear', '20:20', '21:10', '데이브레이크'],
  ['condition', '21:10', '22:00', '국카스텐'],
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

export function createHeroRock2026(): Festival {
  return {
    id: HERO_ROCK_2026_ID,
    name: '2026 히어로 락 페스티벌 - 인천',
    startDate: '2026-12-18',
    endDate: '2026-12-20',
    venue: HERO_ROCK.venue,
    stages: (Object.keys(STAGES) as StageKey[]).map((key) => ({ id: `${KEY}-${key}`, name: STAGES[key], ...stageLook(HERO_ROCK, key) })),
    performances: [
      ...toPerformances('2026-12-18', 'd1', DAY1),
      ...toPerformances('2026-12-19', 'd2', DAY2),
      ...toPerformances('2026-12-20', 'd3', DAY3),
    ],
    pins: HERO_ROCK.pins(),
  }
}
