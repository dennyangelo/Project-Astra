import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { WHEEL_RADIUS } from './three/astraSurface';
import { AstraStationRig, buildAstraStation } from './three/buildAstraStation';
import {
  DoorPartId,
  HeadlightModeId,
  PdcEndLevels,
  PdcLevelId,
  RearCamStyleId,
  SceneModeId,
  SeatId,
  TurnSignalModeId,
} from './three/carTypes';
import { buildHeadunitStage, HeadunitStageRig } from './three/headunitStage';
import {
  buildRearCamTrajectorySystem,
  RearCamTrajectoryRig,
} from './three/rearCamTrajectorySystem';
import {
  createDampedEndChannels,
  dampEndChannels,
} from './three/signalDetectionSystem';

export type AllStageMode =
  | SceneModeId
  | 'door'
  | 'belt'
  | 'pdc'
  | 'showcase'
  | 'rearcam';

export type AnglePresetId = 'low' | 'mid' | 'high' | 'hero';

export type StageTurnSignalMode = TurnSignalModeId | 'off';

export type StageQualityTier = 'high' | 'balanced';

/**
 * 'studio': the scenes' own look (Physical paint, cabin, door glows) in the black studio.
 * 'map': driving on the map (Standard paint, no cabin, no door glows).
 * 'mapScene': a scene played on the map itself: the driving look (Standard paint, the map's
 * lights), with the cabin and the door glows the scenes need. One car, one shading everywhere.
 */
export type StageLod = 'studio' | 'map' | 'mapScene';

export type StageAmbientMode = 'day' | 'dusk' | 'night';

export interface CameraPose {
  position: THREE.Vector3 | [number, number, number];
  quaternion: THREE.Quaternion | [number, number, number, number];
  fov: number;
  /** Optional car-local look-at target (metres); avoids 4.5m forward fallback drift */
  target?: THREE.Vector3 | [number, number, number];
}

export interface StagePrefs {
  carColor: string;
  floorColor: string;
  bgColor: string;
  glowPrimary: string;
  glowSecondary: string;
  plate: string;
  angle: AnglePresetId;
  showPills: boolean;
}

export interface StageQualityOptions {
  dpr?: number;
  msaa?: boolean;
  toneMappingExposure?: number;
  /** 0 = off (zero extra pass overhead), 1 = strong cinematic speed/camera blur */
  motionBlurStrength?: number;
  /** 'high' enables PBR clearcoat/sheen; 'balanced' strips them for Mali-G52 */
  qualityTier?: StageQualityTier;
}

export interface StageBridgeState {
  /** Vehicle ground speed in km/h (used to integrate wheel spin; backwards in gear 'R') */
  speedKmh: number;
  /** Road-wheel steering angle in degrees (+ = LEFT, - = RIGHT, clamped to [-34, 34]) */
  steerDeg: number;
  /** Transmission selector ('P' | 'R' | 'N' | 'D') */
  gear: 'P' | 'R' | 'N' | 'D';
  /** Ignition state (false fades exterior/interior lighting for shutdown) */
  ignition: boolean;
  /** Open state per door/hood/tailgate */
  doors: Record<DoorPartId, boolean>;
  /** Unbuckled alert state per seat */
  seats: Record<SeatId, boolean>;
  /** Ultrasonic PDC front/rear/side levels */
  pdc: {
    front: PdcEndLevels;
    rear: PdcEndLevels;
    sidesActive: boolean;
    /** Which ends the car has sensors on (an end without any shows nothing, not grey). */
    frontFitted: boolean;
    rearFitted: boolean;
  };
  /** Exterior lighting ('off' | 'drl' | 'low' | 'high' | 'auto') */
  headlightMode: HeadlightModeId;
  /** Brake pedal / brake lights active */
  brake: boolean;
  /** Turn indicator ('off' | 'left' | 'right' | 'hazard' | 'auto') */
  turn: StageTurnSignalMode;
  /** Interior ambient footwell/console LEDs active */
  interiorLeds: boolean;
  /** Music bass beat impulse (0..1) pulsing taillights & interior LEDs */
  musicBeat: number;
  /** Overall music energy (0..1) */
  musicEnergy: number;
  /** Stoplight mode green-light state */
  stoplightGreen: boolean;
  /** Ambient time-of-day lighting ('day' | 'dusk' | 'night') */
  ambientMode: StageAmbientMode;
  /** Rear-camera guider configuration */
  rearCam: {
    viewIdx: number;
    showStaticGuides: boolean;
    showBootLine: boolean;
    transparent: boolean;
    style: RearCamStyleId;
  };
}

export interface StageModeArgs {
  doors?: unknown[];
  seats?: unknown[];
  pdc?: unknown[];
  rearcam?: unknown[];
  state?: Partial<StageBridgeState>;
}

export interface StageModeOptions {
  durationMs?: number;
  snapCamera?: boolean;
}

export interface StageEngineOptions {
  maxAnisotropy?: number;
  initialPrefs?: Partial<StagePrefs>;
  initialQuality?: StageQualityOptions;
  /** Shared PMREM environment texture (avoids creating a second PMREM) */
  envMap?: THREE.Texture | null;
  /** Strip expensive clearcoat/sheen on Mali-G52 GPUs (default true -> 'balanced') */
  mobileOptimized?: boolean;
  /** Initial level-of-detail ('studio' = full interior + glows, 'map' = lightweight exterior) */
  lod?: StageLod;
  /** Show lightweight 1-draw-call neon ground ring under the car in map LOD (default true) */
  showMapMarker?: boolean;
  /** Initial ambient time-of-day lighting */
  ambientMode?: StageAmbientMode;
}

export interface AstraStageEngine {
  /** Untransformed 3D Astra root in metres (+Y up, nose +Z) for MapLibre custom layer */
  readonly rig: THREE.Group & { materials?: { plateFace: THREE.Material } };
  readonly station: AstraStationRig;
  readonly rearCam: RearCamTrajectoryRig;
  readonly headunitStage: HeadunitStageRig;
  /** Lightweight 1-draw-call ground ring/marker under the car for map LOD */
  readonly mapMarker: THREE.Mesh;
  readonly studioScene: THREE.Scene;
  readonly studioCamera: THREE.PerspectiveCamera;
  readonly state: StageBridgeState;
  readonly prefs: StagePrefs;
  readonly quality: Required<StageQualityOptions>;
  /** Advances kinematics, lights, wheels, doors, belts, PDC, and rearCam without rendering */
  update: (dtMs: number, patch?: Partial<StageBridgeState>) => void;
  /**
   * A scene on the map: advances everything [update] does plus the scene's camera, without
   * drawing the studio. The caller draws the rig with the map and follows [studioCamera].
   */
  stepScene: (dtMs: number) => void;
  /** Doors opened (or closing) on the map car outside a scene; null closes them. */
  stepDoors: (dtMs: number, doors: unknown[] | null) => void;
  /** Where the scene's camera looks (its target), in the rig's frame. */
  getCameraTarget: () => THREE.Vector3;
  /** Renders studioScene with camera director & optional motion blur pass */
  renderStudio: (
    renderer: THREE.WebGLRenderer,
    dtMs: number,
    width?: number,
    height?: number
  ) => void;
  /** Switches active scene mode with interruptible C1-continuous spline camera transition */
  mode: (
    name: AllStageMode,
    args?: StageModeArgs,
    opts?: StageModeOptions
  ) => void;
  getActiveMode: () => AllStageMode;
  setState: (patch: Partial<StageBridgeState>) => void;
  setStyle: (opts: Partial<StagePrefs>) => void;
  setQuality: (opts: StageQualityOptions) => void;
  setLod: (lod: StageLod) => void;
  setAmbientMode: (mode: StageAmbientMode) => void;
  setMapMarkerVisible: (visible: boolean) => void;
  setAspect: (aspect: number) => void;
  setDoorsArray: (arr: unknown[]) => void;
  setSeatsArray: (arr: unknown[]) => void;
  setPdcArray: (arr: unknown[]) => void;
  setRearCamArray: (arr: unknown[], snapSteer?: boolean) => void;
  /** Hand camera ownership to MapLibre custom layer (optionally flying smoothly to toPose first) */
  handoverCamera: (durationMs?: number, toPose?: CameraPose) => Promise<void>;
  /** Reclaim studio camera cleanly via spline transition (optionally starting from MapLibre's fromPose) */
  takeBackCamera: (durationMs?: number, fromPose?: CameraPose) => void;
  /** Syncs WebGL clear/background transparency (e.g. transparent rearcam POV) */
  applyClearState: (renderer: THREE.WebGLRenderer) => void;
  /** Pre-compiles studio shaders & uploads textures once at idle to prevent first-open hitch */
  warm: (renderer: THREE.WebGLRenderer) => void;
  compileStudio: (renderer: THREE.WebGLRenderer) => void;
  dispose: () => void;
}

interface CameraPoseConfig {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
  lockOrigin?: boolean;
  portraitScale?: number;
  portraitTargetYShift?: number;
}

const DEFAULT_PREFS: StagePrefs = {
  carColor: '#0d1016',
  floorColor: '#040507',
  bgColor: '#000000',
  glowPrimary: '#FF2B14',
  glowSecondary: '#FF907E',
  plate: 'MAXIMUS',
  angle: 'hero',
  showPills: true,
};

const STUDIO_POSES: Record<string, CameraPoseConfig> = {
  idle: {
    pos: [-3.55, 1.32, 3.85],
    target: [-0.04, 0.56, 0.25],
    fov: 35,
    portraitScale: 0.92,
    portraitTargetYShift: -0.24,
  },
  nav_drive: {
    pos: [0.0, 8.4, -15.6],
    target: [0.0, 0.55, 15.2],
    fov: 42,
    portraitScale: 0.55,
    portraitTargetYShift: 0.0,
  },
  stoplight: {
    pos: [1.05, 1.48, -5.25],
    target: [0.0, 1.05, 3.4],
    fov: 38,
    portraitScale: 0.78,
    portraitTargetYShift: -0.16,
  },
  emergency: {
    pos: [-1.85, 2.65, -6.85],
    target: [0.35, 0.55, 4.6],
    fov: 42,
    portraitScale: 0.76,
    portraitTargetYShift: -0.14,
  },
  // engine off: in front of the car, a little to the driver's side and low, the face of the car
  // with its lights going out
  shutdown: {
    pos: [-1.35, 1.05, 5.6],
    target: [0.0, 0.56, 0.9],
    fov: 35,
    portraitScale: 0.92,
    portraitTargetYShift: -0.24,
  },
  interieur: {
    pos: [-1.88, 1.44, 0.92],
    target: [0.08, 0.48, 0.02],
    fov: 40,
    portraitScale: 0.72,
    portraitTargetYShift: -0.14,
  },
  showcase: {
    pos: [4.95, 1.85, 4.95],
    target: [0, 0.68, 0],
    fov: 34,
  },
};

const DOOR_CAMERA_ANGLES: Record<AnglePresetId, CameraPoseConfig> = {
  low: { pos: [5.05, 1.48, 4.75], target: [0, 0.72, 0], fov: 34, portraitScale: 0.94 },
  mid: { pos: [4.55, 2.55, 4.45], target: [0, 0.65, 0], fov: 34, portraitScale: 0.92 },
  high: { pos: [4.35, 3.35, 4.45], target: [0, 0.62, 0], fov: 34, portraitScale: 0.9 },
  hero: { pos: [4.85, 2.15, 4.95], target: [0, 0.72, 0], fov: 34, portraitScale: 0.92 },
};

const PDC_CAMERA_ANGLES: Record<AnglePresetId, CameraPoseConfig> = {
  low: { pos: [3.65, 4.35, 5.05], target: [0, 0.3, 0.4], fov: 34 },
  mid: { pos: [4.55, 5.75, 4.35], target: [0, 0.25, 0.05], fov: 34 },
  high: { pos: [0.08, 9.2, 2.2], target: [0, 0.18, 0], fov: 34 },
  hero: { pos: [4.55, 5.75, 4.35], target: [0, 0.25, 0.05], fov: 34 },
};

/** The parking sensors' views: from above for both ends, or looking down at the one end fitted (+z is the nose). */
const PDC_VIEW_BOTH: CameraPoseConfig = { pos: [0.0, 10.5, -0.9], target: [0, 0.2, 0], fov: 38 };
const PDC_VIEW_FRONT: CameraPoseConfig = { pos: [0.0, 6.0, 7.4], target: [0, 0.0, 2.5], fov: 38 };
const PDC_VIEW_REAR: CameraPoseConfig = { pos: [0.0, 6.0, -7.4], target: [0, 0.0, -2.5], fov: 38 };

const REARCAM_CAMERAS: CameraPoseConfig[] = [
  { pos: [0.0, 0.78, -1.6], target: [0.0, -0.52, -4.25], fov: 66, lockOrigin: true },
  { pos: [0.0, 5.25, -12.6], target: [0.0, -0.75, -4.35], fov: 38 },
  { pos: [0.0, 16.4, -4.35], target: [0.0, 0.0, -4.15], fov: 44 },
  { pos: [-5.35, 3.85, -10.25], target: [-0.2, -0.45, -3.65], fov: 38 },
];

const SEAT_ORDER: SeatId[] = [
  'bestuurder',
  'bijrijder',
  'linksachter',
  'middenachter',
  'rechtsachter',
];

const SEAT_CENTERS: Record<SeatId, [number, number, number]> = {
  bestuurder: [0.35, 0.62, -0.02],
  bijrijder: [-0.35, 0.62, -0.02],
  linksachter: [0.385, 0.64, -0.78],
  middenachter: [0.0, 0.64, -0.78],
  rechtsachter: [-0.385, 0.64, -0.78],
};

function toPdcLevel(v: unknown): PdcLevelId {
  if (v === 'rood' || v === 'oranje' || v === 'groen' || v === 'uit') return v;
  const n = Number(v);
  if (n >= 3) return 'rood';
  if (n === 2) return 'oranje';
  if (n === 1) return 'groen';
  return 'uit';
}

function worstEndLevel(end: PdcEndLevels): PdcLevelId {
  if (end.left === 'rood' || end.center === 'rood' || end.right === 'rood') return 'rood';
  if (end.left === 'oranje' || end.center === 'oranje' || end.right === 'oranje') return 'oranje';
  if (end.left === 'groen' || end.center === 'groen' || end.right === 'groen') return 'groen';
  return 'uit';
}

function evalTurnSignalPulse(timeSec: number): number {
  const phase = (timeSec * 1.4) % 1;
  if (phase < 0.08) return THREE.MathUtils.smoothstep(phase / 0.08, 0, 1);
  if (phase < 0.46) return 1.0;
  if (phase < 0.56) return 1.0 - THREE.MathUtils.smoothstep((phase - 0.46) / 0.1, 0, 1);
  return 0.0;
}

const _tmpDir = new THREE.Vector3();
const CAR_BOUNDING_RADIUS = 2.85; // 4.7m Astra J Sports Tourer + open doors at any turntable angle
const CAR_VERTICAL_HALF_HEIGHT = 1.55;

function fitBoundingSphereDistance(
  outPos: THREE.Vector3,
  outTarget: THREE.Vector3,
  fovDeg: number,
  aspect: number,
  radius: number
): void {
  const clampedAspect = THREE.MathUtils.clamp(aspect, 0.55, 2.5);
  const vFovRad = THREE.MathUtils.degToRad(fovDeg);
  const tanHalfV = Math.tan(vFovRad * 0.5);
  const tanHalfH = tanHalfV * clampedAspect;
  const sinHalfH = tanHalfH / Math.sqrt(1 + tanHalfH * tanHalfH);
  const sinHalfV = Math.sin(vFovRad * 0.5);

  // >= 18% total (9% per side) margin on horizontal & vertical bounds
  const minHorizDist = (radius * 1.18) / Math.max(0.1, sinHalfH);
  const minVertDist = (CAR_VERTICAL_HALF_HEIGHT * 1.15) / Math.max(0.1, sinHalfV);

  _tmpDir.copy(outPos).sub(outTarget);
  const curDist = Math.max(0.1, _tmpDir.length());
  const reqDist = Math.max(curDist, minHorizDist, minVertDist);
  if (reqDist > curDist) {
    _tmpDir.multiplyScalar(reqDist / curDist);
    outPos.copy(outTarget).add(_tmpDir);
  }
}

function computeAspectAwarePose(
  pose: CameraPoseConfig,
  aspect: number,
  outPos: THREE.Vector3,
  outTarget: THREE.Vector3
): number {
  outPos.set(pose.pos[0], pose.pos[1], pose.pos[2]);
  outTarget.set(pose.target[0], pose.target[1], pose.target[2]);
  if (pose.lockOrigin) {
    return pose.fov;
  }
  if (aspect < 0.98 && pose.portraitTargetYShift) {
    outTarget.y += pose.portraitTargetYShift * (1 - aspect) * 0.5;
  }
  fitBoundingSphereDistance(outPos, outTarget, pose.fov, aspect, CAR_BOUNDING_RADIUS);
  return pose.fov;
}

function createStudioEnvScene(): THREE.Scene {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x030305);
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
  // Toned-down dark studio softboxes matching the Astra J mockup (less white glare, subtle red rim)
  addPanel(12, 2.2, [0, 8.0, 0], [0, 0, 0], 0xdbe4f0, 1.15);
  addPanel(11, 1.4, [7.6, 4.2, 0.5], [0, 0.8, 0], 0xb8c7da, 0.85);
  addPanel(11, 1.4, [-7.6, 4.2, -0.5], [0, 0.8, 0], 0xcbd5e1, 0.78);
  addPanel(7, 1.6, [0, 3.6, 8.8], [0, 0.7, 0], 0x94a3b8, 0.65);
  addPanel(7, 1.6, [0, 3.6, -8.8], [0, 0.7, 0], 0x94a3b8, 0.62);
  addPanel(14, 1.1, [8.8, 1.1, 0], [0, 0.6, 0], 0x64748b, 0.45);
  addPanel(14, 1.1, [-8.8, 1.1, 0], [0, 0.6, 0], 0xff2b14, 0.48);
  return envScene;
}

/**
 * Adds the canonical Astra studio light rig to any Three.js scene (studio or MapLibre car layer)
 * so car shading matches 1:1 across the map and all fullscreen modal scenes.
 */
/**
 * The one reflection environment of the Astra: the map's car, the scenes and the popups all
 * mirror the same studio, so the paint reads the same everywhere.
 */
export function buildAstraEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  // a neutral lit room: on black paint it draws the long soft highlights that show the body's
  // shape from every side (the chase camera sees the car from behind and above)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const rt = pmrem.fromScene(room, 0.04);
  room.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return rt.texture;
}

/**
 * Day, dusk and night for the car, wherever it is drawn: how bright the picture is (exposure) and
 * how strongly the paint mirrors its surroundings. Day: bright, crisp reflections; dusk: warm and
 * softer; night: dark paint, the car's own lights and the red accents carry it.
 */
export const AMBIENT_LOOK: Record<StageAmbientMode, { exposure: number; env: number }> = {
  day: { exposure: 1.3, env: 1.0 },
  dusk: { exposure: 1.14, env: 0.7 },
  night: { exposure: 1.0, env: 0.42 },
};

export function addStudioLights(
  targetScene: THREE.Scene,
  ambientMode: StageAmbientMode = 'night'
) {
  const hemi = new THREE.HemisphereLight(0xaabbd0, 0x0b0d12, 0.62);
  targetScene.add(hemi);
  const key = new THREE.DirectionalLight(0xf3f5f8, 1.85);
  key.position.set(5.5, 7.5, 5.2);
  targetScene.add(key);
  const rim = new THREE.DirectionalLight(0x84a8d8, 1.45);
  rim.position.set(-5.8, 4.2, -5.5);
  targetScene.add(rim);
  const fill = new THREE.DirectionalLight(0x64748b, 0.58);
  fill.position.set(-4.5, 2.2, 4.2);
  targetScene.add(fill);
  const accentRim = new THREE.DirectionalLight(0xff2b14, 0.42);
  accentRim.position.set(0.0, 1.8, -6.5);
  targetScene.add(accentRim);

  function setAmbient(mode: StageAmbientMode) {
    if (mode === 'day') {
      // open sky: a bright blue-white dome, a high warm sun, soft fill: deep black paint with crisp highlights
      hemi.color.setHex(0xdbeafe);
      hemi.groundColor.setHex(0x3a3f4a);
      hemi.intensity = 1.3;
      key.color.setHex(0xfff4e2);
      key.intensity = 2.9;
      rim.color.setHex(0xbfdbfe);
      rim.intensity = 1.2;
      fill.color.setHex(0xa8b4c6);
      fill.intensity = 1.0;
      accentRim.intensity = 0.08;
    } else if (mode === 'dusk') {
      // the sun on the horizon: amber key from low, violet sky, the red accent coming up
      hemi.color.setHex(0xb9a6f0);
      hemi.groundColor.setHex(0x1a1a26);
      hemi.intensity = 0.7;
      key.color.setHex(0xffb98a);
      key.intensity = 1.9;
      rim.color.setHex(0x818cf8);
      rim.intensity = 1.35;
      fill.color.setHex(0x5b6478);
      fill.intensity = 0.5;
      accentRim.intensity = 0.4;
    } else {
      // night: street light from above, a cold blue rim, the Astra red behind; the car's lamps glow
      hemi.color.setHex(0x6f7f9c);
      hemi.groundColor.setHex(0x050608);
      hemi.intensity = 0.3;
      key.color.setHex(0xc8d2ff);
      key.intensity = 0.95;
      rim.color.setHex(0x6f93d8);
      rim.intensity = 1.25;
      fill.color.setHex(0x3a4356);
      fill.intensity = 0.25;
      accentRim.intensity = 0.75;
    }
  }
  setAmbient(ambientMode);
  return { hemi, key, rim, fill, accentRim, setAmbient };
}

const MAP_MARKER_VERTEX = `
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MAP_MARKER_FRAGMENT = `
  uniform vec3 uColor;
  uniform float uPulse;
  uniform float uTime;
  varying vec2 vPos;
  void main() {
    float r = length(vPos);
    float ring = smoothstep(1.75, 1.92, r) * (1.0 - smoothstep(2.05, 2.35, r));
    float inner = smoothstep(1.45, 1.72, r) * (1.0 - smoothstep(1.72, 1.82, r)) * 0.45;
    float sweep = 0.78 + 0.22 * sin(atan(vPos.y, vPos.x) * 2.0 - uTime * 3.0);
    float alpha = (ring * sweep + inner) * (0.55 + uPulse * 0.45);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(uColor * (1.0 + uPulse * 0.45), clamp(alpha, 0.0, 0.92));
  }
`;

const MOTION_BLUR_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const MOTION_BLUR_FRAGMENT = `
  uniform sampler2D uCurrentTex;
  uniform sampler2D uPrevTex;
  uniform float uBlend;
  varying vec2 vUv;
  void main() {
    vec4 cur = texture2D(uCurrentTex, vUv);
    vec4 prev = texture2D(uPrevTex, vUv);
    gl_FragColor = mix(cur, prev, clamp(uBlend, 0.0, 0.82));
  }
`;

/**
 * Creates a pure-Three.js headless Astra J Sports Tourer stage engine.
 * Free of DOM/React and safe to share inside MapLibre's WebGL context or a standalone WebView.
 */
export function createAstraStageEngine(
  options: StageEngineOptions = {}
): AstraStageEngine {
  const prefs: StagePrefs = {
    ...DEFAULT_PREFS,
    ...(options.initialPrefs ?? {}),
  };

  const defaultTier: StageQualityTier =
    options.initialQuality?.qualityTier ??
    (options.mobileOptimized === false ? 'high' : 'balanced');

  const quality: Required<StageQualityOptions> = {
    dpr: options.initialQuality?.dpr ?? 1,
    msaa: options.initialQuality?.msaa ?? true,
    toneMappingExposure: options.initialQuality?.toneMappingExposure ?? 1.24,
    motionBlurStrength: options.initialQuality?.motionBlurStrength ?? 0,
    qualityTier: defaultTier,
  };

  const state: StageBridgeState = {
    speedKmh: 0,
    steerDeg: 0,
    gear: 'P',
    ignition: true,
    doors: {
      linksvoor: false,
      rechtsvoor: false,
      linksachter: false,
      rechtsachter: false,
      motorkap: false,
      achterbak: false,
    },
    seats: {
      bestuurder: false,
      bijrijder: false,
      linksachter: false,
      middenachter: false,
      rechtsachter: false,
    },
    pdc: {
      front: { left: 'uit', center: 'uit', right: 'uit' },
      rear: { left: 'uit', center: 'uit', right: 'uit' },
      sidesActive: false,
      frontFitted: true,
      rearFitted: true,
    },
    headlightMode: 'auto',
    brake: false,
    turn: 'off',
    interiorLeds: true,
    musicBeat: 0,
    musicEnergy: 0,
    stoplightGreen: false,
    ambientMode: options.ambientMode ?? 'night',
    rearCam: {
      viewIdx: 1,
      showStaticGuides: true,
      showBootLine: true,
      transparent: false,
      style: 'studio-glow',
    },
  };

  const studioScene = new THREE.Scene();
  const studioBgColor = new THREE.Color(prefs.bgColor);
  studioScene.background = studioBgColor;

  const studioCamera = new THREE.PerspectiveCamera(34, 430 / 470, 0.1, 140);

  const studioLights = addStudioLights(studioScene, state.ambientMode);

  const maxAniso = options.maxAnisotropy ?? 2;
  const station = buildAstraStation(maxAniso, prefs.plate, prefs.carColor);
  const rigWithMaterials = station.root as THREE.Group & {
    materials?: { plateFace: THREE.Material };
  };
  rigWithMaterials.materials = { plateFace: station.materials.plateFace };
  station.updateGlowColors(prefs.glowPrimary, prefs.glowSecondary);
  station.contactShadow.visible = true;
  station.contactShadow.scale.set(1.12, 1.12, 1);

  const rearCam = buildRearCamTrajectorySystem(station.turntable);
  rearCam.setVisible(false);

  const headunitStage = buildHeadunitStage(station.turntable, prefs.glowPrimary);
  headunitStage.group.visible = false;

  // Lightweight 1-draw-call neon ground ring/marker under the car for map LOD
  let mapMarkerEnabled = options.showMapMarker !== false;
  const mapMarkerGeo = new THREE.RingGeometry(1.45, 2.35, 48);
  const mapMarkerMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(prefs.glowPrimary) },
      uPulse: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: MAP_MARKER_VERTEX,
    fragmentShader: MAP_MARKER_FRAGMENT,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mapMarker = new THREE.Mesh(mapMarkerGeo, mapMarkerMat);
  mapMarker.name = 'AstraMapMarker';
  mapMarker.rotation.x = -Math.PI / 2;
  mapMarker.position.y = 0.015;
  mapMarker.visible = false;
  station.root.add(mapMarker);

  // Store original clearcoat/sheen values so qualityTier ('high' | 'balanced') can toggle cleanly
  const physicalCoatBackup = new Map<
    THREE.Material,
    { clearcoat: number; clearcoatRoughness: number; sheen: number }
  >();
  station.root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh && mesh.material) {
      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      for (const m of mats) {
        const pm = m as THREE.MeshPhysicalMaterial;
        if ('clearcoat' in pm && !physicalCoatBackup.has(m)) {
          physicalCoatBackup.set(m, {
            clearcoat: pm.clearcoat ?? 0,
            clearcoatRoughness: pm.clearcoatRoughness ?? 0.08,
            sheen: pm.sheen ?? 0,
          });
        }
      }
    }
  });

  function applyQualityTier(tier: StageQualityTier) {
    physicalCoatBackup.forEach((orig, m) => {
      const pm = m as THREE.MeshPhysicalMaterial;
      if (tier === 'high') {
        pm.clearcoat = orig.clearcoat;
        pm.sheen = orig.sheen;
      } else {
        pm.clearcoat = 0;
        pm.sheen = 0;
      }
    });
  }
  applyQualityTier(quality.qualityTier);

  // Map-LOD optimizations: collect interior group, door ShaderMaterial glow meshes,
  // and static MeshPhysicalMaterials (transmission=0) to swap to MeshStandardMaterial on the map.
  const cabinInteriorObj = station.turntable.getObjectByName('AstraCabinInterior') ?? null;
  const doorGlowMeshes: THREE.Mesh[] = [];
  const doorKeysInit = Object.keys(station.parts) as DoorPartId[];
  for (let i = 0; i < doorKeysInit.length; i++) {
    station.parts[doorKeysInit[i]].pivot.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh && m.material instanceof THREE.ShaderMaterial) {
        doorGlowMeshes.push(m);
        m.visible = false;
      }
    });
  }

  const lodMaterialSlots: Array<{
    mesh: THREE.Mesh;
    index: number;
    physical: THREE.MeshPhysicalMaterial;
    standard: THREE.MeshStandardMaterial;
  }> = [];
  const standardCache = new Map<THREE.MeshPhysicalMaterial, THREE.MeshStandardMaterial>();
  station.turntable.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (let i = 0; i < mats.length; i++) {
      const mat = mats[i];
      if (
        mat instanceof THREE.MeshPhysicalMaterial &&
        (mat.transmission ?? 0) === 0
      ) {
        let std = standardCache.get(mat);
        if (!std) {
          const orig = physicalCoatBackup.get(mat);
          const coat = orig?.clearcoat ?? mat.clearcoat ?? 0;
          const coatRough = orig?.clearcoatRoughness ?? mat.clearcoatRoughness ?? 0.08;
          const isTransparentGlass =
            Boolean(mat.transparent) && Boolean(mat.alphaMap) && mat.opacity < 0.5;
          std = new THREE.MeshStandardMaterial({
            color: isTransparentGlass ? new THREE.Color(0x1e2c3e) : mat.color,
            map: mat.map,
            alphaMap: mat.alphaMap,
            alphaTest: mat.alphaTest,
            normalMap: mat.normalMap,
            roughnessMap: mat.roughnessMap,
            metalnessMap: mat.metalnessMap,
            roughness: isTransparentGlass
              ? 0.03
              : THREE.MathUtils.lerp(mat.roughness, coatRough, coat * 0.7),
            metalness: isTransparentGlass ? 0.42 : mat.metalness,
            emissive: mat.emissive,
            emissiveIntensity: mat.emissiveIntensity,
            transparent: mat.transparent,
            // Reflective slate-tinted automotive privacy glass in map LOD (no matte black hole)
            opacity: isTransparentGlass ? 0.74 : mat.opacity,
            side: mat.side,
            envMapIntensity: isTransparentGlass
              ? 2.3
              : (mat.envMapIntensity ?? 1) * (1 + 0.5 * coat),
            depthWrite: mat.depthWrite,
          });
          standardCache.set(mat, std);
        }
        lodMaterialSlots.push({
          mesh,
          index: Array.isArray(mesh.material) ? i : -1,
          physical: mat,
          standard: std,
        });
      }
    }
  });

  let activeLod: StageLod = options.lod ?? 'studio';
  /** The level a scene hands the car back at: the engine's own when it is a map level. */
  const handbackLod: StageLod = options.lod === 'mapScene' ? 'mapScene' : 'map';

  function applyLod(lod: StageLod) {
    activeLod = lod;
    const isMap = lod === 'map';
    // the cheap Standard copies only for the old 'map' level; the map's car, its scenes and the
    // home tile all use the full materials ('mapScene'): one car, one shading everywhere
    const standard = lod === 'map';
    if (cabinInteriorObj) {
      cabinInteriorObj.visible = !isMap;
    }
    if (standard) standardCache.forEach((std, phys) => std.color.copy(phys.color));
    if (isMap) {
      for (let i = 0; i < doorGlowMeshes.length; i++) {
        doorGlowMeshes[i].visible = false;
      }
      station.contactShadow.visible = false;
      mapMarker.visible = mapMarkerEnabled;
    } else {
      for (let i = 0; i < doorGlowMeshes.length; i++) {
        doorGlowMeshes[i].visible = true;
      }
      mapMarker.visible = false;
    }
    for (let i = 0; i < lodMaterialSlots.length; i++) {
      const slot = lodMaterialSlots[i];
      const nextMat = standard ? slot.standard : slot.physical;
      if (slot.index < 0) {
        slot.mesh.material = nextMat;
      } else {
        (slot.mesh.material as THREE.Material[])[slot.index] = nextMat;
      }
    }
  }
  if (activeLod !== 'studio') {
    applyLod(activeLod);
  }

  studioScene.add(station.root);

  let activeMode: AllStageMode = 'showcase';
  let aspect = 430 / 470;
  let cameraHandedOver = false;

  // Pre-allocated scratch objects (zero per-frame allocations in update / renderStudio)
  const _doorKeys = Object.keys(station.parts) as DoorPartId[];
  const _tmpSize = new THREE.Vector2();
  const _tmpVecA = new THREE.Vector3();
  const _tmpVecB = new THREE.Vector3();
  const _tmpQuat = new THREE.Quaternion();

  // Kinematics & phase clocks
  let elapsedSec = 0;
  let wheelSpinRad = 0;
  let smoothedSteerRad = 0;
  /** The rear view's guide lines: steadier than the wheels (the bus sends the angle in steps). */
  let guideSteerRad = 0;
  let smoothedSpeedMs = 0;
  let scrollMeters = 0;
  let emergencyPhase = 0;
  let seatPhase = 0;
  let pdcPhase = 0;
  let glowPhase = 0;
  let musicPhase = 0;
  let cabinRevealAlpha = 0;
  /** The lights as shown, eased towards what they should be. */
  const lightNow = { hl: 0.9, tl: 0.8, brk: 0, led: 0 };
  /** Doors opened on the map while driving (no scene): the door loop runs from stepDoors. */
  let mapDoorsOpen = false;

  const frontChannels = createDampedEndChannels(state.pdc.front);
  const rearChannels = createDampedEndChannels(state.pdc.rear);
  let sidesChannel = 0;
  /** How much of each end's sensor fan shows: 0 for an end the car has no sensors on. */
  let frontEndVis = 1;
  let rearEndVis = 1;

  // C1-continuous Cubic Hermite Camera Director state
  const camPos = new THREE.Vector3(...STUDIO_POSES.showcase.pos);
  const camTarget = new THREE.Vector3(...STUDIO_POSES.showcase.target);
  let camFov = STUDIO_POSES.showcase.fov;

  const camPosVel = new THREE.Vector3();
  const camTargetVel = new THREE.Vector3();
  let camFovVel = 0;

  const desiredPos = new THREE.Vector3().copy(camPos);
  const desiredTarget = new THREE.Vector3().copy(camTarget);
  let desiredFov = camFov;

  const splineStartPos = new THREE.Vector3().copy(camPos);
  const splineStartPosVel = new THREE.Vector3();
  const splineEndPos = new THREE.Vector3().copy(camPos);
  const splineStartTarget = new THREE.Vector3().copy(camTarget);
  const splineStartTargetVel = new THREE.Vector3();
  const splineEndTarget = new THREE.Vector3().copy(camTarget);
  let splineStartFov = camFov;
  let splineStartFovVel = 0;
  let splineEndFov = camFov;
  let splineDurationSec = 0;
  let splineElapsedSec = 0;
  let splineActive = false;
  let pendingHandoverResolve: (() => void) | null = null;
  let handoverOnArrival = false;

  // Motion-blur ping-pong render targets (allocated lazily when motionBlurStrength > 0.01)
  let rtCurrent: THREE.WebGLRenderTarget | null = null;
  let rtPrev: THREE.WebGLRenderTarget | null = null;
  let blurScene: THREE.Scene | null = null;
  let blurCam: THREE.OrthographicCamera | null = null;
  let blurMat: THREE.ShaderMaterial | null = null;
  let blurQuadGeo: THREE.PlaneGeometry | null = null;
  let hasPrevFrame = false;
  let ownEnvTex: THREE.Texture | null = null;
  let studioEnvBuilt = Boolean(options.envMap);
  if (options.envMap) {
    studioScene.environment = options.envMap;
  }

  function ensureStudioEnv(renderer: THREE.WebGLRenderer) {
    if (studioEnvBuilt) return;
    studioEnvBuilt = true;
    ownEnvTex = buildAstraEnvironment(renderer);
    studioScene.environment = ownEnvTex;
    studioScene.environmentIntensity = AMBIENT_LOOK[state.ambientMode].env;
  }

  function resolvePendingHandover() {
    if (pendingHandoverResolve) {
      const fn = pendingHandoverResolve;
      pendingHandoverResolve = null;
      fn();
    }
  }

  function resolveModePose(
    m: AllStageMode,
    outPos: THREE.Vector3,
    outTarget: THREE.Vector3
  ): number {
    if (m === 'gordels' || m === 'belt') {
      let count = 0;
      let minX = Infinity,
        maxX = -Infinity,
        minZ = Infinity,
        maxZ = -Infinity;
      let sumX = 0,
        sumY = 0,
        sumZ = 0;
      for (let i = 0; i < SEAT_ORDER.length; i++) {
        const id = SEAT_ORDER[i];
        if (!state.seats[id]) continue;
        const [x, y, z] = SEAT_CENTERS[id];
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minZ = Math.min(minZ, z);
        maxZ = Math.max(maxZ, z);
        sumX += x;
        sumY += y;
        sumZ += z;
        count++;
      }
      if (count === 0) {
        outTarget.set(0, 0.68, 0);
        outPos.set(4.8, 1.95, 5.0);
        fitBoundingSphereDistance(outPos, outTarget, 34, aspect, CAR_BOUNDING_RADIUS);
        return 34;
      }
      const cx = sumX / count;
      const cy = sumY / count;
      const cz = sumZ / count;
      const spread = Math.hypot((maxX - minX) * 0.95, (maxZ - minZ) * 1.05);
      const side = Math.abs(cx) < 0.08 ? 0.42 : Math.sign(cx) * 0.48;
      outTarget.set(cx * 0.75, cy - 0.04, cz - 0.04);
      outPos.set(
        cx * 0.35 + side,
        cy + 1.38 + spread * 0.62,
        cz + 1.48 + spread * 0.85
      );
      // Keep cabin/car framed with >= 8% margin even in 0.6..0.75 portrait
      fitBoundingSphereDistance(outPos, outTarget, 34, aspect, 1.85);
      return 34;
    }

    if (m === 'deuren' || m === 'door') {
      const cfg = DOOR_CAMERA_ANGLES[prefs.angle] || DOOR_CAMERA_ANGLES.hero;
      return computeAspectAwarePose(cfg, aspect, outPos, outTarget);
    }
    if (m === 'signaal' || m === 'pdc') {
      // what the car has decides the view: sensors front and rear seen from straight above (both
      // ends at once), one end from above that end
      const f = state.pdc.frontFitted, r = state.pdc.rearFitted;
      const cfg = f && r ? PDC_VIEW_BOTH : f ? PDC_VIEW_FRONT : r ? PDC_VIEW_REAR : (PDC_CAMERA_ANGLES[prefs.angle] || PDC_CAMERA_ANGLES.hero);
      return computeAspectAwarePose(cfg, aspect, outPos, outTarget);
    }
    if (m === 'rearcam') {
      const idx = THREE.MathUtils.clamp(
        state.rearCam.viewIdx,
        0,
        REARCAM_CAMERAS.length - 1
      );
      const cfg = REARCAM_CAMERAS[idx];
      return computeAspectAwarePose(cfg, aspect, outPos, outTarget);
    }
    const cfg = STUDIO_POSES[m] || STUDIO_POSES.showcase;
    return computeAspectAwarePose(cfg, aspect, outPos, outTarget);
  }

  function startHermiteTransition(
    endPos: THREE.Vector3,
    endTarget: THREE.Vector3,
    endFov: number,
    durationMs: number,
    snap: boolean,
    markHandoverOnArrive = false
  ) {
    if (snap || durationMs <= 10) {
      splineActive = false;
      handoverOnArrival = false;
      camPos.copy(endPos);
      camTarget.copy(endTarget);
      camFov = endFov;
      camPosVel.set(0, 0, 0);
      camTargetVel.set(0, 0, 0);
      camFovVel = 0;
      applyCameraToThree();
      if (markHandoverOnArrive) {
        cameraHandedOver = true;
        station.root.position.set(0, 0, 0);
        station.root.rotation.set(0, 0, 0);
        station.turntable.position.set(0, 0, 0);
        station.turntable.rotation.set(0, 0, 0);
        headunitStage.group.visible = false;
        resolvePendingHandover();
      }
      return;
    }

    const durSec = Math.max(0.05, durationMs / 1000);
    splineStartPos.copy(camPos);
    splineStartTarget.copy(camTarget);
    splineStartFov = camFov;

    // C1-continuous initial tangents (velocity * duration), clamped for stability
    splineStartPosVel.copy(camPosVel).multiplyScalar(durSec);
    const maxTang = splineStartPos.distanceTo(endPos) * 1.5 + 1.0;
    if (splineStartPosVel.length() > maxTang) {
      splineStartPosVel.setLength(maxTang);
    }
    splineStartTargetVel.copy(camTargetVel).multiplyScalar(durSec);
    splineStartFovVel = THREE.MathUtils.clamp(camFovVel * durSec, -20, 20);

    splineEndPos.copy(endPos);
    splineEndTarget.copy(endTarget);
    splineEndFov = endFov;

    splineDurationSec = durSec;
    splineElapsedSec = 0;
    splineActive = true;
    handoverOnArrival = markHandoverOnArrive;
  }

  function startCameraTransition(durationMs: number, snap: boolean) {
    desiredFov = resolveModePose(activeMode, desiredPos, desiredTarget);
    startHermiteTransition(desiredPos, desiredTarget, desiredFov, durationMs, snap, false);
  }

  function applyCameraToThree() {
    studioCamera.aspect = aspect;
    if (Math.abs(studioCamera.fov - camFov) > 0.05) {
      studioCamera.fov = camFov;
      studioCamera.updateProjectionMatrix();
    } else if (Math.abs(studioCamera.aspect - aspect) > 0.001) {
      studioCamera.updateProjectionMatrix();
    }
    studioCamera.position.copy(camPos);
    studioCamera.lookAt(camTarget);
  }

  function syncChannelsToTarget() {
    const f = createDampedEndChannels(state.pdc.front);
    frontChannels.green.copy(f.green);
    frontChannels.orange.copy(f.orange);
    frontChannels.red.copy(f.red);
    const r = createDampedEndChannels(state.pdc.rear);
    rearChannels.green.copy(r.green);
    rearChannels.orange.copy(r.orange);
    rearChannels.red.copy(r.red);
    sidesChannel = state.pdc.sidesActive ? 1 : 0;
  }

  function applyVisibilityForMode() {
    const isPovTransparent =
      activeMode === 'rearcam' &&
      state.rearCam.transparent &&
      state.rearCam.viewIdx === 0;

    for (const child of station.turntable.children) {
      if (
        child === rearCam.group ||
        child === station.signals.group ||
        child === station.seatbelts.group ||
        child === headunitStage.group ||
        child === station.contactShadow
      ) {
        continue;
      }
      child.visible = !isPovTransparent;
    }

    const isBelt = activeMode === 'belt' || activeMode === 'gordels';
    const isDoor =
      activeMode === 'door' ||
      activeMode === 'deuren' ||
      activeMode === 'showcase';
    const isPdc = activeMode === 'pdc' || activeMode === 'signaal';
    const isRearCam = activeMode === 'rearcam';
    const isStudioNav =
      activeMode === 'idle' ||
      activeMode === 'nav_drive' ||
      activeMode === 'stoplight' ||
      activeMode === 'emergency' ||
      activeMode === 'shutdown' ||
      activeMode === 'interieur';

    // leaving the door or belt scene: the doors close and the belts fade out in the frame
    // loop (update), from wherever they are; nothing snaps shut
    if (!isDoor) {
      for (let i = 0; i < _doorKeys.length; i++) state.doors[_doorKeys[i]] = false;
    }
    if (!isBelt) {
      for (let i = 0; i < SEAT_ORDER.length; i++) state.seats[SEAT_ORDER[i]] = false;
    }

    rearCam.setVisible(isRearCam);
    const hasPdc =
      worstEndLevel(state.pdc.front) !== 'uit' ||
      worstEndLevel(state.pdc.rear) !== 'uit';
    station.signals.setVisible(isPdc || (isRearCam && (hasPdc || !isPovTransparent)));
    headunitStage.group.visible = isStudioNav && !cameraHandedOver;
    station.contactShadow.visible = !isBelt && !isPovTransparent;

    if (cameraHandedOver) {
      station.root.position.set(0, 0, 0);
      station.root.rotation.set(0, 0, 0);
      station.turntable.position.set(0, 0, 0);
      station.turntable.rotation.set(0, 0, 0);
      cabinRevealAlpha = 0;
      station.setCabinReveal(0);
    }
  }

  function applyClearState(renderer: THREE.WebGLRenderer) {
    const isPovTransparent =
      activeMode === 'rearcam' &&
      state.rearCam.transparent &&
      state.rearCam.viewIdx === 0;
    if (isPovTransparent) {
      studioScene.background = null;
      renderer.setClearColor(0x000000, 0);
    } else {
      studioBgColor.set(prefs.bgColor || '#000000');
      studioScene.background = studioBgColor;
      renderer.setClearColor(studioBgColor, 1);
    }
  }

  function update(dtMs: number, patch?: Partial<StageBridgeState>) {
    if (patch) setState(patch);

    const dt = Math.min(0.05, Math.max(0.0005, dtMs / 1000));
    elapsedSec += dt;

    // 1. Speed, wheel spin & steering (integrates speedKmh * dt, backwards in 'R')
    const absKmh = Math.abs(state.speedKmh);
    const targetSpeedMs =
      absKmh > 0.05
        ? (state.gear === 'R' ? -1 : 1) * (absKmh / 3.6)
        : state.gear === 'R' && activeMode === 'rearcam'
          ? -3.0
          : cameraHandedOver
            ? 0
            : activeMode === 'emergency'
              ? 8.5
              : 0;
    smoothedSpeedMs = THREE.MathUtils.damp(smoothedSpeedMs, targetSpeedMs, 5.5, dt);
    scrollMeters += smoothedSpeedMs * dt;
    wheelSpinRad += (smoothedSpeedMs * dt) / WHEEL_RADIUS;

    const targetSteerRad = THREE.MathUtils.degToRad(
      THREE.MathUtils.clamp(state.steerDeg, -34, 34)
    );
    smoothedSteerRad = THREE.MathUtils.damp(smoothedSteerRad, targetSteerRad, 8.5, dt);
    guideSteerRad = THREE.MathUtils.damp(guideSteerRad, smoothedSteerRad, 4.5, dt);
    station.setWheelMotion(wheelSpinRad, smoothedSteerRad);

    // 2. Lights + music bass pulse on taillights & footwell LEDs
    const isShutdown = activeMode === 'shutdown' || !state.ignition;
    const isStoplight = activeMode === 'stoplight';
    const isEmergency = activeMode === 'emergency';

    let hl = 0.42;
    if (state.headlightMode === 'off' || isShutdown) hl = 0;
    else if (state.headlightMode === 'drl') hl = 0.38;
    else if (state.headlightMode === 'low') hl = 0.88;
    else if (state.headlightMode === 'high') hl = 1.45;
    else if (activeMode === 'nav_drive' || isStoplight || isEmergency) hl = 0.92;

    const beatPulse =
      THREE.MathUtils.clamp(state.musicBeat, 0, 1) *
      THREE.MathUtils.clamp(state.musicEnergy > 0 ? state.musicEnergy : 1, 0, 1);
    musicPhase += dt * (1.2 + beatPulse * 1.8);

    const tl = isShutdown
      ? 0
      : Math.min(1, (hl > 0.3 ? 0.82 : 0.45) + beatPulse * 0.35);
    const brk = isShutdown
      ? 0
      : state.brake || (isStoplight && !state.stoplightGreen) ? 1.0 : 0.0;

    const blinker = evalTurnSignalPulse(elapsedSec);
    let turnLeft = 0;
    let turnRight = 0;
    if (state.turn === 'hazard') {
      turnLeft = blinker;
      turnRight = blinker;
    } else if (state.turn === 'left') {
      turnLeft = blinker;
    } else if (state.turn === 'right') {
      turnRight = blinker;
    } else if (state.turn === 'auto' && isEmergency) {
      turnRight = blinker;
    }

    // every light fades instead of switching (the engine going off: ~1.5 s down, the
    // interior last); the blinkers keep their own pulse
    const fade = isShutdown ? 1.6 : 14;
    const ledGoal = state.interiorLeds && !isShutdown
      ? Math.min(1, 0.88 + beatPulse * 0.25)
      : isShutdown && state.interiorLeds
        ? 0.08
        : 0;
    lightNow.hl = THREE.MathUtils.damp(lightNow.hl, hl, fade, dt);
    lightNow.tl = THREE.MathUtils.damp(lightNow.tl, tl, fade, dt);
    lightNow.brk = THREE.MathUtils.damp(lightNow.brk, brk, isShutdown ? fade : 18, dt);
    lightNow.led = THREE.MathUtils.damp(lightNow.led, ledGoal, isShutdown ? 1.0 : 10, dt);
    station.setVehicleLights({
      headlights: lightNow.hl,
      taillights: lightNow.tl,
      brakeLights: lightNow.brk,
      turnLeft: isShutdown ? 0 : turnLeft,
      turnRight: isShutdown ? 0 : turnRight,
      interiorLeds: lightNow.led,
    });

    if (mapMarker.visible) {
      mapMarkerMat.uniforms.uPulse.value = beatPulse;
      mapMarkerMat.uniforms.uTime.value = elapsedSec;
    }

    if (cameraHandedOver) {
      // Zero transform on rig & turntable when MapLibre owns the camera
      station.root.position.set(0, 0, 0);
      station.root.rotation.set(0, 0, 0);
      station.turntable.position.set(0, 0, 0);
      station.turntable.rotation.set(0, 0, 0);
      headunitStage.group.visible = false;
      return;
    }

    // Subtle suspension pitch dive under braking (studio modes only)
    const targetPitch = brk > 0.5 && smoothedSpeedMs > 0.5 ? 0.025 : 0;
    station.turntable.rotation.x = THREE.MathUtils.damp(
      station.turntable.rotation.x,
      targetPitch,
      7.0,
      dt
    );

    // 3. Doors / Showcase turntable
    const isDoor =
      activeMode === 'door' ||
      activeMode === 'deuren' ||
      activeMode === 'showcase';
    {
      const loopDur = activeMode === 'showcase' ? 14.0 : 12.0;
      if (isDoor) {
        station.turntable.rotation.y =
          (station.turntable.rotation.y + ((Math.PI * 2) / loopDur) * dt) %
          (Math.PI * 2);
      }
      glowPhase += (3 * dt) / loopDur;
      // every frame, also outside the door scene: an open door swings shut at its own pace
      animateDoors(dt, isDoor);
    }

    // Smoothly return turntable Y to 0 when leaving spinning modes (no cut/pop between deuren -> gordels/shutdown)
    if (!isDoor && activeMode !== 'pdc' && activeMode !== 'signaal') {
      const curY = station.turntable.rotation.y;
      const diffY = Math.atan2(Math.sin(-curY), Math.cos(-curY));
      station.turntable.rotation.y = curY + diffY * (1 - Math.exp(-5.5 * dt));
    }

    // 4. Seatbelts & smooth cabin X-ray reveal
    let targetCabinReveal = 0;
    if (activeMode === 'belt' || activeMode === 'gordels') {
      seatPhase += dt * 0.9;
      let hasAlert = false;
      for (let i = 0; i < SEAT_ORDER.length; i++) {
        if (state.seats[SEAT_ORDER[i]]) {
          hasAlert = true;
          break;
        }
      }
      targetCabinReveal = hasAlert ? 1 : 0;
      for (let i = 0; i < SEAT_ORDER.length; i++) {
        const id = SEAT_ORDER[i];
        const item = station.seatbelts.seats[id];
        const goal = state.seats[id] ? 1 : 0;
        item.currentAlert = THREE.MathUtils.damp(item.currentAlert, goal, 5.5, dt);
        station.seatbelts.updateSeat(
          id,
          item.currentAlert,
          seatPhase,
          hasAlert ? 1 : 0
        );
      }
    } else {
      // out of the belt scene: the seat alerts fade out instead of vanishing
      for (let i = 0; i < SEAT_ORDER.length; i++) {
        const id = SEAT_ORDER[i];
        const item = station.seatbelts.seats[id];
        if (item.currentAlert <= 0.001) continue;
        item.currentAlert = THREE.MathUtils.damp(item.currentAlert, 0, 5.5, dt);
        station.seatbelts.updateSeat(id, item.currentAlert < 0.002 ? 0 : item.currentAlert, seatPhase, 0);
      }
      if (activeMode === 'interieur') targetCabinReveal = 0.85;
    }
    cabinRevealAlpha = THREE.MathUtils.damp(cabinRevealAlpha, targetCabinReveal, 6.0, dt);
    station.setCabinReveal(cabinRevealAlpha);

    // 5. PDC & RearCam Guider
    if (
      activeMode === 'pdc' ||
      activeMode === 'signaal' ||
      activeMode === 'rearcam'
    ) {
      frontEndVis = THREE.MathUtils.damp(frontEndVis, state.pdc.frontFitted ? 1 : 0, 4, dt);
      rearEndVis = THREE.MathUtils.damp(rearEndVis, state.pdc.rearFitted ? 1 : 0, 4, dt);
      if (activeMode === 'pdc' || activeMode === 'signaal') {
        // the car keeps still (the view shows the sensors' end), only a breath of a sway: the
        // distance is what the driver reads, nothing turning to follow
        const tt = station.turntable;
        const goal = 0.025 * Math.sin(pdcPhase * 0.3);
        const cur = tt.rotation.y;
        const diff = Math.atan2(Math.sin(goal - cur), Math.cos(goal - cur));
        tt.rotation.y = cur + diff * (1 - Math.exp(-2.0 * dt));
      }
      pdcPhase += 1.2 * dt;
      dampEndChannels(frontChannels, state.pdc.front, 9.5, dt);
      dampEndChannels(rearChannels, state.pdc.rear, 9.5, dt);
      sidesChannel = THREE.MathUtils.damp(
        sidesChannel,
        state.pdc.sidesActive ? 1 : 0,
        9.0,
        dt
      );
      station.signals.update(frontChannels, rearChannels, sidesChannel, pdcPhase, frontEndVis, rearEndVis);

      if (activeMode === 'rearcam') {
        rearCam.update({
          steeringDeg: THREE.MathUtils.radToDeg(guideSteerRad),
          mirrorHorizontal: state.rearCam.viewIdx === 0,
          showStaticGuides: state.rearCam.showStaticGuides,
          showBootLine: state.rearCam.showBootLine,
          style: state.rearCam.style,
          phase: pdcPhase,
        });
      }
    }

    // 6. Headunit Ground Stage (for studio nav modes)
    if (headunitStage.group.visible) {
      if (isEmergency) emergencyPhase += dt;
      headunitStage.update({
        arrowVisibility: isShutdown ? 0.25 : 1.0,
        arrowEnergy: isShutdown ? 0.1 : 1.0,
        pulseRingProgress: 0,
        roadVisibility:
          activeMode === 'nav_drive' || isStoplight || isEmergency ? 1.0 : 0.0,
        scrollMeters,
        stoplightVisibility: isStoplight ? 1.0 : 0.0,
        stoplightIsGreen: state.stoplightGreen ? 1.0 : 0.0,
        emergencyIntensity: isEmergency ? 1.0 : 0.0,
        emergencyPhase,
        carLateralX: isEmergency ? -3.05 : 0,
        trajectoryVisibility: 0,
        trajectoryDir: -1,
        steerRad: smoothedSteerRad,
        musicEnergy: state.musicEnergy,
        musicBeat: state.musicBeat,
        musicPhase,
        timeSec: elapsedSec,
      });
    }
  }

  /**
   * A camera move never goes through the car: the straight path from one side to the other is
   * pushed out onto a shell around the body (an ellipsoid a little bigger than the car), so it
   * swings round the car instead. A move that starts or ends closer in (the rear camera, the
   * cabin) may come that close, no closer.
   */
  function carShellNorm(v: THREE.Vector3): number {
    const x = v.x / 1.95, y = (v.y - 0.7) / 1.7, z = v.z / 3.35;
    return Math.sqrt(x * x + y * y + z * z);
  }
  function keepOutsideCar(p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3) {
    const need = Math.min(1, carShellNorm(a), carShellNorm(b));
    const n = carShellNorm(p);
    if (n >= need || n < 1e-4) return;
    const k = need / n;
    p.set(p.x * k, 0.7 + (p.y - 0.7) * k, p.z * k);
    if (p.y < 0.25) p.y = 0.25;
  }

  function updateStudioCamera(dt: number) {
    if (cameraHandedOver) return;
    if (splineActive) {
      splineElapsedSec += dt;
      const dur = Math.max(0.05, splineDurationSec);
      const u = THREE.MathUtils.clamp(splineElapsedSec / dur, 0, 1);
      const u2 = u * u;
      const u3 = u2 * u;

      // Cubic Hermite basis (end tangent = 0 for smooth arrival)
      const h00 = 2 * u3 - 3 * u2 + 1;
      const h10 = u3 - 2 * u2 + u;
      const h01 = -2 * u3 + 3 * u2;

      // Derivatives w.r.t. u (for C1-continuous interruption)
      const dh00 = 6 * u2 - 6 * u;
      const dh10 = 3 * u2 - 4 * u + 1;
      const dh01 = -6 * u2 + 6 * u;
      const invDur = 1 / dur;

      camPos.set(
        h00 * splineStartPos.x + h10 * splineStartPosVel.x + h01 * splineEndPos.x,
        h00 * splineStartPos.y + h10 * splineStartPosVel.y + h01 * splineEndPos.y,
        h00 * splineStartPos.z + h10 * splineStartPosVel.z + h01 * splineEndPos.z
      );
      camPosVel.set(
        (dh00 * splineStartPos.x + dh10 * splineStartPosVel.x + dh01 * splineEndPos.x) * invDur,
        (dh00 * splineStartPos.y + dh10 * splineStartPosVel.y + dh01 * splineEndPos.y) * invDur,
        (dh00 * splineStartPos.z + dh10 * splineStartPosVel.z + dh01 * splineEndPos.z) * invDur
      );

      keepOutsideCar(camPos, splineStartPos, splineEndPos);

      camTarget.set(
        h00 * splineStartTarget.x + h10 * splineStartTargetVel.x + h01 * splineEndTarget.x,
        h00 * splineStartTarget.y + h10 * splineStartTargetVel.y + h01 * splineEndTarget.y,
        h00 * splineStartTarget.z + h10 * splineStartTargetVel.z + h01 * splineEndTarget.z
      );
      camTargetVel.set(
        (dh00 * splineStartTarget.x + dh10 * splineStartTargetVel.x + dh01 * splineEndTarget.x) * invDur,
        (dh00 * splineStartTarget.y + dh10 * splineStartTargetVel.y + dh01 * splineEndTarget.y) * invDur,
        (dh00 * splineStartTarget.z + dh10 * splineStartTargetVel.z + dh01 * splineEndTarget.z) * invDur
      );

      camFov = h00 * splineStartFov + h10 * splineStartFovVel + h01 * splineEndFov;
      camFovVel = (dh00 * splineStartFov + dh10 * splineStartFovVel + dh01 * splineEndFov) * invDur;

      if (u >= 1) {
        splineActive = false;
        camPosVel.set(0, 0, 0);
        camTargetVel.set(0, 0, 0);
        camFovVel = 0;
        if (handoverOnArrival) {
          handoverOnArrival = false;
          cameraHandedOver = true;
          station.root.position.set(0, 0, 0);
          station.root.rotation.set(0, 0, 0);
          station.turntable.position.set(0, 0, 0);
          station.turntable.rotation.set(0, 0, 0);
          headunitStage.group.visible = false;
          resolvePendingHandover();
          return;
        }
      }
    } else if (activeMode === 'belt' || activeMode === 'gordels') {
      desiredFov = resolveModePose(activeMode, desiredPos, desiredTarget);
      let hasAlert = false;
      for (let i = 0; i < SEAT_ORDER.length; i++) {
        if (state.seats[SEAT_ORDER[i]]) {
          hasAlert = true;
          break;
        }
      }
      const drift = hasAlert ? Math.sin(seatPhase * 0.7) * 0.08 : 0;
      camPos.x = THREE.MathUtils.damp(camPos.x, desiredPos.x + drift, 6.2, dt);
      camPos.y = THREE.MathUtils.damp(camPos.y, desiredPos.y, 6.2, dt);
      camPos.z = THREE.MathUtils.damp(camPos.z, desiredPos.z, 6.2, dt);
      camTarget.x = THREE.MathUtils.damp(camTarget.x, desiredTarget.x, 6.5, dt);
      camTarget.y = THREE.MathUtils.damp(camTarget.y, desiredTarget.y, 6.5, dt);
      camTarget.z = THREE.MathUtils.damp(camTarget.z, desiredTarget.z, 6.5, dt);
    }
    applyCameraToThree();
  }

  function ensureBlurTargets(w: number, h: number) {
    const rw = Math.max(2, Math.floor(w * quality.dpr));
    const rh = Math.max(2, Math.floor(h * quality.dpr));
    if (rtCurrent && rtCurrent.width === rw && rtCurrent.height === rh) return;
    rtCurrent?.dispose();
    rtPrev?.dispose();
    rtCurrent = new THREE.WebGLRenderTarget(rw, rh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    rtPrev = new THREE.WebGLRenderTarget(rw, rh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    hasPrevFrame = false;

    if (!blurScene) {
      blurScene = new THREE.Scene();
      blurCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      blurMat = new THREE.ShaderMaterial({
        uniforms: {
          uCurrentTex: { value: null },
          uPrevTex: { value: null },
          uBlend: { value: 0 },
        },
        vertexShader: MOTION_BLUR_VERTEX,
        fragmentShader: MOTION_BLUR_FRAGMENT,
        depthTest: false,
        depthWrite: false,
      });
      blurQuadGeo = new THREE.PlaneGeometry(2, 2);
      const quad = new THREE.Mesh(blurQuadGeo, blurMat);
      blurScene.add(quad);
    }
  }

  /** The doors towards open or shut (their glow with them), from wherever they are. */
  function animateDoors(dt: number, isDoor: boolean) {
    for (let i = 0; i < _doorKeys.length; i++) {
      const id = _doorKeys[i];
      const part = station.parts[id];
      const goal = (isDoor || mapDoorsOpen) && state.doors[id] ? 1 : 0;
      if (goal === 0 && part.currentProgress < 0.0005) {
        if (part.currentProgress !== 0) {
          part.currentProgress = 0;
          if (part.axis === 'x') part.pivot.rotation.x = part.closedAngle;
          else part.pivot.rotation.y = part.closedAngle;
          part.glow.setIntensity(0);
        }
        continue;
      }
      part.currentProgress = THREE.MathUtils.damp(
        part.currentProgress,
        goal,
        5.4,
        dt
      );
      const angle = THREE.MathUtils.lerp(
        part.closedAngle,
        part.openAngle,
        part.currentProgress
      );
      if (part.axis === 'x') part.pivot.rotation.x = angle;
      else part.pivot.rotation.y = angle;
      const glowStr = THREE.MathUtils.smoothstep(
        part.currentProgress,
        0.04,
        0.55
      );
      part.glow.setIntensity(glowStr);
      part.glow.setPhase(glowPhase);
      const showGlow = activeLod !== 'map' && glowStr > 0.01;
      part.glow.coreMaterial.visible = showGlow;
      part.glow.haloMaterial.visible = showGlow;
      part.glow.panelAuraMaterial.visible = showGlow;
    }
  }

  /**
   * Doors on the map while driving (no scene): [doors] opens those (6 flags as setDoorsArray),
   * null lets them swing shut. Call every frame while any is open or closing.
   */
  function stepDoors(dtMs: number, doors: unknown[] | null) {
    const dt = Math.min(0.05, Math.max(0.0005, dtMs / 1000));
    mapDoorsOpen = !!doors;
    if (doors) setDoorsArray(doors);
    glowPhase += dt * 0.25;
    animateDoors(dt, false);
  }

  function stepScene(dtMs: number) {
    update(dtMs);
    updateStudioCamera(Math.min(0.05, Math.max(0.0005, dtMs / 1000)));
  }

  function renderStudio(
    renderer: THREE.WebGLRenderer,
    dtMs: number,
    width?: number,
    height?: number
  ) {
    ensureStudioEnv(renderer);
    const dt = Math.min(0.05, Math.max(0.0005, dtMs / 1000));
    update(dtMs);
    updateStudioCamera(dt);
    applyClearState(renderer);

    const blurStr = THREE.MathUtils.clamp(quality.motionBlurStrength, 0, 1);
    const speedFactor = THREE.MathUtils.clamp(Math.abs(smoothedSpeedMs) / 18, 0.2, 1);
    const effectiveBlend = blurStr * speedFactor * 0.72;

    if (effectiveBlend <= 0.01 || (activeMode === 'rearcam' && state.rearCam.transparent)) {
      hasPrevFrame = false;
      renderer.render(studioScene, studioCamera);
      return;
    }

    renderer.getSize(_tmpSize);
    const w = width || _tmpSize.x || 430;
    const h = height || _tmpSize.y || 470;
    ensureBlurTargets(w, h);

    if (!rtCurrent || !rtPrev || !blurScene || !blurCam || !blurMat) {
      renderer.render(studioScene, studioCamera);
      return;
    }

    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(rtCurrent);
    renderer.render(studioScene, studioCamera);

    blurMat.uniforms.uCurrentTex.value = rtCurrent.texture;
    blurMat.uniforms.uPrevTex.value = hasPrevFrame ? rtPrev.texture : rtCurrent.texture;
    blurMat.uniforms.uBlend.value = hasPrevFrame ? effectiveBlend : 0;

    renderer.setRenderTarget(prevTarget);
    renderer.render(blurScene, blurCam);

    // Swap ping-pong buffers so current becomes previous next frame
    const tmp = rtPrev;
    rtPrev = rtCurrent;
    rtCurrent = tmp;
    hasPrevFrame = true;
  }

  function setDoorsArray(arr: unknown[]) {
    state.doors.linksvoor = Boolean(Number(arr[0]));
    state.doors.rechtsvoor = Boolean(Number(arr[1]));
    state.doors.linksachter = Boolean(Number(arr[2]));
    state.doors.rechtsachter = Boolean(Number(arr[3]));
    state.doors.motorkap = Boolean(Number(arr[4]));
    state.doors.achterbak = Boolean(Number(arr[5]));
  }

  function setSeatsArray(arr: unknown[]) {
    state.seats.bestuurder = Boolean(Number(arr[0]));
    state.seats.bijrijder = Boolean(Number(arr[1]));
    state.seats.linksachter = Boolean(Number(arr[2]));
    state.seats.middenachter = Boolean(Number(arr[3]));
    state.seats.rechtsachter = Boolean(Number(arr[4]));
  }

  function setPdcArray(arr: unknown[]) {
    state.pdc.front = {
      left: toPdcLevel(arr[0]),
      center: toPdcLevel(arr[1]),
      right: toPdcLevel(arr[2]),
    };
    state.pdc.rear = {
      left: toPdcLevel(arr[3]),
      center: toPdcLevel(arr[4]),
      right: toPdcLevel(arr[5]),
    };
    state.pdc.sidesActive = Boolean(Number(arr[6]));
    const wasF = state.pdc.frontFitted, wasR = state.pdc.rearFitted;
    if (arr[7] !== undefined && arr[7] !== null) state.pdc.frontFitted = Boolean(Number(arr[7]));
    if (arr[8] !== undefined && arr[8] !== null) state.pdc.rearFitted = Boolean(Number(arr[8]));
    // other hardware while the sensors show: the camera moves to the new view (smoothly)
    if ((wasF !== state.pdc.frontFitted || wasR !== state.pdc.rearFitted) && (activeMode === 'pdc' || activeMode === 'signaal')) {
      startCameraTransition(1100, false);
    }
  }

  function setRearCamArray(arr: unknown[], snapSteer = false) {
    const steerTenths = Number(arr[0] ?? 0);
    state.steerDeg = THREE.MathUtils.clamp(steerTenths / 10, -34, 34);
    if (snapSteer) {
      smoothedSteerRad = THREE.MathUtils.degToRad(state.steerDeg);
      guideSteerRad = smoothedSteerRad;
    }
    setPdcArray([
      arr[1] ?? 0,
      arr[2] ?? 0,
      arr[3] ?? 0,
      arr[4] ?? 0,
      arr[5] ?? 0,
      arr[6] ?? 0,
      arr[7] ?? 0,
      arr[13],
      arr[14],
    ]);
    state.rearCam.viewIdx = Number(arr[8] ?? 1);
    state.rearCam.showStaticGuides =
      arr[9] === undefined ? true : Boolean(Number(arr[9]));
    state.rearCam.showBootLine =
      arr[10] === undefined ? true : Boolean(Number(arr[10]));
    state.rearCam.transparent = Boolean(Number(arr[11] ?? 0));
    state.rearCam.style = arr[12] === 0 ? 'oem' : 'studio-glow';
  }

  function setState(patch: Partial<StageBridgeState>) {
    if (patch.speedKmh !== undefined) state.speedKmh = patch.speedKmh;
    if (patch.steerDeg !== undefined) state.steerDeg = patch.steerDeg;
    if (patch.gear !== undefined) state.gear = patch.gear;
    if (patch.ignition !== undefined) state.ignition = patch.ignition;
    if (patch.doors) Object.assign(state.doors, patch.doors);
    if (patch.seats) Object.assign(state.seats, patch.seats);
    if (patch.pdc) {
      if (patch.pdc.front) Object.assign(state.pdc.front, patch.pdc.front);
      if (patch.pdc.rear) Object.assign(state.pdc.rear, patch.pdc.rear);
      if (patch.pdc.sidesActive !== undefined) {
        state.pdc.sidesActive = patch.pdc.sidesActive;
      }
    }
    if (patch.headlightMode !== undefined) state.headlightMode = patch.headlightMode;
    if (patch.brake !== undefined) state.brake = patch.brake;
    if (patch.turn !== undefined) state.turn = patch.turn;
    if (patch.interiorLeds !== undefined) state.interiorLeds = patch.interiorLeds;
    if (patch.musicBeat !== undefined) state.musicBeat = patch.musicBeat;
    if (patch.musicEnergy !== undefined) state.musicEnergy = patch.musicEnergy;
    if (patch.stoplightGreen !== undefined) state.stoplightGreen = patch.stoplightGreen;
    if (patch.ambientMode !== undefined && patch.ambientMode !== state.ambientMode) {
      state.ambientMode = patch.ambientMode;
      studioLights.setAmbient(state.ambientMode);
    }
    if (patch.rearCam) Object.assign(state.rearCam, patch.rearCam);
  }

  function mode(
    name: AllStageMode,
    args?: StageModeArgs,
    opts?: StageModeOptions
  ) {
    resolvePendingHandover();
    const prevMode = activeMode;
    activeMode = name;
    if (args) {
      if (args.state) setState(args.state);
      if (Array.isArray(args.doors)) setDoorsArray(args.doors);
      if (Array.isArray(args.seats)) setSeatsArray(args.seats);
      if (Array.isArray(args.pdc)) setPdcArray(args.pdc);
      if (Array.isArray(args.rearcam)) setRearCamArray(args.rearcam, true);
    }
    applyVisibilityForMode();
    if (
      activeMode === 'pdc' ||
      activeMode === 'signaal' ||
      activeMode === 'rearcam'
    ) {
      syncChannelsToTarget();
      // a missing end is not drawn at all on the way in (no grey fan fading out)
      if (prevMode !== 'pdc' && prevMode !== 'signaal' && prevMode !== 'rearcam') {
        frontEndVis = state.pdc.frontFitted ? 1 : 0;
        rearEndVis = state.pdc.rearFitted ? 1 : 0;
      }
    }
    const snap = opts?.snapCamera ?? false;
    const durationMs = opts?.durationMs ?? (snap ? 0 : 1600);
    startCameraTransition(durationMs, Boolean(snap));
  }

  function setStyle(opts: Partial<StagePrefs>) {
    Object.assign(prefs, opts);
    station.updateCarColor(prefs.carColor);
    station.updateGlowColors(prefs.glowPrimary, prefs.glowSecondary);
    station.updatePlateText(prefs.plate);
    headunitStage.setAccentColor(prefs.glowPrimary);
    desiredFov = resolveModePose(activeMode, desiredPos, desiredTarget);
    if (!splineActive) {
      camPos.copy(desiredPos);
      camTarget.copy(desiredTarget);
      camFov = desiredFov;
      applyCameraToThree();
    }
  }

  function setQuality(opts: StageQualityOptions) {
    if (opts.dpr !== undefined) quality.dpr = THREE.MathUtils.clamp(opts.dpr, 0.5, 2.0);
    if (opts.msaa !== undefined) quality.msaa = opts.msaa;
    if (opts.toneMappingExposure !== undefined) {
      quality.toneMappingExposure = THREE.MathUtils.clamp(opts.toneMappingExposure, 0.6, 2.0);
    }
    if (opts.motionBlurStrength !== undefined) {
      quality.motionBlurStrength = THREE.MathUtils.clamp(opts.motionBlurStrength, 0, 1);
      if (quality.motionBlurStrength <= 0.01) hasPrevFrame = false;
    }
    if (opts.qualityTier !== undefined && opts.qualityTier !== quality.qualityTier) {
      quality.qualityTier = opts.qualityTier;
      applyQualityTier(quality.qualityTier);
    }
  }

  function poseToPositionAndTarget(
    pose: CameraPose,
    outPos: THREE.Vector3,
    outTarget: THREE.Vector3
  ) {
    if (Array.isArray(pose.position)) {
      outPos.set(pose.position[0], pose.position[1], pose.position[2]);
    } else {
      outPos.copy(pose.position);
    }
    if (pose.target) {
      if (Array.isArray(pose.target)) {
        outTarget.set(pose.target[0], pose.target[1], pose.target[2]);
      } else {
        outTarget.copy(pose.target);
      }
      return;
    }
    if (Array.isArray(pose.quaternion)) {
      _tmpQuat.set(
        pose.quaternion[0],
        pose.quaternion[1],
        pose.quaternion[2],
        pose.quaternion[3]
      );
    } else {
      _tmpQuat.copy(pose.quaternion);
    }
    _tmpVecA.set(0, 0, -4.5).applyQuaternion(_tmpQuat);
    outTarget.copy(outPos).add(_tmpVecA);
  }

  function warm(renderer: THREE.WebGLRenderer) {
    ensureStudioEnv(renderer);
    const prevRear = rearCam.group.visible;
    const prevSig = station.signals.group.visible;
    const prevBelts = station.seatbelts.group.visible;
    const prevStage = headunitStage.group.visible;

    rearCam.setVisible(true);
    station.signals.setVisible(true);
    station.seatbelts.group.visible = true;
    headunitStage.group.visible = true;

    renderer.compile(studioScene, studioCamera);

    rearCam.setVisible(prevRear);
    station.signals.setVisible(prevSig);
    station.seatbelts.group.visible = prevBelts;
    headunitStage.group.visible = prevStage;
  }

  return {
    rig: rigWithMaterials,
    station,
    rearCam,
    headunitStage,
    mapMarker,
    studioScene,
    studioCamera,
    state,
    prefs,
    quality,
    update,
    stepScene,
    stepDoors,
    getCameraTarget: () => camTarget,
    renderStudio,
    mode,
    getActiveMode: () => activeMode,
    setState,
    setStyle,
    setQuality,
    setLod: applyLod,
    setAmbientMode: (m: StageAmbientMode) => {
      state.ambientMode = m;
      studioLights.setAmbient(m);
      studioScene.environmentIntensity = AMBIENT_LOOK[m].env;
    },
    setMapMarkerVisible: (visible: boolean) => {
      mapMarkerEnabled = visible;
      mapMarker.visible = visible && activeLod === 'map';
    },
    setAspect: (a: number) => {
      if (a > 0.1) {
        aspect = a;
        desiredFov = resolveModePose(activeMode, desiredPos, desiredTarget);
        if (!splineActive) {
          camPos.copy(desiredPos);
          camTarget.copy(desiredTarget);
          camFov = desiredFov;
        }
        applyCameraToThree();
      }
    },
    setDoorsArray,
    setSeatsArray,
    setPdcArray,
    setRearCamArray,
    handoverCamera: (durationMs?: number, toPose?: CameraPose) => {
      resolvePendingHandover();
      if (!toPose || (durationMs ?? 0) <= 0) {
        cameraHandedOver = true;
        splineActive = false;
        handoverOnArrival = false;
        station.root.position.set(0, 0, 0);
        station.root.rotation.set(0, 0, 0);
        station.turntable.position.set(0, 0, 0);
        station.turntable.rotation.set(0, 0, 0);
        headunitStage.group.visible = false;
        applyLod(handbackLod);
        return Promise.resolve();
      }
      cameraHandedOver = false;
      poseToPositionAndTarget(toPose, _tmpVecA, _tmpVecB);
      return new Promise<void>((resolve) => {
        pendingHandoverResolve = () => {
          applyLod(handbackLod);
          resolve();
        };
        startHermiteTransition(
          _tmpVecA,
          _tmpVecB,
          toPose.fov || camFov,
          durationMs ?? 1600,
          false,
          true
        );
      });
    },
    takeBackCamera: (durationMs = 1600, fromPose?: CameraPose) => {
      resolvePendingHandover();
      cameraHandedOver = false;
      applyLod('studio');
      if (fromPose) {
        poseToPositionAndTarget(fromPose, camPos, camTarget);
        camFov = fromPose.fov || camFov;
        camPosVel.set(0, 0, 0);
        camTargetVel.set(0, 0, 0);
        camFovVel = 0;
        applyCameraToThree();
      }
      startCameraTransition(durationMs, durationMs <= 0);
    },
    applyClearState,
    warm,
    compileStudio: warm,
    dispose: () => {
      resolvePendingHandover();
      standardCache.forEach((m) => m.dispose());
      mapMarkerGeo.dispose();
      mapMarkerMat.dispose();
      rtCurrent?.dispose();
      rtPrev?.dispose();
      blurMat?.dispose();
      blurQuadGeo?.dispose();
      ownEnvTex?.dispose();
      rearCam.dispose();
      headunitStage.dispose();
      station.dispose();
    },
  };
}
