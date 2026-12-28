import { useSyncExternalStore } from 'react'
import { activeFestival, type ResolvedFestival } from './resolve'
import { EMPTY_USER_DATA, type UserData } from './schema'
import { STORAGE_KEY, loadUserData, saveUserData } from './storage'
import { t } from '../i18n'

export interface Notice {
  id: number
  kind: 'error' | 'info'
  message: string
  /** One button on the notice (undo): runs, then the notice closes. */
  action?: { label: string; run: () => void }
}

interface StoreState {
  data: UserData
  notice: Notice | null
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

function memoryStorage(): StorageLike {
  const map = new Map<string, string>()
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v) }
}

/** Some browsers (private modes, blocked site data) throw just from touching localStorage. */
function resolveStorage(): { storage: StorageLike; persistent: boolean } {
  try {
    const storage = window.localStorage
    storage.getItem('probe')
    return { storage, persistent: true }
  } catch (error) {
    console.error('[festival-log] localStorage unavailable', error)
    return { storage: memoryStorage(), persistent: false }
  }
}

const resolved = resolveStorage()
let storage = resolved.storage
const persistent = resolved.persistent
let noticeSeq = 0
const makeNotice = (kind: Notice['kind'], message: string, action?: Notice['action']): Notice => ({ id: ++noticeSeq, kind, message, ...(action && { action }) })
/** One made while the app is still loading, before its language is: the words are read when shown. */
const startNotice = (message: () => string): Notice => ({
  id: ++noticeSeq,
  kind: 'error',
  get message() {
    return message()
  },
})

function initialState(): StoreState {
  const loaded = loadUserData(storage)
  if (loaded.status === 'ok' || loaded.status === 'migrated') {
    if (loaded.status === 'migrated') saveUserData(storage, loaded.data)
    return {
      data: loaded.data,
      notice: persistent ? null : startNotice(() => t.storage.notPersistent),
    }
  }
  // A first launch starts with an empty list: the app opens on the catalog (관리 > 둘러보기) to pick from.
  const fresh = EMPTY_USER_DATA
  if (loaded.status === 'corrupted' && !loaded.backedUp) {
    // Couldn't copy the unreadable data aside, so don't overwrite it: run this session in memory only.
    storage = memoryStorage()
    return {
      data: fresh,
      notice: startNotice(() => t.storage.unreadable),
    }
  }
  saveUserData(storage, fresh)
  const notice = loaded.status === 'corrupted' ? startNotice(() => t.storage.corrupted) : null
  return { data: fresh, notice }
}

let state: StoreState = initialState()
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())

// The installed app and a browser tab share storage: pick up the other one's writes instead of clobbering them.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY || event.newValue === null) return
  const loaded = loadUserData(storage)
  if (loaded.status !== 'ok' && loaded.status !== 'migrated') return
  state = { ...state, data: loaded.data }
  emit()
})
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const getSnapshot = () => state

export function updateData(recipe: (data: UserData) => UserData): void {
  const next = recipe(state.data)
  if (next === state.data) return
  const saved = saveUserData(storage, next)
  state = { data: next, notice: saved.ok ? state.notice : makeNotice('error', saved.error) }
  emit()
}

export function showNotice(kind: Notice['kind'], message: string, action?: Notice['action']): void {
  state = { ...state, notice: makeNotice(kind, message, action) }
  emit()
}

export function dismissNotice(): void {
  state = { ...state, notice: null }
  emit()
}

export const useAppState = () => useSyncExternalStore(subscribe, getSnapshot)

export const selectActiveFestival = (data: UserData): ResolvedFestival | null => activeFestival(data)

/** The data right now, for an undo that has to remember how things were. */
export const getUserData = (): UserData => state.data
