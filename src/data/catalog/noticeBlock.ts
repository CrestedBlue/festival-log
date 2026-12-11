/**
 * One topic of the info tab's notices, drawn as a picture beside a speech-bubble box (the blocks zigzag: the picture
 * is on the left in the first block, on the right in the next, and so on). One fact a line; `**…**` makes the key
 * numbers bold.
 */
export interface NoticeBlock {
  /** Stable key. */
  id: string
  /** The topic, read out for screen readers (the picture and the box do not show it). */
  title: string
  /** The picture (decorative, transparent background). */
  art: string
  /** The block's main color, for the bullet dots. */
  tone: string
  /** The picture's size in pixels, so its room is kept before it loads. */
  width: number
  height: number
  lines: readonly string[]
  /** Booking only: the day sales open, YYYY-MM-DD. Once it has passed (or with none) the block goes to the bottom. */
  opens?: string
}
