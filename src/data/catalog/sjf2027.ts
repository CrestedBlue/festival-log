import type { Festival } from '../schema'
import { SJF_2027_ID } from './ids'
import { SJF } from './series/sjf'

/**
 * 서울재즈페스티벌 2027 (The 19th Seoul Jazz Festival 2027, 2027-05-21 – 05-23, Olympic Park, Seoul).
 * Source: the official Instagram post "제19회 서울재즈페스티벌 2027 개최 확정" of 2026-12-14
 * (instagram.com/seouljazzfestival/p/Dg9A0aFwvve/). Made with the timetable and map tabs closed: no line-up,
 * timetable or map yet. The venue and its map pins belong to the festival, not the year: see series/sjf.ts.
 */
export { SJF_2027_ID }

/** Admin notices (2027): only the dates and venue are out. */
export const SJF_2027_NOTICES: readonly string[] = [
  '2027년 5월 21일(금)–23일(일) 개최 확정\n올림픽공원',
  '라인업·티켓·타임테이블·행사장 지도 발표 전\n나오는 대로 반영',
]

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
