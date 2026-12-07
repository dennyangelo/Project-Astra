import * as THREE from 'three';
import { WHEEL_FRONT_Z, WHEEL_REAR_Z, Z_FRONT, Z_REAR } from './astraSurface';

export interface HeadunitStageState {
  /** 0..1 visibility of the minimalist forward navigation arrow + warm ember halo under/ahead of the Astra */
  arrowVisibility: number;
  /** 0.08 in shutdown, 1.0 in idle, >1.0 on launch pulse */
  arrowEnergy: number;
  /** 0..1 expanding warm vermilion pulse wave on navigation launch */
  pulseRingProgress: number;
  /** 0..1 visibility of the 3-lane highway rails, dashed lines & route chevrons */
  roadVisibility: number;
  /** Continuous traveled distance in meters (can scroll forward OR backward in reverse parking!) */
  scrollMeters: number;
  /** 0..1 stop-bar + traffic gantry visibility */
  stoplightVisibility: number;
  /** 0 = red, 1 = green */
  stoplightIsGreen: number;
  /** 0..1 atmospheric left-lane emergency red/blue light sweep (no boxy car mesh!) */
  emergencyIntensity: number;
  /** Continuous strobe & light-pass clock */
  emergencyPhase: number;
  /** Astra's current lateral lane X offset */
  carLateralX: number;
  /** 0..1 predictive Ackermann turning-circle trajectory visibility (reverse parking / exit) */
  trajectoryVisibility: number;
  /** -1 = behind rear bumper (Reverse), +1 = ahead of front bumper (Forward exit) */
  trajectoryDir: 1 | -1;
  /** Current front wheel steering angle in radians (+ = Left/+X, - = Right/-X) */
  steerRad: number;
  /** 0..1 music visualizer overall enabled level */
  musicEnergy: number;
  /** 0..1 crisp bass kick punch (drives radial light waves & rail brightness) */
  musicBeat: number;
  /** Continuous music rhythm phase for traveling light waves */
  musicPhase: number;
  /** 0..1 parking bay ground guide lines visibility (used in Parkeren bumper/top views) */
  parkingVisibility?: number;
  timeSec: number;
}

export interface HeadunitStageRig {
  group: THREE.Group;
  update: (state: HeadunitStageState) => void;
  setAccentColor: (hex: string) => void;
  /**
   * On the map the real street is the road: the studio's ground, guide pylons and its own arrow
   * stay hidden; the stoplight gantry and the turning trajectory still show.
   */
  setOnMap: (on: boolean) => void;
  dispose: () => void;
}

export const ARROW_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Simple, Sleek Glowing Forward Navigation Arrow + Warm Vermilion Ember Bloom (#FF2B14).
 * Replaces the busy circular gauge ring with a clean automotive forward chevron pointer
 * pointing directly toward +Z (front of the Astra J), matching the user's reference glow tint.
 */
export const ARROW_FRAGMENT_SHADER = `
  uniform float uVisibility;
  uniform float uEnergy;
  uniform float uPulseRing;
  uniform float uMusicBeat;
  uniform float uMusicEnergy;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform float uArrowMix;

  varying vec2 vUv;

  // Signed distance to a clean forward-pointing chevron arrow (tip pointing toward +y = +Z world)
  float sdChevron(vec2 p, float tipY, float halfW, float sweptBack, float thick) {
    vec2 q = vec2(abs(p.x), p.y);
    vec2 a = vec2(0.0, tipY);
    vec2 b = vec2(halfW, tipY - sweptBack);
    vec2 pa = q - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - thick;
  }

  void main() {
    if (uVisibility <= 0.005) discard;

    // Plane is rotated -PI/2 around X, so vUv.y = 0 is +Z (Front) and vUv.y = 1 is -Z (Rear)!
    // Flip y so p.y > 0 points straight FORWARD (+Z) ahead of the Astra J.
    vec2 p = vec2(vUv.x * 2.0 - 1.0, (1.0 - vUv.y) * 2.0 - 1.0);
    float r = length(p);
    if (r > 1.0) discard;

    // 1. Warm luminous radial ember halo under the car (inspired directly by reference photo)
    float breath = 1.0 + 0.06 * sin(uTime * 1.9) + uMusicBeat * uMusicEnergy * 0.42;
    float emberCore = exp(-r * r * 5.2) * 0.24 * uEnergy * breath;
    float emberOuter = exp(-r * r * 1.95) * 0.14 * uEnergy * breath;

    // 2. Primary crisp forward navigation arrow ahead of front bumper (p.y around +0.58) with fwidth AA
    float dMain = sdChevron(p, 0.72, 0.26, 0.22, 0.015);
    float aaMain = max(0.010, fwidth(dMain) * 1.4);
    float mainCore = 1.0 - smoothstep(-aaMain * 0.25, aaMain, dMain);
    float mainGlow = exp(-max(0.0, dMain) * 18.0) * 0.65;

    // Subtle secondary echo chevron tucked right behind the main arrow
    float dSub = sdChevron(p, 0.56, 0.17, 0.145, 0.009);
    float aaSub = max(0.009, fwidth(dSub) * 1.4);
    float subCore = (1.0 - smoothstep(-aaSub * 0.25, aaSub, dSub)) * 0.68;
    float subGlow = exp(-max(0.0, dSub) * 22.0) * 0.34;

    // Subtle forward guidance centerline tick behind the arrow tip
    float stemMask = (1.0 - smoothstep(0.006, max(0.016, fwidth(p.x) * 1.5), abs(p.x)))
      * smoothstep(0.32, 0.44, p.y)
      * (1.0 - smoothstep(0.62, 0.69, p.y)) * 0.36;

    // 3. Expanding launch pulse wave when starting navigation
    float pulseWave = 0.0;
    if (uPulseRing > 0.001 && uPulseRing < 0.999) {
      float pr = mix(0.20, 0.96, uPulseRing);
      float fade = (1.0 - uPulseRing) * smoothstep(0.0, 0.12, uPulseRing);
      float ringSharp = exp(-pow((r - pr) / 0.020, 2.0));
      float ringSoft = exp(-pow((r - pr) / 0.085, 2.0)) * 0.45;
      pulseWave = (ringSharp + ringSoft) * fade * 1.45;
    }

    float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
    float arrowTotal = (mainCore * 1.15 + mainGlow * 0.62 + subCore * 0.62 + subGlow * 0.38 + stemMask) * uEnergy * breath * uArrowMix;
    float intensity = (emberCore + emberOuter + arrowTotal + pulseWave) * edgeFade;

    vec3 hotCoreCol = mix(uAccent, vec3(1.0, 0.62, 0.44), clamp(mainCore * 0.42 + pulseWave * 0.35, 0.0, 0.50));
    vec3 outCol = hotCoreCol * (1.12 + 0.36 * uEnergy + 0.25 * uMusicBeat * uMusicEnergy);
    float outAlpha = clamp(intensity * uVisibility, 0.0, 0.96);

    gl_FragColor = vec4(outCol, outAlpha);
  }
`;

const UNIFORM_GROUND_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

/**
 * UNIFIED DARK SATIN OBSIDIAN GROUND + 3-LANE VERMILION GPS HIGHWAY +
 * ATMOSPHERIC LEFT-LANE EMERGENCY OPTICS + REACTIVE MUSIC VISUALIZER LIGHT WAVES!
 *
 * Rendered continuously across ALL modes so the floor style is 100% uniform with zero pops:
 *  - Idle / Parkeren: Uniform deep dark obsidian surface (#030305) with ultra-clean subtle
 *    micro-grid / scrolling motion cues (so reverse parking wheel-spin feels grounded!).
 *  - GPS Driving: Seamlessly blends in crisp 3-lane highway rails, lane dividers, and
 *    far-reaching forward GPS chevrons clearly readable from high top-down GPS chase view.
 *  - Hulpdienst: Realistic high-speed red & icy-blue emergency light beam & strobe wave
 *    rushing forward down the left passing lane (x = +3.25m) — NO boxy placeholder vehicle!
 *  - Music Visualizer: Clean luminous #FF2B14 rhythmic sound-wave rings radiating outward
 *    from under the Astra J + reactive rail/chevron glow, clearly visible even zoomed far out!
 */
const UNIFORM_GROUND_FRAGMENT_SHADER = `
  uniform float uRoadVis;
  uniform float uParkingVis;
  uniform float uScroll;
  uniform float uTime;
  uniform float uStopVis;
  uniform float uStopGreen;
  uniform float uEmergency;
  uniform float uEmergencyPhase;
  uniform float uFxOnly;
  uniform float uCarX;
  uniform float uMusicEnergy;
  uniform float uMusicBeat;
  uniform float uMusicPhase;
  uniform vec3 uAccent;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  // Screen-space derivative anti-aliased line helper (eliminates ALL distant shimmer & blockiness!)
  float aaLine(float dist, float halfWidth) {
    float fw = max(fwidth(dist) * 1.15, 0.004);
    return 1.0 - smoothstep(max(0.0, halfWidth - fw * 0.5), halfWidth + fw, dist);
  }

  // Analytical anti-aliased repeating grid line (never aliases even at extreme zoomed-out GPS distance!)
  float aaGrid1D(float coord, float lineWidth) {
    float fw = max(fwidth(coord), 0.0005);
    float d = abs(fract(coord - 0.5) - 0.5) / fw;
    float line = 1.0 - smoothstep(lineWidth * 0.5, lineWidth * 0.5 + 1.35, d);
    // Smoothly attenuate moire when grid cells approach sub-pixel size
    float nyquist = 1.0 - smoothstep(0.22, 0.68, fw);
    return line * nyquist;
  }

  // Exact Euclidean signed distance to a line segment AB
  float sdSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
  }

  // Sleek modern automotive HUD chevron pointing along +Y (forward +Z)
  float sdFwdChevron(vec2 p, float halfW, float sweep, float thick) {
    vec2 q = vec2(abs(p.x), p.y);
    return sdSeg(q, vec2(0.0, sweep * 0.5), vec2(halfW, -sweep * 0.5)) - thick;
  }

  // Sleek modern automotive HUD chevron pointing toward RIGHT lane (-X in world space!)
  float sdRightChevron(vec2 p, float halfH, float sweep, float thick) {
    vec2 q = vec2(p.x, abs(p.y));
    return sdSeg(q, vec2(-sweep * 0.5, 0.0), vec2(sweep * 0.5, halfH)) - thick;
  }

  void main() {
    float x = vWorldPos.x;
    float z = vWorldPos.z;

    // Smooth long-range horizon fade into pure OLED #000000 for tilted far-horizon GPS view
    float zFadeFwd = 1.0 - smoothstep(96.0, 192.0, z);
    float zFadeBack = smoothstep(-48.0, -16.0, z);
    float xFade = 1.0 - smoothstep(13.0, 21.5, abs(x));
    float mask = zFadeFwd * zFadeBack * xFade;
    if (mask <= 0.002) discard;

    float zMove = z + uScroll;

    // 1. UNIFORM DARK SATIN OBSIDIAN SURFACE (identical cohesive ground across every mode!)
    float roadMask = 1.0 - smoothstep(4.85, 5.18, abs(x));
    float asphaltMicro = 0.0024 * sin(zMove * 2.8 + x * 1.9) + 0.0014 * cos(zMove * 1.1 - x * 1.5);
    vec3 uniformBase = vec3(0.014, 0.015, 0.019) + asphaltMicro;
    vec3 outerBase = vec3(0.005, 0.005, 0.007);
    vec3 col = mix(uniformBase, mix(outerBase, uniformBase * 1.14, roadMask), uRoadVis);

    // Subtle analytical AA architectural reference grid when parked/idle/reversing (ZERO shimmer!)
    float parkGridZ = aaGrid1D(zMove * 0.42, 0.85);
    float parkGridX = aaGrid1D(x * 0.42, 0.85);
    float parkDistFade = exp(-(x * x + z * z) * 0.013);
    col += mix(vec3(0.15, 0.17, 0.22), uAccent, 0.22) * max(parkGridZ, parkGridX) * 0.058 * (1.0 - uRoadVis) * parkDistFade;

    // Crisp realistic parking stall bay lines visible in Parkeren mode (especially clear through Voor/Achter bumper cameras!)
    if (uParkingVis > 0.01) {
      float bayRail = aaLine(abs(abs(x) - 1.55), 0.036) * smoothstep(-14.0, -2.0, z) * (1.0 - smoothstep(2.0, 14.0, z));
      float bayAdjacent = aaLine(abs(abs(x) - 4.35), 0.030) * smoothstep(-14.0, -2.0, z) * (1.0 - smoothstep(2.0, 14.0, z));
      float bayTickZ = aaGrid1D(zMove * 0.5, 0.9) * (1.0 - smoothstep(1.30, 1.52, abs(x))) * 0.35;
      float bayStopLine = (aaLine(abs(z + 6.4), 0.045) + aaLine(abs(z - 6.4), 0.045)) * (1.0 - smoothstep(1.50, 1.62, abs(x)));
      float bayFade = exp(-(x * x + z * z) * 0.009);
      col += vec3(0.28, 0.32, 0.40) * (bayRail * 0.42 + bayAdjacent * 0.22 + bayStopLine * 0.45) * bayFade * uParkingVis;
      col += mix(vec3(0.22, 0.26, 0.34), uAccent, 0.32) * bayTickZ * bayFade * uParkingVis;
    }

    // 2. 3-LANE GPS HIGHWAY GRAPHICS (razor-smooth fwidth AA at EVERY zoom level!)
    if (uRoadVis > 0.005) {
      float outsideRoad = smoothstep(5.05, 5.75, abs(x));
      float gridX = aaGrid1D(x * 0.38, 0.9);
      float gridZ = aaGrid1D(zMove * 0.18, 0.9);
      float sideGrid = max(gridX, gridZ) * outsideRoad * (0.14 + 0.14 * uMusicBeat * uMusicEnergy);
      col += uAccent * sideGrid * 0.48 * uRoadVis;

      // Crisp luminous vermilion outer highway rails (x = +-4.95m) with analytical AA + smooth silky music wave!
      float edgeDist = abs(abs(x) - 4.95);
      float edgeCore = aaLine(edgeDist, 0.068);
      float edgeGlow = exp(-edgeDist * edgeDist * 4.2) * 0.42;
      float railWave = 0.5 + 0.5 * sin(z * 0.14 - uMusicPhase * 5.4);
      float musicRailBoost = 1.0 + uMusicEnergy * (0.10 + 0.36 * uMusicBeat * railWave);
      vec3 railCol = mix(uAccent, vec3(1.0, 0.92, 0.90), uMusicEnergy * railWave * 0.18);
      col += railCol * (edgeCore * 1.28 + edgeGlow) * musicRailBoost * uRoadVis;

      // Authentic 3-lane dashed lane dividers (x = +1.68m & x = -1.68m) with smooth AA dash ends
      float laneDivDist = abs(abs(x) - 1.68);
      float dashWave = sin(zMove * 0.78);
      float dashFw = max(fwidth(dashWave) * 1.2, 0.06);
      float dashPattern = smoothstep(0.32 - dashFw, 0.32 + dashFw, dashWave);
      float laneDash = aaLine(laneDivDist, 0.052) * dashPattern;
      col += vec3(0.46, 0.50, 0.58) * laneDash * 0.62 * uRoadVis;

      // CRISP LUMINOUS WHITE GPS ROUTE LINE & FORWARD CHEVRONS (>>>) following the Astra's active lane!
      float dxCar = x - uCarX;
      float routeVis = (1.0 - uStopVis * 0.72) * (1.0 - uEmergency * 0.95) * uRoadVis;
      float routeSpan = smoothstep(2.4, 5.2, z) * (1.0 - smoothstep(82.0, 168.0, z));

      // Subtle cool-white lane guidance ribbon + razor-sharp luminous white center route line to follow
      float routeLineCore = aaLine(abs(dxCar), 0.095);
      float routeLineHalo = exp(-dxCar * dxCar * 5.8) * 0.24;
      float carpetWidth = 1.0 - smoothstep(0.55, 1.35, abs(dxCar));
      float carpetGlow = carpetWidth * smoothstep(-1.5, 3.2, z) * 0.055;
      vec3 pureWhite = vec3(0.97, 0.985, 1.0);
      col += pureWhite * (routeLineCore * 0.92 + routeLineHalo + carpetGlow) * routeSpan * routeVis;

      // Sleek SDF anti-aliased WHITE forward-streaming GPS chevrons (>>>) gliding along the white route line
      float gpsCellLen = 5.8;
      float gpsPhase = z - uTime * 9.8;
      float gpsLocalZ = (fract(gpsPhase / gpsCellLen) - 0.5) * gpsCellLen;
      float dGpsChev = sdFwdChevron(vec2(dxCar, gpsLocalZ), 0.86, 0.90, 0.052);
      float gpsCore = aaLine(max(0.0, dGpsChev), 0.024);
      float gpsGlow = exp(-max(0.0, dGpsChev) * 4.8) * 0.26;
      col += pureWhite * (gpsCore * 0.96 + gpsGlow) * routeSpan * routeVis;

      // on the map the map's own street is the road: only the scene's light effects are drawn
      // (added onto it), not the stage's asphalt, rails and chevrons
      if (uFxOnly > 0.5) col = vec3(0.0);

      // 3. Stoplight luminous horizontal stop-bar ahead at z = +5.4m
      if (uStopVis > 0.01) {
        float barDist = abs(z - 5.4);
        float inRoad = 1.0 - smoothstep(4.55, 4.95, abs(x));
        float barCore = aaLine(barDist, 0.14) * inRoad;
        float barBloom = exp(-barDist * barDist * 0.38) * inRoad * 0.54;
        vec3 stopCol = mix(uAccent, vec3(0.07, 0.92, 0.42), uStopGreen);
        col += stopCol * (barCore * 1.65 + barBloom) * uStopVis * uRoadVis;
      }

      // 4. SLEEK AR-HUD EMERGENCY LANE OPTICS & RAZOR-SMOOTH CHEVRON ARROWS!
      if (uEmergency > 0.01) {
        float inLeftLane = smoothstep(1.66, 2.02, x) * (1.0 - smoothstep(4.62, 4.96, x));
        float inRightLane = smoothstep(-4.85, -4.52, x) * (1.0 - smoothstep(-2.02, -1.70, x));
        float st = fract(uEmergencyPhase * 3.4);
        float blueFlash = step(st, 0.14) + step(0.20, st) * step(st, 0.34);
        float redFlash = step(0.50, st) * step(st, 0.64) + step(0.70, st) * step(st, 0.84);
        vec3 blueEm = vec3(0.06, 0.56, 1.0);
        vec3 cyanHud = vec3(0.52, 0.88, 1.0);
        vec3 redEm = vec3(1.0, 0.14, 0.08);
        vec3 strobeCol = blueEm * max(0.16, blueFlash) + redEm * max(0.16, redFlash);

        // Sweeping overtaking light cone rushing forward down LEFT passing lane (x = +3.25m)
        float passZ = mix(-22.0, 74.0, fract(uEmergencyPhase * 0.27));
        float dPassZ = z - passZ;
        float dPassX = x - 3.25;
        float lightCone = exp(-(dPassX * dPassX) * 0.40 - (dPassZ * dPassZ) * (dPassZ > 0.0 ? 0.011 : 0.052));
        float beamWash = exp(-(dPassX * dPassX) * 0.14 - (dPassZ * dPassZ) * 0.0075) * 0.42;
        col += strobeCol * (lightCone * 1.32 + beamWash + inLeftLane * 0.09) * uEmergency * uRoadVis;

        // A. SLEEK DOUBLE-NESTED RUSHING AR-HUD CHEVRONS ON LEFT PASSING LANE (x = +3.25m)
        float emSpanZ = smoothstep(-10.0, -2.5, z) * (1.0 - smoothstep(44.0, 78.0, z));
        float emCell = 4.6;
        float emLocalZ = (fract((z - uEmergencyPhase * 16.5) / emCell) - 0.5) * emCell;
        vec2 emP = vec2(x - 3.25, emLocalZ);
        // Primary sleek wide chevron + crisp nested inner accent chevron
        float dEmMain = sdFwdChevron(emP, 1.02, 1.10, 0.058);
        float dEmSub = sdFwdChevron(emP + vec2(0.0, 0.58), 0.66, 0.72, 0.038);
        float emMainCore = aaLine(max(0.0, dEmMain), 0.022);
        float emMainGlow = exp(-max(0.0, dEmMain) * 4.2) * 0.48;
        float emSubCore = aaLine(max(0.0, dEmSub), 0.018) * 0.72;
        float emSubGlow = exp(-max(0.0, dEmSub) * 5.0) * 0.26;
        // Soft lane border accents framing the clear emergency corridor
        float leftCorridorRails = (aaLine(abs(x - 1.92), 0.028) + aaLine(abs(x - 4.58), 0.028)) * emSpanZ * 0.36;
        vec3 leftArrowCol = mix(blueEm, cyanHud, 0.52 + 0.28 * blueFlash);
        col += leftArrowCol * ((emMainCore + emMainGlow + emSubCore + emSubGlow) * inLeftLane * emSpanZ * 1.18 + leftCorridorRails) * uEmergency * uRoadVis;

        // Subtle crisp white headlight spill from the passing emergency vehicle
        float whiteHead = exp(-(dPassX * dPassX) * 0.9 - pow(max(0.0, dPassZ - 4.5), 2.0) * 0.024) * smoothstep(-1.5, 4.0, dPassZ);
        col += vec3(0.88, 0.94, 1.0) * whiteHead * 0.46 * uEmergency * uRoadVis;

        // B. SLEEK SEQUENTIALLY PULSING RIGHT-YIELD AR-HUD CHEVRONS (› › ›) guiding smoothly into RIGHT lane (-X)!
        float yieldSpanZ = smoothstep(2.2, 5.2, z) * (1.0 - smoothstep(28.0, 42.0, z));
        float yCellLen = 4.8;
        float yLocalZ = (fract((z - uTime * 4.2) / yCellLen) - 0.5) * yCellLen;
        float pulseSeq = fract(uTime * 1.45);
        float yieldSum = 0.0;
        // 3 graceful nested right-pointing chevrons sliding smoothly from x = +0.25 -> -0.75 -> -1.75 (into right lane!)
        for (int k = 0; k < 3; k++) {
          float fk = float(k);
          float cx = 0.28 - fk * 0.95;
          float wave = 0.32 + 0.68 * pow(max(0.0, sin((pulseSeq - fk * 0.24) * 6.28318) * 0.5 + 0.5), 1.6);
          float dR = sdRightChevron(vec2(x - cx, yLocalZ), 0.62, 0.56, 0.044);
          float cR = aaLine(max(0.0, dR), 0.018);
          float gR = exp(-max(0.0, dR) * 4.8) * 0.42;
          yieldSum += (cR + gR) * wave;
        }
        vec3 yieldAmber = vec3(1.0, 0.66, 0.14);
        vec3 yieldGold = vec3(1.0, 0.86, 0.48);
        col += mix(yieldAmber, yieldGold, 0.35) * min(1.5, yieldSum) * yieldSpanZ * 1.08 * uEmergency * uRoadVis;

        // C. Sleek steady forward safe-lane guide chevrons down the RIGHT lane (x = -3.25m)
        float rCellLen = 5.0;
        float rLocalZ = (fract((z - uTime * 7.6) / rCellLen) - 0.5) * rCellLen;
        float dRChev = sdFwdChevron(vec2(x + 3.25, rLocalZ), 0.82, 0.84, 0.048);
        float rCore = aaLine(max(0.0, dRChev), 0.020);
        float rGlow = exp(-max(0.0, dRChev) * 4.8) * 0.32;
        float rSpan = smoothstep(2.0, 5.2, z) * (1.0 - smoothstep(42.0, 74.0, z));
        col += mix(yieldAmber, yieldGold, 0.40) * (rCore * 0.88 + rGlow) * inRightLane * rSpan * uEmergency * uRoadVis;
        col += yieldAmber * inRightLane * 0.055 * uEmergency * uRoadVis;
      }
    }

    // 5. SUBTLE, REFINED AUTOMOTIVE MUSIC LIGHT REACTION (velvety underglow + silky rail/grid pulse, NO spiky shapes!)
    if (uMusicEnergy > 0.01 && uFxOnly < 0.5) {
      vec2 carRel = vec2((x - uCarX) * 0.85, z * 0.42);
      float distSq = dot(carRel, carRel);

      float softAura = exp(-distSq * 0.16) * (0.07 + 0.14 * uMusicBeat);
      float roadSideBand = smoothstep(4.2, 5.1, abs(x)) * (1.0 - smoothstep(6.2, 10.5, abs(x)));
      float travelingPulse = 0.5 + 0.5 * sin(z * 0.20 - uMusicPhase * 8.2);
      float railAura = roadSideBand * travelingPulse * (0.08 + 0.22 * uMusicBeat) * uRoadVis;
      float parkRipple = exp(-distSq * 0.05) * (0.04 + 0.09 * uMusicBeat) * (1.0 - uRoadVis);

      vec3 vizCol = mix(uAccent, vec3(1.0, 0.52, 0.28), uMusicBeat * 0.22);
      col += vizCol * (softAura + railAura + parkRipple) * uMusicEnergy;
    }

    gl_FragColor = vec4(col, mask);
  }
`;

/**
 * Predictive Ackermann Turning-Circle Trajectory Guide ("draaicirkel voorspelling")
 * Dynamically computes true curved wheel-track ribbons & distance crossbars (Red / Orange / Green)
 * extending smoothly behind the rear bumper (Reverse) or ahead of the front bumper (Forward exit).
 * Zero per-frame heap allocations!
 */
function buildTrajectoryGuideRig(accentColor: THREE.Color) {
  const group = new THREE.Group();
  group.name = 'AstraTurningTrajectory';
  group.visible = false;

  const WHEELBASE = WHEEL_FRONT_Z - WHEEL_REAR_Z; // ~2.71m
  const HALF_TRACK = 0.855;
  const SEGMENTS = 36;
  const MAX_ARC_LEN = 4.65;

  const createRibbonMesh = (
    numSegs: number,
    vertexColors: boolean,
    opacity: number,
    renderOrder: number
  ) => {
    const vertCount = (numSegs + 1) * 2;
    const positions = new Float32Array(vertCount * 3);
    const colors = vertexColors ? new Float32Array(vertCount * 3) : null;
    const indices: number[] = [];
    for (let i = 0; i < numSegs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, d, a, d, b);
    }
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    if (colors) {
      const colAttr = new THREE.BufferAttribute(colors, 3);
      geo.setAttribute('color', colAttr);
    }
    geo.setIndex(indices);

    const mat = new THREE.MeshBasicMaterial({
      color: vertexColors ? 0xffffff : accentColor.clone(),
      vertexColors,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = renderOrder;
    group.add(mesh);
    return { geo, mat, mesh, posAttr, positions, colors };
  };

  // Left & Right outer wheel-track ribbons + subtle translucent swept-path carpet + 3 distance crossbars
  const leftTrack = createRibbonMesh(SEGMENTS, true, 0.92, 6);
  const rightTrack = createRibbonMesh(SEGMENTS, true, 0.92, 6);
  const sweptCarpet = createRibbonMesh(SEGMENTS, true, 0.18, 5);
  const barRed = createRibbonMesh(10, false, 0.92, 7);
  const barOrange = createRibbonMesh(10, false, 0.86, 7);
  const barGreen = createRibbonMesh(10, false, 0.78, 7);

  const cRed = accentColor.clone();
  const cOrange = new THREE.Color('#FF8C00');
  const cGreen = new THREE.Color('#10E868');
  const _tmpCol = new THREE.Color();

  const paintTrackColors = () => {
    for (const track of [leftTrack, rightTrack, sweptCarpet]) {
      const cols = track.colors!;
      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        // Distance fade: Red near bumper (0..0.28) -> Orange mid (0.28..0.60) -> Green far (0.60..1.0)
        if (u < 0.30) {
          _tmpCol.copy(cRed).lerp(cOrange, THREE.MathUtils.smoothstep(u, 0.16, 0.30));
        } else if (u < 0.62) {
          _tmpCol.copy(cOrange).lerp(cGreen, THREE.MathUtils.smoothstep(u, 0.45, 0.62));
        } else {
          _tmpCol.copy(cGreen);
        }
        // Taper tail brightness softly at the far end
        const fade = 1.0 - THREE.MathUtils.smoothstep(u, 0.78, 1.0);
        const mult = track === sweptCarpet ? fade * 0.75 : fade;
        const idx0 = i * 2 * 3;
        const idx1 = (i * 2 + 1) * 3;
        cols[idx0] = _tmpCol.r * mult;
        cols[idx0 + 1] = _tmpCol.g * mult;
        cols[idx0 + 2] = _tmpCol.b * mult;
        cols[idx1] = _tmpCol.r * mult;
        cols[idx1 + 1] = _tmpCol.g * mult;
        cols[idx1 + 2] = _tmpCol.b * mult;
      }
      (track.geo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    }
    barRed.mat.color.copy(cRed);
    barOrange.mat.color.copy(cOrange);
    barGreen.mat.color.copy(cGreen);
  };
  paintTrackColors();

  // Evaluate world point along the predicted Ackermann turning path at arc distance `s` & lateral offset `lat`
  const evalAckermannPt = (
    s: number,
    lat: number,
    dir: 1 | -1,
    kappa: number,
    outX: { x: number; z: number }
  ) => {
    const zStart = dir === -1 ? Z_REAR - 0.10 : Z_FRONT + 0.10;
    const zPivot = WHEEL_REAR_Z; // Ackermann instant center lies on rear axle line!

    if (Math.abs(kappa) < 0.0025) {
      outX.x = lat;
      outX.z = zStart + dir * s;
      return;
    }

    const R = 1.0 / kappa; // Signed turning radius (+ = Left/+X center, - = Right/-X center)
    const theta = dir * (s / R); // Angle swept around turning center (R, zPivot)
    const z0 = zStart - zPivot;
    const dx0 = lat - R;

    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    // Rotate (dx0, z0) around rear-axle turning center (R, zPivot)
    outX.x = R + dx0 * cosT + z0 * sinT;
    outX.z = zPivot - dx0 * sinT + z0 * cosT;
  };

  const _ptA = { x: 0, z: 0 };
  const _ptB = { x: 0, z: 0 };

  const updateCrossbar = (
    bar: ReturnType<typeof createRibbonMesh>,
    sDist: number,
    dir: 1 | -1,
    kappa: number,
    barHalfThick: number
  ) => {
    const segs = 10;
    const y = 0.044;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const lat = THREE.MathUtils.lerp(-HALF_TRACK, HALF_TRACK, u);
      evalAckermannPt(sDist - barHalfThick, lat, dir, kappa, _ptA);
      evalAckermannPt(sDist + barHalfThick, lat, dir, kappa, _ptB);

      const i0 = i * 2 * 3;
      const i1 = (i * 2 + 1) * 3;
      bar.positions[i0] = _ptA.x;
      bar.positions[i0 + 1] = y;
      bar.positions[i0 + 2] = _ptA.z;
      bar.positions[i1] = _ptB.x;
      bar.positions[i1 + 1] = y;
      bar.positions[i1 + 2] = _ptB.z;
    }
    bar.posAttr.needsUpdate = true;
  };

  return {
    group,
    setAccentColor(col: THREE.Color) {
      cRed.copy(col);
      paintTrackColors();
    },
    update(visibility: number, dir: 1 | -1, steerRad: number) {
      group.visible = visibility > 0.01;
      if (!group.visible) return;

      const clampedSteer = THREE.MathUtils.clamp(steerRad, -0.58, 0.58);
      const kappa = Math.tan(clampedSteer) / WHEELBASE;
      const halfLineW = 0.046;
      const yLine = 0.042;
      const yCarpet = 0.036;

      for (let i = 0; i <= SEGMENTS; i++) {
        const s = (i / SEGMENTS) * MAX_ARC_LEN;
        const i0 = i * 2 * 3;
        const i1 = (i * 2 + 1) * 3;

        // Left wheel-track ribbon (+HALF_TRACK)
        evalAckermannPt(s, HALF_TRACK - halfLineW, dir, kappa, _ptA);
        evalAckermannPt(s, HALF_TRACK + halfLineW, dir, kappa, _ptB);
        leftTrack.positions[i0] = _ptA.x;
        leftTrack.positions[i0 + 1] = yLine;
        leftTrack.positions[i0 + 2] = _ptA.z;
        leftTrack.positions[i1] = _ptB.x;
        leftTrack.positions[i1 + 1] = yLine;
        leftTrack.positions[i1 + 2] = _ptB.z;

        // Right wheel-track ribbon (-HALF_TRACK)
        evalAckermannPt(s, -HALF_TRACK - halfLineW, dir, kappa, _ptA);
        evalAckermannPt(s, -HALF_TRACK + halfLineW, dir, kappa, _ptB);
        rightTrack.positions[i0] = _ptA.x;
        rightTrack.positions[i0 + 1] = yLine;
        rightTrack.positions[i0 + 2] = _ptA.z;
        rightTrack.positions[i1] = _ptB.x;
        rightTrack.positions[i1 + 1] = yLine;
        rightTrack.positions[i1 + 2] = _ptB.z;

        // Swept translucent corridor between left & right tracks
        evalAckermannPt(s, -HALF_TRACK + 0.04, dir, kappa, _ptA);
        evalAckermannPt(s, HALF_TRACK - 0.04, dir, kappa, _ptB);
        sweptCarpet.positions[i0] = _ptA.x;
        sweptCarpet.positions[i0 + 1] = yCarpet;
        sweptCarpet.positions[i0 + 2] = _ptA.z;
        sweptCarpet.positions[i1] = _ptB.x;
        sweptCarpet.positions[i1 + 1] = yCarpet;
        sweptCarpet.positions[i1 + 2] = _ptB.z;
      }

      leftTrack.posAttr.needsUpdate = true;
      rightTrack.posAttr.needsUpdate = true;
      sweptCarpet.posAttr.needsUpdate = true;

      // 3 crisp curved distance tick crossbars (0.85m Red, 1.95m Orange, 3.25m Green)
      updateCrossbar(barRed, 0.85, dir, kappa, 0.032);
      updateCrossbar(barOrange, 1.95, dir, kappa, 0.028);
      updateCrossbar(barGreen, 3.25, dir, kappa, 0.025);

      leftTrack.mat.opacity = 0.92 * visibility;
      rightTrack.mat.opacity = 0.92 * visibility;
      sweptCarpet.mat.opacity = 0.16 * visibility;
      barRed.mat.opacity = 0.90 * visibility;
      barOrange.mat.opacity = 0.82 * visibility;
      barGreen.mat.opacity = 0.72 * visibility;
    },
    dispose() {
      for (const item of [
        leftTrack,
        rightTrack,
        sweptCarpet,
        barRed,
        barOrange,
        barGreen,
      ]) {
        item.geo.dispose();
        item.mat.dispose();
      }
    },
  };
}

export function buildHeadunitStage(
  scene: THREE.Object3D,
  accentHex = '#FF2B14'
): HeadunitStageRig {
  const group = new THREE.Group();
  group.name = 'AstraHeadunitStage';
  scene.add(group);

  const accentColor = new THREE.Color(accentHex);

  // 1. Sleek Minimalist Forward Navigation Arrow + Warm Vermilion Ember Bloom (replaces busy circle!)
  const arrowGeo = new THREE.PlaneGeometry(7.8, 7.8);
  const arrowMat = new THREE.ShaderMaterial({
    uniforms: {
      uVisibility: { value: 1.0 },
      uEnergy: { value: 1.0 },
      uPulseRing: { value: 0.0 },
      uMusicBeat: { value: 0.0 },
      uMusicEnergy: { value: 0.0 },
      uTime: { value: 0.0 },
      uAccent: { value: accentColor.clone() },
      uArrowMix: { value: 1.0 },
    },
    vertexShader: ARROW_VERTEX_SHADER,
    fragmentShader: ARROW_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const arrowMesh = new THREE.Mesh(arrowGeo, arrowMat);
  arrowMesh.rotation.x = -Math.PI / 2;
  arrowMesh.position.set(0, 0.012, 0.45);
  arrowMesh.renderOrder = 2;
  group.add(arrowMesh);

  // 2. UNIFORM DARK SATIN OBSIDIAN GROUND + EXTENDED 3-LANE GPS HIGHWAY + EMERGENCY OPTICS + PARKING BAYS
  const roadGeo = new THREE.PlaneGeometry(46, 290, 1, 1);
  const roadMat = new THREE.ShaderMaterial({
    uniforms: {
      uRoadVis: { value: 0.0 },
      uParkingVis: { value: 0.0 },
      uScroll: { value: 0.0 },
      uTime: { value: 0.0 },
      uStopVis: { value: 0.0 },
      uStopGreen: { value: 0.0 },
      uEmergency: { value: 0.0 },
      uEmergencyPhase: { value: 0.0 },
      uFxOnly: { value: 0.0 },
      uCarX: { value: 0.0 },
      uMusicEnergy: { value: 0.0 },
      uMusicBeat: { value: 0.0 },
      uMusicPhase: { value: 0.0 },
      uAccent: { value: accentColor.clone() },
    },
    vertexShader: UNIFORM_GROUND_VERTEX_SHADER,
    fragmentShader: UNIFORM_GROUND_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
  });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(0, 0.004, 88);
  roadMesh.renderOrder = 0;
  group.add(roadMesh);

  // 3. Minimalist Obsidian Highway Guide Pylons & Smooth Red-to-White Musical Beacons (InstancedMesh)
  const pylonCountPerSide = 24;
  const totalPylons = pylonCountPerSide * 2;
  const pylonSpacing = 8.5;
  const pylonSpan = pylonCountPerSide * pylonSpacing;

  const poleGeo = new THREE.BoxGeometry(0.11, 3.6, 0.11);
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0x0b0c10,
    roughness: 0.52,
    metalness: 0.58,
    transparent: true,
    opacity: 0,
  });
  const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, totalPylons);
  poleInst.frustumCulled = false;
  group.add(poleInst);

  const beaconGeo = new THREE.BoxGeometry(0.32, 0.068, 0.18);
  // Keep material color pure white so per-instance colors smoothly morph from crimson red <-> pure white!
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0,
  });
  const beaconInst = new THREE.InstancedMesh(beaconGeo, beaconMat, totalPylons);
  beaconInst.frustumCulled = false;
  for (let i = 0; i < totalPylons; i++) {
    beaconInst.setColorAt(i, accentColor);
  }
  if (beaconInst.instanceColor) beaconInst.instanceColor.needsUpdate = true;
  group.add(beaconInst);

  // 4. Minimalist Overhead Stoplight Gantry Beam (visible only during stoplight mode)
  const stopGantryGroup = new THREE.Group();
  stopGantryGroup.position.set(0, 0, 8.8);
  stopGantryGroup.visible = false;
  group.add(stopGantryGroup);

  const gantryMat = new THREE.MeshStandardMaterial({
    color: 0x0d0f14,
    roughness: 0.45,
    metalness: 0.72,
    transparent: true,
    opacity: 0,
  });
  const gantryPoleGeo = new THREE.BoxGeometry(0.16, 4.5, 0.16);
  const gantryBeamGeo = new THREE.BoxGeometry(11.4, 0.16, 0.22);
  const leftPost = new THREE.Mesh(gantryPoleGeo, gantryMat);
  leftPost.position.set(5.6, 2.25, 0);
  const rightPost = new THREE.Mesh(gantryPoleGeo, gantryMat);
  rightPost.position.set(-5.6, 2.25, 0);
  const crossBeam = new THREE.Mesh(gantryBeamGeo, gantryMat);
  crossBeam.position.set(0, 4.45, 0);
  stopGantryGroup.add(leftPost, rightPost, crossBeam);

  const signalLampMat = new THREE.MeshBasicMaterial({
    color: accentColor.clone(),
    transparent: true,
    opacity: 0,
  });
  const signalLampGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24);
  const signalLampCenter = new THREE.Mesh(signalLampGeo, signalLampMat);
  signalLampCenter.rotation.x = Math.PI / 2;
  signalLampCenter.position.set(0, 4.18, -0.14);
  stopGantryGroup.add(signalLampCenter);

  // 5. Predictive Ackermann Turning-Circle Trajectory Guide (Reverse Parking / Forward Exit!)
  const trajectoryRig = buildTrajectoryGuideRig(accentColor);
  group.add(trajectoryRig.group);

  // Pre-allocated scratch helpers (zero GC in loop)
  const _dummy = new THREE.Object3D();
  const _redColor = new THREE.Color('#FF2B14');
  const _greenColor = new THREE.Color('#10E868');
  const _pureWhite = new THREE.Color('#FFFFFF');
  const _instColor = new THREE.Color();

  let onMap = false;
  return {
    group,
    setOnMap(on: boolean) {
      onMap = on;
      // on the map the road only adds its light effects (emergency sweep, stop bar) onto the map's
      // street; shown only while one of them is on (update)
      roadMat.uniforms.uFxOnly.value = on ? 1 : 0;
      roadMat.blending = on ? THREE.AdditiveBlending : THREE.NormalBlending;
      roadMat.needsUpdate = true;
      if (on) { arrowMesh.visible = false; roadMesh.visible = false; poleInst.visible = false; beaconInst.visible = false; }
      else roadMesh.visible = true;
    },
    setAccentColor(hex: string) {
      accentColor.set(hex || '#FF2B14');
      _redColor.copy(accentColor);
      arrowMat.uniforms.uAccent.value.copy(accentColor);
      roadMat.uniforms.uAccent.value.copy(accentColor);
      trajectoryRig.setAccentColor(accentColor);
    },
    update(state: HeadunitStageState) {
      // Forward navigation arrow + warm ember halo
      arrowMesh.visible = !onMap && state.arrowVisibility > 0.005;
      arrowMesh.position.x = state.carLateralX;
      arrowMat.uniforms.uVisibility.value = state.arrowVisibility;
      arrowMat.uniforms.uEnergy.value = state.arrowEnergy;
      arrowMat.uniforms.uPulseRing.value = state.pulseRingProgress;
      arrowMat.uniforms.uMusicBeat.value = state.musicBeat;
      arrowMat.uniforms.uMusicEnergy.value = state.musicEnergy;
      arrowMat.uniforms.uTime.value = state.timeSec;

      // Unified Obsidian Ground + GPS Highway + Emergency Optics + Parking Bays + Music Waves
      const roadVis = state.roadVisibility;
      roadMat.uniforms.uRoadVis.value = roadVis;
      roadMat.uniforms.uParkingVis.value = state.parkingVisibility ?? 0;
      roadMat.uniforms.uScroll.value = state.scrollMeters;
      roadMat.uniforms.uTime.value = state.timeSec;
      roadMat.uniforms.uStopVis.value = state.stoplightVisibility;
      roadMat.uniforms.uStopGreen.value = state.stoplightIsGreen;
      roadMat.uniforms.uEmergency.value = state.emergencyIntensity;
      roadMat.uniforms.uEmergencyPhase.value = state.emergencyPhase;
      if (onMap) roadMesh.visible = roadVis > 0.01 && (state.emergencyIntensity > 0.01 || state.stoplightVisibility > 0.01);
      roadMat.uniforms.uCarX.value = state.carLateralX;
      roadMat.uniforms.uMusicEnergy.value = state.musicEnergy;
      roadMat.uniforms.uMusicBeat.value = state.musicBeat;
      roadMat.uniforms.uMusicPhase.value = state.musicPhase;

      // Scrolling Obsidian Highway Light Pylons (ultra-smooth Red <-> White wave per lamppost in Music Mode!)
      const showPylons = !onMap && roadVis > 0.02;
      poleInst.visible = showPylons;
      beaconInst.visible = showPylons;
      if (showPylons) {
        poleMat.opacity = roadVis * 0.88;
        beaconMat.opacity = Math.min(1, roadVis * (0.85 + 0.15 * state.musicEnergy));

        const zWrapOffset =
          ((state.scrollMeters % pylonSpacing) + pylonSpacing) % pylonSpacing;
        let idx = 0;
        for (let i = 0; i < pylonCountPerSide; i++) {
          const zPos = i * pylonSpacing - zWrapOffset - 22.0;
          const distFade =
            1.0 - THREE.MathUtils.smoothstep(zPos, 74.0, pylonSpan - 20.0);
          const scaleY = Math.max(0.01, distFade);

          // Silky continuous sinusoidal Red <-> White wave sweeping along the roadside lampposts!
          const wave = 0.5 + 0.5 * Math.sin(state.musicPhase * 3.8 - zPos * 0.11);
          const smoothWave = THREE.MathUtils.smoothstep(wave, 0.12, 0.90);
          const whiteMix =
            state.musicEnergy * smoothWave * (0.58 + 0.42 * state.musicBeat);
          const beatScale = 1.0 + whiteMix * 0.32;

          for (const side of [1, -1] as const) {
            const xPos = side * 6.05;
            _dummy.position.set(xPos, 1.8 * scaleY, zPos);
            _dummy.scale.set(1, scaleY, 1);
            _dummy.rotation.set(0, 0, 0);
            _dummy.updateMatrix();
            poleInst.setMatrixAt(idx, _dummy.matrix);

            _dummy.position.set(xPos - side * 0.12, 3.56 * scaleY, zPos);
            _dummy.scale.set(beatScale, scaleY * beatScale, 1);
            _dummy.updateMatrix();
            beaconInst.setMatrixAt(idx, _dummy.matrix);

            // Slight graceful L/R shimmer offset for organic musical flow
            const sideShift = side === 1 ? 0 : 0.14;
            const sideWave =
              0.5 + 0.5 * Math.sin(state.musicPhase * 3.8 - zPos * 0.11 + sideShift);
            const sideWhiteMix =
              state.musicEnergy *
              THREE.MathUtils.smoothstep(sideWave, 0.12, 0.90) *
              (0.62 + 0.38 * state.musicBeat);
            _instColor.copy(accentColor).lerp(_pureWhite, sideWhiteMix);
            beaconInst.setColorAt(idx, _instColor);
            idx++;
          }
        }
        poleInst.instanceMatrix.needsUpdate = true;
        beaconInst.instanceMatrix.needsUpdate = true;
        if (beaconInst.instanceColor) beaconInst.instanceColor.needsUpdate = true;
      }

      // Stoplight overhead gantry
      const showGantry = state.stoplightVisibility > 0.02;
      stopGantryGroup.visible = showGantry;
      if (showGantry) {
        gantryMat.opacity = state.stoplightVisibility * 0.94;
        signalLampMat.opacity = state.stoplightVisibility * 0.98;
        signalLampMat.color
          .copy(_redColor)
          .lerp(_greenColor, state.stoplightIsGreen);
      }

      // Predictive Ackermann turning-circle trajectory lines
      trajectoryRig.group.position.x = state.carLateralX;
      trajectoryRig.update(
        state.trajectoryVisibility,
        state.trajectoryDir,
        state.steerRad
      );
    },
    dispose() {
      arrowGeo.dispose();
      arrowMat.dispose();
      roadGeo.dispose();
      roadMat.dispose();
      poleGeo.dispose();
      poleMat.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      gantryPoleGeo.dispose();
      gantryBeamGeo.dispose();
      gantryMat.dispose();
      signalLampGeo.dispose();
      signalLampMat.dispose();
      trajectoryRig.dispose();
    },
  };
}
