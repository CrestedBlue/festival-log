import type { Festival } from '../schema'
import { SJF_2027_ID } from './ids'
import { SJF } from './series/sjf'
import { SELLERS, type TicketSeller } from './tickets'

/**
 * 서울재즈페스티벌 2027 (The 19th Seoul Jazz Festival 2027, 2027-05-21 – 05-23, Olympic Park, Seoul).
 * Source: the official Instagram post "제19회 서울재즈페스티벌 2027 개최 확정" of 2026-12-14
 * (instagram.com/seouljazzfestival/p/Dg9A0aFwvve/); blind tickets from the post of 2026-12-16 (…/p/Dg_m6cvkcCp/), sold out from the post of 2026-12-23 (…/p/DhRnRRTR-3V/). Made with the timetable and map tabs closed: no line-up,
 * timetable or map yet. The venue and its map pins belong to the festival, not the year: see series/sjf.ts.
 */
export { SJF_2027_ID }

/** Admin notices (2027): only the dates and venue are out. */
export const SJF_2027_NOTICES: readonly string[] = [
  '2027년 5월 21일(금)–23일(일) 개최 확정\n올림픽공원',
  '블라인드 티켓 **매진**(12/23 멜론티켓)\n**취소 티켓**만 **12/29(화) 23:59**까지 예매 가능\n3일권 **390,000원** · 한 ID당 **2매** 제한',
  '라인업·타임테이블·행사장 지도 발표 전\n나오는 대로 반영',
]

/** The blind tickets' seller, as the official post of 2026-12-22 links it (…/reel/DhPCbCii-l5/). */
export const SJF_2027_TICKETS: readonly TicketSeller[] = [SELLERS.melon(214538)]

export function createSjf2027(): Festival {
  return {
    id: SJF_2027_ID,
    name: '서울재즈페스티벌 2027',
    startDate: '2027-05-21',
    endDate: '2027-05-23',
    venue: SJF.venue,
    stages: [],
    performances: [],
    pins: SJF.pins(),
  }
}
