// Things that live in the scene itself, not painted over the screen: drawn by MapLibre custom
// layers in the map's 3D pass, with the map's own camera and against the buildings' depth.
//
//  - Falling stars (Ad Astra): each one a streak of light with its own place and speed high over
//    the city. They come in from ahead, slanting down, and the faster the car drives the faster
//    they come at it; they burn out or fly off the screen wherever the camera looks, and a building
//    in front hides them. As many as the music is loud. Their motion is integrated frame by frame
//    (never "time x speed", which jumped whenever the speed changed).
//  - Space dust (Ad Astra): faint specks in the air around the car, drifting past as it drives.
//  - Fog: the far streets and buildings fade into the night by their real distance. Rings of thin
//    fog around the camera, every ~60 m from 280 m out: a ring only darkens what is behind it (the
//    depth test), so a near tower stays clear and a far one goes dark, from its foot to its top.
//  - The beat (Ad Astra): on a hard kick a low ring of red light runs out from the car through the
//    streets, in front of what is behind it, hidden by what is in front.
//
// Every position is in local metres around the car (x east, y north, z up); the map's matrix and
// the step from metres to mercator are folded together on the CPU in float64 (as carLayer does).
import maplibregl, { MercatorCoordinate } from 'maplibre-gl';
import type { LngLat } from './geo';
import { space } from './space';

/** What the layers need from drive.ts each frame. */
export const scene = {
  car: null as LngLat | null,
  /** heading, degrees clockwise from north; speed m/s */
  heading: 0,
  speed: 0,
  /** fog: 0..1 how much (a scene fades it out), its colour 0..1, the darkest it gets */
  fogK: 1,
  fogRgb: [0, 0, 0] as number[],
  fogMax: 0.8,
};

// ---- the frame -------------------------------------------------------------------------------

/** column-major a * b */
function mul(a: ArrayLike<number>, b: ArrayLike<number>): Float64Array {
  const o = new Float64Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    o[c * 4 + r] = s;
  }
  return o;
}

interface Frame { m: Float64Array; m32: Float32Array; eye: [number, number, number] }

/** The map's matrix for local metres around [origin], and where the eye is in them. */
function frameFor(args: any, origin: LngLat): Frame | null {
  const main = args?.defaultProjectionData?.mainMatrix ?? args;
  if (!main || main.length !== 16) return null;
  const mc = MercatorCoordinate.fromLngLat({ lng: origin[0], lat: origin[1] }, 0);
  const s = mc.meterInMercatorCoordinateUnits();
  // local (e, n, u) -> mercator (x + e s, y - n s, u s)
  const L = [s, 0, 0, 0, 0, -s, 0, 0, 0, 0, s, 0, mc.x, mc.y, 0, 1];
  const m = mul(main, L);
  // the eye: the point the projection sends to x = y = w = 0
  const a = [[m[0], m[4], m[8]], [m[1], m[5], m[9]], [m[3], m[7], m[11]]];
  const bv = [-m[12], -m[13], -m[15]];
  const det = (q: number[][]) => q[0][0] * (q[1][1] * q[2][2] - q[1][2] * q[2][1]) - q[0][1] * (q[1][0] * q[2][2] - q[1][2] * q[2][0]) + q[0][2] * (q[1][0] * q[2][1] - q[1][1] * q[2][0]);
  const D = det(a);
  if (Math.abs(D) < 1e-30) return null;
  const col = (i: number) => a.map((row, r) => row.map((v, c) => (c === i ? bv[r] : v)));
  const eye: [number, number, number] = [det(col(0)) / D, det(col(1)) / D, det(col(2)) / D];
  return { m, m32: new Float32Array(m), eye };
}

function program(gl: WebGLRenderingContext, vs: string, fs: string, tag: string): WebGLProgram {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(`[${tag}] ` + gl.getShaderInfoLog(s));
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(`[${tag}] ` + gl.getProgramInfoLog(p));
  return p;
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---- falling stars and dust ---------------------------------------------------------------------

interface Particle {
  p: [number, number, number];
  v: [number, number, number];
  age: number;
  life: number;
  bright: number;
  /** 0 meteor, 1 dust */
  kind: number;
  /** how much of the car's motion it shows (the sky far off is "further" than it looks) */
  flow: number;
  tail: number;
}

const MAX_METEORS = 140;
const MAX_DUST = 110;
const meteors: Particle[] = [];
const dust: Particle[] = [];
let spawnDebt = 0;
let showerAz = 0;
let showerSet = false;
let lastStep = 0;
let lastBeatP = 0;

/** Per frame (drive.ts, after updateSpace): move, spawn and retire the particles. */
export function stepParticles(now: number): void {
  const dt = lastStep ? Math.min(0.1, (now - lastStep) / 1000) : 1 / 60;
  lastStep = now;
  const on = space.active;
  const h = (scene.heading * Math.PI) / 180;
  const cv: [number, number] = [Math.sin(h) * scene.speed, Math.cos(h) * scene.speed];
  if (on < 0.05) { meteors.length = 0; dust.length = 0; showerSet = false; return; }
  // where the shower comes from: a direction in the world, ahead of where the car went when space
  // opened (it stays there as the road turns, like a real radiant), drifting slowly
  if (!showerSet) { showerAz = h + rnd(-0.6, 0.6); showerSet = true; }
  showerAz += dt * 0.004;
  const move = (q: Particle) => {
    q.p[0] += (q.v[0] - cv[0] * q.flow) * dt;
    q.p[1] += (q.v[1] - cv[1] * q.flow) * dt;
    q.p[2] += q.v[2] * dt;
    q.age += dt;
  };
  for (let i = meteors.length - 1; i >= 0; i--) {
    const q = meteors[i];
    move(q);
    if (q.age > q.life || q.p[2] < 25) meteors.splice(i, 1);
  }
  // how many: a few now and then, a rain when it plays loud; a hard kick throws a handful
  const loud = smooth(0.5, 1, space.level);
  const rate = (0.35 + 26 * Math.pow(loud, 1.4)) * on;
  spawnDebt += rate * dt;
  const kick = space.beat > 0.75 && lastBeatP <= 0.75;
  lastBeatP = space.beat;
  if (kick && loud > 0.3) spawnDebt += 2 + loud * 3;
  while (spawnDebt >= 1 && meteors.length < MAX_METEORS) {
    spawnDebt -= 1;
    // somewhere over the city ahead (within the view, a little to its sides)
    const look = (space.bearing * Math.PI) / 180;
    const az = look + rnd(-0.75, 0.75);
    const dist = rnd(500, 1500);
    const height = rnd(180, 650);
    // its own flight: from the radiant's side towards the car's, slanting down; faster when the
    // car is (the whole sky seems to rush), never a jump
    const dir = showerAz + Math.PI + rnd(-0.45, 0.45);
    const dip = rnd(0.25, 0.6);
    const sp = rnd(170, 320) + scene.speed * 9;
    meteors.push({
      p: [Math.sin(az) * dist, Math.cos(az) * dist, height],
      v: [Math.sin(dir) * Math.cos(dip) * sp, Math.cos(dir) * Math.cos(dip) * sp, -Math.sin(dip) * sp],
      age: 0, life: rnd(0.7, 2.6), bright: rnd(0.35, 1) * (0.6 + 0.4 * loud),
      kind: 0, flow: 5, tail: rnd(0.07, 0.14),
    });
  }
  if (spawnDebt > 3) spawnDebt = 3;
  // dust: around the car up to ~220 m, re-placed ahead when it has drifted behind or too far
  const want = Math.round(MAX_DUST * on);
  while (dust.length < want) dust.push(newDust(true));
  if (dust.length > want) dust.length = want;
  for (let i = 0; i < dust.length; i++) {
    const q = dust[i];
    move(q);
    const r = Math.hypot(q.p[0], q.p[1]);
    const ahead = q.p[0] * Math.sin(h) + q.p[1] * Math.cos(h);
    if (r > 240 || ahead < -60 || q.age > q.life) dust[i] = newDust(false);
  }
}

function newDust(anywhere: boolean): Particle {
  const h = (scene.heading * Math.PI) / 180;
  const look = (space.bearing * Math.PI) / 180;
  const az = (anywhere ? h : look) + rnd(-0.9, 0.9);
  const dist = anywhere ? rnd(15, 230) : rnd(140, 230);
  return {
    p: [Math.sin(az) * dist, Math.cos(az) * dist, rnd(4, 70)],
    v: [rnd(-1.2, 1.2), rnd(-1.2, 1.2), rnd(-0.4, 0.2)],
    age: 0, life: rnd(8, 20), bright: rnd(0.25, 0.8), kind: 1, flow: 1.6, tail: 0.06,
  };
}

const P_VS = `attribute vec4 aPos; attribute vec3 aUv;
varying vec3 vUv;
void main() { vUv = aUv; gl_Position = aPos; }`;
const P_FS = `precision mediump float;
varying vec3 vUv; // along 0 tail .. 1 head, across -1..1, alpha (sign: dust < 0)
uniform float uHigh;
void main() {
  float a = abs(vUv.z);
  float side = vUv.y;
  vec3 col;
  float k;
  if (vUv.z >= 0.0) {
    // a meteor: a white-hot head, the trail cooling to red behind it
    float t = vUv.x;
    k = pow(t, 1.7) * exp(-side * side * 3.5) + smoothstep(0.82, 1.0, t) * exp(-side * side * 1.2) * 0.6;
    col = mix(vec3(1.0, 0.32, 0.22), vec3(1.0, 0.94, 0.9), smoothstep(0.55, 1.0, t));
  } else {
    // a speck of dust, soft, glinting with the highs
    float t = 1.0 - abs(vUv.x * 2.0 - 1.0);
    k = t * exp(-side * side * 2.5);
    col = vec3(0.85, 0.88, 1.0) * (0.8 + 0.5 * uHigh);
  }
  gl_FragColor = vec4(col * k * a, 0.0);
}`;

let pProg: WebGLProgram | null = null;
let pBuf: WebGLBuffer | null = null;
let pData = new Float32Array(0);

/** clip coordinates of local [p] */
function clip(m: Float64Array, p: number[]): [number, number, number, number] {
  return [
    m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
    m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
    m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
    m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15],
  ];
}

export const particleLayer: maplibregl.CustomLayerInterface = {
  id: 'astra-particles', type: 'custom', renderingMode: '3d',
  onAdd(_m, gl) {
    pProg = program(gl, P_VS, P_FS, 'particles');
    pBuf = gl.createBuffer();
  },
  render(gl, args: any) {
    if (!pProg || !scene.car || space.active < 0.05 || (!meteors.length && !dust.length)) return;
    const f = frameFor(args, scene.car);
    if (!f) return;
    const c = gl.canvas as HTMLCanvasElement;
    const W = c.clientWidth || gl.drawingBufferWidth, H = c.clientHeight || gl.drawingBufferHeight;
    const pxScale = Math.max(1, H / 600);
    const n = meteors.length + dust.length;
    const need = n * 6 * 7;
    if (pData.length < need) pData = new Float32Array(need);
    let o = 0;
    const h = (scene.heading * Math.PI) / 180;
    const cv = [Math.sin(h) * scene.speed, Math.cos(h) * scene.speed];
    const vert = (q: number[], along: number, side: number, nx: number, ny: number, w: number, a: number) => {
      // q: clip of the point on the centre line; offset across by w px
      pData[o++] = q[0] + (nx * side * w * 2 / W) * q[3];
      pData[o++] = q[1] + (ny * side * w * 2 / H) * q[3];
      pData[o++] = Math.min(q[2], q[3] * 0.99999);
      pData[o++] = q[3];
      pData[o++] = along; pData[o++] = side; pData[o++] = a;
    };
    const emit = (q: Particle) => {
      // the streak: where it is and where it was a moment ago (its motion as seen from the car)
      const rv = [q.v[0] - cv[0] * q.flow, q.v[1] - cv[1] * q.flow, q.v[2]];
      const tail = [q.p[0] - rv[0] * q.tail, q.p[1] - rv[1] * q.tail, q.p[2] - rv[2] * q.tail];
      const hd = clip(f.m, q.p);
      const tl = clip(f.m, tail);
      if (hd[3] < 1 || tl[3] < 1) return; // behind the eye (or right at it): gone
      const hx = hd[0] / hd[3], hy = hd[1] / hd[3];
      if (Math.abs(hx) > 1.25 || Math.abs(hy) > 1.25) return; // off the screen
      let dx = (hx - tl[0] / tl[3]) * W, dy = (hy - tl[1] / tl[3]) * H;
      const L = Math.hypot(dx, dy);
      if (L < 0.01) { dx = 0; dy = 1; } else { dx /= L; dy /= L; }
      const nx = -dy, ny = dx;
      const dist = Math.hypot(q.p[0] - f.eye[0], q.p[1] - f.eye[1], q.p[2] - f.eye[2]);
      let a: number, w: number;
      if (q.kind === 0) {
        const u = q.age / q.life;
        // flares up, burns, goes out; brighter (and wider) the closer
        a = Math.min(1, u * 6) * Math.pow(Math.sin(Math.PI * Math.min(1, u)), 0.5) * q.bright * space.active;
        w = Math.max(0.9, Math.min(3.2, 900 / dist)) * pxScale;
      } else {
        a = -(Math.min(1, q.age / 1.5) * Math.min(1, (q.life - q.age) / 1.5) * q.bright * 0.5 * space.active * Math.min(1, 160 / dist));
        w = Math.max(0.7, Math.min(2.4, 60 / dist)) * pxScale;
        if (Math.abs(a) < 0.004) return;
      }
      if (q.kind === 0 && a < 0.004) return;
      // a dot when it barely moves on screen: a small square round its head
      const tlc: number[] = L < w ? [hd[0] - dx * w * 2 / W * hd[3], hd[1] - dy * w * 2 / H * hd[3], hd[2], hd[3]] : tl;
      vert(tlc, 0, -1, nx, ny, w, a); vert(tlc, 0, 1, nx, ny, w, a); vert(hd, 1, 1, nx, ny, w, a);
      vert(tlc, 0, -1, nx, ny, w, a); vert(hd, 1, 1, nx, ny, w, a); vert(hd, 1, -1, nx, ny, w, a);
    };
    for (const q of meteors) emit(q);
    for (const q of dust) emit(q);
    const count = o / 7;
    if (!count) return;
    gl.useProgram(pProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.bufferData(gl.ARRAY_BUFFER, pData.subarray(0, o), gl.DYNAMIC_DRAW);
    const aPos = gl.getAttribLocation(pProg, 'aPos');
    const aUv = gl.getAttribLocation(pProg, 'aUv');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 4, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 3, gl.FLOAT, false, 28, 16);
    gl.uniform1f(gl.getUniformLocation(pProg, 'uHigh'), space.bands[2]);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(false);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.STENCIL_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.drawArrays(gl.TRIANGLES, 0, count);
    gl.disableVertexAttribArray(aUv);
    gl.depthFunc(gl.LESS);
    gl.depthMask(true);
  },
};

// ---- fog rings and beat rings --------------------------------------------------------------------

const SEG = 64;
const R_VS = `attribute vec3 aCyl; // cos, sin, 0 bottom / 1 top
uniform mat4 uM; uniform vec2 uC; uniform float uR; uniform float uTop;
varying float vH;
void main() {
  vH = aCyl.z;
  vec4 p = uM * vec4(uC.x + aCyl.x * uR, uC.y + aCyl.y * uR, aCyl.z * uTop, 1.0);
  p.z = min(p.z, p.w * 0.99999);
  gl_Position = p;
}`;
const R_FS = `precision mediump float;
varying float vH;
uniform vec3 uColor; uniform float uA; uniform float uFade;
void main() {
  // full at the foot, soft towards the top (no line where the ring ends in the sky)
  float a = uA * (1.0 - smoothstep(uFade, 1.0, vH));
  gl_FragColor = vec4(uColor * a, a);
}`;

let rProg: WebGLProgram | null = null;
let rBuf: WebGLBuffer | null = null;
const loc: Record<string, WebGLUniformLocation | null> = {};

/** The fog's rings: radius (m) and how much of the remaining light each takes. */
const FOG_NEAR = 280, FOG_FAR = 820, FOG_RINGS = 8;
function fogCurve(d: number): number { return smooth(FOG_NEAR - 40, FOG_FAR, d); }

interface Ring { born: number; strength: number }
const beatRings: Ring[] = [];
let lastBeatR = 0;
let lastRingAt = 0;

/** Per frame: a ring of light out from the car on a hard kick (Ad Astra, music loud enough). */
export function stepBeatRings(now: number): void {
  const kick = space.beat > 0.8 && lastBeatR <= 0.8;
  lastBeatR = space.beat;
  if (kick && space.active > 0.5 && space.level > 0.45 && now - lastRingAt > 450 && beatRings.length < 4) {
    lastRingAt = now;
    beatRings.push({ born: now, strength: 0.5 + 0.5 * space.level });
  }
  for (let i = beatRings.length - 1; i >= 0; i--) if (now - beatRings[i].born > 3200) beatRings.splice(i, 1);
}

export const ringLayer: maplibregl.CustomLayerInterface = {
  id: 'astra-depth-fog', type: 'custom', renderingMode: '3d',
  onAdd(_m, gl) {
    rProg = program(gl, R_VS, R_FS, 'fog');
    rBuf = gl.createBuffer();
    const v: number[] = [];
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      v.push(Math.cos(a), Math.sin(a), 0, Math.cos(a), Math.sin(a), 1);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, rBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    for (const n of ['uM', 'uC', 'uR', 'uTop', 'uColor', 'uA', 'uFade']) loc[n] = gl.getUniformLocation(rProg, n);
  },
  render(gl, args: any) {
    if (!rProg || !scene.car) return;
    const fogOn = scene.fogK > 0.003;
    if (!fogOn && !beatRings.length) return;
    const f = frameFor(args, scene.car);
    if (!f) return;
    gl.useProgram(rProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, rBuf);
    const a = gl.getAttribLocation(rProg, 'aCyl');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0);
    gl.uniformMatrix4fv(loc.uM, false, f.m32);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LESS);
    gl.depthMask(false);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.STENCIL_TEST);
    gl.enable(gl.BLEND);
    if (fogOn) {
      // centred under the eye: a ring is "this far from where you look from"
      gl.uniform2f(loc.uC, f.eye[0], f.eye[1]);
      gl.uniform3f(loc.uColor, scene.fogRgb[0], scene.fogRgb[1], scene.fogRgb[2]);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      // tall enough for any tower, fading out above the roofs so the sky keeps its stars
      gl.uniform1f(loc.uTop, 260);
      gl.uniform1f(loc.uFade, 0.35);
      let prev = 0;
      for (let i = 0; i < FOG_RINGS; i++) {
        const r = FOG_NEAR + ((FOG_FAR - FOG_NEAR) * i) / (FOG_RINGS - 1);
        const want = fogCurve(r) * scene.fogMax * scene.fogK;
        // this ring's share: what takes the fog from [prev] to [want] over what is still clear
        const share = prev >= 0.999 ? 0 : Math.max(0, (want - prev) / (1 - prev));
        prev = Math.max(prev, want);
        if (share < 0.002) continue;
        gl.uniform1f(loc.uR, r);
        gl.uniform1f(loc.uA, share);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
      }
    }
    if (beatRings.length) {
      const now = performance.now();
      gl.uniform2f(loc.uC, 0, 0);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.uniform3f(loc.uColor, 1.0, 0.16, 0.08);
      gl.uniform1f(loc.uTop, 14);
      gl.uniform1f(loc.uFade, 0.0);
      for (const ring of beatRings) {
        const t = (now - ring.born) / 1000;
        // out fast, slowing, fading as it goes
        const r = 12 + 420 * (1 - Math.exp(-t / 1.1));
        const k = Math.exp(-t / 0.9) * ring.strength * 0.32 * space.active;
        if (k < 0.004) continue;
        gl.uniform1f(loc.uR, r);
        gl.uniform1f(loc.uA, k);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
      }
    }
    gl.depthFunc(gl.LESS);
    gl.depthMask(true);
  },
};
