// Places on the map, like any map app has them: supermarkets, fuel, restaurants, fast food, cafés,
// parking, pharmacies... as icons, shown when the driver looks around (double tap: explore), or,
// when the setting is on, standing on the side of their building that faces the car.
//
// A tap on one opens it: the name, what it is, and whether it is open now (its OSM opening hours,
// asked of Overpass once per place), with a button to drive there.
//
// Home and work: two quick buttons in the search, saved on the unit.
import maplibregl, { Map as MlMap } from 'maplibre-gl';
import * as THREE from 'three';
import type { AstraCarLayer } from './carLayer';
import { LngLat, distanceM, offset, bearingDeg } from './geo';

interface Cat { id: string; glyph: string; color: string; label: string; classes?: string[]; subclasses?: string[] }

/** What is shown, and how. The OpenMapTiles 'poi' layer: class (and subclass, the OSM tag). */
const CATS: Cat[] = [
  { id: 'charging', glyph: '⚡', color: '#18a058', label: 'Laadpaal', subclasses: ['charging_station'] },
  { id: 'grocery', glyph: '🛒', color: '#2f80ed', label: 'Supermarkt', classes: ['grocery'], subclasses: ['supermarket', 'convenience'] },
  { id: 'fuel', glyph: '⛽', color: '#1a73e8', label: 'Tankstation', classes: ['fuel'] },
  { id: 'fast_food', glyph: '🍔', color: '#f2994a', label: 'Fastfood', classes: ['fast_food'] },
  { id: 'restaurant', glyph: '🍴', color: '#f2994a', label: 'Restaurant', classes: ['restaurant'] },
  { id: 'cafe', glyph: '☕', color: '#c77d3a', label: 'Café', classes: ['cafe'] },
  { id: 'bar', glyph: '🍺', color: '#c77d3a', label: 'Bar', classes: ['bar', 'beer'] },
  { id: 'bakery', glyph: '🥐', color: '#d9a441', label: 'Bakker', classes: ['bakery'] },
  { id: 'pharmacy', glyph: '💊', color: '#e53935', label: 'Apotheek', classes: ['pharmacy'] },
  { id: 'hospital', glyph: '🏥', color: '#e53935', label: 'Ziekenhuis / dokter', classes: ['hospital', 'doctors'] },
  { id: 'parking', glyph: '🅿️', color: '#3d7bfd', label: 'Parkeren', classes: ['parking'] },
  { id: 'lodging', glyph: '🛏️', color: '#d81b60', label: 'Hotel', classes: ['lodging'] },
  { id: 'bank', glyph: '🏦', color: '#5f6b7a', label: 'Bank', classes: ['bank'] },
  { id: 'car', glyph: '🔧', color: '#5f6b7a', label: 'Garage', classes: ['car'] },
];
const ICON_PX = 64;

let map: MlMap;
let car: AstraCarLayer;
let log: (m: string) => void = () => undefined;
let goTo: (p: LngLat, label: string) => void = () => undefined;
let vector = 'openmaptiles';

function catOf(cls?: string, sub?: string): Cat | undefined {
  return CATS.find((c) => (sub && c.subclasses?.includes(sub)) || (cls && c.classes?.includes(cls)));
}

/** A round badge in the category's colour with its glyph, drawn once per category. */
function badge(c: Cat, px = ICON_PX): HTMLCanvasElement {
  const cv = document.createElement('canvas');
  cv.width = cv.height = px;
  const g = cv.getContext('2d')!;
  const r = px / 2;
  g.beginPath(); g.arc(r, r, r - 3, 0, Math.PI * 2);
  g.fillStyle = '#0b0b0e'; g.fill();
  g.lineWidth = px * 0.07; g.strokeStyle = c.color; g.stroke();
  g.font = `${Math.round(px * 0.46)}px "Noto Color Emoji","Segoe UI Emoji","Apple Color Emoji",sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(c.glyph, r, r + px * 0.03);
  return cv;
}

/** The POI layer (hidden until the driver looks around) and its icons. */
export function initPlaces(opts: { map: MlMap; car: AstraCarLayer; log: (m: string) => void; goTo: (p: LngLat, label: string) => void; before?: string }): void {
  map = opts.map; car = opts.car; log = opts.log; goTo = opts.goTo;
  vector = Object.entries(map.getStyle().sources).find(([, s]) => (s as any).type === 'vector')?.[0] ?? 'openmaptiles';
  for (const c of CATS) {
    const cv = badge(c);
    const img = cv.getContext('2d')!.getImageData(0, 0, ICON_PX, ICON_PX);
    if (!map.hasImage('poi-' + c.id)) map.addImage('poi-' + c.id, img, { pixelRatio: 2 });
  }
  const subs: any[] = [], classes: any[] = [];
  for (const c of CATS) {
    for (const s of c.subclasses ?? []) subs.push(s, 'poi-' + c.id);
    for (const k of c.classes ?? []) classes.push(k, 'poi-' + c.id);
  }
  const allSubs = CATS.flatMap((c) => c.subclasses ?? []);
  const allClasses = CATS.flatMap((c) => c.classes ?? []);
  map.addLayer({
    id: 'astra-poi', type: 'symbol', source: vector, 'source-layer': 'poi', minzoom: 14,
    filter: ['any', ['in', ['get', 'subclass'], ['literal', allSubs]], ['in', ['get', 'class'], ['literal', allClasses]]],
    layout: {
      visibility: 'none',
      'icon-image': ['match', ['get', 'subclass'], ...subs, ['match', ['get', 'class'], ...classes, 'poi-fuel']],
      'icon-size': ['interpolate', ['linear'], ['zoom'], 14, 0.75, 18, 1.05],
      'icon-anchor': 'center',
      'icon-pitch-alignment': 'viewport', 'icon-rotation-alignment': 'viewport',
      'symbol-sort-key': ['coalesce', ['get', 'rank'], 99],
      'icon-padding': 6,
      'text-field': ['step', ['zoom'], '', 16, ['coalesce', ['get', 'name:nl'], ['get', 'name'], '']],
      'text-font': ['Noto Sans Regular'],
      'text-size': 12,
      'text-offset': [0, 1.5],
      'text-anchor': 'top',
      'text-optional': true,
      'text-max-width': 8,
    },
    paint: {
      'icon-opacity': 0, 'icon-opacity-transition': { duration: 450, delay: 0 },
      'text-opacity': 0, 'text-opacity-transition': { duration: 450, delay: 0 },
      'text-color': '#e8e8ec', 'text-halo-color': '#000000', 'text-halo-width': 1.4,
    },
  } as any, opts.before);
  map.on('click', 'astra-poi', (e: any) => {
    const f = e.features?.[0];
    if (!f) return;
    const p = (f.geometry?.coordinates ?? [e.lngLat.lng, e.lngLat.lat]) as LngLat;
    open(p, f.properties ?? {});
  });
  // a tap next to any icon closes what is open
  map.on('click', (e: any) => {
    if (!popup) return;
    const hit = map.getLayer('astra-poi') && map.queryRenderedFeatures(e.point, { layers: ['astra-poi'] }).length;
    if (!hit) closePopup();
  });
}

let exploring = false;
let hideTimer = 0;
/** Looking around (double tap): the icons fade in; back behind the car they fade out again. */
export function setExplore(on: boolean): void {
  if (!map?.getLayer('astra-poi') || exploring === on) return;
  exploring = on;
  clearTimeout(hideTimer);
  if (on) map.setLayoutProperty('astra-poi', 'visibility', 'visible');
  map.setPaintProperty('astra-poi', 'icon-opacity', on ? 1 : 0);
  map.setPaintProperty('astra-poi', 'text-opacity', on ? 1 : 0);
  if (!on) {
    closePopup();
    // hidden once faded: the symbols are placed again every frame of a pitched view (costly)
    hideTimer = window.setTimeout(() => { if (!exploring) map.setLayoutProperty('astra-poi', 'visibility', 'none'); }, 500);
  }
}

// ---- the card of one place ------------------------------------------------------------------

let popup: maplibregl.Marker | null = null;

function closePopup(): void {
  const el = popup?.getElement();
  if (!el) { popup = null; return; }
  const old = popup;
  popup = null;
  el.classList.remove('open');
  setTimeout(() => old?.remove(), 260);
}

function escHtml(s: string): string { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!)); }

function open(p: LngLat, props: Record<string, any>): void {
  closePopup();
  const c = catOf(props.class, props.subclass) ?? CATS[0];
  const name = String(props['name:nl'] || props.name || c.label);
  const el = document.createElement('div');
  el.className = 'poi-card';
  el.innerHTML = `<div class="poi-head"><canvas width="64" height="64"></canvas><div class="poi-txt"><b>${escHtml(name)}</b><span class="poi-kind">${escHtml(c.label)}</span></div></div>
    <div class="poi-hours"><span class="poi-now">Openingstijden laden…</span><div class="poi-week"></div></div>
    <div class="poi-go">Route</div>`;
  el.querySelector('canvas')!.getContext('2d')!.drawImage(badge(c), 0, 0);
  el.querySelector('.poi-go')!.addEventListener('click', (ev) => { ev.stopPropagation(); closePopup(); goTo(p, name); });
  el.addEventListener('click', (ev) => { ev.stopPropagation(); el.classList.toggle('week'); });
  popup = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, -18] }).setLngLat(p).addTo(map);
  requestAnimationFrame(() => el.classList.add('open'));
  void hoursFor(p, name).then((h) => {
    if (!el.isConnected) return;
    const now = el.querySelector('.poi-now') as HTMLElement;
    if (!h) { now.textContent = 'Geen openingstijden bekend'; now.className = 'poi-now'; return; }
    const st = statusOf(h, new Date());
    now.textContent = st.text;
    now.className = 'poi-now ' + (st.open === true ? 'is-open' : st.open === false ? 'is-closed' : '');
    (el.querySelector('.poi-week') as HTMLElement).innerHTML = weekLines(h).map((l) => `<div>${escHtml(l)}</div>`).join('');
  });
}

// ---- opening hours -----------------------------------------------------------------------------

const hoursCache = new Map<string, Promise<string | null>>();
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];

/** The OSM opening_hours of the place called [name] at [p], or null. Asked once per place. */
function hoursFor(p: LngLat, name: string): Promise<string | null> {
  const key = `${name}|${p[0].toFixed(4)},${p[1].toFixed(4)}`;
  let got = hoursCache.get(key);
  if (!got) {
    got = (async () => {
      const q = `[out:json][timeout:8];nwr(around:70,${p[1]},${p[0]})["name"=${JSON.stringify(name)}];out tags center 4;`;
      for (const server of OVERPASS) {
        try {
          const ctl = new AbortController();
          const t = setTimeout(() => ctl.abort(), 9000);
          const r = await fetch(server, { method: 'POST', body: 'data=' + encodeURIComponent(q), signal: ctl.signal });
          clearTimeout(t);
          if (!r.ok) continue;
          const j = await r.json();
          const withHours = (j.elements ?? []).find((e: any) => e.tags?.opening_hours);
          return withHours?.tags?.opening_hours ?? null;
        } catch { /* the next server */ }
      }
      log('places: no Overpass server answered');
      hoursCache.delete(key);
      return null;
    })();
    hoursCache.set(key, got);
  }
  return got;
}

const OSM_DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const NL_DAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
/** Per day (0 = Monday), the open spans in minutes from that day's midnight (the end may pass 24:00). */
export type Week = [number, number][][];

/**
 * The common forms of OSM opening_hours: "Mo-Fr 08:00-20:00; Sa 09:00-17:00; Su off", "24/7",
 * "08:00-22:00", day lists, several spans a day, spans past midnight. A later rule replaces the
 * days it names. Holidays, months and weeks are left out (null when nothing usable is left).
 */
export function parseHours(s: string): Week | null {
  const week: Week = Array.from({ length: 7 }, () => []);
  let any = false;
  for (let rule of s.split(/;|\|\|/)) {
    rule = rule.trim();
    if (!rule) continue;
    if (/^(PH|SH)\b/.test(rule) || /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|week)\b/.test(rule)) continue;
    if (rule === '24/7') { for (let d = 0; d < 7; d++) week[d] = [[0, 1440]]; any = true; continue; }
    const m = /^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:\s*-\s*(?:Mo|Tu|We|Th|Fr|Sa|Su))?\s*,?\s*)+)(.*)$/.exec(rule);
    let days: number[];
    let times: string;
    if (m) {
      days = [];
      for (const part of m[1].split(',').map((x) => x.trim()).filter(Boolean)) {
        const [a, b] = part.split('-').map((x) => OSM_DAYS.indexOf(x.trim()));
        if (a < 0) continue;
        if (b == null || b < 0) days.push(a);
        else for (let d = a; ; d = (d + 1) % 7) { days.push(d); if (d === b) break; }
      }
      times = m[2].replace(/,?\s*PH\b.*$/, '').trim();
    } else {
      days = [0, 1, 2, 3, 4, 5, 6];
      times = rule;
    }
    if (!days.length) continue;
    if (/^(off|closed)$/i.test(times)) { for (const d of days) week[d] = []; any = true; continue; }
    const spans: [number, number][] = [];
    for (const t of times.split(',')) {
      const r = /^\s*(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})\+?\s*$/.exec(t);
      if (!r) continue;
      const a = Number(r[1]) * 60 + Number(r[2]);
      let b = Number(r[3]) * 60 + Number(r[4]);
      if (b <= a) b += 1440;
      spans.push([a, b]);
    }
    if (!spans.length) continue;
    for (const d of days) week[d] = spans.slice();
    any = true;
  }
  return any ? week : null;
}

const hhmm = (m: number) => `${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** Open now, and until when; or when it opens next. [raw]: the OSM value. */
export function statusOf(raw: string, now: Date): { open: boolean | null; text: string } {
  const w = parseHours(raw);
  if (!w) return { open: null, text: raw };
  const d = (now.getDay() + 6) % 7;
  const m = now.getHours() * 60 + now.getMinutes();
  const yesterday = w[(d + 6) % 7];
  for (const [a, b] of w[d]) if (m >= a && m < b) return { open: true, text: b - a >= 1440 ? 'Nu open · 24 uur' : `Nu open · sluit om ${hhmm(b)}` };
  for (const [, b] of yesterday) if (b > 1440 && m < b - 1440) return { open: true, text: `Nu open · sluit om ${hhmm(b)}` };
  for (let k = 0; k < 7; k++) {
    const day = (d + k) % 7;
    const next = w[day].filter(([a]) => k > 0 || a > m).sort((x, y) => x[0] - y[0])[0];
    if (next) return { open: false, text: `Gesloten · opent ${k === 0 ? '' : k === 1 ? 'morgen ' : NL_DAYS[day] + ' '}om ${hhmm(next[0])}` };
  }
  return { open: false, text: 'Gesloten' };
}

function weekLines(raw: string): string[] {
  const w = parseHours(raw);
  if (!w) return [raw];
  return w.map((spans, d) => `${NL_DAYS[d]}  ${spans.length ? spans.map(([a, b]) => (b - a >= 1440 ? '24 uur' : `${hhmm(a)}–${hhmm(b)}`)).join(', ') : 'gesloten'}`);
}

// ---- on the buildings (setting) ----------------------------------------------------------------

interface Standing { key: string; sprite: THREE.Sprite; at: LngLat; fade: number; want: number }
const standing = new Map<string, Standing>();
const textures = new Map<string, THREE.Texture>();
let scanAt = 0;

function textureFor(c: Cat): THREE.Texture {
  let t = textures.get(c.id);
  if (!t) {
    t = new THREE.CanvasTexture(badge(c, 128));
    t.colorSpace = THREE.SRGBColorSpace;
    textures.set(c.id, t);
  }
  return t;
}

/**
 * Per frame: with [on], the places near the car stand as icons on the side of their building that
 * faces it (a few metres towards the car, a storey up), fading in and out; off, they fade away.
 */
(window as any).__standing = standing;
export function stepBuildingIcons(now: number, dt: number, on: boolean, carPos: LngLat | null): void {
  if (!map || !car) return;
  if (on && carPos && now - scanAt > 1500) {
    scanAt = now;
    const want = new Set<string>();
    let feats: any[] = [];
    try { feats = map.querySourceFeatures(vector, { sourceLayer: 'poi' }); } catch { feats = []; }
    const near: { key: string; p: LngLat; c: Cat; d: number }[] = [];
    for (const f of feats) {
      const c = catOf(f.properties?.class, f.properties?.subclass);
      if (!c || f.geometry?.type !== 'Point') continue;
      const p = f.geometry.coordinates as LngLat;
      const d = distanceM(carPos, p);
      if (d > 260 || d < 35) continue;
      near.push({ key: `${c.id}|${p[0].toFixed(5)},${p[1].toFixed(5)}`, p, c, d });
    }
    near.sort((a, b) => a.d - b.d);
    const taken: LngLat[] = [];
    for (const n of near) {
      if (taken.length >= 12) break;
      // never two on top of each other: the nearest of a cluster stands for it
      if (taken.some((t) => distanceM(t, n.p) < 22)) continue;
      taken.push(n.p);
      want.add(n.key);
      if (standing.has(n.key)) continue;
      // drawn over the wall it stands on (its point is often inside the building: the wall would hide it)
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: textureFor(n.c), transparent: true, opacity: 0, depthWrite: false, depthTest: false }));
      sprite.renderOrder = 5;
      // about the same size on screen near and far: a little bigger with distance
      const size = 3 + n.d * 0.022;
      sprite.scale.set(size, size, 1);
      // on the side facing the car: a few metres from the point towards it, a storey up
      const at = offset(n.p, bearingDeg(n.p, carPos), 6);
      car.placeAt(sprite, at, 9);
      standing.set(n.key, { key: n.key, sprite, at, fade: 0, want: 1 });
    }
    for (const s of standing.values()) s.want = want.has(s.key) ? 1 : 0;
  }
  if (!on) for (const s of standing.values()) s.want = 0;
  for (const s of [...standing.values()]) {
    s.fade += (s.want - s.fade) * (1 - Math.exp(-dt / 0.4));
    (s.sprite.material as THREE.SpriteMaterial).opacity = s.fade;
    if (s.want === 0 && s.fade < 0.02) { car.remove(s.sprite); (s.sprite.material as THREE.Material).dispose(); standing.delete(s.key); }
  }
}

// ---- home and work -----------------------------------------------------------------------------

interface Saved { p: LngLat; label: string }
type Slot = 'home' | 'work';
const SLOT_NAME: Record<Slot, string> = { home: 'Thuis', work: 'Werk' };

function savedPlaces(): Partial<Record<Slot, Saved>> {
  try { return JSON.parse(localStorage.getItem('astra.places') || '{}') ?? {}; } catch { return {}; }
}

function savePlace(slot: Slot, v: Saved | null): void {
  const all = savedPlaces();
  if (v) all[slot] = v; else delete all[slot];
  try { localStorage.setItem('astra.places', JSON.stringify(all)); } catch { /* private mode */ }
  renderQuick();
}

let toastFn: (t: string) => void = () => undefined;

function renderQuick(): void {
  const box = document.getElementById('quick');
  if (!box) return;
  const all = savedPlaces();
  for (const slot of ['home', 'work'] as Slot[]) {
    const b = box.querySelector(`[data-slot="${slot}"]`) as HTMLElement | null;
    if (!b) continue;
    const s = all[slot];
    (b.querySelector('small') as HTMLElement).textContent = s ? s.label : 'Nog niet ingesteld';
    b.classList.toggle('unset', !s);
  }
}

/** The two quick buttons in the search; [pick] drives there. */
export function setupQuickPlaces(pick: (p: LngLat, label: string) => void, toast: (t: string) => void): void {
  toastFn = toast;
  const box = document.getElementById('quick');
  if (!box) return;
  for (const slot of ['home', 'work'] as Slot[]) {
    const b = box.querySelector(`[data-slot="${slot}"]`) as HTMLElement;
    let held = 0;
    let longDone = false;
    b.addEventListener('pointerdown', () => {
      longDone = false;
      held = window.setTimeout(() => {
        longDone = true;
        if (savedPlaces()[slot]) { savePlace(slot, null); toastFn(`${SLOT_NAME[slot]} gewist`); }
      }, 700);
    });
    const cancel = () => clearTimeout(held);
    b.addEventListener('pointerup', cancel);
    b.addEventListener('pointerleave', cancel);
    b.addEventListener('click', () => {
      if (longDone) return;
      const s = savedPlaces()[slot];
      if (s) pick(s.p, s.label);
      else toastFn(`Zoek een adres en tik op ${slot === 'home' ? '⌂' : '💼'} om het als ${SLOT_NAME[slot].toLowerCase()} op te slaan`);
    });
  }
  renderQuick();
}

/** The save buttons on a search result. */
export function saveButtons(p: LngLat, label: string): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'save';
  for (const slot of ['home', 'work'] as Slot[]) {
    const b = document.createElement('button');
    b.textContent = slot === 'home' ? '⌂' : '💼';
    b.title = `Opslaan als ${SLOT_NAME[slot].toLowerCase()}`;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      savePlace(slot, { p, label });
      toastFn(`${label} opgeslagen als ${SLOT_NAME[slot].toLowerCase()}`);
    });
    wrap.appendChild(b);
  }
  return wrap;
}

/** The quick buttons drawn again (the search opened: a place saved elsewhere shows). */
export function refreshQuickPlaces(): void { renderQuick(); }

/** For tests: where home/work are (null when not set). */
export function placeOf(slot: Slot): Saved | null { return savedPlaces()[slot] ?? null; }
