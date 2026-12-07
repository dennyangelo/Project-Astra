// Smooth corners for the streets and the route: no hard kinks where two segments meet, whatever
// the segments' lengths (the map data often puts a point a metre before a junction, so cutting a
// fixed piece off each corner left most corners sharp).
//
// A line is resampled every [step], each point is replaced by a Gaussian-weighted average of its
// neighbours along the line (the window shrinks to stay symmetric near the ends, so an end point
// and its direction stay where they are and streets still meet at their junctions), then the
// points a straight line can stand for are dropped again.
//
// The streets come from the map's vector tiles: each tile is read once when it arrives, its
// 'transportation' layer's lines are smoothed in the tile's own units, and the tile is put back
// together with every other layer's bytes untouched (MapLibre custom protocol, see drive.ts).
import Pbf from 'pbf';

export type XY = [number, number];

/** [pts] (any planar units) smoothed with a Gaussian of [sigma] along it, sampled every [step]. */
export function smoothLine(pts: XY[], sigma: number, step: number, tol: number): XY[] {
  if (pts.length < 3 || sigma <= 0 || step <= 0) return pts;
  // resample: every [step], plus the exact ends
  const rs: XY[] = [pts[0]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-9) continue;
    let d = step - carry;
    while (d < len) {
      rs.push([a[0] + (dx * d) / len, a[1] + (dy * d) / len]);
      d += step;
    }
    carry = len - (d - step);
  }
  const last = pts[pts.length - 1];
  const tail = rs[rs.length - 1];
  if (Math.hypot(last[0] - tail[0], last[1] - tail[1]) > step * 0.25) rs.push(last);
  else rs[rs.length - 1] = last;
  const n = rs.length;
  if (n < 3) return pts;
  const half = Math.max(1, Math.ceil((2 * sigma) / step));
  const w: number[] = [];
  for (let k = 0; k <= half; k++) w.push(Math.exp(-((k * step) ** 2) / (2 * sigma * sigma)));
  const out: XY[] = new Array(n);
  out[0] = rs[0];
  out[n - 1] = rs[n - 1];
  for (let i = 1; i < n - 1; i++) {
    const h = Math.min(half, i, n - 1 - i);
    let sx = rs[i][0] * w[0], sy = rs[i][1] * w[0], sw = w[0];
    for (let k = 1; k <= h; k++) {
      sx += (rs[i - k][0] + rs[i + k][0]) * w[k];
      sy += (rs[i - k][1] + rs[i + k][1]) * w[k];
      sw += 2 * w[k];
    }
    out[i] = [sx / sw, sy / sw];
  }
  return simplify(out, tol);
}

/** Douglas-Peucker: the points a straight line within [tol] can stand for are dropped. */
export function simplify(pts: XY[], tol: number): XY[] {
  const n = pts.length;
  if (n < 3) return pts;
  const keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  const stack: number[] = [0, n - 1];
  const t2 = tol * tol;
  while (stack.length) {
    const j = stack.pop()!, i = stack.pop()!;
    const a = pts[i], b = pts[j];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L2 = dx * dx + dy * dy;
    let worst = -1, at = -1;
    for (let k = i + 1; k < j; k++) {
      const p = pts[k];
      let d2: number;
      if (L2 < 1e-12) d2 = (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2;
      else {
        const c = (p[0] - a[0]) * dy - (p[1] - a[1]) * dx;
        d2 = (c * c) / L2;
      }
      if (d2 > worst) { worst = d2; at = k; }
    }
    if (worst > t2) { keep[at] = 1; stack.push(i, at, at, j); }
  }
  const out: XY[] = [];
  for (let k = 0; k < n; k++) if (keep[k]) out.push(pts[k]);
  return out;
}

// ---- vector tiles ----------------------------------------------------------------------------

/** How far each kind of street is smoothed, metres (a motorway bends wide, a side street tight). */
function sigmaFor(cls: string | undefined): number {
  switch (cls) {
    case 'motorway': case 'trunk': return 9;
    case 'primary': case 'secondary': return 5.5;
    case 'tertiary': return 4.5;
    case 'minor': case 'service': return 3.5;
    default: return 0; // paths, rails, ferries: as they are
  }
}

const zz = (n: number) => (n << 1) ^ (n >> 31);
const unzz = (n: number) => (n >>> 1) ^ -(n & 1);

/** A tile's lines from its geometry commands (tile units). */
function decodeLines(cmds: number[]): XY[][] {
  const lines: XY[][] = [];
  let x = 0, y = 0, i = 0;
  let cur: XY[] | null = null;
  while (i < cmds.length) {
    const c = cmds[i++];
    const id = c & 7, count = c >> 3;
    if (id === 1 || id === 2) {
      for (let k = 0; k < count; k++) {
        x += unzz(cmds[i++]); y += unzz(cmds[i++]);
        if (id === 1) { cur = [[x, y]]; lines.push(cur); } else cur?.push([x, y]);
      }
    } else if (id === 7) { /* close: not in lines */ } else return [];
  }
  return lines;
}

function encodeLines(lines: XY[][]): number[] {
  const out: number[] = [];
  let x = 0, y = 0;
  for (const l of lines) {
    const pts: XY[] = [];
    for (const p of l) {
      const q: XY = [Math.round(p[0]), Math.round(p[1])];
      const prev = pts[pts.length - 1];
      if (!prev || prev[0] !== q[0] || prev[1] !== q[1]) pts.push(q);
    }
    if (pts.length < 2) continue;
    out.push((1 << 3) | 1, zz(pts[0][0] - x), zz(pts[0][1] - y));
    x = pts[0][0]; y = pts[0][1];
    out.push(((pts.length - 1) << 3) | 2);
    for (let k = 1; k < pts.length; k++) {
      out.push(zz(pts[k][0] - x), zz(pts[k][1] - y));
      x = pts[k][0]; y = pts[k][1];
    }
  }
  return out;
}

interface Feature { id?: number; tags: number[]; type: number; geom: number[] }

/** The 'transportation' layer with its streets smoothed; [mPerUnit]: metres per tile unit at extent 4096. */
function smoothLayer(bytes: Uint8Array, metresPerTile: number): Uint8Array {
  const pbf = new Pbf(bytes);
  const layer = { version: 2, name: '', keys: [] as string[], values: [] as Uint8Array[], extent: 4096, features: [] as Feature[] };
  pbf.readFields((tag, l, p) => {
    if (tag === 15) l.version = p.readVarint();
    else if (tag === 1) l.name = p.readString();
    else if (tag === 3) l.keys.push(p.readString());
    else if (tag === 4) l.values.push(p.readBytes());
    else if (tag === 5) l.extent = p.readVarint();
    else if (tag === 2) {
      const end = p.readVarint() + p.pos;
      const f: Feature = { tags: [], type: 0, geom: [] };
      while (p.pos < end) {
        const v = p.readVarint();
        const t = v >> 3;
        p.type = v & 7; // what readPackedVarint looks at (packed or not)
        if (t === 1) f.id = p.readVarint();
        else if (t === 2) p.readPackedVarint(f.tags);
        else if (t === 3) f.type = p.readVarint();
        else if (t === 4) p.readPackedVarint(f.geom);
        else p.skip(v);
      }
      l.features.push(f);
    }
  }, layer);
  // the value of 'class' for each feature: the string in its Value message
  const classKey = layer.keys.indexOf('class');
  const valueStr = (i: number): string | undefined => {
    const b = layer.values[i];
    if (!b) return undefined;
    const vp = new Pbf(b);
    let s: string | undefined;
    vp.readFields((tag, _r, q) => { if (tag === 1) s = q.readString(); }, null);
    return s;
  };
  const classCache = new Map<number, string | undefined>();
  const mPerUnit = metresPerTile / layer.extent;
  const step = 1.2 / mPerUnit;
  const tol = 0.12 / mPerUnit;
  for (const f of layer.features) {
    if (f.type !== 2 || classKey < 0) continue;
    let cls: string | undefined;
    for (let k = 0; k + 1 < f.tags.length; k += 2) {
      if (f.tags[k] === classKey) {
        const vi = f.tags[k + 1];
        if (!classCache.has(vi)) classCache.set(vi, valueStr(vi));
        cls = classCache.get(vi);
      }
    }
    const sigma = sigmaFor(cls) / mPerUnit;
    if (sigma <= 0) continue;
    const lines = decodeLines(f.geom);
    if (!lines.length) continue;
    f.geom = encodeLines(lines.map((l) => smoothLine(l, sigma, step, tol)));
  }
  const out = new Pbf();
  out.writeVarintField(15, layer.version);
  out.writeStringField(1, layer.name);
  for (const f of layer.features) {
    out.writeMessage(2, (ff: Feature, o: Pbf) => {
      if (ff.id !== undefined) o.writeVarintField(1, ff.id);
      if (ff.tags.length) o.writePackedVarint(2, ff.tags);
      o.writeVarintField(3, ff.type);
      o.writePackedVarint(4, ff.geom);
    }, f);
  }
  for (const k of layer.keys) out.writeStringField(3, k);
  for (const v of layer.values) out.writeBytesField(4, v);
  out.writeVarintField(5, layer.extent);
  return out.finish();
}

/**
 * A vector tile with its streets smoothed; [z]/[lat]: the tile's zoom and latitude (its scale).
 * Anything unexpected (gzip, a broken tile): the tile as it came.
 */
export function smoothTile(data: ArrayBuffer, z: number, lat: number): ArrayBuffer {
  const bytes = new Uint8Array(data);
  if (bytes.length < 2 || (bytes[0] === 0x1f && bytes[1] === 0x8b)) return data;
  try {
    const metresPerTile = (40075016.686 * Math.cos((lat * Math.PI) / 180)) / 2 ** z;
    const pbf = new Pbf(bytes);
    const layers: Uint8Array[] = [];
    let changed = false;
    pbf.readFields((tag, _r, p) => {
      if (tag !== 3) return;
      const b = p.readBytes();
      const lp = new Pbf(b);
      let name = '';
      lp.readFields((t, _x, q) => { if (t === 1 && !name) name = q.readString(); }, null);
      if (name === 'transportation') { layers.push(smoothLayer(b, metresPerTile)); changed = true; }
      else layers.push(b);
    }, null);
    if (!changed) return data;
    const out = new Pbf();
    for (const l of layers) out.writeBytesField(3, l);
    const u8 = out.finish();
    return u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength) as ArrayBuffer;
  } catch (e) {
    console.log('[smooth] tile left as it was: ' + (e as Error).message);
    return data;
  }
}

/** The tile's zoom and the latitude of its middle, from its URL (…/z/x/y.pbf); null when not a tile URL. */
export function tileOfUrl(url: string): { z: number; lat: number } | null {
  const m = /\/(\d+)\/(\d+)\/(\d+)(\.pbf|\.mvt)?(\?|$)/.exec(url);
  if (!m) return null;
  const z = Number(m[1]), y = Number(m[3]);
  const n = Math.PI - (2 * Math.PI * (y + 0.5)) / 2 ** z;
  return { z, lat: (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))) };
}
