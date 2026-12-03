import { describe, expect, test } from 'vitest'
import { mapSearchLinks, venueSearchQuery } from './mapSearch'

describe('venueSearchQuery', () => {
  test('drops the hall numbers and a note in brackets', () => {
    expect(venueSearchQuery('킨텍스 제2전시장 6·7·8·9홀')).toBe('킨텍스 제2전시장')
    expect(venueSearchQuery('킨텍스 제2전시장 7·8·9·10A홀')).toBe('킨텍스 제2전시장')
    expect(venueSearchQuery('킨텍스 제2전시장 7–10홀')).toBe('킨텍스 제2전시장')
    expect(venueSearchQuery('201P (신촌 201punks)')).toBe('201P')
  })

  test('keeps a plain venue name as it is', () => {
    expect(venueSearchQuery('송도컨벤시아')).toBe('송도컨벤시아')
    expect(venueSearchQuery('전주대학교 인조잔디구장')).toBe('전주대학교 인조잔디구장')
  })
})

describe('mapSearchLinks', () => {
  test('searches Naver Map and Kakao Map for the venue', () => {
    expect(mapSearchLinks('송도컨벤시아')).toEqual([
      { label: '네이버 지도', url: `https://map.naver.com/p/search/${encodeURIComponent('송도컨벤시아')}` },
      { label: '카카오맵', url: `https://map.kakao.com/link/search/${encodeURIComponent('송도컨벤시아')}` },
    ])
  })

  test('has no links without a name', () => {
    expect(mapSearchLinks('  ')).toEqual([])
  })
})
