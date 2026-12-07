// A place's OpenStreetMap tags (its opening hours), by its OSM id: Nominatim's lookup, up to 50 at a
// time. In Astra the unit asks (AstraDriveHost.osmLookup, answered through AstraDrive.osmResult); in
// a desktop browser the page asks itself. Overpass was the source before: its public servers were
// down or minutes slow, and every card said "not known".
//
// Kept on the device for days (opening hours seldom change): a place seen before has its status at once.

interface OsmHost { osmLookup?(id: number, keys: string): void }
const host = (): OsmHost => (window as any).AstraDriveHost ?? {};

/** "N123", "W456", "R789" from a vector tile feature's id (OpenMapTiles: osm id * 10 + 1/2/3). */
export function osmKeyOfFeature(id: unknown): string | null {
  const n = typeof id === 'number' ? id : Number(id);
  if (!Number.isFinite(n) || n <= 0) return null;
  const t = ['', 'N', 'W', 'R'][n % 10];
  return t ? t + Math.floor(n / 10) : null;
}

/** From a search result's properties (Photon / Nominatim: osm_type N/W/R and osm_id). */
export function osmKeyOfProps(p: any): string | null {
  const t = String(p?.osm_type ?? '').toUpperCase().charAt(0);
  const id = Number(p?.osm_id);
  return 'NWR'.includes(t) && t && id > 0 ? t + id : null;
}

const KEEP_MS = 3 * 24 * 3600_000;
const STORE = 'astra.osmhours';
/** key -> opening_hours ('' = the place has none), and when it was asked. */
let known: Record<string, { h: string; t: number }> = {};
try { known = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { known = {}; }
let saveTimer = 0;
function remember(key: string, h: string): void {
  known[key] = { h, t: Date.now() };
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    // the oldest go when it grows past a few thousand
    const keys = Object.keys(known);
    if (keys.length > 4000) keys.sort((a, b) => known[a].t - known[b].t).slice(0, keys.length - 3000).forEach((k) => delete known[k]);
    try { localStorage.setItem(STORE, JSON.stringify(known)); } catch { /* full */ }
  }, 800);
}

/** What is known now (undefined: not asked yet; '' : the place has no hours in the map). */
export function hoursKnown(key: string): string | undefined {
  const k = known[key];
  return k && Date.now() - k.t < KEEP_MS ? k.h : undefined;
}

/** Hours given by a search's own answer (Nominatim near the car brings them along). */
export function hoursGiven(key: string, h: string): void { remember(key, h); }

let nextId = 1;
const waiting = new Map<number, (json: string) => void>();
const asking = new Set<string>();

/** From Astra: the answer to request [id] ("" when none came). */
export function osmResult(id: number, json: string): void {
  const done = waiting.get(id);
  if (!done) return;
  waiting.delete(id);
  done(json || '');
}

function ask(keys: string[]): Promise<string> {
  const h = host();
  if (h.osmLookup) {
    const id = nextId++;
    return new Promise((resolve) => {
      const t = setTimeout(() => { waiting.delete(id); resolve(''); }, 15000);
      waiting.set(id, (j) => { clearTimeout(t); resolve(j); });
      h.osmLookup!(id, keys.join(','));
    });
  }
  return fetch(`https://nominatim.openstreetmap.org/lookup?format=json&extratags=1&osm_ids=${keys.join(',')}`)
    .then((r) => (r.ok ? r.text() : '')).catch(() => '');
}

/**
 * The opening hours of [keys] (asked for the ones not known yet, 50 a time). Resolves when they are
 * in; each key then has hoursKnown(key) !== undefined, unless the lookup failed.
 */
export async function lookupHours(keys: string[]): Promise<void> {
  const todo = [...new Set(keys)].filter((k) => hoursKnown(k) === undefined && !asking.has(k));
  for (let i = 0; i < todo.length; i += 50) {
    const batch = todo.slice(i, i + 50);
    batch.forEach((k) => asking.add(k));
    const json = await ask(batch);
    batch.forEach((k) => asking.delete(k));
    if (!json) continue;
    let arr: any[] = [];
    try { arr = JSON.parse(json); } catch { continue; }
    const got = new Set<string>();
    for (const o of arr) {
      const t = ({ node: 'N', way: 'W', relation: 'R' } as Record<string, string>)[o.osm_type];
      if (!t) continue;
      const key = t + o.osm_id;
      got.add(key);
      remember(key, String(o.extratags?.opening_hours ?? ''));
    }
    // asked and not in the answer: nothing to know
    for (const k of batch) if (!got.has(k)) remember(k, '');
  }
}

/** One key's hours: from what is known, or asked now. null: none, or not to be had. */
export async function hoursOf(key: string | null): Promise<string | null> {
  if (!key) return null;
  if (hoursKnown(key) === undefined) await lookupHours([key]);
  return hoursKnown(key) || null;
}
