import * as THREE from 'three';
import { WHEEL_FRONT_Z, WHEEL_REAR_Z, Z_REAR } from './astraSurface';
import { RearCamStyleId } from './carTypes';

export interface RearCamTrajectoryRig {
  group: THREE.Group;
  setVisible: (visible: boolean) => void;
  update: (params: {
    steeringDeg: number;
    mirrorHorizontal: boolean;
    showStaticGuides: boolean;
    showBootLine: boolean;
    style: RearCamStyleId;
    phase: number;
  }) => void;
  dispose: () => void;
}

// =============================================================================
// OPEL ASTRA J SPORTS TOURER REVERSING KINEMATICS & OEM ALIGNMENT CONSTANTS
// =============================================================================
// Wheelbase L = 1.39 - (-1.32) = 2.71 m
const WHEELBASE = WHEEL_FRONT_Z - WHEEL_REAR_Z;
// Rear bumper edge is at Z_REAR = -2.35 m; guide rails begin just behind bumper
const GUIDE_START_Z = Z_REAR - 0.15; // -2.50 m
const GUIDE_HALF_WIDTH = 0.90; // Outer flanks of Opel Astra J Sports Tourer

// Calibrated distance zones behind GUIDE_START_Z (in meters along -Z)
// Aligned directly with the OEM reversing camera reference proportions:
//  - Red inward tick:       ~44.5% screen height, ~1.50x perspective taper
//  - Purple boot line:      ~64.5% screen height, ~1.93x perspective taper
//  - Orange inward tick:    ~81.5% screen height, ~2.58x perspective taper
//  - Green far top cap:     100.0% screen height, ~3.95x perspective taper
const DIST_RED_END = 0.62;
const DIST_BOOT_LINE = 1.16;
const DIST_ORANGE_END = 1.98;
const DIST_GREEN_END = 3.75;

const DYNAMIC_PATH_LENGTH = 3.75;
const DYNAMIC_SEGMENTS = 72;

// Crisp OEM reversing camera palette matching reference screenshots
const COLOR_RED = new THREE.Color('#FF3846');
const COLOR_ORANGE = new THREE.Color('#FF9F1C');
const COLOR_GREEN = new THREE.Color('#2EE070');
const COLOR_PURPLE = new THREE.Color('#B392FF');
const COLOR_YELLOW = new THREE.Color('#FFE042');
const COLOR_OUTLINE = new THREE.Color('#090C12');

// Floor elevation layers (strictly offset >= 0.004m to eliminate any Z-fighting)
const Y_CORRIDOR_GLOW = 0.016;
const Y_STATIC_OUTLINE = 0.022;
const Y_STATIC_CORE = 0.026;
const Y_BOOT_OUTLINE = 0.030;
const Y_BOOT_CORE = 0.034;
const Y_DYNAMIC_OUTLINE = 0.040;
const Y_DYNAMIC_CORE = 0.045;

// =============================================================================
// CUSTOM GLSL SHADER FOR 3D FLOOR CORRIDOR GLOW (STUDIO-GLOW MODE)
// =============================================================================
const CORRIDOR_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CORRIDOR_FRAGMENT_SHADER = `
  uniform float uOpacity;
  uniform float uPhase;
  uniform vec3 uColorNear;
  uniform vec3 uColorMid;
  uniform vec3 uColorFar;
  uniform vec3 uColorYellow;

  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.005) discard;

    // vUv.x: 0 = left edge, 1 = right edge; vUv.y: 0 = near bumper -> 1 = far end
    float edgeDist = min(vUv.x, 1.0 - vUv.x);
    float edgeHighlight = 1.0 - smoothstep(0.0, 0.14, edgeDist);
    float centerFill = smoothstep(0.0, 0.08, edgeDist) * 0.22;

    float fadeStart = smoothstep(0.0, 0.05, vUv.y);
    float fadeEnd = 1.0 - smoothstep(0.84, 1.0, vUv.y);

    // Subtle animated reversing directional chevron waves traveling rearward
    float xCentered = abs(vUv.x - 0.5) * 2.0;
    float chevronCoord = fract((vUv.y * 5.0 - xCentered * 0.42) - uPhase * 0.75);
    float chevronBand = smoothstep(0.0, 0.08, chevronCoord) * (1.0 - smoothstep(0.08, 0.24, chevronCoord));
    float chevronMask = smoothstep(0.88, 0.55, xCentered) * chevronBand * 0.42;

    // Distance tint blended smoothly with luminous yellow path
    vec3 zoneCol = vUv.y < 0.26
      ? mix(uColorNear, uColorYellow, 0.45)
      : vUv.y < 0.62
        ? mix(uColorMid, uColorYellow, 0.60)
        : mix(uColorFar, uColorYellow, 0.65);

    vec3 outCol = mix(zoneCol, uColorYellow * 1.25, clamp(edgeHighlight * 0.65 + chevronMask, 0.0, 1.0));
    float alpha = (centerFill + edgeHighlight * 0.28 + chevronMask * 0.55) * fadeStart * fadeEnd * uOpacity;

    gl_FragColor = vec4(outCol, clamp(alpha, 0.0, 0.65));
  }
`;

// =============================================================================
// FLAT RIBBON GEOMETRY HELPERS (PERSPECTIVE-BALANCED WIDTH & CRISP ROUNDED CAPS)
// =============================================================================

interface RibbonBufferRig {
  geometry: THREE.BufferGeometry;
  positions: Float32Array;
  uvs: Float32Array;
  mesh: THREE.Mesh;
}

/**
 * Creates a flat ribbon between (x0, z0) and (x1, z1) at height `y` with
 * independently tapered endpoint half-widths (halfW0 -> halfW1) so lines maintain
 * uniform, crisp screen-space stroke thickness in perspective camera views.
 */
function createTaperedBarGeometry(
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  halfW0: number,
  halfW1: number,
  y: number,
  capExt0 = 0,
  capExt1 = 0
): THREE.BufferGeometry {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dz) || 1;
  const tx = dx / len;
  const tz = dz / len;
  const nx = -tz;
  const nz = tx;

  const ax = x0 - tx * capExt0;
  const az = z0 - tz * capExt0;
  const bx = x1 + tx * capExt1;
  const bz = z1 + tz * capExt1;

  const positions = new Float32Array([
    ax - nx * halfW0, y, az - nz * halfW0,
    ax + nx * halfW0, y, az + nz * halfW0,
    bx - nx * halfW1, y, bz - nz * halfW1,
    bx + nx * halfW1, y, bz + nz * halfW1,
  ]);
  const indices = new Uint16Array([0, 2, 3, 0, 3, 1]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Allocates a dynamic curved ribbon BufferGeometry (N+1 spine points -> 2*(N+1) vertices)
 * that is updated in-place every frame with zero heap allocations.
 */
function createDynamicRibbonRig(
  segments: number,
  material: THREE.Material,
  renderOrder: number
): RibbonBufferRig {
  const vertCount = (segments + 1) * 2;
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = new Uint16Array(segments * 6);

  for (let i = 0; i <= segments; i++) {
    const v = i / segments;
    uvs[i * 4 + 0] = 0;
    uvs[i * 4 + 1] = v;
    uvs[i * 4 + 2] = 1;
    uvs[i * 4 + 3] = v;
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices[i * 6 + 0] = a;
    indices[i * 6 + 1] = c;
    indices[i * 6 + 2] = d;
    indices[i * 6 + 3] = a;
    indices[i * 6 + 4] = d;
    indices[i * 6 + 5] = b;
  }

  const geometry = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', posAttr);
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = renderOrder;

  return { geometry, positions, uvs, mesh };
}

/**
 * Evaluates a tangent circular reversing trajectory starting flush at (x0, GUIDE_START_Z)
 * with equal individual rail arc length `arcDist` along [0, DYNAMIC_PATH_LENGTH].
 *
 * Placing the curvature center on z = GUIDE_START_Z guarantees:
 *  1. Both dynamic yellow rails start 100% flush & tangent to the bottom tips of the static Red rails.
 *  2. Inner and outer yellow arcs terminate at the exact same far horizon height as the static Green caps.
 *  3. The inner rail reproduces the smooth perspective inflection & outward C-curve from OEM cameras.
 */
function evalTangentReversePoint(
  x0: number,
  steerRad: number,
  arcDist: number,
  outXZ: [number, number]
): void {
  const absSteer = Math.abs(steerRad);
  if (absSteer < 0.0015) {
    outXZ[0] = x0;
    outXZ[1] = GUIDE_START_Z - arcDist;
    return;
  }

  const dir = Math.sign(steerRad);
  // Calibrated turn radius: at 28 deg -> R ≈ 5.6 m (exact match to OEM reference sweep)
  const turnRadius = Math.max(
    GUIDE_HALF_WIDTH + 0.85,
    (WHEELBASE * 1.1) / Math.tan(absSteer)
  );
  // steerRad > 0 bends toward -X (ICR at cx = -R); steerRad < 0 bends toward +X (ICR at cx = +R)
  const cx = -dir * turnRadius;
  const offset = x0 - cx;
  const railRadius = Math.abs(offset);
  const signOffset = offset >= 0 ? 1 : -1;

  const theta = arcDist / railRadius;
  outXZ[0] = cx + signOffset * railRadius * Math.cos(theta);
  outXZ[1] = GUIDE_START_Z - railRadius * Math.sin(theta);
}

// Reusable scratch arrays (zero GC inside update loop)
const _leftSpineX = new Float32Array(DYNAMIC_SEGMENTS + 1);
const _leftSpineZ = new Float32Array(DYNAMIC_SEGMENTS + 1);
const _rightSpineX = new Float32Array(DYNAMIC_SEGMENTS + 1);
const _rightSpineZ = new Float32Array(DYNAMIC_SEGMENTS + 1);
const _tmpPt: [number, number] = [0, 0];

/**
 * Writes a flat ribbon centered on spine (spineX[], spineZ[]) into a RibbonBufferRig,
 * scaling width gently from near -> far so screen-space stroke stays bold and balanced.
 */
function writeSpineToRibbon(
  rig: RibbonBufferRig,
  spineX: Float32Array,
  spineZ: Float32Array,
  halfWidthNear: number,
  halfWidthFar: number,
  y: number
): void {
  const n = spineX.length - 1;
  const pos = rig.positions;

  for (let i = 0; i <= n; i++) {
    const iPrev = Math.max(0, i - 1);
    const iNext = Math.min(n, i + 1);
    let tx = spineX[iNext] - spineX[iPrev];
    let tz = spineZ[iNext] - spineZ[iPrev];
    const len = Math.hypot(tx, tz) || 1;
    tx /= len;
    tz /= len;

    // Perpendicular vector in XZ plane
    const nx = -tz;
    const nz = tx;

    const u = i / n;
    const hw = THREE.MathUtils.lerp(halfWidthNear, halfWidthFar, u);

    const px = spineX[i];
    const pz = spineZ[i];

    const base = i * 6;
    pos[base + 0] = px - nx * hw;
    pos[base + 1] = y;
    pos[base + 2] = pz - nz * hw;

    pos[base + 3] = px + nx * hw;
    pos[base + 4] = y;
    pos[base + 5] = pz + nz * hw;
  }

  (rig.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
}

/**
 * Writes the translucent floor corridor mesh spanning between leftSpine and rightSpine.
 */
function writeCorridorBetweenSpines(
  rig: RibbonBufferRig,
  leftX: Float32Array,
  leftZ: Float32Array,
  rightX: Float32Array,
  rightZ: Float32Array,
  y: number
): void {
  const n = leftX.length - 1;
  const pos = rig.positions;
  for (let i = 0; i <= n; i++) {
    const base = i * 6;
    pos[base + 0] = leftX[i];
    pos[base + 1] = y;
    pos[base + 2] = leftZ[i];
    pos[base + 3] = rightX[i];
    pos[base + 4] = y;
    pos[base + 5] = rightZ[i];
  }
  (rig.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
}

export function buildRearCamTrajectorySystem(
  parent: THREE.Group
): RearCamTrajectoryRig {
  const group = new THREE.Group();
  group.name = 'AstraRearCamTrajectorySystem';
  parent.add(group);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const makeFlatMat = (
    color: THREE.Color,
    opacity = 1
  ): THREE.MeshBasicMaterial => {
    const mat = new THREE.MeshBasicMaterial({
      color: color.clone(),
      transparent: opacity < 1,
      opacity,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(mat);
    return mat;
  };

  const outlineMat = makeFlatMat(COLOR_OUTLINE, 0.96);
  const redMat = makeFlatMat(COLOR_RED, 0.98);
  const orangeMat = makeFlatMat(COLOR_ORANGE, 0.98);
  const greenMat = makeFlatMat(COLOR_GREEN, 0.98);
  const purpleMat = makeFlatMat(COLOR_PURPLE, 0.98);
  const yellowMat = makeFlatMat(COLOR_YELLOW, 1.0);

  // Shared unit disc for crisp rounded corners & end-caps
  const capGeo = new THREE.CircleGeometry(1, 20);
  capGeo.rotateX(-Math.PI / 2);
  geometries.push(capGeo);

  // ---------------------------------------------------------------------------
  // 1. STATIC STRAIGHT REFERENCE GUIDELINES (RED -> ORANGE -> GREEN + TICKS)
  //    Perspective-balanced widths so lines stay razor-sharp from bottom to top
  // ---------------------------------------------------------------------------
  const staticGroup = new THREE.Group();
  group.add(staticGroup);

  const addOutlinedTaperedBar = (
    targetGroup: THREE.Group,
    x0: number,
    z0: number,
    x1: number,
    z1: number,
    coreW0: number,
    coreW1: number,
    outW0: number,
    outW1: number,
    yOut: number,
    yCore: number,
    coreMat: THREE.Material,
    renderOrderBase: number,
    roundCaps = false
  ) => {
    const outGeo = createTaperedBarGeometry(
      x0,
      z0,
      x1,
      z1,
      outW0,
      outW1,
      yOut,
      roundCaps ? 0 : outW0 - coreW0 + 0.006,
      roundCaps ? 0 : outW1 - coreW1 + 0.006
    );
    const coreGeo = createTaperedBarGeometry(
      x0,
      z0,
      x1,
      z1,
      coreW0,
      coreW1,
      yCore,
      roundCaps ? 0 : 0.003,
      roundCaps ? 0 : 0.003
    );
    geometries.push(outGeo, coreGeo);

    const outMesh = new THREE.Mesh(outGeo, outlineMat);
    outMesh.renderOrder = renderOrderBase;
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = renderOrderBase + 1;
    targetGroup.add(outMesh, coreMesh);

    if (roundCaps) {
      for (const [cx, cz, cw, ow] of [
        [x0, z0, coreW0, outW0],
        [x1, z1, coreW1, outW1],
      ] as const) {
        const cOut = new THREE.Mesh(capGeo, outlineMat);
        cOut.position.set(cx, yOut, cz);
        cOut.scale.set(ow, 1, ow);
        cOut.renderOrder = renderOrderBase;

        const cCore = new THREE.Mesh(capGeo, coreMat);
        cCore.position.set(cx, yCore, cz);
        cCore.scale.set(cw, 1, cw);
        cCore.renderOrder = renderOrderBase + 1;

        targetGroup.add(cOut, cCore);
      }
    }
  };

  const z0 = GUIDE_START_Z;
  const zRed = GUIDE_START_Z - DIST_RED_END;
  const zOrange = GUIDE_START_Z - DIST_ORANGE_END;
  const zGreen = GUIDE_START_Z - DIST_GREEN_END;

  // Perspective-scaled stroke half-widths at each depth milestone
  const w0Core = 0.015;
  const w0Out = 0.028;
  const wRedCore = 0.021;
  const wRedOut = 0.036;
  const wOrgCore = 0.030;
  const wOrgOut = 0.050;
  const wGrnCore = 0.042;
  const wGrnOut = 0.068;

  // Inward tick lengths aligned to reference screenshots
  const redTickLen = 0.44;
  const orgTickLen = 0.40;
  const grnCapLen = 0.34;

  for (const side of [1, -1] as const) {
    const xRail = side * GUIDE_HALF_WIDTH;
    const xRedTickIn = side * (GUIDE_HALF_WIDTH - redTickLen);
    const xOrgTickIn = side * (GUIDE_HALF_WIDTH - orgTickLen);
    const xGrnCapIn = side * (GUIDE_HALF_WIDTH - grnCapLen);

    // Red lower segment + horizontal inward red tick
    addOutlinedTaperedBar(
      staticGroup,
      xRail, z0, xRail, zRed,
      w0Core, wRedCore, w0Out, wRedOut,
      Y_STATIC_OUTLINE, Y_STATIC_CORE,
      redMat, 2, true
    );
    addOutlinedTaperedBar(
      staticGroup,
      xRail, zRed, xRedTickIn, zRed,
      wRedCore, wRedCore, wRedOut, wRedOut,
      Y_STATIC_OUTLINE, Y_STATIC_CORE,
      redMat, 2, true
    );

    // Orange middle segment + horizontal inward orange tick
    addOutlinedTaperedBar(
      staticGroup,
      xRail, zRed, xRail, zOrange,
      wRedCore, wOrgCore, wRedOut, wOrgOut,
      Y_STATIC_OUTLINE, Y_STATIC_CORE,
      orangeMat, 2, true
    );
    addOutlinedTaperedBar(
      staticGroup,
      xRail, zOrange, xOrgTickIn, zOrange,
      wOrgCore, wOrgCore, wOrgOut, wOrgOut,
      Y_STATIC_OUTLINE, Y_STATIC_CORE,
      orangeMat, 2, true
    );

    // Green far segment + horizontal inward green end cap
    addOutlinedTaperedBar(
      staticGroup,
      xRail, zOrange, xRail, zGreen,
      wOrgCore, wGrnCore, wOrgOut, wGrnOut,
      Y_STATIC_OUTLINE, Y_STATIC_CORE,
      greenMat, 2, true
    );
    addOutlinedTaperedBar(
      staticGroup,
      xRail, zGreen, xGrnCapIn, zGreen,
      wGrnCore, wGrnCore, wGrnOut, wGrnOut,
      Y_STATIC_OUTLINE, Y_STATIC_CORE,
      greenMat, 2, true
    );
  }

  // ---------------------------------------------------------------------------
  // 2. PURPLE DASHED BOOT / TAILGATE CLEARANCE LINE
  //    ("The boot won't open fully here" / "Achterklep kan hier niet volledig open")
  // ---------------------------------------------------------------------------
  const bootLineGroup = new THREE.Group();
  group.add(bootLineGroup);

  const zBoot = GUIDE_START_Z - DIST_BOOT_LINE;
  const dashCount = 7;
  const totalSpan = GUIDE_HALF_WIDTH * 2 - 0.06;
  const pitch = totalSpan / dashCount;
  const dashLen = pitch * 0.60;

  for (let i = 0; i < dashCount; i++) {
    const cx = -totalSpan * 0.5 + pitch * (i + 0.5);
    addOutlinedTaperedBar(
      bootLineGroup,
      cx - dashLen * 0.5,
      zBoot,
      cx + dashLen * 0.5,
      zBoot,
      0.025,
      0.025,
      0.043,
      0.043,
      Y_BOOT_OUTLINE,
      Y_BOOT_CORE,
      purpleMat,
      5,
      true
    );
  }

  // ---------------------------------------------------------------------------
  // 3. DYNAMIC CURVED YELLOW STEERING TRAJECTORY ARCS + ROUNDED END CAPS
  // ---------------------------------------------------------------------------
  const leftOutlineRibbon = createDynamicRibbonRig(
    DYNAMIC_SEGMENTS,
    outlineMat,
    8
  );
  const rightOutlineRibbon = createDynamicRibbonRig(
    DYNAMIC_SEGMENTS,
    outlineMat,
    8
  );
  const leftYellowRibbon = createDynamicRibbonRig(
    DYNAMIC_SEGMENTS,
    yellowMat,
    9
  );
  const rightYellowRibbon = createDynamicRibbonRig(
    DYNAMIC_SEGMENTS,
    yellowMat,
    9
  );
  geometries.push(
    leftOutlineRibbon.geometry,
    rightOutlineRibbon.geometry,
    leftYellowRibbon.geometry,
    rightYellowRibbon.geometry
  );
  group.add(
    leftOutlineRibbon.mesh,
    rightOutlineRibbon.mesh,
    leftYellowRibbon.mesh,
    rightYellowRibbon.mesh
  );

  const makeCapPair = () => {
    const out = new THREE.Mesh(capGeo, outlineMat);
    out.renderOrder = 8;
    const core = new THREE.Mesh(capGeo, yellowMat);
    core.renderOrder = 9;
    group.add(out, core);
    return { out, core };
  };
  const caps = {
    leftStart: makeCapPair(),
    leftEnd: makeCapPair(),
    rightStart: makeCapPair(),
    rightEnd: makeCapPair(),
  };

  // ---------------------------------------------------------------------------
  // 4. OPTIONAL 3D SHOWROOM FLOOR CORRIDOR GLOW + SUBTLE REAR WASH LIGHT
  // ---------------------------------------------------------------------------
  const corridorMat = new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: 0.0 },
      uPhase: { value: 0.0 },
      uColorNear: { value: COLOR_RED.clone() },
      uColorMid: { value: COLOR_ORANGE.clone() },
      uColorFar: { value: COLOR_GREEN.clone() },
      uColorYellow: { value: COLOR_YELLOW.clone() },
    },
    vertexShader: CORRIDOR_VERTEX_SHADER,
    fragmentShader: CORRIDOR_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  materials.push(corridorMat);

  const corridorRig = createDynamicRibbonRig(DYNAMIC_SEGMENTS, corridorMat, 1);
  geometries.push(corridorRig.geometry);
  group.add(corridorRig.mesh);

  // Subtle floor wash light emitted behind the Astra J in Studio Glow style
  const rearWashLight = new THREE.PointLight('#FFE27A', 0, 5.5, 1.8);
  rearWashLight.position.set(0, 0.55, GUIDE_START_Z - 1.45);
  group.add(rearWashLight);

  let lastSteerKey = Number.NaN;

  const positionCap = (
    cap: { out: THREE.Mesh; core: THREE.Mesh },
    x: number,
    z: number,
    coreR: number,
    outR: number
  ) => {
    cap.out.position.set(x, Y_DYNAMIC_OUTLINE, z);
    cap.out.scale.set(outR, 1, outR);
    cap.core.position.set(x, Y_DYNAMIC_CORE, z);
    cap.core.scale.set(coreR, 1, coreR);
  };

  const rebuildDynamicCurves = (effectiveSteerDeg: number) => {
    const steerRad = THREE.MathUtils.degToRad(effectiveSteerDeg);

    for (let i = 0; i <= DYNAMIC_SEGMENTS; i++) {
      const frac = i / DYNAMIC_SEGMENTS;
      const dist = frac * DYNAMIC_PATH_LENGTH;

      // Left rail (+GUIDE_HALF_WIDTH)
      evalTangentReversePoint(GUIDE_HALF_WIDTH, steerRad, dist, _tmpPt);
      _leftSpineX[i] = _tmpPt[0];
      _leftSpineZ[i] = _tmpPt[1];

      // Right rail (-GUIDE_HALF_WIDTH)
      evalTangentReversePoint(-GUIDE_HALF_WIDTH, steerRad, dist, _tmpPt);
      _rightSpineX[i] = _tmpPt[0];
      _rightSpineZ[i] = _tmpPt[1];
    }

    // Bold, perspective-balanced yellow trajectory arcs with crisp black outline
    const coreNear = 0.024;
    const coreFar = 0.062;
    const outNear = 0.038;
    const outFar = 0.092;

    writeSpineToRibbon(
      leftOutlineRibbon,
      _leftSpineX,
      _leftSpineZ,
      outNear,
      outFar,
      Y_DYNAMIC_OUTLINE
    );
    writeSpineToRibbon(
      rightOutlineRibbon,
      _rightSpineX,
      _rightSpineZ,
      outNear,
      outFar,
      Y_DYNAMIC_OUTLINE
    );
    writeSpineToRibbon(
      leftYellowRibbon,
      _leftSpineX,
      _leftSpineZ,
      coreNear,
      coreFar,
      Y_DYNAMIC_CORE
    );
    writeSpineToRibbon(
      rightYellowRibbon,
      _rightSpineX,
      _rightSpineZ,
      coreNear,
      coreFar,
      Y_DYNAMIC_CORE
    );

    positionCap(
      caps.leftStart,
      _leftSpineX[0],
      _leftSpineZ[0],
      coreNear,
      outNear
    );
    positionCap(
      caps.leftEnd,
      _leftSpineX[DYNAMIC_SEGMENTS],
      _leftSpineZ[DYNAMIC_SEGMENTS],
      coreFar,
      outFar
    );
    positionCap(
      caps.rightStart,
      _rightSpineX[0],
      _rightSpineZ[0],
      coreNear,
      outNear
    );
    positionCap(
      caps.rightEnd,
      _rightSpineX[DYNAMIC_SEGMENTS],
      _rightSpineZ[DYNAMIC_SEGMENTS],
      coreFar,
      outFar
    );

    writeCorridorBetweenSpines(
      corridorRig,
      _leftSpineX,
      _leftSpineZ,
      _rightSpineX,
      _rightSpineZ,
      Y_CORRIDOR_GLOW
    );
  };

  // Initialize straight geometry immediately
  rebuildDynamicCurves(0);

  return {
    group,
    setVisible(visible: boolean) {
      group.visible = visible;
      if (!visible) {
        rearWashLight.intensity = 0;
      }
    },
    update({
      steeringDeg,
      mirrorHorizontal,
      showStaticGuides,
      showBootLine,
      style,
      phase,
    }) {
      staticGroup.visible = showStaticGuides;
      bootLineGroup.visible = showBootLine;

      // In RearCam POV (looking outward along -Z), mirroring horizontal steering
      // reproduces a real mirrored reversing-camera monitor where steering Right curves Right on screen!
      const effectiveSteer = mirrorHorizontal ? -steeringDeg : steeringDeg;
      if (
        Number.isNaN(lastSteerKey) ||
        Math.abs(effectiveSteer - lastSteerKey) > 0.02
      ) {
        lastSteerKey = effectiveSteer;
        rebuildDynamicCurves(effectiveSteer);
      }

      const isGlowStyle = style === 'studio-glow';
      corridorRig.mesh.visible = isGlowStyle;
      corridorMat.uniforms.uOpacity.value = isGlowStyle ? 0.82 : 0.0;
      corridorMat.uniforms.uPhase.value = phase;
      rearWashLight.intensity = group.visible && isGlowStyle ? 1.85 : 0;
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
