"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./CarolinaHorseParkMap.css";

export const DEFAULT_MAP_IMAGE_URL =
  "https://cms.carolinahorsepark.com/wp-content/uploads/2026/12/Map-Mesh_small-scaled.jpg";

export type CarolinaHorseParkMapProps = {
  mapImageUrl?: string;
  logoUrl?: string;
  className?: string;
  showPinEditor?: boolean;
};

type LayerId = "arenas" | "barns" | "fields" | "crossCountry" | "camping" | "restrooms" | "aeds" | "facilities" | "parking";
type PointOfInterest = {
  id: string;
  name: string;
  detail: string;
  layer: LayerId;
  x: number;
  y: number;
};

const IMAGE_WIDTH = 5000;
const IMAGE_HEIGHT = 6077;
const MIN_ZOOM = 1;
const MAX_ZOOM = 8;

const defaultPoints: PointOfInterest[] = [
  { id: "lathrop", name: "Lathrop Arena", detail: "Northern arena beside the stabling complex.", layer: "arenas", x: 1900, y: 1960 },
  { id: "dressage", name: "LeFreda Williams Dressage Pad", detail: "Long dressage pad along the eastern tree line.", layer: "arenas", x: 2240, y: 1790 },
  { id: "edith-overly", name: "Edith Overly Memorial Arena", detail: "Arena immediately south of the Baker Building.", layer: "arenas", x: 2220, y: 2360 },
  { id: "huntington", name: "Huntington Arena", detail: "Arena south of the dressage pad.", layer: "arenas", x: 2545, y: 2165 },
  { id: "bryan", name: "Bryan Arena", detail: "Southern arena nearest Montrose Road.", layer: "arenas", x: 2820, y: 2480 },
  ...([
    ["A", 1850, 2560], ["B", 1665, 2745],
    ["C", 1760, 2470], ["D", 1580, 2640],
    ["E", 1670, 2370], ["F", 1480, 2545],
    ["G", 1575, 2275], ["H", 1390, 2450],
  ] as const).map(([letter, x, y]) => ({
    id: `barn-${letter.toLowerCase()}`, name: `Barn ${letter}`,
    detail: `Permanent stabling · Barn ${letter}. Anchor placed at the visible roof center.`,
    layer: "barns" as const, x, y,
  })),
  { id: "show-office", name: "Baker Building / Show Office", detail: "Building between Lathrop and Edith Overly Memorial arenas.", layer: "facilities", x: 2085, y: 2180 },
  { id: "admin", name: "Admin Office", detail: "Office south of the permanent barn complex.", layer: "facilities", x: 2020, y: 2805 },
  { id: "pavilion", name: "Donovan / Volunteer Pavilion", detail: "Pavilion near Montrose Road.", layer: "facilities", x: 2190, y: 2910 },
  { id: "general-parking", name: "General Parking", detail: "Area shown on the reference map. Event parking arrangements may change.", layer: "parking", x: 3218, y: 2197 },
  { id: "day-trailers", name: "Day Trailer Parking", detail: "Area northwest of the permanent barns. Confirm event parking instructions.", layer: "parking", x: 1230, y: 1980 },
  { id: "empty-trailers", name: "Empty Trailer Parking", detail: "Trailer parking area on the reference near Lerome Lane and Calloway Road. Follow current event parking instructions.", layer: "parking", x: 2707, y: 1052 },
  { id: "karens-way", name: "Karen’s Way", detail: "Named access path across Montrose Road, passing the derby field, tower area, and Duck Pond. This label marks the path, not a competition route; follow current park access rules.", layer: "facilities", x: 3565, y: 4613 },
  ...([
    ["A", 1631, 3712], ["B", 1032, 3569], ["G", 4080, 5385],
  ] as const).map(([letter, x, y]) => ({
    id: `rv-${letter.toLowerCase()}`, name: `RV Area ${letter}`, x, y,
    layer: "camping" as const,
    detail: `RV and camping area ${letter} marked on the supplied reference maps. Area-level placement only; confirm reservations, hookups, and current campsite availability with the park.`,
  })),
  ...([
    ["montrose-water", "Montrose Water", 877, 4936],
    ["plumb-grob", "Plumb Grob", 1209, 4786],
    ["normandy-bank", "Normandy Bank", 1837, 4287],
    ["upper-path", "Upper Path", 1153, 5030],
    ["lower-path", "Lower Path", 1214, 5110],
    ["dutch-ditch", "Dutch’s Ditch", 2745, 4613],
    ["duck-pond", "Duck Pond", 3220, 4240],
    ["zoes-bank", "Zoe’s Bank", 2724, 4945],
    ["lefreda-water", "Lefreda Williams Water", 3467, 5168],
    ["lower-coffins", "Lower Coffins", 2531, 5798],
    ["upper-coffins", "Upper Coffins", 2821, 5688],
  ] as const).map(([id, name, x, y]) => ({
    id: `xc-${id}`, name, x, y, layer: "crossCountry" as const,
    detail: `${name} is a named cross-country landmark on the supplied reference. Approximate location, not a current competition route or jump assignment. Water features are not drinking-water points.`,
  })),
  { id: "meadow", name: "The Meadow", detail: "Named open space between the pavilion and Bryan Arena.", layer: "fields", x: 2460, y: 2840 },
  { id: "kellys-field", name: "Kelly’s Field", detail: "Named field east of the arenas, adjoining the general parking area.", layer: "fields", x: 3077, y: 1714 },
  { id: "derby-field", name: "Twin Gates Farm Derby Field", detail: "Named field across Montrose Road, west of Karen’s Way. No competition course layout is shown.", layer: "fields", x: 2441, y: 3430 },
  { id: "restroom-stabling", name: "Restrooms · Stabling", detail: "Bathroom symbol on the reference beside the officials parking lane, between the barns and arenas. Accessibility symbol appears on the source map; current provision and access require confirmation.", layer: "restrooms", x: 1938, y: 2399 },
  { id: "restroom-tower", name: "Restrooms · CHP Tower", detail: "Bathroom symbol on the reference at the CHP Tower area across Montrose Road. Accessibility symbol appears on the source map; current provision and access require confirmation.", layer: "restrooms", x: 3277, y: 3514 },
  { id: "aed-office", name: "AED · Show Office", detail: "Automated external defibrillator symbol at the Baker Building / Show Office on the supplied map. Approximate area, not a verified cabinet position.", layer: "aeds", x: 2101, y: 2086 },
  { id: "aed-pavilion", name: "AED · Volunteer Pavilion", detail: "Automated external defibrillator symbol at the Donovan / Volunteer Pavilion on the supplied map. Approximate area, not a verified cabinet position.", layer: "aeds", x: 2232, y: 2907 },
  { id: "aed-derby", name: "AED · Derby Field", detail: "Automated external defibrillator symbol beside Twin Gates Farm Derby Field on the supplied map. Approximate area, not a verified cabinet position.", layer: "aeds", x: 2605, y: 3660 },
  { id: "aed-montrose-water", name: "AED · Montrose Water area", detail: "Automated external defibrillator symbol near the feature named Montrose Water on the supplied map. This is not a drinking-water point. Approximate area, not a verified cabinet position.", layer: "aeds", x: 806, y: 4668 },
  { id: "tower", name: "CHP Tower", detail: "Tower area east of Karen’s Way on the reference map.", layer: "facilities", x: 3318, y: 3399 },
  { id: "maintenance", name: "Maintenance Building", detail: "Maintenance area across Montrose Road, near the Gate 5 side of the grounds.", layer: "facilities", x: 1158, y: 4104 },
  { id: "tobacco-barn", name: "Tobacco Barn", detail: "Named landmark on the reference, east of Karen’s Way. Approximate area; please confirm the structure position.", layer: "facilities", x: 3792, y: 4529 },
  { id: "food-court", name: "Food Court", detail: "Food court area south of Barn A on the reference. Vendor presence varies by event.", layer: "facilities", x: 1908, y: 2726 },
  { id: "farrier", name: "Farrier", detail: "Reference service area beside the food court. Confirm event service availability.", layer: "facilities", x: 2023, y: 2663 },
  { id: "vet", name: "Vet", detail: "Reference veterinary service area north of the officials parking lane. Confirm event service availability.", layer: "facilities", x: 1660, y: 2025 },
  { id: "longeing", name: "Longeing Area", detail: "Horse exercise area west of the permanent barns on the reference.", layer: "facilities", x: 1185, y: 2874 },
  { id: "isolation", name: "Isolation Barn Area", detail: "Designated area on the reference north of the day trailer parking. Confirm current arrangements with park staff.", layer: "facilities", x: 1177, y: 1554 },
  ...([
    ["north-west", "Wash Stalls · Near Barn H", 1353, 2295],
    ["north-east", "Wash Stalls · Near Barn G", 1505, 2156],
    ["south-west", "Wash Stalls · Southwest", 1529, 3157],
    ["south-east", "Wash Stalls · Southeast", 1688, 3071],
  ] as const).map(([id, name, x, y]) => ({
    id: `wash-${id}`, name, x, y, layer: "facilities" as const,
    detail: "Horse wash stall area marked on the supplied reference. Position and current operation require review.",
  })),
];

const layerMeta: Record<LayerId, { label: string; color: string }> = {
  arenas: { label: "Arenas", color: "#7a5032" },
  barns: { label: "Barns A–H", color: "#40543a" },
  fields: { label: "Fields", color: "#536c38" },
  crossCountry: { label: "Cross Country Course Locations", color: "#765b48" },
  camping: { label: "RV & Camping Spots", color: "#665e30" },
  restrooms: { label: "Restrooms", color: "#405b60" },
  aeds: { label: "AEDs", color: "#943e2f" },
  facilities: { label: "Facilities", color: "#718e4f" },
  parking: { label: "Parking", color: "#9b8265" },
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    aed: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /><path d="m13 8-3 5h4l-3 5" /></>,
    restroom: <><circle cx="7" cy="5" r="2" /><circle cx="17" cy="5" r="2" /><path d="M4 16V9h6v7M6 14v7m3-7v7m5-5 2-7h2l2 7h-6Zm2 0v5m3-5v5" /></>,
    camping: <><path d="M3 17V5h12v12M15 9h4l3 5v3h-4M3 17h3m4 0h4M6 8h5v4H6Z" /><circle cx="8" cy="18" r="2" /><circle cx="16" cy="18" r="2" /></>,
    crossCountry: <><path d="M5 21V3m0 1c5-4 9 4 14 0v9c-5 4-9-4-14 0" /></>,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    locate: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3-9 5 9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 8h.01" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function CarolinaHorseParkMap({
  mapImageUrl = DEFAULT_MAP_IMAGE_URL,
  logoUrl = "/assets/carolina-horse-park-logo.png",
  className = "",
  showPinEditor = false,
}: CarolinaHorseParkMapProps) {
  type Positions = Record<string, { x: number; y: number }>;
  const [positions, setPositions] = useState<Positions>({});
  const [editMode, setEditMode] = useState(false);
  const [history, setHistory] = useState<Positions[]>([]);
  const [exportMessage, setExportMessage] = useState("");
  const points = useMemo(() => defaultPoints.map((point) => ({
    ...point, ...positions[point.id],
  })), [positions]);
  const changedCount = points.filter((point, index) =>
    point.x !== defaultPoints[index].x || point.y !== defaultPoints[index].y
  ).length;
  const pinDrag = useRef<{
    id: string; pointerId: number; clientX: number; clientY: number;
    x: number; y: number; scale: number; before: Positions; moved: boolean;
  } | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragStart = useRef<{ x: number; y: number; viewX: number; viewY: number } | null>(null);
  const [view, setView] = useState({ x: 0, y: 0, scale: 0.12, fit: 0.12, zoom: 1 });
  const [dragging, setDragging] = useState(false);
  const [layers, setLayers] = useState<Record<LayerId, boolean>>({
    arenas: true,
    barns: true,
    fields: true,
    crossCountry: true,
    camping: true,
    restrooms: true,
    aeds: true,
    facilities: true,
    parking: true,
  });
  const [selectedSnapshot, setSelected] = useState<PointOfInterest | null>(points[0]);
  const selected = points.find((point) => point.id === selectedSnapshot?.id) ?? null;
  const [query, setQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(true);
  const [imageStatus, setImageStatus] = useState<"loading" | "ready" | "error">("loading");
  const [imageAttempt, setImageAttempt] = useState(0);

  useEffect(() => {
    setImageStatus("loading");
    setImageAttempt(0);
  }, [mapImageUrl]);

  useEffect(() => {
    if (!changedCount) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changedCount]);

  const placePin = (id: string, x: number, y: number) => {
    setPositions((current) => ({
      ...current,
      [id]: {
        x: Math.round(Math.max(0, Math.min(IMAGE_WIDTH, x))),
        y: Math.round(Math.max(0, Math.min(IMAGE_HEIGHT, y))),
      },
    }));
    setExportMessage("");
  };

  const exportPositions = () => {
    const data = {
      image: mapImageUrl,
      imageWidth: IMAGE_WIDTH, imageHeight: IMAGE_HEIGHT,
      exportedAt: new Date().toISOString(),
      points: points.map(({ id, name, layer, x, y }) => ({ id, name, layer, x, y })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "carolina-horse-park-pin-positions.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExportMessage("Coordinates exported. Keep this JSON file and upload it in the chat to apply your corrections permanently.");
  };

  const finishPinDrag = (event: React.PointerEvent<HTMLButtonElement>, cancel = false) => {
    const drag = pinDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.stopPropagation();
    if (cancel && drag.moved) {
      setPositions(drag.before);
      setHistory((current) => current.slice(0, -1));
    }
    pinDrag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const fitMap = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const fit = Math.min(el.clientWidth / IMAGE_WIDTH, el.clientHeight / IMAGE_HEIGHT);
    setView({
      scale: fit,
      fit,
      zoom: 1,
      x: (el.clientWidth - IMAGE_WIDTH * fit) / 2,
      y: (el.clientHeight - IMAGE_HEIGHT * fit) / 2,
    });
  }, []);

  useEffect(() => {
    fitMap();
    const observer = new ResizeObserver(fitMap);
    if (viewportRef.current) observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [fitMap]);

  const zoomAt = useCallback((nextZoom: number, clientX?: number, clientY?: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (clientX ?? rect.left + rect.width / 2) - rect.left;
    const py = (clientY ?? rect.top + rect.height / 2) - rect.top;
    setView((current) => {
      const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
      const scale = current.fit * zoom;
      const ratio = scale / current.scale;
      return {
        ...current,
        zoom,
        scale,
        x: px - (px - current.x) * ratio,
        y: py - (py - current.y) * ratio,
      };
    });
  }, []);

  const focusPoint = (point: PointOfInterest, targetZoom = 3) => {
    const el = viewportRef.current;
    if (!el) return;
    const zoom = Math.min(MAX_ZOOM, Math.max(view.zoom, targetZoom));
    const scale = view.fit * zoom;
    setView((current) => ({
      ...current,
      zoom,
      scale,
      x: el.clientWidth / 2 - point.x * scale,
      y: el.clientHeight / 2 - point.y * scale,
    }));
    setLayers((current) => ({ ...current, [point.layer]: true }));
    setSelected(point);
    setQuery("");
    if (window.matchMedia("(max-width: 820px)").matches) setPanelOpen(false);
  };

  const filteredPoints = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return points.filter((point) => `${point.name} ${point.detail}`.toLowerCase().includes(term));
  }, [query]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("[data-map-control]")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    dragStart.current = { x: event.clientX, y: event.clientY, viewX: view.x, viewY: view.y };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId) || !dragStart.current) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    setView((current) => ({
      ...current,
      x: dragStart.current!.viewX + event.clientX - dragStart.current!.x,
      y: dragStart.current!.viewY + event.clientY - dragStart.current!.y,
    }));
  };

  const endPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    dragStart.current = null;
    setDragging(false);
  };

  return (
    <main className={`chp-map-app-shell ${className}`.trim()}>
      <header className="chp-map-topbar">
        <div className="chp-map-brand">
          <img
            src={logoUrl}
            alt="Carolina Horse Park"
            className="chp-map-brand-logo"
          />
          <span>Grounds map</span>
        </div>
        <div className="chp-map-search-wrap" data-map-control>
          <Icon name="search" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find barns, fields, restrooms, AEDs…"
            aria-label="Search the map"
          />
          {query && (
            <button className="chp-map-clear-search" onClick={() => setQuery("")} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          )}
          {query && (
            <div className="chp-map-search-results">
              {filteredPoints.length ? (
                filteredPoints.map((point) => (
                  <button key={point.id} onClick={() => focusPoint(point)}>
                    <span
                      className="chp-map-result-dot"
                      style={{ background: layerMeta[point.layer].color }}
                    />
                    <span>
                      <strong>{point.name}</strong>
                      <small>{point.detail}</small>
                    </span>
                    <Icon name="chevron" size={17} />
                  </button>
                ))
              ) : (
                <p>No places found</p>
              )}
            </div>
          )}
        </div>
        <div className="chp-map-header-meta">
          <span>Raeford, North Carolina</span>
          <span className="chp-map-status-dot" /> Map preview
        </div>
      </header>

      <section className="chp-map-map-area">
        <div
          ref={viewportRef}
          className={`chp-map-map-viewport ${dragging ? "chp-map-is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onWheel={(event) => {
            event.preventDefault();
            if (pinDrag.current) return;
            zoomAt(view.zoom * (event.deltaY > 0 ? 0.88 : 1.14), event.clientX, event.clientY);
          }}
        >
          {imageStatus !== "ready" && (
            <div className="chp-map-map-loading" role="status" aria-live="polite">
              {imageStatus === "loading" ? (
                <>
                  <span className="chp-map-loading-spinner" />
                  <span>
                    <strong>Loading grounds map</strong>
                    <small>The high-resolution satellite image may take a moment.</small>
                  </span>
                </>
              ) : (
                <span>
                  <strong>Satellite image unavailable</strong>
                  <small>Check your connection, then try loading the map again.</small>
                  <button
                    type="button"
                    onClick={() => {
                      setImageStatus("loading");
                      setImageAttempt((attempt) => attempt + 1);
                    }}
                  >
                    Try again
                  </button>
                </span>
              )}
            </div>
          )}
          <div
            className="chp-map-map-canvas"
            style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})` }}
          >
            <img
              key={`${mapImageUrl}-${imageAttempt}`}
              src={mapImageUrl}
              alt="Satellite view of the Carolina Horse Park grounds"
              draggable={false}
              onLoad={() => setImageStatus("ready")}
              onError={() => setImageStatus("error")}
            />
          </div>
          {points.filter((point) => layers[point.layer]).map((point) => (
            <button
              key={point.id}
              data-map-control
              className={`chp-map-place-label ${editMode ? "chp-map-is-editable" : ""} ${point.layer === "aeds" || point.layer === "restrooms" ? "chp-map-is-amenity" : ""} ${selected?.id === point.id ? "chp-map-is-selected" : ""} ${view.zoom < (point.layer === "facilities" ? 5 : 3) && selected?.id !== point.id ? "chp-map-is-compact" : ""}`}
              style={{
                left: view.x + point.x * view.scale,
                top: view.y + point.y * view.scale,
                "--place-color": layerMeta[point.layer].color,
              } as React.CSSProperties}
              aria-label={`${editMode ? "Move" : "View"} ${point.name}`}
              aria-describedby={editMode ? "pin-edit-help" : undefined}
              aria-pressed={selected?.id === point.id}
              onPointerDown={(event) => {
                if (!editMode || event.button !== 0 || pinDrag.current) return;
                event.stopPropagation();
                event.preventDefault();
                event.currentTarget.focus({ preventScroll: true });
                event.currentTarget.setPointerCapture(event.pointerId);
                setSelected(point);
                pinDrag.current = {
                  id: point.id, pointerId: event.pointerId,
                  clientX: event.clientX, clientY: event.clientY,
                  x: point.x, y: point.y, scale: view.scale,
                  before: positions, moved: false,
                };
              }}
              onPointerMove={(event) => {
                const drag = pinDrag.current;
                if (!drag || drag.id !== point.id || drag.pointerId !== event.pointerId) return;
                event.stopPropagation();
                const dx = event.clientX - drag.clientX;
                const dy = event.clientY - drag.clientY;
                if (!drag.moved && Math.hypot(dx, dy) < 2) return;
                if (!drag.moved) {
                  setHistory((current) => [...current, drag.before]);
                  drag.moved = true;
                }
                placePin(point.id, drag.x + dx / drag.scale, drag.y + dy / drag.scale);
              }}
              onPointerUp={(event) => finishPinDrag(event)}
              onPointerCancel={(event) => finishPinDrag(event, true)}
              onLostPointerCapture={() => { pinDrag.current = null; }}
              onKeyDown={(event) => {
                if (!editMode) return;
                const directions: Record<string, [number, number]> = {
                  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
                };
                const direction = directions[event.key];
                if (!direction) return;
                event.preventDefault();
                event.stopPropagation();
                const step = event.shiftKey ? 10 : 1;
                setHistory((current) => [...current, positions]);
                setSelected(point);
                placePin(point.id, point.x + direction[0] * step, point.y + direction[1] * step);
              }}
              onClick={() => editMode ? setSelected(point) : focusPoint(point, point.layer === "barns" ? 5 : 3)}
            >
              <span className="chp-map-place-anchor">
                {point.layer === "aeds" && <Icon name="aed" size={18} />}
                {point.layer === "restrooms" && <Icon name="restroom" size={18} />}
              </span>
              <span className="chp-map-place-name">{point.name}</span>
            </button>
          ))}

          <div className="chp-map-map-controls" data-map-control>
            <button onClick={() => zoomAt(view.zoom * 1.25)} aria-label="Zoom in">
              <Icon name="plus" />
            </button>
            <span />
            <button onClick={() => zoomAt(view.zoom / 1.25)} aria-label="Zoom out">
              <Icon name="minus" />
            </button>
            <span />
            <button onClick={fitMap} aria-label="Reset map view">
              <Icon name="locate" />
            </button>
          </div>

          <div className="chp-map-north-indicator" data-map-control>
            <Icon name="compass" size={22} />
            <strong>N</strong>
          </div>

          <button
            className="chp-map-mobile-layers-button"
            data-map-control
            onClick={() => setPanelOpen(!panelOpen)}
          >
            <Icon name="layers" size={18} /> Layers
          </button>

          <div className="chp-map-map-caption" data-map-control>
            <span>{editMode ? "Pin adjustment mode" : "Reference-aligned preview"}</span>
            <p>{editMode ? "Drag pins to reposition. Drag the background to pan." : "Zoom in for labels. Select a location to inspect its placement."}</p>
          </div>
        </div>

        <aside className={`chp-map-layers-panel ${panelOpen ? "chp-map-is-open" : ""}`} data-map-control>
          <div className="chp-map-panel-heading">
            <div>
              <span>MAP DISPLAY</span>
              <h1>Explore the grounds</h1>
            </div>
            <button
              className="chp-map-panel-close"
              onClick={() => setPanelOpen(false)}
              aria-label="Close layers panel"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          <p className="chp-map-panel-intro">
            Choose what you’d like to see. Select a marker for more detail.
          </p>

          {showPinEditor && <section className="mb-4 rounded-lg border border-[#d3c5ae] bg-[#f1eadc] p-3 text-sm leading-relaxed text-[#583820]" aria-label="Temporary pin editor">
            <button
              className="min-h-11 w-full rounded-md border border-[#b8a58a] bg-[#fffaf0] px-3 py-2 text-sm font-semibold hover:bg-[#e9decb]"
              aria-pressed={editMode}
              onClick={() => setEditMode((current) => !current)}
            >
              {editMode ? "Done adjusting pins" : "Adjust pin locations"}
            </button>
            {editMode && (
              <p id="pin-edit-help" className="mt-2">
                Zoom in, then drag a pin onto the correct spot. Pan by dragging the background.
                For fine adjustments, focus a pin and use arrow keys (1 image pixel), or Shift + arrows (10).
              </p>
            )}
            {(editMode || changedCount > 0) && (
              <>
                <p className="mt-2" role="status">{changedCount} pin{changedCount === 1 ? "" : "s"} adjusted · this session only</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    className="min-h-11 rounded-md border border-[#b8a58a] px-3 text-sm disabled:cursor-not-allowed disabled:text-[#756b5c]"
                    disabled={!history.length}
                    onClick={() => {
                      const previous = history[history.length - 1];
                      if (!previous) return;
                      setPositions(previous);
                      setHistory((current) => current.slice(0, -1));
                      setExportMessage("");
                    }}
                  >Undo last move</button>
                  <button
                    className="min-h-11 rounded-md bg-[#583820] px-3 text-sm font-semibold text-[#fffaf0] hover:bg-[#402918]"
                    onClick={exportPositions}
                  >Export coordinates</button>
                </div>
                <p className="mt-2">Export before leaving or refreshing. Upload the JSON file in this chat so the corrections can be applied permanently.</p>
                {exportMessage && <p className="mt-2 font-semibold" role="status">{exportMessage}</p>}
              </>
            )}
          </section>}

          <div className="chp-map-layer-list">
            {(Object.keys(layerMeta) as LayerId[]).map((id) => (
              <label key={id}>
                <span
                  className={`chp-map-layer-swatch ${id}`}
                  style={{ "--layer-color": layerMeta[id].color } as React.CSSProperties}
                >
                  {id === "parking" ? "P" : id === "aeds" ? <Icon name="aed" size={18} /> : id === "restrooms" ? <Icon name="restroom" size={18} /> : id === "camping" || id === "crossCountry" ? <Icon name={id} size={18} /> : <span />}
                </span>
                <span className="chp-map-layer-name">
                  {layerMeta[id].label}
                  <small>{points.filter((point) => point.layer === id).length} locations</small>
                </span>
                <input
                  type="checkbox"
                  checked={layers[id]}
                  onChange={() => setLayers((current) => ({ ...current, [id]: !current[id] }))}
                />
                <span className="chp-map-toggle" />
              </label>
            ))}
          </div>

          <details className="chp-map-location-directory">
            <summary>Find a location</summary>
            <p>Mapped from your references; ready for review.</p>
            <div className="flex flex-col">
              {points.filter((point) => layers[point.layer]).map((point) => (
                <button
                  key={point.id}
                  className="flex min-h-11 items-center justify-between gap-2 border-b border-[#e4dac9] py-2 text-left text-sm text-[#583820] hover:bg-[#eee9dc]"
                  onClick={() => focusPoint(point, point.layer === "barns" ? 5 : 3)}
                  aria-pressed={selected?.id === point.id}
                >
                  <span>{point.name}{(point.layer === "aeds" || point.layer === "restrooms") && <small className="block text-xs text-[#655c4e]">Reference location · unverified</small>}</span><Icon name="chevron" size={16} />
                </button>
              ))}
            </div>
          </details>

          {selected && (
            <div className="chp-map-selected-card">
              <button className="chp-map-detail-close" onClick={() => setSelected(null)} aria-label="Close location detail">
                <Icon name="close" size={15} />
              </button>
              <span className="chp-map-selected-kicker">
                <i style={{ background: layerMeta[selected.layer].color }} />
                {layerMeta[selected.layer].label}
              </span>
              <h2>{selected.name}</h2>
              {editMode && <p className="font-mono" aria-live="polite">X: {selected.x} · Y: {selected.y}</p>}
              <p>{selected.detail}</p>
              {(selected.layer === "aeds" || selected.layer === "restrooms") && (
                <p className="chp-map-amenity-warning" role="status">
                  Reference location · unverified. Confirm with park staff; do not rely on this preview for emergency navigation.
                </p>
              )}
              <button
                className="chp-map-selected-zoom"
                onClick={() => focusPoint(selected, Math.min(MAX_ZOOM, view.zoom * 1.65))}
                disabled={view.zoom >= MAX_ZOOM}
              >
                <Icon name="plus" size={15} />
                {view.zoom >= MAX_ZOOM ? "Maximum detail" : "Zoom closer"}
              </button>
              <div>
                <Icon name="info" size={16} /> Matched to the supplied reference map. Please review placement before publishing.
              </div>
            </div>
          )}

          <div className="chp-map-panel-tip">
            <Icon name="info" size={17} />
            <p>
              <strong>Navigate the map</strong>Drag to move, scroll or use the controls to zoom.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default CarolinaHorseParkMap;
