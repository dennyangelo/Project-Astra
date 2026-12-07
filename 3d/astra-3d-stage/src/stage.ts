import * as THREE from 'three';
import {
  AllStageMode,
  AMBIENT_LOOK,
  AstraStageEngine,
  createAstraStageEngine,
  StageBridgeState,
  StageModeArgs,
  StageModeOptions,
  StagePrefs,
  StageQualityOptions,
} from './stageCore';
import { DoorPartId, PdcEndLevels, PdcLevelId, SeatId } from './three/carTypes';

const DOOR_SHORT: Record<DoorPartId, string> = {
  linksvoor: 'LV',
  rechtsvoor: 'RV',
  linksachter: 'LA',
  rechtsachter: 'RA',
  motorkap: 'KAP',
  achterbak: 'KLEP',
};

const SEAT_ORDER: SeatId[] = [
  'bestuurder',
  'bijrijder',
  'linksachter',
  'middenachter',
  'rechtsachter',
];

const SEAT_SHORT: Record<SeatId, string> = {
  bestuurder: 'LV',
  bijrijder: 'RV',
  linksachter: 'LA',
  middenachter: 'MA',
  rechtsachter: 'RA',
};

function worstEndLevel(end: PdcEndLevels): PdcLevelId {
  if (end.left === 'rood' || end.center === 'rood' || end.right === 'rood') return 'rood';
  if (end.left === 'oranje' || end.center === 'oranje' || end.right === 'oranje') return 'oranje';
  if (end.left === 'groen' || end.center === 'groen' || end.right === 'groen') return 'groen';
  return 'uit';
}

let engine: AstraStageEngine | null = null;
let rendererRef: THREE.WebGLRenderer | null = null;
let isPaused = true;
let rafId = 0;
let lastTime = 0;

function updateBackdropClasses() {
  if (!engine) return;
  const m = engine.getActiveMode();
  const isPovTransparent =
    m === 'rearcam' &&
    engine.state.rearCam.transparent &&
    engine.state.rearCam.viewIdx === 0;
  document.getElementById('backdrop')?.classList.toggle('transparent', isPovTransparent);
  document.getElementById('stage-card')?.classList.toggle('transparent', isPovTransparent);
}

function updateHud() {
  const pillsEl = document.getElementById('stage-pills');
  if (!pillsEl || !engine) return;
  const m = engine.getActiveMode();
  const isPovTransparent =
    m === 'rearcam' &&
    engine.state.rearCam.transparent &&
    engine.state.rearCam.viewIdx === 0;
  const hide =
    m === 'showcase' ||
    m === 'idle' ||
    m === 'nav_drive' ||
    m === 'shutdown' ||
    isPovTransparent ||
    !engine.prefs.showPills;
  pillsEl.classList.toggle('hidden', hide);
  if (hide) return;

  pillsEl.innerHTML = '';
  if (m === 'door' || m === 'deuren') {
    (Object.keys(DOOR_SHORT) as DoorPartId[]).forEach((id) => {
      const span = document.createElement('span');
      span.className = engine!.state.doors[id] ? 'pill active' : 'pill';
      span.textContent = DOOR_SHORT[id];
      pillsEl.appendChild(span);
    });
  } else if (m === 'belt' || m === 'gordels') {
    SEAT_ORDER.forEach((id) => {
      const span = document.createElement('span');
      span.className = engine!.state.seats[id] ? 'pill active' : 'pill';
      span.textContent = SEAT_SHORT[id];
      pillsEl.appendChild(span);
    });
  } else if (m === 'pdc' || m === 'signaal' || m === 'rearcam') {
    const fLevel = worstEndLevel(engine.state.pdc.front);
    const rLevel = worstEndLevel(engine.state.pdc.rear);
    const sideOn =
      engine.state.pdc.sidesActive && (fLevel !== 'uit' || rLevel !== 'uit');
    const items =
      m === 'rearcam'
        ? [
            {
              label: `${Math.round(engine.state.steerDeg)}°`,
              state: Math.abs(engine.state.steerDeg) > 3 ? 'warn' : 'uit',
            },
            { label: 'ACHTER', state: rLevel },
            { label: 'VOOR', state: fLevel },
          ]
        : [
            { label: 'VOOR', state: fLevel },
            { label: 'ACHTER', state: rLevel },
            { label: 'ZIJ', state: sideOn ? 'on' : 'uit' },
          ];
    for (const item of items) {
      const span = document.createElement('span');
      let cls = 'pill';
      if (item.state === 'rood' || item.state === 'on') cls += ' active';
      else if (item.state === 'oranje' || item.state === 'warn') cls += ' warn';
      else if (item.state === 'groen') cls += ' ok';
      span.className = cls;
      span.textContent = item.label;
      pillsEl.appendChild(span);
    }
  }
}

function scheduleTick() {
  if (isPaused || rafId !== 0) return;
  lastTime = performance.now();
  rafId = requestAnimationFrame(tick);
}

function stopTick() {
  if (rafId !== 0) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

function renderOnceNow(dtMs = 16) {
  if (!engine || !rendererRef) return;
  engine.renderStudio(rendererRef, dtMs);
}

/**
 * The canvas always the size of its box, checked every frame: the WebView is moved between hosts
 * of other shapes (the split reverse view, a popup) and a missed resize drew the old shape
 * stretched into the new one. Never stretched: the camera's aspect follows too.
 */
let fitW = 0, fitH = 0;
function fitToMount() {
  const m = document.getElementById('canvas-wrap');
  if (!m || !engine || !rendererRef) return;
  const w = m.clientWidth, h = m.clientHeight;
  if (w <= 0 || h <= 0 || (w === fitW && h === fitH)) return;
  fitW = w; fitH = h;
  engine.setAspect(w / h);
  rendererRef.setSize(w, h, false);
}

function tick() {
  rafId = 0;
  if (isPaused || !engine || !rendererRef) return;
  const now = performance.now();
  const dtMs = Math.min(33, Math.max(1, now - lastTime));
  lastTime = now;
  fitToMount();
  engine.renderStudio(rendererRef, dtMs);
  rafId = requestAnimationFrame(tick);
}

const win = window as unknown as {
  __stageReady?: boolean;
  AstraStageBridge?: { pullInitialState?: () => string };
  __mode?: (
    name: AllStageMode,
    args?: StageModeArgs | Record<string, unknown>,
    opts?: StageModeOptions
  ) => void;
  __setState?: (patch: Partial<StageBridgeState>) => void;
  __setQuality?: (opts: StageQualityOptions) => void;
  __setDoors?: (
    lf: unknown,
    rf: unknown,
    lr: unknown,
    rr: unknown,
    hood: unknown,
    trunk: unknown
  ) => void;
  __setSeatbelts?: (
    fl: unknown,
    fr: unknown,
    rl: unknown,
    rc: unknown,
    rr: unknown
  ) => void;
  __setPdc?: (
    fL: unknown,
    fC: unknown,
    fR: unknown,
    rL: unknown,
    rC: unknown,
    rR: unknown,
    sides: unknown,
    frontFitted?: unknown,
    rearFitted?: unknown
  ) => void;
  __setRearCam?: (
    steerTenths: unknown,
    fL: unknown,
    fC: unknown,
    fR: unknown,
    rL: unknown,
    rC: unknown,
    rR: unknown,
    sides: unknown,
    viewIdx: unknown,
    showStatic: unknown,
    showBoot: unknown,
    transparent: unknown,
    glowStyle: unknown,
    frontFitted?: unknown,
    rearFitted?: unknown
  ) => void;
  __setStyle?: (opts: Partial<StagePrefs>) => void;
  __playEnter?: () => void;
  __setPaused?: (paused: boolean) => void;
};

function readInitialBridgeState(): {
  mode?: AllStageMode;
  args?: StageModeArgs;
  prefs?: Partial<StagePrefs>;
  paused?: boolean;
} {
  try {
    const raw = win.AstraStageBridge?.pullInitialState?.();
    if (!raw) return {};
    const data = JSON.parse(raw) as {
      paused?: boolean;
      mode?: AllStageMode;
      args?: number[];
      style?: Partial<StagePrefs>;
    };
    const out: {
      mode?: AllStageMode;
      args?: StageModeArgs;
      prefs?: Partial<StagePrefs>;
      paused?: boolean;
    } = {
      mode: data.mode,
      prefs: data.style,
      paused: data.paused,
    };
    if (Array.isArray(data.args)) {
      if (data.mode === 'door' || data.mode === 'deuren' || data.mode === 'showcase') {
        out.args = { doors: data.args };
      } else if (data.mode === 'belt' || data.mode === 'gordels') {
        out.args = { seats: data.args };
      } else if (data.mode === 'pdc' || data.mode === 'signaal') {
        out.args = { pdc: data.args };
      } else if (data.mode === 'rearcam') {
        out.args = { rearcam: data.args };
      }
    }
    return out;
  } catch (e) {
    console.warn('[astra3d] bridge parse skipped', e);
    return {};
  }
}

win.__mode = (name, args, opts) => {
  if (!engine) return;
  engine.mode(name, args as StageModeArgs, opts);
  updateBackdropClasses();
  updateHud();
  renderOnceNow();
  if (!isPaused) scheduleTick();
};

win.__setState = (patch) => {
  if (!engine) return;
  engine.setState(patch);
  updateHud();
  if (!isPaused) scheduleTick();
};

win.__setQuality = (opts) => {
  if (!engine || !rendererRef) return;
  engine.setQuality(opts);
  if (opts.dpr !== undefined) rendererRef.setPixelRatio(engine.quality.dpr);
  if (opts.toneMappingExposure !== undefined) {
    rendererRef.toneMappingExposure = engine.quality.toneMappingExposure;
  }
};

win.__setDoors = (lf, rf, lr, rr, hood, trunk) => {
  if (!engine) return;
  engine.setDoorsArray([lf, rf, lr, rr, hood, trunk]);
  isPaused = false;
  updateHud();
  scheduleTick();
};

win.__setSeatbelts = (fl, fr, rl, rc, rr) => {
  if (!engine) return;
  engine.setSeatsArray([fl, fr, rl, rc, rr]);
  isPaused = false;
  updateHud();
  scheduleTick();
};

win.__setPdc = (fL, fC, fR, rL, rC, rR, sides, frontFitted, rearFitted) => {
  if (!engine) return;
  engine.setPdcArray([fL, fC, fR, rL, rC, rR, sides, frontFitted, rearFitted]);
  isPaused = false;
  updateHud();
  scheduleTick();
};

win.__setRearCam = (
  steerTenths,
  fL,
  fC,
  fR,
  rL,
  rC,
  rR,
  sides,
  viewIdx,
  showStatic,
  showBoot,
  transparent,
  glowStyle,
  frontFitted,
  rearFitted
) => {
  if (!engine) return;
  const prevView = engine.state.rearCam.viewIdx;
  const prevTrans = engine.state.rearCam.transparent;
  engine.setRearCamArray(
    [
      steerTenths,
      fL,
      fC,
      fR,
      rL,
      rC,
      rR,
      sides,
      viewIdx,
      showStatic,
      showBoot,
      transparent,
      glowStyle,
      frontFitted,
      rearFitted,
    ],
    false
  );
  isPaused = false;
  if (prevTrans !== engine.state.rearCam.transparent) {
    updateBackdropClasses();
    engine.applyClearState(rendererRef!);
  }
  if (prevView !== engine.state.rearCam.viewIdx) {
    engine.mode('rearcam', undefined, { snapCamera: true, durationMs: 0 });
  }
  updateHud();
  scheduleTick();
};

win.__setStyle = (opts) => {
  if (!engine || !rendererRef) return;
  engine.setStyle(opts);
  engine.applyClearState(rendererRef);
  updateBackdropClasses();
  updateHud();
  renderOnceNow();
};

win.__playEnter = () => {
  const bd = document.getElementById('backdrop');
  if (!bd) return;
  bd.classList.remove('open');
  void bd.offsetWidth;
  requestAnimationFrame(() => bd.classList.add('open'));
};

win.__setPaused = (paused: boolean) => {
  isPaused = Boolean(paused);
  const bd = document.getElementById('backdrop');
  if (isPaused) {
    stopTick();
    if (bd) bd.classList.remove('open');
  } else {
    if (bd && !bd.classList.contains('open')) bd.classList.add('open');
    renderOnceNow();
    scheduleTick();
  }
};

function init() {
  const mount = document.getElementById('canvas-wrap');
  if (!mount) return;

  const bridge = readInitialBridgeState();
  if (typeof bridge.paused === 'boolean') {
    isPaused = bridge.paused;
  }

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = false;
  rendererRef = renderer;

  const w = mount.clientWidth || 430;
  const h = mount.clientHeight || 470;
  renderer.setSize(w, h, false);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  mount.appendChild(renderer.domElement);

  const maxAniso = Math.min(2, renderer.capabilities.getMaxAnisotropy());
  engine = createAstraStageEngine({
    maxAnisotropy: maxAniso,
    initialPrefs: bridge.prefs,
    mobileOptimized: true,
    // the same car as on the map: its paint and materials, so a popup and the nav look alike
    lod: 'mapScene',
  });
  engine.setAspect(w / h);
  if (bridge.mode) {
    engine.mode(bridge.mode, bridge.args, { snapCamera: true, durationMs: 0 });
  }
  updateBackdropClasses();
  updateHud();

  engine.compileStudio(renderer);
  engine.renderStudio(renderer, 16, w, h);

  const resizeObserver = new ResizeObserver(() => {
    const nw = mount.clientWidth;
    const nh = mount.clientHeight;
    if (nw > 0 && nh > 0 && engine && rendererRef) {
      engine.setAspect(nw / nh);
      rendererRef.setSize(nw, nh, false);
      if (!isPaused) engine.renderStudio(rendererRef, 16, nw, nh);
    }
  });
  resizeObserver.observe(mount);

  // day, dusk or night as the map has it (drive.ts writes it; same file:// origin): the car here
  // is lit, exposed and reflects exactly as it does on the map at this time of day
  let ambientNow = '';
  const followAmbient = () => {
    let a: string | null = null;
    try { a = localStorage.getItem('astra.ambient'); } catch { /* no storage */ }
    const mode = a === 'day' || a === 'dusk' || a === 'night' ? a : 'night';
    if (mode === ambientNow || !engine || !rendererRef) return;
    ambientNow = mode;
    engine.setAmbientMode(mode);
    rendererRef.toneMappingExposure = AMBIENT_LOOK[mode].exposure;
    if (!isPaused) engine.renderStudio(rendererRef, 16);
  };
  followAmbient();
  window.addEventListener('storage', (e) => { if (e.key === 'astra.ambient') followAmbient(); });
  setInterval(followAmbient, 10_000);

  win.__stageReady = true;
  console.log('[astra3d] stage ready');
  if (!isPaused) scheduleTick();
}

init();
