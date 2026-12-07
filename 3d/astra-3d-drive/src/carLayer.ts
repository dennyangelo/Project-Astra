// The Astra J itself on the map: the same rig as every other Astra scene (Antigravity's stageCore),
// drawn by a MapLibre custom layer in the map's own WebGL context, so it shares the depth buffer
// with the 3D buildings and nothing is uploaded twice. Everything that moves (position, heading,
// steering, wheels, lights) is smoothed per frame from 1 Hz GPS fixes: the car never jumps.
import * as THREE from 'three';
import maplibregl, { CustomLayerInterface, CustomRenderMethodInput, Map as MlMap, MercatorCoordinate } from 'maplibre-gl';
import type { AstraStationRig } from '../../astra-3d-stage/src/three/buildAstraStation';
import { createAstraStageEngine, addStudioLights, buildAstraEnvironment, AMBIENT_LOOK, AstraStageEngine, CameraPose } from '../../astra-3d-stage/src/stageCore';
import { LngLat, RouteLine, angleDiff, bearingDeg, distanceM, offset } from './geo';
import { ARROW_VERTEX_SHADER, ARROW_FRAGMENT_SHADER } from '../../astra-3d-stage/src/three/headunitStage';
import { RouteArrows } from './routeArrows';

/** Astra J Sports Tourer: wheelbase and tyre radius, metres. */
const WHEELBASE = 2.685;
const WHEEL_R = 0.33;

export interface CarPrefs {
  plate: string;
  paint: string;
  /** 1 = the model as built; >1 draws it larger than life so it reads at nav zoom. */
  scale: number;
  /** 0..1 how strongly the tail lights follow the music's bass. */
  musicLights: number;
}

export interface CarInputs {
  /** Head- and tail lights: 0 off, 0.38 DRL, 0.88 dipped, 1.45 main beam. */
  headlights: number;
  brake: number;
  turnLeft: boolean;
  turnRight: boolean;
  hazard: boolean;
  /** Ignition state (false = parked dark). */
  ignition?: boolean;
  /** Steering from the CAN bus when the car tells it, degrees (+ = left); null = derived from the path. */
  steerDeg: number | null;
  reverse: boolean;
  /** 0..1 bass kick from the media visualizer. */
  musicBeat: number;
  /** Fog lights from the bus: the front ones light the headlamps, the rear one the tail lights bright. */
  fogFront?: boolean;
  fogRear?: boolean;
}

/** Local metres (y up, +z north, +x east) to mercator's axes (x east, y south, z up). */
const LOCAL_TO_MERCATOR = new THREE.Matrix4().makeRotationX(Math.PI / 2);
/**
 * Mercator's y points south, so the local frame is a mirror image of the world. That mirror is
 * carried by the camera (and undone by a mirrored parent group in each scene), never by the
 * objects as Three.js sees them: Three.js turns the face winding round for a mirrored object but
 * not for a mirrored camera, which culled the outer faces (the tail light lenses, the body seen
 * through) and turned the lighting of two-sided parts inside out.
 */
const MIRROR_X = new THREE.Matrix4().makeScale(-1, 1, 1);

interface Fix { p: LngLat; heading: number; speed: number; t: number }

/**
 * The lead arrow: a crisp chevron on the road just past the car's nose. Under the car it is
 * hidden by the car itself at a low camera; this one moves out ahead as the camera tilts.
 */
const LEAD_FRAGMENT_SHADER = `
  uniform float uEnergy;
  uniform float uBeat;
  uniform float uTime;
  uniform vec3 uAccent;
  varying vec2 vUv;
  float sdChevron(vec2 p, float tipY, float halfW, float back, float thick) {
    vec2 q = vec2(abs(p.x), p.y);
    vec2 a = vec2(0.0, tipY);
    vec2 b = vec2(halfW, tipY - back);
    vec2 pa = q - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - thick;
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, (1.0 - vUv.y) * 2.0 - 1.0);
    float d1 = sdChevron(p, 0.70, 0.80, 0.62, 0.085);
    float d2 = sdChevron(p + vec2(0.0, 0.62), 0.70, 0.80, 0.62, 0.06);
    float aa1 = max(0.008, fwidth(d1) * 1.3);
    float aa2 = max(0.008, fwidth(d2) * 1.3);
    float c1 = 1.0 - smoothstep(-aa1 * 0.3, aa1, d1);
    float c2 = (1.0 - smoothstep(-aa2 * 0.3, aa2, d2)) * 0.5;
    float g = exp(-max(0.0, d1) * 7.0) * 0.5 + exp(-max(0.0, d2) * 8.0) * 0.25;
    // a light running from the rear chevron to the front one, and the bass on top
    float run = 0.8 + 0.2 * sin(uTime * 3.2 - p.y * 2.4);
    float k = (c1 * 1.15 + c2 + g) * run * (1.0 + uBeat * 0.45) * uEnergy;
    vec3 col = mix(uAccent, vec3(1.0, 0.95, 0.93), clamp(c1 * 0.9 + c2 * 0.6, 0.0, 0.9));
    gl_FragColor = vec4(col, clamp(k, 0.0, 1.0));
  }
`;

export class AstraCarLayer implements CustomLayerInterface {
  readonly id = 'astra-car';
  readonly type = 'custom' as const;
  readonly renderingMode = '3d' as const;

  private map!: MlMap;
  private renderer!: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private worldScene = new THREE.Scene();
  private camera = new THREE.Camera();
  private rig!: AstraStationRig;
  private extras = new THREE.Group(); // things placed in metres around the car (glow, arrows)
  private world = new THREE.Group(); // things placed at map coordinates (house number, markers)
  private worldItems: { obj: THREE.Object3D; at: LngLat; alt: number; far: boolean }[] = [];

  // the displayed pose, which chases the GPS fixes
  pos: LngLat | null = null;
  heading = 0;
  speed = 0;
  private fix: Fix | null = null;
  private yawRate = 0;
  private steer = 0;
  private spin = 0;
  private lastFrame = 0;
  private decel = 0;
  private prevSpeed = 0;
  /** Forward acceleration, m/s² (smoothed): the camera leans with it, the body pitches with it. */
  accel = 0;
  /** The yaw rate the car steers at (rad/s, + = clockwise): the car only ever goes where its nose points. */
  private yawCmd = 0;
  private rollVel = 0;
  private pitchVel = 0;

  prefs: CarPrefs = { plate: 'MAXIMUS', paint: '#0d1016', scale: 1.6, musicLights: 0.7 };
  /** True once the car itself reports its indicators: then the route no longer blinks them. */
  canIndicators = false;
  inputs: CarInputs = { headlights: 0.85, brake: 0, turnLeft: false, turnRight: false, hazard: false, steerDeg: null, reverse: false, musicBeat: 0 };

  /** The shared scene engine (stageCore); its rig lives in this layer's scene while driving. */
  engine: AstraStageEngine | null = null;
  private ember!: THREE.Mesh;
  private lead!: THREE.Mesh;
  /** The route the car drives along (its line, not the GPS fixes, carries the car through a bend); null = free. */
  private track: RouteLine | null = null;
  private trackM = 0;
  private onTrack = false;
  /** How fast the GPS heading turns (degrees/s), from the last two fixes: carried on between fixes. */
  private fixYawRate = 0;
  /** The shown body's yaw rate (rad/s), lightly smoothed: what the steering follows. */
  private yawFast = 0;
  /** The last raw fix's place and time: a speed only counts when the position really moves with it. */
  private rawFix: { p: LngLat; t: number } | null = null;
  /** 0..1: the lead arrow fades in on the map and out for a scene (never pops). */
  private leadFade = 0;
  /** The car's size factor this frame (scale x zoom), for things laid out in metres in its frame. */
  private carScaleNow = 1;
  /** An open door shown on the driving car (no scene): the 6 door flags, or null (they close). */
  glanceDoors: number[] | null = null;
  /** The route's flowing chevrons (routeArrows.ts). */
  readonly arrows = new RouteArrows();
  private pulseAt = -1e9;
  /** The launch pulse under the car: a new route, a recentre. */
  pulse(): void { this.pulseAt = performance.now(); }
  /** The engine's scene being shown full screen instead of the map (deuren, gordels, shutdown, ...), or null. */
  studioMode: string | null = null;
  private glows: { mesh: THREE.Mesh; u: { value: number } }[] = [];
  private readonly carGroup = new THREE.Group();
  /** The scenes' roots, mirrored once (see MIRROR_X); everything below is placed as before. */
  private readonly carMirror = new THREE.Group();
  private readonly worldMirror = new THREE.Group();
  private readonly mCam = new THREE.Matrix4();
  private readonly m3 = new THREE.Matrix3();
  private readonly vEyeCam = new THREE.Vector3();
  private studioLast = 0;
  // reused every frame: no garbage while driving
  private readonly mMain = new THREE.Matrix4();
  private readonly mFrame = new THREE.Matrix4();
  private readonly mTmp = new THREE.Matrix4();

  onAdd(map: MlMap, gl: WebGLRenderingContext | WebGL2RenderingContext): void {
    this.map = map;
    this.renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl as WebGL2RenderingContext, antialias: true });
    this.renderer.autoClear = false;
    this.renderer.info.autoReset = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = AMBIENT_LOOK[this.ambient].exposure; // as the scenes and popups

    // the same studio reflections as every scene and popup (stageCore.buildAstraEnvironment)
    this.scene.environment = buildAstraEnvironment(this.renderer);
    this.scene.environmentIntensity = AMBIENT_LOOK[this.ambient].env;

    // one engine for the whole page: the map draws its rig; the studio modes (doors, belts, park) use it too
    this.engine = createAstraStageEngine({
      maxAnisotropy: this.renderer.capabilities.getMaxAnisotropy(),
      initialPrefs: { plate: this.prefs.plate, carColor: this.prefs.paint, bgColor: '#000000' },
      // 'balanced' on the map (no clearcoat: a second specular lobe per pixel); 'high' in the scenes
      mobileOptimized: true,
      envMap: this.scene.environment, // one PMREM for both
      // the same car as in every scene and on the home tile: the full model and materials, its
      // lights live (no merged copy, which did not follow the lights)
      lod: 'mapScene',
    });
    this.rig = this.engine.station;
    this.rig.contactShadow.visible = true;
    this.rig.setCabinReveal(0);
    // the parking sensor arcs and belt alerts belong to their own scenes, not to driving
    this.rig.signals.setVisible(false);
    this.rig.seatbelts.group.visible = false;
    // under the car: the nav scene's own forward arrow and ember halo (headunitStage), not a ring
    this.engine.setMapMarkerVisible(false);
    const car = this.carGroup;
    car.add(this.rig.root);
    car.updateMatrixWorld(true);
    // the light glows (head, tail, indicators, brake): transparent shader meshes that are drawn
    // even at intensity 0. On the map an unlit one is skipped: up to 18 draw calls less.
    this.rig.root.traverse((o) => {
      const u = ((o as THREE.Mesh).material as THREE.ShaderMaterial | undefined)?.uniforms?.uIntensity;
      if ((o as THREE.Mesh).isMesh && u && typeof u.value === 'number') this.glows.push({ mesh: o as THREE.Mesh, u });
    });
    car.name = 'car';
    // the studio's own light rig (stageCore.addStudioLights), riding with the car so the paint
    // reads the same at every heading and the same as in the scenes. The directional lights aim
    // at their default target, the world origin, which is the car.
    this.mapLights = addStudioLights(car as unknown as THREE.Scene, this.ambient);
    // the plate face sits 1.8 mm proud of its holder: at map scale the depth buffer cannot tell
    // the two apart and the black holder wins. Pull it forward in depth.
    const plate = this.rig.materials.plateFace;
    plate.polygonOffset = true; plate.polygonOffsetFactor = -4; plate.polygonOffsetUnits = -8;
    this.rig.root.traverse((o) => { if ((o as THREE.Mesh).material === plate) o.renderOrder = 2; });
    car.add(this.extras);
    this.carMirror.scale.x = -1;
    this.carMirror.add(car);
    this.scene.add(this.carMirror);
    this.worldScene.environment = this.scene.environment;
    this.worldScene.add(new THREE.HemisphereLight(0xdbe4f0, 0x120808, 1.2));
    this.worldMirror.scale.x = -1;
    this.worldMirror.add(this.world);
    this.worldScene.add(this.worldMirror);

    // the nav scene's marker (astra-3d-nav headunitStage): a warm ember halo under the car and a
    // crisp forward chevron ahead of the bumper, breathing with the music, a pulse when a route starts
    const arrowMat = new THREE.ShaderMaterial({
      uniforms: {
        uVisibility: { value: 1 }, uEnergy: { value: 1 }, uPulseRing: { value: 0 },
        uMusicBeat: { value: 0 }, uMusicEnergy: { value: 1 }, uTime: { value: 0 },
        uAccent: { value: new THREE.Color('#ff2b14') },
        // the halo only: the arrow is the lead chevron (below), which the car never hides
        uArrowMix: { value: 0 },
      },
      vertexShader: ARROW_VERTEX_SHADER,
      fragmentShader: ARROW_FRAGMENT_SHADER,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.ember = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 7.8), arrowMat);
    this.ember.rotation.x = -Math.PI / 2;
    this.ember.position.set(0, 0.012, 0.45);
    this.ember.renderOrder = 2;
    this.extras.add(this.ember);
    const leadMat = new THREE.ShaderMaterial({
      uniforms: { uEnergy: { value: 1 }, uBeat: { value: 0 }, uTime: { value: 0 }, uAccent: { value: new THREE.Color('#ff2b14') } },
      vertexShader: ARROW_VERTEX_SHADER,
      fragmentShader: LEAD_FRAGMENT_SHADER,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.lead = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), leadMat);
    this.lead.rotation.x = -Math.PI / 2;
    this.lead.position.set(0, 0.02, 3.6);
    this.lead.renderOrder = 2;
    this.extras.add(this.lead);
    this.worldMirror.add(this.arrows.mesh);
  }

  /** A new GPS fix (or a simulated one). Heading in degrees clockwise from north, speed m/s. */
  pushFix(p: LngLat, heading: number | null, speed: number): void {
    const t = performance.now();
    if (!this.pos || !this.fix) {
      const h0 = heading ?? 0;
      this.pos = p;
      this.heading = h0;
      this.fix = { p, heading: h0, speed: 0, t };
      this.rawFix = { p, t };
      return;
    }
    // Waze/Maps-style GPS hysteresis: require concrete movement (> 2.2 m or speed >= 1.2 m/s)
    // before rotating the car, so GPS jitter while stopped never swings the orientation.
    const cosLat = Math.cos((p[1] * Math.PI) / 180);
    const dxM = (p[0] - this.fix.p[0]) * 111320 * cosLat;
    const dyM = (p[1] - this.fix.p[1]) * 110540;
    const movedM = Math.hypot(dxM, dyM);
    const hasEvidence = speed >= 1.2 || movedM >= 2.2;
    const h = (heading != null && hasEvidence) ? heading : this.fix.heading;
    const effectiveP: LngLat = hasEvidence ? p : this.fix.p;
    // how fast the heading turns between fixes: the car keeps turning at that rate until the next
    // fix instead of turning in a step once a second
    const fixDt = Math.max(0.3, (t - this.fix.t) / 1000);
    // a speed without movement is not driving (an emulator's stale velocity, a GPS that reports
    // speed while standing): the wheels only turn when the fixes really travel, at least 35 % of
    // the way the speed says over the time since the last fix.
    // Judged over at least 0.9 s, so repeated copies of one fix do not count as standing.
    const raw = this.rawFix;
    const rawDt = raw ? (t - raw.t) / 1000 : 0;
    if (raw && rawDt >= 0.9) {
      if (speed > 0.4 && distanceM(raw.p, p) < 0.35 * speed * Math.min(rawDt, 3)) speed = 0;
      this.rawFix = { p, t };
    } else if (raw && speed > 0.4 && this.fix.speed === 0 && distanceM(raw.p, p) < 0.5) speed = 0;
    const rate = speed > 2 ? angleDiff(this.fix.heading, h) / fixDt : 0;
    this.fixYawRate = Math.max(-40, Math.min(40, rate));
    this.fix = { p: effectiveP, heading: h, speed: hasEvidence ? speed : 0, t };
  }

  /** The route the car is on (null = none): while the fixes lie on it, the car follows its line. */
  setTrack(line: RouteLine | null): void {
    this.track = line;
    this.onTrack = false;
    this.trackM = 0;
  }

  /** Moves something placed with [placeAt] to another map position. */
  moveTo(obj: THREE.Object3D, at: LngLat): void {
    const w = this.worldItems.find((x) => x.obj === obj);
    if (w) w.at = at;
  }

  setPrefs(p: Partial<CarPrefs>): void {
    const before = this.prefs;
    this.prefs = { ...this.prefs, ...p };
    if (!this.rig) return;
    if (p.plate && p.plate !== before.plate) this.rig.updatePlateText(p.plate);
    if (p.paint && p.paint !== before.paint) {
      this.rig.updateCarColor(p.paint);
      // the map LOD's Standard copies take the paint over when the LOD is applied again
      if (!this.studioMode) { this.engine?.setLod('mapScene'); this.rig.contactShadow.visible = true; }
    }
  }

  /** Something riding along with the car, in its frame (metres, +z ahead, +x left). */
  attachToCar(obj: THREE.Object3D): void {
    this.extras.add(obj);
  }

  /** The map's camera bearing, so labels standing in the world can face the driver. */
  faceCamera(obj: THREE.Object3D): void {
    // local frame: +z north, +x east; a plane's front (+z) turned to face back along the view
    obj.rotation.y = Math.PI + (this.map.getBearing() * Math.PI) / 180;
  }

  /** Something standing at a map position (house number, report marker), [alt] metres up. */
  placeAt(obj: THREE.Object3D, at: LngLat, alt = 0, far = false): void {
    obj.scale.x = -Math.abs(obj.scale.x);
    this.world.add(obj);
    this.worldItems.push({ obj, at, alt, far });
  }

  remove(obj: THREE.Object3D): void {
    this.world.remove(obj);
    this.worldItems = this.worldItems.filter((w) => w.obj !== obj);
  }

  /** Called once per animation frame before the map renders: moves the displayed pose on. */
  step(now: number): void {
    const dt = this.lastFrame ? Math.min(0.1, (now - this.lastFrame) / 1000) : 1 / 60;
    this.lastFrame = now;
    const f = this.fix;
    if (!f || !this.pos) return;

    const since = Math.min(2.5, (now - f.t) / 1000);
    const before = this.heading;
    if (!this.followTrack(f, since, dt)) {
      // dead reckoning from the last fix: where the car should be by now
      const predicted = f.speed > 0.4 ? offset(f.p, f.heading, f.speed * since) : f.p;
      const gap = distanceM(this.pos, predicted);
      if (f.speed > 0.4 && gap < 25) {
        // driving: the car steers towards a point a little ahead on the fixes' line and moves
        // along its own nose, never sideways; it speeds up or eases off to close the gap
        const L = Math.max(6, Math.min(25, 4 + f.speed * 0.9));
        const aimH = f.heading + this.fixYawRate * Math.min(1.2, since);
        const look = offset(predicted, aimH, L);
        const cosLat = Math.cos((this.pos[1] * Math.PI) / 180);
        const ex = (predicted[0] - this.pos[0]) * 111320 * cosLat, ny = (predicted[1] - this.pos[1]) * 110540;
        const h = (this.heading * Math.PI) / 180;
        const along = ex * Math.sin(h) + ny * Math.cos(h);
        const v = Math.max(0, Math.min(f.speed * 1.6 + 3, f.speed + along / 0.9));
        this.driveAlong(look, v, dt);
        return this.afterMove(before, f, now, dt);
      }
      // standing, or a jump too far to drive (a new fix far off): glide there
      const k = 1 - Math.exp(-dt / 0.35);
      let mx = (predicted[0] - this.pos[0]) * k, my = (predicted[1] - this.pos[1]) * k;
      if (f.speed > 0.4) {
        // a moving car never rolls back: a fix that lands behind the shown car (GPS lag) only
        // slows it down; the sideways part of the correction stays
        const cosLat = Math.cos((this.pos[1] * Math.PI) / 180);
        const ex = mx * cosLat, h = (this.heading * Math.PI) / 180;
        const along = ex * Math.sin(h) + my * Math.cos(h);
        if (along < 0) { mx -= (along * Math.sin(h)) / cosLat; my -= along * Math.cos(h); }
      }
      this.pos = [this.pos[0] + mx, this.pos[1] + my];
      // the heading the fixes are turning towards, carried on at their rate (a bend is one
      // smooth turn, not a step a second)
      const aim = f.heading + this.fixYawRate * Math.min(1.2, since);
      const dh = angleDiff(this.heading, aim);
      const hk = 1 - Math.exp(-dt / (f.speed > 2 ? 0.3 : 0.6));
      this.heading = (this.heading + dh * hk + 360) % 360;
      this.yawCmd = 0;
    }
    this.afterMove(before, f, now, dt);
  }

  /**
   * One step of a car that drives: it steers towards [look] (pure pursuit: the arc through it from
   * the nose), its yaw rate eased (a steering wheel is turned, not flipped) and no tighter than a
   * real car turns, and moves [v] m/s along its own heading.
   */
  private driveAlong(look: LngLat, v: number, dt: number): void {
    if (!this.pos) return;
    const want = bearingDeg(this.pos, look);
    const alpha = (angleDiff(this.heading, want) * Math.PI) / 180;
    const Ld = Math.max(3, distanceM(this.pos, look));
    const turn = Math.max(0.5, v);
    let yaw = (2 * Math.sin(alpha) * turn) / Ld;
    const maxYaw = turn / 4.5; // a turning circle of 4.5 m at the least
    yaw = Math.max(-maxYaw, Math.min(maxYaw, yaw));
    this.yawCmd += (yaw - this.yawCmd) * (1 - Math.exp(-dt / 0.12));
    this.heading = (this.heading + (this.yawCmd * dt * 180) / Math.PI + 360) % 360;
    this.pos = offset(this.pos, this.heading, v * dt);
  }

  /** Everything that follows the pose: speed, wheels, body, lights, markers. */
  private afterMove(before: number, f: Fix, now: number, dt: number): void {
    if (!this.pos) return;
    const rawRate = (angleDiff(before, this.heading) * Math.PI / 180) / dt;
    // Evidence deadband: ignore tiny sub-noise yaw jitters on straight roads
    const rate = Math.abs(rawRate) < 0.045 ? 0 : rawRate;
    this.yawRate += (rate - this.yawRate) * (1 - Math.exp(-dt / 0.25));
    this.yawFast += (rawRate - this.yawFast) * (1 - Math.exp(-dt / 0.1));
    this.speed += (f.speed - this.speed) * (1 - Math.exp(-dt / 0.4));
    const accel = (this.speed - this.prevSpeed) / dt;
    this.prevSpeed = this.speed;
    this.accel += (accel - this.accel) * (1 - Math.exp(-dt / 0.35));
    this.decel += (Math.max(0, -accel) - this.decel) * (1 - Math.exp(-dt / 0.3));

    // front wheels: the car's own angle when the CAN bus gives one, else the GPS bicycle model (2.2x visual gain)
    // the rig's + steer is left, like the CAN angle; a clockwise heading change is a right turn
    let steerTarget: number;
    if (this.inputs.steerDeg != null) steerTarget = (this.inputs.steerDeg * Math.PI) / 180;
    else if (this.speed > 0.6) {
      // the wheels turned as far as the body is turning right now (a car's own geometry: the
      // yaw rate times the wheelbase over the speed), so they are in while it goes round and
      // straight again as it comes out; a little more than real, to be seen from the camera
      steerTarget = -Math.atan((WHEELBASE * 1.35 * this.yawFast) / Math.max(1.5, this.speed));
    }
    else steerTarget = this.steer; // standing still: the wheels stay where they were
    steerTarget = Math.max(-0.58, Math.min(0.58, steerTarget));
    this.steer += (steerTarget - this.steer) * (1 - Math.exp(-dt / 0.12));
    this.spin += ((this.inputs.reverse ? -1 : 1) * this.speed * dt) / WHEEL_R;
    this.rig.setWheelMotion(this.spin, this.steer);
    // the body on its springs: it leans out of a bend with the sideways pull (speed x yaw rate),
    // dips its nose braking and squats pulling away, overshooting a little and settling, as a
    // car does; never stiff
    const tt = this.rig.turntable;
    const lateral = this.speed > 1 ? this.speed * this.yawRate : 0;
    const targetRoll = Math.max(-0.05, Math.min(0.05, lateral * 0.0095));
    const targetPitch = Math.max(-0.03, Math.min(0.035, -this.accel * 0.007));
    const K = 80, C = 8; // about 1.4 Hz, a soft damper
    this.rollVel += (K * (targetRoll - tt.rotation.z) - C * this.rollVel) * dt;
    this.pitchVel += (K * (targetPitch - tt.rotation.x) - C * this.pitchVel) * dt;
    tt.rotation.z += this.rollVel * dt;
    tt.rotation.x += this.pitchVel * dt;

    // lights: brakes when slowing hard or standing, blinkers at 1.4 Hz, music on the tail lights
    // a bulb's blink: quick rise, soft fall, 1.4 Hz
    const ph = ((now / 1000) * 1.4) % 1;
    const blink = ph < 0.5 ? Math.min(1, ph / 0.06) : Math.max(0, 1 - (ph - 0.5) / 0.12);
    const braking = Math.max(this.inputs.brake, this.decel > 1.2 ? 1 : 0, this.speed < 0.5 && f.speed < 0.5 ? 0.8 : 0);
    const beat = this.inputs.musicBeat * this.prefs.musicLights;
    if (this.studioMode && this.engine) {
      // the engine animates its own scene: hand it the car's state
      const i = this.inputs;
      this.engine.setState({
        speedKmh: this.speed * 3.6,
        steerDeg: (this.steer * 180) / Math.PI,
        gear: i.reverse ? 'R' : this.speed > 0.5 ? 'D' : 'P',
        brake: braking > 0.5,
        turn: i.hazard ? 'hazard' : i.turnLeft ? 'left' : i.turnRight ? 'right' : 'auto',
        headlightMode: i.headlights >= 1.2 ? 'high' : i.headlights >= 0.6 ? 'low' : i.headlights > 0.1 ? 'drl' : 'off',
        musicBeat: beat,
      });
      // the lead arrow fades away under the scene instead of vanishing
      this.leadFade += (0 - this.leadFade) * (1 - Math.exp(-dt / 0.25));
      const lu = (this.lead.material as THREE.ShaderMaterial).uniforms;
      lu.uEnergy.value *= Math.exp(-dt / 0.25);
      // the body settles level for the scene
      const ttS = this.rig.turntable;
      ttS.rotation.x *= Math.exp(-dt / 0.2); ttS.rotation.z *= Math.exp(-dt / 0.2);
      this.rollVel = 0; this.pitchVel = 0;
      this.stepMapScene(now);
      return;
    }
    this.engine?.stepDoors(dt * 1000, this.glanceDoors);
    const ignitionOn = this.inputs.ignition !== false;
    const hl = ignitionOn ? Math.max(this.inputs.headlights, this.inputs.fogFront ? 0.88 : 0) : 0;
    const tl = !ignitionOn || hl <= 0.01
      ? 0
      : this.inputs.fogRear ? 1 : (hl > 0.35 ? 0.82 : 0.45);
    this.rig.setVehicleLights({
      headlights: hl,
      taillights: tl,
      brakeLights: ignitionOn ? Math.min(1, braking) : 0,
      turnLeft: (this.inputs.turnLeft || this.inputs.hazard) ? blink : 0,
      turnRight: (this.inputs.turnRight || this.inputs.hazard) ? blink : 0,
      interiorLeds: ignitionOn ? (hl > 0.35 ? 0.65 : 0.35) : 0,
    });
    const au = (this.ember.material as THREE.ShaderMaterial).uniforms;
    au.uEnergy.value = (ignitionOn ? 1 : 0.08) * this.markerBoost;
    au.uMusicBeat.value = 0; // the music is on the road, not under the car
    au.uTime.value = now / 1000;
    const pr = (now - this.pulseAt) / 1400;
    au.uPulseRing.value = pr > 0 && pr < 1 ? pr : 0;
    // the lead arrow: further out and longer the flatter the camera looks, so it clears the roof
    const t = Math.max(0, Math.min(1, (this.map.getPitch() - 50) / 28));
    const leadZ = 3.5 + t * 4.4;
    // only with a route: without one there is no way to point
    this.leadFade += ((this.arrows.active ? 1 : 0) - this.leadFade) * (1 - Math.exp(-dt / 0.35));
    // on a route it lies along the road: where the route is that far ahead, turned with it, so in a
    // bend it curves away with the street instead of pointing straight off the road
    let lx = 0, lz = leadZ, yaw = 0;
    if (this.onTrack && this.track) {
      const sc = this.carScaleNow;
      const r = this.track;
      const at = r.at(this.trackM + leadZ * sc).p;
      const cosLat = Math.cos((this.pos[1] * Math.PI) / 180);
      const east = (at[0] - this.pos[0]) * 111320 * cosLat, north = (at[1] - this.pos[1]) * 110540;
      const h = (this.heading * Math.PI) / 180;
      lz = (east * Math.sin(h) + north * Math.cos(h)) / sc;
      lx = -(east * Math.cos(h) - north * Math.sin(h)) / sc; // the car frame's +x is left
      const ahead = bearingDeg(r.at(this.trackM + leadZ * sc - 2).p, r.at(this.trackM + leadZ * sc + 3).p);
      yaw = (-angleDiff(this.heading, ahead) * Math.PI) / 180;
    }
    const lk = 1 - Math.exp(-dt / 0.2);
    this.lead.position.x += (lx - this.lead.position.x) * lk;
    this.lead.position.z += (lz - this.lead.position.z) * lk;
    this.lead.rotation.z += (yaw - this.lead.rotation.z) * lk;
    this.lead.scale.set(1 + t * 0.35, 1 + t * 1.5, 1);
    const lu = (this.lead.material as THREE.ShaderMaterial).uniforms;
    lu.uEnergy.value = (ignitionOn ? 1 : 0.1) * Math.min(1.8, this.markerBoost) * this.leadFade;
    lu.uBeat.value = 0;
    lu.uTime.value = now / 1000;
  }

  /**
   * On a route: the car rides its line. The distance along it runs on at the car's speed and is
   * pulled gently towards where the fixes say; the heading is the line's direction over a few
   * metres around the car, so a corner is one rounded, continuous turn. False when off the route.
   */
  private followTrack(f: Fix, since: number, dt: number): boolean {
    const r = this.track;
    if (!r || !this.pos || f.speed < 0.4) { this.onTrack = false; return false; }
    const fixM = r.project(f.p, this.onTrack ? Math.max(0, this.trackM - 60) : 0);
    if (distanceM(r.at(fixM).p, f.p) > 20) { this.onTrack = false; return false; }
    const target = Math.min(r.length, fixM + f.speed * since);
    if (!this.onTrack) {
      this.trackM = r.project(this.pos, Math.max(0, fixM - 80));
      this.onTrack = true;
    }
    // where the car itself is along the line (it drives, so it is never exactly on it)
    this.trackM = r.project(this.pos, Math.max(0, this.trackM - 30));
    if (distanceM(r.at(this.trackM).p, this.pos) > 15) {
      // far off the line (a new route under a moving car): onto it in a glide, then drive on
      const k = 1 - Math.exp(-dt / 0.3);
      const at = r.at(Math.min(r.length, target)).p;
      this.pos = [this.pos[0] + (at[0] - this.pos[0]) * k, this.pos[1] + (at[1] - this.pos[1]) * k];
      return true;
    }
    // never backwards: ahead of the fixes (GPS lag) the car eases off instead of rolling back;
    // behind them it catches up
    const gap = target - this.trackM;
    const v = gap < 0 ? f.speed * Math.max(0.25, 1 + gap / 25) : Math.min(f.speed * 1.6 + 3, f.speed + gap / 0.9);
    // and it steers along the line like a driver: towards a point a few metres ahead on it, so a
    // corner is one round turn of the wheel, the car moving where its nose points
    const L = Math.max(5, Math.min(20, 3.5 + v * 0.55));
    this.driveAlong(r.at(Math.min(r.length, this.trackM + L)).p, v, dt);
    return true;
  }

  /**
   * Where the map's camera is, as a pose in the car's own frame (metres, +y up, nose +z, the rig
   * at scale 1): the studio camera starts from here, or flies back to it, so there is no cut.
   */
  cameraPose(): CameraPose | null {
    const map = this.map;
    if (!this.pos || !map) return null;
    // MapLibre's camera: it looks at the centre from cameraToCenterDistance (pixels, from the fov
    // and the height), pitched back against the bearing; pixels to metres at the centre's zoom.
    const c = map.getCanvas();
    const fov = (map as any).transform?.fov ?? 36.87;
    const centre = map.getCenter();
    const mpp = (40075016.686 * Math.cos((centre.lat * Math.PI) / 180)) / (512 * Math.pow(2, map.getZoom()));
    const dist = (0.5 / Math.tan(((fov / 2) * Math.PI) / 180)) * c.clientHeight * mpp;
    const pitch = (map.getPitch() * Math.PI) / 180, bearing = (map.getBearing() * Math.PI) / 180;
    const cosLat = Math.cos((this.pos[1] * Math.PI) / 180);
    // local metres around the car: x east, y up, z north (the frame the car group lives in)
    const local = (lng: number, lat: number) => new THREE.Vector3((lng - this.pos![0]) * 111320 * cosLat, 0, (lat - this.pos![1]) * 110540);
    const eye = local(centre.lng, centre.lat);
    eye.x -= Math.sin(bearing) * Math.sin(pitch) * dist;
    eye.z -= Math.cos(bearing) * Math.sin(pitch) * dist;
    eye.y = Math.cos(pitch) * dist;
    const ground = map.unproject([c.clientWidth / 2, c.clientHeight / 2]);
    const look = local(ground.lng, ground.lat);
    // into the car group's own frame (undoes heading, size and the mirror)
    this.carGroup.updateMatrix();
    const inv = new THREE.Matrix4().copy(this.carGroup.matrix).invert();
    eye.applyMatrix4(inv);
    look.applyMatrix4(inv);
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(eye, look, new THREE.Vector3(0, 1, 0)));
    // what the camera looks at, at the car's depth (not 4.5 m in front of the lens): a move from
    // here keeps the car framed all the way. Engines without pose targets ignore it.
    const forward = look.clone().sub(eye).normalize();
    const depth = Math.max(2, new THREE.Vector3(0, 0.7, 0).sub(eye).dot(forward));
    const target = eye.clone().addScaledVector(forward, depth);
    return { position: eye, quaternion: q, fov, target } as CameraPose & { target: THREE.Vector3 };
  }

  /** Day, dusk or night: the engine lights the car to match the map (stageCore's ambientMode). */
  setAmbient(mode: 'day' | 'dusk' | 'night'): void {
    this.ambient = mode;
    this.mapLights?.setAmbient(mode);
    this.engine?.setAmbientMode(mode);
    // the same exposure and reflections as the scenes and popups at this time of day
    if (this.renderer) this.renderer.toneMappingExposure = AMBIENT_LOOK[mode].exposure;
    this.scene.environmentIntensity = AMBIENT_LOOK[mode].env;
    this.worldScene.environmentIntensity = AMBIENT_LOOK[mode].env;
  }
  ambient: 'day' | 'dusk' | 'night' = 'day';
  private mapLights: ReturnType<typeof addStudioLights> | null = null;

  /** Hides the house number, markers and traffic lights (the map is veiled for a scene). */
  hideWorld = false;

  /** The scene's slow turntable spin, kept here: on the map the car stands still and the camera goes round. */
  private sceneYaw = 0;
  private sceneLast = 0;
  private sceneLeaving = false;
  private markerBoost = 1;
  private savedCam: { maxZoom: number; maxPitch: number; fov: number } | null = null;
  private readonly vEye = new THREE.Vector3();
  private readonly vLook = new THREE.Vector3();
  private readonly yAxis = new THREE.Vector3(0, 1, 0);

  /** The map's field of view while driving (a scene changes it to its own lens). */
  driveFov(current: number): number { return this.savedCam?.fov ?? current; }

  /**
   * One of the engine's scenes (doors, belts, PDC, shutdown, ...), played on the map itself: the
   * car stays where it stands, among the real buildings, in the same light and paint as while
   * driving; the engine animates the car and its camera path, and the map's camera follows that
   * path (stepMapScene). Nothing is drawn on black.
   */
  enterStudio(mode: string, args: Record<string, unknown> | undefined, durationMs: number, fromPose?: CameraPose | null): void {
    const e = this.engine;
    if (!e) return;
    const first = !this.studioMode;
    if (first) {
      e.setLod('mapScene');
      this.rig.contactShadow.visible = true;
      this.rig.seatbelts.group.visible = true;
      for (const g of this.glows) g.mesh.visible = true;
      e.headunitStage.setOnMap(true);
      const c = this.map.getCanvas();
      e.setAspect(c.clientWidth / Math.max(1, c.clientHeight));
      this.savedCam = { maxZoom: this.map.getMaxZoom(), maxPitch: this.map.getMaxPitch(), fov: this.map.getVerticalFieldOfView() };
      this.map.setMaxZoom(24.5);
      this.map.setMaxPitch(85);
      this.sceneYaw = 0;
      this.sceneLast = 0;
    }
    e.mode(mode as any, args as any, { durationMs });
    // from exactly where the map's camera was: one move, no cut
    if (first) e.takeBackCamera(durationMs, fromPose ?? undefined);
    this.studioMode = mode;
  }

  /** Per frame in a scene: the engine moves the car and its camera; the map's camera goes along. */
  private stepMapScene(now: number): void {
    const e = this.engine;
    if (!e || !this.pos) return;
    const dtMs = this.sceneLast ? Math.min(100, now - this.sceneLast) : 16.7;
    this.sceneLast = now;
    const tt = this.rig.turntable;
    tt.rotation.y = this.sceneYaw;
    e.stepScene(dtMs);
    this.sceneYaw = tt.rotation.y;
    tt.rotation.y = 0;
    e.headunitStage.group.position.set(0, 0, 0);
    if (this.sceneLeaving) {
      // on the way back the map flies its own camera; the lens eases back to the driving one
      // alongside (not in one step, which jumps the whole picture)
      if (this.savedCam) {
        const cur = this.map.getVerticalFieldOfView();
        const next = cur + (this.savedCam.fov - cur) * (1 - Math.exp(-dtMs / 1000 / 0.28));
        if (Math.abs(next - cur) > 0.01) this.map.setVerticalFieldOfView(next);
      }
      return;
    }
    // the scene camera in the rig's frame (the rig at the car group's origin), the spin turned
    // into an orbit; then into local metres around the car and on to the map
    const eye = this.vEye.copy(e.studioCamera.position);
    const look = this.vLook.copy(e.getCameraTarget());
    if (this.sceneYaw) { eye.applyAxisAngle(this.yAxis, -this.sceneYaw); look.applyAxisAngle(this.yAxis, -this.sceneYaw); }
    const car = this.carGroup;
    car.rotation.set(0, (this.heading * Math.PI) / 180, 0);
    car.scale.set(-this.prefs.scale, this.prefs.scale, this.prefs.scale);
    car.updateMatrix();
    eye.applyMatrix4(car.matrix);
    look.applyMatrix4(car.matrix);
    // never under the street: the map cannot look up from below the ground
    eye.y = Math.max(0.6, eye.y);
    const cosLat = Math.cos((this.pos[1] * Math.PI) / 180);
    const ll = (v: THREE.Vector3) => new maplibregl.LngLat(this.pos![0] + v.x / (111320 * cosLat), this.pos![1] + v.z / 110540);
    const fov = e.studioCamera.fov;
    if (Math.abs(this.map.getVerticalFieldOfView() - fov) > 0.2) this.map.setVerticalFieldOfView(fov);
    try {
      const o = this.map.calculateCameraOptionsFromTo(ll(eye), eye.y, ll(look), look.y);
      this.map.jumpTo({ ...o, padding: { top: 0, bottom: 0, left: 0, right: 0 } });
    } catch { /* a degenerate pose (eye on the target): keep the last one */ }
  }

  /** New doors / belts / sensors for the scene on screen, without moving its camera. */
  updateStudio(args: Record<string, unknown> | undefined): void {
    const e = this.engine;
    if (!e || !args) return;
    if (Array.isArray(args.doors)) e.setDoorsArray(args.doors);
    if (Array.isArray(args.seats)) e.setSeatsArray(args.seats);
    if (Array.isArray(args.pdc)) e.setPdcArray(args.pdc);
    if (Array.isArray(args.rearcam)) e.setRearCamArray(args.rearcam);
    if (args.state && typeof args.state === 'object') e.setState(args.state as any);
  }

  /**
   * Back to driving: the car's scene winds down (doors close, the roof turns solid again) while
   * [flyBack] moves the map's camera back behind the car; then the car drives on.
   */
  async leaveStudio(durationMs = 0, flyBack?: () => Promise<void>): Promise<void> {
    const e = this.engine;
    if (!e || !this.studioMode) return;
    e.mode('nav_drive' as any, undefined, { durationMs });
    this.sceneLeaving = true;
    try {
      if (flyBack) await flyBack();
    } finally {
      this.sceneLeaving = false;
    }
    if (!this.studioMode) return;
    await e.handoverCamera(0);
    const root = this.rig.root;
    root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.set(1, 1, 1);
    this.rig.turntable.rotation.set(0, 0, 0);
    this.rig.turntable.position.set(0, 0, 0);
    this.rig.setCabinReveal(0);
    this.rig.signals.setVisible(false);
    this.rig.seatbelts.group.visible = false;
    e.headunitStage.group.visible = false;
    e.rearCam.setVisible(false);
    e.setLod('mapScene');
    this.rig.contactShadow.visible = true;
    e.setMapMarkerVisible(false); // the map has its own arrow under the car (this.ember)
    if (this.savedCam) {
      this.map.setVerticalFieldOfView(this.savedCam.fov); // the last hundredth of a degree
      this.map.setMaxPitch(this.savedCam.maxPitch);
      this.map.setMaxZoom(this.savedCam.maxZoom);
      this.savedCam = null;
    }
    this.sceneYaw = 0;
    this.studioMode = null;
    this.studioLast = 0;
  }

  render(gl: WebGLRenderingContext | WebGL2RenderingContext, args: CustomRenderMethodInput): void {
    if (!this.pos) return;
    const main = this.mMain.fromArray(args.defaultProjectionData.mainMatrix as unknown as number[]);
    // Float32 on the GPU has ~1 m of precision at mercator scale: the whole map->metres step is
    // folded into the camera here, in float64, and every object below lives in local metres
    // around the car (y up, +z north, +x east). That frame is mirrored against the real world
    // (mercator's y points south), so objects carry scale.x < 0: Three.js then flips the face
    // winding by itself and the driver's door stays on the left, text reads the right way.
    const mc = MercatorCoordinate.fromLngLat({ lng: this.pos[0], lat: this.pos[1] }, 0);
    const m1 = mc.meterInMercatorCoordinateUnits();
    const frame = this.mFrame
      .makeTranslation(mc.x, mc.y, mc.z)
      .multiply(this.mTmp.makeScale(m1, m1, m1))
      .multiply(LOCAL_TO_MERCATOR);

    const car = this.carGroup;
    car.position.set(0, 0, 0);
    car.rotation.set(0, (this.heading * Math.PI) / 180, 0);
    // zoomed out the car keeps a size you can see (a marker), close in it is the car to scale
    // to scale with the streets down to zoom 16.5; further out it stops shrinking (at most 6x)
    const zk = this.studioMode ? 1 : Math.min(6, Math.max(1, Math.pow(2, 17.8 - this.map.getZoom())));
    const sc = this.prefs.scale * zk;
    car.scale.set(-sc, sc, sc);
    this.carScaleNow = sc;
    // far out the red glow under it is what you find the car by: brighter with distance
    this.markerBoost = Math.min(2.4, 1 + (zk - 1) * 0.12);

    // map-anchored objects: their offset from the car in metres
    const cosLat = Math.cos((this.pos[1] * Math.PI) / 180);
    this.world.visible = !this.hideWorld;
    this.arrows.update(this.pos, this.speed, this.inputs.musicBeat * this.prefs.musicLights, performance.now(), !this.hideWorld);
    for (const w of this.worldItems) {
      const east = (w.at[0] - this.pos[0]) * 111320 * cosLat;
      const north = (w.at[1] - this.pos[1]) * 110540;
      w.obj.position.set(east, w.alt, north);
      // only what is near enough to read: a traffic light 600 m off is a dot and still a draw call
      w.obj.visible = w.far || east * east + north * north < 350 * 350;
    }

    if (!this.studioMode) for (const g of this.glows) g.mesh.visible = g.u.value > 0.003;
    this.lead.visible = this.leadFade > 0.01;

    const proj = main.multiply(frame).multiply(MIRROR_X);
    // a real camera: where the eye is (the point the projection sends to w = 0 with x = y = 0),
    // so view directions, specular light and reflections are right; the projection from there
    const e = proj.elements;
    const eye = this.vEyeCam;
    this.m3.set(e[0], e[4], e[8], e[1], e[5], e[9], e[3], e[7], e[11]);
    if (Math.abs(this.m3.determinant()) > 1e-30) {
      eye.set(-e[12], -e[13], -e[15]).applyMatrix3(this.m3.invert());
    } else eye.set(0, 0, 0);
    this.camera.position.copy(eye);
    this.camera.quaternion.identity();
    this.camera.updateMatrixWorld(true);
    const camProj = this.mCam.copy(proj).multiply(this.mTmp.makeTranslation(eye.x, eye.y, eye.z));
    this.camera.projectionMatrix.copy(camProj);
    this.camera.projectionMatrixInverse.copy(camProj).invert();
    this.renderer.info.reset();
    this.renderer.resetState();
    // the world (house number, markers, traffic lights) against the buildings' depth, then the car
    // over everything: the camera is behind it, so only a building between the two could hide it
    this.renderer.render(this.worldScene, this.camera);
    this.renderer.clearDepth();
    this.renderer.render(this.scene, this.camera);
    this.stats.calls = this.renderer.info.render.calls;
    if (!this.warmed) {
      if (!this.firstDrawAt) this.firstDrawAt = performance.now();
      else if (performance.now() - this.firstDrawAt > 5000) this.warmScenes();
    }
    this.stats.triangles = this.renderer.info.render.triangles;
  }

  private warmed = false;
  private firstDrawAt = 0;
  /**
   * Once, a few seconds after the map is up: the scenes' parts (cabin, belts, door glows, sensor
   * arcs, guide lines) get their shaders built now, in the background where the GPU allows it,
   * so the first door or belt scene starts without a stall. They are shown only for the call.
   */
  private warmScenes(): void {
    this.warmed = true;
    const e = this.engine;
    if (!e || this.studioMode) return;
    try {
      e.setLod('mapScene');
      this.rig.seatbelts.group.visible = true;
      this.rig.signals.setVisible(true);
      e.rearCam.setVisible(true);
      e.headunitStage.group.visible = true;
      e.headunitStage.setOnMap(true);
      for (const g of this.glows) g.mesh.visible = true;
      void this.renderer.compileAsync(this.scene, this.camera).catch(() => undefined);
    } catch (err) {
      console.log(`[drive] warm failed: ${(err as Error).message}`);
    } finally {
      e.headunitStage.group.visible = false;
      e.rearCam.setVisible(false);
      this.rig.signals.setVisible(false);
      this.rig.seatbelts.group.visible = false;
      e.setLod('mapScene');
      this.rig.contactShadow.visible = true;
      e.setMapMarkerVisible(false);
      this.renderer.resetState();
    }
  }

  /** Draw calls and triangles of the car's last frame (for the perf log). */
  readonly stats = { calls: 0, triangles: 0 };

  onRemove(): void {
    this.rig?.dispose();
  }
}

export { maplibregl };
