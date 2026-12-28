import { Component, type ErrorInfo, type ReactNode } from 'react'
import { STALE_RELOAD_LIMIT, isChunkLoadError, planReload, readReloadLog, writeReloadLog, type ReloadPlan } from '../lib/chunkReload'
import { t } from '../i18n'

interface State {
  error: Error | null
  /** For a part of the app that could not be fetched (an update came in): the reload to come, until they run out. */
  reload: ReloadPlan | null
}

/** Last line of defense: show a recoverable screen instead of a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null, reload: null }

  static getDerivedStateFromError(error: Error): State {
    return { error, reload: isChunkLoadError(error) ? planReload(readReloadLog(), Date.now()) : null }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const { reload } = this.state
    if (reload && writeReloadLog(reload.log)) {
      console.warn(`[festival-log] a part of the app could not be fetched, reloading (${reload.log.count}/${STALE_RELOAD_LIMIT})`, error)
      window.setTimeout(() => window.location.reload(), reload.delayMs)
      return
    }
    if (reload) this.setState({ reload: null })
    console.error('[festival-log] render crashed', error, info.componentStack)
  }

  render() {
    const { error, reload } = this.state
    if (!error) return this.props.children
    if (reload) {
      return (
        <main className="empty-state" aria-live="polite">
          <h2>{t.crash.updating}</h2>
          <p>{t.crash.updatingDetail}</p>
          {reload.log.count > 1 && (
            <p>
              {t.crash.retrying(reload.log.count, STALE_RELOAD_LIMIT)}
            </p>
          )}
        </main>
      )
    }
    const isStale = isChunkLoadError(error)
    return (
      <main className="empty-state">
        <h2>{isStale ? t.crash.notLoaded : t.crash.broken}</h2>
        <p>
          {isStale ? t.crash.notLoadedDetail : t.crash.brokenDetail}
        </p>
        <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
          {t.crash.reopen}
        </button>
      </main>
    )
  }
}
