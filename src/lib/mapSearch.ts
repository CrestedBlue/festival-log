import { t } from '../i18n'

/** A link that opens a map service's search for the venue (its app on a phone when installed, else the web). */
export interface MapSearchLink {
  label: string
  url: string
}

/**
 * The venue name as a map service finds it: without the hall numbers ("킨텍스 제2전시장 6·7·8·9홀" → "킨텍스
 * 제2전시장") and without a note in brackets ("201P (신촌 201punks)" → "201P").
 */
export function venueSearchQuery(venueName: string): string {
  return venueWithoutHalls(venueName.replace(/\s*\([^)]*\)\s*$/, ''))
}

/** The venue name without its hall numbers ("킨텍스 제2전시장 6·7·8·9홀" → "킨텍스 제2전시장"), as the festival list shows it. */
export function venueWithoutHalls(venueName: string): string {
  return venueName.replace(/\s+[\d·–A-Z]+홀.*$/, '').trim()
}

/**
 * The venues' own place pages on Naver Map and Kakao Map, by the name they are searched by: opened straight on the
 * place (its photos, address and route button) instead of a list of search results (the user, 2026-12-03). Each id
 * was read off the services' own search results on 2026-12-03 and opened to check it is the venue.
 */
const PLACE_IDS: Readonly<Record<string, { naver: string; kakao: string }>> = {
  // the resort's own page (Naver files it under accommodation, Kakao as 파라다이스시티호텔 at the same address)
  파라다이스시티: { naver: '304210835', kakao: '527592042' },
  난지한강공원: { naver: '13416975', kakao: '8126938' },
  문화비축기지: { naver: '701718829', kakao: '27459153' },
  삼락생태공원: { naver: '31927837', kakao: '7921318' },
  송도달빛축제공원: { naver: '1960093832', kakao: '25609546' },
  송도컨벤시아: { naver: '13206038', kakao: '10560387' },
  올림픽공원: { naver: '12268494', kakao: '8023565' },
  // the A field, where the main gate is (series/jumf.ts)
  '전주대학교 인조잔디구장': { naver: '17463924', kakao: '11632238' },
  '킨텍스 제2전시장': { naver: '19057849', kakao: '19074906' },
  '201P': { naver: '1207333493', kakao: '1492216772' },
}

/** Naver Map and Kakao Map for the venue: its place page when known, else a search for its name. */
export function mapSearchLinks(venueName: string): MapSearchLink[] {
  const name = venueSearchQuery(venueName)
  if (!name) return []
  const place = PLACE_IDS[name]
  const query = encodeURIComponent(name)
  return [
    { label: t.info.naverMap, url: place ? `https://m.place.naver.com/place/${place.naver}/home` : `https://map.naver.com/p/search/${query}` },
    { label: t.info.kakaoMap, url: place ? `https://place.map.kakao.com/${place.kakao}` : `https://map.kakao.com/link/search/${query}` },
  ]
}
