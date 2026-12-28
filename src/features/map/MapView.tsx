import 'leaflet/dist/leaflet.css'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { addUserPin, removeUserPin } from '../../data/userData'
import { PinSchema, type Festival, type Pin, type UserPinKind } from '../../data/schema'
import { showNotice, updateData } from '../../data/store'
import { LocateIcon, PlusIcon } from '../../components/icons'
import { useGeolocation } from '../../hooks/useGeolocation'
import { useStoredFlag } from '../../hooks/useStoredFlag'
import { distanceMeters, formatDistance, isInsideBounds, type LatLng } from '../../lib/geo'
import { makeId } from '../../lib/id'
import { festivalMapFor } from '../../data/catalog'
import { MapCredits } from './MapCredits'
import { PinForm } from './PinForm'
import { festivalStageLooks } from '../../data/resolve'
import { pinIconUrl } from './pinIcons'
import { useLeafletMap } from './useLeafletMap'
import { useDraftPin, useMapAim, useMapZoom, useMyLocationLayer, usePinHighlight } from './useMapLayers'
import { useMapContent } from './useMapContent'
import { useFloorLayers } from './useFloorLayers'
import { GROUND_FLOOR, floorLabel, mapFloors, mapOnFloor, pinsOnFloor } from './floors'
import { groupKeyOf, groupPins, type PinGroup } from './pinGroups'
import { NO_SELECTION, selectPin, showRow, type MapSelection } from './selection'
import { routeUrl } from './routeLink'
import './map.css'
import { t } from '../../i18n'
import { localizeMap } from '../../data/localize'

const FOCUS_ZOOM = 17
const PANEL_COLLAPSED_KEY = 'festival-log:pins-collapsed'
const CARD_CLEARANCE = 24 // px kept between a selected pin and the card about it
const DEFAULT_PIN_KIND: UserPinKind = 'meet'

async function isLocationAlreadyGranted(): Promise<boolean> {
  try {
    const status = await navigator.permissions?.query({ name: 'geolocation' })
    return status?.state === 'granted'
  } catch (error) {
    console.warn('[festival-log] permissions API unavailable', error)
    return false
  }
}

/** A pin's icon, the same as on the map (pinIcons.ts). */
function PinIcon({ pin, icons, className }: { pin: Pin; icons: Readonly<Record<string, string>> | undefined; className: string }) {
  return <img className={`${className} ${className}--image`} src={pinIconUrl(pin, icons)} alt="" width={32} height={32} />
}

interface Props {
  festival: Festival
  /** Pins the user added; only these can be deleted (the rest come from the festival catalog). */
  userPinIds: ReadonlySet<string>
  /** Not on my list: pins can't be added. */
  readOnly?: boolean
}

export default function MapView({ festival, userPinIds, readOnly = false }: Props) {
  const originalMap = festivalMapFor(festival.id)
  const festivalMap = originalMap && localizeMap(originalMap)
  const { containerRef, map } = useLeafletMap({ center: festival.venue, image: festivalMap, fitPoints: festival.pins })
  // A building's floors: the map shows one floor at a time (a button switches), its layers and pins (floors.ts). A map
  // of one floor has none of it.
  const floors = useMemo(() => mapFloors(festivalMap), [festivalMap])
  const [floorPicked, setFloorPicked] = useState(GROUND_FLOOR)
  const floor = floors.length === 0 ? null : floors.includes(floorPicked) ? floorPicked : floors[0]!
  const floorMap = useMemo(() => (festivalMap && floor !== null ? mapOnFloor(festivalMap, floor) : festivalMap), [festivalMap, floor])
  const shownPins = useMemo(() => pinsOnFloor(festival.pins, floor), [festival.pins, floor])
  useFloorLayers(map, festivalMap, floor)
  const [tracking, setTracking] = useState(false)
  const [retryKey, setRetryKey] = useState(0)
  const geo = useGeolocation(tracking, retryKey)
  // The pin whose card is open, and the pin-list row last tapped (its pins kept on the map, pulsing once) — let go
  // together when a pin of another row is chosen (selection.ts)
  const [selection, setSelection] = useState<MapSelection>(NO_SELECTION)
  const { selectedId, activeGroup, highlight } = selection
  const [picking, setPicking] = useState(false)
  const [draft, setDraft] = useState<LatLng | null>(null)
  const [draftKind, setDraftKind] = useState<UserPinKind>(DEFAULT_PIN_KIND)
  const [collapsed, setCollapsed] = useStoredFlag(PANEL_COLLAPSED_KEY, true)
  const flyOnNextFix = useRef(false)
  const cardRef = useRef<HTMLDivElement>(null)
  // A pin chosen on the map is nudged up if the card that opens would cover it.
  const keepAboveCard = useRef(false)
  const me = geo.status === 'ok' ? geo.position : null
  // On an illustrated map a fix outside the image can't be shown, only described.
  const meOffMap = me !== null && festivalMap !== null && !isInsideBounds(me, festivalMap.bounds)

  // The aim is the map's centre: confirming puts the new pin there.
  const pickHere = () => {
    if (!map) return
    const { lat, lng } = map.getCenter()
    setPicking(false)
    setDraftKind(DEFAULT_PIN_KIND)
    setDraft({ lat, lng })
  }

  const zoom = useMapZoom(map)
  const activeIds = useMemo(
    () => new Set(activeGroup ? shownPins.filter((pin) => groupKeyOf(pin) === activeGroup).map((pin) => pin.id) : []),
    [activeGroup, shownPins],
  )
  const selectOnMap = useCallback(
    (id: string) => {
      const pin = festival.pins.find((p) => p.id === id)
      if (!pin) return
      keepAboveCard.current = true
      setSelection((state) => selectPin(state, pin))
    },
    [festival.pins],
  )
  const stages = festivalStageLooks(festival.id)
  const pinSize = useMapContent(map, floorMap, shownPins, zoom, selectedId, selectOnMap, { interactive: !picking, activeIds, userPinIds, stages })
  usePinHighlight(map, highlight, pinSize)
  useMyLocationLayer(map, geo)
  useMapAim(map, picking)
  useDraftPin(map, draft, pinIconUrl({ kind: draftKind }), setDraft)

  useEffect(() => {
    if (!keepAboveCard.current || !map || !cardRef.current) return
    keepAboveCard.current = false
    const pin = festival.pins.find((p) => p.id === selectedId)
    if (!pin) return
    const at = pin.spot ?? pin
    const point = map.latLngToContainerPoint([at.lat, at.lng])
    const cardTop = cardRef.current.getBoundingClientRect().top - map.getContainer().getBoundingClientRect().top
    if (point.y > cardTop - CARD_CLEARANCE) map.panBy([0, point.y - cardTop + 3 * CARD_CLEARANCE])
  }, [map, selectedId, festival.pins])

  // Skip the permission prompt dance if the user already allowed location before.
  useEffect(() => {
    void isLocationAlreadyGranted().then((granted) => granted && setTracking(true))
  }, [])

  useEffect(() => {
    if (!map || !me || meOffMap || !flyOnNextFix.current) return
    flyOnNextFix.current = false
    map.flyTo([me.lat, me.lng], Math.max(map.getZoom(), FOCUS_ZOOM))
  }, [map, me, meOffMap])

  const locate = () => {
    if (map && me) {
      if (!meOffMap) map.flyTo([me.lat, me.lng], Math.max(map.getZoom(), FOCUS_ZOOM))
      return
    }
    flyOnNextFix.current = true
    setTracking(true)
    if (geo.status === 'error') setRetryKey((k) => k + 1)
  }

  // A row of one pin selects it; a row of several (화장실 N개) makes them all pulse. Either way the map moves to show them.
  const showGroup = (group: PinGroup) => {
    setSelection(showRow(group, Date.now(), FOCUS_ZOOM))
    setCollapsed(true) // fold the list so the map shows them
  }

  // The next floor up (the top one goes back to the lowest); what was picked out on the old floor is let go.
  const nextFloor = floor === null ? null : (floors[(floors.indexOf(floor) + 1) % floors.length] ?? floor)
  const switchFloor = () => {
    if (nextFloor === null) return
    setFloorPicked(nextFloor)
    setSelection(NO_SELECTION)
    setDraft(null)
    setPicking(false)
  }

  const savePin = (name: string, kind: UserPinKind) => {
    if (!draft) return
    const parsed = PinSchema.safeParse({ id: makeId(), name, kind, lat: draft.lat, lng: draft.lng, ...(floor === null ? {} : { floor }) })
    if (!parsed.success) {
      showNotice('error', t.map.pinNotSaved)
      return
    }
    updateData((d) => addUserPin(d, festival.id, parsed.data))
    setDraft(null)
    keepAboveCard.current = true // the card about the new pin must not cover it
    setSelection((state) => selectPin(state, parsed.data))
  }

  const deletePin = (id: string, name: string) => {
    if (!window.confirm(t.map.confirmDeletePin(name))) return
    updateData((d) => removeUserPin(d, festival.id, id))
    setSelection(NO_SELECTION)
  }

  const selected = festival.pins.find((pin) => pin.id === selectedId) ?? null

  const rows = groupPins(shownPins, me)

  const isActive = (group: PinGroup) =>
    selectedId !== null ? group.pins.some((pin) => pin.id === selectedId) : activeGroup === group.key

  const hint = picking ? (
    <p className="map-hint" role="status">
      <span className="map-hint__text">{t.map.aim}</span>
      <button type="button" className="btn btn--small btn--accent map-hint__action" onClick={pickHere}>
        {t.map.dropHere}
      </button>
    </p>
  ) : geo.status === 'error' ? (
    <p className="map-hint map-hint--error" role="alert">
      {geo.message}
    </p>
  ) : geo.status === 'locating' ? (
    <p className="map-hint" role="status">
      {t.map.locating}
    </p>
  ) : meOffMap && me ? (
    <p className="map-hint" role="status">
      {t.map.offMap(formatDistance(distanceMeters(me, festival.venue)))}
    </p>
  ) : null

  return (
    <section className="map-view" aria-label={t.tabs.map}>
      <div className="map-stage">
        <div ref={containerRef} className={`map-canvas${festivalMap ? ' map-canvas--image' : ''}`}
        style={festivalMap?.background ? { backgroundColor: festivalMap.background } : undefined}
      />
        <div className="map-fabs">
          <button type="button" className={`map-fab${tracking ? ' is-on' : ''}`} onClick={locate} aria-label={t.map.locate}>
            <LocateIcon />
          </button>
          {!readOnly && (
            <button
              type="button"
              className={`map-fab${picking ? ' is-on' : ''}`}
              onClick={() => {
                setDraft(null)
                setPicking((v) => !v)
              }}
              aria-pressed={picking}
              aria-label={t.map.addPin}
            >
              <PlusIcon />
            </button>
          )}
          {floor !== null && nextFloor !== null && (
            <button type="button" className="map-fab map-fab--floor" onClick={switchFloor} aria-label={t.map.switchFloor(floor, nextFloor)}>
              {floorLabel(floor)}
            </button>
          )}
        </div>
        {picking && (
          <span className="map-aim" aria-hidden="true">
            <img src={pinIconUrl({ kind: DEFAULT_PIN_KIND })} width={40} height={40} alt="" />
          </span>
        )}
        {hint}
        {festivalMap && <MapCredits text={festivalMap.attribution} />}
        {selected && collapsed && !draft && (
          <div ref={cardRef} className="map-selected" role="status">
            <PinIcon pin={selected} icons={festivalMap?.icons} className="map-selected__icon" />
            <span className="map-selected__text">
              <span className="map-selected__name">{selected.name}</span>
              {selected.detail && <span className="map-selected__detail">{selected.detail}</span>}
            </span>
            {me && <span className="pin-list__dist">{formatDistance(distanceMeters(me, selected))}</span>}
            <a className="btn btn--small map-selected__route" href={routeUrl(selected)} target="_blank" rel="noopener noreferrer">
              {t.map.route}
            </a>
            <button
              type="button"
              className="map-selected__close"
              aria-label={t.map.closeSelection}
              onClick={() => setSelection(NO_SELECTION)}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <div className={`map-panel${collapsed && !draft ? ' is-collapsed' : ''}`}>
        {draft ? (
          <PinForm kind={draftKind} onKindChange={setDraftKind} onSave={savePin} onCancel={() => setDraft(null)} />
        ) : (
          <>
            <button
              type="button"
              className="map-panel__toggle"
              aria-expanded={!collapsed}
              aria-controls="pin-list"
              onClick={() => setCollapsed(!collapsed)}
            >
              <span className="map-panel__title">{t.map.pins}</span>
              <span className="map-panel__chevron" aria-hidden="true" />
            </button>
            {!collapsed && (
              <div id="pin-list">
                {rows.length === 0 ? (
                  <p className="map-panel__empty">{readOnly ? t.map.noPins : t.map.noPinsYet}</p>
                ) : (
                  <ul className="pin-list">
                    {rows.map((group) => {
                      const only = group.pins.length === 1 ? group.pins[0] : null
                      return (
                        <li key={group.key} className={isActive(group) ? 'is-selected' : undefined}>
                          <button type="button" className="pin-list__main" onClick={() => showGroup(group)}>
                            <PinIcon pin={group.pins[0]!} icons={festivalMap?.icons} className="pin-list__icon" />
                            <span className="pin-list__name">{group.label}</span>
                            {group.distance !== null && (
                              <span className="pin-list__dist">
                                {only ? '' : `${t.map.nearest} `}
                                {formatDistance(group.distance)}
                              </span>
                            )}
                          </button>
                          {only && only.id === selectedId && userPinIds.has(only.id) && (
                            <button type="button" className="btn btn--small btn--danger" onClick={() => deletePin(only.id, only.name)}>
                              {t.map.deletePin}
                            </button>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
