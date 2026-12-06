// The route's chevrons, as in the nav scene (astra-3d-nav headunitStage: "route chevrons"): a row
// of glowing Astra-red arrows lying on the road ahead of the car, flowing forward with it and
// lighting up with the music's bass. One instanced mesh, placed per frame in the car layer's
// world frame (local metres around the car: x east, y up, z north), so they move as smoothly as
// the car does and never wait for the map's worker.
import * as THREE from 'three';
import type { LngLat } from './geo';
import { RouteLine, bearingDeg } from './geo';

const MAX = 28;
/** Metres between two chevrons, and how far ahead they reach. */
const SPACING = 14;
const AHEAD = SPACING * MAX;
/** First chevron this far in front of the car (the arrow under the car covers the first metres). */
const START = 9;

function chevronTexture(): THREE.Texture {
  const s = 128;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d')!;
  const draw = (w: number, blur: number, alpha: number) => {
    g.save();
    g.globalAlpha = alpha;
    g.shadowColor = '#fff'; g.shadowBlur = blur;
    g.strokeStyle = '#fff'; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(s * 0.18, s * 0.72); g.lineTo(s * 0.5, s * 0.32); g.lineTo(s * 0.82, s * 0.72);
    g.stroke();
    g.restore();
  };
  draw(s * 0.2, s * 0.18, 0.35); // the soft glow
  draw(s * 0.09, 0, 1); // the crisp core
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
  private readonly red = new THREE.Color('#ff2b14');
  private readonly white = new THREE.Color('#ffd9d4');

  constructor() {
    const geo = new THREE.PlaneGeometry(5.2, 5.2);
    geo.rotateX(Math.PI / 2); // flat on the road, the texture's top pointing along +z (ahead)
    const mat = new THREE.MeshBasicMaterial({
      map: chevronTexture(), color: 0xffffff, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.count = 0;
    for (let i = 0; i < MAX; i++) this.mesh.setColorAt(i, this.red);
  }

  setRoute(pts: LngLat[] | null): void {
    this.route = pts && pts.length > 1 ? new RouteLine(pts) : null;
    this.along = 0;
  }

  /** Per frame, before the world is drawn: [pos] is the car as shown, [speed] m/s, [beat] 0..1. */
  update(pos: LngLat, speed: number, beat: number, now: number, show: boolean): void {
    const dt = this.lastT ? Math.min(0.1, (now - this.lastT) / 1000) : 1 / 60;
    this.lastT = now;
    const r = this.route;
    this.vis += ((show && r ? 1 : 0) - this.vis) * (1 - Math.exp(-dt / 0.35));
    if (!r || this.vis < 0.01) { this.mesh.count = 0; return; }
    this.along = r.project(pos, Math.max(0, this.along - 25));
    // the row drifts forward a little faster than the car, so it reads as "this way"
    this.flow = (this.flow + dt * (2.2 + speed * 0.12)) % SPACING;
    const cosLat = Math.cos((pos[1] * Math.PI) / 180);
    let n = 0;
    for (let i = 0; i < MAX; i++) {
      const d = START + i * SPACING + this.flow;
      const m = this.along + d;
      if (m > r.length) break;
      const at = r.at(m);
      const east = (at.p[0] - pos[0]) * 111320 * cosLat;
      const north = (at.p[1] - pos[1]) * 110540;
      this.v.set(east, 0.05, north);
      // the road's direction over a few metres: no snap at the line's corners
      const bearing = bearingDeg(r.at(m - 4).p, r.at(m + 4).p);
      this.q.setFromAxisAngle(this.up, (bearing * Math.PI) / 180);
      // fade in at the front, out at the far end; a little larger further off so they still read
      const fadeIn = Math.min(1, (d - START) / 10);
      const fadeOut = Math.min(1, (AHEAD - d) / (SPACING * 4));
      const k = Math.max(0, Math.min(fadeIn, fadeOut)) * this.vis;
      const size = 1 + d / AHEAD * 0.8;
      this.sc.set(-size, 1, size); // the world frame is mirrored: see carLayer.render
      this.m.compose(this.v, this.q, this.sc);
      this.mesh.setMatrixAt(n, this.m);
      // a bass wave running up the row: brighter, a touch whiter
      const wave = 0.5 + 0.5 * Math.sin(now / 1000 * 3.8 - d * 0.11);
      const kick = beat * (0.45 + 0.55 * wave);
      this.col.copy(this.white).lerp(this.red, 0.35 - kick * 0.3).multiplyScalar(k * (1.1 + kick * 0.7));
      this.mesh.setColorAt(n, this.col);
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
