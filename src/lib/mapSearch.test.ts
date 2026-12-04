import { describe, expect, test } from 'vitest'
import { mapSearchLinks, venueSearchQuery, venueWithoutHalls } from './mapSearch'

describe('venueWithoutHalls', () => {
  test('drops only the hall numbers, keeping a note in brackets', () => {
    expect(venueWithoutHalls('킨텍스 제2전시장 6·7·8·9홀')).toBe('킨텍스 제2전시장')
    expect(venueWithoutHalls('킨텍스 제2전시장 7·8·9·10A홀')).toBe('킨텍스 제2전시장')
    expect(venueWithoutHalls('킨텍스 제2전시장 7–10홀')).toBe('킨텍스 제2전시장')
    expect(venueWithoutHalls('201P (신촌 201punks)')).toBe('201P (신촌 201punks)')
    expect(venueWithoutHalls('송도컨벤시아')).toBe('송도컨벤시아')
  })
})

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
  test('opens a known venue straight on its place page', () => {
    expect(mapSearchLinks('킨텍스 제2전시장 6·7·8·9홀')).toEqual([
      { label: '네이버 지도', url: 'https://m.place.naver.com/place/19057849/home' },
      { label: '카카오맵', url: 'https://place.map.kakao.com/19074906' },
    ])
  })

  test('searches for a venue it has no place page for', () => {
    expect(mapSearchLinks('어딘가 공연장')).toEqual([
      { label: '네이버 지도', url: `https://map.naver.com/p/search/${encodeURIComponent('어딘가 공연장')}` },
      { label: '카카오맵', url: `https://map.kakao.com/link/search/${encodeURIComponent('어딘가 공연장')}` },
    ])
  })

  test('has a place page for every venue in the catalog', async () => {
    const { CATALOG } = await import('../data/catalog/index')
    const { resolveFestival } = await import('../data/resolve')
    const { makeUserData } = await import('../data/testFixtures')
    for (const entry of CATALOG) {
      const venue = resolveFestival(makeUserData(), entry.id)?.festival.venue.name ?? ''
      expect(mapSearchLinks(venue)[0]?.url, `${entry.key} ${venue}`).toMatch(/^https:\/\/m\.place\.naver\.com\//)
    }
  })

  test('has no links without a name', () => {
    expect(mapSearchLinks('  ')).toEqual([])
  })
})
