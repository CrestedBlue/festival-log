import type { CSSProperties } from 'react'
import { bodyLines, type NoticeBlock } from '../../data/catalog/noticeBlock'
import { splitEmphasis } from '../../lib/emphasis'

/** The info tab's notices by topic: a row a topic (picture and title) that opens its lines; the first one starts open. */
export function NoticeBlocks({ blocks }: { blocks: readonly NoticeBlock[] }) {
  if (blocks.length === 0) return null
  return (
    <ul className="notice-blocks">
      {blocks.map((block, index) => (
        <li key={block.id} style={{ '--tone': block.tone } as CSSProperties}>
          <details className="notice-block" open={index === 0}>
            <summary className="notice-block__head">
              <img className="notice-block__art" src={block.art} alt="" width={block.width} height={block.height} decoding="async" />
              <h3 className="notice-block__title">{block.title}</h3>
            </summary>
            <ul className="notice-block__lines">
              {bodyLines(block).map((line) => (
                <li key={line}>
                  {splitEmphasis(line).map((part, i) => (part.strong ? <strong key={i}>{part.text}</strong> : part.text))}
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ul>
  )
}
