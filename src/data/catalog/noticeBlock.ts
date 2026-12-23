/**
 * One topic of the info tab's notices, drawn as a row (picture and title) that opens its lines. One fact a line;
 * `**…**` makes the key numbers bold.
 */
export interface NoticeBlock {
  /** Stable key. */
  id: string
  /** The topic, shown on the block's row. */
  title: string
  /** The picture (decorative, transparent background). */
  art: string
  /** The block's main color, for the bullet dots and the title's highlight. */
  tone: string
  /** The picture's size in pixels, so its room is kept before it loads. */
  width: number
  height: number
  lines: readonly string[]
  /** Booking only: the day sales open, YYYY-MM-DD. Once it has passed (or with none) the block goes to the bottom. */
  opens?: string
}

/** The lines under the row: the title that opens the first line is already on the row, so it is left out there. */
export function bodyLines({ title, lines }: NoticeBlock): readonly string[] {
  // only before a space: "**피크닉존**·리프레시존" is one phrase and stays whole
  const head = `**${title}** `
  return lines.map((line, row) => (row === 0 && line.startsWith(head) ? line.slice(head.length) : line))
}
