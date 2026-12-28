import { describe, expect, test, vi } from 'vitest'
import { clearSplash } from './splash'

function fakeSplash(playStates: string[]) {
  const listeners = new Map<string, (event: { target: unknown }) => void>()
  const splash = {
    addEventListener: (type: string, listener: (event: { target: unknown }) => void) => listeners.set(type, listener),
    getAnimations: () => playStates.map((playState) => ({ playState })),
    remove: vi.fn(),
  }
  return { splash, fire: (type: string, target: unknown = splash) => listeners.get(type)?.({ target }) }
}
const clear = (splash: unknown) => clearSplash(splash as HTMLElement)

describe('clearSplash', () => {
  test('stays while it plays and goes when its own fade ends', () => {
    const { splash, fire } = fakeSplash(['running'])
    clear(splash)
    fire('animationend', 'a letter')
    expect(splash.remove).not.toHaveBeenCalled()
    fire('animationend')
    expect(splash.remove).toHaveBeenCalled()
  })

  test('goes at a tap', () => {
    const { splash, fire } = fakeSplash(['running'])
    clear(splash)
    fire('pointerdown')
    expect(splash.remove).toHaveBeenCalled()
  })

  test('goes at once when hidden or already over', () => {
    for (const states of [[], ['finished']]) {
      const { splash } = fakeSplash(states)
      clear(splash)
      expect(splash.remove).toHaveBeenCalled()
    }
  })

  test('does nothing without a splash', () => {
    expect(() => clearSplash(null)).not.toThrow()
  })
})
