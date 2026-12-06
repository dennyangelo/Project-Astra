import * as THREE from 'three';
import {
  Z_FRONT,
  Z_REAR,
} from './astraSurface';
import {
  PdcEndLevels,
  PdcLevelId,
  PdcZoneKey,
  SignalBlinkSpeedId,
} from './carTypes';

export interface SignalDetectionState {
  front: PdcEndLevels;
  rear: PdcEndLevels;
  sidesActive: boolean;
  blinkSpeed: SignalBlinkSpeedId;
}

export interface DampedEndChannels {
  // Vector3 components map directly to (x: left [+X], y: center, z: right [-X])
  green: THREE.Vector3;
  orange: THREE.Vector3;
  red: THREE.Vector3;
}

export interface SignalLightSummary {
  intensity: number;
  color: THREE.Color;
  zOffset: number;
}

export interface SignalDetectionSystemRig {
  group: THREE.Group;
  hitProxies: THREE.Mesh[];
  setVisible: (visible: boolean) => void;
  setColors: (primaryHex: string, secondaryHex: string) => void;
  getLightSummary: () => SignalLightSummary;
  update: (
    frontChannels: DampedEndChannels,
    rearChannels: DampedEndChannels,
    sidesEnabled: number,
    blinkPhase: number,
    frontEndVisibility?: number,
    rearEndVisibility?: number
  ) => void;
  dispose: () => void;
}

export function createDampedEndChannels(
  levels: PdcEndLevels
): DampedEndChannels {
  const toVec = (minLevel: 1 | 2 | 3) => {
    const rank = (l: PdcLevelId) =>
      l === 'rood' ? 3 : l === 'oranje' ? 2 : l === 'groen' ? 1 : 0;
    return new THREE.Vector3(
      rank(levels.left) >= minLevel ? 1 : 0,
      rank(levels.center) >= minLevel ? 1 : 0,
      rank(levels.right) >= minLevel ? 1 : 0
    );
  };
  return {
    green: toVec(1),
    orange: toVec(2),
    red: toVec(3),
  };
}

export function dampEndChannels(
  current: DampedEndChannels,
  target: PdcEndLevels,
  lambda: number,
  dt: number
): void {
  const rank = (l: PdcLevelId) =>
    l === 'rood' ? 3 : l === 'oranje' ? 2 : l === 'groen' ? 1 : 0;
  const rL = rank(target.left);
  const rC = rank(target.center);
  const rR = rank(target.right);

  current.green.x = THREE.MathUtils.damp(current.green.x, rL >= 1 ? 1 : 0, lambda, dt);
  current.green.y = THREE.MathUtils.damp(current.green.y, rC >= 1 ? 1 : 0, lambda, dt);
  current.green.z = THREE.MathUtils.damp(current.green.z, rR >= 1 ? 1 : 0, lambda, dt);

  current.orange.x = THREE.MathUtils.damp(current.orange.x, rL >= 2 ? 1 : 0, lambda, dt);
  current.orange.y = THREE.MathUtils.damp(current.orange.y, rC >= 2 ? 1 : 0, lambda, dt);
  current.orange.z = THREE.MathUtils.damp(current.orange.z, rR >= 2 ? 1 : 0, lambda, dt);

  current.red.x = THREE.MathUtils.damp(current.red.x, rL >= 3 ? 1 : 0, lambda, dt);
  current.red.y = THREE.MathUtils.damp(current.red.y, rC >= 3 ? 1 : 0, lambda, dt);
  current.red.z = THREE.MathUtils.damp(current.red.z, rR >= 3 ? 1 : 0, lambda, dt);
}

// =============================================================================
// CRISP AUTOMOTIVE PDC RED BLINK ENVELOPE (0..1)
// Sharp snappy rise -> bright peak hold -> crisp drop -> brief off/ember pause
// =============================================================================
export function evalBlinkEnvelope(phaseCycles: number): number {
  const u = ((phaseCycles % 1) + 1) % 1;
  if (u < 0.07) {
    const k = u / 0.07;
    return k * k * (3 - 2 * k);
  }
  if (u < 0.44) {
    const p = (u - 0.07) / 0.37;
    return 0.94 + 0.06 * Math.sin(p * Math.PI);
  }
  if (u < 0.58) {
    const k = (u - 0.44) / 0.14;
    const smooth = k * k * (3 - 2 * k);
    return THREE.MathUtils.lerp(0.94, 0.07, smooth);
  }
  return 0.07;
}

// =============================================================================
// AUTHENTIC OEM PARKING SENSOR PALETTE (GROEN / ORANJE / ROOD)
// =============================================================================
const PDC_GREEN_PRIMARY = new THREE.Color('#12E064');
const PDC_GREEN_HOT = new THREE.Color('#B8FFD4');
const PDC_ORANGE_PRIMARY = new THREE.Color('#FF8C00');
const PDC_ORANGE_HOT = new THREE.Color('#FFE2A8');
const PDC_RED_DEFAULT = new THREE.Color('#FF2B14');
const PDC_RED_HOT_DEFAULT = new THREE.Color('#FF9470');

// Shared exact 3-part lateral division threshold (u in [-1..1], |u| = 0.36)
//  - u > +0.36  -> Left  (Links, +X driver side)
//  - |u| <= 0.36 -> Center (Midden)
//  - u < -0.36  -> Right (Rechts, -X passenger side)
const SECTOR_SPLIT_U = 0.36;

// =============================================================================
// CUSTOM GLSL SHADERS — 3-SECTOR GROEN / ORANJE / ROOD PDC DISPLAY
// =============================================================================

const FAN_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Curved parking sensor ground projection field split into 3 clean zones (Links | Midden | Rechts)
 * with radial color tiers: Inner = Rood (blinking), Middle = Oranje, Outer = Groen.
 * Unlit sectors stay completely calm & static with crisp translucent dividers (no animation).
 */
const FAN_FRAGMENT_SHADER = `
  uniform vec3 uGreen;   // (left, center, right) 0..1
  uniform vec3 uOrange;  // (left, center, right) 0..1
  uniform vec3 uRed;     // (left, center, right) 0..1
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform float uEndOpacity;
  uniform vec3 uColorGreen;
  uniform vec3 uColorOrange;
  uniform vec3 uColorRed;
  uniform vec3 uColorRedHot;

  varying vec2 vUv;

  void main() {
    if (uEndOpacity <= 0.005) discard;
    // vUv.x: 0 (-X right) -> 1 (+X left); u in [-1, 1]
    float u = vUv.x * 2.0 - 1.0;
    float sideDist = abs(u);
    float r = vUv.y; // 0 at bumper -> 1 at outer reach

    float sideFade = 1.0 - smoothstep(0.86, 1.0, sideDist);
    float innerFade = smoothstep(0.0, 0.045, r);
    float outerFade = 1.0 - smoothstep(0.78, 1.0, r);
    float mask = sideFade * innerFade * outerFade;
    if (mask <= 0.002) discard;

    // Identify which of the 3 sectors (Links: u > 0.36, Midden: |u| <= 0.36, Rechts: u < -0.36)
    float wLeft = step(0.36, u);
    float wRight = step(0.36, -u);
    float wCenter = 1.0 - max(wLeft, wRight);

    float secGreen = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
    float secOrange = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
    float secRed = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;

    // Crisp fwidth-AA 3-part sector divider lines & outer frame lines (butter-smooth at every angle!)
    float fwU = max(fwidth(sideDist) * 1.25, 0.004);
    float fwR = max(fwidth(r) * 1.25, 0.004);
    float divGap = abs(sideDist - 0.36);
    float sectorLineA = 1.0 - smoothstep(0.004, 0.008 + fwU, divGap);
    float sectorLineB = 1.0 - smoothstep(0.004, 0.008 + fwU, abs(sideDist - 0.95));
    float sectorLines = max(sectorLineA * 0.72, sectorLineB * 0.75) * (1.0 - smoothstep(0.72, 0.99, r));

    // Radial tier masks: Inner Red (0..0.34), Mid Orange (0.34..0.67), Outer Green (0.67..1.0)
    float inRedBand = 1.0 - smoothstep(0.32, 0.36, r);
    float inOrangeBand = smoothstep(0.32, 0.36, r) * (1.0 - smoothstep(0.65, 0.69, r));
    float inGreenBand = smoothstep(0.65, 0.69, r);

    // Subtle distance band divider hairlines with smooth AA
    float bandLine1 = (1.0 - smoothstep(0.003, 0.008 + fwR, abs(r - 0.34))) * 0.35;
    float bandLine2 = (1.0 - smoothstep(0.003, 0.008 + fwR, abs(r - 0.67))) * 0.35;
    float bandGuides = max(bandLine1, bandLine2);

    // Unlit standby appearance: completely static, clean cool slate glass (zero animation!)
    vec3 unlitCol = vec3(0.42, 0.49, 0.60);
    float unlitAlpha = (0.10 * (1.0 - r * 0.45) + 0.19 * sectorLines + 0.08 * bandGuides) * mask;

    // Active PDC tier lighting inside this sector
    float redEnergy = secRed * inRedBand * mix(0.14, 1.0, uBlink);
    float orangeEnergy = secOrange * inOrangeBand * mix(0.74, 1.0, uOrangePulse);
    float greenEnergy = secGreen * inGreenBand * 0.92;

    // Soft color bleed near bumper for lit sectors
    float totalLit = clamp(redEnergy + orangeEnergy + greenEnergy, 0.0, 1.0);
    vec3 redCol = mix(uColorRed, uColorRedHot, 0.38 * uBlink) * (1.15 + 0.50 * uBlink);
    vec3 orangeCol = uColorOrange * (1.08 + 0.18 * uOrangePulse);
    vec3 greenCol = uColorGreen * 1.05;

    vec3 tierCol =
      redCol * redEnergy +
      orangeCol * orangeEnergy +
      greenCol * greenEnergy;

    vec3 normTierCol = totalLit > 0.001 ? tierCol / totalLit : unlitCol;
    float activeAlpha = (
      redEnergy * 0.46 +
      orangeEnergy * 0.32 +
      greenEnergy * 0.25 +
      sectorLines * (0.19 + 0.16 * max(secGreen, max(secOrange, secRed)))
    ) * mask;

    vec3 outCol = mix(unlitCol, normTierCol, clamp(totalLit * 1.15, 0.0, 1.0));
    float outAlpha = max(unlitAlpha, activeAlpha);

    gl_FragColor = vec4(outCol, clamp(outAlpha * uEndOpacity, 0.0, 0.85));
  }
`;

const ARC_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormalView = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

/**
 * Raised 3D sculpted curved PDC parking sensor arc bar.
 * Crisp 3-part separation (Links | Midden | Rechts).
 * uTier: 0.0 = Inner Rood (blinking), 1.0 = Middle Oranje, 2.0 = Outer Groen.
 */
const ARC_FRAGMENT_SHADER = `
  uniform vec3 uGreen;
  uniform vec3 uOrange;
  uniform vec3 uRed;
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform float uEndOpacity;
  uniform float uTier; // 0 = Red (inner), 1 = Orange (mid), 2 = Green (outer)
  uniform float uRingSub; // 0 = inner of pair, 1 = outer of pair
  uniform vec3 uColorGreen;
  uniform vec3 uColorGreenHot;
  uniform vec3 uColorOrange;
  uniform vec3 uColorOrangeHot;
  uniform vec3 uColorRed;
  uniform vec3 uColorRedHot;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    if (uEndOpacity <= 0.005) discard;
    // vUv.x: 0 (-X right) -> 1 (+X left); u in [-1, 1]
    float u = vUv.x * 2.0 - 1.0;
    float sideDist = abs(u);
    float tipFade = 1.0 - smoothstep(0.93, 1.0, sideDist);

    // Clean fwidth-AA 3-part lateral PDC split between Links | Midden | Rechts
    float fwArc = max(fwidth(sideDist) * 1.25, 0.005);
    float gSplit = abs(sideDist - 0.36);
    float gapMask = smoothstep(0.017 - fwArc * 0.4, 0.022 + fwArc, gSplit);

    float alphaShape = tipFade * gapMask;
    if (alphaShape <= 0.01) discard;

    // Determine sector weight (Links: u > 0.36, Midden: |u| <= 0.36, Rechts: u < -0.36)
    float wLeft = step(0.36, u);
    float wRight = step(0.36, -u);
    float wCenter = 1.0 - max(wLeft, wRight);

    float litVal = 0.0;
    vec3 baseCol = uColorGreen;
    vec3 hotCol = uColorGreenHot;
    float animEnergy = 1.0;

    if (uTier < 0.5) {
      // INNER TIER: ROOD (blinks sharply!)
      litVal = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;
      baseCol = uColorRed;
      hotCol = uColorRedHot;
      animEnergy = uBlink;
    } else if (uTier < 1.5) {
      // MIDDLE TIER: ORANJE (warm steady glow with subtle amber breath)
      litVal = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
      baseCol = uColorOrange;
      hotCol = uColorOrangeHot;
      animEnergy = mix(0.76, 1.0, uOrangePulse);
    } else {
      // OUTER TIER: GROEN (clean steady safe green)
      litVal = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
      baseCol = uColorGreen;
      hotCol = uColorGreenHot;
      animEnergy = 0.94;
    }

    // 3D beveled sheen
    vec3 viewDir = normalize(vViewPos);
    float facing = abs(dot(normalize(vNormalView), viewDir));
    float bevelSheen = 0.66 + 0.34 * pow(clamp(facing, 0.0, 1.0), 0.7);

    // Unlit standby bar: crisp frosted slate glass (ZERO animation!)
    vec3 unlitCol = mix(vec3(0.27, 0.33, 0.43), vec3(0.48, 0.56, 0.68), bevelSheen);
    float unlitAlpha = (0.34 - uTier * 0.03 - uRingSub * 0.02) * alphaShape;

    // Active illuminated PDC bar
    vec3 litCore = mix(baseCol, hotCol, 0.42 * animEnergy);
    vec3 litCol = mix(baseCol * 0.28, litCore * (uTier < 0.5 ? 1.72 : 1.38), animEnergy);
    float litAlpha = mix(0.22, clamp(0.95 * bevelSheen, 0.0, 0.98), animEnergy) * alphaShape;

    vec3 outCol = mix(unlitCol, litCol, litVal);
    float outAlpha = mix(unlitAlpha, litAlpha, litVal);

    gl_FragColor = vec4(outCol, clamp(outAlpha * uEndOpacity, 0.0, 1.0));
  }
`;

/**
 * Soft elevated light veil projecting outward from the front or rear bumper,
 * tinted by whichever highest alert color (Red > Orange > Green) is active in each of the 3 zones.
 */
const VEIL_FRAGMENT_SHADER = `
  uniform vec3 uGreen;
  uniform vec3 uOrange;
  uniform vec3 uRed;
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform float uEndOpacity;
  uniform vec3 uColorGreen;
  uniform vec3 uColorOrange;
  uniform vec3 uColorRed;
  uniform vec3 uColorRedHot;

  varying vec2 vUv;

  void main() {
    if (uEndOpacity <= 0.005) discard;
    float u = vUv.x * 2.0 - 1.0;
    float sideFade = 1.0 - smoothstep(0.78, 1.0, abs(u));
    float heightFade = pow(1.0 - vUv.y, 1.9) * smoothstep(0.0, 0.14, vUv.y);
    float mask = sideFade * heightFade;
    if (mask <= 0.002) discard;

    float wLeft = step(0.36, u);
    float wRight = step(0.36, -u);
    float wCenter = 1.0 - max(wLeft, wRight);

    float sG = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
    float sO = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
    float sR = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;

    float anyLit = max(sG, max(sO, sR));
    if (anyLit <= 0.003) discard;

    vec3 col = uColorGreen * 1.05;
    float pulse = 0.72;
    col = mix(col, uColorOrange * 1.18, sO);
    pulse = mix(pulse, mix(0.68, 0.92, uOrangePulse), sO);
    col = mix(col, mix(uColorRed, uColorRedHot, 0.35 * uBlink) * (1.25 + 0.55 * uBlink), sR);
    pulse = mix(pulse, mix(0.10, 1.0, uBlink), sR);

    float alpha = (0.34 * pulse) * anyLit * mask * uEndOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.52));
  }
`;

const SIDE_GLOW_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormalView = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

/**
 * Realistic Per-Sector Bumper & Per-Side Flank Conformal Glow Edges.
 *  - On front/rear bumpers (uUseLongitudinalGradient < 0.5): illuminates ONLY the exact
 *    Links / Midden / Rechts bumper corner(s) that detect an obstacle, in that sector's own color!
 *  - On left/right flanks (uUseLongitudinalGradient > 0.5): illuminates ONLY the specific
 *    left (+X) or right (-X) flank corner closest to the active sensor — never washes over the whole car!
 */
const SIDE_GLOW_FRAGMENT_SHADER = `
  uniform float uIntensity;
  uniform float uPulse;
  uniform float uIsHalo;
  uniform float uFrontWeight;
  uniform float uRearWeight;
  uniform float uUseLongitudinalGradient;
  uniform vec3 uGreen;   // (left, center, right) for bumper mode
  uniform vec3 uOrange;
  uniform vec3 uRed;
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform vec3 uColorGreen;
  uniform vec3 uColorOrange;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorHot;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    if (uIntensity <= 0.003) discard;

    vec3 viewDir = normalize(vViewPos);
    float facing = abs(dot(normalize(vNormalView), viewDir));
    float radial = uIsHalo > 0.5
      ? pow(clamp(facing, 0.0, 1.0), 2.15)
      : pow(clamp(facing, 0.0, 1.0), 0.58);

    if (uUseLongitudinalGradient < 0.5) {
      // PER-SECTOR BUMPER CONTOUR: vUv.x 0.0..0.34 = Left (+X), 0.34..0.66 = Center, 0.66..1.0 = Right (-X)
      float wLeft = 1.0 - smoothstep(0.28, 0.38, vUv.x);
      float wRight = smoothstep(0.62, 0.72, vUv.x);
      float wCenter = clamp(1.0 - wLeft - wRight, 0.0, 1.0);
      float endTaper = smoothstep(0.0, 0.07, vUv.x) * (1.0 - smoothstep(0.93, 1.0, vUv.x));

      float sG = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
      float sO = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
      float sR = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;

      float localLit = max(sG, max(sO, sR)) * endTaper;
      if (localLit <= 0.004) discard;

      vec3 col = uColorGreen;
      float localPulse = 0.78;
      col = mix(col, uColorOrange, sO);
      localPulse = mix(localPulse, mix(0.68, 0.94, uOrangePulse), sO);
      col = mix(col, mix(uColorPrimary, uColorHot, uIsHalo > 0.5 ? 0.24 * uBlink : 0.52 * uBlink), sR);
      localPulse = mix(localPulse, mix(0.10, 1.0, uBlink), sR);

      float mult = uIsHalo > 0.5 ? 1.15 : 1.55;
      float baseAlpha = uIsHalo > 0.5 ? 0.36 : 0.78;
      float alpha = baseAlpha * localPulse * radial * localLit * uIntensity;
      gl_FragColor = vec4(col * mult, clamp(alpha, 0.0, 0.92));
      return;
    }

    // PER-SIDE FLANK CONTOUR (only front/rear corner on THAT specific side lights up!)
    float frontCorner = smoothstep(0.54, 0.94, vUv.x) * uFrontWeight;
    float rearCorner = smoothstep(0.46, 0.06, vUv.x) * uRearWeight;
    float ends = smoothstep(0.0, 0.06, vUv.x) * (1.0 - smoothstep(0.94, 1.0, vUv.x));
    float zoneMask = clamp(max(frontCorner, rearCorner), 0.0, 1.0) * ends;

    if (zoneMask <= 0.005) discard;

    vec3 col = mix(uColorPrimary, uColorHot, uIsHalo > 0.5 ? 0.22 * uPulse : 0.48 * uPulse);
    float mult = uIsHalo > 0.5 ? 1.12 : 1.48;
    float alpha = (uIsHalo > 0.5 ? 0.30 : 0.68) * uPulse * radial * zoneMask * uIntensity;
    gl_FragColor = vec4(col * mult, clamp(alpha, 0.0, 0.85));
  }
`;

// =============================================================================
// PARAMETRIC GEOMETRY BUILDERS CONFORMAL TO THE ASTRA J SPORTS TOURER
// =============================================================================

/**
 * Evaluates a point in the curved PDC sensor fan for Front (dir = +1) or Rear (dir = -1).
 * u in [-1, 1]: -1 = Right (-X passenger), 0 = Center, +1 = Left (+X driver)
 * r in [0, 1]: 0 = bumper edge -> 1 = outer sensor reach
 */
function evalSignalFanPoint(
  dir: 1 | -1,
  u: number,
  r: number,
  maxReach: number,
  y: number
): THREE.Vector3 {
  const zTip = dir === 1 ? Z_FRONT : Z_REAR;
  const bumperHalfW = 0.89;

  const absU = Math.abs(u);
  const innerX = u * bumperHalfW;
  const bumperSetback = 0.06 + 0.50 * Math.pow(absU, 2.35);
  const innerZ = zTip + dir * (0.07 - bumperSetback);

  const fanAngle = u * 0.74;
  const dist = r * maxReach;
  const extraSpread = u * r * 0.32;

  const x = innerX + Math.sin(fanAngle) * dist + extraSpread;
  const z = innerZ + dir * Math.cos(fanAngle) * dist;

  return new THREE.Vector3(x, y, z);
}

function buildSignalFanGeometry(
  dir: 1 | -1,
  maxReach: number,
  y: number,
  uMin = -1,
  uMax = 1
): THREE.BufferGeometry {
  const nu = uMin === -1 && uMax === 1 ? 64 : 22;
  const nr = 24;
  const positions = new Float32Array((nu + 1) * (nr + 1) * 3);
  const uvs = new Float32Array((nu + 1) * (nr + 1) * 2);

  for (let ir = 0; ir <= nr; ir++) {
    const r = ir / nr;
    for (let iu = 0; iu <= nu; iu++) {
      const frac = iu / nu;
      const u = THREE.MathUtils.lerp(uMin, uMax, frac);
      const uNorm = (u + 1) * 0.5;
      const p = evalSignalFanPoint(dir, u, r, maxReach, y);
      const idx = ir * (nu + 1) + iu;
      positions[idx * 3] = p.x;
      positions[idx * 3 + 1] = p.y;
      positions[idx * 3 + 2] = p.z;
      uvs[idx * 2] = uNorm;
      uvs[idx * 2 + 1] = r;
    }
  }

  const indices: number[] = [];
  for (let ir = 0; ir < nr; ir++) {
    for (let iu = 0; iu < nu; iu++) {
      const a = ir * (nu + 1) + iu;
      const b = a + 1;
      const c = (ir + 1) * (nu + 1) + iu;
      const d = c + 1;
      if (dir === 1) {
        indices.push(a, c, d, a, d, b);
      } else {
        indices.push(a, d, c, a, b, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildRaisedSignalArcGeometry(
  dir: 1 | -1,
  rCenter: number,
  radialThickness: number,
  barHeight: number,
  maxReach: number,
  baseY: number,
  uSpan: number
): THREE.BufferGeometry {
  const nu = 76;
  const rIn = Math.max(0.01, rCenter - radialThickness * 0.5);
  const rOut = rCenter + radialThickness * 0.5;
  const yBot = baseY;
  const yTop = baseY + barHeight;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iu = 0; iu <= nu; iu++) {
    const uNorm = iu / nu;
    const u = (uNorm * 2 - 1) * uSpan;

    const pInBot = evalSignalFanPoint(dir, u, rIn, maxReach, yBot);
    const pOutBot = evalSignalFanPoint(dir, u, rOut, maxReach, yBot);
    const pOutTop = evalSignalFanPoint(dir, u, rOut - radialThickness * 0.08, maxReach, yTop);
    const pInTop = evalSignalFanPoint(dir, u, rIn + radialThickness * 0.08, maxReach, yTop);

    positions.push(
      pInBot.x, pInBot.y, pInBot.z,
      pOutBot.x, pOutBot.y, pOutBot.z,
      pOutTop.x, pOutTop.y, pOutTop.z,
      pInTop.x, pInTop.y, pInTop.z
    );
    uvs.push(uNorm, 0.0, uNorm, 0.33, uNorm, 0.66, uNorm, 1.0);

    if (iu < nu) {
      const a = iu * 4;
      const b = (iu + 1) * 4;
      indices.push(a + 3, a + 2, b + 2, a + 3, b + 2, b + 3);
      indices.push(a + 2, a + 1, b + 1, a + 2, b + 1, b + 2);
      indices.push(a + 0, a + 3, b + 3, a + 0, b + 3, b + 0);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildBumperVeilGeometry(
  dir: 1 | -1,
  rPos: number,
  maxReach: number,
  yBottom: number,
  yTop: number
): THREE.BufferGeometry {
  const nu = 48;
  const positions = new Float32Array((nu + 1) * 2 * 3);
  const uvs = new Float32Array((nu + 1) * 2 * 2);

  for (let iu = 0; iu <= nu; iu++) {
    const uNorm = iu / nu;
    const u = (uNorm * 2 - 1) * 0.95;
    const pBot = evalSignalFanPoint(dir, u, rPos, maxReach, yBottom);
    const pTop = evalSignalFanPoint(dir, u, rPos * 0.72, maxReach, yTop);

    const i0 = iu * 2;
    const i1 = iu * 2 + 1;
    positions[i0 * 3] = pBot.x;
    positions[i0 * 3 + 1] = pBot.y;
    positions[i0 * 3 + 2] = pBot.z;
    uvs[i0 * 2] = uNorm;
    uvs[i0 * 2 + 1] = 0;

    positions[i1 * 3] = pTop.x;
    positions[i1 * 3 + 1] = pTop.y;
    positions[i1 * 3 + 2] = pTop.z;
    uvs[i1 * 2] = uNorm;
    uvs[i1 * 2 + 1] = 1;
  }

  const indices: number[] = [];
  for (let iu = 0; iu < nu; iu++) {
    const a = iu * 2;
    const b = a + 1;
    const c = (iu + 1) * 2;
    const d = c + 1;
    indices.push(a, c, d, a, d, b);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}


interface EndVisualRig {
  fanMat: THREE.ShaderMaterial;
  arcMats: THREE.ShaderMaterial[];
  veilMat: THREE.ShaderMaterial;
  bumperCoreMat: THREE.ShaderMaterial;
  bumperHaloMat: THREE.ShaderMaterial;
  upperBumperCoreMat: THREE.ShaderMaterial;
  upperBumperHaloMat: THREE.ShaderMaterial;
  hitProxies: THREE.Mesh[];
}

// Reusable scratch colors to avoid GC in render loop
const _tmpPrimary = new THREE.Color();
const _tmpHot = new THREE.Color();
const _tmpSidePrimary = new THREE.Color();
const _tmpSideHot = new THREE.Color();

export function buildSignalDetectionSystem(
  parent: THREE.Group,
  primaryHex: string,
  secondaryHex: string
): SignalDetectionSystemRig {
  const group = new THREE.Group();
  group.name = 'AstraParkingSensorSystem';
  parent.add(group);

  const cRedPrimary = new THREE.Color(primaryHex || PDC_RED_DEFAULT);
  const cRedHot = new THREE.Color(secondaryHex || PDC_RED_HOT_DEFAULT);
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const createSideGlowMat = (
    isHalo: boolean,
    useLongitudinalGradient: boolean
  ): THREE.ShaderMaterial => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uIntensity: { value: 0 },
        uPulse: { value: 1 },
        uIsHalo: { value: isHalo ? 1.0 : 0.0 },
        uFrontWeight: { value: 0.0 },
        uRearWeight: { value: 0.0 },
        uUseLongitudinalGradient: { value: useLongitudinalGradient ? 1.0 : 0.0 },
        uGreen: { value: new THREE.Vector3(0, 0, 0) },
        uOrange: { value: new THREE.Vector3(0, 0, 0) },
        uRed: { value: new THREE.Vector3(0, 0, 0) },
        uBlink: { value: 1.0 },
        uOrangePulse: { value: 1.0 },
        uColorGreen: { value: PDC_GREEN_PRIMARY.clone() },
        uColorOrange: { value: PDC_ORANGE_PRIMARY.clone() },
        uColorPrimary: { value: cRedPrimary.clone() },
        uColorHot: { value: cRedHot.clone() },
      },
      vertexShader: SIDE_GLOW_VERTEX_SHADER,
      fragmentShader: SIDE_GLOW_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: isHalo ? THREE.AdditiveBlending : THREE.NormalBlending,
      side: THREE.DoubleSide,
    });
    materials.push(mat);
    return mat;
  };

  const buildEndRig = (dir: 1 | -1, endName: 'front' | 'rear'): EndVisualRig => {
    const maxReach = 2.18;

    // 1. Wide Curved 3-Part Ground Radar Field (Links | Midden | Rechts)
    const fanGeo = buildSignalFanGeometry(dir, maxReach, 0.026);
    geometries.push(fanGeo);
    const fanMat = new THREE.ShaderMaterial({
      uniforms: {
        uGreen: { value: new THREE.Vector3(0, 0, 0) },
        uOrange: { value: new THREE.Vector3(0, 0, 0) },
        uRed: { value: new THREE.Vector3(0, 0, 0) },
        uBlink: { value: 1.0 },
        uOrangePulse: { value: 1.0 },
        uEndOpacity: { value: 1.0 },
        uColorGreen: { value: PDC_GREEN_PRIMARY.clone() },
        uColorOrange: { value: PDC_ORANGE_PRIMARY.clone() },
        uColorRed: { value: cRedPrimary.clone() },
        uColorRedHot: { value: cRedHot.clone() },
      },
      vertexShader: FAN_VERTEX_SHADER,
      fragmentShader: FAN_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(fanMat);
    const fanMesh = new THREE.Mesh(fanGeo, fanMat);
    fanMesh.renderOrder = 2;
    group.add(fanMesh);

    // 2. Six Raised 3D Sculpted PDC Curved Arc Bars grouped into 3 color tiers:
    //    - Inner pair (tier 0): Rood (closest to bumper, blinking!)
    //    - Middle pair (tier 1): Oranje
    //    - Outer pair (tier 2): Groen
    const ringConfigs = [
      { r: 0.11, thick: 0.068, h: 0.032, span: 0.94, tier: 0, sub: 0 },
      { r: 0.25, thick: 0.068, h: 0.030, span: 0.95, tier: 0, sub: 1 },
      { r: 0.42, thick: 0.072, h: 0.027, span: 0.96, tier: 1, sub: 0 },
      { r: 0.58, thick: 0.072, h: 0.025, span: 0.97, tier: 1, sub: 1 },
      { r: 0.75, thick: 0.074, h: 0.022, span: 0.98, tier: 2, sub: 0 },
      { r: 0.91, thick: 0.070, h: 0.019, span: 0.99, tier: 2, sub: 1 },
    ];
    const arcMats: THREE.ShaderMaterial[] = [];

    ringConfigs.forEach((cfg, idx) => {
      const arcGeo = buildRaisedSignalArcGeometry(
        dir,
        cfg.r,
        cfg.thick,
        cfg.h,
        maxReach,
        0.032,
        cfg.span
      );
      geometries.push(arcGeo);

      const arcMat = new THREE.ShaderMaterial({
        uniforms: {
          uGreen: { value: new THREE.Vector3(0, 0, 0) },
          uOrange: { value: new THREE.Vector3(0, 0, 0) },
          uRed: { value: new THREE.Vector3(0, 0, 0) },
          uBlink: { value: 1.0 },
          uOrangePulse: { value: 1.0 },
          uEndOpacity: { value: 1.0 },
          uTier: { value: cfg.tier },
          uRingSub: { value: cfg.sub },
          uColorGreen: { value: PDC_GREEN_PRIMARY.clone() },
          uColorGreenHot: { value: PDC_GREEN_HOT.clone() },
          uColorOrange: { value: PDC_ORANGE_PRIMARY.clone() },
          uColorOrangeHot: { value: PDC_ORANGE_HOT.clone() },
          uColorRed: { value: cRedPrimary.clone() },
          uColorRedHot: { value: cRedHot.clone() },
        },
        vertexShader: ARC_VERTEX_SHADER,
        fragmentShader: ARC_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
      });
      materials.push(arcMat);
      arcMats.push(arcMat);

      const arcMesh = new THREE.Mesh(arcGeo, arcMat);
      arcMesh.renderOrder = 3 + idx;
      group.add(arcMesh);
    });

    // 3. Soft Volumetric Bumper Light Veil
    const veilGeo = buildBumperVeilGeometry(dir, 0.10, maxReach, 0.03, 0.32);
    geometries.push(veilGeo);
    const veilMat = new THREE.ShaderMaterial({
      uniforms: {
        uGreen: { value: new THREE.Vector3(0, 0, 0) },
        uOrange: { value: new THREE.Vector3(0, 0, 0) },
        uRed: { value: new THREE.Vector3(0, 0, 0) },
        uBlink: { value: 1.0 },
        uOrangePulse: { value: 1.0 },
        uEndOpacity: { value: 1.0 },
        uColorGreen: { value: PDC_GREEN_PRIMARY.clone() },
        uColorOrange: { value: PDC_ORANGE_PRIMARY.clone() },
        uColorRed: { value: cRedPrimary.clone() },
        uColorRedHot: { value: cRedHot.clone() },
      },
      vertexShader: FAN_VERTEX_SHADER,
      fragmentShader: VEIL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    materials.push(veilMat);
    const veilMesh = new THREE.Mesh(veilGeo, veilMat);
    veilMesh.renderOrder = 10;
    group.add(veilMesh);

    // Keep bumper contour materials instantiated for API parity, but do NOT attach
    // floating neon tubes onto the painted tailgate/bumper (eliminates stray bars under license plate!)
    const bumperCoreMat = createSideGlowMat(false, false);
    const bumperHaloMat = createSideGlowMat(true, false);
    const upperBumperCoreMat = createSideGlowMat(false, false);
    const upperBumperHaloMat = createSideGlowMat(true, false);

    // 6. Three Separate Click Hit-Proxies per end (Links / Midden / Rechts) for direct 3D clicking
    const sectorDefs: Array<{
      zoneKey: PdcZoneKey;
      uMin: number;
      uMax: number;
    }> = [
      { zoneKey: `${endName}-right`, uMin: -1.0, uMax: -SECTOR_SPLIT_U },
      { zoneKey: `${endName}-center`, uMin: -SECTOR_SPLIT_U, uMax: SECTOR_SPLIT_U },
      { zoneKey: `${endName}-left`, uMin: SECTOR_SPLIT_U, uMax: 1.0 },
    ];
    const hitProxies: THREE.Mesh[] = [];
    const proxyMat = new THREE.MeshBasicMaterial({
      visible: false,
      side: THREE.DoubleSide,
    });
    materials.push(proxyMat);

    for (const def of sectorDefs) {
      const pGeo = buildSignalFanGeometry(dir, maxReach, 0.06, def.uMin, def.uMax);
      geometries.push(pGeo);
      const mesh = new THREE.Mesh(pGeo, proxyMat);
      mesh.userData.pdcZone = def.zoneKey;
      group.add(mesh);
      hitProxies.push(mesh);
    }

    return {
      fanMat,
      arcMats,
      veilMat,
      bumperCoreMat,
      bumperHaloMat,
      upperBumperCoreMat,
      upperBumperHaloMat,
      hitProxies,
    };
  };

  const frontRig = buildEndRig(1, 'front');
  const rearRig = buildEndRig(-1, 'rear');

  // Omit floating side rocker tubes so zero stray lines appear along the car flanks during parking
  const leftSideMats: THREE.ShaderMaterial[] = [];
  const rightSideMats: THREE.ShaderMaterial[] = [];

  const lightSummary: SignalLightSummary = {
    intensity: 0,
    color: cRedPrimary.clone(),
    zOffset: 0,
  };

  /**
   * Resolves the dominant alert color & pulse for a bumper end (Red blinking > Orange pulse > Green steady).
   */
  const resolveEndAlertVisuals = (
    ch: DampedEndChannels,
    blinkVal: number,
    orangePulse: number,
    outPrimary: THREE.Color,
    outHot: THREE.Color
  ): { intensity: number; pulse: number; redPeak: number; orangePeak: number; greenPeak: number } => {
    const maxG = Math.max(ch.green.x, ch.green.y, ch.green.z);
    const maxO = Math.max(ch.orange.x, ch.orange.y, ch.orange.z);
    const maxR = Math.max(ch.red.x, ch.red.y, ch.red.z);
    const intensity = Math.max(maxG, Math.max(maxO, maxR));

    outPrimary.copy(PDC_GREEN_PRIMARY);
    outHot.copy(PDC_GREEN_HOT);
    let pulse = 0.85;

    if (maxO > 0.001) {
      outPrimary.lerp(PDC_ORANGE_PRIMARY, maxO);
      outHot.lerp(PDC_ORANGE_HOT, maxO);
      pulse = THREE.MathUtils.lerp(pulse, THREE.MathUtils.lerp(0.66, 0.96, orangePulse), maxO);
    }
    if (maxR > 0.001) {
      outPrimary.lerp(cRedPrimary, maxR);
      outHot.lerp(cRedHot, maxR);
      pulse = THREE.MathUtils.lerp(pulse, THREE.MathUtils.lerp(0.09, 1.0, blinkVal), maxR);
    }

    return { intensity, pulse, redPeak: maxR, orangePeak: maxO, greenPeak: maxG };
  };

  const applyEndUpdate = (
    rig: EndVisualRig,
    ch: DampedEndChannels,
    sidesEnabled: number,
    blinkVal: number,
    orangePulse: number,
    endOpacity: number
  ) => {
    rig.fanMat.uniforms.uGreen.value.copy(ch.green);
    rig.fanMat.uniforms.uOrange.value.copy(ch.orange);
    rig.fanMat.uniforms.uRed.value.copy(ch.red);
    rig.fanMat.uniforms.uBlink.value = blinkVal;
    rig.fanMat.uniforms.uOrangePulse.value = orangePulse;
    rig.fanMat.uniforms.uEndOpacity.value = endOpacity;

    for (let i = 0; i < rig.arcMats.length; i++) {
      const m = rig.arcMats[i];
      m.uniforms.uGreen.value.copy(ch.green);
      m.uniforms.uOrange.value.copy(ch.orange);
      m.uniforms.uRed.value.copy(ch.red);
      m.uniforms.uBlink.value = blinkVal;
      m.uniforms.uOrangePulse.value = orangePulse;
      m.uniforms.uEndOpacity.value = endOpacity;
    }

    rig.veilMat.uniforms.uGreen.value.copy(ch.green);
    rig.veilMat.uniforms.uOrange.value.copy(ch.orange);
    rig.veilMat.uniforms.uRed.value.copy(ch.red);
    rig.veilMat.uniforms.uBlink.value = blinkVal;
    rig.veilMat.uniforms.uOrangePulse.value = orangePulse;
    rig.veilMat.uniforms.uEndOpacity.value = endOpacity;

    const endAlert = resolveEndAlertVisuals(
      ch,
      blinkVal,
      orangePulse,
      _tmpPrimary,
      _tmpHot
    );

    // Per-sector localized bumper edge glow (restrained & authentic!)
    const bumperGlow = (0.35 + 0.65 * sidesEnabled) * endOpacity;
    for (const mat of [
      rig.bumperCoreMat,
      rig.bumperHaloMat,
      rig.upperBumperCoreMat,
      rig.upperBumperHaloMat,
    ]) {
      const isUpper =
        mat === rig.upperBumperCoreMat || mat === rig.upperBumperHaloMat;
      mat.uniforms.uIntensity.value = isUpper ? bumperGlow * 0.55 : bumperGlow * 0.85;
      mat.uniforms.uPulse.value = endAlert.pulse;
      mat.uniforms.uGreen.value.copy(ch.green);
      mat.uniforms.uOrange.value.copy(ch.orange);
      mat.uniforms.uRed.value.copy(ch.red);
      mat.uniforms.uBlink.value = blinkVal;
      mat.uniforms.uOrangePulse.value = orangePulse;
      mat.uniforms.uColorPrimary.value.copy(cRedPrimary);
      mat.uniforms.uColorHot.value.copy(cRedHot);
    }

    return endAlert;
  };

  const applySideFlank = (
    mats: THREE.ShaderMaterial[],
    frontG: number,
    frontO: number,
    frontR: number,
    rearG: number,
    rearO: number,
    rearR: number,
    sidesEnabled: number,
    blinkVal: number,
    orangePulse: number,
    frontVis: number,
    rearVis: number
  ) => {
    const fActive = Math.max(frontG, frontO, frontR) * frontVis;
    const rActive = Math.max(rearG, rearO, rearR) * rearVis;
    const sideActive = Math.max(fActive, rActive);
    const maxO = Math.max(frontO * frontVis, rearO * rearVis);
    const maxR = Math.max(frontR * frontVis, rearR * rearVis);

    _tmpSidePrimary.copy(PDC_GREEN_PRIMARY);
    _tmpSideHot.copy(PDC_GREEN_HOT);
    let sidePulse = 0.82;
    if (maxO > 0.001) {
      _tmpSidePrimary.lerp(PDC_ORANGE_PRIMARY, maxO);
      _tmpSideHot.lerp(PDC_ORANGE_HOT, maxO);
      sidePulse = THREE.MathUtils.lerp(
        sidePulse,
        THREE.MathUtils.lerp(0.66, 0.94, orangePulse),
        maxO
      );
    }
    if (maxR > 0.001) {
      _tmpSidePrimary.lerp(cRedPrimary, maxR);
      _tmpSideHot.lerp(cRedHot, maxR);
      sidePulse = THREE.MathUtils.lerp(
        sidePulse,
        THREE.MathUtils.lerp(0.09, 1.0, blinkVal),
        maxR
      );
    }

    const sideIntensity = sideActive * sidesEnabled * 0.72;
    for (let i = 0; i < mats.length; i++) {
      const m = mats[i];
      m.uniforms.uIntensity.value = sideIntensity;
      m.uniforms.uPulse.value = sidePulse;
      m.uniforms.uFrontWeight.value = fActive;
      m.uniforms.uRearWeight.value = rActive;
      m.uniforms.uColorPrimary.value.copy(_tmpSidePrimary);
      m.uniforms.uColorHot.value.copy(_tmpSideHot);
    }
  };

  return {
    group,
    hitProxies: [...frontRig.hitProxies, ...rearRig.hitProxies],
    setVisible(visible: boolean) {
      group.visible = visible;
      if (!visible) {
        lightSummary.intensity = 0;
      }
    },
    getLightSummary() {
      return lightSummary;
    },
    setColors(pHex: string, sHex: string) {
      cRedPrimary.set(pHex || PDC_RED_DEFAULT);
      cRedHot.set(sHex || PDC_RED_HOT_DEFAULT);
      for (const end of [frontRig, rearRig]) {
        end.fanMat.uniforms.uColorRed.value.copy(cRedPrimary);
        end.fanMat.uniforms.uColorRedHot.value.copy(cRedHot);
        end.veilMat.uniforms.uColorRed.value.copy(cRedPrimary);
        end.veilMat.uniforms.uColorRedHot.value.copy(cRedHot);
        for (const m of end.arcMats) {
          m.uniforms.uColorRed.value.copy(cRedPrimary);
          m.uniforms.uColorRedHot.value.copy(cRedHot);
        }
      }
    },
    update(
      frontChannels: DampedEndChannels,
      rearChannels: DampedEndChannels,
      sidesEnabled: number,
      blinkPhase: number,
      frontEndVisibility = 1,
      rearEndVisibility = 1
    ) {
      const blinkVal = evalBlinkEnvelope(blinkPhase);
      const orangePulse = 0.5 + 0.5 * Math.sin(blinkPhase * Math.PI * 2 * 0.5);

      const frontAlert = applyEndUpdate(
        frontRig,
        frontChannels,
        sidesEnabled,
        blinkVal,
        orangePulse,
        frontEndVisibility
      );
      const rearAlert = applyEndUpdate(
        rearRig,
        rearChannels,
        sidesEnabled,
        blinkVal,
        orangePulse,
        rearEndVisibility
      );

      // Strictly Per-Side Flank Glows: Left flank ONLY reacts to .x (Left), Right flank ONLY reacts to .z (Right)!
      applySideFlank(
        leftSideMats,
        frontChannels.green.x,
        frontChannels.orange.x,
        frontChannels.red.x,
        rearChannels.green.x,
        rearChannels.orange.x,
        rearChannels.red.x,
        sidesEnabled,
        blinkVal,
        orangePulse,
        frontEndVisibility,
        rearEndVisibility
      );
      applySideFlank(
        rightSideMats,
        frontChannels.green.z,
        frontChannels.orange.z,
        frontChannels.red.z,
        rearChannels.green.z,
        rearChannels.orange.z,
        rearChannels.red.z,
        sidesEnabled,
        blinkVal,
        orangePulse,
        frontEndVisibility,
        rearEndVisibility
      );

      const maxO = Math.max(
        frontAlert.orangePeak * frontEndVisibility,
        rearAlert.orangePeak * rearEndVisibility
      );
      const maxR = Math.max(
        frontAlert.redPeak * frontEndVisibility,
        rearAlert.redPeak * rearEndVisibility
      );
      const anyActive = Math.max(
        frontAlert.intensity * frontEndVisibility,
        rearAlert.intensity * rearEndVisibility
      );

      _tmpSidePrimary.copy(PDC_GREEN_PRIMARY);
      let summaryPulse = 0.84;
      if (maxO > 0.001) {
        _tmpSidePrimary.lerp(PDC_ORANGE_PRIMARY, maxO);
        summaryPulse = THREE.MathUtils.lerp(summaryPulse, THREE.MathUtils.lerp(0.66, 0.96, orangePulse), maxO);
      }
      if (maxR > 0.001) {
        _tmpSidePrimary.lerp(cRedPrimary, maxR);
        summaryPulse = THREE.MathUtils.lerp(summaryPulse, THREE.MathUtils.lerp(0.09, 1.0, blinkVal), maxR);
      }

      lightSummary.color.copy(_tmpSidePrimary);
      lightSummary.intensity = anyActive * summaryPulse * 3.8;
      lightSummary.zOffset =
        (frontAlert.intensity * frontEndVisibility -
          rearAlert.intensity * rearEndVisibility) *
        2.35;
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
