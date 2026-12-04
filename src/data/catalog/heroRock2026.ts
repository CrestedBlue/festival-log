import lineup1 from '../../assets/lineups/herorock2026-1.webp'
import lineup2 from '../../assets/lineups/herorock2026-2.webp'
import lineup3 from '../../assets/lineups/herorock2026-3.webp'
import type { Festival } from '../schema'
import { HERO_ROCK_2026_ID } from './ids'
import type { LineupImage } from './lineup'
import { HERO_ROCK } from './series/heroRock'
import { SELLERS, type TicketSeller } from './tickets'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'

/**
 * 2026 히어로 락 페스티벌 - 인천 (2026-12-18/20, Songdo Convensia, Incheon).
 * Source: Melon Ticket product page (ticket.melon.com/performance/index.htm?prodId=214033), and the 2nd line-up post on
 * Instagram (@herorockfestival, 2026-10-26: instagram.com/p/De_DYNHCWuJ).
 * The line-up is out but the timetable is not, so there are no stages or performances yet: the timetable
 * tab shows the line-up posters instead. Fill them in once the official timetable is out.
 * The venue and its map pins belong to the festival, not the year: see series/heroRock.ts.
 */
export { HERO_ROCK_2026_ID }

/**
 * Admin notices, summarised from the Melon Ticket page and the Instagram posts (2026). The entry and show times come
 * from the entry guide post (2026-11-28: instagram.com/p/DgReepsmGNQ), the line-up change from instagram.com/p/DgRdCOlJ_xD.
 */
export const HERO_ROCK_2026_NOTICES: readonly string[] = [
  // one notice, one line per point (the user, 2026-12-03)
  '터치드 출연 취소(멤버 건강 문제)\n' +
    '일요일 1일권 전액 환불: 11/30(월) 14:00 – 12/2(수) 17:00\n' +
    '멜론티켓 고객센터(1899-0042) 접수 · 직접 취소 시 수수료 발생\n' +
    '최종 라인업·타임테이블 추후 공지',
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
  noticeBlock('stage', '공연', [
    '**공연** 금 **11:30–22:20**',
    '토 **10:30–22:30** · 일 **10:30–22:00**',
    '게이트·공연 시간은 현장 상황에 따라 **변동 가능**',
  ]),
  noticeBlock('booking', '예매', [
    '**예매** 멜론티켓 · 일반 **10/28(수) 14:00** 오픈',
    '3일권 **129,000원** · 2일권 **119,000원** · 1일권 **77,000원**',
    '2일권은 금토·토일·금일',
    '1인 **4매**까지 · 매진 뒤엔 **취소표**만 구매 가능',
    '관람 당일·취소 마감 뒤 **취소·환불 불가**',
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

export function createHeroRock2026(): Festival {
  return {
    id: HERO_ROCK_2026_ID,
    name: '2026 히어로 락 페스티벌 - 인천',
    startDate: '2026-12-18',
    endDate: '2026-12-20',
    venue: HERO_ROCK.venue,
    stages: [],
    performances: [],
    pins: HERO_ROCK.pins(),
  }
}
