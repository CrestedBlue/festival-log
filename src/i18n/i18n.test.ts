import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'

const SRC = join(import.meta.dirname, '..')

/** Korean that is not a message of the app's own: data, the admin page and tests. */
const NOT_SCREENS = [/^i18n\//, /^data\/catalog\//, /^data\/schema\.ts$/, /^features\/admin\//, /^features\/map\/festivalMaps\.ts$/, /\.test\.tsx?$/, /testFixtures\.ts$/]
/** Lines that work on Korean text, or only a developer sees. */
const NOT_MESSAGES = [
  /new Error\(/,
  /\\u200b/, // where an artist's name may break
  /export const APP_NAME/,
  /naver: '\d+'/, // venue names
  /\.(replace|test|split)\(/,
]

const withoutComments = (code: string) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '')

describe('messages', () => {
  test('every Korean message on screen is in i18n/ko.ts, so no language is left with Korean words', () => {
    const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file) && !NOT_SCREENS.some((p) => p.test(file)))
    const left = files.flatMap((file) =>
      withoutComments(readFileSync(join(SRC, file), 'utf8'))
        .split('\n')
        .filter((line) => /[가-힣]/.test(line) && !NOT_MESSAGES.some((p) => p.test(line)))
        .map((line) => `${file}: ${line.trim()}`),
    )
    expect(files.length).toBeGreaterThan(50)
    expect(left).toEqual([])
  })
})
