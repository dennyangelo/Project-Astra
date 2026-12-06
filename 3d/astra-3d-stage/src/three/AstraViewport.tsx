import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  AnimatedPartRig,
  AstraStationRig,
  buildAstraStation,
} from './buildAstraStation';
import { WHEEL_RADIUS } from './astraSurface';
import {
  createSingleDoorState,
  DEFAULT_BG_COLOR,
  DEFAULT_CAR_COLOR,
  DEFAULT_GLOW_COLOR,
  DoorPartId,
  DoorStateMap,
  LiveVehicleControls,
  PdcZoneKey,
  SceneModeId,
  SEAT_PRESETS,
  SeatbeltZoomStyleId,
  SeatId,
  SIGNAL_BLINK_SPEEDS,
  UnfastenedSeatMap,
} from './carTypes';
import {
  createDampedEndChannels,
  DampedEndChannels,
  dampEndChannels,
  SignalDetectionState,
} from './signalDetectionSystem';
import { buildHeadunitStage, HeadunitStageRig } from './headunitStage';

export type CameraPresetId =
  | 'idle-closeup'
  | 'gps-chase'
  | 'brake-closeup'
  | 'stoplight-closeup'
  | 'emergency-closeup'
  | 'shutdown-closeup'
  | 'interieur-closeup'
  | 'pdc-both'
  | 'pdc-front'
  | 'pdc-rear'
  | 'cabin-windshield'
  | 'rear-34';

export interface LiveTelemetry {
  speedKmh: number;
  gear: 'P' | 'D1' | 'D2' | 'D3' | 'D4' | 'D5' | 'R' | 'OFF';
  isLaunching: boolean;
  launchProgress: number; // 0..1 so search bar can animate smoothly with camera!
  stoplightGreen: boolean;
  laneLabel: 'Links' | 'Midden' | 'Rechts';
}

export interface AstraViewportHandle {
  setCameraPreset: (preset: CameraPresetId) => void;
  triggerNavigationLaunch: () => void;
  triggerGreenLight: () => void;
  replaySeatbeltZoom: () => void;
}

interface AstraViewportProps {
  sceneMode: SceneModeId;
  vehicleControls: LiveVehicleControls;
  signalState: SignalDetectionState;
  doorStates: DoorStateMap;
  unfastenedSeats: UnfastenedSeatMap;
  seatbeltZoomStyle: SeatbeltZoomStyleId;
  glowColorHex: string;
  carColorHex: string;
  plateText: string;
  onToggleSeat?: (seatId: SeatId) => void;
  onToggleSignalZone?: (zone: PdcZoneKey) => void;
  onTelemetryChange?: (telemetry: LiveTelemetry) => void;
  onRequestModeChange?: (mode: SceneModeId) => void;
}

function deriveGlowSecondaryHex(primaryHex: string): string {
  const c = new THREE.Color(primaryHex);
  c.lerp(new THREE.Color(0xffffff), 0.52);
  return `#${c.getHexString()}`;
}

/**
 * Coordinate system of buildAstraStation:
 *  +Z = Front, -Z = Rear, +X = Left (Driver), -X = Right (Passenger)
 */
interface CameraPoseConfig {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
  lockOrigin?: boolean;
  portraitScale?: number;
  portraitTargetYShift?: number;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPoseConfig> = {
  // Heroic low front-right close-up showing the full Astra J cleanly inside 768×1024 above the dock
  'idle-closeup': {
    pos: [-3.55, 1.32, 3.85],
    target: [-0.04, 0.56, 0.25],
    fov: 35,
    portraitScale: 0.92,
    portraitTargetYShift: -0.24,
  },
  // Tilted low-horizon 3D GPS navigation view: stretches far ahead toward the top bar while keeping the Astra cleanly above the dock!
  'gps-chase': {
    pos: [0.0, 8.4, -15.6],
    target: [0.0, 0.55, 15.2],
    fov: 42,
    portraitScale: 0.55,
    portraitTargetYShift: 0.0,
  },
  // Smooth rear close-up zoom-in when braking / slowing down while driving
  'brake-closeup': {
    pos: [0.0, 1.88, -5.45],
    target: [0.0, 0.68, 4.4],
    fov: 37,
    portraitScale: 0.72,
    portraitTargetYShift: -0.18,
  },
  // Clean rear close-up framing at stoplight (shows blazing brake lights, stop-bar AND overhead gantry lamp!)
  'stoplight-closeup': {
    pos: [1.05, 1.48, -5.25],
    target: [0.0, 1.05, 3.4],
    fov: 38,
    portraitScale: 0.78,
    portraitTargetYShift: -0.16,
  },
  // Wide rear 3/4 framing during Ambulance/Police pass (Astra right lane -X + full left emergency corridor +X cleanly visible!)
  'emergency-closeup': {
    pos: [-1.85, 2.65, -6.85],
    target: [0.35, 0.55, 4.6],
    fov: 42,
    portraitScale: 0.76,
    portraitTargetYShift: -0.14,
  },
  // Front-right close-up for Contact Uit sleep fade
  'shutdown-closeup': {
    pos: [-3.65, 1.34, 3.95],
    target: [-0.04, 0.54, 0.22],
    fov: 35,
    portraitScale: 0.92,
    portraitTargetYShift: -0.24,
  },
  // Unobstructed interior showcase looking cleanly past open passenger doorway & panoramic roof (no pillar blocking!)
  'interieur-closeup': {
    pos: [-1.88, 1.44, 0.92],
    target: [0.08, 0.48, 0.02],
    fov: 40,
    portraitScale: 0.72,
    portraitTargetYShift: -0.14,
  },
  // PDC / Parking: High clean 360° top-down view showing BOTH front & rear sensors + turning trajectory cleanly above dock
  'pdc-both': {
    pos: [0.0, 11.4, -1.65],
    target: [0.0, 0.12, -0.45],
    fov: 40,
    portraitScale: 0.88,
    portraitTargetYShift: 0.0,
  },
  // PDC / Parking: Authentic FRONT bumper camera looking straight FORWARD (+Z) so front of car is barely/not visible!
  'pdc-front': { pos: [0.0, 1.56, 2.08], target: [0.0, 0.06, 6.45], fov: 60, lockOrigin: true },
  // PDC / Parking: Authentic REAR backup camera looking straight BEHIND (-Z) so rear of car is barely/not visible!
  'pdc-rear': { pos: [0.0, 1.58, -2.08], target: [0.0, 0.06, -6.45], fov: 60, lockOrigin: true },
  'cabin-windshield': { pos: [0.22, 1.92, 1.46], target: [0, 0.58, -0.38], fov: 36, portraitScale: 0.78 },
  'rear-34': { pos: [4.35, 2.05, -4.65], target: [0, 0.62, 0], fov: 36, portraitScale: 0.88, portraitTargetYShift: -0.20 },
};

/**
 * Smart 768×1024 Portrait & Aspect-Aware Camera Compensation:
 * When aspect < 1 (portrait headunit screen like 768×1024 = 0.75):
 *  - Gently widens vertical FOV and backs the camera along its look ray so the full Astra J,
 *    open doors, seatbelts, 3-lane highway, lampposts, and PDC trajectories NEVER clip off-screen!
 *  - Applies a subtle vertical target bias (`portraitTargetYShift`) so the hero subject sits cleanly
 *    in the unobstructed window between the top nav bar and bottom control dock!
 *  - For outward bumper cameras (`lockOrigin: true`), keeps the camera mount fixed on the bumper.
 */
function computeAspectAwarePose(
  basePos: readonly [number, number, number],
  baseTarget: readonly [number, number, number],
  baseFov: number,
  aspect: number,
  outPos: THREE.Vector3,
  outTarget: THREE.Vector3,
  lockOrigin = false,
  portraitScale = 0.82,
  portraitTargetYShift = -0.18
): number {
  outTarget.set(baseTarget[0], baseTarget[1], baseTarget[2]);
  outPos.set(basePos[0], basePos[1], basePos[2]);
  if (aspect >= 1.05) {
    return baseFov;
  }
  const portraitDeficit = THREE.MathUtils.clamp(1.05 - aspect, 0, 0.45);
  const deficitRatio = portraitDeficit / 0.30; // 1.0 at exact 768×1024 (aspect 0.75)
  if (!lockOrigin) {
    outTarget.y += portraitTargetYShift * Math.min(1.25, deficitRatio);
    const distScale = 1 + portraitDeficit * portraitScale;
    outPos.sub(outTarget).multiplyScalar(distScale).add(outTarget);
    return Math.min(62, baseFov + portraitDeficit * 20);
  }
  return Math.min(72, baseFov + portraitDeficit * 28);
}

/**
 * Dynamic per-door camera poses (+Z = Front, -Z = Rear, +X = Left/Driver, -X = Right/Passenger)
 * carefully audited so EVERY open door, hood, and raised tailgate fits 100% cleanly on 768×1024
 * with ZERO obstruction and ZERO edge clipping!
 */
const DOOR_CAMERA_POSES: Record<DoorPartId, CameraPoseConfig> = {
  linksvoor: {
    pos: [4.25, 1.62, 2.85],
    target: [0.35, 0.56, 0.38],
    fov: 37,
    portraitScale: 0.90,
    portraitTargetYShift: -0.26,
  },
  rechtsvoor: {
    pos: [-4.25, 1.62, 2.85],
    target: [-0.35, 0.56, 0.38],
    fov: 37,
    portraitScale: 0.90,
    portraitTargetYShift: -0.26,
  },
  linksachter: {
    pos: [4.35, 1.65, -2.55],
    target: [0.35, 0.56, -0.68],
    fov: 37,
    portraitScale: 0.90,
    portraitTargetYShift: -0.26,
  },
  rechtsachter: {
    pos: [-4.35, 1.65, -2.55],
    target: [-0.35, 0.56, -0.68],
    fov: 37,
    portraitScale: 0.90,
    portraitTargetYShift: -0.26,
  },
  motorkap: {
    pos: [-2.75, 2.10, 4.45],
    target: [0.0, 0.68, 1.32],
    fov: 37,
    portraitScale: 0.88,
    portraitTargetYShift: -0.24,
  },
  achterbak: {
    pos: [2.65, 2.05, -5.25],
    target: [0.0, 0.88, -1.68],
    fov: 39,
    portraitScale: 0.88,
    portraitTargetYShift: -0.22,
  },
};

function computeDoorCameraPose(
  doors: DoorStateMap,
  focusDoorId?: DoorPartId | null
): CameraPoseConfig {
  // If the user just opened a specific door, glide straight to frame that door!
  if (focusDoorId && doors[focusDoorId]) {
    return DOOR_CAMERA_POSES[focusDoorId];
  }

  const openIds = (Object.keys(doors) as DoorPartId[]).filter((id) => doors[id]);
  if (openIds.length === 0) {
    return CAMERA_PRESETS['idle-closeup'];
  }
  if (openIds.length === 1) {
    return DOOR_CAMERA_POSES[openIds[0]];
  }

  const onlyLeft = openIds.every((id) => id === 'linksvoor' || id === 'linksachter');
  if (onlyLeft) {
    return {
      pos: [5.15, 1.88, 0.15],
      target: [0.22, 0.58, -0.15],
      fov: 39,
      portraitScale: 0.92,
      portraitTargetYShift: -0.28,
    };
  }
  const onlyRight = openIds.every((id) => id === 'rechtsvoor' || id === 'rechtsachter');
  if (onlyRight) {
    return {
      pos: [-5.15, 1.88, 0.15],
      target: [-0.22, 0.58, -0.15],
      fov: 39,
      portraitScale: 0.92,
      portraitTargetYShift: -0.28,
    };
  }

  // Multi-side or "Alles open": grand elevated 3/4 showcase keeping every open panel cleanly in frame
  return {
    pos: [-4.95, 3.15, 5.05],
    target: [0.0, 0.62, -0.08],
    fov: 41,
    portraitScale: 0.94,
    portraitTargetYShift: -0.28,
  };
}

/**
 * Realistic ECE automotive turn-signal / hazard pulse envelope (~87 cpm):
 * crisp fast rise (~42ms), solid bright hold, smooth warm decay (~90ms), clean off pause.
 */
function evalTurnSignalPulse(timeSec: number): number {
  const phase = (timeSec * 1.45) % 1;
  if (phase < 0.06) {
    return THREE.MathUtils.smoothstep(phase, 0.0, 0.06);
  }
  if (phase < 0.45) {
    return 1.0;
  }
  if (phase < 0.58) {
    return 1.0 - THREE.MathUtils.smoothstep(phase, 0.45, 0.58);
  }
  return 0.0;
}

const SEAT_CENTERS: Record<SeatId, [number, number, number]> = {
  bestuurder: [0.35, 0.62, -0.02],
  bijrijder: [-0.35, 0.62, -0.02],
  linksachter: [0.385, 0.64, -0.78],
  middenachter: [0.0, 0.64, -0.78],
  rechtsachter: [-0.385, 0.64, -0.78],
};

function getSeatbeltDoorSide(seats: UnfastenedSeatMap): 1 | -1 {
  const leftOrCenter =
    seats.bestuurder || seats.linksachter || seats.middenachter;
  const rightOnly = (seats.bijrijder || seats.rechtsachter) && !leftOrCenter;
  return rightOnly ? -1 : 1;
}

interface SeatbeltChoreography {
  isIdle: boolean;
  startPos: THREE.Vector3;
  midPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  endFov: number;
  doorSide: 1 | -1;
}

function computeSeatbeltChoreography(
  style: SeatbeltZoomStyleId,
  seats: UnfastenedSeatMap,
  aspect = 1.0
): SeatbeltChoreography {
  const activeIds = SEAT_PRESETS.filter((s) => seats[s.id]).map((s) => s.id);
  const doorSide = getSeatbeltDoorSide(seats);

  const idleCfg = CAMERA_PRESETS['idle-closeup'];
  const idlePos = new THREE.Vector3();
  const idleTarget = new THREE.Vector3();
  const idleFov = computeAspectAwarePose(
    idleCfg.pos,
    idleCfg.target,
    idleCfg.fov,
    aspect,
    idlePos,
    idleTarget,
    false,
    idleCfg.portraitScale,
    idleCfg.portraitTargetYShift
  );

  if (activeIds.length === 0) {
    return {
      isIdle: true,
      startPos: idlePos.clone(),
      midPos: idlePos.clone(),
      endPos: idlePos.clone(),
      startTarget: idleTarget.clone(),
      endTarget: idleTarget.clone(),
      endFov: idleFov,
      doorSide,
    };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let sumX = 0;
  let sumY = 0;
  let sumZ = 0;

  for (const id of activeIds) {
    const [x, y, z] = SEAT_CENTERS[id];
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minZ = Math.min(minZ, z);
    maxZ = Math.max(maxZ, z);
    sumX += x;
    sumY += y;
    sumZ += z;
  }

  const n = activeIds.length;
  const cx = sumX / n;
  const cy = sumY / n;
  const cz = sumZ / n;
  const spreadX = maxX - minX;
  const spreadZ = maxZ - minZ;
  const spread = Math.hypot(spreadX * 1.15, spreadZ * 1.05);
  const isRearOnly = activeIds.every(
    (id) => id === 'linksachter' || id === 'middenachter' || id === 'rechtsachter'
  );

  const endPos = new THREE.Vector3();
  const endTarget = new THREE.Vector3();
  let startPos: THREE.Vector3;
  let midPos: THREE.Vector3;
  let baseEndPos: [number, number, number];
  let baseEndTarget: [number, number, number];
  let baseFov: number;

  if (style === 'door-open-zoom') {
    // Frame cleanly through the open side doorway aligned with the active row so B-pillar / front seatback NEVER blocks rear belts!
    const zLead = isRearOnly ? -0.32 : 0.42;
    startPos = new THREE.Vector3(doorSide * 4.15, 1.85, 3.85);
    midPos = new THREE.Vector3(doorSide * 2.85, 1.72, cz + 0.85);
    baseEndPos = [
      doorSide * (2.05 + spread * 0.65),
      cy + 1.08 + spread * 0.48,
      cz + zLead + spreadZ * 0.25,
    ];
    baseEndTarget = [cx, cy - 0.04, cz - 0.02];
    baseFov = 40;
  } else if (style === 'top-cockpit') {
    // High panoramic overhead cockpit angle looking cleanly through the X-Ray roof with all selected seats inside 768×1024!
    startPos = new THREE.Vector3(3.45, 2.25, 3.95);
    midPos = new THREE.Vector3(0.85, 2.68, 1.55);
    baseEndPos = [
      cx * 0.35,
      cy + 1.98 + spread * 0.96,
      cz + 0.42 + spread * 0.36,
    ];
    baseEndTarget = [cx, cy - 0.04, cz - 0.08];
    baseFov = 39;
  } else {
    // Panoramic elevated sightline clearly ABOVE the windshield header & front headrests so rear seatbelts are 100% unobstructed!
    const sideBias =
      Math.abs(cx) < 0.08 ? 0.14 : Math.sign(cx) * (n === 1 ? 0.22 : 0.14);
    const elev = isRearOnly ? 1.76 : 1.48;
    const zDist = isRearOnly ? 0.96 : 1.18;
    startPos = new THREE.Vector3(3.35, 2.05, 4.05);
    midPos = new THREE.Vector3(0.95, 2.28, 1.85);
    baseEndPos = [
      cx * 0.52 + sideBias,
      cy + elev + spread * 0.64,
      cz + zDist + spread * 0.58,
    ];
    baseEndTarget = [cx, cy - 0.04, cz - 0.05];
    baseFov = 39;
  }

  // Always apply 768×1024 portrait compensation so multi-seat belts NEVER clip off left/right edges or behind the bottom dock!
  const endFov = computeAspectAwarePose(
    baseEndPos,
    baseEndTarget,
    baseFov,
    aspect,
    endPos,
    endTarget,
    false,
    0.96,
    -0.16
  );

  return {
    isIdle: false,
    startPos,
    midPos,
    endPos,
    startTarget: idleTarget.clone(),
    endTarget,
    endFov,
    doorSide,
  };
}

function easeInOutCubic(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInOutQuint(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
}

function easeOutQuart(t: number): number {
  const inv = 1 - THREE.MathUtils.clamp(t, 0, 1);
  return 1 - inv * inv * inv * inv;
}

function evalQuadBezier(
  out: THREE.Vector3,
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  t: number
): THREE.Vector3 {
  const omt = 1 - t;
  out.set(
    omt * omt * p0.x + 2 * omt * t * p1.x + t * t * p2.x,
    omt * omt * p0.y + 2 * omt * t * p1.y + t * t * p2.y,
    omt * omt * p0.z + 2 * omt * t * p1.z + t * t * p2.z
  );
  return out;
}

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

/**
 * Calibrated Low-Glare OLED #000000 + Crimson/Charcoal Automotive Studio IBL.
 * Carefully toned down to eliminate harsh white glare while carving sharp,
 * moody metallic highlights across the black Opel Astra J body lines.
 */
function createOledCrimsonStudioEnvironment(): THREE.Scene {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x020203);

  const addPanel = (
    w: number,
    h: number,
    pos: [number, number, number],
    lookAt: [number, number, number],
    hex: number,
    intensity = 1
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(hex).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Restrained narrow overhead specular ribbons (sleek obsidian reflections, ZERO harsh white washout)
  addPanel(13.5, 1.35, [0, 8.2, 0], [0, 0, 0], 0xd8e0ec, 1.45);
  addPanel(11.5, 0.95, [7.4, 4.2, 0.4], [0, 0.85, 0], 0xc8d4e6, 1.05);
  addPanel(11.5, 0.95, [-7.4, 4.2, -0.4], [0, 0.85, 0], 0xd0dae8, 1.05);

  // Subtle front & rear sculpting accent cards + crisp narrow rear chrome catchlight for shiny Opel Blitz emblem
  addPanel(7.5, 1.35, [0, 3.2, 9.2], [0, 0.75, 0], 0xd6dee8, 0.95);
  addPanel(7.5, 1.35, [0, 3.4, -9.2], [0, 0.75, 0], 0xd4dfee, 1.15);
  addPanel(9.5, 0.88, [0, 5.4, -9.0], [0, 0.82, -1.9], 0xf0f6ff, 1.95);

  // Signature warm vermilion-scarlet (#FF2B14) lower horizon ribbons reflecting along rocker sills & wheels
  addPanel(16.0, 0.95, [8.2, 0.85, 0], [0, 0.55, 0], 0xff2b14, 1.05);
  addPanel(16.0, 0.95, [-8.2, 0.85, 0], [0, 0.55, 0], 0xff2b14, 1.05);
  addPanel(10.0, 0.95, [0, 0.8, -8.8], [0, 0.5, 0], 0xff2b14, 0.88);

  return envScene;
}

// Pre-allocated scratch math objects (zero GC in render loop)
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _splinePos = new THREE.Vector3();
const _splineTarget = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();
const _colorRed = new THREE.Color(0xff2b14);
const _colorBlue = new THREE.Color(0x0088ff);
const _colorWarmWhite = new THREE.Color(0xf4f7fc);
const _colorAmber = new THREE.Color(0xff9800);

export const AstraViewport = forwardRef<AstraViewportHandle, AstraViewportProps>(
  function AstraViewport(
    {
      sceneMode,
      vehicleControls,
      signalState,
      doorStates,
      unfastenedSeats,
      seatbeltZoomStyle,
      glowColorHex,
      carColorHex,
      plateText,
      onToggleSeat,
      onToggleSignalZone,
      onTelemetryChange,
      onRequestModeChange,
    },
    ref
  ) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const [webglUnavailable, setWebglUnavailable] = useState(false);

    // Reactive refs so UI state updates never recreate WebGL context
    const sceneModeRef = useRef<SceneModeId>(sceneMode);
    const vehicleControlsRef = useRef<LiveVehicleControls>(vehicleControls);
    const signalStateRef = useRef<SignalDetectionState>(signalState);
    const doorStatesRef = useRef<DoorStateMap>(doorStates);
    const unfastenedSeatsRef = useRef<UnfastenedSeatMap>(unfastenedSeats);
    const seatbeltZoomStyleRef = useRef<SeatbeltZoomStyleId>(seatbeltZoomStyle);
    const onToggleSeatRef = useRef(onToggleSeat);
    const onToggleSignalZoneRef = useRef(onToggleSignalZone);
    const onTelemetryChangeRef = useRef(onTelemetryChange);
    const onRequestModeChangeRef = useRef(onRequestModeChange);
    const plateTextRef = useRef<string>(plateText);
    const carColorRef = useRef<string>(carColorHex || DEFAULT_CAR_COLOR);
    const glowColorRef = useRef<string>(glowColorHex || DEFAULT_GLOW_COLOR);
    const lastAppliedCarColorRef = useRef<string>(carColorHex || DEFAULT_CAR_COLOR);

    // Three.js scene references
    const rigRef = useRef<AstraStationRig | null>(null);
    const stageRef = useRef<HeadunitStageRig | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);

    // PDC damped channels
    const signalFrontChannelsRef = useRef<DampedEndChannels>(
      createDampedEndChannels(signalState.front)
    );
    const signalRearChannelsRef = useRef<DampedEndChannels>(
      createDampedEndChannels(signalState.rear)
    );
    const signalSidesLitRef = useRef<number>(signalState.sidesActive ? 1 : 0);

    // Smooth camera preset transition state
    const cameraTransitionRef = useRef<{
      active: boolean;
      pos: THREE.Vector3;
      target: THREE.Vector3;
      fov: number;
      lambda: number;
      orbitArc?: boolean;
    }>({
      active: false,
      pos: new THREE.Vector3(...CAMERA_PRESETS['idle-closeup'].pos),
      target: new THREE.Vector3(...CAMERA_PRESETS['idle-closeup'].target),
      fov: CAMERA_PRESETS['idle-closeup'].fov,
      lambda: 4.5,
      orbitArc: false,
    });
    const userOrbitPausedRef = useRef<boolean>(false);

    // Butter-smooth 60fps Optrekken Launch -> High Rear-Overhead GPS Tracking Spline Choreography!
    const navLaunchRef = useRef<{
      active: boolean;
      elapsed: number;
      duration: number;
      isRearResume: boolean;
      posCurve: THREE.CatmullRomCurve3 | null;
      targetCurve: THREE.CatmullRomCurve3 | null;
      startFov: number;
    }>({
      active: false,
      elapsed: 0,
      duration: 3.25,
      isRearResume: false,
      posCurve: null,
      targetCurve: null,
      startFov: 33,
    });

    // Shutdown smooth deceleration sequence (if triggered while driving!)
    const shutdownSeqRef = useRef<{
      fromDriving: boolean;
      elapsed: number;
      settledToStop: boolean;
    }>({
      fromDriving: false,
      elapsed: 0,
      settledToStop: true,
    });

    // Stoplight Green Launch Sequence
    const stoplightGreenRef = useRef<{
      isGreen: boolean;
      elapsed: number;
    }>({
      isGreen: false,
      elapsed: 0,
    });

    // Seatbelt Bezier dive choreography
    const seatbeltIntroRef = useRef<{
      active: boolean;
      elapsed: number;
      startPos: THREE.Vector3;
      midPos: THREE.Vector3;
      endPos: THREE.Vector3;
      startTarget: THREE.Vector3;
      endTarget: THREE.Vector3;
      startFov: number;
      endFov: number;
      isIdle: boolean;
    }>({
      active: false,
      elapsed: 0,
      startPos: new THREE.Vector3(),
      midPos: new THREE.Vector3(),
      endPos: new THREE.Vector3(),
      startTarget: new THREE.Vector3(),
      endTarget: new THREE.Vector3(),
      startFov: 36,
      endFov: 39,
      isIdle: false,
    });

    const cabinRevealRef = useRef<number>(0);

    const getPdcPreset = (viewMode: LiveVehicleControls['pdcViewMode']): CameraPresetId =>
      viewMode === 'front' ? 'pdc-front' : viewMode === 'rear' ? 'pdc-rear' : 'pdc-both';

    const startCameraPreset = (preset: CameraPresetId, lambda = 4.2) => {
      const cfg = CAMERA_PRESETS[preset];
      const aspect = cameraRef.current?.aspect ?? window.innerWidth / Math.max(1, window.innerHeight);
      const pos = new THREE.Vector3();
      const target = new THREE.Vector3();
      const fov = computeAspectAwarePose(
        cfg.pos,
        cfg.target,
        cfg.fov,
        aspect,
        pos,
        target,
        cfg.lockOrigin,
        cfg.portraitScale,
        cfg.portraitTargetYShift
      );
      userOrbitPausedRef.current = false;
      cameraTransitionRef.current = {
        active: true,
        pos,
        target,
        fov,
        lambda,
        orbitArc: false,
      };
    };

    const glideToDoorFraming = (
      doors: DoorStateMap,
      focusDoorId: DoorPartId | null = null,
      lambda = 4.0
    ) => {
      const cfg = computeDoorCameraPose(doors, focusDoorId);
      const aspect =
        cameraRef.current?.aspect ?? window.innerWidth / Math.max(1, window.innerHeight);
      const pos = new THREE.Vector3();
      const target = new THREE.Vector3();
      const fov = computeAspectAwarePose(
        cfg.pos,
        cfg.target,
        cfg.fov,
        aspect,
        pos,
        target,
        cfg.lockOrigin,
        cfg.portraitScale,
        cfg.portraitTargetYShift
      );
      seatbeltIntroRef.current.active = false;
      navLaunchRef.current.active = false;
      userOrbitPausedRef.current = false;
      cameraTransitionRef.current = {
        active: true,
        pos,
        target,
        fov,
        lambda,
        orbitArc: true,
      };
    };

    /**
     * Launches the ultra-smooth 60fps "Optrekken -> Tilted Far-Horizon 3D GPS" choreography:
     *  - From Idle / Stationary / Front / Side / Parkeren:
     *    First holds close while the Astra pulls away ("optrekken" with throttle squat, wheel spin &
     *    forward surge), then sweeps seamlessly around the right flank into the tilted 3D GPS chase view!
     *  - From Rear Close-Up (Stoplicht / Hulpdienst):
     *    Pulls away smoothly and glides straight into the tilted 3D GPS view!
     */
    const startNavLaunchSequence = (forceRearResume = false) => {
      seatbeltIntroRef.current.active = false;
      cameraTransitionRef.current.active = false;
      userOrbitPausedRef.current = false;
      stoplightGreenRef.current = { isGreen: false, elapsed: 0 };

      const cam = cameraRef.current;
      const ctrl = controlsRef.current;
      if (ctrl) {
        ctrl.minDistance = 2.6;
      }

      const aspect = cam?.aspect ?? window.innerWidth / Math.max(1, window.innerHeight);
      const idleCfg = CAMERA_PRESETS['idle-closeup'];
      const idleStartPos = new THREE.Vector3();
      const idleStartTarget = new THREE.Vector3();
      computeAspectAwarePose(
        idleCfg.pos,
        idleCfg.target,
        idleCfg.fov,
        aspect,
        idleStartPos,
        idleStartTarget,
        false,
        idleCfg.portraitScale,
        idleCfg.portraitTargetYShift
      );

      const startPos = cam ? cam.position.clone() : idleStartPos;
      const startTarget = ctrl ? ctrl.target.clone() : idleStartTarget;

      const chase = CAMERA_PRESETS['gps-chase'];
      const endPos = new THREE.Vector3();
      const endTarget = new THREE.Vector3();
      computeAspectAwarePose(
        chase.pos,
        chase.target,
        chase.fov,
        aspect,
        endPos,
        endTarget,
        false,
        chase.portraitScale,
        chase.portraitTargetYShift
      );

      // Detect if camera is already positioned directly behind the car (e.g. Stoplicht / Hulpdienst)
      const isRearResume = forceRearResume || (startPos.z < -3.6 && Math.abs(startPos.x) < 2.6);

      const posCurve = isRearResume
        ? new THREE.CatmullRomCurve3(
            [
              startPos.clone(),
              new THREE.Vector3(
                THREE.MathUtils.lerp(startPos.x, endPos.x, 0.35),
                THREE.MathUtils.lerp(startPos.y, endPos.y, 0.48),
                THREE.MathUtils.lerp(startPos.z, endPos.z, 0.42)
              ),
              endPos.clone(),
            ],
            false,
            'centripetal',
            0.5
          )
        : new THREE.CatmullRomCurve3(
            [
              startPos.clone(),
              // Phase A (Optrekken): stay low beside front-right flank watching the Astra surge forward!
              new THREE.Vector3(-4.05, 1.48, 2.05),
              new THREE.Vector3(-4.45, 2.15, -2.05),
              // Phase B: sweep cleanly behind tailgate into the tilted low-horizon GPS view!
              new THREE.Vector3(-2.95, 4.85, -8.85),
              new THREE.Vector3(-0.95, 7.65, -13.8),
              endPos.clone(),
            ],
            false,
            'centripetal',
            0.5
          );

      const targetCurve = isRearResume
        ? new THREE.CatmullRomCurve3(
            [startTarget.clone(), new THREE.Vector3(0, 0.50, 7.5), endTarget.clone()],
            false,
            'centripetal',
            0.5
          )
        : new THREE.CatmullRomCurve3(
            [
              startTarget.clone(),
              new THREE.Vector3(-0.08, 0.62, 1.25), // Tracks the surging Astra nose during Optrekken!
              new THREE.Vector3(0.0, 0.52, 6.2),
              endTarget.clone(),
            ],
            false,
            'centripetal',
            0.5
          );

      navLaunchRef.current = {
        active: true,
        elapsed: 0,
        duration: isRearResume ? 1.65 : 3.25,
        isRearResume,
        posCurve,
        targetCurve,
        startFov: cam ? cam.fov : 35,
      };
    };

    const triggerSeatbeltIntroDive = (
      style: SeatbeltZoomStyleId,
      seats: UnfastenedSeatMap,
      _smoothFromCurrent: boolean
    ) => {
      const aspect =
        cameraRef.current?.aspect ?? window.innerWidth / Math.max(1, window.innerHeight);
      const choreo = computeSeatbeltChoreography(style, seats, aspect);
      cameraTransitionRef.current.active = false;
      navLaunchRef.current.active = false;
      userOrbitPausedRef.current = false;

      if (controlsRef.current) {
        controlsRef.current.minDistance = 0.72;
      }

      if (choreo.isIdle) {
        seatbeltIntroRef.current.active = false;
        cameraTransitionRef.current = {
          active: true,
          pos: choreo.endPos.clone(),
          target: choreo.endTarget.clone(),
          fov: choreo.endFov,
          lambda: 4.8,
          orbitArc: false,
        };
        return;
      }

      // Always smoothly transition from the live camera pose (zero abrupt snaps!)
      const startPos = cameraRef.current
        ? cameraRef.current.position.clone()
        : choreo.startPos.clone();
      const startTarget = controlsRef.current
        ? controlsRef.current.target.clone()
        : choreo.startTarget.clone();

      seatbeltIntroRef.current = {
        active: true,
        elapsed: 0,
        startPos,
        midPos: choreo.midPos,
        endPos: choreo.endPos,
        startTarget,
        endTarget: choreo.endTarget,
        startFov: cameraRef.current?.fov ?? 36,
        endFov: choreo.endFov,
        isIdle: false,
      };
    };

    const glideToSeatbeltFraming = (
      style: SeatbeltZoomStyleId,
      seats: UnfastenedSeatMap
    ) => {
      const aspect =
        cameraRef.current?.aspect ?? window.innerWidth / Math.max(1, window.innerHeight);
      const choreo = computeSeatbeltChoreography(style, seats, aspect);
      seatbeltIntroRef.current.active = false;
      userOrbitPausedRef.current = false;
      if (controlsRef.current) {
        controlsRef.current.minDistance = 0.72;
      }
      cameraTransitionRef.current = {
        active: true,
        pos: choreo.endPos.clone(),
        target: choreo.endTarget.clone(),
        fov: choreo.endFov,
        lambda: choreo.isIdle ? 4.4 : 5.2,
        orbitArc: false,
      };
    };

    // Sync callbacks & props
    useEffect(() => {
      onToggleSeatRef.current = onToggleSeat;
    }, [onToggleSeat]);
    useEffect(() => {
      onToggleSignalZoneRef.current = onToggleSignalZone;
    }, [onToggleSignalZone]);
    useEffect(() => {
      onTelemetryChangeRef.current = onTelemetryChange;
    }, [onTelemetryChange]);
    useEffect(() => {
      onRequestModeChangeRef.current = onRequestModeChange;
    }, [onRequestModeChange]);
    useEffect(() => {
      vehicleControlsRef.current = vehicleControls;
    }, [vehicleControls]);
    useEffect(() => {
      signalStateRef.current = signalState;
    }, [signalState]);
    const prevDoorsRef = useRef<DoorStateMap>(doorStates);
    useEffect(() => {
      const prev = prevDoorsRef.current;
      doorStatesRef.current = doorStates;
      prevDoorsRef.current = doorStates;
      if (!mountedOnceRef.current) return;
      if (sceneModeRef.current === 'deuren') {
        const newlyOpened = (Object.keys(doorStates) as DoorPartId[]).filter(
          (id) => doorStates[id] && !prev[id]
        );
        const focusDoor = newlyOpened.length === 1 ? newlyOpened[0] : null;
        glideToDoorFraming(doorStates, focusDoor, 3.8);
      }
    }, [doorStates]);

    const mountedOnceRef = useRef(false);
    useEffect(() => {
      unfastenedSeatsRef.current = unfastenedSeats;
      if (!mountedOnceRef.current) return;
      if (sceneModeRef.current === 'gordels') {
        glideToSeatbeltFraming(seatbeltZoomStyleRef.current, unfastenedSeats);
      }
    }, [unfastenedSeats]);

    // Respond smoothly to sceneMode changes
    const prevModeRef = useRef<SceneModeId | null>(null);
    const prevStyleRef = useRef<SeatbeltZoomStyleId | null>(null);

    useEffect(() => {
      const prevMode = prevModeRef.current;
      sceneModeRef.current = sceneMode;
      seatbeltZoomStyleRef.current = seatbeltZoomStyle;

      const modeChanged = prevMode !== sceneMode;
      const styleChanged = prevStyleRef.current !== seatbeltZoomStyle;
      prevModeRef.current = sceneMode;
      prevStyleRef.current = seatbeltZoomStyle;

      if (!mountedOnceRef.current) return;

      if (modeChanged) {
        if (controlsRef.current) {
          controlsRef.current.minDistance =
            sceneMode === 'gordels' || sceneMode === 'interieur' ? 0.72 : 2.6;
        }
        if (sceneMode !== 'nav_drive') {
          navLaunchRef.current.active = false;
        }
        if (sceneMode !== 'stoplight') {
          stoplightGreenRef.current = { isGreen: false, elapsed: 0 };
        }

        const wasDriving =
          prevMode === 'nav_drive' ||
          prevMode === 'stoplight' ||
          prevMode === 'emergency';

        switch (sceneMode) {
          case 'idle':
            seatbeltIntroRef.current.active = false;
            startCameraPreset('idle-closeup', 3.6);
            break;
          case 'shutdown':
            seatbeltIntroRef.current.active = false;
            shutdownSeqRef.current = {
              fromDriving: wasDriving,
              elapsed: 0,
              settledToStop: !wasDriving,
            };
            // Smoothly glide back to front-right close-up!
            startCameraPreset('shutdown-closeup', wasDriving ? 2.4 : 3.2);
            break;
          case 'nav_drive':
            // Always run smooth Optrekken launch transition: full front-flank Optrekken swoop from
            // stationary/idle, or smooth rear pull-away climb when resuming from Stoplicht/Hulpdienst!
            startNavLaunchSequence(wasDriving);
            break;
          case 'stoplight':
            seatbeltIntroRef.current.active = false;
            stoplightGreenRef.current = { isGreen: false, elapsed: 0 };
            startCameraPreset('stoplight-closeup', 3.4);
            break;
          case 'emergency':
            seatbeltIntroRef.current.active = false;
            startCameraPreset('emergency-closeup', 3.6);
            break;
          case 'interieur':
            seatbeltIntroRef.current.active = false;
            startCameraPreset('interieur-closeup', 4.0);
            break;
          case 'signaal':
            seatbeltIntroRef.current.active = false;
            startCameraPreset(getPdcPreset(vehicleControlsRef.current.pdcViewMode), 4.0);
            break;
          case 'gordels':
            triggerSeatbeltIntroDive(
              seatbeltZoomStyle,
              unfastenedSeatsRef.current,
              true
            );
            break;
          case 'deuren':
            seatbeltIntroRef.current.active = false;
            glideToDoorFraming(doorStatesRef.current, null, 4.0);
            break;
        }
      } else if (sceneMode === 'gordels' && styleChanged) {
        glideToSeatbeltFraming(seatbeltZoomStyle, unfastenedSeatsRef.current);
      }
    }, [sceneMode, seatbeltZoomStyle]);

    // Smoothly glide camera whenever user toggles PDC camera view (Beide / Voor / Achter) in Parkeren mode!
    useEffect(() => {
      if (!mountedOnceRef.current) return;
      if (sceneModeRef.current === 'signaal') {
        startCameraPreset(getPdcPreset(vehicleControls.pdcViewMode), 4.2);
      }
    }, [vehicleControls.pdcViewMode]);

    useEffect(() => {
      plateTextRef.current = plateText;
      rigRef.current?.updatePlateText(plateText);
    }, [plateText]);

    useEffect(() => {
      const hex = glowColorHex || DEFAULT_GLOW_COLOR;
      glowColorRef.current = hex;
      rigRef.current?.updateGlowColors(hex, deriveGlowSecondaryHex(hex));
      stageRef.current?.setAccentColor(hex);
    }, [glowColorHex]);

    useEffect(() => {
      const hex = carColorHex || DEFAULT_CAR_COLOR;
      carColorRef.current = hex;
      if (rigRef.current && lastAppliedCarColorRef.current !== hex) {
        lastAppliedCarColorRef.current = hex;
        rigRef.current.updateCarColor(hex);
      }
    }, [carColorHex]);

    const getDoorTargetsForGordels = (
      style: SeatbeltZoomStyleId,
      seats: UnfastenedSeatMap,
      openFactor = 1
    ): DoorStateMap => {
      const closed = createSingleDoorState(null);
      const anyUnfastened = SEAT_PRESETS.some((s) => seats[s.id]);
      if (style !== 'door-open-zoom' || !anyUnfastened || openFactor <= 0.05) {
        return closed;
      }
      const side = getSeatbeltDoorSide(seats);
      if (side === 1) {
        return { ...closed, linksvoor: true, linksachter: true };
      }
      return { ...closed, rechtsvoor: true, rechtsachter: true };
    };

    useImperativeHandle(ref, () => ({
      setCameraPreset(preset: CameraPresetId) {
        seatbeltIntroRef.current.active = false;
        navLaunchRef.current.active = false;
        startCameraPreset(preset, 4.6);
      },
      triggerNavigationLaunch() {
        startNavLaunchSequence();
      },
      triggerGreenLight() {
        if (sceneModeRef.current === 'stoplight') {
          stoplightGreenRef.current = { isGreen: true, elapsed: 0 };
        }
      },
      replaySeatbeltZoom() {
        triggerSeatbeltIntroDive(
          seatbeltZoomStyleRef.current,
          unfastenedSeatsRef.current,
          true
        );
      },
    }));

    // Mount Three.js scene ONCE
    useEffect(() => {
      const mount = mountRef.current;
      if (!mount) return;

      const isSoftwareGl = detectSoftwareWebGL();

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          alpha: false,
          powerPreference: 'high-performance',
        });
      } catch {
        setWebglUnavailable(true);
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.96; // Rich moody obsidian black, ZERO blown-out white glare
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setClearColor(new THREE.Color(DEFAULT_BG_COLOR), 1);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';

      const initW = mount.clientWidth || window.innerWidth;
      const initH = mount.clientHeight || window.innerHeight;
      renderer.setSize(initW, initH, false);
      mount.innerHTML = '';
      mount.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x000000);
      scene.fog = new THREE.FogExp2(0x000000, 0.0068);
      sceneRef.current = scene;

      // Calibrated Low-Glare OLED Crimson + Silver Studio IBL
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const studioEnvScene = createOledCrimsonStudioEnvironment();
      const envRT = pmremGenerator.fromScene(studioEnvScene, 0.04);
      scene.environment = envRT.texture;
      studioEnvScene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
          ((obj as THREE.Mesh).material as THREE.Material).dispose();
        }
      });
      pmremGenerator.dispose();

      // Camera & OrbitControls starting in aspect-aware Epic Front-Right Close-Up (fits 768×1024 & 16:9!)
      const initPreset = CAMERA_PRESETS['idle-closeup'];
      const initAspect = initW / Math.max(1, initH);
      const initPos = new THREE.Vector3();
      const initTarget = new THREE.Vector3();
      const initFov = computeAspectAwarePose(
        initPreset.pos,
        initPreset.target,
        initPreset.fov,
        initAspect,
        initPos,
        initTarget,
        false,
        initPreset.portraitScale,
        initPreset.portraitTargetYShift
      );
      const camera = new THREE.PerspectiveCamera(
        initFov,
        initAspect,
        0.05,
        260
      );
      camera.position.copy(initPos);
      cameraRef.current = camera;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(initTarget);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.enablePan = false;
      controls.minDistance = 2.6;
      controls.maxDistance = 56.0;
      controls.minPolarAngle = 0.08;
      controls.maxPolarAngle = Math.PI / 2 - 0.03;
      controls.update();
      controlsRef.current = controls;

      const onControlStart = () => {
        cameraTransitionRef.current.active = false;
        seatbeltIntroRef.current.active = false;
        navLaunchRef.current.active = false;
        userOrbitPausedRef.current = true;
      };
      controls.addEventListener('start', onControlStart);

      // =====================================================================
      // LEAN 6-LIGHT LOW-GLARE AUTOMOTIVE OLED STUDIO RIG (2048px SOFT SHADOWS)
      // =====================================================================
      // 1. Subtle Hemisphere sky/crimson-obsidian fill
      const hemi = new THREE.HemisphereLight(0xc2d2e8, 0x1b0305, 0.62);
      scene.add(hemi);

      // 2. Restrained overhead studio key light with crisp 2048×2048 PCFSoft shadow tracking the car
      const keyLight = new THREE.DirectionalLight(0xf6efe6, 1.56);
      keyLight.position.set(-4.8, 7.6, 4.6);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(isSoftwareGl ? 1024 : 2048, isSoftwareGl ? 1024 : 2048);
      keyLight.shadow.radius = 3.5;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 24;
      keyLight.shadow.camera.left = -4.2;
      keyLight.shadow.camera.right = 4.2;
      keyLight.shadow.camera.top = 4.2;
      keyLight.shadow.camera.bottom = -4.2;
      keyLight.shadow.bias = -0.00035;
      keyLight.shadow.normalBias = 0.022;
      scene.add(keyLight);
      scene.add(keyLight.target);

      // 3. Cool silver-graphite contour rim light defining silhouette cleanly against #000000
      const rimLight = new THREE.DirectionalLight(0xc6d8f0, 1.28);
      rimLight.position.set(5.4, 3.8, -5.6);
      scene.add(rimLight);

      // 4. Signature warm vermilion (#FF2B14) low accent rim light
      const crimsonRim = new THREE.DirectionalLight(0xff2b14, 0.92);
      crimsonRim.position.set(-4.2, 1.35, -4.4);
      scene.add(crimsonRim);

      // 5 & 6. Two pooled dynamic FX PointLights (brakes, emergency strobes, cabin showcase, blinkers, PDC, music)
      const primaryFxLight = new THREE.PointLight(0xff2b14, 0, 9.5, 1.5);
      primaryFxLight.position.set(0, 0.9, -3.2);
      scene.add(primaryFxLight);

      const secondaryFxLight = new THREE.PointLight(0xdbeafe, 0, 9.0, 1.5);
      secondaryFxLight.position.set(0, 1.45, 0.1);
      scene.add(secondaryFxLight);

      // Realistic soft shadow catcher layered cleanly between road (0.004) & underbody contact shadow (0.010)
      const floorGeo = new THREE.PlaneGeometry(28, 28);
      const floorMat = new THREE.ShadowMaterial({
        opacity: 0.56,
      });
      const studioFloor = new THREE.Mesh(floorGeo, floorMat);
      studioFloor.rotation.x = -Math.PI / 2;
      studioFloor.position.y = 0.007;
      studioFloor.receiveShadow = true;
      scene.add(studioFloor);

      // 3D Headunit Gauge Ring + 3-Lane Crimson GPS Highway + Passing Emergency Unit
      const stage = buildHeadunitStage(scene, glowColorRef.current);
      stageRef.current = stage;

      // Exact 3D Opel Astra J Sports Tourer Rig (with leather/fabric seats & interior footwell LEDs!)
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      lastAppliedCarColorRef.current = carColorRef.current;
      const rig = buildAstraStation(
        maxAniso,
        plateTextRef.current,
        carColorRef.current
      );
      scene.add(rig.root);
      rigRef.current = rig;

      rig.updateGlowColors(
        glowColorRef.current,
        deriveGlowSecondaryHex(glowColorRef.current)
      );

      mountedOnceRef.current = true;

      // Direct 3D raycast interaction for PDC zones & Seatbelt seats
      let downX = 0;
      let downY = 0;
      let lastHoverCheck = 0;

      const updatePointerNdc = (clientX: number, clientY: number): boolean => {
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;
        _pointerNdc.set(
          ((clientX - rect.left) / rect.width) * 2 - 1,
          -((clientY - rect.top) / rect.height) * 2 + 1
        );
        _raycaster.setFromCamera(_pointerNdc, camera);
        return true;
      };

      const pickSeatAtClientXY = (cx: number, cy: number): SeatId | null => {
        if (sceneModeRef.current !== 'gordels') return null;
        if (!updatePointerNdc(cx, cy)) return null;
        const hits = _raycaster.intersectObjects(rig.seatbelts.hitProxies, false);
        return hits.length > 0
          ? ((hits[0].object.userData.seatId as SeatId | undefined) ?? null)
          : null;
      };

      const pickSignalZoneAtClientXY = (
        cx: number,
        cy: number
      ): PdcZoneKey | null => {
        if (sceneModeRef.current !== 'signaal') return null;
        if (!updatePointerNdc(cx, cy)) return null;
        const hits = _raycaster.intersectObjects(rig.signals.hitProxies, false);
        return hits.length > 0
          ? ((hits[0].object.userData.pdcZone as PdcZoneKey | undefined) ?? null)
          : null;
      };

      const onPointerDown = (e: PointerEvent) => {
        downX = e.clientX;
        downY = e.clientY;
      };

      const onPointerUp = (e: PointerEvent) => {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
        const hitSignal = pickSignalZoneAtClientXY(e.clientX, e.clientY);
        if (hitSignal) {
          onToggleSignalZoneRef.current?.(hitSignal);
          return;
        }
        const hitSeat = pickSeatAtClientXY(e.clientX, e.clientY);
        if (hitSeat) {
          onToggleSeatRef.current?.(hitSeat);
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        const now = performance.now();
        if (now - lastHoverCheck < 65) return;
        lastHoverCheck = now;
        if (sceneModeRef.current === 'signaal') {
          renderer.domElement.style.cursor = pickSignalZoneAtClientXY(
            e.clientX,
            e.clientY
          )
            ? 'pointer'
            : 'grab';
          return;
        }
        if (sceneModeRef.current === 'gordels') {
          renderer.domElement.style.cursor = pickSeatAtClientXY(
            e.clientX,
            e.clientY
          )
            ? 'pointer'
            : 'grab';
          return;
        }
        renderer.domElement.style.cursor = 'grab';
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);
      renderer.domElement.addEventListener('pointermove', onPointerMove);

      const onContextLost = (e: Event) => {
        e.preventDefault();
      };
      const onContextRestored = () => {
        setWebglUnavailable(false);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);
      renderer.domElement.addEventListener(
        'webglcontextrestored',
        onContextRestored
      );

      const resizeObserver = new ResizeObserver(() => {
        if (!mount) return;
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        if (w > 0 && h > 0) {
          const prevAspect = camera.aspect;
          const nextAspect = w / h;
          camera.aspect = nextAspect;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);

          // Automatically re-frame the current mode whenever aspect switches (e.g. toggling 768×1024 portrait frame!)
          if (Math.abs(nextAspect - prevAspect) > 0.08 && !userOrbitPausedRef.current) {
            const m = sceneModeRef.current;
            if (m === 'deuren') {
              glideToDoorFraming(doorStatesRef.current, null, 6.5);
            } else if (m === 'gordels') {
              glideToSeatbeltFraming(seatbeltZoomStyleRef.current, unfastenedSeatsRef.current);
            } else if (m === 'interieur') {
              startCameraPreset('interieur-closeup', 6.5);
            } else if (m === 'stoplight' && !stoplightGreenRef.current.isGreen) {
              startCameraPreset('stoplight-closeup', 6.5);
            } else if (m === 'shutdown') {
              startCameraPreset('shutdown-closeup', 6.5);
            }
          }
        }
      });
      resizeObserver.observe(mount);

      // Continuous kinematics state
      let frameId = 0;
      let disposed = false;
      let lastTime = performance.now();
      let elapsedTotal = 0;
      let idleOrbitTime = 0;
      let idleOrbitBlend = 0;
      let glowPhase = 0;
      let signalBlinkPhase = 0;

      let currentSpeedMs = 0;
      let scrollMeters = 0;
      let wheelSpinRad = 0;
      let wheelSteerRad = 0;
      let carYawRad = 0;
      let carPosX = 0;
      let carPosZ = 0;
      let carPitchRad = 0;
      let carRollRad = 0;

      // Stage damped channels
      let arrowVis = 1;
      let arrowEnergy = 1;
      let pulseRingProg = 0;
      let roadVis = 0;
      let stopVis = 0;
      let stopGreenMix = 0;
      let emergencyMix = 0;
      let emergencyPhase = 0;
      let trajectoryVis = 0;
      let pdcFrontVis = 1;
      let pdcRearVis = 1;

      // Music Visualizer silky-smooth procedural 124 BPM beat & wave state
      let musicEnergy = 0;
      let musicBeat = 0;
      let musicPhase = 0;

      // Vehicle lighting damped channels
      let hlLevel = 0.42;
      let tlLevel = 0.45;
      let brkLevel = 0;
      let interiorLedLevel = 0.85;

      let lastTelemetryPush = 0;

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const tick = () => {
        if (disposed) return;

        const now = performance.now();
        const dt = Math.min(isSoftwareGl ? 0.05 : 0.033, (now - lastTime) / 1000);
        lastTime = now;
        elapsedTotal += dt;

        const mode = sceneModeRef.current;
        const vCtrl = vehicleControlsRef.current;
        const isIdle = mode === 'idle';
        const isShutdown = mode === 'shutdown';
        const isNavDrive = mode === 'nav_drive';
        const isStoplight = mode === 'stoplight';
        const isEmergency = mode === 'emergency';
        const isInterieur = mode === 'interieur';
        const isSignaal = mode === 'signaal';
        const isGordels = mode === 'gordels';
        const isDeuren = mode === 'deuren';
        const isRoadMode = isNavDrive || isStoplight || isEmergency;

        glowPhase += 0.42 * dt;
        const sigState = signalStateRef.current;
        const speedOpt =
          SIGNAL_BLINK_SPEEDS.find((s) => s.id === sigState.blinkSpeed) ??
          SIGNAL_BLINK_SPEEDS[1];
        signalBlinkPhase += speedOpt.hz * dt;

        // Music Visualizer silky-smooth procedural 124 BPM bass/wave envelope (zero harsh jumps!)
        musicEnergy = THREE.MathUtils.damp(
          musicEnergy,
          vCtrl.visualizerActive && !isShutdown ? 1 : 0,
          3.8,
          dt
        );
        if (musicEnergy > 0.005) {
          musicPhase += dt;
          const beatFrac = (musicPhase * 2.067) % 1; // 124 BPM
          const rawBeat =
            Math.pow(1 - beatFrac, 2.2) * 0.72 +
            0.28 * (0.5 + 0.5 * Math.sin(musicPhase * Math.PI * 2.067));
          musicBeat = THREE.MathUtils.damp(musicBeat, THREE.MathUtils.clamp(rawBeat, 0, 1), 9.0, dt);
        } else {
          musicBeat = THREE.MathUtils.damp(musicBeat, 0, 6.0, dt);
        }

        // Manual USB/CANBUS Steering angle in radians (+ = Left/+X, - = Right/-X)
        const manualSteerRad = THREE.MathUtils.degToRad(
          THREE.MathUtils.clamp(vCtrl.steerDeg, -32, 32)
        );

        // ===================================================================
        // 1. CANBUS VEHICLE KINEMATICS, 60FPS SWOOP, REVERSE PARKING & ROAD
        // ===================================================================
        const launch = navLaunchRef.current;
        let targetSpeedMs = 0;
        let targetYaw = 0;
        let targetPosX = 0;
        let targetPosZ = 0;
        let targetSteer = manualSteerRad;
        let targetPitch = 0;
        let targetRoll = 0;
        // Preserve active mode's settled aspect-aware FOV instead of snapping back to 33°!
        let targetFov = camera.fov;

        let autoHl = 0.42;
        let autoTl = 0.45;
        let autoBrk = 0;
        let autoInteriorLed = 0.85;
        let autoTurnLeft = false;
        let autoTurnRight = false;

        let targetArrowVis = isIdle || isShutdown || isDeuren || isInterieur ? 1 : 0;
        let targetArrowEnergy = isShutdown ? 0.08 : isIdle ? 1.0 : 0.65;
        let targetRoadVis = isRoadMode ? 1 : 0;
        let targetStopVis = isStoplight ? 1 : 0;
        let targetStopGreen = stoplightGreenRef.current.isGreen ? 1 : 0;
        let targetEmergency = isEmergency ? 1 : 0;
        let targetTrajectoryVis = isSignaal ? 1 : 0;
        const trajectoryDir: 1 | -1 =
          vCtrl.parkingMotion === 'forward' ? 1 : -1;

        if (isShutdown) {
          const sd = shutdownSeqRef.current;
          sd.elapsed += dt;
          targetSpeedMs = 0;
          targetPosX = 0;
          targetSteer = manualSteerRad * 0.4;
          const stillRolling = Math.abs(currentSpeedMs) > 0.65;

          if (stillRolling) {
            targetRoadVis = Math.min(1, Math.abs(currentSpeedMs) / 8.0);
            targetArrowVis = 1 - targetRoadVis;
            autoBrk = 0.9;
            autoTl = 0.85;
            autoHl = 0.85;
            autoInteriorLed = 0.75;
            targetPitch = 0.026;
          } else {
            sd.settledToStop = true;
            const dimFactor = 1 - THREE.MathUtils.smoothstep(sd.elapsed, 0.8, 2.2);
            targetRoadVis = 0;
            targetArrowVis = 1;
            targetArrowEnergy = 0.06 + 0.45 * dimFactor;
            autoHl = 0.35 * dimFactor;
            autoTl = 0.25 * dimFactor;
            autoBrk = 0;
            autoInteriorLed = 0.55 * dimFactor;
            targetPitch = 0;
          }
        } else if (isIdle) {
          autoHl = 0.42;
          autoTl = 0.46;
          autoBrk = 0.0;
          autoInteriorLed = 0.84 + 0.08 * Math.sin(elapsedTotal * 1.4) + 0.16 * musicBeat * musicEnergy;
        } else if (isNavDrive && launch.active && launch.posCurve && launch.targetCurve) {
          // =================================================================
          // BUTTER-SMOOTH 60FPS OPTREKKEN -> HIGH REAR-OVERHEAD GPS TRANSITION
          // =================================================================
          launch.elapsed += dt;
          const rawU = Math.min(1, launch.elapsed / launch.duration);
          const camEase = easeInOutCubic(rawU);

          pulseRingProg = !launch.isRearResume && rawU < 0.30 ? rawU / 0.30 : 0;

          targetArrowVis = launch.isRearResume
            ? 0
            : 1 - THREE.MathUtils.smoothstep(rawU, 0.14, 0.44);
          targetArrowEnergy = 1.42;
          targetRoadVis = launch.isRearResume
            ? 1
            : THREE.MathUtils.smoothstep(rawU, 0.08, 0.42);

          autoHl = THREE.MathUtils.lerp(0.45, 0.94, THREE.MathUtils.smoothstep(rawU, 0.0, 0.28));
          autoTl = 0.84;
          autoBrk = !launch.isRearResume && rawU < 0.10 ? 0.35 * (1 - rawU / 0.10) : 0;
          autoInteriorLed = 0.92;

          // Distinct "Optrekken" throttle acceleration + rear suspension squat + physical forward surge!
          const accelU = THREE.MathUtils.smoothstep(rawU, 0.04, 0.85);
          targetSpeedMs = THREE.MathUtils.lerp(
            launch.isRearResume ? Math.max(0, currentSpeedMs) : 0,
            24.5,
            easeInOutCubic(accelU)
          );
          const surgeBell = Math.sin(THREE.MathUtils.clamp(rawU / 0.82, 0, 1) * Math.PI);
          targetPosZ = (launch.isRearResume ? 0.65 : 1.15) * surgeBell;
          targetPitch = -(launch.isRearResume ? 0.022 : 0.030) * Math.sin(accelU * Math.PI);
          targetPosX = THREE.MathUtils.clamp((vCtrl.steerDeg / 30) * 3.1, -3.1, 3.1);
          targetYaw = (targetPosX - carPosX) * 0.07;

          launch.posCurve.getPoint(camEase, _splinePos);
          launch.targetCurve.getPoint(camEase, _splineTarget);
          camera.position.copy(_splinePos);
          controls.target.copy(_splineTarget);

          const chaseBase = CAMERA_PRESETS['gps-chase'];
          const chaseFov = computeAspectAwarePose(
            chaseBase.pos,
            chaseBase.target,
            chaseBase.fov,
            camera.aspect,
            _camGoalPos,
            _camGoalTarget,
            false,
            chaseBase.portraitScale,
            chaseBase.portraitTargetYShift
          );
          targetFov = THREE.MathUtils.lerp(launch.startFov, chaseFov, camEase);

          if (rawU >= 1) {
            launch.active = false;
          }
        } else if (isNavDrive) {
          // Active High Zoomed-Out Top GPS Chase (with automatic smooth zoom-in when braking!)
          pulseRingProg = 0;
          targetSpeedMs = vCtrl.brakeOverride ? 3.2 : 24.5;
          autoHl = 0.92;
          autoTl = 0.82;
          autoBrk = 0.0;
          autoInteriorLed = 0.88 + 0.15 * musicBeat * musicEnergy;

          if (Math.abs(vCtrl.steerDeg) > 1.5) {
            targetPosX = THREE.MathUtils.clamp((vCtrl.steerDeg / 28) * 3.25, -3.25, 3.25);
          } else {
            targetPosX = Math.sin(elapsedTotal * 0.48) * 0.07;
          }
          const dx = targetPosX - carPosX;
          targetYaw = THREE.MathUtils.clamp(dx * 0.12, -0.18, 0.18);
          targetSteer =
            Math.abs(vCtrl.steerDeg) > 1.5
              ? manualSteerRad * 0.65
              : THREE.MathUtils.clamp(dx * 0.25, -0.25, 0.25);
          targetRoll = THREE.MathUtils.clamp(-dx * 0.032, -0.028, 0.028);

          if (dx > 0.35) autoTurnLeft = true;
          else if (dx < -0.35) autoTurnRight = true;

          const activeDrivePreset = vCtrl.brakeOverride
            ? CAMERA_PRESETS['brake-closeup']
            : CAMERA_PRESETS['gps-chase'];
          targetFov = computeAspectAwarePose(
            activeDrivePreset.pos,
            activeDrivePreset.target,
            activeDrivePreset.fov,
            camera.aspect,
            _camGoalPos,
            _camGoalTarget
          );
        } else if (isStoplight) {
          const greenState = stoplightGreenRef.current;
          if (greenState.isGreen) {
            greenState.elapsed += dt;
            const gu = Math.min(1, greenState.elapsed / 1.15);
            targetSpeedMs = THREE.MathUtils.lerp(0, 23.0, easeInOutCubic(gu));
            autoBrk = 0.0;
            autoTl = 0.82;
            autoHl = 0.92;
            autoInteriorLed = 0.9;
            targetPitch = -0.022 * Math.sin(gu * Math.PI);
            if (greenState.elapsed >= 1.15) {
              greenState.isGreen = false;
              onRequestModeChangeRef.current?.('nav_drive');
            }
          } else {
            targetSpeedMs = 0;
            autoHl = 0.90;
            autoTl = 0.90;
            autoBrk = 1.0;
            autoInteriorLed = 0.86;
            targetPitch = currentSpeedMs > 0.6 ? 0.032 : 0.007;
          }
          const stopBase = greenState.isGreen
            ? CAMERA_PRESETS['gps-chase']
            : CAMERA_PRESETS['stoplight-closeup'];
          targetFov = computeAspectAwarePose(
            stopBase.pos,
            stopBase.target,
            stopBase.fov,
            camera.aspect,
            _camGoalPos,
            _camGoalTarget
          );
        } else if (isEmergency) {
          // Astra yields onto RIGHT lane (-3.05m) with blinking right turn signal,
          // while realistic atmospheric red/blue emergency optics rush down LEFT lane (+3.25m)!
          emergencyPhase += dt;
          targetSpeedMs = 8.5;
          autoHl = 0.92;
          autoTl = 0.88;
          autoBrk = currentSpeedMs > 10.5 ? 0.85 : 0.28;
          autoInteriorLed = 0.88;

          targetPosX = -3.05;
          const deltaX = targetPosX - carPosX;
          targetYaw = THREE.MathUtils.clamp(deltaX * 0.14, -0.16, 0.16);
          targetSteer = THREE.MathUtils.clamp(deltaX * 0.34, -0.32, 0.32);
          targetRoll = THREE.MathUtils.clamp(-deltaX * 0.035, -0.03, 0.03);
          autoTurnRight = true;

          const emBase = CAMERA_PRESETS['emergency-closeup'];
          targetFov = computeAspectAwarePose(
            emBase.pos,
            emBase.target,
            emBase.fov,
            camera.aspect,
            _camGoalPos,
            _camGoalTarget
          );
        } else if (isSignaal) {
          // REVERSE PARKING / UITRIJDEN + PDC + PREDICTIVE ACKERMANN TURNING CIRCLE!
          // Car stays centered in viewport while wheels spin backward/forward & obsidian ground scrolls!
          if (vCtrl.brakeOverride || vCtrl.parkingMotion === 'hold') {
            targetSpeedMs = 0;
            autoBrk = 0.85;
          } else if (vCtrl.parkingMotion === 'reverse') {
            targetSpeedMs = -3.2; // Smooth ~12 km/h reverse wheel spin!
            autoBrk = 0.12;
          } else {
            targetSpeedMs = 3.2; // Smooth ~12 km/h forward exit wheel spin!
            autoBrk = 0;
          }
          autoHl = 0.78;
          autoTl = 0.82;
          autoInteriorLed = 0.9;
          targetSteer = manualSteerRad;
          const pdcBase = CAMERA_PRESETS[getPdcPreset(vCtrl.pdcViewMode)];
          targetFov = computeAspectAwarePose(
            pdcBase.pos,
            pdcBase.target,
            pdcBase.fov,
            camera.aspect,
            _camGoalPos,
            _camGoalTarget,
            pdcBase.lockOrigin
          );
        } else if (isInterieur) {
          targetSpeedMs = 0;
          autoHl = 0.38;
          autoTl = 0.45;
          autoBrk = 0;
          autoInteriorLed = 1.0;
          targetFov = CAMERA_PRESETS['interieur-closeup'].fov;
        } else {
          // Deuren / Gordels
          targetSpeedMs = 0;
          autoHl = 0.42;
          autoTl = 0.45;
          autoBrk = 0;
          autoInteriorLed = 0.92;
          targetFov = 34;
        }

        // Apply Live USB / CANBUS Manual Overrides!
        let targetHl = autoHl;
        if (vCtrl.headlightMode === 'off') targetHl = 0;
        else if (vCtrl.headlightMode === 'drl') targetHl = 0.38;
        else if (vCtrl.headlightMode === 'low') targetHl = 0.88;
        else if (vCtrl.headlightMode === 'high') targetHl = 1.45;

        const targetBrk = vCtrl.brakeOverride ? 1.0 : autoBrk;
        if (vCtrl.brakeOverride && !isStoplight) {
          targetPitch += 0.018;
        }

        const targetTl =
          vCtrl.headlightMode === 'off'
            ? isShutdown
              ? 0
              : 0.15
            : Math.max(autoTl, targetHl > 0.3 ? 0.82 : autoTl);

        const targetInteriorLed = vCtrl.interiorLedsOn
          ? Math.min(1, autoInteriorLed + 0.15 * musicBeat * musicEnergy)
          : 0;

        // Crisp 1.45 Hz automotive blinker cadence
        const blinkerClock = evalTurnSignalPulse(elapsedTotal);
        let turnLeftBlink = 0;
        let turnRightBlink = 0;
        if (vCtrl.turnSignalMode === 'hazard') {
          turnLeftBlink = blinkerClock;
          turnRightBlink = blinkerClock;
        } else if (vCtrl.turnSignalMode === 'left') {
          turnLeftBlink = blinkerClock;
        } else if (vCtrl.turnSignalMode === 'right') {
          turnRightBlink = blinkerClock;
        } else {
          turnLeftBlink = autoTurnLeft ? blinkerClock : 0;
          turnRightBlink = autoTurnRight ? blinkerClock : 0;
        }

        // Smoothly damp physical vehicle kinematics (supports forward AND reverse wheel spin!)
        const speedLambda =
          isStoplight && !stoplightGreenRef.current.isGreen
            ? 4.0
            : isShutdown || isSignaal
              ? 4.2
              : 3.0;
        currentSpeedMs = THREE.MathUtils.damp(currentSpeedMs, targetSpeedMs, speedLambda, dt);
        scrollMeters += currentSpeedMs * dt;
        wheelSpinRad += (currentSpeedMs * dt) / WHEEL_RADIUS;

        carPosX = THREE.MathUtils.damp(carPosX, targetPosX, 3.6, dt);
        carPosZ = THREE.MathUtils.damp(carPosZ, targetPosZ, 4.2, dt);
        carYawRad = THREE.MathUtils.damp(carYawRad, targetYaw, 5.8, dt);
        wheelSteerRad = THREE.MathUtils.damp(wheelSteerRad, targetSteer, 8.5, dt);
        carPitchRad = THREE.MathUtils.damp(carPitchRad, targetPitch, 6.2, dt);
        carRollRad = THREE.MathUtils.damp(carRollRad, targetRoll, 6.2, dt);

        // Apply subtle idle engine hum or road micro-suspension to exact Astra J turntable
        const absSpeed = Math.abs(currentSpeedMs);
        const engineHumY = isShutdown
          ? 0
          : absSpeed > 0.5
            ? Math.sin(elapsedTotal * 9.2) * 0.0024 * Math.min(1, absSpeed / 10)
            : Math.sin(elapsedTotal * 14.0) * 0.0007;

        rig.turntable.position.set(carPosX, engineHumY, carPosZ);
        rig.turntable.rotation.set(carPitchRad, carYawRad, carRollRad);
        rig.setWheelMotion(wheelSpinRad, wheelSteerRad);

        // Smoothly damp vehicle lights
        hlLevel = THREE.MathUtils.damp(hlLevel, targetHl, 5.8, dt);
        tlLevel = THREE.MathUtils.damp(tlLevel, targetTl, 5.5, dt);
        brkLevel = THREE.MathUtils.damp(brkLevel, targetBrk, 10.0, dt);
        interiorLedLevel = THREE.MathUtils.damp(interiorLedLevel, targetInteriorLed, 5.0, dt);

        rig.setVehicleLights({
          headlights: hlLevel,
          taillights: tlLevel,
          brakeLights: brkLevel,
          turnLeft: turnLeftBlink,
          turnRight: turnRightBlink,
          interiorLeds: interiorLedLevel,
        });

        // Smoothly damp OLED stage, forward arrow, uniform ground, trajectory & PDC end masks
        arrowVis = THREE.MathUtils.damp(arrowVis, targetArrowVis, 4.2, dt);
        arrowEnergy = THREE.MathUtils.damp(arrowEnergy, targetArrowEnergy, 3.4, dt);
        roadVis = THREE.MathUtils.damp(roadVis, targetRoadVis, 4.0, dt);
        stopVis = THREE.MathUtils.damp(stopVis, targetStopVis, 5.2, dt);
        stopGreenMix = THREE.MathUtils.damp(stopGreenMix, targetStopGreen, 8.5, dt);
        emergencyMix = THREE.MathUtils.damp(emergencyMix, targetEmergency, 4.8, dt);
        trajectoryVis = THREE.MathUtils.damp(trajectoryVis, targetTrajectoryVis, 5.5, dt);
        pdcFrontVis = THREE.MathUtils.damp(
          pdcFrontVis,
          vCtrl.pdcViewMode !== 'rear' ? 1 : 0,
          7.0,
          dt
        );
        pdcRearVis = THREE.MathUtils.damp(
          pdcRearVis,
          vCtrl.pdcViewMode !== 'front' ? 1 : 0,
          7.0,
          dt
        );

        // Keep tight 2048px soft shadow frustum centered cleanly on the Astra across all lane changes!
        keyLight.position.set(carPosX - 4.8, 7.6, carPosZ + 4.6);
        keyLight.target.position.set(carPosX, 0, carPosZ);
        studioFloor.position.x = carPosX;
        studioFloor.visible = true;
        rig.contactShadow.visible = true;

        stage.update({
          arrowVisibility: arrowVis,
          arrowEnergy,
          pulseRingProgress: pulseRingProg,
          roadVisibility: roadVis,
          parkingVisibility: trajectoryVis,
          scrollMeters,
          stoplightVisibility: stopVis,
          stoplightIsGreen: stopGreenMix,
          emergencyIntensity: emergencyMix,
          emergencyPhase,
          carLateralX: carPosX,
          trajectoryVisibility: trajectoryVis,
          trajectoryDir,
          steerRad: wheelSteerRad,
          musicEnergy,
          musicBeat,
          musicPhase,
          timeSec: elapsedTotal,
        });

        // ===================================================================
        // 2. POOLED DYNAMIC SCENE LIGHTING (STRICTLY 6 LIGHTS TOTAL!)
        // ===================================================================
        const wakeScale = isShutdown && shutdownSeqRef.current.settledToStop ? 0.38 : 1.0;
        keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, 1.56 * wakeScale, 2.8, dt);
        rimLight.intensity = THREE.MathUtils.damp(
          rimLight.intensity,
          1.25 * (isShutdown ? 0.52 : 1.0),
          2.8,
          dt
        );
        const musicRimBoost = musicEnergy * musicBeat * 0.55;
        crimsonRim.intensity = THREE.MathUtils.damp(
          crimsonRim.intensity,
          (isShutdown ? 0.22 : isEmergency ? 0.35 : 0.92) + musicRimBoost,
          5.5,
          dt
        );

        const turnPeak = Math.max(turnLeftBlink, turnRightBlink);
        const isHazardActive = turnLeftBlink > 0.02 && turnRightBlink > 0.02;

        if (isEmergency) {
          // Authentic sweeping red & blue strobe wash reflecting off the Astra J's left flank & rear glass!
          const st = (emergencyPhase * 3.4) % 1;
          const blueFlash = st < 0.14 || (st > 0.20 && st < 0.34) ? 1 : 0.06;
          const redFlash =
            (st > 0.50 && st < 0.64) || (st > 0.70 && st < 0.84) ? 1 : 0.06;
          const sweepZ = THREE.MathUtils.lerp(-6.5, 6.5, (emergencyPhase * 0.27) % 1);

          primaryFxLight.distance = 9.5;
          primaryFxLight.decay = 1.5;
          primaryFxLight.color.copy(_colorBlue);
          primaryFxLight.position.set(1.85, 1.85, sweepZ);
          primaryFxLight.intensity = blueFlash * 10.5;

          secondaryFxLight.distance = 9.0;
          secondaryFxLight.decay = 1.5;
          secondaryFxLight.color.copy(_colorRed);
          secondaryFxLight.position.set(1.65, 1.75, sweepZ - 1.2);
          secondaryFxLight.intensity = redFlash * 9.5;
        } else if (isInterieur) {
          primaryFxLight.distance = 9.5;
          primaryFxLight.decay = 1.5;
          primaryFxLight.color.copy(_colorRed);
          primaryFxLight.position.set(0.0, 0.52, 0.42);
          primaryFxLight.intensity = interiorLedLevel * 3.8;

          secondaryFxLight.distance = 9.0;
          secondaryFxLight.decay = 1.5;
          secondaryFxLight.color.copy(_colorWarmWhite);
          secondaryFxLight.position.set(-0.45, 1.68, 0.25);
          secondaryFxLight.intensity = 2.4;
        } else if (isStoplight || brkLevel > 0.35) {
          primaryFxLight.distance = 8.5;
          primaryFxLight.decay = 1.8;
          primaryFxLight.color.copy(_colorRed);
          primaryFxLight.position.set(carPosX, 0.66, -3.05);
          primaryFxLight.intensity = brkLevel * 4.2;

          if (turnPeak > 0.02) {
            const sideX = isHazardActive ? 0 : turnLeftBlink > 0.02 ? 1.48 : -1.48;
            secondaryFxLight.distance = 5.6;
            secondaryFxLight.decay = 2.0;
            secondaryFxLight.color.copy(_colorAmber);
            secondaryFxLight.position.set(carPosX + sideX, 0.48, isHazardActive ? 2.48 : 1.98);
            secondaryFxLight.intensity = turnPeak * 0.95;
          } else {
            secondaryFxLight.intensity = THREE.MathUtils.damp(secondaryFxLight.intensity, 0, 8, dt);
          }
        } else if (turnPeak > 0.02) {
          // Soft, physically localized low-height amber bounce (subtle asphalt/bumper glint — NEVER washes out paint or shadows!)
          const sideX = isHazardActive ? 0 : turnLeftBlink > 0.02 ? 1.48 : -1.48;
          primaryFxLight.distance = 5.6;
          primaryFxLight.decay = 2.0;
          primaryFxLight.color.copy(_colorAmber);
          primaryFxLight.position.set(carPosX + sideX, 0.50, isHazardActive ? -2.52 : -2.12);
          primaryFxLight.intensity = turnPeak * (isHazardActive ? 0.95 : 1.10);

          secondaryFxLight.distance = 5.6;
          secondaryFxLight.decay = 2.0;
          secondaryFxLight.color.copy(_colorAmber);
          secondaryFxLight.position.set(carPosX + sideX, 0.48, isHazardActive ? 2.52 : 2.02);
          secondaryFxLight.intensity = turnPeak * (isHazardActive ? 0.88 : 1.02);
        } else if (isSignaal) {
          const sum = rig.signals.getLightSummary();
          primaryFxLight.distance = 9.5;
          primaryFxLight.decay = 1.5;
          primaryFxLight.color.copy(sum.color);
          primaryFxLight.position.set(0, 0.65, sum.zOffset);
          primaryFxLight.intensity = sum.intensity;
          secondaryFxLight.intensity = THREE.MathUtils.damp(secondaryFxLight.intensity, 0, 8, dt);
        } else if (isGordels) {
          primaryFxLight.distance = 9.5;
          primaryFxLight.decay = 1.5;
          primaryFxLight.color.set(glowColorRef.current);
          primaryFxLight.position.set(0, 1.15, -0.35);
          primaryFxLight.intensity = cabinRevealRef.current * 2.2;

          secondaryFxLight.distance = 9.0;
          secondaryFxLight.decay = 1.5;
          secondaryFxLight.color.copy(_colorWarmWhite);
          secondaryFxLight.position.set(0, 1.75, 0.05);
          secondaryFxLight.intensity = 1.2 + cabinRevealRef.current * 3.4;
        } else if (isDeuren) {
          const anyOpen = Object.values(doorStatesRef.current).some(Boolean);
          const pulse = 0.75 + 0.25 * Math.sin(glowPhase * Math.PI * 2);
          primaryFxLight.distance = 9.0;
          primaryFxLight.decay = 1.6;
          primaryFxLight.color.set(glowColorRef.current);
          primaryFxLight.position.set(0, 1.0, 0.0);
          primaryFxLight.intensity = anyOpen ? 3.2 * pulse : 0;
          secondaryFxLight.intensity = THREE.MathUtils.damp(secondaryFxLight.intensity, 0, 8, dt);
        } else {
          // Subtle warm vermilion ambient bounce (+ refined gentle breath when Music Visualizer is active)
          primaryFxLight.distance = 9.0;
          primaryFxLight.decay = 1.6;
          primaryFxLight.color.copy(_colorRed);
          primaryFxLight.position.set(carPosX, 0.62, isNavDrive ? -2.9 : 0.45);
          primaryFxLight.intensity =
            (isNavDrive ? tlLevel * 1.8 : interiorLedLevel * 1.35) +
            musicEnergy * musicBeat * 2.2;
          secondaryFxLight.intensity = THREE.MathUtils.damp(secondaryFxLight.intensity, 0, 6, dt);
        }

        // ===================================================================
        // 3. PDC RADAR, SEATBELTS, INTERIOR REVEAL & DOORS SUBSYSTEMS
        // ===================================================================
        rig.signals.setVisible(isSignaal);
        if (isSignaal) {
          dampEndChannels(signalFrontChannelsRef.current, sigState.front, 9.5, dt);
          dampEndChannels(signalRearChannelsRef.current, sigState.rear, 9.5, dt);
          signalSidesLitRef.current = THREE.MathUtils.damp(
            signalSidesLitRef.current,
            sigState.sidesActive ? 1 : 0,
            9.0,
            dt
          );
          rig.signals.update(
            signalFrontChannelsRef.current,
            signalRearChannelsRef.current,
            signalSidesLitRef.current,
            signalBlinkPhase,
            pdcFrontVis,
            pdcRearVis
          );
        }

        const seatsTarget = unfastenedSeatsRef.current;
        const anyUnfastened = SEAT_PRESETS.some((s) => seatsTarget[s.id]);
        let targetReveal = isInterieur ? 0.86 : isGordels && anyUnfastened ? 1 : 0;
        const intro = seatbeltIntroRef.current;

        if (isGordels && intro.active && !intro.isIdle) {
          intro.elapsed += dt;
          const diveDur = 1.05;
          const u = Math.min(1, intro.elapsed / diveDur);
          const eased = easeInOutQuint(u);
          evalQuadBezier(
            _camGoalPos,
            intro.startPos,
            intro.midPos,
            intro.endPos,
            eased
          );
          _camGoalTarget.lerpVectors(
            intro.startTarget,
            intro.endTarget,
            easeOutQuart(u)
          );
          camera.position.copy(_camGoalPos);
          controls.target.copy(_camGoalTarget);
          targetFov = THREE.MathUtils.lerp(intro.startFov, intro.endFov, eased);
          targetReveal = THREE.MathUtils.smoothstep(eased, 0.22, 0.78);
          if (u >= 1) intro.active = false;
        }

        cabinRevealRef.current = THREE.MathUtils.damp(
          cabinRevealRef.current,
          targetReveal,
          6.8,
          dt
        );
        rig.setCabinReveal(cabinRevealRef.current);

        // Doors / Hood / Tailgate kinematics
        const activeDoorTargets: DoorStateMap = isDeuren
          ? doorStatesRef.current
          : isInterieur
            ? createSingleDoorState('rechtsvoor')
            : isGordels
              ? getDoorTargetsForGordels(
                  seatbeltZoomStyleRef.current,
                  seatsTarget,
                  intro.active
                    ? THREE.MathUtils.smoothstep(intro.elapsed, 0.25, 0.78)
                    : 1
                )
              : createSingleDoorState(null);

        const doorLambda = isDeuren || isInterieur ? 4.4 : 7.8;
        (Object.keys(rig.parts) as DoorPartId[]).forEach((id) => {
          const part: AnimatedPartRig = rig.parts[id];
          const goal = activeDoorTargets[id] ? 1 : 0;
          part.currentProgress = THREE.MathUtils.damp(
            part.currentProgress,
            goal,
            doorLambda,
            dt
          );
          const p = part.currentProgress;
          const angle = THREE.MathUtils.lerp(part.closedAngle, part.openAngle, p);
          if (part.axis === 'x') part.pivot.rotation.x = angle;
          else part.pivot.rotation.y = angle;

          const glowStrength = isDeuren
            ? THREE.MathUtils.smoothstep(p, 0.04, 0.55)
            : 0;
          part.glow.setIntensity(glowStrength);
          part.glow.setPhase(glowPhase);
        });

        SEAT_PRESETS.forEach((s) => {
          const seatRig = rig.seatbelts.seats[s.id];
          const goalAlert = isGordels && seatsTarget[s.id] ? 1 : 0;
          const nextAlert = THREE.MathUtils.damp(
            seatRig.currentAlert,
            goalAlert,
            8.0,
            dt
          );
          rig.seatbelts.updateSeat(
            s.id,
            nextAlert,
            glowPhase,
            cabinRevealRef.current
          );
        });

        // ===================================================================
        // 4. ASPECT-AWARE CAMERA TRANSITIONS, BRAKE ZOOM-IN & HIGH TOP GPS
        // ===================================================================
        if (!launch.active && !intro.active) {
          if (cameraTransitionRef.current.active) {
            _camGoalPos.copy(cameraTransitionRef.current.pos);
            _camGoalTarget.copy(cameraTransitionRef.current.target);
            const k = 1 - Math.exp(-cameraTransitionRef.current.lambda * dt);
            controls.target.lerp(_camGoalTarget, k);

            if (cameraTransitionRef.current.orbitArc) {
              // Cylindrical shortest-arc orbital sweep around the Astra J so door-to-door transitions
              // NEVER cut through the car body (e.g., motorkap <-> achterbak or left <-> right)!
              const curOx = camera.position.x - controls.target.x;
              const curOy = camera.position.y - controls.target.y;
              const curOz = camera.position.z - controls.target.z;
              const goalOx = _camGoalPos.x - _camGoalTarget.x;
              const goalOy = _camGoalPos.y - _camGoalTarget.y;
              const goalOz = _camGoalPos.z - _camGoalTarget.z;

              const curRad = Math.hypot(curOx, curOz);
              const goalRad = Math.hypot(goalOx, goalOz);
              const curAz = Math.atan2(curOx, curOz);
              const goalAz = Math.atan2(goalOx, goalOz);
              const dAz = Math.atan2(Math.sin(goalAz - curAz), Math.cos(goalAz - curAz));

              const nextAz = curAz + dAz * k;
              const swingClearance = Math.sin(Math.min(Math.abs(dAz), Math.PI)) * 0.48 * k;
              const nextRad = Math.max(2.6, THREE.MathUtils.lerp(curRad, goalRad, k) + swingClearance);
              const nextY = THREE.MathUtils.lerp(curOy, goalOy, k);

              camera.position.set(
                controls.target.x + Math.sin(nextAz) * nextRad,
                controls.target.y + nextY,
                controls.target.z + Math.cos(nextAz) * nextRad
              );
            } else {
              camera.position.lerp(_camGoalPos, k);
            }

            targetFov = cameraTransitionRef.current.fov;
            if (
              camera.position.distanceTo(_camGoalPos) < 0.025 &&
              controls.target.distanceTo(_camGoalTarget) < 0.025
            ) {
              camera.position.copy(_camGoalPos);
              controls.target.copy(_camGoalTarget);
              cameraTransitionRef.current.active = false;
            }
          } else if (!userOrbitPausedRef.current) {
            if (isIdle) {
              // Silky showroom idle slow-orbit: constant radius, gentle ±10° azimuth sweep & subtle vertical breath,
              // smoothly blended in from 0 so there is NEVER a snap or wobble when returning to Idle!
              idleOrbitBlend = THREE.MathUtils.damp(idleOrbitBlend, 1, 1.8, dt);
              idleOrbitTime += dt;

              const base = CAMERA_PRESETS['idle-closeup'];
              targetFov = computeAspectAwarePose(
                base.pos,
                base.target,
                base.fov,
                camera.aspect,
                _camGoalPos,
                _camGoalTarget,
                false,
                base.portraitScale,
                base.portraitTargetYShift
              );

              const baseOx = _camGoalPos.x - _camGoalTarget.x;
              const baseOy = _camGoalPos.y - _camGoalTarget.y;
              const baseOz = _camGoalPos.z - _camGoalTarget.z;
              const baseRad = Math.hypot(baseOx, baseOz);
              const baseAz = Math.atan2(baseOx, baseOz);

              const sweepAz = Math.sin(idleOrbitTime * 0.24) * 0.175 * idleOrbitBlend;
              const breathY = Math.sin(idleOrbitTime * 0.38) * 0.045 * idleOrbitBlend;

              _camGoalPos.set(
                _camGoalTarget.x + Math.sin(baseAz + sweepAz) * baseRad,
                _camGoalTarget.y + baseOy + breathY,
                _camGoalTarget.z + Math.cos(baseAz + sweepAz) * baseRad
              );
              camera.position.lerp(_camGoalPos, 1 - Math.exp(-3.0 * dt));
              controls.target.lerp(_camGoalTarget, 1 - Math.exp(-3.0 * dt));
            } else {
              idleOrbitBlend = 0;
              idleOrbitTime = 0;
              if (isNavDrive) {
                // Tilted Far-Horizon 3D GPS Chase — smoothly zooms in behind car when braking!
                const base = vCtrl.brakeOverride
                  ? CAMERA_PRESETS['brake-closeup']
                  : CAMERA_PRESETS['gps-chase'];
                targetFov = computeAspectAwarePose(
                  base.pos,
                  base.target,
                  base.fov,
                  camera.aspect,
                  _camGoalPos,
                  _camGoalTarget,
                  false,
                  base.portraitScale,
                  base.portraitTargetYShift
                );
                _camGoalPos.x += carPosX * 0.62;
                _camGoalPos.y += Math.sin(elapsedTotal * 1.15) * 0.024;
                _camGoalTarget.x += carPosX * 0.42;
                camera.position.lerp(_camGoalPos, 1 - Math.exp(-3.6 * dt));
                controls.target.lerp(_camGoalTarget, 1 - Math.exp(-3.6 * dt));
              } else if (isStoplight && stoplightGreenRef.current.isGreen) {
                // Smoothly glides back out toward Tilted 3D GPS View as car pulls away on Green!
                const base = CAMERA_PRESETS['gps-chase'];
                targetFov = computeAspectAwarePose(
                  base.pos,
                  base.target,
                  base.fov,
                  camera.aspect,
                  _camGoalPos,
                  _camGoalTarget,
                  false,
                  base.portraitScale,
                  base.portraitTargetYShift
                );
                camera.position.lerp(_camGoalPos, 1 - Math.exp(-2.8 * dt));
                controls.target.lerp(_camGoalTarget, 1 - Math.exp(-2.8 * dt));
              } else if (isEmergency) {
                // Clean rear 3/4 tracking keeping both Astra right-lane & left emergency corridor in frame
                const base = CAMERA_PRESETS['emergency-closeup'];
                targetFov = computeAspectAwarePose(
                  base.pos,
                  base.target,
                  base.fov,
                  camera.aspect,
                  _camGoalPos,
                  _camGoalTarget,
                  false,
                  base.portraitScale,
                  base.portraitTargetYShift
                );
                _camGoalPos.x += carPosX * 0.48;
                _camGoalTarget.x += carPosX * 0.25;
                camera.position.lerp(_camGoalPos, 1 - Math.exp(-3.8 * dt));
                controls.target.lerp(_camGoalTarget, 1 - Math.exp(-3.8 * dt));
              } else if (isSignaal) {
                // Keeps PDC / Parking framing perfectly adapted (locks bumper mount on Voor/Achter views!)
                const base = CAMERA_PRESETS[getPdcPreset(vCtrl.pdcViewMode)];
                targetFov = computeAspectAwarePose(
                  base.pos,
                  base.target,
                  base.fov,
                  camera.aspect,
                  _camGoalPos,
                  _camGoalTarget,
                  base.lockOrigin,
                  base.portraitScale,
                  base.portraitTargetYShift
                );
                camera.position.lerp(_camGoalPos, 1 - Math.exp(-4.0 * dt));
                controls.target.lerp(_camGoalTarget, 1 - Math.exp(-4.0 * dt));
              }
            }
          }
        }

        // Smooth FOV interpolation
        const nextFov = THREE.MathUtils.damp(camera.fov, targetFov, 4.0, dt);
        if (Math.abs(nextFov - camera.fov) > 0.01) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }

        controls.update();
        renderer.render(scene, camera);

        // Throttled live telemetry push to React UI (~12Hz)
        if (now - lastTelemetryPush > 80) {
          lastTelemetryPush = now;
          const speedKmh = Math.round(Math.abs(currentSpeedMs) * 3.6);
          const gear: LiveTelemetry['gear'] =
            isShutdown && speedKmh < 1
              ? 'OFF'
              : isSignaal
                ? vCtrl.parkingMotion === 'forward'
                  ? 'D1'
                  : vCtrl.parkingMotion === 'hold'
                    ? 'P'
                    : 'R'
                : !isRoadMode && speedKmh < 1
                  ? 'P'
                  : speedKmh < 12
                    ? 'D1'
                    : speedKmh < 32
                      ? 'D2'
                      : speedKmh < 55
                        ? 'D3'
                        : speedKmh < 78
                          ? 'D4'
                          : 'D5';
          const laneLabel: LiveTelemetry['laneLabel'] =
            carPosX > 1.35 ? 'Links' : carPosX < -1.35 ? 'Rechts' : 'Midden';

          onTelemetryChangeRef.current?.({
            speedKmh,
            gear,
            isLaunching: launch.active,
            launchProgress: launch.active
              ? Math.min(1, launch.elapsed / launch.duration)
              : isNavDrive
                ? 1
                : 0,
            stoplightGreen: stoplightGreenRef.current.isGreen,
            laneLabel,
          });
        }

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);

      return () => {
        disposed = true;
        mountedOnceRef.current = false;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        resizeObserver.disconnect();
        controls.removeEventListener('start', onControlStart);
        controls.dispose();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener(
          'webglcontextrestored',
          onContextRestored
        );
        stage.dispose();
        rig.dispose();
        floorGeo.dispose();
        floorMat.dispose();
        envRT.dispose();
        renderer.dispose();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (webglUnavailable) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-black text-neutral-300 p-8 text-center">
          <div className="max-w-md space-y-2">
            <h2 className="font-display text-xl font-semibold text-white">
              3D Viewport Niet Beschikbaar
            </h2>
            <p className="text-sm text-neutral-400">
              Schakel WebGL hardwareversnelling in om de 3D Opel Astra J weergave
              te laden.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="relative w-full h-full overflow-hidden bg-black">
        <div ref={mountRef} className="w-full h-full" />
      </div>
    );
  }
);
