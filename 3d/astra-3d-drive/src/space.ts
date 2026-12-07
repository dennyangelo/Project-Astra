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
//   - Astra red through it all: red emission nebulae, stars in red halos, small red galaxies, red
//     sprites (the lightning high above thunderstorms) flashing on the beat over the horizon, two
//     red giants colliding, a blood moon in a lunar eclipse
//   - wonders of the deep sky now and then: a supernova blowing its shell out, a galaxy cluster
//     with its lensed arcs, a star nursery (dark pillars lit at their tops), a wormhole showing
//     another sky, a white dwarf in its planetary nebula, the Sun with its corona, a neutron star
//     with its disk and jets, a spiral galaxy, Andromeda with her two companions, a magnetar whose
//     field lines light up on the bass, a great glowing nebula, a drifting field of asteroids
//   - exoplanets: rocky, gas, ringed, ice, glass rain, lava, ocean, a hot Jupiter glowing on its
//     night side
//   - falling stars and space dust are not painted here: they fly through the scene (sceneLayers.ts)
//
// It moves with the camera (the sky turns as you turn), in the driving view and in every scene on
// the map. One full-screen shader in a map layer under the car (the car always stays on top).
import maplibregl from 'maplibre-gl';

// at the far plane: drawn behind everything the map has drawn (the depth test keeps the streets,
// the buildings and the car in front of space)
const VS = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 1.0, 1.0); }`;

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
uniform vec4 uPlanet[3];  // az, el, angular radius, kind (0 rock, 1 gas, 2 ringed, 3 ice, 4 glass rain, 5 lava, 6 ocean, 7 hot Jupiter)
uniform vec4 uPlanetB[3]; // alpha, seed, ring tilt, light angle
uniform vec4 uComet[2];   // az, el of the head, direction az, el
uniform vec2 uCometT[2];  // progress 0..1 (<0 off), length
uniform vec4 uWonder[3];  // az, el, size (rad), kind (see WONDERS in stepSpace)
uniform vec4 uWonderB[3]; // alpha, seed, angle, age s
uniform vec4 uGrb[2];     // az, el, age s (<0 off), intensity
uniform vec4 uSprite[3];  // az, height (rad), age s (<0 off), intensity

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
  // most white, many warm, some deep red (as on a long exposure through a red filter)
  vec3 tint = mix(vec3(1.0, 0.92, 0.88), vec3(1.0, 0.45, 0.38), smoothstep(0.35, 1.0, h.z));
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
  float glow = exp(-dist / (r * (3.0 + 7.0 * mag) * (0.8 + 0.5 * fx))) * 0.45 * mag * fx;
  vec3 sd = normalize(pos);
  vec2 q = rot(local(normalize(p), sd) - local(sd, sd), 0.35 + h.z * 0.5);
  float w = r * 0.45, L = r * (5.0 + 14.0 * mag) * (0.7 + 0.7 * fx);
  float spikes = (exp(-abs(q.x) / w) * exp(-abs(q.y) / L) + exp(-abs(q.y) / w) * exp(-abs(q.x) / L)) * 0.5 * mag * fx;
  // a white-hot core in a red halo
  vec3 halo = mix(vec3(1.0, 0.16, 0.10), vec3(1.0, 0.45, 0.35), h.z);
  return (vec3(1.0, 0.96, 0.94) * core + halo * (glow * 1.3 + spikes)) * tw * keep;
}

/** The colour of a planet's air, by its kind. */
vec3 atmoColor(float kind) {
  if (kind < 0.5) return vec3(0.95, 0.6, 0.38);                       // rocky: a dusty, thin one
  if (kind < 2.5) return vec3(0.95, 0.82, 0.6);                       // gas giants
  if (kind < 3.5 || (kind > 5.5 && kind < 6.5)) return vec3(0.4, 0.72, 1.0); // ice, ocean
  if (kind < 4.5) return vec3(0.35, 0.55, 1.0);                       // glass rain
  return vec3(1.0, 0.32, 0.1);                                        // lava, hot Jupiter
}

/**
 * The glow of its air round the disc, added over the sky (the stars stay seen through it): a thin
 * bright edge on its lit side and a wide faint haze, both breathing with the bass in Ad Astra.
 */
vec3 planetHalo(vec3 d, vec4 a, vec4 b) {
  if (b.x < 0.003) return vec3(0.0);
  vec3 c = dirOf(a.x, a.y);
  if (dot(d, c) < cos(a.z * 2.6)) return vec3(0.0);
  vec2 q = local(d, c) / a.z;
  float r = length(q);
  if (r < 1.0) return vec3(0.0);
  vec3 L = normalize(vec3(cos(b.w), sin(b.w) * 0.6, 0.7));
  float side = 0.3 + 0.7 * smoothstep(-0.3, 0.8, dot(q / r, normalize(L.xy)));
  float x = r - 1.0;
  float g = exp(-x / 0.06) * 0.7 + exp(-x / 0.35) * 0.16;
  return atmoColor(a.w) * g * side * (0.85 + 0.5 * uBeat) * b.x;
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
    vec3 emis = vec3(0.0);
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
    } else if (kind > 4.5 && kind < 5.5) { // a lava world: black crust, glowing seams, hotter on the bass
      float cr = fbm(vec3(q * 4.0, b.y * 13.0));
      float seams = smoothstep(0.05, 0.0, abs(cr - 0.5)) + smoothstep(0.78, 0.9, fbm(vec3(q * 9.0, b.y * 3.0))) * 0.6;
      base = mix(vec3(0.07, 0.05, 0.045), vec3(0.18, 0.12, 0.10), cr);
      emis = vec3(1.0, 0.28, 0.06) * seams * (0.7 + 0.6 * uBeat);
    } else if (kind > 5.5 && kind < 6.5) { // an ocean world: deep blue, white weather swirling over it
      float sea = fbm(vec3(q * 3.0, b.y * 9.0));
      base = mix(vec3(0.02, 0.10, 0.30), vec3(0.05, 0.25, 0.55), sea);
      float sw = fbm(vec3(rot(q, lat * 2.0) * 4.0 + vec2(uTime * 0.02, 0.0), b.y * 4.0));
      base = mix(base, vec3(0.95), smoothstep(0.5, 0.72, sw));
    } else if (kind > 6.5) { // a hot Jupiter: orange storms, its night side glowing dark red
      float band = sin(lat * 10.0 + fbm(vec3(q * 2.5, b.y * 5.0)) * 4.0);
      base = mix(vec3(0.55, 0.25, 0.10), vec3(0.85, 0.50, 0.25), 0.5 + 0.5 * band);
      emis = vec3(0.55, 0.06, 0.03) * (1.0 - smoothstep(0.0, 0.35, lit)) * (0.6 + 0.4 * band);
    } else {                 // the glass-rain world: deep cobalt, silicate rain blown sideways
      float swirl = fbm(vec3(q.x * 2.0 - uTime * 0.05, q.y * 5.0, b.y * 9.0));
      base = mix(vec3(0.03, 0.10, 0.42), vec3(0.10, 0.28, 0.75), swirl);
      float rain = noise(vec3(q.x * 4.0 - uTime * (2.2 + uBands.y * 3.0), q.y * 70.0, b.y * 5.0));
      rain = smoothstep(0.72, 0.95, rain) * (0.6 + 0.8 * uBands.z);
      base += vec3(0.75, 0.85, 1.0) * rain * 0.6;
    }
    // no two alike: each a little warmer or cooler, and finer detail over the large shapes
    base *= mix(vec3(1.06, 0.97, 0.9), vec3(0.9, 0.98, 1.08), fract(b.y * 7.13));
    base *= 0.86 + 0.28 * fbm(vec3(q * 11.0, b.y * 21.0));
    // a lit sphere: a soft day-night line (light bent round by its air), darker toward its edge
    lit = smoothstep(-0.12, 0.55, dot(n, L));
    base *= 0.6 + 0.4 * sqrt(n.z);
    float rim = pow(1.0 - n.z, 3.0);
    col = base * (0.02 + 1.08 * lit) + rim * atmoColor(kind) * 0.55 * (0.25 + lit) + emis;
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

// small far galaxies: red and amber ellipses among the stars
vec3 galaxies(vec3 d, float scale) {
  vec3 p = d * scale;
  vec3 c = floor(p);
  vec3 h = h33(c + 71.0);
  if (h.x > 0.05) return vec3(0.0);
  vec3 pos = c + 0.3 + 0.4 * h33(c + 5.0);
  vec3 sd = normalize(pos);
  vec2 q = rot(local(d, sd), h.y * PI) * uFocal;   // px
  float size = 2.0 + 7.0 * h.z * h.z;
  q.y *= 1.8 + 2.5 * h.y;
  float g = exp(-dot(q, q) / (size * size));
  float core = exp(-dot(q, q) / (size * size * 0.08));
  vec3 col = mix(vec3(1.0, 0.25, 0.12), vec3(1.0, 0.72, 0.30), h.y);
  return col * g * 0.55 + vec3(1.0, 0.9, 0.8) * core * 0.6;
}

// red sprites: the lightning high above thunderstorms, a red jellyfish of light over the horizon
// with blue tendrils hanging down, there and gone in a fraction of a second
vec3 sprite(float az, float el, vec4 s) {
  if (s.z < 0.0) return vec3(0.0);
  float dx = mod(az - s.x + PI, 2.0 * PI) - PI;
  vec2 p = vec2(dx * cos(el), el) / s.y;          // 0..1 up from the horizon
  if (abs(p.x) > 0.8 || p.y > 1.2) return vec3(0.0);
  float age = s.z;
  float on = exp(-age / 0.09) + 0.35 * exp(-age / 0.3) * step(0.5, fract(age * 23.0));
  float headY = 0.78;
  float head = exp(-pow(p.x / 0.16, 2.0) - pow((p.y - headY) / 0.09, 2.0));
  float crown = exp(-pow(p.x / 0.32, 2.0) - pow((p.y - headY - 0.12) / 0.06, 2.0)) * 0.5;
  float tendrils = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float x0 = (fi - 2.0) * 0.07 + 0.03 * sin(fi * 7.1 + s.w * 13.0);
    float depth = headY - p.y;                     // 0 at the head, growing down
    float xi = x0 * (1.0 + depth * 1.6) + 0.025 * sin(p.y * 40.0 + fi * 3.0);
    tendrils += exp(-pow((p.x - xi) / (0.012 + 0.01 * depth), 2.0)) * step(0.0, depth) * smoothstep(0.75, 0.2, depth);
  }
  vec3 red = vec3(1.0, 0.12, 0.10);
  vec3 col = red * (head * 1.4 + crown) + mix(red, vec3(0.35, 0.3, 1.0), smoothstep(0.1, 0.6, headY - p.y)) * tendrils * 0.9;
  return col * on * s.w;
}

// two red giants spiralling into each other: swollen red stars, a bridge of glowing gas between
// them, the shell they throw off; the bass makes the bridge flare
vec3 giants(vec2 q, float seed) {
  float a = uTime * 0.25 + seed * 6.0;
  vec2 c1 = vec2(cos(a), sin(a) * 0.45) * 0.32;
  vec2 c2 = -c1 * 0.8;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 c = i == 0 ? c1 : c2;
    float R = i == 0 ? 0.22 : 0.17;
    vec2 u = (q - c) / R;
    float r2 = dot(u, u);
    if (r2 < 1.0) {
      float limb = pow(1.0 - r2, 0.35);
      float gran = 0.75 + 0.25 * noise(vec3(u * 6.0, uTime * 0.3 + float(i) * 5.0));
      col = vec3(1.0, 0.32, 0.12) * limb * gran * 1.3 + vec3(1.0, 0.75, 0.4) * pow(limb, 6.0) * 0.4;
    }
    col += vec3(1.0, 0.12, 0.06) * exp(-sqrt(r2) * 2.2) * 0.35;
  }
  // the bridge and the spiral of gas they shed
  vec2 ab = c2 - c1;
  float h = clamp(dot(q - c1, ab) / dot(ab, ab), 0.0, 1.0);
  float bridge = exp(-pow(length(q - c1 - ab * h) / 0.05, 2.0));
  float ang = atan(q.y, q.x), rr = length(q);
  float spiral = exp(-pow(fract((ang + rr * 9.0 - a * 2.0) / PI) - 0.5, 2.0) / 0.01) * smoothstep(0.9, 0.3, rr) * smoothstep(0.2, 0.4, rr);
  col += vec3(1.0, 0.25, 0.1) * (bridge * (0.9 + 1.2 * uBeat) + spiral * 0.35 * fbm(vec3(q * 4.0, seed)));
  return col;
}

// the blood moon: the full moon in the Earth's shadow, copper red, a sliver of light on its edge
vec3 bloodMoon(vec2 q, float seed) {
  float r2 = dot(q, q);
  vec3 col = vec3(0.0);
  if (r2 < 1.0) {
    vec3 n = vec3(q, sqrt(1.0 - r2));
    float maria = fbm(vec3(q * 2.6, seed * 4.0));
    vec3 base = mix(vec3(0.42, 0.10, 0.04), vec3(0.75, 0.24, 0.08), smoothstep(0.35, 0.65, maria));
    float umbra = smoothstep(-0.6, 0.9, q.x + q.y * 0.3);        // darker towards the shadow's centre
    col = base * (0.35 + 0.65 * umbra) * (0.55 + 0.45 * n.z);
    col += vec3(1.0, 0.7, 0.5) * smoothstep(0.82, 1.0, q.x * 0.9 + q.y * 0.4) * 0.35;  // the penumbra's edge
    col *= smoothstep(1.0, 0.96, sqrt(r2));
  }
  col += vec3(0.8, 0.12, 0.05) * exp(-max(0.0, sqrt(r2) - 1.0) * 6.0) * 0.18;
  return col;
}

// a supernova: a star blown apart; a blinding flash with spikes, then its shell of gas expanding,
// torn into filaments, the debris glowing inside
vec3 supernova(vec2 q, float seed, float age) {
  float r = length(q);
  float flash = exp(-age / 1.8);
  float R = 0.2 + 0.6 * (1.0 - exp(-age / 30.0));
  float fil = fbm(vec3(q * 7.0, seed * 5.0));
  float shell = exp(-pow((r - R * (0.9 + 0.2 * fil)) / (0.04 + 0.05 * fil), 2.0));
  vec3 col = mix(vec3(1.0, 0.3, 0.15), vec3(0.45, 0.75, 1.0), smoothstep(0.35, 0.75, fil)) * shell * (0.5 + 0.9 * fil);
  col += vec3(1.0, 0.45, 0.25) * exp(-r / (R * 0.55)) * fbm(vec3(q * 4.0, seed)) * 0.3;
  col += vec3(1.0, 0.97, 0.92) * (exp(-r * r / 0.0012) * (1.0 + 5.0 * flash) + exp(-r / 0.25) * 1.4 * flash);
  col += vec3(1.0, 0.95, 0.9) * flash * (exp(-abs(q.x) / 0.006) * exp(-abs(q.y) / 0.6) + exp(-abs(q.y) / 0.006) * exp(-abs(q.x) / 0.6)) * 1.3;
  return col * (1.0 + 0.4 * uBands.y);
}

// a galaxy cluster: a giant elliptical in the heart of a swarm of galaxies, and the thin blue arcs
// of galaxies far behind, bent round the cluster's mass
vec3 cluster(vec2 q, float seed) {
  vec3 col = vec3(1.0, 0.85, 0.65) * (exp(-length(q * vec2(1.0, 1.4)) / 0.05) * 0.9 + exp(-dot(q, q) / 0.15) * 0.07);
  for (int i = 0; i < 22; i++) {
    float fi = float(i);
    vec2 c = (vec2(h11(fi * 3.1 + seed * 17.0), h11(fi * 7.7 + seed * 5.0)) - 0.5) * 1.5;
    c *= 0.35 + 0.65 * h11(fi * 1.3 + seed);
    float sz = 0.008 + 0.03 * pow(h11(fi * 5.3 + seed * 3.0), 3.0);
    vec2 p = rot(q - c, h11(fi * 2.9) * PI);
    p.y *= 1.0 + 2.0 * h11(fi * 9.1);
    col += mix(vec3(1.0, 0.8, 0.6), vec3(0.75, 0.82, 1.0), step(0.6, h11(fi * 4.4 + seed))) * exp(-dot(p, p) / (sz * sz)) * 0.8;
  }
  float r = length(q), ang = atan(q.y, q.x);
  col += vec3(0.6, 0.75, 1.0) * exp(-pow((r - 0.42) / 0.012, 2.0)) * smoothstep(0.7, 0.95, sin(ang * 3.0 + seed * 9.0)) * 0.7;
  col += vec3(0.6, 0.75, 1.0) * exp(-pow((r - 0.6) / 0.01, 2.0)) * smoothstep(0.85, 0.98, sin(ang * 2.0 + seed * 4.0)) * 0.5;
  return col;
}

// a star nursery: teal and gold gas lit by young stars, dark pillars of dust rising into it with
// their tops lit, the new stars bright in it
vec3 nursery(vec2 q, float seed) {
  float n1 = fbm(vec3(q * 2.5, seed * 3.0)), n2 = fbm(vec3(q * 6.0 + 3.0, seed));
  float cloud = smoothstep(0.25, 0.75, n1) * exp(-dot(q, q) * 1.4);
  vec3 gas = mix(vec3(0.12, 0.5, 0.52), vec3(0.95, 0.62, 0.32), smoothstep(0.35, 0.75, n2)) * cloud;
  float pill = 0.0, rim = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float x0 = (fi - 1.0) * 0.3 + 0.05 * sin(seed * 10.0 + fi);
    float top = 0.0 + 0.3 * h11(fi * 3.3 + seed * 7.0);
    float wy = (0.06 + 0.04 * h11(fi * 5.1 + seed)) * (1.0 + (top - q.y) * 0.7);
    float dx = q.x - x0 - 0.04 * sin(q.y * 9.0 + fi) + (fbm(vec3(q * 9.0, fi)) - 0.5) * 0.07;
    float body = smoothstep(wy, wy * 0.6, abs(dx)) * smoothstep(top + 0.03, top - 0.03, q.y + (fbm(vec3(q * 12.0, fi + 4.0)) - 0.5) * 0.08);
    pill = max(pill, body);
    rim += body * smoothstep(top - 0.1, top, q.y);
  }
  vec3 col = gas * (1.0 - 0.9 * pill) + vec3(1.0, 0.72, 0.45) * clamp(rim, 0.0, 1.0) * 0.5 * cloud;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = (vec2(h11(fi * 6.1 + seed * 9.0), h11(fi * 2.7 + seed * 13.0)) - 0.5) * 1.1;
    col += vec3(0.88, 0.93, 1.0) * exp(-dot(q - c, q - c) / 0.00012) * (1.2 + 0.8 * uBands.z);
  }
  return col * (1.0 + 0.35 * uBands.y);
}

// a wormhole: a sphere through which another sky shows, its stars and nebula wrapped round the
// throat, a ring of light at its edge
vec4 wormhole(vec2 q, float seed) {
  float r = length(q);
  vec3 col = vec3(0.0);
  float cover = 0.0;
  if (r < 1.0) {
    vec2 w = rot(q / max(0.12, r) * 0.7, uTime * 0.05 + r * 2.5);
    vec3 dd = normalize(vec3(w, 1.4));
    vec3 other = stars(dd, 45.0, 0.3, 1.4, 1.3) + stars(dd, 120.0, 0.2, 1.0, 0.7);
    float neb = fbm(vec3(w * 1.5, seed * 9.0));
    other += mix(vec3(0.1, 0.3, 0.95), vec3(0.75, 0.2, 0.9), neb) * smoothstep(0.4, 0.8, neb) * 0.6;
    col = other * smoothstep(0.0, 0.25, r);
    cover = smoothstep(1.0, 0.94, r);
  }
  col += vec3(0.75, 0.85, 1.0) * exp(-pow((r - 1.0) / 0.03, 2.0)) * (0.8 + 0.6 * uBeat);
  col += vec3(0.5, 0.6, 1.0) * exp(-max(0.0, r - 1.0) * 6.0) * 0.12;
  return vec4(col, cover);
}

// a white dwarf in the nebula it threw off: a red and teal ring of gas with knots on its inner
// edge, the tiny blue-white star in the middle
vec3 dwarf(vec2 q, float seed) {
  float r = length(q);
  float n = fbm(vec3(q * 5.0, seed * 4.0));
  float ring = exp(-pow((r - 0.45 - 0.05 * n) / 0.12, 2.0));
  vec3 col = mix(vec3(0.9, 0.22, 0.14), vec3(0.25, 0.75, 0.85), smoothstep(0.5, 0.28, r)) * ring * (0.45 + 0.8 * n);
  col += vec3(0.2, 0.55, 0.8) * exp(-r * r / 0.08) * 0.25 * n;
  col += vec3(1.0, 0.5, 0.3) * smoothstep(0.78, 0.95, noise(vec3(q * 30.0, seed))) * ring * 0.4;
  col += vec3(0.85, 0.92, 1.0) * (exp(-r * r / 0.0004) * 2.0 + exp(-r / 0.05) * 0.2) * (1.0 + 0.8 * uBands.z);
  return col;
}

// the Sun: a bright disk darker at its limb, granulation and spots, the corona's streamers, red
// prominences on the edge, its glare
vec4 sun(vec2 q, float seed) {
  float r = length(q);
  float R = 0.3;
  vec3 col = vec3(0.0);
  float cover = 0.0;
  if (r < R) {
    float mu = sqrt(1.0 - r * r / (R * R));
    float gran = 0.9 + 0.1 * noise(vec3(q * 90.0, uTime * 0.3));
    float spots = smoothstep(0.72, 0.8, fbm(vec3(q * 9.0, seed * 3.0)));
    col = vec3(1.0, 0.8, 0.52) * pow(mu, 0.55) * gran * (1.0 - 0.7 * spots) * 2.4;
    cover = smoothstep(R, R * 0.97, r);
  }
  float ang = atan(q.y, q.x);
  float streamers = 0.55 + 0.45 * fbm(vec3(cos(ang) * 3.0, sin(ang) * 3.0, seed + r * 2.0));
  col += vec3(1.0, 0.78, 0.5) * exp(-max(0.0, r - R) / 0.1) * 0.6 * streamers * step(R * 0.98, r);
  float prom = smoothstep(0.62, 0.88, fbm(vec3(cos(ang) * 6.0, sin(ang) * 6.0, uTime * 0.05 + seed * 7.0)));
  col += vec3(1.0, 0.22, 0.1) * prom * exp(-pow((r - R * 1.06) / 0.022, 2.0)) * 1.3;
  col += vec3(1.0, 0.82, 0.6) * exp(-r / 0.55) * 0.22 * (1.0 + 0.5 * uBeat);
  return vec4(col, cover);
}

// a neutron star feeding on a companion: a tilted disk of hot gas swirling into it, jets out of
// its poles flickering with the highs
vec3 neutron(vec2 q, float seed) {
  float r = length(q);
  vec2 dq = rot(q, 0.4 + seed);
  vec2 e = vec2(dq.x, dq.y / 0.28);
  float er = length(e);
  float disk = smoothstep(0.06, 0.1, er) * smoothstep(0.85, 0.35, er);
  float swirl = 0.6 + 0.4 * sin(atan(e.y, e.x) * 3.0 - uTime * 4.0 + er * 20.0);
  vec3 col = mix(vec3(1.0, 0.5, 0.22), vec3(0.7, 0.8, 1.0), smoothstep(0.5, 0.1, er)) * disk * swirl * 0.9;
  float along = abs(dq.y), side = abs(dq.x);
  col += vec3(0.55, 0.7, 1.0) * exp(-pow(side / (0.01 + 0.06 * along), 2.0)) * exp(-along * 1.6) * (0.5 + 0.9 * uBands.z);
  col += vec3(0.85, 0.92, 1.0) * exp(-r * r / 0.0006) * 2.5;
  return col;
}

// a spiral galaxy: two arms winding out of a golden bulge, blue with young stars, pink knots of
// star birth, dark dust along their inner edges; [tilt] squashes it as seen at an angle
vec3 spiral(vec2 q, float seed, float tilt) {
  vec2 p = vec2(q.x, q.y / tilt);
  float r = length(p);
  float ang = atan(p.y, p.x);
  float wind = ang - log(max(r, 0.02)) * 2.3 + seed * 6.0;
  float arms = pow(0.5 + 0.5 * cos(2.0 * wind), 2.5);
  float lanes = pow(0.5 + 0.5 * cos(2.0 * wind + 0.7), 6.0);
  float disk = exp(-r / 0.26);
  float knots = smoothstep(0.75, 0.95, noise(vec3(p * 25.0, seed * 7.0)));
  float clumps = 0.75 + 0.5 * fbm(vec3(p * 8.0, seed));
  vec3 col = vec3(0.62, 0.72, 1.0) * arms * disk * clumps * 1.2 + vec3(1.0, 0.35, 0.5) * knots * arms * disk * 1.4;
  col *= 1.0 - 0.6 * lanes * smoothstep(0.03, 0.12, r);
  col += vec3(1.0, 0.86, 0.6) * (exp(-r * r / 0.005) * 1.2 + exp(-r / 0.07) * 0.35);
  col += vec3(0.75, 0.8, 1.0) * disk * 0.08;
  return col * (1.0 + 0.3 * uBands.y);
}

// Andromeda: a great spiral seen nearly edge on, dusty rings, with M32 and M110 beside her
vec3 andromeda(vec2 q, float seed) {
  vec2 p = rot(q, 0.62);
  vec3 col = spiral(p * 1.1, seed, 0.3);
  float ringDust = smoothstep(0.6, 0.95, sin(length(vec2(p.x, p.y / 0.3)) * 26.0)) * exp(-length(vec2(p.x, p.y / 0.3)) / 0.5);
  col *= 1.0 - 0.45 * ringDust;
  col += vec3(1.0, 0.9, 0.75) * exp(-length((q - vec2(0.1, 0.12)) * vec2(1.0, 1.2)) / 0.016) * 0.7;
  col += vec3(0.95, 0.9, 0.85) * exp(-length(rot(q - vec2(-0.22, -0.32), 0.3) * vec2(1.0, 1.8)) / 0.05) * 0.35;
  return col;
}

// a magnetar: a tiny star with the strongest magnetic field there is, its field lines lighting up
// in waves running outward on the bass, a starquake flare on a hard kick
vec3 magnetar(vec2 q, float seed) {
  float r = length(q);
  vec3 col = vec3(0.8, 0.85, 1.0) * (exp(-r * r / 0.0008) * 2.2 + exp(-r / 0.06) * 0.3);
  vec2 a = rot(q, seed * 2.0);
  float s = a.x / max(r, 1e-4);
  float L = r / max(0.0004, s * s);
  float wave = fract(log(max(L, 0.001)) * 2.2 - uTime * 0.6);
  float lines = exp(-pow((wave - 0.5) / 0.07, 2.0)) * smoothstep(1.1, 0.2, L) * smoothstep(0.02, 0.07, r);
  col += vec3(0.62, 0.45, 1.0) * lines * (0.3 + 1.2 * uBeat);
  col += vec3(0.9, 0.8, 1.0) * exp(-r / 0.22) * pow(uBeat, 3.0) * 0.6;
  return col;
}

// a great nebula: pink hydrogen and teal oxygen, dark dust across it, hot young stars at its heart
vec3 nebulaBig(vec2 q, float seed) {
  float n = fbm(vec3(q * 2.2, seed * 5.0)), m = fbm(vec3(q * 4.5 + 7.0, seed * 2.0)), f = fbm(vec3(q * 9.0, seed));
  float body = smoothstep(0.3, 0.75, n) * exp(-dot(q, q) * 1.2);
  vec3 col = mix(vec3(0.95, 0.22, 0.42), vec3(0.28, 0.72, 0.78), smoothstep(0.4, 0.7, m)) * body * (0.5 + 0.9 * f);
  col += vec3(1.0, 0.6, 0.5) * pow(body, 3.0) * 0.4;
  col *= 1.0 - 0.7 * smoothstep(0.55, 0.75, fbm(vec3(q * 3.5 + 2.0, seed * 8.0)));
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 c = vec2(h11(fi * 1.7 + seed) - 0.5, h11(fi * 4.3 + seed) - 0.5) * 0.12;
    col += vec3(0.85, 0.9, 1.0) * exp(-dot(q - c, q - c) / 0.00012) * 1.5;
  }
  return col * (1.0 + 0.45 * uBands.y + 0.2 * uBeat);
}

// a field of asteroids: lumpy cratered rocks, lit from one side, tumbling slowly as they drift by
vec4 asteroids(vec2 q, float seed, float light) {
  vec3 col = vec3(0.0);
  float cover = 0.0;
  vec3 Ld = normalize(vec3(cos(light), sin(light) * 0.5, 0.6));
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 c = (vec2(h11(fi * 3.7 + seed * 11.0), h11(fi * 8.3 + seed * 3.0)) - 0.5) * 1.6;
    c = mod(c + vec2(0.035, -0.012) * uTime * (0.4 + h11(fi + seed)) + 0.8, 1.6) - 0.8;
    float R = 0.03 + 0.1 * pow(h11(fi * 5.9 + seed), 2.0);
    vec2 p = rot(q - c, uTime * (0.08 + 0.3 * h11(fi * 2.2))) / R;
    if (dot(p, p) > 1.8) continue;
    float ang = atan(p.y, p.x);
    float lump = 1.0 + 0.36 * (noise(vec3(cos(ang) * 1.5, sin(ang) * 1.5, fi * 7.0 + seed)) - 0.5);
    float rr = length(p) / lump;
    if (rr < 1.0) {
      float cr = noise(vec3(p * 4.0, fi * 3.0 + seed));
      vec3 n = normalize(vec3(p / lump, sqrt(max(0.0, 1.0 - rr * rr))) + (vec3(cr) - 0.5) * 0.6);
      float lit = clamp(dot(n, Ld), 0.0, 1.0);
      vec3 rock = mix(vec3(0.3, 0.28, 0.26), vec3(0.55, 0.48, 0.42), cr);
      col = rock * (0.02 + 1.1 * lit);
      cover = smoothstep(1.0, 0.9, rr);
    }
  }
  return vec4(col, cover);
}

// a quasar: a black hole's furnace outshining its whole galaxy: a blinding point with spikes, two
// thin jets with knots running out of it (on the highs), radio lobes where they end
vec3 quasar(vec2 q, float seed) {
  float r = length(q);
  vec2 a = rot(q, seed * 3.0);
  vec3 col = vec3(0.9, 0.95, 1.0) * (exp(-r * r / 0.0003) * 3.0 + exp(-r / 0.04) * 0.35);
  col += vec3(0.8, 0.88, 1.0) * (exp(-abs(q.x) / 0.004) + exp(-abs(q.y) / 0.004)) * exp(-r / 0.1) * 0.45;
  float along = abs(a.y), side = abs(a.x);
  float jet = exp(-pow(side / (0.006 + 0.025 * along), 2.0)) * exp(-along * 1.5) * smoothstep(0.02, 0.06, along) * step(along, 0.75);
  float knots = 0.5 + 0.8 * smoothstep(0.55, 0.9, noise(vec3(along * 16.0 - uTime * 0.7, seed * 9.0, 0.0)));
  col += vec3(0.45, 0.62, 1.0) * jet * knots * (0.7 + 0.9 * uBands.z);
  vec2 l = vec2(a.x, along - 0.78);
  float lobe = smoothstep(0.35, 0.75, fbm(vec3(l * 7.0, seed * 4.0 + sign(a.y)))) * exp(-dot(l, l) / 0.012);
  col += vec3(0.65, 0.35, 0.95) * lobe * 0.8;
  col += vec3(1.0, 0.85, 0.65) * exp(-length(vec2(a.x * 1.8, a.y)) / 0.1) * 0.22;
  return col;
}

// a gravitational lens: a golden galaxy so heavy it bends the light of a blue one far behind it
// into a ring round itself, brighter in arcs, with two images of the far galaxy's heart
vec3 lens(vec2 q, float seed) {
  float r = length(q), ang = atan(q.y, q.x);
  vec3 col = vec3(1.0, 0.82, 0.55) * (exp(-r / 0.06) * 0.8 + exp(-r * r / 0.0012) * 0.9);
  float arc = exp(-pow((r - 0.45) / 0.024, 2.0));
  float bright = 0.3 + 0.7 * pow(0.5 + 0.5 * cos(ang - seed * 6.28), 2.0);
  float clump = 0.55 + 0.7 * noise(vec3(cos(ang) * 5.0, sin(ang) * 5.0, seed * 5.0));
  col += vec3(0.45, 0.65, 1.0) * arc * bright * clump * 1.5;
  for (int i = 0; i < 2; i++) {
    float ai = seed * 6.28 + float(i) * PI;
    vec2 c = vec2(cos(ai), sin(ai)) * 0.45;
    col += vec3(0.7, 0.85, 1.0) * exp(-dot(q - c, q - c) / 0.0006) * (i == 0 ? 1.3 : 0.6);
  }
  return col * (1.0 + 0.25 * uBands.y);
}

// two stars round each other: a swollen orange giant losing a stream of gas to a small white-hot
// star, which swirls it into a little disk
vec3 binaryStar(vec2 q, float seed) {
  float ph = uTime * 0.12 + seed * 6.28;
  vec2 o = vec2(cos(ph), sin(ph) * 0.35);
  vec2 A = -o * 0.2, B = o * 0.4;
  float ra = length(q - A), rb = length(q - B);
  float surf = 0.8 + 0.35 * noise(vec3((q - A) * 30.0, uTime * 0.2));
  vec3 col = vec3(1.0, 0.52, 0.26) * (smoothstep(0.17, 0.155, ra) * surf * 1.3 * (0.6 + 0.4 * sqrt(max(0.0, 1.0 - ra * ra / 0.029))) + exp(-ra / 0.1) * 0.25);
  col += vec3(0.82, 0.9, 1.0) * (exp(-rb * rb / 0.0004) * 2.5 + exp(-rb / 0.04) * 0.3) * (1.0 + 0.6 * uBands.z);
  vec2 e = q - B; e.y /= 0.35;
  float er = length(e);
  col += vec3(0.7, 0.8, 1.0) * smoothstep(0.02, 0.04, er) * smoothstep(0.12, 0.05, er) * (0.5 + 0.3 * sin(atan(e.y, e.x) * 2.0 - uTime * 3.0));
  vec2 ab = B - A;
  float L = length(ab);
  vec2 dir = ab / L, nrm = vec2(-dir.y, dir.x);
  float t = clamp(dot(q - A, dir) / L, 0.0, 1.0);
  vec2 path = A + ab * t + nrm * sin(t * PI) * 0.07;
  float dd = length(q - path);
  col += vec3(1.0, 0.6, 0.4) * exp(-pow(dd / (0.012 + 0.02 * (1.0 - t)), 2.0)) * smoothstep(0.35, 0.5, t) * smoothstep(1.0, 0.85, t) * 0.7 * (0.7 + 0.3 * sin(t * 30.0 - uTime * 3.0));
  return col;
}

// pillars of creation: dark columns of dust standing in a glowing cloud, their edges lit by the
// young stars above, a few new stars breaking out of their tips
vec4 pillars(vec2 q, float seed) {
  float m = smoothstep(1.0, 0.55, length(q * vec2(1.0, 0.8)));
  float n = fbm(vec3(q * 2.5, seed * 3.0));
  vec3 bg = mix(vec3(0.22, 0.55, 0.6), vec3(0.95, 0.68, 0.32), smoothstep(-0.4, 0.6, q.y + 0.4 * (n - 0.5)));
  float glow = smoothstep(0.2, 0.75, n) * m;
  vec3 col = bg * glow * 0.75;
  float dens = 0.0, rim = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float x0 = (fi - 1.0) * 0.3 + (h11(fi + seed * 7.0) - 0.5) * 0.1;
    float top = 0.1 + 0.4 * h11(fi * 3.1 + seed);
    float wd = (0.06 + 0.04 * h11(fi * 5.3 + seed)) * (1.0 + 0.7 * clamp(top - q.y, 0.0, 1.0)) * (0.8 + 0.4 * noise(vec3(q.y * 9.0, fi, seed)));
    float xd = abs(q.x - x0 - 0.05 * sin(q.y * 4.0 + fi));
    vec2 tip = vec2(xd / wd, (q.y - top) / wd);
    float body = smoothstep(1.0, 0.7, xd / wd) * step(q.y, top) + smoothstep(1.0, 0.7, length(tip)) * step(top, q.y);
    body *= smoothstep(-1.0, -0.6, q.y);
    dens = max(dens, body);
    rim = max(rim, body * (1.0 - body) * 4.0 * smoothstep(top - 0.4, top + 0.05, q.y));
  }
  dens *= m;
  col = col * (1.0 - dens) + vec3(0.04, 0.025, 0.02) * dens + vec3(1.0, 0.75, 0.5) * rim * m * 0.9;
  col += vec3(0.9, 0.95, 1.0) * smoothstep(0.93, 1.0, noise(vec3(q * 40.0, seed))) * m * 1.2;
  return vec4(col * (1.0 + 0.3 * uBands.y), dens * 0.9);
}

// a globular cluster: hundreds of thousands of old stars packed into a ball, golden, a few blue
// stragglers, twinkling on the highs
vec3 globular(vec2 q, float seed) {
  float r = length(q);
  vec3 col = vec3(1.0, 0.86, 0.66) * (exp(-r / 0.13) * 0.8 + exp(-r * r / 0.004) * 0.9);
  vec2 g = q * 26.0;
  vec2 id = floor(g), f = fract(g) - 0.5;
  vec3 h = h33(vec3(id, seed * 50.0));
  float dens = exp(-r * r / 0.18);
  vec2 off = f - (h.yz - 0.5) * 0.6;
  float s = step(1.0 - dens, h.x) * exp(-dot(off, off) / 0.02) * 1.6;
  vec3 tint = mix(vec3(1.0, 0.75, 0.48), vec3(0.72, 0.84, 1.0), step(0.88, h.y));
  col += tint * s * (0.5 + 0.9 * h.z) * (0.85 + 0.15 * sin(uTime * 3.0 + h.x * 40.0) + 0.5 * uBands.z);
  return col;
}

// a total eclipse: the Moon's black disk over the Sun, the pearly corona streaming out longest
// along the equator, red prominences on the rim, the diamond ring where the last light gets through
vec4 eclipse(vec2 q, float seed) {
  float r = length(q), R = 0.22, ang = atan(q.y, q.x);
  float str = 0.5 + 0.5 * fbm(vec3(cos(ang) * 4.0, sin(ang) * 4.0, seed * 3.0 + r * 1.5));
  float reach = 0.05 + 0.1 * abs(cos(ang)) * str;
  vec3 col = vec3(0.86, 0.9, 1.0) * exp(-max(0.0, r - R) / reach) * step(R, r) * (0.5 + 0.6 * str);
  col += vec3(1.0, 0.22, 0.3) * exp(-pow((r - R) / 0.007, 2.0)) * smoothstep(0.45, 0.85, noise(vec3(cos(ang) * 8.0, sin(ang) * 8.0, seed * 5.0))) * 1.4;
  vec2 bead = R * vec2(cos(seed * 6.28 + 0.8), sin(seed * 6.28 + 0.8));
  vec2 db = q - bead;
  float d2 = dot(db, db);
  col += vec3(1.0, 0.97, 0.9) * (exp(-d2 / 0.00025) * 3.0 + exp(-sqrt(d2) / 0.05) * 0.35);
  col += vec3(1.0, 0.95, 0.9) * (exp(-abs(db.x) / 0.003) + exp(-abs(db.y) / 0.003)) * exp(-sqrt(d2) / 0.08) * 0.4;
  float cover = smoothstep(R, R * 0.98, r);
  return vec4(col * (1.0 + 0.25 * uBeat), cover);
}

// a supernova's remnant thousands of years on: a broken shell of thin glowing threads, red
// hydrogen and teal oxygen, the bass rippling through them
vec3 veil(vec2 q, float seed) {
  float r = length(q), ang = atan(q.y, q.x);
  float n = fbm(vec3(q * 3.0, seed * 4.0));
  float shell = r + 0.32 * (n - 0.5) + 0.07 * (fbm(vec3(q * 9.0, seed * 2.0)) - 0.5);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float rr = 0.5 + fi * 0.07;
    float fil = exp(-pow((shell - rr) / (0.01 + 0.006 * fi), 2.0));
    float part = smoothstep(0.42, 0.75, noise(vec3(cos(ang) * 3.0, sin(ang) * 3.0, fi * 3.0 + seed * 5.0))) * (0.6 + 0.6 * noise(vec3(q * 14.0, fi + seed)));
    col += mix(vec3(1.0, 0.3, 0.35), vec3(0.3, 0.78, 0.95), fi / 2.0) * fil * part * (0.9 + 0.5 * uBands.x);
  }
  col += vec3(0.3, 0.5, 0.8) * exp(-pow((r - 0.5) / 0.2, 2.0)) * 0.08 * n;
  return col;
}

// a dark nebula: a cloud of cold dust rising black against glowing red hydrogen, its edge lit
vec4 darkNebula(vec2 q, float seed) {
  float m = smoothstep(1.0, 0.55, length(q));
  float n = fbm(vec3(q * 2.5, seed * 6.0));
  vec3 glow = vec3(0.88, 0.2, 0.24) * smoothstep(0.28, 0.72, n) * m;
  float d = fbm(vec3(q * 3.5 + 3.0, seed * 2.0)) - q.y * 0.6 - 0.3;
  float dark = smoothstep(0.42, 0.56, d);
  float rim = smoothstep(0.34, 0.46, d) * (1.0 - dark);
  vec3 col = glow * (1.0 - dark) + vec3(1.0, 0.55, 0.45) * rim * m * 0.55;
  col += vec3(0.85, 0.9, 1.0) * exp(-dot(q - vec2(0.25, 0.3), q - vec2(0.25, 0.3)) / 0.0004) * 1.6 * m;
  return vec4(col * (1.0 + 0.35 * uBands.y), dark * m * 0.95);
}

void main() {
  float y = uRes.y - gl_FragCoord.y;
  float x = gl_FragCoord.x;
  float el = atan(uYH - y, uFocal);
  // the map covers it below the horizon (and the buildings above it): space runs on a little under
  // the horizon line, so there is no dark seam where the far streets end
  float mask = smoothstep(-0.05, -0.01, el);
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

  // red emission nebulae: big soft clouds of glowing hydrogen, with dark dust in front
  float nb = fbm(ds * 1.7 + 11.0);
  float neb = smoothstep(0.48, 0.78, nb);
  if (neb > 0.0) {
    float fil = fbm(ds * 6.0 + 2.0);
    float dust = smoothstep(0.55, 0.75, fbm(ds * 4.0 + 7.0));
    col += vec3(0.85, 0.06, 0.05) * neb * (0.35 + 0.9 * fil * fil) * (1.0 - 0.7 * dust) * 0.45 * (1.0 + 0.5 * uBands.y + 0.3 * uBeat);
  }

  // stars: the bright few with their glow, then many, then the dust of the far ones
  float px = uRes.y / 600.0;
  col += brightStars(ds, 16.0, 0.22, 1.3 * px);
  col += stars(ds, 60.0, 0.14, 1.0 * px, 1.0);
  col += stars(ds, 150.0, 0.10, 0.85 * px, 0.55);
  col += stars(ds, 330.0, 0.04 + band * 0.22, 0.8 * px, 0.28 + band * 0.25);
  col += galaxies(ds, 26.0);
  col = col * shadow + ringCol;

  for (int i = 0; i < 3; i++) {
    vec3 pc = planet(d, uPlanet[i], uPlanetB[i]);
    float pl = dot(pc, vec3(0.33));
    if (pl > 0.0) col = mix(col, pc, clamp(uPlanetB[i].x * 1.2, 0.0, 1.0));
    col += planetHalo(d, uPlanet[i], uPlanetB[i]);
  }
  for (int i = 0; i < 3; i++) {
    vec4 w = uWonder[i];
    float a = uWonderB[i].x;
    if (a < 0.003 || (w.w > 1.5 && w.w < 2.5)) continue;
    vec3 c = dirOf(w.x, w.y);
    if (dot(d, c) < cos(w.z * 2.4)) continue;
    vec2 q = rot(local(d, c), uWonderB[i].z) / w.z;
    float seed = uWonderB[i].y;
    vec3 wc;
    float k = w.w;
    if (k > 5.5) {
      vec4 cv = vec4(0.0);
      if (k < 6.5) wc = supernova(q, seed, uWonderB[i].w);
      else if (k < 7.5) wc = cluster(q, seed);
      else if (k < 8.5) wc = nursery(q, seed);
      else if (k < 9.5) { cv = wormhole(q * 2.2, seed); wc = cv.rgb; }
      else if (k < 10.5) wc = dwarf(q, seed);
      else if (k < 11.5) { cv = sun(q, seed); wc = cv.rgb; }
      else if (k < 12.5) wc = neutron(q, seed);
      else if (k < 13.5) wc = spiral(q, seed, 0.55 + 0.4 * h11(seed * 13.0));
      else if (k < 14.5) wc = andromeda(q, seed);
      else if (k < 15.5) wc = magnetar(q, seed);
      else if (k < 16.5) wc = nebulaBig(q, seed);
      else if (k < 17.5) { cv = asteroids(q, seed, uWonderB[i].z * 3.0); wc = cv.rgb; }
      else if (k < 18.5) wc = quasar(q, seed);
      else if (k < 19.5) wc = lens(q, seed);
      else if (k < 20.5) wc = binaryStar(q, seed);
      else if (k < 21.5) { cv = pillars(q, seed); wc = cv.rgb; }
      else if (k < 22.5) wc = globular(q, seed);
      else if (k < 23.5) { cv = eclipse(q, seed); wc = cv.rgb; }
      else if (k < 24.5) wc = veil(q, seed);
      else { cv = darkNebula(q, seed); wc = cv.rgb; }
      // what is solid hides the stars behind it
      col *= 1.0 - cv.a * a;
      col += wc * a;
      continue;
    }
    if (w.w < 0.5) wc = boomerang(q, uWonderB[i].y);
    else if (w.w < 1.5) wc = pulsar(q, uWonderB[i].y);
    else if (w.w > 4.5) {
      wc = bloodMoon(q * 2.2, uWonderB[i].y);
      if (dot(q, q) * 4.84 < 1.0) col *= 1.0 - a;
    } else if (w.w > 3.5) wc = giants(q, uWonderB[i].y);
    else {
      wc = enceladus(q * 3.0, uWonderB[i].y, uWonderB[i].z);
      if (dot(q, q) * 9.0 < 1.0) col *= 1.0 - a; // the moon hides what is behind it
    }
    col += wc * a;
  }
  for (int i = 0; i < 2; i++) col += comet(az, el, uComet[i], uCometT[i]);
  for (int i = 0; i < 2; i++) col += grb(d, uGrb[i]);

  for (int i = 0; i < 3; i++) col += sprite(az, el, uSprite[i]);

  float a = mask * uActive;
  // a soft shoulder instead of a hard clip: a bright core stays round, a faint star stays faint
  vec3 sky = (vec3(1.0) - exp(-col * 1.25)) * a;
  gl_FragColor = vec4(sky, a);
}`;

interface Planet { az: number; el: number; rad: number; kind: number; seed: number; tilt: number; light: number; born: number; life: number; drift: number }
interface Comet { az: number; el: number; daz: number; del: number; born: number; dur: number; len: number }
interface Wonder { az: number; el: number; size: number; kind: number; seed: number; angle: number; born: number; life: number; drift: number }
interface Grb { az: number; el: number; born: number; intensity: number }
interface Sprite { az: number; height: number; born: number; intensity: number }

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
const sprites: Sprite[] = [];
(window as any).__space = { space, planets, comets, wonders, grbs, sprites }; // DevTools
/**
 * The wonders by kind (the shader's numbers): how big (rad), how high over the horizon, how often
 * compared with the others, and whether it stands upright (no random turn).
 */
const WONDERS: { name: string; size: [number, number]; el: [number, number]; weight: number; upright?: boolean }[] = [
  { name: 'boomerang nebula', size: [0.06, 0.09], el: [0.07, 0.2], weight: 1 },
  { name: 'pulsar', size: [0.05, 0.08], el: [0.07, 0.2], weight: 1 },
  { name: 'black hole', size: [0.05, 0.08], el: [0.07, 0.2], weight: 1.2 },
  { name: 'Enceladus', size: [0.035, 0.05], el: [0.07, 0.2], weight: 0.7, upright: true },
  { name: 'red giants colliding', size: [0.07, 0.1], el: [0.07, 0.2], weight: 0.8 },
  { name: 'blood moon', size: [0.07, 0.1], el: [0.06, 0.16], weight: 0.6 },
  { name: 'supernova', size: [0.05, 0.08], el: [0.08, 0.22], weight: 1 },
  { name: 'galaxy cluster', size: [0.08, 0.12], el: [0.1, 0.25], weight: 0.9 },
  { name: 'star nursery', size: [0.1, 0.14], el: [0.08, 0.2], weight: 1, upright: true },
  { name: 'wormhole', size: [0.05, 0.07], el: [0.07, 0.2], weight: 0.8 },
  { name: 'white dwarf', size: [0.05, 0.07], el: [0.08, 0.22], weight: 0.9 },
  { name: 'the Sun', size: [0.12, 0.15], el: [0.035, 0.08], weight: 0.45, upright: true },
  { name: 'neutron star', size: [0.05, 0.07], el: [0.08, 0.22], weight: 0.9 },
  { name: 'spiral galaxy', size: [0.07, 0.1], el: [0.1, 0.25], weight: 1.2 },
  { name: 'Andromeda', size: [0.13, 0.17], el: [0.1, 0.22], weight: 0.8 },
  { name: 'magnetar', size: [0.05, 0.07], el: [0.08, 0.22], weight: 0.9 },
  { name: 'great nebula', size: [0.1, 0.14], el: [0.08, 0.22], weight: 1.1 },
  { name: 'asteroid field', size: [0.13, 0.18], el: [0.06, 0.18], weight: 0.8, upright: true },
  { name: 'quasar', size: [0.06, 0.09], el: [0.1, 0.24], weight: 0.9 },
  { name: 'gravitational lens', size: [0.06, 0.08], el: [0.1, 0.24], weight: 0.8 },
  { name: 'binary star', size: [0.06, 0.08], el: [0.08, 0.22], weight: 0.9 },
  { name: 'pillars of creation', size: [0.12, 0.16], el: [0.08, 0.18], weight: 0.9, upright: true },
  { name: 'globular cluster', size: [0.06, 0.09], el: [0.1, 0.25], weight: 0.8 },
  { name: 'total eclipse', size: [0.1, 0.13], el: [0.05, 0.14], weight: 0.5, upright: true },
  { name: 'supernova remnant', size: [0.1, 0.14], el: [0.08, 0.22], weight: 0.9 },
  { name: 'dark nebula', size: [0.11, 0.15], el: [0.07, 0.2], weight: 0.8, upright: true },
];
/** How often each kind was shown this drive: the ones seen least come first. */
const seen = new Map<number, number>();
let lastBeat = 0;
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
/** a - b, wrapped to -PI..PI. */
function angleBetween(a: number, b: number): number {
  return ((((a - b) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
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
    nextWonderAt = t + rnd(6, 14);
    return;
  }
  // a planet just after space opens, then every 0.5-1.4 km, up to three in the sky at once
  if (space.travel > nextPlanetM) {
    nextPlanetM = space.travel + rnd(500, 1400);
    if (planets.length < 3) {
      // spread over the horizon: left and right of the way ahead, well apart from the others
      let pick = ahead(0.1, 0.85);
      for (let k = 0; k < 6 && planets.some((o) => Math.abs(angleBetween(o.az, pick.az)) < 0.32); k++) pick = ahead(0.1, 0.85);
      const { az, side } = pick;
      planets.push({
        az, el: rnd(0.03, 0.26),
        rad: 0.01 + Math.random() * Math.random() * 0.045,
        kind: Math.floor(Math.random() * 8),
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
  // a wonder every 0.5-1.2 km or 25-60 s, whichever comes first; three at most, never two alike,
  // the ones seen least lately first
  if ((space.travel > nextWonderM || t > nextWonderAt) && wonders.length < 3) {
    nextWonderM = space.travel + rnd(500, 1200);
    nextWonderAt = t + rnd(25, 60);
    const have = new Set(wonders.map((w) => w.kind));
    const kinds = WONDERS.map((w, k) => k).filter((k) => !have.has(k));
    let total = 0;
    const weight = (k: number) => WONDERS[k].weight / (1 + (seen.get(k) ?? 0));
    for (const k of kinds) total += weight(k);
    let pick = Math.random() * total;
    let kind = kinds[kinds.length - 1];
    for (const k of kinds) { pick -= weight(k); if (pick <= 0) { kind = k; break; } }
    seen.set(kind, (seen.get(kind) ?? 0) + 1);
    const wd = WONDERS[kind];
    // away from the others: a wonder never sits on another
    let az = 0, side = 1;
    for (let tries = 0; tries < 6; tries++) {
      ({ az, side } = ahead(0.08, 0.34));
      if (wonders.every((w) => Math.abs(w.az - az) > (w.size + wd.size[1]) * 2.2)) break;
    }
    wonders.push({
      az, el: rnd(wd.el[0], wd.el[1]), size: rnd(wd.size[0], wd.size[1]), kind, seed: Math.random(),
      angle: wd.upright ? 0 : rnd(-0.6, 0.6), born: t, life: rnd(60, 120), drift: side * rnd(0.00015, 0.0004),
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
  // red sprites: on a hard kick of the bass when it plays loud, over the horizon ahead
  const kick = space.beat > 0.7 && lastBeat <= 0.7;
  lastBeat = space.beat;
  if (kick && sprites.length < 3 && Math.random() < 0.15 + loud * 0.5) {
    const { az } = ahead(0, 0.45);
    sprites.push({ az, height: rnd(0.06, 0.11), born: t, intensity: 0.5 + 0.5 * Math.max(0.3, space.level) });
  }
  for (let i = sprites.length - 1; i >= 0; i--) if (t - sprites[i].born > 1.2) sprites.splice(i, 1);
}

let prog: WebGLProgram | null = null;
let buf: WebGLBuffer | null = null;
const loc: Record<string, WebGLUniformLocation | null> = {};
const UNIFORMS = ['uRes', 'uFocal', 'uYH', 'uCx', 'uBearing', 'uTime', 'uActive', 'uBeat', 'uBands', 'uLevel', 'uSpeed',
  'uPlanet', 'uPlanetB', 'uComet', 'uCometT', 'uWonder', 'uWonderB', 'uGrb', 'uSprite'];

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
      wb.set([Math.max(0, alpha), w.seed, w.angle, age], i * 4);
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
    const sa = new Float32Array([0, 1, -1, 0, 0, 1, -1, 0, 0, 1, -1, 0]);
    sprites.forEach((s, i) => sa.set([s.az, s.height, t - s.born, s.intensity], i * 4));
    gl.uniform4fv(loc.uSprite, sa);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(false);
    gl.disable(gl.STENCIL_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthFunc(gl.LESS);
  },
};
