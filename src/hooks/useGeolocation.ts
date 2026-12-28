import { useEffect, useState } from 'react'
import type { LatLng } from '../lib/geo'
import { t } from '../i18n'

export type GeoState =
  | { status: 'off' }
  | { status: 'locating' }
  | { status: 'ok'; position: LatLng; accuracy: number }
  | { status: 'error'; message: string }

const WATCH_OPTIONS: PositionOptions = { enableHighAccuracy: true, maximumAge: 10_000, timeout: 20_000 }

function describeError(error: GeolocationPositionError): string {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return t.geo.denied
    case error.POSITION_UNAVAILABLE:
      return t.geo.unavailable
    default:
      return t.geo.timeout
  }
}

/** `retryKey` lets callers restart the watch after an error (e.g. once permission is granted). */
export function useGeolocation(enabled: boolean, retryKey = 0): GeoState {
  const [state, setState] = useState<GeoState>({ status: 'off' })

  useEffect(() => {
    if (!enabled) {
      setState({ status: 'off' })
      return
    }
    if (!window.isSecureContext || !('geolocation' in navigator)) {
      setState({ status: 'error', message: t.geo.insecure })
      return
    }
    setState({ status: 'locating' })
    const watchId = navigator.geolocation.watchPosition(
      (pos) =>
        setState({
          status: 'ok',
          position: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          accuracy: pos.coords.accuracy,
        }),
      // A timeout after a good fix shouldn't wipe the last known position.
      (error) =>
        setState((prev) =>
          prev.status === 'ok' && error.code === error.TIMEOUT ? prev : { status: 'error', message: describeError(error) },
        ),
      WATCH_OPTIONS,
    )
    return () => navigator.geolocation.clearWatch(watchId)
  }, [enabled, retryKey])

  return state
}
