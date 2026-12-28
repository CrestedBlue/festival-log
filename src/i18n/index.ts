import { ko } from './ko'

/** What a language has to provide: leaving out a message fails the type check. */
export type Messages = typeof ko

/** The words on screen. Read it while rendering, not into a constant at import, so another language can take its place. */
export const t: Messages = ko
