import type { Pin, UserData } from './schema'

const without = <T>(record: Readonly<Record<string, T>>, key: string): Record<string, T> =>
  Object.fromEntries(Object.entries(record).filter(([k]) => k !== key))

export const addMyFestival = (data: UserData, festivalId: string): UserData => ({
  ...data,
  myFestivalIds: data.myFestivalIds.includes(festivalId) ? data.myFestivalIds : [...data.myFestivalIds, festivalId],
  activeFestivalId: festivalId,
})

/** Removes a festival from my list with everything the user kept for it (favorites stay: they are harmless ids). */
export function removeMyFestival(data: UserData, festivalId: string): UserData {
  const myFestivalIds = data.myFestivalIds.filter((id) => id !== festivalId)
  return {
    ...data,
    myFestivalIds,
    activeFestivalId: data.activeFestivalId === festivalId ? (myFestivalIds[0] ?? null) : data.activeFestivalId,
    userPins: without(data.userPins, festivalId),
    ticketLinks: without(data.ticketLinks, festivalId),
    archivedFestivals: data.archivedFestivals.filter((f) => f.id !== festivalId),
  }
}

/**
 * Puts back what removeMyFestival took off, from the data as it was before (the undo of a removal): the list spot,
 * the pins, the ticket link and an archived festival. Changes made since are kept; already back on the list: no-op.
 */
export function restoreMyFestival(current: UserData, before: UserData, festivalId: string): UserData {
  if (current.myFestivalIds.includes(festivalId) || !before.myFestivalIds.includes(festivalId)) return current
  const myFestivalIds = [...current.myFestivalIds]
  myFestivalIds.splice(Math.min(before.myFestivalIds.indexOf(festivalId), myFestivalIds.length), 0, festivalId)
  const archived = before.archivedFestivals.find((f) => f.id === festivalId)
  return {
    ...current,
    myFestivalIds,
    activeFestivalId: before.activeFestivalId === festivalId ? festivalId : current.activeFestivalId,
    userPins: before.userPins[festivalId] ? { ...current.userPins, [festivalId]: before.userPins[festivalId] } : current.userPins,
    ticketLinks: before.ticketLinks[festivalId] ? { ...current.ticketLinks, [festivalId]: before.ticketLinks[festivalId] } : current.ticketLinks,
    archivedFestivals: archived ? [...current.archivedFestivals, archived] : current.archivedFestivals,
  }
}

export const setActiveFestival = (data: UserData, festivalId: string): UserData =>
  data.myFestivalIds.includes(festivalId) ? { ...data, activeFestivalId: festivalId } : data

/**
 * Opens a festival from the catalog without adding it (the user, 2026-11-27: only the browse list's + adds one). Not on
 * my list, it is view-only: no favorites, pins or ticket link (`isMine`).
 */
export const viewFestival = (data: UserData, festivalId: string): UserData => ({ ...data, activeFestivalId: festivalId })

export const isMine = (data: UserData, festivalId: string): boolean => data.myFestivalIds.includes(festivalId)

/** Offline, only my festivals are saved: one opened just to look at gives way to my first (none: the catalog). */
export const showSavedFestival = (data: UserData): UserData =>
  data.activeFestivalId === null || isMine(data, data.activeFestivalId) ? data : { ...data, activeFestivalId: data.myFestivalIds[0] ?? null }

export const toggleFavorite = (data: UserData, performanceId: string): UserData => ({
  ...data,
  favorites: data.favorites.includes(performanceId)
    ? data.favorites.filter((id) => id !== performanceId)
    : [...data.favorites, performanceId],
})

export const addUserPin = (data: UserData, festivalId: string, pin: Pin): UserData => ({
  ...data,
  userPins: { ...data.userPins, [festivalId]: [...(data.userPins[festivalId] ?? []), pin] },
})

export const removeUserPin = (data: UserData, festivalId: string, pinId: string): UserData => ({
  ...data,
  userPins: { ...data.userPins, [festivalId]: (data.userPins[festivalId] ?? []).filter((p) => p.id !== pinId) },
})

/** `null` clears the link. Callers validate with parseTicketLink first. */
export const setTicketLink = (data: UserData, festivalId: string, url: string | null): UserData => ({
  ...data,
  ticketLinks: url ? { ...data.ticketLinks, [festivalId]: url } : without(data.ticketLinks, festivalId),
})
