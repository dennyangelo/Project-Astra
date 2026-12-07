// Astra Drive: the head unit's close-in 3D navigation.
//
//   MapLibre GL JS (OpenFreeMap vector tiles, restyled OLED black / Astra red, dark extruded
//   buildings) with the real Astra J drawn in the same WebGL context ([AstraCarLayer]).
//   A chase camera follows the car frame by frame; every change of view is an eased camera
//   move, never a cut. The destination's building is lifted out in red with its house number.
//
// Inputs come from Astra (Kotlin) through window.AstraDrive.* (see the Bridge section), or from
// the built-in simulator (?sim=1) when the page runs in a desktop browser.
import maplibregl, { Map as MlMap, GeoJSONSource, StyleSpecification } from 'maplibre-gl';
import * as THREE from 'three';
import { AstraCarLayer } from './carLayer';
import { LngLat, RouteLine, angleDiff, bearingDeg, centroid, decodePolyline, distanceM, insidePolygon, offset, roundCorners } from './geo';
import { space, spaceLayer, stepSpace } from './space';
import { particleLayer, ringLayer, scene, stepParticles } from './sceneLayers';
import { smoothLine, smoothTile, tileOfUrl, XY } from './smooth';
import { overpass, overpassResult } from './overpass';
import { distText, endSetting, initPlaces, refreshQuickPlaces, setExplore, setupQuickPlaces, shortStatus, STATUS_COLOR, stepBuildingIcons, takePick } from './places';
import { hoursGiven, hoursKnown, lookupHours, osmKeyOfProps, osmResult } from './osm';
import { emergencyGuide, houseNumberPlate, reportMarker, setTrafficLight, trafficLight, updateEmergencyGuide } from './scenery';

// ---------------------------------------------------------------------------------------------
// Settings (all adjustable from Astra's settings through AstraDrive.setPrefs)

export interface DrivePrefs {
  styleUrl: string;
  /**
   * Sharpness: pixels rendered per screen pixel (supersampling). The unit's 160 dpi screen at 1.0
   * shows every edge as a stair; 1.5 renders 2.25× the pixels and the map reads like a vector drawing.
   * Lowered by itself in 0.25 steps when the frame rate drops below 55 ([adaptQuality]).
   */
  quality: number;
  /** 0..1 edge motion blur while driving; 0 = off. */
  motionBlur: number;
  /** Camera move length for view changes, ms (scaled per move). */
  transitionMs: number;
  /** Camera pitch while driving, degrees. */
  pitch: number;
  /** Zoom at walking pace; it eases out towards [zoomFast] at motorway speed. */
  zoomSlow: number;
  zoomFast: number;
  buildingColor: string;
  routeColor: string;
  showReports: boolean;
  trafficLights: boolean;
  emergencyGuide: boolean;
  plate: string;
  paint: string;
  carScale: number;
  musicLights: number;
  /** 'astra' = the red map; 'neon' = every bigger road glows. */
  mapTheme: string;
  /** 0..1: the roads' glow pulses on the bass of what is playing (also on the plain map); 0 = off. */
  mapMusic: number;
  /** Ad Astra: while music plays loud enough, the sky over the map opens into space. */
  adAstra: boolean;
  /** 0..1: how readily music counts (1 = even soft music opens space, 0 = only loud music). */
  adAstraSens: number;
  /** 'auto' = solar altitude + headlights; or fixed 'day' | 'dusk' | 'night'. */
  ambientMode: 'auto' | Ambient;
  /** The places (supermarket, fuel, food...) as icons on their buildings while driving; off = only when looking around. */
  poiOnBuildings: boolean;
  language: string;
  valhallaUrl: string;
  photonUrl: string;
}

const prefs: DrivePrefs = {
  styleUrl: 'https://tiles.openfreemap.org/styles/dark',
  quality: 1.5,
  motionBlur: 0.35,
  transitionMs: 1600,
  pitch: 70,
  zoomSlow: 20.5,
  zoomFast: 19.5,
  buildingColor: 'astra',
  routeColor: '#f4f4f5',
  showReports: true,
  trafficLights: true,
  emergencyGuide: true,
  plate: 'MAXIMUS',
  paint: '#0d1016',
  carScale: 2.2,
  musicLights: 0.7,
  mapTheme: 'astra',
  mapMusic: 0,
  adAstra: false,
  adAstraSens: 0.5,
  ambientMode: 'auto',
  poiOnBuildings: false,
  language: 'nl',
  valhallaUrl: 'https://valhalla1.openstreetmap.de/route',
  photonUrl: 'https://photon.komoot.io/api/',
};

// ---------------------------------------------------------------------------------------------
// Host (Kotlin) interface, when the page runs inside Astra's WebView

interface Host {
  ready?(): void;
  navigate?(lat: number, lon: number, label: string): boolean;
  stop?(): void;
  log?(msg: string): void;
  keyboard?(show: boolean): void;
  /** The view changed ('follow', 'explore'...): while looking around, Astra leaves swipes to the map. */
  view?(v: string): void;
  /** Places for [query] near lat/lon; answers through AstraDrive.searchResults(id, json). */
  search?(id: number, query: string, lat: number, lon: number): void;
}
const host: Host = (window as any).AstraDriveHost ?? {};
const log = (msg: string) => { try { host.log?.(msg); } catch { /* */ } console.log('[drive]', msg); };

// ---------------------------------------------------------------------------------------------
// Map

const params = new URLSearchParams(location.search);
const car = new AstraCarLayer();
let map: MlMap;

type View = 'follow' | 'overview' | 'destination' | 'free' | 'explore';
let view: View = 'follow';
let camBearing = 0;
let camZoom = prefs.zoomSlow;
let camPitch = prefs.pitch;
let camOffsetM = 0;
let flying = false;

/**
 * Astra's red map (the same look as AstraMapLook on the old map): black ground, every road a
 * shade of Astra red (the bigger, the brighter), labels warm white, only water stays blue.
 * The style's own buildings go: Astra Drive draws its own extrusions ([addOwnLayers]).
 */
function restyle(style: StyleSpecification): StyleSpecification {
  // every street one dark red band of one width; the ground black; no outlines
  const roadColor: any = ['match', ['get', 'class'], ['motorway', 'trunk'], '#3a0d0a', ['primary', 'secondary'], '#330b09', '#2b0a08'];
  for (const layer of style.layers) {
    const id = layer.id;
    const src = (layer as any)['source-layer'] as string | undefined;
    const p = ((layer as any).paint ??= {});
    const hide = () => { (layer as any).layout = { ...(layer as any).layout, visibility: 'none' }; };
    if (layer.type === 'background') p['background-color'] = '#020101';
    else if (layer.type === 'fill') {
      if (src === 'building') hide();
      else p['fill-color'] = src === 'water' ? '#04101f' : src === 'park' ? '#040202' : src === 'landcover' ? '#030202'
        : src === 'landuse' ? '#030101' : src === 'aeroway' ? '#0a0303' : '#020101';
      if (src === 'water') p['fill-opacity'] = 1;
      delete p['fill-pattern'];
      delete p['fill-outline-color'];
    } else if (layer.type === 'line') {
      if (src === 'waterway') p['line-color'] = '#061a33';
      else if (src === 'transportation') {
        const minorKind = /path|rail|transit|ferry|aerialway/.test(id);
        if (/casing|outline/.test(id)) { hide(); continue; } // the red edges that are not there
        if (minorKind) { p['line-color'] = '#1a0605'; delete p['line-pattern']; continue; }
        p['line-color'] = roadColor;
        p['line-opacity'] = /tunnel/.test(id) ? 0.4 : 1;
        // one width for every street, in metres on the ground: zooming or driving never makes it
        // grow, shrink or jump (a width per class was worked out per tile and jumped at tile edges)
        p['line-width'] = metres(ROAD_W, 1);
        (layer as any).layout = { ...(layer as any).layout, 'line-cap': 'round', 'line-join': 'round' };
        delete p['line-gap-width'];
        delete p['line-pattern'];
      } else if (src === 'boundary') p['line-color'] = '#2a0c0a';
      else if (src === 'aeroway' || src === 'building') p['line-color'] = '#1a0806';
    } else if (layer.type === 'symbol') {
      const water = src === 'water_name' || src === 'waterway';
      const road = src === 'transportation_name';
      p['text-color'] = water ? '#5d8fcc' : road ? '#d9a8a3' : '#eadfde';
      p['text-halo-color'] = '#000000';
      p['text-halo-width'] = 1.4;
      if (src === 'poi') p['icon-opacity'] = 0.55;
      // close in, a street name every few metres is noise, and on the unit every label along a
      // pitched road is re-placed each frame (measured: the one-way arrows alone cost ~10 fps)
      if ((layer as any).layout?.['symbol-placement'] === 'line') {
        // one name in the middle of each street, on a straight-ish stretch only (no name bent
        // round a corner), and kept where it is: not dropped and placed again as the camera turns
        (layer as any).layout = { ...(layer as any).layout, 'symbol-placement': 'line-center' };
      }
      if (/oneway/.test(id)) hide();
    } else if (layer.type === 'fill-extrusion') {
      hide();
    }
  }
  // a low warm light from the side: walls and roofs part in shade, the city stands up in 3D
  style.light = { ...LIGHT_BASE };
  return style;
}

/**
 * MapLibre's tiles are cut in a worker, which does not see the page's polyfills (build.mjs):
 * the worker starts from a small script that runs them and then loads MapLibre's own.
 */
function polyfillWorker(): void {
  const poly = (self as any).__ASTRA_POLY as string | undefined;
  const ml = maplibregl as any;
  const url = ml.getWorkerUrl?.() as string | undefined;
  if (!poly || !url || !ml.setWorkerUrl) return;
  const boot = new Blob([`${poly}
importScripts(${JSON.stringify(url)});`], { type: 'text/javascript' });
  ml.setWorkerUrl(URL.createObjectURL(boot));
}

/** The neon glow layer is drawn when the theme is neon or the map moves on the music. */
function neonVisible(): boolean { return prefs.mapTheme === 'neon' || prefs.mapMusic > 0.01; }
/** The glow's resting strength: on in the neon theme, nothing on the plain map (it only pulses there). */
function neonBase(): number { return prefs.mapTheme === 'neon' ? 0.35 : 0; }

let neonShown = -1;
let neonAt = 0;
// ---- things beside the road --------------------------------------------------------------------
// Lamps, traffic lights and corner boards are put a few metres beside the route line; on a wide
// road, or where another street runs there, that is on the tarmac. Once each is on screen, the
// drawn roads under it are looked up, and it steps further out until it stands beside them.

interface Roadside { obj: THREE.Object3D; base: LngLat; dir: number; dist: number; checked: boolean; tries: number }
let roadside: Roadside[] = [];
let roadLayerIds: string[] | null = null;
let roadsideAt = 0;

function placeRoadside(obj: THREE.Object3D, base: LngLat, dir: number, dist: number, alt = 0): void {
  car.placeAt(obj, offset(base, dir, dist), alt);
  roadside.push({ obj, base, dir, dist, checked: false, tries: 0 });
}

function removeRoadside(obj: THREE.Object3D): void {
  car.remove(obj);
  roadside = roadside.filter((r) => r.obj !== obj);
}

/** The map's road layers (fill and edge, not paths, rails or tunnels): what "on the road" means. */
function roadLayers(): string[] {
  return roadLayerIds ??= map.getStyle().layers
    .filter((l) => l.type === 'line' && (l as any)['source-layer'] === 'transportation' && !/rail|transit|path|ferry|aerialway|tunnel|bridge_casing/.test(l.id))
    .map((l) => l.id);
}

function checkRoadside(now: number): void {
  if (now - roadsideAt < 200 || !car.pos || flying || car.studioMode || !roadside.length) return;
  roadsideAt = now;
  const c = map.getCanvas();
  const W = c.clientWidth, H = c.clientHeight;
  let looked = 0;
  for (const r of roadside) {
    if (r.checked || looked >= 4) continue;
    const at = offset(r.base, r.dir, r.dist);
    if (distanceM(at, car.pos) > 260) continue;
    const pt = map.project(at as any);
    if (pt.x < 4 || pt.y < 4 || pt.x > W - 4 || pt.y > H - 4) continue;
    looked++;
    const onRoad = map.queryRenderedFeatures([[pt.x - 3, pt.y - 3], [pt.x + 3, pt.y + 3]] as any, { layers: roadLayers() }).length > 0;
    if (!onRoad) { r.checked = true; continue; }
    r.tries++;
    if (r.tries > 7) { r.checked = true; r.obj.scale.setScalar(0.0001); continue; } // no free spot: rather none
    r.dist += 2.5;
    car.moveTo(r.obj, offset(r.base, r.dir, r.dist));
  }
}

/**
 * The road glow on the music: one paint update when the beat moved enough, at most ~15 a second
 * (each update repaints the roads, not the tiles' layout).
 */
let beatEnv = 0;
function pulseNeon(now: number, dt: number): void {
  if (!map.getLayer('astra-neon') || !neonVisible()) return;
  const beat = (prefs.mapMusic > 0.01 || prefs.musicLights > 0.01)
    ? car.inputs.musicBeat * Math.max(prefs.mapMusic, prefs.musicLights)
    : 0;
  // a kick lights the edges at once and they die away softly (not on/off with every sample)
  beatEnv = Math.max(beat, beatEnv * Math.exp(-dt / 0.24));
  const target = Math.min(1, neonBase() + beatEnv * 0.85);
  if (Math.abs(target - neonShown) < 0.015 || now - neonAt < 33) return;
  neonShown = target;
  neonAt = now;
  map.setPaintProperty('astra-neon', 'line-opacity', target * 0.55);
}

const LIGHT_BASE = { anchor: 'viewport' as const, position: [1.4, 210, 55] as [number, number, number], color: '#ffd8d0', intensity: 0.55 };

/**
 * Solid buildings, except one standing between the camera and the car: then they go see-through
 * (0.35) until the car is in the open again. MapLibre has one opacity for the whole layer, so the
 * question is asked of the buildings drawn over the car, five times a second: does one of them
 * stand on the ground between the camera and the car?
 */
let xrayK = 0, xrayWant = 0, xrayAt = 0, xrayShown = 1;
/** The buildings faded out for a flight high over the map (a fade, never on/off: no pop, no reload). */
let buildingsWant = 1, buildingsK = 1;
function updateXray(now: number, dt: number): void {
  if (!car.pos || !map.getLayer('astra-buildings')) return;
  if (now - xrayAt > 200) {
    xrayAt = now;
    try { xrayWant = view === 'follow' && !car.studioMode && buildingBeforeCar() ? 1 : 0; } catch { xrayWant = 0; }
  }
  xrayK += (xrayWant - xrayK) * (1 - Math.exp(-dt / 0.18));
  buildingsK += (buildingsWant - buildingsK) * (1 - Math.exp(-dt / 0.22));
  const op = Math.round((1 - 0.65 * xrayK) * buildingsK * 20) / 20;
  if (op === xrayShown) return;
  xrayShown = op;
  map.setPaintProperty('astra-buildings', 'fill-extrusion-opacity', ['interpolate', ['linear'], ['zoom'], 14.8, 0, 15.8, op]);
}

/** Where the camera stands, on the ground. */
function cameraGround(): LngLat {
  const c = map.getContainer();
  const fov = (map as any).getVerticalFieldOfView?.() ?? 36.87;
  const D = c.clientHeight / 2 / Math.tan((fov * Math.PI) / 360);
  const centre = map.getCenter().toArray() as LngLat;
  const m = mpp(map.getZoom()) * Math.cos((centre[1] * Math.PI) / 180) / Math.cos((LAT0 * Math.PI) / 180);
  return offset(centre, map.getBearing() + 180, D * m * Math.sin((map.getPitch() * Math.PI) / 180));
}

/**
 * Does a building stand in the line of sight from the camera to the car: on the ground under that
 * line (the camera's own spot too: on a turn the camera swings over a block and is inside one) and
 * taller than the line is there?
 */
function buildingBeforeCar(): boolean {
  if (!car.pos) return false;
  const feats = map.queryRenderedFeatures({ layers: ['astra-buildings'] } as any);
  if (!feats.length) return false;
  const eye = cameraGround();
  const c = map.getContainer();
  const fov = (map as any).getVerticalFieldOfView?.() ?? 36.87;
  const D = c.clientHeight / 2 / Math.tan((fov * Math.PI) / 360);
  const centre = map.getCenter().toArray() as LngLat;
  const m = mpp(map.getZoom()) * Math.cos((centre[1] * Math.PI) / 180) / Math.cos((LAT0 * Math.PI) / 180);
  const eyeH = D * m * Math.cos((map.getPitch() * Math.PI) / 180);
  for (let k = 0; k < 10; k++) {
    const t = k / 10;
    const p: LngLat = [eye[0] + (car.pos[0] - eye[0]) * t, eye[1] + (car.pos[1] - eye[1]) * t];
    const lineH = eyeH * (1 - t) + 1.5 * t;
    for (const f of feats) {
      const h = Number(f.properties?.render_height ?? 8);
      if (h > lineH - 1 && insidePolygon(p, f.geometry)) return true;
    }
  }
  return false;
}

/** Where the car was last: the latitude the map's metres are worked out for. */
const LAT0 = (() => { try { const v = JSON.parse(localStorage.getItem('astra.lastSeen') || 'null'); return Array.isArray(v) ? Number(v[1]) || 52 : 52; } catch { return 52; } })();
/** Metres per CSS pixel at zoom [z] (512 px tiles). */
function mpp(z: number): number { return (40075016.686 * Math.cos((LAT0 * Math.PI) / 180)) / (512 * 2 ** z); }

/**
 * A line [m] metres wide on the ground: from zoom 15 in it grows exactly as the streets and the
 * car do (base 2), so zooming never makes it look thinner or fatter than the road it lies on.
 * Far out it keeps [minPx] so it can still be seen.
 */
function metres(m: number, minPx = 1): any {
  return ['interpolate', ['exponential', 2], ['zoom'], 12, Math.max(minPx, m / mpp(12)), 15, Math.max(minPx, m / mpp(15)), 22, m / mpp(22)];
}

/** Every street's width on the ground, metres (the car is drawn [DrivePrefs.carScale] times life size). */
const ROAD_W = 9;

/** The buildings' colour: 'astra' = dark red, brighter with height (the old map's), else one colour. */
function buildingPaint(): any {
  return prefs.buildingColor === 'astra'
    ? ['interpolate', ['linear'], ['to-number', ['coalesce', ['get', 'render_height'], 0]], 0, '#1c0705', 30, '#2b0a08', 120, '#47110c']
    : prefs.buildingColor;
}

/**
 * Where our layers go: above every road, under the labels drawn over the roads. Not simply the
 * first symbol layer: in this style the water names come before the roads, and the route under
 * the roads was painted over by them.
 */
function firstSymbolLayer(): string | undefined {
  const layers = map.getStyle().layers;
  let lastLine = -1;
  layers.forEach((l, i) => { if (l.type === 'line' || l.type === 'fill') lastLine = i; });
  return layers.find((l, i) => i > lastLine && l.type === 'symbol')?.id;
}

function addOwnLayers(): void {
  const vector = Object.entries(map.getStyle().sources).find(([, s]) => (s as any).type === 'vector')?.[0] ?? 'openmaptiles';
  const beforeLabels = firstSymbolLayer();

  // route: one clean white line, lit like a light strip on the road: a soft glow of its own light on
  // the asphalt, a thin dark edge so it reads on any street, and a solid core (with light pulses
  // running along it, see routeArrows.ts). The turn arrow at the corners is drawn in the same white.
  // tolerance 0, cut up to zoom 20: the line keeps its exact shape at every zoom (simplified per
  // tile it changed shape under the car as the tiles changed)
  map.addSource('route', { type: 'geojson', data: emptyFc(), lineMetrics: true, tolerance: 0, maxzoom: 20 });
  map.addLayer({ id: 'route-glow', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': prefs.routeColor, 'line-width': metres(9, 6), 'line-opacity': 0.14, 'line-blur': metres(9, 6) } }, beforeLabels);
  map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': '#000000', 'line-width': metres(3.6, 4), 'line-opacity': 0.55, 'line-blur': metres(0.6, 1) } }, beforeLabels);
  map.addLayer({ id: 'route-core', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': prefs.routeColor, 'line-width': metres(2.6, 2), 'line-opacity': 0.82 } }, beforeLabels);
  // the next turn, drawn on the road: a white arrow along the route through the corner, with a
  // black edge and an arrowhead where the turn ends (filled from updateGuidance, 400 m before it)
  map.addSource('route-turn', { type: 'geojson', data: emptyFc(), tolerance: 0, maxzoom: 20 });
  // where the road goes on but the route does not (straight on past a turn): a dark grey arrow,
  // there to be seen as "not this way" on a wide junction, never mistaken for the route
  map.addSource('route-ghost', { type: 'geojson', data: emptyFc(), tolerance: 0, maxzoom: 20 });
  map.addLayer({ id: 'route-ghost', type: 'line', source: 'route-ghost', filter: ['==', ['geometry-type'], 'LineString'],
    layout: { 'line-cap': 'butt', 'line-join': 'round' },
    paint: { 'line-color': '#2e2e2e', 'line-width': metres(2.2, 2.5), 'line-opacity': 0.9 } }, beforeLabels);
  map.addLayer({ id: 'route-ghost-head', type: 'fill', source: 'route-ghost', filter: ['==', ['geometry-type'], 'Polygon'],
    paint: { 'fill-color': '#2e2e2e', 'fill-opacity': 0.9, 'fill-antialias': true } }, beforeLabels);
  map.addLayer({ id: 'route-turn-casing', type: 'line', source: 'route-turn', filter: ['==', ['geometry-type'], 'LineString'],
    layout: { 'line-cap': 'butt', 'line-join': 'round' },
    paint: { 'line-color': '#000000', 'line-width': metres(3.7, 5), 'line-opacity': 0.75, 'line-blur': metres(0.3, 0.5) } }, beforeLabels);
  map.addLayer({ id: 'route-turn-head-casing', type: 'line', source: 'route-turn', filter: ['==', ['geometry-type'], 'Polygon'],
    layout: { 'line-join': 'round' },
    paint: { 'line-color': '#000000', 'line-width': metres(0.7, 1), 'line-opacity': 0.75 } }, beforeLabels);
  map.addLayer({ id: 'route-turn', type: 'line', source: 'route-turn', filter: ['==', ['geometry-type'], 'LineString'],
    layout: { 'line-cap': 'butt', 'line-join': 'round' },
    paint: { 'line-color': '#ffffff', 'line-width': metres(2.9, 3) } }, beforeLabels);
  map.addLayer({ id: 'route-turn-head', type: 'fill', source: 'route-turn', filter: ['==', ['geometry-type'], 'Polygon'],
    paint: { 'fill-color': '#ffffff', 'fill-antialias': true } }, beforeLabels);

  // the music: the streets themselves light up red on the beat (one soft-edged layer over the
  // road surfaces, under the route); in the neon theme they glow a little all the time
  const neonRoads: any = ['match', ['get', 'class'], ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'service'], true, false];
  map.addLayer({
    id: 'astra-neon', type: 'line', source: vector, 'source-layer': 'transportation', minzoom: 13, filter: neonRoads,
    layout: { 'line-cap': 'round', 'line-join': 'round', visibility: neonVisible() ? 'visible' : 'none' },
    paint: {
      'line-color': '#ff2a16',
      'line-width': metres(ROAD_W, 1),
      'line-blur': metres(ROAD_W * 0.45, 1),
      'line-opacity': neonBase(),
    },
  }, 'route-glow');

  // every building dark, the destination red
  map.addLayer({
    id: 'astra-buildings', type: 'fill-extrusion', source: vector, 'source-layer': 'building', minzoom: 14.8,
    // never a building on the road: no outline that only repeats its parts (hide_3d), and no part
    // that floats (a passage or gallery over a street, a bridge of a building: it hung over the road)
    filter: ['all', ['!=', ['get', 'hide_3d'], true], ['<', ['coalesce', ['get', 'render_min_height'], 0], 2.5]],
    paint: {
      'fill-extrusion-color': buildingPaint(),
      // every building at its own (real-ish) height at every zoom: a house does not grow or sink
      // when the camera moves. Far out the blocks fade in and out instead of popping; close in
      // they are solid (nothing shows through a wall: the car is drawn over them, see carLayer)
      'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 8],
      'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
      'fill-extrusion-opacity': ['interpolate', ['linear'], ['zoom'], 14.8, 0, 15.8, 1],
      'fill-extrusion-vertical-gradient': true,
    },
  }, beforeLabels);
  map.addSource('dest-building', { type: 'geojson', data: emptyFc(), tolerance: 0, maxzoom: 20 });
  map.addLayer({
    id: 'dest-building', type: 'fill-extrusion', source: 'dest-building',
    paint: {
      'fill-extrusion-color': '#ff1a12',
      // its real height, a little over the dark block it covers
      'fill-extrusion-height': ['+', ['get', 'h'], 0.4],
      'fill-extrusion-base': ['get', 'b'],
      'fill-extrusion-opacity': 1,
    },
  }, beforeLabels);

  // reports as flat rings on the road (the 3D columns ride in the car layer)
  map.addSource('reports', { type: 'geojson', data: emptyFc() });
  map.addLayer({ id: 'reports-dot', type: 'circle', source: 'reports',
    paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 4, 19, 14], 'circle-color': ['get', 'color'], 'circle-opacity': 0.9, 'circle-stroke-width': 2, 'circle-stroke-color': '#000' } });
  addReportIcons();
  // the icon of what was reported (as announced), standing over its ring, always on top
  map.addLayer({ id: 'reports-icon', type: 'symbol', source: 'reports',
    layout: {
      'icon-image': ['concat', 'rep-', ['get', 'kind']], 'icon-allow-overlap': true, 'icon-ignore-placement': true,
      'icon-anchor': 'bottom', 'icon-pitch-alignment': 'viewport', 'icon-rotation-alignment': 'viewport',
      'icon-size': ['interpolate', ['linear'], ['zoom'], 11, 0.45, 16, 0.75, 20, 1],
    } });
  map.addLayer({ id: 'reports-label', type: 'symbol', source: 'reports', minzoom: 14,
    layout: { 'text-field': ['get', 'label'], 'text-size': 13, 'text-offset': [0, 0.6], 'text-anchor': 'top', 'text-font': ['Noto Sans Bold'] },
    paint: { 'text-color': '#ffffff', 'text-halo-color': '#000', 'text-halo-width': 1.6 } });

  // the places (icons and their cards): shown while looking around, see places.ts
  initPlaces({ map, car, log, goTo: (p, label) => { void pick(p, label); } });
  // the veil: fades the map to black around the car (the car layer draws over it) for a scene
  map.addLayer({ id: 'veil', type: 'background', paint: { 'background-color': '#000000', 'background-opacity': 0 } });
  // the distance fog, by real distance (rings around the camera against the buildings' depth);
  // then the falling stars and the dust, in the scene; all under the car
  map.addLayer(ringLayer);
  map.addLayer(particleLayer);
  // space goes under the streets and buildings: the first layer after the map's background
  const firstOver = map.getStyle().layers.find((l) => l.type !== 'background')?.id;
  map.addLayer(spaceLayer, firstOver);
  map.addLayer(car);
}

function emptyFc(): GeoJSON.FeatureCollection { return { type: 'FeatureCollection', features: [] }; }

/**
 * Every vector tile through smoothTile: the streets get round corners (smooth.ts). The tile is
 * fetched as before (so Astra's tile cache still serves it); anything that goes wrong in the
 * smoothing leaves the tile as it came.
 */
let smoothRegistered = false;
declare const __SMOOTH_WORKER__: string;
/** Two workers that smooth the tiles (round robin); none: on the page's thread as before. */
const smoothers: Worker[] = [];
let smootherNext = 0, smoothId = 0;
const smoothWaiting = new Map<number, (b: ArrayBuffer) => void>();
function smoothOffThread(data: ArrayBuffer, z: number, lat: number): Promise<ArrayBuffer> {
  if (!smoothers.length) {
    try {
      const url = URL.createObjectURL(new Blob([__SMOOTH_WORKER__], { type: 'text/javascript' }));
      for (let i = 0; i < 2; i++) {
        const w = new Worker(url);
        w.onmessage = (e: MessageEvent) => { const done = smoothWaiting.get(e.data.id); smoothWaiting.delete(e.data.id); done?.(e.data.data); };
        smoothers.push(w);
      }
    } catch (e) { log('smooth worker: ' + e); }
  }
  if (!smoothers.length) return Promise.resolve(smoothTile(data, z, lat));
  const id = ++smoothId;
  const w = smoothers[smootherNext++ % smoothers.length];
  return new Promise((resolve) => {
    smoothWaiting.set(id, resolve);
    w.postMessage({ id, data, z, lat }, [data]);
  });
}
function smoothTiles(): void {
  if (smoothRegistered) return;
  smoothRegistered = true;
  maplibregl.addProtocol('astrasmooth', async (params: any, abort: AbortController) => {
    const url = String(params.url).slice('astrasmooth://'.length);
    // a plain Error only: MapLibre hands it to its worker, and a DOMException (an aborted fetch,
    // a tile moved off screen) cannot be sent there
    let data: ArrayBuffer;
    try {
      const res = await fetch(url, { signal: abort.signal });
      if (!res.ok) throw new Error(`tile ${res.status}`);
      data = await res.arrayBuffer();
    } catch (e) {
      throw new Error(String((e as Error)?.message ?? e));
    }
    const t = tileOfUrl(url);
    return { data: t ? await smoothOffThread(data, t.z, t.lat) : data };
  });
}

/** The route as a car drives it: every corner a smooth curve (the streets are smoothed alike). */
function smoothRoute(line: LngLat[]): LngLat[] {
  if (line.length < 3) return line;
  const o = line[0];
  const kx = 111320 * Math.cos((o[1] * Math.PI) / 180), ky = 110540;
  const xy: XY[] = line.map((p) => [(p[0] - o[0]) * kx, (p[1] - o[1]) * ky]);
  return smoothLine(xy, 4.5, 1, 0.08).map((q) => [o[0] + q[0] / kx, o[1] + q[1] / ky] as LngLat);
}

async function startMap(): Promise<void> {
  let style: StyleSpecification;
  try {
    // the server's style (kept on disk by DriveTileCache), and the copy shipped with the app when
    // there has never been a connection yet
    let raw: StyleSpecification;
    try { raw = await (await fetch(prefs.styleUrl)).json(); } catch { raw = await localJson('style-dark.json'); }
    style = restyle(raw);
  } catch (e) {
    log('style failed: ' + e);
    style = { version: 8, sources: {}, layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#000' } }] };
  }
  polyfillWorker();
  smoothTiles();
  // start where the car was last seen: the first tiles asked are the ones it needs (from disk),
  // not a city it is not in and then a jump
  const last = lastSeen();
  map = new maplibregl.Map({
    container: 'map',
    style,
    center: last ? [last[0], last[1]] : [4.9, 52.37],
    zoom: last ? prefs.zoomSlow : 16,
    pitch: prefs.pitch,
    bearing: last ? last[2] : 0,
    maxTileCacheSize: 600,
    // the cache's size is the tiles in view times this: a flight over the country and back must
    // not push out the tiles around the car (they came back after seconds of black)
    maxTileCacheZoomLevels: 12,
    // the vector tiles come through smoothTiles(): their streets with round corners
    transformRequest: (url: string, type?: string) => (type === 'Tile' && /^https?:/.test(url) && tileOfUrl(url) && !/\.(png|jpe?g|webp)(\?|$)/.test(url)
      ? { url: 'astrasmooth://' + url } : { url }),
    refreshExpiredTiles: false,
    pixelRatio: pixelRatio(),
    canvasContextAttributes: { antialias: true, powerPreference: 'high-performance' },
    attributionControl: false,
    maxPitch: 80,
    fadeDuration: 0,
  });
  (window as any).__map = map; // for DevTools on the unit
  (window as any).__car = car;
  (window as any).__setZoomBias = (b: number) => setZoomBias(b); // emulator / DevTools zoom tests
  map.on('load', () => {
    // test pages: ?theme=neon&mapmusic=1 (with ?sim=1 a made-up beat)
    if (params.get('theme')) prefs.mapTheme = params.get('theme')!;
    if (params.get('mapmusic')) prefs.mapMusic = Number(params.get('mapmusic'));
    addOwnLayers();
    // the distance fades into black with a faint Astra-red horizon: no hard edge where the map
    // ends, and the far, coarser tiles melt away instead of showing their seams
    try {
      (map as any).setSky({
        'sky-color': '#020204', 'horizon-color': '#24090a', 'fog-color': '#000000',
        'sky-horizon-blend': 0.35, 'horizon-fog-blend': 0.5, 'fog-ground-blend': 0.9, 'atmosphere-blend': 0,
      });
    } catch (e) { log('sky: ' + e); }
    if (params.get('debug') === '1') {
      map.setLayoutProperty('astra-buildings', 'visibility', 'none');
      prefs.pitch = Number(params.get('pitch') ?? 45); prefs.zoomSlow = prefs.zoomFast = Number(params.get('zoom') ?? 20);
    }
    requestAnimationFrame(frame);
    host.ready?.();
    log('map ready');
    if (params.get('sim') === '1') startSim();
    if (params.get('mapmusic') || forceSpace) setInterval(() => { car.inputs.musicBeat = Math.random() < 0.3 ? 0.9 : 0.1; }, 230);
  });
  // one finger on the map frees the camera (the "recentre" pill brings it back); two fingers
  // or the wheel zoom while the camera keeps following
  map.on('dragstart', (e: any) => {
    const t = e.originalEvent?.touches;
    if (view === 'follow' && t && t.length >= 2) return;
    // looking around: swiping moves over the map, it stays a look around
    if (view === 'explore') return;
    setView('free');
  });
  // a double tap while following: far out, and the next one back to the normal distance (also
  // what a mouse can do on the emulator); elsewhere the map's own double tap zooms in
  map.doubleClickZoom.disable();
  map.on('dblclick', (e: any) => {
    if (view === 'follow' && !flying) void explore();
    else if (view === 'explore' || view === 'free') setView('follow');
    else void easeCam({ zoom: map.getZoom() + 1, around: e.lngLat, duration: 300 } as any);
  });
  map.on('zoomstart', (e: any) => { if (e.originalEvent && view === 'follow') pinching = true; });
  map.on('zoomend', () => {
    if (!pinching) return;
    pinching = false;
    setZoomBias(map.getZoom() - baseZoomTarget());
    camZoom = map.getZoom(); camBearing = map.getBearing(); camPitch = map.getPitch();
  });
}

// ---------------------------------------------------------------------------------------------
// Frame loop: the car's pose, then the camera, then the map renders both in one pass

let lastNow = 0;
/** Frame times of the last 5 s, logged to Astra (logcat AstraDrive) to see what the unit's GPU makes of it. */
const perf = { start: 0, frames: 0, slow: 0, worst: 0 };
/** The sharpness actually used: [DrivePrefs.quality], lowered while the GPU can't hold 60 fps. */
let qualityNow = prefs.quality;
let qualityChangedAt = 0;
function pixelRatio(): number { return (window.devicePixelRatio || 1) * qualityNow; }

/**
 * Every change of sharpness resizes the canvas, and a resized canvas shows one empty (black)
 * frame: it only goes down, after two slow measurements in a row, and never back up by itself
 * (the setting, or the next start, brings it back).
 */
let slowRuns = 0;
function adaptQuality(now: number, fps: number): void {
  if (!map || document.hidden || flying || now - qualityChangedAt < 15000) return;
  slowRuns = fps < 50 ? slowRuns + 1 : 0;
  let next = qualityNow;
  if (slowRuns >= 2 && qualityNow > 1) next = Math.max(1, qualityNow - 0.25);
  if (next === qualityNow) return;
  slowRuns = 0;
  log(`sharpness ${qualityNow} -> ${next} (fps ${fps.toFixed(1)})`);
  qualityNow = next;
  qualityChangedAt = now;
  map.setPixelRatio(pixelRatio());
}

function measure(now: number, gapMs: number): void {
  if (!perf.start) perf.start = now;
  perf.frames++;
  if (gapMs > 20) perf.slow++;
  perf.worst = Math.max(perf.worst, gapMs);
  if (now - perf.start < 5000) return;
  const fps = (perf.frames * 1000) / (now - perf.start);
  adaptQuality(now, fps);
  log(`fps ${fps.toFixed(1)} slow>20ms ${perf.slow} worst ${perf.worst.toFixed(0)}ms dpr ${map.getPixelRatio().toFixed(2)} ${map.getCanvas().width}x${map.getCanvas().height} car ${car.stats.calls} calls ${Math.round(car.stats.triangles / 1000)}k tris`);
  perf.start = now; perf.frames = 0; perf.slow = 0; perf.worst = 0;
}

// ---------------------------------------------------------------------------------------------
// Day, dusk and night: from the sun where the car is (and the headlights), for the map and the car

export type Ambient = 'day' | 'dusk' | 'night';
let ambient: Ambient | null = null;
let ambientCheckedAt = -1e9;

/** The sun's altitude above the horizon in degrees (a compact solar position, ±0.5°). */
function sunAltitudeDeg(lat: number, lon: number, date: Date): number {
  const rad = Math.PI / 180;
  const d = date.getTime() / 86400000 - 10957.5; // days since J2000
  const g = (357.529 + 0.98560028 * d) * rad;
  const q = 280.459 + 0.98564736 * d;
  const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
  const e = (23.439 - 0.00000036 * d) * rad;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l));
  const dec = Math.asin(Math.sin(e) * Math.sin(l));
  const gmst = (((18.697374558 + 24.06570982441908 * d) % 24) + 24) % 24;
  const ha = (gmst * 15 + lon) * rad - ra;
  return Math.asin(Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(ha)) / rad;
}

const AMBIENT_LOOK: Record<Ambient, { light: any; bg: string }> = {
  // a low warm sun: walls and roofs part in light and shade
  day: { light: { anchor: 'viewport', position: [1.4, 210, 55], color: '#ffe2d8', intensity: 0.6 }, bg: '#050202' },
  // the sun on the horizon: amber, long and soft
  dusk: { light: { anchor: 'viewport', position: [1.5, 250, 75], color: '#ffb08a', intensity: 0.45 }, bg: '#040202' },
  // street lights: cool and dim, the route and the car's own lights carry the picture
  night: { light: { anchor: 'viewport', position: [1.2, 180, 30], color: '#c8d2ff', intensity: 0.32 }, bg: '#020101' },
};

function updateAmbient(now: number, force = false): void {
  if (!force && now - ambientCheckedAt < 30_000 && ambient) return;
  ambientCheckedAt = now;
  const p = car.pos ?? [map.getCenter().lng, map.getCenter().lat];
  const alt = sunAltitudeDeg(p[1], p[0], new Date());
  let next: Ambient;
  if (prefs.ambientMode && prefs.ambientMode !== 'auto') {
    next = prefs.ambientMode;
  } else {
    next = alt > 6 ? 'day' : alt > -6 ? 'dusk' : 'night';
    // the driver put the headlights on: it is darker than the sun says (a tunnel, rain, a car park)
    if (next === 'day' && car.inputs.headlights > 0.5) next = 'dusk';
  }
  if (next === ambient) return;
  ambient = next;
  const look = AMBIENT_LOOK[next];
  map.setLight(look.light);
  for (const l of map.getStyle().layers) if (l.type === 'background' && l.id !== 'veil') map.setPaintProperty(l.id, 'background-color', look.bg);
  car.setAmbient(next);
  // the popups and the home tile (stage.html, same origin) take the same time of day from here
  try { localStorage.setItem('astra.ambient', next); } catch { /* private mode */ }
  log(`ambient ${next} (sun ${alt.toFixed(1)}°)`);
}

function frame(now: number): void {
  const dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 1 / 60;
  // a gap over 250 ms is the page coming back from hidden, not a slow frame
  if (lastNow && now - lastNow < 250) measure(now, now - lastNow);
  if (params.get('debugcam') === '1' && Math.floor(now / 1000) !== Math.floor(lastNow / 1000)) {
    console.log(`[cam] z ${map.getZoom().toFixed(2)} p ${map.getPitch().toFixed(0)} camZ ${camZoom.toFixed(2)} fly ${flying} view ${view} studio ${car.studioMode} stopped ${stopped}`);
  }
  lastNow = now;
  car.step(now);
  updateGuidance(now);
  // in a scene the scene drives the map's camera (carLayer.stepMapScene)
  if (car.pos && view === 'follow' && !flying && !car.studioMode) followCamera(dt);
  if (destPlate) car.faceCamera(destPlate);
  if (emergency) updateEmergencyGuide(emergency, now, emergencySide);
  pulseDestination(now);
  pulseNeon(now, dt);
  updateAmbient(now);
  updateBlur();
  updateFog();
  checkRoadside(now);
  fadeTurnArrow(dt);
  stepGlance(now, dt);
  updateSpace(now, dt);
  scene.car = car.pos; scene.heading = car.heading; scene.speed = car.speed;
  stepParticles(now);
  stepDrop(now, dt);
  updateXray(now, dt);
  stepBuildingIcons(now, dt, prefs.poiOnBuildings && view === 'follow' && !car.studioMode && frameKind === 'full', car.pos);
  map.triggerRepaint();
  requestAnimationFrame(frame);
}

/** Chase camera: behind the car, lagging a little in rotation, zooming out with speed. */
/** Where the map is shown: 'full' (the tile, the media stage) or 'minimap' (the GTA circle). */
let frameKind: 'full' | 'minimap' = 'full';
/** The car's place on screen: 0.5 = in the lower third (full), 0 = in the middle (the circle). */
let padFrac = 0.4;
/**
 * How far down the screen the camera's point sits (top padding, a share of the height): the car is
 * below it. Lower than it was (0.5): the car stood near the screen's bottom edge, the more so in
 * Astra's small home tile, where a little padding is many of its few pixels.
 */
function padTarget(mini: boolean, glancing: boolean): number {
  const h = map.getContainer().clientHeight;
  if (mini) return 0.2;
  if (glancing) return 0.22;
  return h < 520 ? 0.26 : 0.38;
}

/** The driver's own zoom on top of the speed zoom (pinch, wheel, + and -), kept between drives. */
let zoomBias = Number(localStorage.getItem('astra.zoomBias') ?? 0) || 0;
/** Two fingers (or the wheel) are zooming: the follow camera leaves the zoom to them meanwhile. */
let pinching = false;
const ZOOM_BIAS_MIN = -8, ZOOM_BIAS_MAX = 1.2;

function setZoomBias(b: number): void {
  zoomBias = Math.max(ZOOM_BIAS_MIN, Math.min(ZOOM_BIAS_MAX, b));
  try { localStorage.setItem('astra.zoomBias', zoomBias.toFixed(2)); } catch { /* private mode */ }
}

/** The zoom the speed asks for, before the driver's own: a little further out the faster, not much. */
function baseZoomTarget(): number {
  const v = car.speed;
  return stopped ? prefs.zoomSlow + 0.3 : prefs.zoomSlow + 0.3 - 0.3 * Math.min(1, v / 8) - Math.min(1, v / 30) * (prefs.zoomSlow - prefs.zoomFast) * 0.55;
}

/**
 * The camera's lean with the car's acceleration, in zoom levels: speeding up it falls back,
 * braking it closes in. A damped spring on an acceleration smoothed over half a second (the GPS
 * speed comes in steps, its rate jumps): never a jolt, never a bounce.
 */
let accelZoom = 0, accelZoomV = 0, accelSeen = 0;
/** The camera's lag behind the car when it pulls away (m): the car moves up the screen, away from it. */
let lagM = 0, lagV = 0;
/** Ad Astra: on a drop in the music a small zoom in, let go very slowly; now and then on a kick. */
let dropZoom = 0, dropEnv = 0, dropAt = 0, levelSlow = 0, lastKick = 0;

function stepDrop(now: number, dt: number): void {
  levelSlow += (space.level - levelSlow) * (1 - Math.exp(-dt / 6));
  const kick = space.beat > 0.8 && lastKick <= 0.8;
  lastKick = space.beat;
  if (kick && space.active > 0.6 && view === 'follow' && now - dropAt > 9000) {
    // a drop: loud and a lot louder than the last seconds; otherwise rarely, just a kick
    const drop = space.level > 0.5 && space.level - levelSlow > 0.12;
    if (drop || (now - dropAt > 20000 && Math.random() < 0.03)) { dropAt = now; dropEnv = drop ? 1 : 0.55; }
  }
  dropEnv *= Math.exp(-dt / 2.8);
  const target = dropEnv * 0.2 * space.active;
  dropZoom += (target - dropZoom) * (1 - Math.exp(-dt / (target > dropZoom ? 0.25 : 1.1)));
}

/**
 * The tilt for the speed's zoom [z] (without the driver's own): at rest the lowest; further out it
 * tilts further instead of climbing, so the camera stays at about the same height behind the car.
 */
function tiltFor(z: number): number {
  const restPitch = prefs.pitch - 4;
  const dz = prefs.zoomSlow + 0.3 - z;
  const level = (Math.acos(Math.max(0.05, Math.min(1, Math.cos((restPitch * Math.PI) / 180) * 2 ** -dz))) * 180) / Math.PI;
  return Math.max(restPitch, Math.min(restPitch + 6 + 4 * space.active, level));
}

function followCamera(dt: number): void {
  if (!car.pos || pinching) return;
  const v = car.speed;
  const mini = frameKind === 'minimap';
  accelSeen += (Math.max(-4, Math.min(4, car.accel)) - accelSeen) * (1 - Math.exp(-dt / 0.5));
  const acc = Math.abs(accelSeen) < 0.25 ? 0 : accelSeen - Math.sign(accelSeen) * 0.25;
  // only ever back: speeding up it falls back, braking lets it come back in, never past the rest view
  const lurch = mini ? 0 : Math.max(-0.28, Math.min(0, -acc * 0.08));
  const w = 2.6;
  accelZoomV += (w * w * (lurch - accelZoom) - 2 * w * accelZoomV) * dt;
  accelZoom += accelZoomV * dt;
  // pulling away, the camera follows a few metres late (a soft spring): the car gets away from it,
  // never closer; braking it catches up again
  const lagTarget = mini ? 0 : Math.max(0, Math.min(7, acc * 2.4));
  const wl = 1.7;
  lagV += (wl * wl * (lagTarget - lagM) - 2 * wl * lagV) * dt;
  lagM = Math.max(0, lagM + lagV * dt);
  // the circle looks down from higher up, like a game's minimap: the car in the middle, the
  // streets around it; same smoothing, so going from one to the other is a camera move
  const zoomTarget = mini ? 18.3 - Math.min(1, v / 30) * 0.6 : baseZoomTarget() + zoomBias;
  camZoom += (zoomTarget - camZoom) * (1 - Math.exp(-dt / 1.1));
  // further out by hand, the camera looks more straight down (like any map): over the town
  const outK = mini ? 0 : Math.min(1, Math.max(0, -zoomBias / 6));
  // The tilt: standing still the camera is at its lowest tilt. Further out for speed or leaning
  // back as the car pulls away, it tilts further instead of climbing: it goes back behind the
  // car at about the same height, never up over the town. Ad Astra lets it look up a little more.
  const pitchTarget = mini ? prefs.pitch - 4 : tiltFor(camZoom - zoomBias + accelZoom) * (1 - outK) + 30 * outK;
  // during a glance the car comes up towards the middle, so its side is in full view
  const glancing = glanceTarget !== 0 || Math.abs(glanceYaw) > 2;
  padFrac += (padTarget(mini, glancing) - padFrac) * (1 - Math.exp(-dt / 0.8));
  camPitch += (pitchTarget - camPitch) * (1 - Math.exp(-dt / 0.45));
  // a glance (an open door or belt while driving) turns the camera a little towards that side
  glanceYaw += (glanceTarget - glanceYaw) * (1 - Math.exp(-dt / 0.9));
  camBearing = (camBearing + angleDiff(camBearing, car.heading + glanceYaw) * (1 - Math.exp(-dt / 0.55)) + 360) % 360;
  // the car sits low on the screen (the map's focal point is pushed down with padding), and the
  // camera looks a little further ahead the faster it goes
  const ahead = mini ? 0 : Math.min(1, v / 30) * 18;
  camOffsetM += (ahead - camOffsetM) * (1 - Math.exp(-dt / 0.8));
  const center = offset(car.pos, camBearing, camOffsetM - lagM);
  const h = map.getContainer().clientHeight;
  // the car in the lower third, the road ahead filling the screen
  // the closest the camera comes is where it stands with the car at rest (and the driver's own zoom)
  const driveZoom = mini ? camZoom : Math.min(prefs.zoomSlow + 0.3 + zoomBias, camZoom + accelZoom);
  map.jumpTo({ center, zoom: driveZoom + (mini ? 0 : dropZoom), bearing: camBearing, pitch: camPitch, padding: { top: Math.round(h * padFrac), bottom: 0, left: 0, right: 0 } });
}

function setView(next: View): void {
  if (view === next) return;
  view = next;
  document.body.dataset.view = next;
  try { host.view?.(next); } catch { /* older Astra */ }
  document.getElementById('overview')!.textContent = next === 'overview' ? 'Focus' : 'Overzicht';
  setExplore(next === 'explore');
  if (next === 'follow' && car.pos) {
    // glide back behind the car, then the follow loop takes over from exactly where it ends
    flying = true;
    void backToCar().then(() => { flying = false; });
  }
}

/**
 * Double tap: up and out over the neighbourhood, slowly (an eased move of 1.6 s, never a cut), the
 * places' icons fading in. Swiping then moves over the map; a double tap or "Volg auto" glides
 * back behind the car. The tiles for the wider view are asked for before the camera gets there.
 */
async function explore(): Promise<void> {
  if (!car.pos) return;
  prefetchAround(car.pos, 2);
  setView('explore');
  flying = true;
  try {
    await easeCam({
      center: offset(car.pos, camBearing, 70), zoom: 16.6, pitch: 55, bearing: camBearing,
      padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 1600,
    } as any);
  } finally {
    flying = false;
  }
}

/** Where the follow camera stands now: the pose a move back to the car ends in, so it never jumps after. */
function chasePose(): { center: LngLat; zoom: number; pitch: number; bearing: number; padding: { top: number; bottom: number; left: number; right: number } } | null {
  if (!car.pos) return null;
  const mini = frameKind === 'minimap';
  const outK = mini ? 0 : Math.min(1, Math.max(0, -zoomBias / 6));
  camZoom = mini ? 18.3 - Math.min(1, car.speed / 30) * 0.6 : baseZoomTarget() + zoomBias;
  camPitch = mini ? prefs.pitch - 4 : tiltFor(camZoom - zoomBias) * (1 - outK) + 30 * outK;
  camBearing = car.heading;
  accelZoom = accelZoomV = 0; lagM = lagV = 0;
  padFrac = padTarget(mini, false);
  const h = map.getContainer().clientHeight;
  const zoom = mini ? camZoom : Math.min(prefs.zoomSlow + 0.3 + zoomBias, camZoom);
  return { center: offset(car.pos, camBearing, camOffsetM), zoom, pitch: camPitch, bearing: camBearing, padding: { top: Math.round(h * padFrac), bottom: 0, left: 0, right: 0 } };
}

/**
 * Back behind the car. From far away (a destination's preview, a look around the map) it goes the
 * way it came: up, across at a height where the few coarse tiles are already there, down onto the
 * car once its tiles are in. A straight glide close to the ground crossed kilometres of streets
 * that were never loaded: seconds of black. Close by it simply glides.
 */
async function backToCar(): Promise<void> {
  if (!car.pos) return;
  const from = map.getCenter().toArray() as LngLat;
  const d = distanceM(from, car.pos);
  prefetchAround(car.pos, 1);
  if (d > 350) {
    const fit = map.cameraForBounds([from, car.pos] as any, { padding: 90 })?.zoom ?? 13;
    const high = Math.max(9, Math.min(14.5, fit - 0.2));
    buildingsWant = 0;
    try {
      await flyTo({ center: from, zoom: high, pitch: 0, bearing: map.getBearing(), duration: 520 + Math.min(400, d / 60) });
      await easeCam({ center: car.pos, zoom: high, pitch: 0, bearing: 0, duration: Math.min(1300, 600 + d / 40) });
      // down to where the car's own tiles are drawn (they are the same at any closer zoom)
      await flyTo({ center: car.pos, zoom: Math.max(high, 15.2), pitch: 20, bearing: car.heading, duration: 600 });
      await tilesReady(1500);
    } finally {
      buildingsWant = 1;
    }
  }
  const pose = chasePose();
  if (!pose) return;
  // ends exactly where the follow camera takes over: same centre, zoom, tilt and car height on screen
  await easeCam({ ...pose, duration: d > 350 ? 1200 : Math.max(1300, prefs.transitionMs) } as any);
}

// ---------------------------------------------------------------------------------------------
// Fog: the far streets and buildings fade into the night instead of appearing at the edge of what
// is loaded. A gradient over the map (under the cards), from 150 m ahead (clear) to 330 m (gone),
// moved with the camera every frame; zoomed out it moves off the top of the screen.

/**
 * Fog: far streets fade into the night instead of ending at what is loaded. Drawn by the map as a
 * layer under the car (the car is always on top), a gradient from 260 m ahead (clear) to 750 m,
 * never fully dark (at most 80 %): only the far distance, measured along the view every frame. In a scene it fades away (1/2 s): the
 * scene's camera looks anywhere, the fog would cut its picture in half.
 */
const fog = { k: 1 };
let fogLast = 0;
function updateFog(): void {
  if (!map || !car.pos) return;
  const now = performance.now();
  const dt = fogLast ? Math.min(0.1, (now - fogLast) / 1000) : 1 / 60;
  fogLast = now;
  // in a scene it goes (the scene's camera looks anywhere); zoomed far out too (a view from above
  // has no distance to fade)
  // by the zoom itself, not the view: on the way out to the overview and back the fog thins and
  // thickens with the camera (switched by the view it lay over the zoomed-out map as a dark wall
  // for a moment: the black frame on a double tap and on the way back)
  const z = map.getZoom();
  const want = car.studioMode ? 0 : Math.max(0, Math.min(1, (z - 18.6) / 1.2));
  fog.k += (want - fog.k) * (1 - Math.exp(-dt / 0.12));
  const hex = AMBIENT_LOOK[ambient ?? 'night'].bg;
  scene.fogRgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  scene.fogK = fog.k;
  // lighter with space open: the far streets run on up to the stars
  scene.fogMax = 0.85 - 0.4 * Math.min(1, space.active);
}

// ---------------------------------------------------------------------------------------------
// Ad Astra: the sky over the map opens into space while music plays (see space.ts). It opens when
// the music has been loud enough for a moment (the driver's "music detection" sets how loud) and
// closes a few seconds after it went quiet, so a soft passage or a short pause does not flicker it.

/** Overall loudness of what is playing, 0..1 (smoothed in Astra), and since when it is past or under the bar. */
let musicLevel = 0;
/** The mids and highs, 0..1 against their own recent peak (the visualizer's bands). */
let musicMid = 0, musicHigh = 0;
/** Test pages: ?adastra=1&level=0.95 plays as if the music were that loud. */
const testLevel = params.get('level') != null ? Number(params.get('level')) : null;
let loudSince = 0, quietSince = 0;
let spaceOn = false;
const forceSpace = params.get('adastra') === '1';

function updateSpace(now: number, dt: number): void {
  if (!map) return;
  const bar = 0.6 - Math.max(0, Math.min(1, prefs.adAstraSens)) * 0.5;
  if (!prefs.adAstra && !forceSpace) { spaceOn = false; loudSince = quietSince = 0; }
  else if (forceSpace) spaceOn = true;
  else if (!spaceOn) {
    loudSince = musicLevel >= bar ? loudSince || now : 0;
    if (loudSince && now - loudSince > 1200) { spaceOn = true; quietSince = 0; }
  } else {
    quietSince = musicLevel < bar * 0.7 ? quietSince || now : 0;
    if (quietSince && now - quietSince > 5000) { spaceOn = false; loudSince = 0; }
  }
  // in every view and every scene: wherever the camera looks up, there is space
  const want = spaceOn ? 1 : 0;
  space.active += (want - space.active) * (1 - Math.exp(-dt / (want ? 1.2 : 1.6)));
  if (space.active < 0.002 && !want) space.active = 0;
  pulseRouteGlow(now);
  // where the horizon is on screen: the view's centre (pushed down by the top padding) and the pitch
  const c = map.getContainer();
  const W = c.clientWidth, H = c.clientHeight;
  const tr = (map as any).transform;
  const fov = (map as any).getVerticalFieldOfView?.() ?? (tr?.fov ?? 36.87);
  const focal = H / 2 / Math.tan((fov * Math.PI) / 360);
  const pad = map.getPadding();
  const cy = (pad.top ?? 0) + (H - (pad.top ?? 0) - (pad.bottom ?? 0)) / 2;
  const cx = (pad.left ?? 0) + (W - (pad.left ?? 0) - (pad.right ?? 0)) / 2;
  space.focal = focal;
  space.centerX = cx;
  space.horizonY = cy - focal * Math.tan(((90 - map.getPitch()) * Math.PI) / 180);
  space.bearing = map.getBearing();
  space.speed = car.speed;
  const beatNow = car.inputs.musicBeat ?? 0;
  // the beat: up at once, down softly, so a kick is seen as a flash with a tail
  space.beat += (beatNow - space.beat) * (1 - Math.exp(-dt / (beatNow > space.beat ? 0.03 : 0.25)));
  const lv = testLevel ?? musicLevel;
  space.level += (lv - space.level) * (1 - Math.exp(-dt / 0.3));
  const bands = [beatNow, testLevel != null ? 0.5 + 0.5 * Math.sin(now / 700) : musicMid, testLevel != null ? 0.5 + 0.5 * Math.sin(now / 430) : musicHigh];
  for (let i = 0; i < 3; i++) space.bands[i] += (bands[i] - space.bands[i]) * (1 - Math.exp(-dt / 0.12));
  stepSpace(now, car.speed * dt);
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// ---------------------------------------------------------------------------------------------
// Motion blur: a soft blur at the screen's edges that grows with speed (0 = off)

const blurEl = () => document.getElementById('blur') as HTMLDivElement;
function updateBlur(): void {
  const el = blurEl();
  const amount = view === 'follow' ? prefs.motionBlur * Math.min(1, car.speed / 28) : 0;
  const px = Math.round(amount * 9 * 10) / 10;
  if (el.dataset.px !== String(px)) {
    el.dataset.px = String(px);
    el.style.backdropFilter = px > 0.2 ? `blur(${px}px)` : 'none';
    (el.style as any).webkitBackdropFilter = el.style.backdropFilter;
  }
}

// ---------------------------------------------------------------------------------------------
// Route and guidance

interface Lane { indications: string[]; valid: boolean }
interface Step { at: number; type: string; modifier?: string; name: string; lanes?: Lane[]; instruction?: string }
let route: RouteLine | null = null;
let steps: Step[] = [];
let alongM = 0;
let destination: { p: LngLat; label: string; housenumber?: string } | null = null;
let signals: { p: LngLat; m: number; obj: THREE.Group }[] = [];
let stopped = false;

async function routeTo(to: LngLat, label: string): Promise<void> {
  if (!car.pos) return;
  try {
    const body = {
      locations: [{ lat: car.pos[1], lon: car.pos[0], heading: Math.round(car.heading) }, { lat: to[1], lon: to[0] }],
      costing: 'auto', format: 'osrm', banner_instructions: true,
      directions_options: { language: prefs.language === 'nl' ? 'nl-NL' : 'en-US', units: 'kilometers' },
    };
    const res = await (await fetch(prefs.valhallaUrl, { method: 'POST', body: JSON.stringify(body) })).json();
    const r = res.routes?.[0];
    if (!r) throw new Error(res.error ?? 'no route');
    setRoute(decodePolyline(r.geometry, 6), r.legs[0].steps);
  } catch (e) {
    log('route failed: ' + e);
    toast('Geen route gevonden');
  }
}

/** A route from Astra (or Valhalla here): the line and its OSRM-style steps. */
// ---- tiles ahead of time ----------------------------------------------------------------------
// The map server's tiles stop at zoom 14 (one tile ~1.5 km here); the map draws closer zooms from
// them. Asked once ahead of time they are on the unit's disk (DriveTileCache.kt), so the road is
// there before the car is, and without internet too.
const prefetched = new Set<string>();
const prefetchQueue: string[] = [];
let prefetchRunning = 0;

function tileUrls(): string | undefined {
  const src = Object.entries(map?.getStyle()?.sources ?? {}).find(([, s]) => (s as any).type === 'vector')?.[0];
  return src ? ((map.getSource(src) as any)?.tiles?.[0] as string | undefined) : undefined;
}

function tileOf(p: LngLat, z: number): [number, number] {
  const n = 2 ** z;
  const x = Math.floor(((p[0] + 180) / 360) * n);
  const r = (p[1] * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n);
  return [x, y];
}

function wantTile(z: number, x: number, y: number): void {
  const tpl = tileUrls();
  if (!tpl) return;
  const key = `${z}/${x}/${y}`;
  if (prefetched.has(key)) return;
  prefetched.add(key);
  prefetchQueue.push(tpl.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y)));
  pumpPrefetch();
}

function pumpPrefetch(): void {
  // three at a time, so what the map itself asks for is never stuck behind it
  while (prefetchRunning < 3 && prefetchQueue.length) {
    const url = prefetchQueue.shift()!;
    prefetchRunning++;
    fetch(url).catch(() => undefined).finally(() => { prefetchRunning--; pumpPrefetch(); });
  }
}

/** Around a point: the zoom-14 tiles in a square of (2r+1)², and the coarser ones above it. */
function prefetchAround(p: LngLat, r = 1): void {
  const [x, y] = tileOf(p, 14);
  for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) wantTile(14, x + dx, y + dy);
  for (const z of [10, 12]) { const [tx, ty] = tileOf(p, z); wantTile(z, tx, ty); }
}

/** Along a route: every zoom-14 tile it crosses (and their neighbours for the first 15 km). */
function prefetchRoute(line: LngLat[]): void {
  let walked = 0;
  for (let i = 0; i < line.length; i++) {
    if (i > 0) walked += distanceM(line[i - 1], line[i]);
    prefetchAround(line[i], walked < 15_000 ? 1 : 0);
  }
}

let lastPrefetchTile = '';

/** A file next to the page (file:// has no fetch, XHR reads it). */
function localJson<T>(path: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open('GET', path);
    x.onload = () => { try { resolve(JSON.parse(x.responseText)); } catch (e) { reject(e); } };
    x.onerror = () => reject(new Error('cannot read ' + path));
    x.send();
  });
}

let seenAt = 0;
/** The car's last place and heading, kept every half minute for the next start. */
function rememberSeen(p: LngLat, h: number | null): void {
  const now = Date.now();
  if (now - seenAt < 30_000) return;
  seenAt = now;
  try { localStorage.setItem('astra.lastSeen', JSON.stringify([p[0], p[1], h ?? 0])); } catch { /* private mode */ }
}
function lastSeen(): [number, number, number] | null {
  try {
    const v = JSON.parse(localStorage.getItem('astra.lastSeen') || 'null');
    return Array.isArray(v) && v.length === 3 && v.every((n) => typeof n === 'number') ? v as [number, number, number] : null;
  } catch { return null; }
}

/**
 * Without a route: the car onto the road it is on. The roads drawn around the car (the map's own
 * line layers) are searched for the nearest stretch going the car's way: within 15 m and 40°,
 * nearer and straighter wins. A side street that crosses at an angle never wins, a parallel
 * service road only when it is really closer.
 */
function snapToRoad(p: LngLat, heading: number | null): { p: LngLat; bearing: number } | null {
  if (!map?.isStyleLoaded()) return null;
  const pt = map.project(p as any);
  const box: [[number, number], [number, number]] = [[pt.x - 40, pt.y - 40], [pt.x + 40, pt.y + 40]];
  const roads = map.queryRenderedFeatures(box).filter((f) => (f as any).sourceLayer === 'transportation'
    && f.geometry.type.endsWith('LineString') && !/rail|transit|path|ferry/.test(String(f.properties?.class)));
  let best: { p: LngLat; bearing: number; cost: number } | null = null;
  for (const f of roads) {
    const lines: number[][][] = f.geometry.type === 'LineString' ? [(f.geometry as any).coordinates] : (f.geometry as any).coordinates;
    for (const line of lines) {
      for (let i = 1; i < line.length; i++) {
        const a = line[i - 1] as LngLat, b = line[i] as LngLat;
        const q = closestOnSegment(p, a, b);
        const d = distanceM(p, q);
        if (d > 15) continue;
        let brg = bearingDeg(a, b);
        if (heading != null) {
          // a road goes both ways: the direction closest to the car's
          if (Math.abs(angleDiff(heading, brg)) > 90) brg = (brg + 180) % 360;
          const off = Math.abs(angleDiff(heading, brg));
          if (off > 40) continue;
          const cost = d + off * 0.25;
          if (!best || cost < best.cost) best = { p: q, bearing: brg, cost };
        } else if (!best || d < best.cost) best = { p: q, bearing: brg, cost: d };
      }
    }
  }
  return best ? { p: best.p, bearing: best.bearing } : null;
}

/** The point of segment a–b nearest p (flat, fine over a few metres). */
function closestOnSegment(p: LngLat, a: LngLat, b: LngLat): LngLat {
  const k = Math.cos((p[1] * Math.PI) / 180);
  const ax = a[0] * k, ay = a[1], bx = b[0] * k, by = b[1], px = p[0] * k, py = p[1];
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
  return [(ax + dx * t) / k, ay + dy * t];
}

function setRoute(line: LngLat[], osrmSteps: any[]): void {
  if (line.length > 1) prefetchRoute(line);
  (window as any).__routeLine = line; // DevTools / emulator drive tests
  // the corners rounded as a car drives them (not the routing's straight segments meeting at a
  // point): the line on the map, the car's track and the turn arrow all follow the same curve
  line = smoothRoute(roundCorners(line));
  route = new RouteLine(line);
  alongM = 0;
  car.setTrack(route);
  car.arrows.setRoute(line);
  showTurnArrow(null);
  car.pulse();
  let cum = 0;
  steps = [];
  for (const s of osrmSteps ?? []) {
    const at = route.project(s.maneuver.location as LngLat, cum);
    cum = at;
    const lanes = (s.intersections?.[0]?.lanes ?? []) as Lane[];
    steps.push({ at, type: s.maneuver.type, modifier: s.maneuver.modifier, name: s.name || s.ref || '', lanes: lanes.length ? lanes : undefined, instruction: s.maneuver.instruction });
  }
  (map.getSource('route') as GeoJSONSource).setData({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: line } });
  document.body.dataset.routing = '1';
  setReports(lastReports);
  if (prefs.trafficLights) loadSignals(line);
}

/** OSM traffic lights within 20 m of the route, once per route (one Overpass request). */
async function loadSignals(line: LngLat[]): Promise<void> {
  for (const s of signals) removeRoadside(s.obj);
  signals = [];
  if (!route) return;
  let s = 90, w = 180, n = -90, e = -180;
  for (const [x, y] of line) { s = Math.min(s, y); n = Math.max(n, y); w = Math.min(w, x); e = Math.max(e, x); }
  if ((n - s) * (e - w) > 1.2) return; // long trips: skip, too many nodes for one request
  try {
    const q = `[out:json][timeout:20];node[highway=traffic_signals](${s},${w},${n},${e});out;`;
    const res = await overpass(q, 25000);
    if (!res) throw new Error('no Overpass server answered');
    for (const el of res.elements ?? []) {
      const p: LngLat = [el.lon, el.lat];
      const m = route.project(p);
      if (distanceM(route.at(m).p, p) > 20) continue;
      if (signals.some((x) => Math.abs(x.m - m) < 25)) continue; // one per junction
      const obj = trafficLight();
      obj.scale.setScalar(1.4);
      placeRoadside(obj, route.at(m).p, (route.at(m).bearing + 90) % 360, 6);
      signals.push({ p, m, obj });
    }
    log(`traffic lights on route: ${signals.length}`);
  } catch (err) {
    log('signals failed: ' + err);
  }
}

function updateGuidance(now: number): void {
  if (!route || !car.pos) return;
  alongM = route.project(car.pos, Math.max(0, alongM - 30));
  const next = steps.find((s) => s.at > alongM + 3);
  const leftM = route.length - alongM;
  if (leftM < 25 && destination) arrive();
  // every step the card shows with a bend in it (also "continue right" / "new name left")
  const bends = !!next && (/turn|fork|ramp|end of road|roundabout|rotary|merge/.test(next.type) || /left|right/.test(next.modifier ?? ''));
  const turnAt = next && bends && next.type !== 'arrive' && next.at - alongM < 400 ? next.at : null;
  showTurnArrow(turnAt);
  if (next) {
    const dist = next.at - alongM;
    renderManeuver(next, dist);
    // blinkers: in the last 80 m before a turn
    const turn = /left|right/.exec(next.modifier ?? '')?.[0];
    if (!car.canIndicators) {
      car.inputs.turnLeft = dist < 80 && turn === 'left' && /turn|fork|ramp|off ramp|end of road/.test(next.type);
      car.inputs.turnRight = dist < 80 && turn === 'right' && /turn|fork|ramp|off ramp|end of road/.test(next.type);
    }
  }
  // standing at a traffic light: closer, lower camera; the lights on the head turn red, then green when moving
  const signal = signals.find((s) => s.m - alongM > -5 && s.m - alongM < 45);
  const wasStopped = stopped;
  stopped = !!signal && car.speed < 0.8;
  for (const s of signals) setTrafficLight(s.obj, s === signal ? (stopped ? 'red' : wasStopped ? 'green' : 'unknown') : 'unknown');
  const eta = document.getElementById('eta')!;
  const mins = Math.round(leftM / Math.max(8, car.speed || 12) / 60);
  eta.textContent = `${fmtDist(leftM)} · ${mins} min`;
  void now;
}

/** The route through the turn at [atM] (metres along it) as a white arrow on the road; null hides it. */
let turnArrowAt: number | null = null;
let turnArrowWant = 0;
let turnArrowFade = 0;
let turnArrowShown = -1;
const TURN_ARROW_LAYERS: [string, string, number][] = [
  ['route-turn-casing', 'line-opacity', 1], ['route-turn-head-casing', 'line-opacity', 1],
  ['route-turn', 'line-opacity', 1], ['route-turn-head', 'fill-opacity', 1],
  ['route-ghost', 'line-opacity', 1], ['route-ghost-head', 'fill-opacity', 1],
];
let turnArrowBase: number[] | null = null;
/** Per frame: the turn arrow's opacity towards in or out (0.35 s), the paint set only when it changes. */
function fadeTurnArrow(dt: number): void {
  if (!map.getLayer('route-turn')) return;
  if (!turnArrowBase) turnArrowBase = TURN_ARROW_LAYERS.map(([id, prop]) => {
    const v = map.getPaintProperty(id, prop);
    return typeof v === 'number' ? v : 1;
  });
  turnArrowFade += (turnArrowWant - turnArrowFade) * (1 - Math.exp(-dt / 0.35));
  if (turnArrowWant === 0 && turnArrowFade < 0.01) {
    turnArrowFade = 0;
    if (turnArrowShown !== 0) {
      (map.getSource('route-turn') as GeoJSONSource | undefined)?.setData(emptyFc());
      (map.getSource('route-ghost') as GeoJSONSource | undefined)?.setData(emptyFc());
    }
  }
  const q = Math.round(turnArrowFade * 50) / 50;
  if (q === turnArrowShown) return;
  turnArrowShown = q;
  TURN_ARROW_LAYERS.forEach(([id, prop], i) => map.setPaintProperty(id, prop, turnArrowBase![i] * q));
}
function showTurnArrow(atM: number | null): void {
  if (atM === turnArrowAt) return;
  turnArrowAt = atM;
  const src = map.getSource('route-turn') as GeoJSONSource | undefined;
  if (!src) return;
  // it fades out (and its data goes once it is gone) instead of vanishing
  if (atM == null || !route) { turnArrowWant = 0; return; }
  turnArrowWant = 1;
  turnArrowFade = 0;
  const from = Math.max(0, atM - 32);
  const to = Math.min(route.length, atM + 22);
  const pts: LngLat[] = [];
  for (let m = from; m < to - 5; m += 2) pts.push(route.at(m).p);
  if (pts.length < 2) { src.setData(emptyFc()); return; }
  // the head: a triangle from the shaft's end, 5.5 m long and 6 m across, pointing along the road
  const base = route.at(to - 5).p;
  const b = bearingDeg(route.at(to - 9).p, route.at(to).p);
  pts.push(base);
  const tip = offset(base, b, 5.5);
  const l = offset(base, b - 90, 3);
  const r = offset(base, b + 90, 3);
  src.setData({ type: 'FeatureCollection', features: [
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts } },
    { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[l, tip, r, l]] } },
  ] });
  // straight on, where the route turns off: dark grey, a little shorter and narrower
  const ghost = map.getSource('route-ghost') as GeoJSONSource | undefined;
  const bIn = bearingDeg(route.at(Math.max(0, atM - 20)).p, route.at(Math.max(0, atM - 6)).p);
  const bOut = bearingDeg(route.at(atM + 6).p, route.at(Math.min(route.length, atM + 20)).p);
  if (ghost && GHOST_ARROWS && Math.abs(angleDiff(bIn, bOut)) > 25) {
    const g0 = route.at(Math.max(0, atM - 4)).p;
    const gBase = offset(g0, bIn, 13);
    const gTip = offset(gBase, bIn, 4.5);
    ghost.setData({ type: 'FeatureCollection', features: [
      { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [offset(g0, bIn, 3), gBase] } },
      { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[offset(gBase, bIn - 90, 2.4), gTip, offset(gBase, bIn + 90, 2.4), offset(gBase, bIn - 90, 2.4)]] } },
    ] });
  } else ghost?.setData(emptyFc());
}

function arrive(): void {
  toast('Bestemming bereikt');
  endRoute();
}

/** Ends the route without a word (stopped, or Astra cleared it); the destination goes with it. */
function endRoute(): void {
  route = null;
  car.setTrack(null);
  car.arrows.setRoute(null);
  steps = [];
  (map.getSource('route') as GeoJSONSource)?.setData(emptyFc());
  showTurnArrow(null);
  document.body.dataset.routing = '0';
  if (!car.canIndicators) car.inputs.turnLeft = car.inputs.turnRight = false;
  destination = null;
  (map.getSource('dest-building') as GeoJSONSource)?.setData(emptyFc());
  if (destPlate) { car.remove(destPlate); destPlate = null; }
  setReports(lastReports);
}

const ARROWS: Record<string, string> = {
  straight: 'M12 3l6 6h-4v12h-4V9H6z',
  left: 'M3 12l6-6v4h8a4 4 0 014 4v7h-4v-7h-8v4z',
  right: 'M21 12l-6-6v4H7a4 4 0 00-4 4v7h4v-7h8v4z',
  'slight left': 'M5 4h8l-3 3 7 7v7h-4v-5.3L7 9.9 4 13z',
  'slight right': 'M19 4h-8l3 3-7 7v7h4v-5.3l6.1-5.8 3 2.9z',
  'sharp left': 'M4 15l6 6v-4h6V5h-4v8H10V9z',
  'sharp right': 'M20 15l-6 6v-4H8V5h4v8h2V9z',
  uturn: 'M8 21V9a5 5 0 0110 0v4h3l-5 6-5-6h3V9a1 1 0 00-2 0v12z',
  arrive: 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z',
};
function arrowFor(type: string, modifier?: string): string {
  if (type === 'arrive') return ARROWS.arrive;
  return ARROWS[modifier ?? 'straight'] ?? ARROWS.straight;
}

function renderManeuver(s: Step, dist: number): void {
  const el = document.getElementById('maneuver')!;
  (el.querySelector('path') as SVGPathElement).setAttribute('d', arrowFor(s.type, s.modifier));
  el.querySelector('.dist')!.textContent = fmtDist(dist);
  el.querySelector('.street')!.textContent = s.name || (s.instruction ?? '');
  const lanes = document.getElementById('lanes')!;
  const key = s.lanes ? s.lanes.map((l) => l.indications.join('/') + (l.valid ? '+' : '-')).join(',') : '';
  if (lanes.dataset.key !== key) {
    lanes.dataset.key = key;
    lanes.innerHTML = (s.lanes ?? []).map((l) => {
      const ind = l.indications[0] === 'none' ? 'straight' : l.indications[0];
      return `<div class="lane ${l.valid ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="${ARROWS[ind] ?? ARROWS.straight}"/></svg></div>`;
    }).join('');
  }
  lanes.style.display = s.lanes && dist < 800 ? 'flex' : 'none';
}

function fmtDist(m: number): string {
  if (m >= 1000) return (m / 1000).toFixed(m >= 10000 ? 0 : 1).replace('.', ',') + ' km';
  return (m >= 100 ? Math.round(m / 10) * 10 : Math.max(0, Math.round(m / 5) * 5)) + ' m';
}

// ---------------------------------------------------------------------------------------------
// Destination: the building lifted out in blinking red, its house number standing on it

/** The dark grey "not this way" arrow past a turn: off (read as a wrong arrow on the road). */
const GHOST_ARROWS = false;
let destPlate: THREE.Group | null = null;
let destFound = false;

async function setDestination(p: LngLat, label: string, housenumber?: string): Promise<void> {
  // the same place again (picked here, then echoed back by Astra's route): no second fly-over
  if (destination && distanceM(destination.p, p) < 25) return;
  destination = { p, label, housenumber };
  destFound = false;
  (map.getSource('dest-building') as GeoJSONSource).setData(emptyFc());
  if (destPlate) { car.remove(destPlate); destPlate = null; }
  // the tiles at the destination start coming in now, while the camera is still on its way
  prefetchAround(p, 1);
  // GTA-style switch camera: up above the car, across at a height that shows both ends (few,
  // coarse tiles, whatever the distance), down onto the building, one slow turn around it.
  // Buildings are off while high up: the flight stays at frame rate.
  flying = true;
  setView('destination');
  // the street names are placed again every frame of a flight and jitter: off until it lands
  setRoadNames(false);
  try {
  const startPos = car.pos ?? ([map.getCenter().lng, map.getCenter().lat] as LngLat);
  const hopDistM = distanceM(startPos, p);
  // the preview looks at the place itself: no top padding (the follow view keeps the car low)
  const noPad = { top: 0, bottom: 0, left: 0, right: 0 };
  if (hopDistM > 350) {
    buildingsWant = 0;
    // the height that has both ends on screen, never closer than 14.5 (a short hop) nor
    // further out than 9 (across the country)
    const fit = map.cameraForBounds([startPos, p] as any, { padding: 90 })?.zoom ?? 13;
    const high = Math.max(9, Math.min(14.5, fit - 0.2));
    const up = 520 + Math.min(500, hopDistM / 60);
    await flyTo({ center: startPos, zoom: high, pitch: 0, bearing: 0, padding: noPad, duration: up } as any);
    // across: a straight glide (flyTo would zoom out again mid-way and ask for more tiles)
    await easeCam({ center: p, zoom: high, pitch: 0, bearing: 0, duration: Math.min(1300, 600 + hopDistM / 40) });
    await flyTo({ center: p, zoom: Math.max(high, 15.2), pitch: 20, bearing: bearingDeg(startPos, p), duration: 700 });
    await tilesReady(1200);
    buildingsWant = 1;
  }
  await flyTo({ center: p, zoom: 17.6, pitch: 55, bearing: (map.getBearing() + 20) % 360, padding: noPad, duration: 1000 } as any);
  // the page repaints every frame, so 'idle' can be a long wait: at most a second for the building
  await tilesReady(1000);
  highlightBuilding(p, housenumber);
  // its tiles may still be on their way: look again while the camera turns, until it is there
  for (const wait of [450, 900, 1600]) setTimeout(() => { if (!destFound && destination && distanceM(destination.p, p) < 1) highlightBuilding(p, housenumber, wait === 1600); }, wait);
  // a calm look at it: a slow quarter of a turn, no swoop
  await easeCam({ center: p, zoom: 17.8, pitch: 58, bearing: (map.getBearing() + 28) % 360, duration: 1900 });
  } finally {
    setRoadNames(true);
    buildingsWant = 1;
  }
  flying = false;
  setView('follow');
}

function setRoadNames(on: boolean): void {
  // a fade (their placement stays): switched off and on they were placed afresh and popped in
  for (const l of map.getStyle().layers) {
    if ((l as any)['source-layer'] !== 'transportation_name') continue;
    map.setPaintProperty(l.id, 'text-opacity-transition' as any, { duration: 300, delay: 0 });
    map.setPaintProperty(l.id, 'text-opacity', on ? 1 : 0);
  }
}

function easeCam(opts: maplibregl.EaseToOptions & { duration: number }): Promise<void> {
  return cameraMove(opts.duration, () => map.easeTo({ ...opts, essential: true, easing: easeInOutCubic }));
}

function flyTo(opts: maplibregl.FlyToOptions & { duration: number }): Promise<void> {
  return cameraMove(opts.duration, () => map.flyTo({ ...opts, essential: true, curve: 1.3, easing: easeInOutCubic }));
}

/**
 * One camera move that always ends: on its 'moveend', or a little after its length when MapLibre
 * sends none (a move to where the camera already is, or one cut short by another). Without the
 * second, a missed 'moveend' left the follow camera off for the rest of the drive.
 */
function cameraMove(duration: number, start: () => void): Promise<void> {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => { if (!done) { done = true; map.off('moveend', finish); clearTimeout(timer); resolve(); } };
    const timer = setTimeout(finish, duration + 400);
    map.on('moveend', finish);
    start();
  });
}

function highlightBuilding(p: LngLat, housenumber?: string, last = false): void {
  if (destPlate) { car.remove(destPlate); destPlate = null; }
  // The tiles merge whole blocks into one MultiPolygon at low zoom: take, of every polygon that
  // holds the address (or lies within 25 m of it), the smallest single one.
  const src = Object.entries(map.getStyle().sources).find(([, s]) => (s as any).type === 'vector')?.[0] ?? 'openmaptiles';
  const feats = map.querySourceFeatures(src, { sourceLayer: 'building' });
  let best: { poly: GeoJSON.Polygon; h: number; b: number; area: number; inside: boolean } | null = null;
  for (const f of feats) {
    const polys: number[][][][] = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [];
    for (const coords of polys) {
      const poly: GeoJSON.Polygon = { type: 'Polygon', coordinates: coords };
      const inside = insidePolygon(p, poly);
      if (!inside && distanceM(centroid(poly), p) > 25) continue;
      const area = ringAreaM2(coords[0]);
      if (area < 12 || area > 20000) continue;
      const better = !best || (inside && !best.inside) || (inside === best.inside && (inside ? area < best.area : distanceM(centroid(poly), p) < distanceM(centroid(best.poly), p)));
      if (better) best = { poly, area, inside, h: Number(f.properties?.render_height ?? 9), b: Number(f.properties?.render_min_height ?? 0) };
    }
  }
  const h = best?.h ?? 9;
  if (best) {
    // a little larger and taller than the building itself: drawn over the same walls at the same
    // depth the two flickered through each other (the "flashing" building)
    (map.getSource('dest-building') as GeoJSONSource).setData({ type: 'Feature', properties: { h: best.h + 0.5, b: best.b }, geometry: grown(best.poly, 0.6) });
    destFound = true;
  } else if (last) {
    // no building in the map there (a new house, a field): a red block of a house's size, so the
    // place still shows; and the same breath as a found one
    const r = 5.5, ring = [0, 90, 180, 270, 0].map((b) => offset(p, b + 45, r));
    (map.getSource('dest-building') as GeoJSONSource).setData({ type: 'Feature', properties: { h: 7, b: 0 }, geometry: { type: 'Polygon', coordinates: [ring] } });
    destFound = true;
  }
  const at = best ? centroid(best.poly) : p;
  destPlate = houseNumberPlate(housenumber || '★');
  car.placeAt(destPlate, at, h + 6, true);
}

/** [poly] with every corner moved [m] metres out from its middle. */
function grown(poly: GeoJSON.Polygon, m: number): GeoJSON.Polygon {
  const c = centroid(poly);
  return {
    type: 'Polygon',
    coordinates: poly.coordinates.map((ring) => ring.map((pt) => {
      const d = distanceM(c, pt as LngLat);
      return d > 0.01 ? offset(pt as LngLat, bearingDeg(c, pt as LngLat), m) : pt;
    })) as any,
  };
}

function ringAreaM2(ring: number[][]): number {
  const k = Math.cos((ring[0][1] * Math.PI) / 180) * 111320;
  let a = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) a += (ring[j][0] * k) * (ring[i][1] * 110540) - (ring[i][0] * k) * (ring[j][1] * 110540);
  return Math.abs(a / 2);
}

/**
 * Ad Astra: the route's own glow breathes with the music (brighter and wider on each beat), as the
 * streets do; outside it, its quiet light as always. A few steps a second at most (each one is a
 * repaint of the layer), and only a change worth seeing is sent.
 */
let routeGlowAt = 0, routeGlowShown = -1;
function pulseRouteGlow(now: number): void {
  if (now - routeGlowAt < 60 || !map.getLayer('route-glow')) return;
  routeGlowAt = now;
  const k = space.active * (0.35 + 0.65 * Math.min(1, car.inputs.musicBeat * 1.3));
  const q = Math.round(k * 12) / 12;
  if (q === routeGlowShown) return;
  routeGlowShown = q;
  map.setPaintProperty('route-glow', 'line-opacity', 0.14 + 0.32 * q);
}

let destPulseAt = 0;
function pulseDestination(now: number): void {
  if (!destFound || now - destPulseAt < 50) return;
  destPulseAt = now;
  // a slow soft breath, not a flashing beacon
  const on = 0.5 + 0.5 * Math.sin(now / 1000 * Math.PI * 2 * 0.45);
  const c = Math.round(0x8c + on * (0xd8 - 0x8c));
  map.setPaintProperty('dest-building', 'fill-extrusion-color', `rgb(${c},${Math.round(c * 0.1)},${Math.round(c * 0.07)})`);
}

// ---------------------------------------------------------------------------------------------
// Search bar: Photon (OpenStreetMap) addresses near the car; a tap flies to it and starts the route

let searchTimer = 0;
function setupSearch(): void {
  const input = document.getElementById('q') as HTMLInputElement;
  const list = document.getElementById('results')!;
  const close = () => { endSetting(); document.body.classList.remove('searching'); input.blur(); host.keyboard?.(false); };
  document.getElementById('searchBtn')!.addEventListener('click', () => {
    if (document.body.classList.toggle('searching')) {
      log('search opened');
      refreshQuickPlaces();
      input.value = '';
      list.innerHTML = '';
      input.focus();
      host.keyboard?.(true);
    } else close();
  });
  input.addEventListener('focus', () => host.keyboard?.(true));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); firstResult?.(); }
    if (e.key === 'Escape') close();
  });
  input.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = window.setTimeout(async () => {
      const q = input.value.trim();
      firstResult = null;
      if (q.length < 3) { list.innerHTML = ''; return; }
      const near = car.pos ?? (map.getCenter().toArray() as LngLat);
      const id = ++searchId;
      list.innerHTML = '<li><span>Zoeken…</span></li>';
      if (host.search) { host.search(id, q, near[1], near[0]); return; } // Astra fetches it (see searchResults)
      try {
        const url = `${prefs.photonUrl}?q=${encodeURIComponent(q)}&lat=${near[1]}&lon=${near[0]}&limit=10&lang=default`;
        const r = await fetch(url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        showResults(id, await r.json());
      } catch (e) {
        log('search failed: ' + e);
        showResults(id, null);
      }
    }, 280);
  });
}

let searchId = 0;
let firstResult: (() => void) | null = null;

/** Puts the places found in the list; null = the search itself failed. Stale answers are dropped. */
function showResults(id: number, res: any): void {
  if (id !== searchId) return;
  const list = document.getElementById('results')!;
  firstResult = null;
  if (!res) {
    list.innerHTML = '<li><b>Zoeken lukt niet</b><span>Geen internet of de zoekdienst antwoordt niet</span></li>';
    return;
  }
  log(`search: ${res.features?.length ?? 0} results`);
  list.innerHTML = '';
  if (!res.features?.length) list.innerHTML = '<li><b>Niets gevonden</b><span>Probeer straat + huisnummer + plaats</span></li>';
  const feats: any[] = res.features ?? [];
  // the hours the search brought along (Nominatim near the car) are kept; the rest asked below
  for (const f of feats) { const k = osmKeyOfProps(f.properties); if (k && f.properties.opening_hours) hoursGiven(k, String(f.properties.opening_hours)); }
  const here = car.pos ?? (map.getCenter().toArray() as LngLat);
  const draw = () => {
    if (id !== searchId) return;
    const now = new Date();
    // nearest first, and of the shops and restaurants the open ones before the closed ones
    const rows = feats.map((f) => {
      const key = osmKeyOfProps(f.properties);
      const st = key ? shortStatus(hoursKnown(key), now) : null;
      const d = distanceM(here, f.geometry.coordinates as LngLat);
      return { f, st, d };
    }).sort((a, b) => (a.st?.cls === 'closed' ? 1 : 0) - (b.st?.cls === 'closed' ? 1 : 0) || a.d - b.d);
    list.innerHTML = '';
    firstResult = null;
    for (const { f, st } of rows) {
      const pr = f.properties;
      const line1 = [pr.street && !pr.name ? pr.street : pr.name || pr.street, pr.name ? '' : pr.housenumber].filter(Boolean).join(' ');
      const where = [pr.name && pr.street ? [pr.street, pr.housenumber].filter(Boolean).join(' ') : '', pr.city || pr.town || pr.village].filter(Boolean).join(', ');
      const p = f.geometry.coordinates as LngLat;
      const li = document.createElement('li');
      const status = st ? `<em style="color:${STATUS_COLOR[st.cls]}">${esc(st.text)}</em>` : '';
      li.innerHTML = `<div class="r"><b>${esc(line1 || pr.name || '')}</b><span>${esc([distText(p), where].filter(Boolean).join(' · '))}</span>${status}</div>`;
      const go = () => {
        log(`search pick ${line1}`);
        host.keyboard?.(false);
        if (takePick(p, line1 || pr.name)) { document.body.classList.remove('searching'); refreshQuickPlaces(); return; }
        void pick(p, line1 || pr.name, pr.housenumber || undefined, st?.text);
      };
      firstResult ??= go;
      li.addEventListener('click', go);
      list.appendChild(li);
    }
  };
  draw();
  // the places' opening hours not known yet: asked, the list drawn again with them
  const missing = feats.map((f) => osmKeyOfProps(f.properties)).filter((k): k is string => !!k && hoursKnown(k) === undefined);
  if (missing.length) void lookupHours(missing).then(draw);
}

function esc(s: string): string { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!)); }

async function pick(p: LngLat, label: string, housenumber?: string, status?: string): Promise<void> {
  document.body.classList.remove('searching');
  // the preview says how far, and whether it is open (as the search list did)
  const info = [label, distText(p), status].filter(Boolean).join(' · ');
  if (info) toast(info);
  (document.getElementById('q') as HTMLInputElement).blur();
  const handled = host.navigate?.(p[1], p[0], label) ?? false;
  const routing = handled ? Promise.resolve() : routeTo(p, label);
  await setDestination(p, label, housenumber);
  await routing;
}

// ---------------------------------------------------------------------------------------------
// Reports and emergency vehicles

const REPORT_COLORS: Record<string, string> = {
  police: '#3d7bff', mobile_camera: '#ff1a12', fixed_camera: '#ff1a12', section: '#ff1a12', red_light: '#ff1a12',
  accident: '#ffaa00', hazard: '#ffaa00', roadworks: '#ff8a00', jam: '#ff4d2e', closure: '#ff1a12', emergency: '#ff1a12', wrong_way: '#ff1a12',
};
let reportObjs: THREE.Group[] = [];

/** What each report shows: the same as the announcement says. */
const REPORT_GLYPHS: Record<string, string> = {
  police: '\u{1F46E}', mobile_camera: '\u{1F4F8}', fixed_camera: '\u{1F4F7}', section: '\u{23F1}\u{FE0F}', red_light: '\u{1F6A6}',
  accident: '\u{1F4A5}', hazard: '\u{26A0}\u{FE0F}', roadworks: '\u{1F6A7}', jam: '\u{1F697}', closure: '\u{26D4}',
  emergency: '\u{1F691}', wrong_way: '\u{1F6AB}',
};

/** One badge per kind, drawn once: a pin in the report's colour with its sign in it. */
function addReportIcons(): void {
  const px = 2;
  for (const [kind, glyph] of Object.entries(REPORT_GLYPHS)) {
    const id = 'rep-' + kind;
    if (map.hasImage(id)) continue;
    const w = 64 * px, h = 80 * px;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    const color = REPORT_COLORS[kind] ?? '#ff4d2e';
    const r = 28 * px, cx = w / 2, cy = 32 * px;
    // pin: round head with a point to the road
    g.shadowColor = color; g.shadowBlur = 14 * px;
    g.beginPath();
    g.moveTo(cx - 10 * px, cy + r - 6 * px); g.lineTo(cx, h - 2 * px); g.lineTo(cx + 10 * px, cy + r - 6 * px);
    g.arc(cx, cy, r, Math.PI * 0.62, Math.PI * 2.38, false);
    g.closePath();
    g.fillStyle = '#0a0606'; g.fill();
    g.shadowBlur = 0;
    g.lineWidth = 4 * px; g.strokeStyle = color; g.stroke();
    g.beginPath(); g.arc(cx, cy, r - 7 * px, 0, Math.PI * 2); g.fillStyle = color; g.globalAlpha = 0.22; g.fill(); g.globalAlpha = 1;
    g.font = `${30 * px}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(glyph, cx, cy + 2 * px);
    map.addImage(id, g.getImageData(0, 0, w, h), { pixelRatio: px });
  }
}

type Report = { lat: number; lon: number; kind: string; label?: string };
let lastReports: Report[] = [];

/** On the road the car is going to drive: within 35 m of the rest of the route (all of them without one). */
function onRoute(r: Report): boolean {
  if (!route) return true;
  const p: LngLat = [r.lon, r.lat];
  const m = route.project(p, Math.max(0, alongM - 40));
  return m > alongM - 30 && distanceM(route.at(m).p, p) < 35;
}

function setReports(list: Report[]): void {
  lastReports = list;
  for (const o of reportObjs) car.remove(o);
  reportObjs = [];
  const features: GeoJSON.Feature[] = [];
  if (prefs.showReports) {
    for (const r of list) {
      if (!onRoute(r)) continue;
      const color = REPORT_COLORS[r.kind] ?? '#ff4d2e';
      const kind = REPORT_GLYPHS[r.kind] ? r.kind : 'hazard';
      features.push({ type: 'Feature', properties: { color, kind, label: r.label ?? '' }, geometry: { type: 'Point', coordinates: [r.lon, r.lat] } });
      const m = reportMarker(color);
      car.placeAt(m, [r.lon, r.lat], 0);
      reportObjs.push(m);
    }
  }
  (map.getSource('reports') as GeoJSONSource)?.setData({ type: 'FeatureCollection', features });
}

let emergency: THREE.Group | null = null;
let emergencyScene = false;
let emergencySide: 'left' | 'right' = 'right';
function setEmergency(active: boolean, side: 'left' | 'right' = 'right', text = ''): void {
  if (!prefs.emergencyGuide) active = false;
  if (!emergency) { emergency = emergencyGuide(); car.attachToCar(emergency); }
  emergency.visible = active;
  emergencySide = side;
  // its scene: the red and blue light sweeping past on the road, the lane to keep free
  // on the map while driving: the arrows on the road beside the car, the camera stays on the
  // road (a scene would take the driver's eyes off where to go). A scene left over goes.
  if (!active && emergencyScene) { emergencyScene = false; if (sceneWanted.mode === 'emergency') setScene('nav_drive'); }
  const banner = document.getElementById('emergency')!;
  banner.style.display = active ? 'flex' : 'none';
  banner.querySelector('span')!.textContent = text || (side === 'right' ? 'Hulpdienst nadert: ga naar rechts' : 'Hulpdienst nadert: ga naar links');
}

// ---------------------------------------------------------------------------------------------
// Scenes: the engine's full-screen modes (deuren, gordels, shutdown, ...) and back to the map

let sceneWanted: { mode: string; args?: Record<string, unknown> } = { mode: 'nav_drive' };

/**
 * While driving an open door or belt is not a scene (the camera would leave the road): the follow
 * camera turns a little towards that side for a few seconds, a line says what is open, and it
 * turns back. Standing (or below walking pace) the full scene plays as before.
 */
const GLANCE_MODES = new Set(['deuren', 'gordels']);
let glanceYaw = 0;
let glanceTarget = 0;
let glanceUntil = 0;
let glanceKey = '';
let sceneCheckAt = 0;
/** Driving, with a margin: it flips at 2.5 m/s going up and 0.8 m/s coming down (no back and forth). */
let drivingNow = false;
function driving(): boolean {
  drivingNow = drivingNow ? car.speed > 0.8 : car.speed > 2.5;
  return drivingNow;
}
function glanceAt(mode: string, args: Record<string, unknown> | undefined): void {
  const key = mode + JSON.stringify(args ?? {});
  if (key === glanceKey) return;
  glanceKey = key;
  const doors = (Array.isArray(args?.doors) ? args!.doors : []) as number[];
  const seats = (Array.isArray(args?.seats) ? args!.seats : []) as number[];
  const left = !!(doors[0] || doors[2] || seats[0] || seats[2]);
  const right = !!(doors[1] || doors[3] || seats[1] || seats[3]);
  // the camera goes round to the side that is open (to its left: the bearing turns right)
  glanceTarget = left && !right ? 34 : right && !left ? -34 : 0;
  glanceUntil = performance.now() + 3200;
  // the door itself opens on the car (its glow with it); a belt shows as the turn alone
  car.glanceDoors = mode === 'deuren' && doors.some((d) => d) ? doors.map((d) => (d ? 1 : 0)) : null;
}
function stepGlance(now: number, _dt: number): void {
  if (glanceTarget !== 0 && now > glanceUntil) glanceTarget = 0;
  // the door shuts on the car once nothing asks for it any more
  if (car.glanceDoors && (sceneWanted.mode !== 'deuren' || car.studioMode)) car.glanceDoors = null;
  // a scene that waited for the car to stop, or a scene to leave because the car drives off
  if (now - sceneCheckAt < 400 || sceneBusy) return;
  sceneCheckAt = now;
  const shown = car.studioMode ?? 'nav_drive';
  if (GLANCE_MODES.has(sceneWanted.mode) ? (driving() ? shown !== 'nav_drive' : shown !== sceneWanted.mode) : false) void runScenes();
  if (!GLANCE_MODES.has(sceneWanted.mode)) glanceKey = '';
  else if (sceneWanted.mode === 'deuren' && !car.studioMode && driving()) {
    const d = sceneWanted.args?.doors;
    if (Array.isArray(d)) car.glanceDoors = d.map((x) => (Number(x) ? 1 : 0));
  }
}
let sceneBusy = false;

/** Asks for a scene; only the newest request counts, each move finishes before the next starts. */
function setScene(mode: string, args?: Record<string, unknown>): void {
  // the blinker scene is gone (the blinkers show on the car while driving)
  if (mode === 'signaal') mode = 'nav_drive';
  sceneWanted = { mode: mode || 'nav_drive', args };
  if (!sceneBusy) void runScenes();
}

/** Fades the map (not the car) to [to] black over [ms], on the GPU; resolves when there. */
/** Resolves once the map has every visible tile (or after [maxMs]). */
function tilesReady(maxMs: number): Promise<void> {
  return new Promise((resolve) => {
    const t0 = performance.now();
    const check = () => (map.areTilesLoaded() || performance.now() - t0 > maxMs ? resolve() : setTimeout(check, 80));
    check();
  });
}

/** The map's camera back behind the car, where followCamera takes it on from. */
async function flyToChase(ms: number): Promise<void> {
  // where followCamera would be now (not where it was before the scene): the follow loop takes
  // over from exactly the pose the flight ends in, so there is no second move after it
  const pose = chasePose();
  if (!pose) return;
  flying = true;
  try {
    await easeCam({ ...pose, duration: ms } as any);
  } finally {
    flying = false;
  }
}

function veil(to: number, ms: number): Promise<void> {
  map.setPaintProperty('veil', 'background-opacity-transition' as any, { duration: Math.max(0, ms), delay: 0 });
  map.setPaintProperty('veil', 'background-opacity', to);
  return new Promise((r) => setTimeout(r, ms + 30));
}

/**
 * One camera move, no cut. Into a scene: the map fades to black around the car while the chase
 * camera keeps following; then the engine's camera starts from exactly that pose and flies to the
 * scene's shot. Out: the engine's camera flies back to the chase pose, and only on arrival the
 * map fades back in around the car.
 */
async function runScenes(): Promise<void> {
  sceneBusy = true;
  try {
    for (;;) {
      let want = sceneWanted;
      if (GLANCE_MODES.has(want.mode) && driving() && view === 'follow') {
        glanceAt(want.mode, want.args);
        want = { mode: 'nav_drive' };
      }
      const current = car.studioMode ?? 'nav_drive';
      if (want.mode === current) {
        if (car.studioMode) car.updateStudio(want.args); // same scene, new data: the camera keeps moving
        break;
      }
      // engine off: a slow glide round to the front while the lights go out
      const d = want.mode === 'shutdown' ? Math.max(prefs.transitionMs, 3000) : prefs.transitionMs;
      if (want.mode === 'nav_drive') {
        // the scene camera flies back to the chase camera, the map's camera with it
        setView('follow');
        await car.leaveStudio(d, () => flyToChase(d));
        document.body.dataset.studio = '0';
      } else if (car.studioMode) {
        // scene -> scene: the engine's own camera move
        car.enterStudio(want.mode, want.args, d);
        await new Promise((r) => setTimeout(r, d * 0.5));
      } else {
        // the scene plays on the map: the streets and buildings stay around the car
        document.body.dataset.studio = '1';
        car.enterStudio(want.mode, want.args, d, car.cameraPose());
        await new Promise((r) => setTimeout(r, d * 0.5));
      }
    }
  } catch (e) {
    log(`scene failed: ${(e as Error).message}`);
    void veil(0, 200);
    car.hideWorld = false;
  } finally {
    sceneBusy = false;
  }
}

// ---------------------------------------------------------------------------------------------
// Small UI bits

let toastTimer = 0;
function toast(text: string): void {
  const el = document.getElementById('toast')!;
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('on'), 2600);
}

function setupButtons(): void {
  document.getElementById('recenter')!.addEventListener('click', () => setView('follow'));
  // one button: the whole route, and tapped again back behind the car
  document.getElementById('overview')!.addEventListener('click', () => {
    if (view === 'overview') { setView('follow'); return; }
    if (!route) return;
    setView('overview');
    const b = new maplibregl.LngLatBounds();
    route.pts.forEach((p) => b.extend(p));
    map.fitBounds(b, { padding: 80, pitch: 30, bearing: 0, duration: prefs.transitionMs });
  });
  document.getElementById('stop')!.addEventListener('click', () => { host.stop?.(); endRoute(); });
}

// ---------------------------------------------------------------------------------------------
// Simulator (?sim=1): a car driving a real route at believable speeds, 1 fix a second like a GPS

async function startSim(): Promise<void> {
  const from: LngLat = (params.get('from') ?? '4.8897,52.3731').split(',').map(Number) as LngLat;
  // a real address, geocoded like the search bar does, so its building is found
  let to: LngLat = (params.get('to') ?? '4.8840,52.3752').split(',').map(Number) as LngLat;
  let nr = params.get('nr') ?? '263';
  try {
    const res = await (await fetch(`${prefs.photonUrl}?q=${encodeURIComponent(params.get('addr') ?? 'Prinsengracht 263 Amsterdam')}&limit=1`)).json();
    const f = res.features?.[0];
    if (f) { to = f.geometry.coordinates; nr = f.properties.housenumber ?? nr; }
  } catch { /* keep the fallback */ }
  car.pushFix(from, bearingDeg(from, to), 0);
  map.jumpTo({ center: from, zoom: prefs.zoomSlow });
  await routeTo(to, 'Sim');
  await setDestination(to, 'Sim', nr);
  if (!route) return;
  let m = 0, v = 0, hold = 0;
  const simStart = performance.now();
  setInterval(() => {
    if (!route) return;
    const next = steps.find((s) => s.at > m + 3);
    const toTurn = next ? next.at - m : Infinity;
    const signal = signals.find((s) => s.m - m > 0 && s.m - m < 25);
    let target = 13;
    if (toTurn < 60) target = 6;
    if (signal && hold < 6) { target = 0; if (v < 0.5) hold++; }
    if (!signal) hold = 0;
    v += Math.max(-3, Math.min(1.6, target - v));
    m = Math.min(route.length, m + v);
    const a = route.at(m);
    car.pushFix(a.p, a.bearing, v);
    if (params.get('emergency') === '1') setEmergency(m > 150 && m < 400, 'right');
    // ?scene=deuren&at=12 : that scene from second [at] for 8 s, then back to the map
    const sc = params.get('scene');
    if (sc) {
      const at = Number(params.get('at') ?? 12), t = (performance.now() - simStart) / 1000;
      if (t > at && t < at + 8) setScene(sc, sc === 'deuren' ? { doors: [1, 0, 0, 0, 0, 1] } : sc === 'gordels' ? { seats: [1, 0, 0, 0, 0] } : undefined);
      else if (t >= at + 8) setScene('nav_drive');
    }
  }, 1000);
}

// ---------------------------------------------------------------------------------------------
// Bridge: what Astra (Kotlin) calls through evaluateJavascript

const AstraDrive = {
  setPrefs(p: Partial<DrivePrefs>) {
    Object.assign(prefs, p);
    car.setPrefs({ plate: prefs.plate, paint: prefs.paint, scale: prefs.carScale, musicLights: prefs.musicLights });
    car.arrows.setTint(prefs.routeColor);
    if (map?.isStyleLoaded()) {
      map.setPaintProperty('astra-buildings', 'fill-extrusion-color', buildingPaint());
      map.setPaintProperty('route-core', 'line-color', prefs.routeColor);
      map.setPaintProperty('route-glow', 'line-color', prefs.routeColor);
      if (map.getLayer('astra-neon')) {
        map.setLayoutProperty('astra-neon', 'visibility', neonVisible() ? 'visible' : 'none');
        neonShown = -1;
      }
      qualityNow = prefs.quality;
      map.setPixelRatio(pixelRatio());
      updateAmbient(performance.now(), true);
    }
  },
  /** A GPS fix: degrees, degrees clockwise from north (or null), m/s. */
  location(lat: number, lon: number, heading: number | null, speed: number) {
    let p: LngLat = [lon, lat];
    // a new tile under the car: the ones around it, before the camera turns there
    const t = tileOf(p, 14).join('/');
    // two tiles round the car (some 7 km square): a double tap's overview finds its streets ready
    if (t !== lastPrefetchTile && map?.isStyleLoaded()) { lastPrefetchTile = t; prefetchAround(p, 2); }
    let h = heading;
    // Waze/Maps route map-matching: snap gently onto active route when within 18m
    if (route && (speed > 1.2 || !car.pos)) {
      const m = route.project(p, Math.max(0, alongM - 30));
      const snap = route.at(m);
      if (distanceM(p, snap.p) <= 18) {
        // on the route and going its way: on it, not next to it (close in, 5 m off is the next street)
        const along = h == null || Math.abs(angleDiff(h, snap.bearing)) < 45;
        const k = along ? 1 : 0.65;
        p = [p[0] + (snap.p[0] - p[0]) * k, p[1] + (snap.p[1] - p[1]) * k];
        if (speed > 2.0) h = snap.bearing;
      }
    } else if (speed > 1.2) {
      const r = snapToRoad(p, h);
      if (r) { p = r.p; if (speed > 2.0) h = r.bearing; }
    }
    car.pushFix(p, h, speed);
    rememberSeen(p, h);
  },
  /** Astra's route: a polyline (precision 6) and OSRM-style steps (lanes in intersections). */
  route(polyline6: string, stepsJson: string) { setRoute(decodePolyline(polyline6, 6), JSON.parse(stepsJson || '[]')); },
  destination(lat: number, lon: number, label: string, housenumber?: string) { setDestination([lon, lat], label, housenumber); },
  clearRoute() { endRoute(); },
  arrived() { arrive(); },
  reports(json: string) { setReports(JSON.parse(json || '[]')); },
  emergency(active: boolean, side: 'left' | 'right', text?: string) { setEmergency(active, side, text); },
  /** The car's own signals from the CAN bus. */
  car(json: string) {
    const c = JSON.parse(json || '{}');
    const canActive = Boolean(c.turnLeft || c.turnRight || c.hazard);
    const prevWasActive = car.canIndicators;
    // Allow route-guidance blinkers whenever CAN/Sim isn't actively signaling a turn or hazard
    car.canIndicators = canActive || (Boolean(c.sim) && Boolean(c.turnExplicit));
    Object.assign(car.inputs, c);
    if (prevWasActive && !canActive && !car.canIndicators) {
      car.inputs.turnLeft = false;
      car.inputs.turnRight = false;
      car.inputs.hazard = false;
    }
    if ('sim' in c) document.body.dataset.sim = c.sim ? '1' : '0';
  },
  /** As if the driver picked this place in the search bar (tests, and Astra's own "drive here"). */
  pickPlace(lat: number, lon: number, label: string, housenumber?: string) { void pick([lon, lat], label, housenumber); },
  /** 'full' or 'minimap': the same map, shown in the GTA circle without its buttons and cards. */
  frame(kind: string) {
    const next = kind === 'minimap' ? 'minimap' : 'full';
    if (next === frameKind) return;
    frameKind = next;
    document.body.dataset.frame = next;
    if (next === 'minimap') setView('follow');
  },
  /** The bass (0..1, per beat) and, from newer Astra, the overall loudness (0..1, smoothed). */
  music(beat: number, level?: number, mid?: number, high?: number) {
    const c = (v: number) => Math.max(0, Math.min(1, v));
    car.inputs.musicBeat = c(beat);
    if (level != null && Number.isFinite(level)) musicLevel = c(level);
    if (mid != null && Number.isFinite(mid)) musicMid = c(mid);
    if (high != null && Number.isFinite(high)) musicHigh = c(high);
  },
  view(v: View) { setView(v); },
  searchResults(id: number, json: string) { showResults(id, json ? JSON.parse(json) : null); },
  /** Astra's answer to an Overpass request (see overpass.ts). */
  overpassResult,
  osmResult,
  /** A full-screen scene of the engine (deuren, gordels, shutdown, interieur, idle, stoplight, emergency, signaal) or 'nav_drive' for the map. */
  scene(mode: string, argsJson?: string) { setScene(mode, argsJson ? JSON.parse(argsJson) : undefined); },
  toast,
  /** A climate change ({left, right|null, fan 0..7+, ac, auto, recirc, defrost, on}), or null: the card goes. */
  climate(json: string | null) { showClimate(json ? JSON.parse(json) : null); },
};
(window as any).AstraDrive = AstraDrive;

function showClimate(c: { left: string; right: string | null; fan: number; ac: boolean; auto: boolean; recirc: boolean; defrost: boolean; on: boolean } | null): void {
  const el = document.getElementById('climate')!;
  if (!c) { el.classList.remove('on'); return; }
  document.getElementById('climL')!.textContent = c.on ? c.left : 'OFF';
  document.getElementById('climR')!.textContent = c.on ? (c.right ?? c.left) : '';
  const fan = document.getElementById('climFan')!;
  const steps = 7, level = Math.max(0, Math.min(steps, c.fan));
  fan.innerHTML = Array.from({ length: steps }, (_, i) => `<i class="${i < level ? 'on' : ''}" style="height:${6 + i * 2}px"></i>`).join('');
  const tag = (name: string, on: boolean) => `<b class="${on ? 'on' : ''}">${name}</b>`;
  document.getElementById('climTags')!.innerHTML = tag('A/C', c.ac) + tag('AUTO', c.auto) + tag('RECIRC', c.recirc) + (c.defrost ? tag('DEFROST', true) : '');
  el.classList.add('on');
}

setupSearch();
setupButtons();
setupQuickPlaces((p, label) => { host.keyboard?.(false); void pick(p, label); }, toast, (slot) => {
  // a Thuis/Werk button held: the field asks for that address
  const input = document.getElementById('q') as HTMLInputElement;
  input.placeholder = slot ? `Adres voor ${slot === 'home' ? 'Thuis' : 'Werk'}…` : 'Waarheen?';
  if (slot) { input.value = ''; document.getElementById('results')!.innerHTML = ''; input.focus(); host.keyboard?.(true); }
});
startMap();
