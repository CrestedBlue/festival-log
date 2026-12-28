import type { UserData } from '../../data/schema'
import { isMine } from '../../data/userData'

export type Section = 'mine' | 'browse'

/**
 * The side the manage tab opens on: the catalog for someone with nothing added yet, or while looking at a festival
 * that is not on my list (the user, 2026-12-29); otherwise my festivals. Offline the catalog is closed.
 */
export function openingSection(data: UserData, online: boolean): Section {
  if (data.myFestivalIds.length === 0) return 'browse'
  return online && data.activeFestivalId !== null && !isMine(data, data.activeFestivalId) ? 'browse' : 'mine'
}
