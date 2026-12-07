// Ad Astra: while music plays (loud enough, see drive.ts), the sky over the map opens into space.
// The streets, buildings and the route stay as they are; above the horizon, where the fog is,
// a real-looking night sky: stars in three depths with their own colours and twinkle, the Milky
// Way with its dust lanes, faint nebulae, planets that come into view as you drive and slide by,
// a comet now and then, and a little space dust streaming past with the car's speed. It moves
// with the camera (the sky turns as you turn) and breathes a little with the bass.
//
// One full-screen shader in a map layer under the car (the car always stays on top).
import maplibregl from 'maplibre-gl';

const VS = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;        // drawing buffer, px
uniform float uFocal;     // px per radian at the centre
uniform float uYH;        // the horizon's y, px from the top
uniform float uCx;        // the view's centre x, px
uniform float uBearing;   // rad
uniform float uTime;      // s
uniform float uActive;    // 0..1, fades space in and out
uniform float uBeat;      // 0..1 bass
uniform float uSpeed;     // m/s
uniform float uTravel;    // metres driven (the dust's flow)
uniform vec4 uPlanet[3];  // az, el, angular radius, kind (0 rock, 1 gas, 2 ringed, 3 ice)
uniform vec4 uPlanetB[3]; // alpha, seed, ring tilt, light angle
uniform vec4 uComet[2];   // az, el of the head, direction az, el (unit, rad per unit t)
uniform vec2 uCometT[2];  // progress 0..1 (<0 off), length

float h11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
vec3 h33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = h33(i).x, n100 = h33(i + vec3(1,0,0)).x, n010 = h33(i + vec3(0,1,0)).x, n110 = h33(i + vec3(1,1,0)).x;
  float n001 = h33(i + vec3(0,0,1)).x, n101 = h33(i + vec3(1,0,1)).x, n011 = h33(i + vec3(0,1,1)).x, n111 = h33(i + vec3(1,1,1)).x;
  return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y), mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
vec3 dirOf(float az, float el) { return vec3(cos(el) * sin(az), sin(el), cos(el) * cos(az)); }

// one depth of stars: a point in some cells of a grid on the sky sphere
vec3 stars(vec3 d, float scale, float density, float px, float bright) {
  vec3 p = d * scale;
  vec3 c = floor(p);
  vec3 h = h33(c);
  if (h.x > density) return vec3(0.0);
  vec3 pos = c + 0.25 + 0.5 * h33(c + 7.0);
  float dist = length(p - pos) / scale;           // radians
  float r = px / uFocal;                            // a star's size on screen
  float mag = pow(h.y, 7.0);
  float core = exp(-pow(dist / (r * (0.7 + 1.6 * mag)), 2.0));
  float tw = 0.75 + 0.25 * sin(uTime * (1.5 + h.z * 4.0) + h.x * 40.0);
  vec3 tint = mix(vec3(0.70, 0.80, 1.0), vec3(1.0, 0.82, 0.62), h.z);
  tint = mix(tint, vec3(1.0), 0.45);
  return tint * core * (0.18 + 1.8 * mag) * tw * bright * (1.0 + uBeat * 0.6 * mag);
}

vec3 planet(vec3 d, vec4 a, vec4 b) {
  if (b.x < 0.003) return vec3(0.0);
  vec3 c = dirOf(a.x, a.y);
  float rad = a.z;
  // tangent frame at the planet
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 tx = normalize(cross(up, c));
  vec3 ty = cross(c, tx);
  vec2 q = vec2(dot(d, tx), dot(d, ty)) / rad;      // -1..1 over the disc
  float r2 = dot(q, q);
  vec3 col = vec3(0.0);
  float kind = a.w;
  vec3 L = normalize(vec3(cos(b.w), sin(b.w) * 0.6, 0.7));
  if (dot(d, c) > 0.0 && r2 < 1.0) {
    vec3 n = vec3(q, sqrt(1.0 - r2));
    float lit = clamp(dot(n, L), 0.0, 1.0);
    float lat = q.y;
    vec3 base;
    if (kind < 0.5) {        // rocky: rusty, cratered
      float m = fbm(vec3(q * 3.0, b.y * 10.0));
      base = mix(vec3(0.45, 0.22, 0.12), vec3(0.75, 0.48, 0.30), m);
    } else if (kind < 2.5) { // gas giant (and the ringed one): soft bands
      float band = sin(lat * 14.0 + fbm(vec3(q * 2.0, b.y * 7.0)) * 3.0);
      base = mix(vec3(0.72, 0.58, 0.42), vec3(0.92, 0.84, 0.70), 0.5 + 0.5 * band);
      if (kind > 1.5) base = mix(base, vec3(0.86, 0.78, 0.58), 0.4);
    } else {                 // ice giant
      float band = sin(lat * 9.0 + fbm(vec3(q * 2.0, b.y * 3.0)) * 2.0);
      base = mix(vec3(0.35, 0.62, 0.80), vec3(0.55, 0.80, 0.92), 0.5 + 0.5 * band);
    }
    float rim = pow(1.0 - n.z, 3.0);
    col = base * (0.04 + 1.05 * lit) + rim * vec3(0.35, 0.5, 0.9) * 0.35 * lit;
    // the disc's edge, a pixel soft
    float edge = smoothstep(1.0, 1.0 - 2.0 / (rad * uFocal), sqrt(r2));
    col *= edge;
  }
  if (kind > 1.5 && kind < 2.5) {
    // rings: an ellipse around it, tilted; the part behind the planet hidden by it
    float t = b.z;
    vec2 rq = vec2(q.x, q.y / t);
    float rr = length(rq);
    float ring = smoothstep(1.35, 1.4, rr) * smoothstep(2.25, 2.15, rr) * (0.55 + 0.45 * sin(rr * 40.0));
    bool behind = q.y > 0.0 && r2 < 1.0;
    if (!behind && ring > 0.0) col = mix(col, vec3(0.85, 0.78, 0.62) * 0.9, ring * 0.85);
  }
  return col * b.x;
}

vec3 comet(float az, float el, vec4 c, vec2 t) {
  if (t.x < 0.0) return vec3(0.0);
  // in a small patch of sky: x along the azimuth (scaled by the elevation), y up
  vec2 head = vec2(c.x, c.y);
  vec2 dir = normalize(c.zw);
  vec2 p = vec2((az - head.x) * cos(el), el - head.y);
  p.x = mod(p.x + 3.14159, 6.28318) - 3.14159;
  float along = dot(p, -dir);               // behind the head: the tail
  float side = abs(dot(p, vec2(-dir.y, dir.x)));
  float len = t.y;
  float fade = smoothstep(0.0, 0.15, t.x) * smoothstep(1.0, 0.75, t.x);
  float tail = 0.0;
  if (along > 0.0 && along < len) {
    float w = 0.0012 + along * 0.05;
    tail = exp(-pow(side / w, 2.0)) * pow(1.0 - along / len, 1.6);
  }
  float px = 1.0 / uFocal;
  float headGlow = exp(-dot(p, p) / pow(px * 3.0, 2.0)) * 1.6 + exp(-dot(p, p) / pow(px * 14.0, 2.0)) * 0.35;
  return (vec3(0.75, 0.88, 1.0) * tail * 0.75 + vec3(0.9, 0.97, 1.0) * headGlow) * fade;
}

void main() {
  float y = uRes.y - gl_FragCoord.y;
  float x = gl_FragCoord.x;
  float el = atan(uYH - y, uFocal);
  // under the horizon: nothing (the map); a soft edge so the skyline melts into space
  float mask = smoothstep(-0.004, 0.035, el);
  if (mask <= 0.0 || uActive <= 0.0) { gl_FragColor = vec4(0.0); return; }
  float az = uBearing + atan(x - uCx, uFocal / cos(el));
  vec3 d = dirOf(az, el);
  // the sky turns slowly, as it does over a long drive
  float sr = uTime * 0.0012;
  vec3 ds = vec3(d.x * cos(sr) - d.z * sin(sr), d.y, d.x * sin(sr) + d.z * cos(sr));

  // the deep: black overhead, a faint blue glow low over the horizon
  vec3 col = mix(vec3(0.010, 0.014, 0.035), vec3(0.0, 0.0, 0.004), smoothstep(0.0, 0.6, el));

  // the Milky Way: a band round the sky with a bright core and dark dust lanes
  // tilted so the band arcs up out of the horizon over half the compass (the sky is low here)
  vec3 gn = normalize(vec3(0.22, 1.0, 0.06));
  float g = dot(ds, gn);
  float band = exp(-g * g / 0.022);
  vec3 coreDir = normalize(cross(gn, vec3(0.0, 0.0, 1.0)));
  float core = pow(max(0.0, dot(ds, coreDir)), 3.0);
  float cloud = fbm(ds * 5.0) * 0.7 + fbm(ds * 13.0) * 0.45;
  float lanes = smoothstep(0.45, 0.75, fbm(ds * 9.0 + 3.0)) * exp(-g * g / 0.004);
  float mw = band * cloud * (0.55 + 1.1 * core) * (1.0 - 0.75 * lanes);
  col += mw * mix(vec3(0.40, 0.45, 0.62), vec3(0.95, 0.80, 0.62), core) * 0.55 * (1.0 + uBeat * 0.35);
  // faint nebulae
  float neb = smoothstep(0.55, 0.85, fbm(ds * 2.2 + 11.0));
  col += neb * mix(vec3(0.30, 0.05, 0.25), vec3(0.05, 0.22, 0.28), fbm(ds * 3.0)) * 0.10;

  // stars: bright and few, then many, then the dust of the far ones (more along the Milky Way)
  float px = uRes.y / 600.0;
  col += stars(ds, 40.0, 0.16, 1.3 * px, 1.5);
  col += stars(ds, 95.0, 0.16, 1.0 * px, 0.7);
  col += stars(ds, 210.0, 0.07 + band * 0.25, 0.85 * px, 0.32 + band * 0.25);

  for (int i = 0; i < 3; i++) {
    vec3 pc = planet(d, uPlanet[i], uPlanetB[i]);
    float pl = dot(pc, vec3(0.33));
    // a planet in front of the stars hides them
    if (pl > 0.0) col = mix(col, pc, clamp(uPlanetB[i].x * 1.2, 0.0, 1.0));
  }
  for (int i = 0; i < 2; i++) col += comet(az, el, uComet[i], uCometT[i]);

  // space dust streaming past from the point ahead, with the speed
  vec2 vp = vec2(uCx, uYH);
  vec2 q = vec2(x, y) - vp;
  float ang = atan(q.y, q.x);
  float sector = floor((ang + 3.14159) / 6.28318 * 140.0);
  float seed = h11(sector * 1.37);
  float r = length(q) / uRes.y;
  float flow = fract(seed * 7.0 + uTravel * 0.0035 * (0.6 + seed));
  float rp = flow * flow * 1.3;
  float center = (sector + 0.5) / 140.0 * 6.28318 - 3.14159;
  float aw = abs(mod(ang - center + 3.14159, 6.28318) - 3.14159) * length(q);
  float streak = smoothstep(0.012 + rp * 0.05, 0.0, abs(r - rp)) * smoothstep(1.6 * px, 0.0, aw) * step(0.5, h11(sector * 3.1));
  col += vec3(0.75, 0.85, 1.0) * streak * clamp(uSpeed / 25.0, 0.0, 1.0) * 0.35 * smoothstep(0.0, 0.15, rp);

  float a = mask * uActive;
  gl_FragColor = vec4(col * a, a);
}`;

interface Planet { az: number; el: number; rad: number; kind: number; seed: number; tilt: number; light: number; born: number; life: number; drift: number }
interface Comet { az: number; el: number; daz: number; del: number; born: number; dur: number; len: number }

/** The state the sky is drawn from, set from drive.ts every frame. */
export const space = {
  active: 0,
  beat: 0,
  speed: 0,
  travel: 0,
  bearing: 0,
  horizonY: 0,
  centerX: 0,
  focal: 1,
};

const planets: Planet[] = [];
const comets: Comet[] = [];
(window as any).__space = { space, planets, comets }; // DevTools
let nextPlanetM = 400;
let nextCometAt = 0;

/** Per frame while space is (fading) in: new planets with the distance driven, comets with time. */
export function stepSpace(now: number, driven: number): void {
  const t = now / 1000;
  space.travel += driven;
  // only once space is well in (and the camera has settled): what spawns, spawns ahead
  if (space.active < 0.3) { nextPlanetM = space.travel + 30; return; }
  // a planet just after space opens, then every 0.5-1.4 km, up to three in the sky at once
  if (space.travel > nextPlanetM) {
    nextPlanetM = space.travel + 500 + Math.random() * 900;
    if (planets.length < 3) {
      const side = Math.random() < 0.5 ? -1 : 1;
      planets.push({
        // it rises into view a little off the way ahead, then slides outward as the car passes it
        az: space.bearing * Math.PI / 180 + side * (0.06 + Math.random() * 0.22),
        el: 0.05 + Math.random() * 0.16,
        rad: 0.01 + Math.random() * Math.random() * 0.045,
        kind: Math.floor(Math.random() * 4),
        seed: Math.random(),
        tilt: 0.18 + Math.random() * 0.25,
        light: Math.random() * Math.PI * 2,
        born: t,
        life: 70 + Math.random() * 80,
        drift: side * (0.00018 + Math.random() * 0.00032),
      });
    }
  }
  for (let i = planets.length - 1; i >= 0; i--) {
    const p = planets[i];
    // passing it: it slides outward, away from the way ahead, as the car drives on
    p.az += p.drift * driven;
    // left behind by a turn (or its time is up): it goes, and the next one comes up ahead sooner
    const off = Math.abs(((p.az - space.bearing * Math.PI / 180 + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    if (t - p.born > p.life || off > 1.3) {
      planets.splice(i, 1);
      nextPlanetM = Math.min(nextPlanetM, space.travel + 150 + Math.random() * 250);
    }
  }
  if (!nextCometAt) nextCometAt = t + 8 + Math.random() * 12;
  if (t > nextCometAt && comets.length < 2) {
    nextCometAt = t + 25 + Math.random() * 45;
    const a = Math.random() * Math.PI * 2;
    comets.push({
      az: space.bearing * Math.PI / 180 + (Math.random() - 0.5) * 1.1,
      el: 0.12 + Math.random() * 0.3,
      daz: Math.cos(a), del: -Math.abs(Math.sin(a)) * 0.6 - 0.2,
      born: t, dur: 2.5 + Math.random() * 3.5, len: 0.06 + Math.random() * 0.12,
    });
  }
  for (let i = comets.length - 1; i >= 0; i--) if (t - comets[i].born > comets[i].dur) comets.splice(i, 1);
}

let prog: WebGLProgram | null = null;
let buf: WebGLBuffer | null = null;
const loc: Record<string, WebGLUniformLocation | null> = {};

export const spaceLayer: maplibregl.CustomLayerInterface = {
  id: 'astra-space', type: 'custom', renderingMode: '2d',
  onAdd(_m, gl) {
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error('[space] ' + gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(p);
    prog = p;
    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    for (const n of ['uRes', 'uFocal', 'uYH', 'uCx', 'uBearing', 'uTime', 'uActive', 'uBeat', 'uSpeed', 'uTravel', 'uPlanet', 'uPlanetB', 'uComet', 'uCometT']) {
      loc[n] = gl.getUniformLocation(p, n) ?? gl.getUniformLocation(p, n + '[0]');
    }
  },
  render(gl) {
    if (!prog || space.active < 0.003) return;
    const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight;
    const k = H / Math.max(1, (gl.canvas as HTMLCanvasElement).clientHeight || H);
    const t = performance.now() / 1000;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const a = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(loc.uRes, W, H);
    gl.uniform1f(loc.uFocal, space.focal * k);
    gl.uniform1f(loc.uYH, space.horizonY * k);
    gl.uniform1f(loc.uCx, space.centerX * k);
    gl.uniform1f(loc.uBearing, (space.bearing * Math.PI) / 180);
    gl.uniform1f(loc.uTime, t);
    gl.uniform1f(loc.uActive, space.active);
    gl.uniform1f(loc.uBeat, space.beat);
    gl.uniform1f(loc.uSpeed, space.speed);
    gl.uniform1f(loc.uTravel, space.travel);
    const pa = new Float32Array(12), pb = new Float32Array(12);
    planets.forEach((p, i) => {
      const age = t - p.born;
      const alpha = Math.min(1, age / 6) * Math.min(1, (p.life - age) / 8);
      pa.set([p.az, p.el, p.rad, p.kind], i * 4);
      pb.set([Math.max(0, alpha), p.seed, p.tilt, p.light], i * 4);
    });
    gl.uniform4fv(loc.uPlanet, pa);
    gl.uniform4fv(loc.uPlanetB, pb);
    const ca = new Float32Array(8), ct = new Float32Array([-1, 0, -1, 0]);
    comets.forEach((c, i) => {
      const u = (t - c.born) / c.dur;
      const speed = 0.11; // rad per second along its path
      ca.set([c.az + c.daz * speed * (t - c.born), c.el + c.del * speed * (t - c.born), c.daz, c.del], i * 4);
      ct.set([u, c.len], i * 2);
    });
    gl.uniform4fv(loc.uComet, ca);
    gl.uniform2fv(loc.uCometT, ct);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.STENCIL_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  },
};
