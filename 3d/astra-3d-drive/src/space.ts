// Ad Astra: while music plays (loud enough, see drive.ts), the sky over the map opens into space.
// The streets, buildings and the route stay as they are; above the horizon a deep black sky:
//
//   - white stars in three depths; the bright ones with a soft glow and little spikes of light,
//     which swell and twinkle with the music (bass, mids, highs: the visualizer)
//   - the Milky Way with its dust lanes
//   - planets that come up ahead and slide by as you drive (rocky, gas, ringed, ice, and the
//     cobalt-blue world where glass rains sideways)
//   - now and then a wonder: the Boomerang Nebula, a pulsar sweeping its beams, a black hole
//     bending the stars behind it (gravitational lensing), Enceladus with its ice plumes
//   - comets; gamma-ray bursts, more and brighter the louder it plays; at full volume a rain of
//     falling stars
//   - a little space dust streaming past with the car's speed
//
// It moves with the camera (the sky turns as you turn), in the driving view and in every scene on
// the map. One full-screen shader in a map layer under the car (the car always stays on top).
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
uniform float uBeat;      // 0..1 bass, per beat
uniform vec3 uBands;      // bass, mids, highs 0..1 (smoothed)
uniform float uLevel;     // 0..1 how loud it plays
uniform float uSpeed;     // m/s
uniform float uTravel;    // metres driven (the dust's flow)
uniform vec4 uPlanet[3];  // az, el, angular radius, kind (0 rock, 1 gas, 2 ringed, 3 ice, 4 glass rain)
uniform vec4 uPlanetB[3]; // alpha, seed, ring tilt, light angle
uniform vec4 uComet[2];   // az, el of the head, direction az, el
uniform vec2 uCometT[2];  // progress 0..1 (<0 off), length
uniform vec4 uWonder[3];  // az, el, size (rad), kind (0 boomerang, 1 pulsar, 2 black hole, 3 Enceladus)
uniform vec4 uWonderB[3]; // alpha, seed, angle, -
uniform vec4 uGrb[2];     // az, el, age s (<0 off), intensity

const float PI = 3.14159265;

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
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
vec3 dirOf(float az, float el) { return vec3(cos(el) * sin(az), sin(el), cos(el) * cos(az)); }
// a little frame on the sky at c: x to the right, y up (radians, near c)
vec2 local(vec3 d, vec3 c) {
  vec3 tx = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  vec3 ty = cross(c, tx);
  return vec2(dot(d, tx), dot(d, ty));
}
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

// faint stars: a point in some cells of a grid on the sky sphere
vec3 stars(vec3 d, float scale, float density, float px, float bright) {
  vec3 p = d * scale;
  vec3 c = floor(p);
  vec3 h = h33(c);
  if (h.x > density) return vec3(0.0);
  vec3 pos = c + 0.25 + 0.5 * h33(c + 7.0);
  float dist = length(p - pos) / scale;
  float r = px / uFocal;
  float mag = pow(h.y, 6.0);
  float core = exp(-pow(dist / (r * (0.7 + 1.2 * mag)), 2.0));
  float tw = 0.7 + 0.3 * sin(uTime * (1.5 + h.z * 4.0 + uBands.z * 6.0) + h.x * 40.0);
  vec3 tint = mix(vec3(0.86, 0.91, 1.0), vec3(1.0, 0.93, 0.85), h.z);
  return tint * core * (0.2 + 1.5 * mag) * tw * bright;
}

// the bright ones, few: a soft glow around them and four fine spikes of light, both swelling with
// the music; kept inside their (big) cell so nothing is cut off
vec3 brightStars(vec3 d, float scale, float density, float px) {
  vec3 p = d * scale;
  vec3 c = floor(p);
  vec3 h = h33(c + 31.0);
  if (h.x > density) return vec3(0.0);
  vec3 pos = c + 0.3 + 0.4 * h33(c + 13.0);
  vec3 off = (p - pos) / scale;
  float dist = length(off);
  float r = px / uFocal;
  float cell = 0.3 / scale;
  float keep = smoothstep(cell, cell * 0.6, dist);
  if (keep <= 0.0) return vec3(0.0);
  float mag = 0.35 + 0.65 * pow(h.y, 2.0);
  float fx = 0.55 + 0.9 * uBeat + 0.6 * uBands.z + 0.35 * uBands.y;
  float tw = 0.8 + 0.2 * sin(uTime * (2.0 + h.z * 3.0 + uBands.z * 8.0) + h.y * 30.0);
  float core = exp(-pow(dist / (r * (1.0 + 1.3 * mag)), 2.0)) * 1.6;
  float glow = exp(-dist / (r * (2.5 + 5.0 * mag) * (0.8 + 0.5 * fx))) * 0.35 * mag * fx;
  vec3 sd = normalize(pos);
  vec2 q = rot(local(normalize(p), sd) - local(sd, sd), 0.35 + h.z * 0.5);
  float w = r * 0.45, L = r * (5.0 + 14.0 * mag) * (0.7 + 0.7 * fx);
  float spikes = (exp(-abs(q.x) / w) * exp(-abs(q.y) / L) + exp(-abs(q.y) / w) * exp(-abs(q.x) / L)) * 0.5 * mag * fx;
  vec3 tint = mix(vec3(0.85, 0.92, 1.0), vec3(1.0, 0.95, 0.88), h.z);
  return tint * (core + glow + spikes) * tw * keep;
}

vec3 planet(vec3 d, vec4 a, vec4 b) {
  if (b.x < 0.003) return vec3(0.0);
  vec3 c = dirOf(a.x, a.y);
  if (dot(d, c) < cos(a.z * 2.6)) return vec3(0.0);
  float rad = a.z;
  vec2 q = local(d, c) / rad;
  float r2 = dot(q, q);
  vec3 col = vec3(0.0);
  float kind = a.w;
  vec3 L = normalize(vec3(cos(b.w), sin(b.w) * 0.6, 0.7));
  if (r2 < 1.0) {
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
    } else if (kind < 3.5) { // ice giant
      float band = sin(lat * 9.0 + fbm(vec3(q * 2.0, b.y * 3.0)) * 2.0);
      base = mix(vec3(0.35, 0.62, 0.80), vec3(0.55, 0.80, 0.92), 0.5 + 0.5 * band);
    } else {                 // the glass-rain world: deep cobalt, silicate rain blown sideways
      float swirl = fbm(vec3(q.x * 2.0 - uTime * 0.05, q.y * 5.0, b.y * 9.0));
      base = mix(vec3(0.03, 0.10, 0.42), vec3(0.10, 0.28, 0.75), swirl);
      float rain = noise(vec3(q.x * 4.0 - uTime * (2.2 + uBands.y * 3.0), q.y * 70.0, b.y * 5.0));
      rain = smoothstep(0.72, 0.95, rain) * (0.6 + 0.8 * uBands.z);
      base += vec3(0.75, 0.85, 1.0) * rain * 0.6;
    }
    float rim = pow(1.0 - n.z, 3.0);
    col = base * (0.03 + 1.05 * lit) + rim * vec3(0.35, 0.5, 0.9) * 0.35 * lit;
    if (kind > 3.5) col += rim * vec3(0.2, 0.45, 1.0) * 0.5; // its thick blue haze
    float edge = smoothstep(1.0, 1.0 - 2.0 / (rad * uFocal), sqrt(r2));
    col *= edge;
  }
  if (kind > 1.5 && kind < 2.5) {
    // rings: an ellipse around it, tilted; the part behind the planet hidden by it
    vec2 rq = vec2(q.x, q.y / b.z);
    float rr = length(rq);
    float ring = smoothstep(1.35, 1.4, rr) * smoothstep(2.25, 2.15, rr) * (0.55 + 0.45 * sin(rr * 40.0));
    bool behind = q.y > 0.0 && r2 < 1.0;
    if (!behind && ring > 0.0) col = mix(col, vec3(0.85, 0.78, 0.62) * 0.9, ring * 0.85);
  }
  return col * b.x;
}

vec3 comet(float az, float el, vec4 c, vec2 t) {
  if (t.x < 0.0) return vec3(0.0);
  vec2 head = vec2(c.x, c.y);
  vec2 dir = normalize(c.zw);
  vec2 p = vec2((az - head.x) * cos(el), el - head.y);
  p.x = mod(p.x + PI, 2.0 * PI) - PI;
  float along = dot(p, -dir);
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

// The Boomerang Nebula: two pale lobes of cold gas around a dying star, an hourglass with a dark lane
vec3 boomerang(vec2 q, float seed) {
  float x = q.x, y = q.y;
  float lobe = exp(-pow(y / (0.10 + 0.55 * abs(x)), 2.0)) * exp(-abs(x) * 2.2) * smoothstep(0.0, 0.25, abs(x));
  float tex = fbm(vec3(q * 5.0, seed * 7.0));
  float lane = 1.0 - 0.8 * exp(-pow(x / 0.06, 2.0));
  float arcs = 0.8 + 0.2 * sin(length(q) * 40.0 - tex * 4.0);
  vec3 col = mix(vec3(0.45, 0.55, 0.85), vec3(0.85, 0.78, 0.95), tex) * lobe * (0.5 + 0.8 * tex) * lane * arcs;
  col += vec3(1.0, 0.92, 0.85) * exp(-dot(q, q) / 0.0012) * 1.2;
  return col * 0.9 * (1.0 + 0.4 * uBands.y);
}

// a pulsar: a hot point spinning its two beams of light round like a lighthouse, flashing each
// time a beam sweeps past; the bass makes it flash harder
vec3 pulsar(vec2 q, float seed) {
  float spin = uTime * (3.2 + seed * 3.0);
  vec2 b = vec2(cos(spin), sin(spin) * 0.35);
  float bl = length(b);
  b /= bl;
  float along = dot(q, b), side = dot(q, vec2(-b.y, b.x));
  float beam = exp(-pow(side / (0.012 + 0.08 * abs(along)), 2.0)) * exp(-abs(along) * 1.3) * (1.0 - bl * 0.6) * 1.6;
  float flash = pow(max(0.0, cos(spin * 2.0)), 24.0) * (1.0 + 1.5 * uBeat);
  float r2 = dot(q, q);
  float core = exp(-r2 / 0.0006) * (1.3 + 2.5 * flash) + exp(-r2 / 0.02) * 0.25 * (0.4 + flash);
  float wind = exp(-pow((length(q * vec2(1.0, 1.8)) - 0.35) / 0.08, 2.0)) * fbm(vec3(q * 6.0, seed)) * 0.35;
  return vec3(0.75, 0.85, 1.0) * (core + beam * (0.5 + 0.8 * uBands.y)) + vec3(0.45, 0.55, 1.0) * wind;
}

// Enceladus: a small bright ice moon, blue "tiger stripes", ice plumes fanning from its south pole
vec3 enceladus(vec2 q, float seed, float light) {
  float r2 = dot(q, q);
  vec3 col = vec3(0.0);
  vec3 L = normalize(vec3(cos(light), 0.4, 0.8));
  if (r2 < 1.0) {
    vec3 n = vec3(q, sqrt(1.0 - r2));
    float lit = clamp(dot(n, L), 0.0, 1.0);
    float stripes = smoothstep(0.85, 1.0, sin(q.x * 18.0 + q.y * 4.0)) * smoothstep(-0.3, -0.8, q.y);
    vec3 base = mix(vec3(0.92, 0.95, 1.0), vec3(0.45, 0.7, 0.95), stripes);
    col = base * (0.05 + 1.1 * lit) * smoothstep(1.0, 0.94, sqrt(r2));
  }
  // the plumes: jets of vapour and ice from the south pole, lit from behind, flickering
  vec2 p = q - vec2(0.0, -0.95);
  if (p.y < 0.2) {
    float jets = 0.0;
    for (int i = 0; i < 4; i++) {
      float a = -PI * 0.5 + (float(i) - 1.5) * 0.28 + 0.1 * sin(uTime * 0.7 + float(i));
      vec2 dir = vec2(cos(a), sin(a));
      float along = dot(p, dir), side = dot(p, vec2(-dir.y, dir.x));
      if (along > 0.0) jets += exp(-pow(side / (0.05 + 0.35 * along), 2.0)) * exp(-along * 0.9);
    }
    float grain = 0.7 + 0.3 * noise(vec3(p * 20.0 - vec2(0.0, -uTime * 2.0), seed));
    col += vec3(0.75, 0.88, 1.0) * jets * grain * 0.55 * (1.0 + 0.6 * uBands.z);
  }
  return col;
}

// a gamma-ray burst: a blinding flash far off, two jets shooting out, an afterglow fading in seconds
vec3 grb(vec3 d, vec4 g) {
  if (g.z < 0.0) return vec3(0.0);
  vec3 c = dirOf(g.x, g.y);
  vec2 q = local(d, c);
  float age = g.z, I = g.w;
  float r = length(q);
  float px = 1.0 / uFocal;
  float flash = exp(-age / 0.35) * I;
  float after = exp(-age / 3.0) * I;
  vec2 jd = normalize(vec2(0.3, 1.0));
  float along = abs(dot(q, jd)), side = abs(dot(q, vec2(-jd.y, jd.x)));
  float reach = 0.02 + age * 0.06;
  float jets = exp(-pow(side / (px * 2.0 + along * 0.03), 2.0)) * smoothstep(reach, 0.0, along) * after;
  float core = exp(-r / (px * (3.0 + 30.0 * flash))) * (flash * 4.0 + after * 0.8);
  float halo = exp(-r / 0.08) * flash * 0.5;
  return vec3(0.85, 0.9, 1.0) * (core + halo) + vec3(0.6, 0.75, 1.0) * jets * 1.2
       + vec3(0.8, 0.85, 1.0) * flash * 0.05; // the whole sky lights up for a moment
}

// falling stars: a few now and then; at full volume a rain of them, slanting down the sky
float meteors(vec2 frag, float amount) {
  vec2 dir = normalize(vec2(-0.42, 1.0)); // screen: y down
  vec2 perp = vec2(dir.y, -dir.x);
  float lanes = 70.0;
  float a = dot(frag, perp) / uRes.y * lanes;
  float lane = floor(a);
  float fx = (fract(a) - 0.5) * uRes.y / lanes; // px across the lane
  float h = h11(lane * 1.7 + 3.1);
  float sp = 0.35 + h11(lane * 2.3 + 1.0) * 0.55;
  float cycle = uTime * sp + h;
  // each pass of the lane is its own meteor: whether it falls, how long its streak is
  float pass = floor(cycle);
  if (h11(pass * 7.13 + lane * 0.37) > amount) return 0.0;
  float along = dot(frag, dir) / uRes.y;
  float head = fract(cycle) * 2.4 - 0.6;
  float t = head - along;
  float len = 0.05 + 0.14 * h11(lane * 9.7 + pass);
  if (t < 0.0 || t > len) return 0.0;
  float tail = pow(1.0 - t / len, 2.0);
  float width = exp(-pow(fx / (0.6 + 0.9 * (1.0 - t / len)), 2.0));
  return tail * width * (0.6 + 0.4 * h11(pass + lane));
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
  vec3 col = vec3(0.0);

  // a black hole in the sky bends the light behind it: the stars and the Milky Way are looked up
  // where the light really came from (a point lens), with its dark shadow and a thin ring of light
  vec3 dl = d;
  float shadow = 1.0;
  vec3 ringCol = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    vec4 w = uWonder[i];
    if (w.w < 1.5 || w.w > 2.5 || uWonderB[i].x < 0.003) continue;
    vec3 c = dirOf(w.x, w.y);
    if (dot(d, c) < cos(w.z * 4.0)) continue;
    vec3 tx = normalize(cross(vec3(0.0, 1.0, 0.0), c));
    vec3 ty = cross(c, tx);
    vec2 th = vec2(dot(d, tx), dot(d, ty));
    float r = max(length(th), 1e-5);
    float e = w.z * 0.45 * uWonderB[i].x;                  // the Einstein radius
    vec2 beta = th - th / r * (e * e / r);
    dl = normalize(c + tx * beta.x + ty * beta.y);
    shadow *= smoothstep(e * 0.42, e * 0.5, r);
    float ring = exp(-pow((r - e * 0.55) / (e * 0.03 + 0.6 / uFocal), 2.0));
    ringCol += vec3(1.0, 0.8, 0.55) * ring * 0.9 * uWonderB[i].x * (1.0 + 0.6 * uBeat)
             + vec3(0.7, 0.8, 1.0) * exp(-pow((r - e) / (e * 0.06), 2.0)) * 0.12 * uWonderB[i].x;
  }

  // the sky turns slowly, as it does over a long drive
  float sr = uTime * 0.0012;
  vec3 ds = vec3(dl.x * cos(sr) - dl.z * sin(sr), dl.y, dl.x * sin(sr) + dl.z * cos(sr));

  // the Milky Way: a band round the sky with a bright core and dark dust lanes, the mids in it
  vec3 gn = normalize(vec3(0.22, 1.0, 0.06));
  float g = dot(ds, gn);
  float band = exp(-g * g / 0.022);
  if (band > 0.01) {
    vec3 coreDir = normalize(cross(gn, vec3(0.0, 0.0, 1.0)));
    float core = pow(max(0.0, dot(ds, coreDir)), 3.0);
    float cloud = fbm(ds * 5.0) * 0.7 + fbm(ds * 13.0) * 0.45;
    float lanes = smoothstep(0.45, 0.75, fbm(ds * 9.0 + 3.0)) * exp(-g * g / 0.004);
    float mw = band * cloud * (0.55 + 1.1 * core) * (1.0 - 0.8 * lanes);
    col += mw * mix(vec3(0.55, 0.58, 0.66), vec3(0.95, 0.88, 0.78), core) * 0.42 * (1.0 + uBands.y * 0.6 + uBeat * 0.25);
  }

  // stars: the bright few with their glow, then many, then the dust of the far ones
  float px = uRes.y / 600.0;
  col += brightStars(ds, 16.0, 0.22, 1.3 * px);
  col += stars(ds, 60.0, 0.14, 1.0 * px, 1.0);
  col += stars(ds, 150.0, 0.10, 0.85 * px, 0.55);
  col += stars(ds, 330.0, 0.04 + band * 0.22, 0.8 * px, 0.28 + band * 0.25);
  col = col * shadow + ringCol;

  for (int i = 0; i < 3; i++) {
    vec3 pc = planet(d, uPlanet[i], uPlanetB[i]);
    float pl = dot(pc, vec3(0.33));
    if (pl > 0.0) col = mix(col, pc, clamp(uPlanetB[i].x * 1.2, 0.0, 1.0));
  }
  for (int i = 0; i < 3; i++) {
    vec4 w = uWonder[i];
    float a = uWonderB[i].x;
    if (a < 0.003 || (w.w > 1.5 && w.w < 2.5)) continue;
    vec3 c = dirOf(w.x, w.y);
    if (dot(d, c) < cos(w.z * 2.2)) continue;
    vec2 q = rot(local(d, c), uWonderB[i].z) / w.z;
    vec3 wc;
    if (w.w < 0.5) wc = boomerang(q, uWonderB[i].y);
    else if (w.w < 1.5) wc = pulsar(q, uWonderB[i].y);
    else {
      wc = enceladus(q * 3.0, uWonderB[i].y, uWonderB[i].z);
      if (dot(q, q) * 9.0 < 1.0) col *= 1.0 - a; // the moon hides what is behind it
    }
    col += wc * a;
  }
  for (int i = 0; i < 2; i++) col += comet(az, el, uComet[i], uCometT[i]);
  for (int i = 0; i < 2; i++) col += grb(d, uGrb[i]);

  // falling stars: one now and then, a rain of them when it plays at full volume
  float rain = 0.025 + smoothstep(0.72, 1.0, uLevel) * 0.6;
  col += vec3(0.9, 0.95, 1.0) * meteors(vec2(x, y), rain) * 0.9;

  // space dust streaming past from the point ahead, with the speed
  vec2 vp = vec2(uCx, uYH);
  vec2 q = vec2(x, y) - vp;
  float ang = atan(q.y, q.x);
  float sector = floor((ang + PI) / (2.0 * PI) * 140.0);
  float seed = h11(sector * 1.37);
  float r = length(q) / uRes.y;
  float flow = fract(seed * 7.0 + uTravel * 0.0035 * (0.6 + seed));
  float rp = flow * flow * 1.3;
  float center = (sector + 0.5) / 140.0 * 2.0 * PI - PI;
  float aw = abs(mod(ang - center + PI, 2.0 * PI) - PI) * length(q);
  float streak = smoothstep(0.012 + rp * 0.05, 0.0, abs(r - rp)) * smoothstep(1.6 * px, 0.0, aw) * step(0.5, h11(sector * 3.1));
  col += vec3(0.8, 0.88, 1.0) * streak * clamp(uSpeed / 25.0, 0.0, 1.0) * 0.3 * smoothstep(0.0, 0.15, rp);

  float a = mask * uActive;
  gl_FragColor = vec4(min(col, vec3(1.5)) * a, a);
}`;

interface Planet { az: number; el: number; rad: number; kind: number; seed: number; tilt: number; light: number; born: number; life: number; drift: number }
interface Comet { az: number; el: number; daz: number; del: number; born: number; dur: number; len: number }
interface Wonder { az: number; el: number; size: number; kind: number; seed: number; angle: number; born: number; life: number; drift: number }
interface Grb { az: number; el: number; born: number; intensity: number }

/** The state the sky is drawn from, set from drive.ts every frame. */
export const space = {
  active: 0,
  beat: 0,
  /** bass, mids, highs 0..1 */
  bands: [0, 0, 0] as number[],
  /** how loud it plays, 0..1 */
  level: 0,
  speed: 0,
  travel: 0,
  bearing: 0,
  horizonY: 0,
  centerX: 0,
  focal: 1,
};

const planets: Planet[] = [];
const comets: Comet[] = [];
const wonders: Wonder[] = [];
const grbs: Grb[] = [];
(window as any).__space = { space, planets, comets, wonders, grbs }; // DevTools
let nextPlanetM = 400;
let nextWonderM = 0;
let nextWonderAt = 0;
let nextCometAt = 0;
let lastT = 0;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
/** A place in the sky a little off the way ahead (rad), on a random side. */
function ahead(minOff: number, maxOff: number): { az: number; side: number } {
  const side = Math.random() < 0.5 ? -1 : 1;
  return { az: (space.bearing * Math.PI) / 180 + side * rnd(minOff, maxOff), side };
}
/** How far it is from the way ahead (rad, 0..PI). */
function offView(az: number): number {
  return Math.abs((((az - (space.bearing * Math.PI) / 180 + Math.PI * 3) % (Math.PI * 2))) - Math.PI);
}

/** Per frame: new planets and wonders with the distance driven (and time), comets and bursts with time. */
export function stepSpace(now: number, driven: number): void {
  const t = now / 1000;
  const dt = lastT ? Math.min(0.1, t - lastT) : 1 / 60;
  lastT = t;
  space.travel += driven;
  // only once space is well in (and the camera has settled): what spawns, spawns ahead
  if (space.active < 0.3) {
    nextPlanetM = space.travel + 30;
    nextWonderM = space.travel + 250;
    nextWonderAt = t + rnd(12, 25);
    return;
  }
  // a planet just after space opens, then every 0.5-1.4 km, up to three in the sky at once
  if (space.travel > nextPlanetM) {
    nextPlanetM = space.travel + rnd(500, 1400);
    if (planets.length < 3) {
      const { az, side } = ahead(0.06, 0.28);
      planets.push({
        az, el: rnd(0.05, 0.21),
        rad: 0.01 + Math.random() * Math.random() * 0.045,
        kind: Math.floor(Math.random() * 5),
        seed: Math.random(), tilt: rnd(0.18, 0.43), light: Math.random() * Math.PI * 2,
        born: t, life: rnd(70, 150),
        drift: side * rnd(0.00018, 0.0005),
      });
    }
  }
  for (let i = planets.length - 1; i >= 0; i--) {
    const p = planets[i];
    // passing it: it slides outward, away from the way ahead, as the car drives on
    p.az += p.drift * driven;
    // left behind by a turn (or its time is up): it goes, and the next one comes up ahead sooner
    if (t - p.born > p.life || offView(p.az) > 1.3) {
      planets.splice(i, 1);
      nextPlanetM = Math.min(nextPlanetM, space.travel + rnd(150, 400));
    }
  }
  // a wonder every 0.7-1.6 km or 40-90 s, whichever comes first; two at most
  if ((space.travel > nextWonderM || t > nextWonderAt) && wonders.length < 2) {
    nextWonderM = space.travel + rnd(700, 1600);
    nextWonderAt = t + rnd(40, 90);
    const have = new Set(wonders.map((w) => w.kind));
    const kinds = [0, 1, 2, 3].filter((k) => !have.has(k));
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const { az, side } = ahead(0.08, 0.3);
    const size = kind === 0 ? rnd(0.06, 0.09) : kind === 1 ? rnd(0.05, 0.08) : kind === 2 ? rnd(0.05, 0.08) : rnd(0.035, 0.05);
    wonders.push({
      az, el: rnd(0.07, 0.2), size, kind, seed: Math.random(),
      angle: kind === 3 ? 0 : rnd(-0.6, 0.6), born: t, life: rnd(60, 120), drift: side * rnd(0.00015, 0.0004),
    });
  }
  for (let i = wonders.length - 1; i >= 0; i--) {
    const w = wonders[i];
    w.az += w.drift * driven;
    if (t - w.born > w.life || offView(w.az) > 1.3) {
      wonders.splice(i, 1);
      nextWonderAt = Math.min(nextWonderAt, t + rnd(10, 25));
    }
  }
  if (!nextCometAt) nextCometAt = t + rnd(8, 20);
  if (t > nextCometAt && comets.length < 2) {
    nextCometAt = t + rnd(20, 55) * (1.2 - space.level * 0.6);
    const a = Math.random() * Math.PI * 2;
    comets.push({
      az: (space.bearing * Math.PI) / 180 + (Math.random() - 0.5) * 1.1,
      el: rnd(0.12, 0.42),
      daz: Math.cos(a), del: -Math.abs(Math.sin(a)) * 0.6 - 0.2,
      born: t, dur: rnd(2.5, 6), len: rnd(0.06, 0.18),
    });
  }
  for (let i = comets.length - 1; i >= 0; i--) if (t - comets[i].born > comets[i].dur) comets.splice(i, 1);
  // gamma-ray bursts: none when it plays softly; the louder, the more often and the brighter
  const loud = Math.max(0, (space.level - 0.45) / 0.55);
  if (loud > 0 && grbs.length < 2 && Math.random() < dt * loud * loud * 0.18 * (1 + space.beat)) {
    const { az } = ahead(0, 0.4);
    grbs.push({ az, el: rnd(0.06, 0.26), born: t, intensity: 0.35 + 0.65 * space.level });
  }
  for (let i = grbs.length - 1; i >= 0; i--) if (t - grbs[i].born > 9) grbs.splice(i, 1);
}

let prog: WebGLProgram | null = null;
let buf: WebGLBuffer | null = null;
const loc: Record<string, WebGLUniformLocation | null> = {};
const UNIFORMS = ['uRes', 'uFocal', 'uYH', 'uCx', 'uBearing', 'uTime', 'uActive', 'uBeat', 'uBands', 'uLevel', 'uSpeed', 'uTravel',
  'uPlanet', 'uPlanetB', 'uComet', 'uCometT', 'uWonder', 'uWonderB', 'uGrb'];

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
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error('[space] ' + gl.getProgramInfoLog(p));
    prog = p;
    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    for (const n of UNIFORMS) loc[n] = gl.getUniformLocation(p, n) ?? gl.getUniformLocation(p, n + '[0]');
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
    // the shader's clock and the spawned things share one time (seconds of the page)
    gl.uniform1f(loc.uTime, t);
    gl.uniform1f(loc.uActive, space.active);
    gl.uniform1f(loc.uBeat, space.beat);
    gl.uniform3f(loc.uBands, space.bands[0], space.bands[1], space.bands[2]);
    gl.uniform1f(loc.uLevel, space.level);
    gl.uniform1f(loc.uSpeed, space.speed);
    gl.uniform1f(loc.uTravel, space.travel % 100000);
    const pa = new Float32Array(12), pb = new Float32Array(12);
    planets.forEach((p, i) => {
      const age = t - p.born;
      const alpha = Math.min(1, age / 6) * Math.min(1, (p.life - age) / 8);
      pa.set([p.az, p.el, p.rad, p.kind], i * 4);
      pb.set([Math.max(0, alpha), p.seed, p.tilt, p.light], i * 4);
    });
    gl.uniform4fv(loc.uPlanet, pa);
    gl.uniform4fv(loc.uPlanetB, pb);
    const wa = new Float32Array(12), wb = new Float32Array(12);
    wonders.forEach((w, i) => {
      const age = t - w.born;
      const alpha = Math.min(1, age / 6) * Math.min(1, (w.life - age) / 8);
      wa.set([w.az, w.el, w.size, w.kind], i * 4);
      wb.set([Math.max(0, alpha), w.seed, w.angle, 0], i * 4);
    });
    gl.uniform4fv(loc.uWonder, wa);
    gl.uniform4fv(loc.uWonderB, wb);
    const ca = new Float32Array(8), ct = new Float32Array([-1, 0, -1, 0]);
    comets.forEach((c, i) => {
      const u = (t - c.born) / c.dur;
      const speed = 0.11; // rad per second along its path
      ca.set([c.az + c.daz * speed * (t - c.born), c.el + c.del * speed * (t - c.born), c.daz, c.del], i * 4);
      ct.set([u, c.len], i * 2);
    });
    gl.uniform4fv(loc.uComet, ca);
    gl.uniform2fv(loc.uCometT, ct);
    const ga = new Float32Array([0, 0, -1, 0, 0, 0, -1, 0]);
    grbs.forEach((g, i) => ga.set([g.az, g.el, t - g.born, g.intensity], i * 4));
    gl.uniform4fv(loc.uGrb, ga);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.STENCIL_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  },
};
