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
  return venueName
    .replace(/\s*\([^)]*\)\s*$/, '')
    .replace(/\s+[\d·–A-Z]+홀.*$/, '')
    .trim()
}

/** Naver Map and Kakao Map searches for the venue (the user, 2026-12-03: the search result has its own route button). */
export function mapSearchLinks(venueName: string): MapSearchLink[] {
  const query = encodeURIComponent(venueSearchQuery(venueName))
  if (!query) return []
  return [
    { label: '네이버 지도', url: `https://map.naver.com/p/search/${query}` },
    { label: '카카오맵', url: `https://map.kakao.com/link/search/${query}` },
  ]
}
