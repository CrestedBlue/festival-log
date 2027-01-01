import type { Festival } from '../schema'
import { THE_GLOW_2027_ID } from './ids'
import { THE_GLOW } from './series/theGlow'

/**
 * 더 글로우 2027 (THE GLOW 2027, 2027-03-27 – 03-28, KINTEX halls 7, 8, 9 and 10, Goyang): its fourth, one hall more
 * than before by the festival's own count.
 * Source: the official Instagram post "THE GLOW 2027 개최 안내" of 2027-01-01 (instagram.com/theglowseoul/reel/DhpBMyBASv7/)
 * and the official site's notice "THE GLOW 2027 : 기본 정보" of the same day (theglowseoul.com/notice), which names the
 * ticket seller (Melon Ticket) without a product page yet. Made with the timetable and map tabs closed: no line-up,
 * timetable or map yet. The venue and its map pins belong to the festival, not the year: see series/theGlow.ts.
 */
export { THE_GLOW_2027_ID }

/** Admin notices (2027): only the dates, the halls and the ticket seller are out. */
export const THE_GLOW_2027_NOTICES: readonly string[] = [
  '2027년 3월 27일(토)–28일(일) 개최 확정\n킨텍스 제2전시장 7·8·9·10홀',
  '공식 예매처 **멜론티켓**\n예매 일정 발표 전',
  '라인업·타임테이블·행사장 지도 발표 전\n나오는 대로 반영',
]

export function createTheGlow2027(): Festival {
  return {
    id: THE_GLOW_2027_ID,
    name: '더 글로우 2027',
    startDate: '2027-03-27',
    endDate: '2027-03-28',
    venue: THE_GLOW.venue,
    stages: [],
    performances: [],
    pins: THE_GLOW.pins(),
  }
}
