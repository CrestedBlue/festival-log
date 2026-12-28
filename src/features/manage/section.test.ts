import { describe, expect, test } from 'vitest'
import { EMPTY_USER_DATA } from '../../data/schema'
import { openingSection } from './section'

const data = (myFestivalIds: string[], activeFestivalId: string | null) => ({ ...EMPTY_USER_DATA, myFestivalIds, activeFestivalId })

describe('openingSection', () => {
  test('opens on the catalog with nothing added yet', () => {
    expect(openingSection(data([], null), true)).toBe('browse')
  })

  test('opens on my festivals while one of mine is open', () => {
    expect(openingSection(data(['a', 'b'], 'b'), true)).toBe('mine')
  })

  test('opens on the catalog while looking at a festival not on my list', () => {
    expect(openingSection(data(['a'], 'other'), true)).toBe('browse')
  })

  test('opens on my festivals offline, where the catalog is closed', () => {
    expect(openingSection(data(['a'], 'other'), false)).toBe('mine')
  })
})
