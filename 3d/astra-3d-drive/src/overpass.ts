// Overpass (OpenStreetMap) queries: traffic lights on the route, a place's opening hours.
//
// In Astra the unit asks (AstraDriveHost.overpass, answered through AstraDrive.overpassResult):
// the WebView's own requests to these servers often got no answer on the unit. In a desktop
// browser the page asks itself. Either way: an answer, or null within [timeoutMs].
const SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];

interface OverpassHost { overpass?(id: number, query: string): void }
const host = (): OverpassHost => (window as any).AstraDriveHost ?? {};

let nextId = 1;
const waiting = new Map<number, (json: any) => void>();

/** From Astra: the answer to request [id] (empty: none came). */
export function overpassResult(id: number, json: string): void {
  const done = waiting.get(id);
  if (!done) return;
  waiting.delete(id);
  try { done(json ? JSON.parse(json) : null); } catch { done(null); }
}

export async function overpass(query: string, timeoutMs = 12000): Promise<any | null> {
  const h = host();
  if (h.overpass) {
    const id = nextId++;
    return new Promise((resolve) => {
      const t = setTimeout(() => { waiting.delete(id); resolve(null); }, timeoutMs);
      waiting.set(id, (j) => { clearTimeout(t); resolve(j); });
      h.overpass!(id, query);
    });
  }
  const until = Date.now() + timeoutMs;
  for (const server of SERVERS) {
    const left = until - Date.now();
    if (left < 500) break;
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), Math.min(left, 8000));
      const r = await fetch(server, { method: 'POST', body: 'data=' + encodeURIComponent(query), signal: ctl.signal });
      clearTimeout(t);
      if (r.ok) return await r.json();
    } catch { /* the next server */ }
  }
  return null;
}
