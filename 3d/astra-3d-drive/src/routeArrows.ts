// The route's light: short soft pulses of light running along the white route line ahead of the
// car, like light travelling down a strip, a little faster than the car so the line reads as "this
// way" without a single arrow on it. They brighten with the music's bass. One instanced mesh,
// placed per frame in the car layer's world frame (local metres around the car: x east, y up,
// z north), so they move as smoothly as the car does and never wait for the map's worker.
import * as THREE from 'three';
import type { LngLat } from './geo';
import { RouteLine, bearingDeg } from './geo';

const MAX = 20;
/** Metres between two pulses, and how far ahead they reach. */
const SPACING = 22;
const AHEAD = SPACING * MAX;
/** First pulse this far in front of the car (the car covers the first metres). */
const START = 8;
/** A pulse's size on the road: a little wider than the line, so its light spills over the edge. */
const WIDTH = 3.2, LENGTH = 9;

/** A soft streak: bright at its head, fading back along its tail, soft at the sides. */
function pulseTexture(): THREE.Texture {
  const w = 64, h = 256;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  const img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    // v: 0 at the tail (bottom), 1 at the head (top)
    const v = 1 - y / (h - 1);
    const along = v < 0.82 ? Math.pow(v / 0.82, 2.2) : Math.pow(1 - (v - 0.82) / 0.18, 1.5);
    for (let x = 0; x < w; x++) {
      const u = (x / (w - 1)) * 2 - 1;
      const core = Math.exp(-(u * u) / 0.05);
      const halo = Math.exp(-(u * u) / 0.35) * 0.35;
      const a = Math.min(1, (core + halo) * along);
      const i = (y * w + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
      img.data[i + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

export class RouteArrows {
  readonly mesh: THREE.InstancedMesh;
  private route: RouteLine | null = null;
  private along = 0;
  private flow = 0;
  private vis = 0;
  private lastT = 0;
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly v = new THREE.Vector3();
  private readonly sc = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private readonly col = new THREE.Color();
  private readonly tint = new THREE.Color('#f4f4f5');

  constructor() {
    const geo = new THREE.PlaneGeometry(WIDTH, LENGTH);
    geo.rotateX(Math.PI / 2); // flat on the road, the texture's top (the head) pointing along +z (ahead)
    const mat = new THREE.MeshBasicMaterial({
      map: pulseTexture(), color: 0xffffff, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.count = 0;
    for (let i = 0; i < MAX; i++) this.mesh.setColorAt(i, this.tint);
  }

  /** A route is set: the arrows (and the lead chevron) have a way to point. */
  get active(): boolean { return this.route !== null; }

  setRoute(pts: LngLat[] | null): void {
    this.route = pts && pts.length > 1 ? new RouteLine(pts) : null;
    this.along = 0;
  }

  /** The route's colour: the pulses are its light, a little whiter. */
  setTint(hex: string): void {
    try { this.tint.set(hex).lerp(new THREE.Color('#ffffff'), 0.4); } catch { /* not a colour */ }
  }

  /** Per frame, before the world is drawn: [pos] is the car as shown, [speed] m/s, [beat] 0..1. */
  update(pos: LngLat, speed: number, beat: number, now: number, show: boolean): void {
    const dt = this.lastT ? Math.min(0.1, (now - this.lastT) / 1000) : 1 / 60;
    this.lastT = now;
    const r = this.route;
    this.vis += ((show && r ? 1 : 0) - this.vis) * (1 - Math.exp(-dt / 0.35));
    if (!r || this.vis < 0.01) { this.mesh.count = 0; return; }
    this.along = r.project(pos, Math.max(0, this.along - 25));
    // the light runs forward along the line, a little faster than the car
    this.flow = (this.flow + dt * (6 + speed * 0.25)) % SPACING;
    const cosLat = Math.cos((pos[1] * Math.PI) / 180);
    let n = 0;
    for (let i = 0; i < MAX; i++) {
      const d = START + i * SPACING + this.flow;
      const m = this.along + d;
      if (m > r.length) break;
      const at = r.at(m);
      const east = (at.p[0] - pos[0]) * 111320 * cosLat;
      const north = (at.p[1] - pos[1]) * 110540;
      this.v.set(east, 0.06, north);
      // the road's direction over a few metres: no snap at the line's corners
      const bearing = bearingDeg(r.at(m - LENGTH / 2).p, r.at(m + 2).p);
      this.q.setFromAxisAngle(this.up, (bearing * Math.PI) / 180);
      // fade in near the car, out far ahead
      const fadeIn = Math.min(1, (d - START) / 14);
      const fadeOut = Math.min(1, (AHEAD - d) / (SPACING * 5));
      const k = Math.max(0, Math.min(fadeIn, fadeOut)) * this.vis;
      // further off a little longer, so they still read at a flat angle
      const len = 1 + (d / AHEAD) * 0.6;
      this.sc.set(-1, 1, len); // the world frame is mirrored: see carLayer.render
      this.m.compose(this.v, this.q, this.sc);
      this.mesh.setMatrixAt(n, this.m);
      // the bass: a wave of brightness running up the line
      const wave = 0.5 + 0.5 * Math.sin((now / 1000) * 3.8 - d * 0.08);
      const kick = beat * (0.4 + 0.6 * wave);
      this.col.copy(this.tint).multiplyScalar(k * (0.55 + kick * 0.6));
      this.mesh.setColorAt(n, this.col);
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
