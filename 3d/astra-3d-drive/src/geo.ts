// Small geodesy helpers for Astra Drive: metres, bearings and positions along a route.

export type LngLat = [number, number];

const R = 6371008.8;
const rad = Math.PI / 180;

export function distanceM(a: LngLat, b: LngLat): number {
  const dLat = (b[1] - a[1]) * rad;
  const dLng = (b[0] - a[0]) * rad;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}

/** Initial bearing from a to b, degrees clockwise from north, 0..360. */
export function bearingDeg(a: LngLat, b: LngLat): number {
  const y = Math.sin((b[0] - a[0]) * rad) * Math.cos(b[1] * rad);
  const x = Math.cos(a[1] * rad) * Math.sin(b[1] * rad) - Math.sin(a[1] * rad) * Math.cos(b[1] * rad) * Math.cos((b[0] - a[0]) * rad);
  return (Math.atan2(y, x) / rad + 360) % 360;
}

/** The point [m] metres from p towards bearing [deg]. */
export function offset(p: LngLat, deg: number, m: number): LngLat {
  const d = m / R;
  const b = deg * rad;
  const lat1 = p[1] * rad;
  const lng1 = p[0] * rad;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(b));
  const lng2 = lng1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
  return [lng2 / rad, lat2 / rad];
}

/** Shortest signed difference b - a in degrees, -180..180. */
export function angleDiff(a: number, b: number): number {
  return ((b - a + 540) % 360) - 180;
}

/** Decodes a Google / Valhalla encoded polyline ([precision] 6 for Valhalla, 5 for OSRM). */
export function decodePolyline(str: string, precision = 6): LngLat[] {
  const f = Math.pow(10, precision);
  const out: LngLat[] = [];
  let i = 0, lat = 0, lng = 0;
  while (i < str.length) {
    for (const which of [0, 1]) {
      let shift = 0, result = 0, byte: number;
      do {
        byte = str.charCodeAt(i++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      const d = result & 1 ? ~(result >> 1) : result >> 1;
      if (which === 0) lat += d; else lng += d;
    }
    out.push([lng / f, lat / f]);
  }
  return out;
}

/** A polyline with cumulative distances, for "where along the route is the car" questions. */
export class RouteLine {
  readonly pts: LngLat[];
  readonly cum: number[];
  readonly length: number;

  constructor(pts: LngLat[]) {
    this.pts = pts;
    this.cum = [0];
    for (let i = 1; i < pts.length; i++) this.cum.push(this.cum[i - 1] + distanceM(pts[i - 1], pts[i]));
    this.length = this.cum[this.cum.length - 1] || 0;
  }

  /** The point and the direction of travel [m] metres from the start. */
  at(m: number): { p: LngLat; bearing: number } {
    const d = Math.max(0, Math.min(this.length, m));
    let lo = 0, hi = this.cum.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (this.cum[mid] <= d) lo = mid; else hi = mid;
    }
    const a = this.pts[lo], b = this.pts[Math.min(hi, this.pts.length - 1)];
    const seg = this.cum[hi] - this.cum[lo] || 1;
    const t = (d - this.cum[lo]) / seg;
    return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], bearing: bearingDeg(a, b) };
  }

  /** Metres along the route of the point nearest to [p] (searching from [fromM] onwards when given). */
  project(p: LngLat, fromM = 0): number {
    let best = Infinity, bestM = 0;
    const k = Math.cos(p[1] * rad);
    for (let i = 1; i < this.pts.length; i++) {
      if (this.cum[i] < fromM - 50) continue;
      const a = this.pts[i - 1], b = this.pts[i];
      const ax = (a[0] - p[0]) * k, ay = a[1] - p[1];
      const bx = (b[0] - p[0]) * k, by = b[1] - p[1];
      const dx = bx - ax, dy = by - ay;
      const len2 = dx * dx + dy * dy || 1e-18;
      const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2));
      const cx = ax + dx * t, cy = ay + dy * t;
      const d2 = cx * cx + cy * cy;
      if (d2 < best) { best = d2; bestM = this.cum[i - 1] + (this.cum[i] - this.cum[i - 1]) * t; }
    }
    return bestM;
  }
}

/** Ray casting point-in-polygon on the outer ring of a GeoJSON (Multi)Polygon. */
export function insidePolygon(p: LngLat, geom: GeoJSON.Geometry): boolean {
  const rings: number[][][] =
    geom.type === 'Polygon' ? [geom.coordinates[0]] :
    geom.type === 'MultiPolygon' ? geom.coordinates.map((poly) => poly[0]) : [];
  for (const ring of rings) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
    }
    if (inside) return true;
  }
  return false;
}

export function centroid(geom: GeoJSON.Geometry): LngLat {
  const ring: number[][] =
    geom.type === 'Polygon' ? geom.coordinates[0] :
    geom.type === 'MultiPolygon' ? geom.coordinates[0][0] : [];
  let x = 0, y = 0;
  for (const c of ring) { x += c[0]; y += c[1]; }
  return ring.length ? [x / ring.length, y / ring.length] : [0, 0];
}

/**
 * [pts] with every real corner rounded: where two segments meet at more than ~12 degrees, the
 * line leaves the first segment before the vertex and joins the second after it on a smooth curve
 * (a quadratic Bezier through the vertex as control point, which is close to a circular arc).
 * The cut back is what a turn of [radius] metres needs, at most 45 % of either segment, so short
 * segments (a roundabout, a curved road already drawn in many points) keep their shape.
 */
export function roundCorners(pts: LngLat[], radius = 9): LngLat[] {
  if (pts.length < 3) return pts;
  const out: LngLat[] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], v = pts[i], b = pts[i + 1];
    const lenIn = distanceM(a, v), lenOut = distanceM(v, b);
    const turn = Math.abs(angleDiff(bearingDeg(a, v), bearingDeg(v, b)));
    if (turn < 12 || turn > 170 || lenIn < 0.5 || lenOut < 0.5) { out.push(v); continue; }
    const cut = Math.min(radius * Math.tan((turn * rad) / 2), lenIn * 0.45, lenOut * 0.45);
    if (cut < 0.6) { out.push(v); continue; }
    const p0: LngLat = [v[0] + (a[0] - v[0]) * (cut / lenIn), v[1] + (a[1] - v[1]) * (cut / lenIn)];
    const p2: LngLat = [v[0] + (b[0] - v[0]) * (cut / lenOut), v[1] + (b[1] - v[1]) * (cut / lenOut)];
    // about one point per 1.5 m of curve, 3 to 10
    const n = Math.max(3, Math.min(10, Math.round((cut * 2) / 1.5)));
    for (let k = 0; k <= n; k++) {
      const t = k / n, u = 1 - t;
      out.push([u * u * p0[0] + 2 * u * t * v[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * v[1] + t * t * p2[1]]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
