import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

/** The app started in Chinese: the language is picked once, so the modules are loaded afresh. */
async function inChinese() {
  vi.stubGlobal('localStorage', { getItem: () => 'zh', setItem: () => undefined })
  vi.stubGlobal('navigator', { languages: ['ko-KR'] })
  vi.stubGlobal('document', { documentElement: { lang: 'ko' } })
  const i18n = await import('../i18n')
  await i18n.startLanguage()
  return { i18n, localize: await import('./localize') }
}

beforeEach(() => vi.resetModules())
afterEach(() => vi.unstubAllGlobals())

describe('the catalog in Chinese', () => {
  test('puts station exits and rough spots together from the name', async () => {
    const { i18n } = await inChinese()
    expect(i18n.tr('대화역 3번 출구')).toBe('大化站3号出口')
    expect(i18n.tr('대화역 출구')).toBe('大化站出口')
    expect(i18n.tr('물품보관소 (대략)')).toBe('寄存处（大致位置）')
    expect(document.documentElement.lang).toBe('zh-Hans')
  })

  test('shows the Korean, whole, of a text without a translation', async () => {
    const { i18n } = await inChinese()
    expect(i18n.tr('없는역 3번 출구')).toBe('없는역 3번 출구')
    expect(i18n.tr('toString')).toBe('toString')
  })

  test('drops the title from an untranslated first line, as the row already shows it translated', async () => {
    const { localize } = await inChinese()
    const block = { id: 'entry', title: '입장', art: '', tone: '', width: 1, height: 1, lines: ['**입장** 번역 안 된 줄', '두 번째 줄'] }
    expect(localize.localizeBlock(block)).toMatchObject({ title: '入场', lines: ['번역 안 된 줄', '두 번째 줄'] })
  })

  test('names festivals and artists in Latin letters, and finds them by their Korean names too', async () => {
    const { localize } = await inChinese()
    const { CATALOG } = await import('./catalog')
    const { catalogFestival } = await import('./resolve')
    const { artistHit, matchesQuery } = await import('../features/manage/browse')
    const named = (key: string) => localize.localizeFestival(catalogFestival(CATALOG.find((e) => e.key === key)!.id)!)
    expect(named('sjf2027').name).toBe('Seoul Jazz Festival 2027')
    expect(named('cdf2026').name).toBe('Countdown Fantasy 2026-2027')
    expect(named('mistletoe2026').name).toBe('mistletoe LIVE GIG')
    const busan = named('busanrock2026')
    expect(busan.performances.map((p) => p.artist)).toEqual(expect.arrayContaining(['JANNABI', 'Broccoli, you too?']))
    expect(matchesQuery(busan, '부산국제록')).toBe(true)
    expect(busan.venue.name).toBe('三乐生态公园')
    expect(named('cdf2026').venue.name).toBe('KINTEX第2展览中心')
    expect(matchesQuery(busan, '삼락')).toBe(true)
    expect(matchesQuery(busan, '三乐')).toBe(true)
    expect(artistHit(busan, '잔나비')).toContain('JANNABI (잔나비)')
    expect(artistHit(named('fms2027'), '페퍼톤스', ['포스터: 페퍼톤스, KARDI 외. 1월'])).toContain('Peppertones (페퍼톤스)')
    expect(localize.localizeArtist('사인회: 수민')).toBe('签名会: SUMIN')
  })

  test('keeps bus stops and stages as their signs say', async () => {
    const { localize } = await inChinese()
    const { festivalMapFor, CATALOG } = await import('./catalog')
    const map = festivalMapFor(CATALOG.find((e) => e.key === 'cdf2026')!.id)!
    const localized = localize.localizeMap(map)
    const texts = (kind: string, of = localized) => of.labels.filter((l) => l.kind === kind).map((l) => l.text)
    expect(texts('bus')).toEqual(texts('bus', map))
    expect(texts('stage')).toEqual(texts('stage', map))
    expect(texts('station')).toContain('大化站')
    expect(localize.localizeMap(map)).toBe(localized)
  })
})
