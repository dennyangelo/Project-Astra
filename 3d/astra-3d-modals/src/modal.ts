import * as THREE from 'three';
import { buildAstraStation, AstraStationRig } from './three/buildAstraStation';
import {
  DoorPartId,
  DoorStateMap,
  DEFAULT_CAR_COLOR,
  DEFAULT_PLATE_TEXT,
} from './three/carTypes';

declare global {
  interface Window {
    __setDoors?: (
      lf: number | boolean,
      rf: number | boolean,
      lr: number | boolean,
      rr: number | boolean,
      hood: number | boolean,
      trunk: number | boolean
    ) => void;
    __setPaused?: (paused: boolean) => void;
    __setStyle?: (opts: Partial<ModalPrefs>) => void;
    __playEnter?: () => void;
  }
}

type AnglePresetId = 'low' | 'mid' | 'high';

interface ModalPrefs {
  carColor: string;
  floorColor: string;
  bgColor: string;
  glowPrimary: string;
  glowSecondary: string;
  plate: string;
  showPills: boolean;
  angle: AnglePresetId;
}

const PREFS_KEY = 'astra3d_modal_prefs_v5';

const DEFAULT_PREFS: ModalPrefs = {
  carColor: DEFAULT_CAR_COLOR,
  floorColor: '#090b0f',
  bgColor: '#020203',
  glowPrimary: '#C80010',
  glowSecondary: '#FF1420',
  plate: DEFAULT_PLATE_TEXT,
  showPills: true,
  angle: 'low',
};

const CAMERA_ANGLES: Record<
  AnglePresetId,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  low: { label: 'Horizon', pos: [6.85, 1.18, 6.85], target: [0, 0.56, 0] },
  mid: { label: 'Middel', pos: [6.65, 2.05, 6.7], target: [0, 0.62, 0] },
  high: { label: 'Hoog', pos: [6.75, 2.95, 6.8], target: [0, 0.6, 0] },
};

function loadPrefs(): ModalPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(p: ModalPrefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(p));
  } catch {
    // ignore storage quota errors
  }
}

const prefs: ModalPrefs = loadPrefs();

const doorStates: DoorStateMap = {
  linksvoor: false,
  rechtsvoor: false,
  linksachter: false,
  rechtsachter: false,
  motorkap: false,
  achterbak: false,
};

let isPaused = false;
let rig: AstraStationRig | null = null;
let sceneRef: THREE.Scene | null = null;
let rendererRef: THREE.WebGLRenderer | null = null;
let cameraRef: THREE.PerspectiveCamera | null = null;
let floorMatRef: THREE.MeshStandardMaterial | null = null;
let floorGlowMatRef: THREE.MeshBasicMaterial | null = null;
const doorFloorGlowMats: Partial<Record<DoorPartId, THREE.MeshBasicMaterial>> = {};

function createStudioEnv(): THREE.Scene {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040406);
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
  addPanel(14, 3.2, [0, 7.5, 0], [0, 0, 0], 0xffffff, 2.8);
  addPanel(12, 1.8, [7.2, 4.2, 0.5], [0, 0.8, 0], 0xe8f1ff, 2.1);
  addPanel(12, 1.8, [-7.2, 4.2, -0.5], [0, 0.8, 0], 0xfff4e6, 1.9);
  addPanel(8, 2.2, [0, 3.6, 8.5], [0, 0.7, 0], 0xf8fafc, 1.8);
  addPanel(8, 2.2, [0, 3.6, -8.5], [0, 0.7, 0], 0xdce8fa, 1.7);
  addPanel(16, 1.4, [8.5, 1.1, 0], [0, 0.6, 0], 0x94a3b8, 0.95);
  addPanel(16, 1.4, [-8.5, 1.1, 0], [0, 0.6, 0], 0x94a3b8, 0.95);
  return envScene;
}

function createFloorTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, '#2a303b');
  grad.addColorStop(0.42, '#14171d');
  grad.addColorStop(0.82, '#050608');
  grad.addColorStop(1.0, '#020203');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle showroom brushed grain for realistic floor texture
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 7 - 3.5;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);

  const map = new THREE.CanvasTexture(c);
  map.needsUpdate = true;

  const rc = document.createElement('canvas');
  rc.width = 256;
  rc.height = 256;
  const rctx = rc.getContext('2d')!;
  const rgrad = rctx.createRadialGradient(128, 128, 12, 128, 128, 128);
  rgrad.addColorStop(0, '#3a3a3a');
  rgrad.addColorStop(0.55, '#787878');
  rgrad.addColorStop(1, '#d0d0d0');
  rctx.fillStyle = rgrad;
  rctx.fillRect(0, 0, 256, 256);
  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.needsUpdate = true;
  return { map, roughnessMap };
}

function createShadowBlobTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 18, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(0, 0, 0, 0.92)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.62)');
  grad.addColorStop(0.78, 'rgba(0, 0, 0, 0.18)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createFloorGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.24)');
  grad.addColorStop(0.38, 'rgba(255, 255, 255, 0.09)');
  grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.02)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

const SHORT_LABELS: Record<DoorPartId, string> = {
  linksvoor: 'LV',
  rechtsvoor: 'RV',
  linksachter: 'LA',
  rechtsachter: 'RA',
  motorkap: 'KAP',
  achterbak: 'KLEP',
};

function updateHud() {
  const pillsEl = document.getElementById('door-pills');
  if (!pillsEl) return;
  pillsEl.classList.toggle('hidden', !prefs.showPills);
  if (!prefs.showPills) return;

  pillsEl.innerHTML = '';
  (Object.keys(SHORT_LABELS) as DoorPartId[]).forEach((id) => {
    const span = document.createElement('span');
    span.className = doorStates[id] ? 'pill active' : 'pill';
    span.textContent = SHORT_LABELS[id];
    pillsEl.appendChild(span);
  });
}

function applyCameraAngle() {
  if (!cameraRef) return;
  const cfg = CAMERA_ANGLES[prefs.angle] || CAMERA_ANGLES.low;
  cameraRef.position.set(...cfg.pos);
  cameraRef.lookAt(...cfg.target);
}

function applyStylePrefs() {
  if (sceneRef && rendererRef) {
    const bg = new THREE.Color(prefs.bgColor);
    sceneRef.background = bg;
    rendererRef.setClearColor(bg, 1);
  }
  if (floorMatRef) {
    floorMatRef.color.set(prefs.floorColor);
  }
  if (floorGlowMatRef) {
    floorGlowMatRef.color.set(prefs.glowPrimary);
  }
  (Object.values(doorFloorGlowMats) as THREE.MeshBasicMaterial[]).forEach((m) => {
    m.color.set(prefs.glowPrimary);
  });
  if (rig) {
    rig.updateCarColor(prefs.carColor);
    rig.updateGlowColors(prefs.glowPrimary, prefs.glowSecondary);
    rig.updatePlateText(prefs.plate);
  }
  applyCameraAngle();
  updateHud();
}

function setupCustomizerUi() {
  const gear = document.getElementById('gear-btn');
  const panel = document.getElementById('style-panel');
  const pillsSwitch = document.getElementById('toggle-pills');
  if (!gear || !panel) return;

  gear.addEventListener('click', () => {
    const open = !panel.classList.contains('visible');
    panel.classList.toggle('visible', open);
    gear.classList.toggle('open', open);
  });

  if (pillsSwitch) {
    pillsSwitch.classList.toggle('on', prefs.showPills);
    pillsSwitch.addEventListener('click', () => {
      prefs.showPills = !prefs.showPills;
      savePrefs(prefs);
      pillsSwitch.classList.toggle('on', prefs.showPills);
      updateHud();
    });
  }

  const carPresets = ['#0d1016', '#040406', '#373e4a', '#8f111c', '#9aa4b2', '#e5e9f0', '#143366'];
  const scenePresets = [
    { floor: '#040507', bg: '#020203' },
    { floor: '#0d1118', bg: '#06080c' },
    { floor: '#1b1f26', bg: '#0b0d11' },
    { floor: '#160507', bg: '#050203' },
  ];
  const glowPresets = [
    { p: '#FF0000', s: '#FF7A85' },
    { p: '#FF9D00', s: '#FFF1B8' },
    { p: '#FFFFFF', s: '#CBD5E1' },
    { p: '#00E5FF', s: '#A5F3FC' },
  ];
  const platePresets = ['MAXIMUS', 'ASTRA-J', 'OPEL-J', 'TURBO'];

  const renderUi = () => {
    const angleBox = document.getElementById('angle-chips');
    const carBox = document.getElementById('car-swatches');
    const sceneBox = document.getElementById('scene-swatches');
    const glowBox = document.getElementById('glow-swatches');
    const plateBox = document.getElementById('plate-chips');

    if (angleBox) {
      angleBox.innerHTML = '';
      (Object.keys(CAMERA_ANGLES) as AnglePresetId[]).forEach((aid) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = prefs.angle === aid ? 'chip active' : 'chip';
        b.textContent = CAMERA_ANGLES[aid].label;
        b.onclick = () => {
          prefs.angle = aid;
          savePrefs(prefs);
          applyCameraAngle();
          renderUi();
        };
        angleBox.appendChild(b);
      });
    }

    if (carBox) {
      carBox.innerHTML = '';
      carPresets.forEach((hex) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = prefs.carColor.toLowerCase() === hex.toLowerCase() ? 'swatch active' : 'swatch';
        b.style.background = hex;
        b.onclick = () => {
          prefs.carColor = hex;
          savePrefs(prefs);
          rig?.updateCarColor(hex);
          renderUi();
        };
        carBox.appendChild(b);
      });
    }

    if (sceneBox) {
      sceneBox.innerHTML = '';
      scenePresets.forEach((sp) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = prefs.floorColor.toLowerCase() === sp.floor.toLowerCase() ? 'swatch active' : 'swatch';
        b.style.background = `linear-gradient(135deg, ${sp.bg} 45%, ${sp.floor} 55%)`;
        b.onclick = () => {
          prefs.floorColor = sp.floor;
          prefs.bgColor = sp.bg;
          savePrefs(prefs);
          applyStylePrefs();
          renderUi();
        };
        sceneBox.appendChild(b);
      });
    }

    if (glowBox) {
      glowBox.innerHTML = '';
      glowPresets.forEach((gp) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = prefs.glowPrimary.toLowerCase() === gp.p.toLowerCase() ? 'swatch active' : 'swatch';
        b.style.background = gp.p;
        b.onclick = () => {
          prefs.glowPrimary = gp.p;
          prefs.glowSecondary = gp.s;
          savePrefs(prefs);
          applyStylePrefs();
          renderUi();
        };
        glowBox.appendChild(b);
      });
    }

    if (plateBox) {
      plateBox.innerHTML = '';
      platePresets.forEach((pl) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = prefs.plate === pl ? 'chip active' : 'chip';
        b.textContent = pl;
        b.onclick = () => {
          prefs.plate = pl;
          savePrefs(prefs);
          rig?.updatePlateText(pl);
          renderUi();
        };
        plateBox.appendChild(b);
      });
    }
  };

  renderUi();
}

function applyHash() {
  const h = (window.location.hash || '').replace('#', '');
  if (h.length >= 6) {
    doorStates.linksvoor = h[0] === '1';
    doorStates.rechtsvoor = h[1] === '1';
    doorStates.linksachter = h[2] === '1';
    doorStates.rechtsachter = h[3] === '1';
    doorStates.motorkap = h[4] === '1';
    doorStates.achterbak = h[5] === '1';
  }
  updateHud();
}

window.__setDoors = (lf, rf, lr, rr, hood, trunk) => {
  doorStates.linksvoor = Boolean(Number(lf));
  doorStates.rechtsvoor = Boolean(Number(rf));
  doorStates.linksachter = Boolean(Number(lr));
  doorStates.rechtsachter = Boolean(Number(rr));
  doorStates.motorkap = Boolean(Number(hood));
  doorStates.achterbak = Boolean(Number(trunk));
  isPaused = false;
  updateHud();
};

window.__playEnter = () => {
  const bd = document.getElementById('backdrop');
  if (!bd) return;
  bd.classList.remove('open');
  void bd.offsetWidth;
  requestAnimationFrame(() => bd.classList.add('open'));
};

window.__setPaused = (paused: boolean) => {
  isPaused = Boolean(paused);
  const bd = document.getElementById('backdrop');
  if (bd && paused) bd.classList.remove('open');
};

window.__setStyle = (opts: Partial<ModalPrefs>) => {
  Object.assign(prefs, opts);
  savePrefs(prefs);
  applyStylePrefs();
};

function init() {
  applyHash();
  setupCustomizerUi();
  const mount = document.getElementById('canvas-wrap');
  if (!mount) return;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = false;
  rendererRef = renderer;

  const bg = new THREE.Color(prefs.bgColor);
  renderer.setClearColor(bg, 1);

  const w = mount.clientWidth || 430;
  const h = mount.clientHeight || 470;
  renderer.setSize(w, h, false);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = bg;
  sceneRef = scene;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = createStudioEnv();
  const envRT = pmrem.fromScene(envScene, 0.03);
  scene.environment = envRT.texture;
  envScene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      (obj as THREE.Mesh).geometry.dispose();
      ((obj as THREE.Mesh).material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 60);
  cameraRef = camera;
  applyCameraAngle();

  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x10141c, 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff6ea, 2.85);
  keyLight.position.set(5.5, 7.5, 5.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 2.25);
  rimLight.position.set(-5.8, 4.2, -5.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.78);
  fillLight.position.set(-4.5, 2.2, 4.2);
  scene.add(fillLight);

  // Textured satin-black showroom floor with radial vignette & soft specular sheen (60 FPS)
  const floorTex = createFloorTextures();
  const floorGeo = new THREE.CircleGeometry(12, 64);
  const floorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    map: floorTex.map,
    roughnessMap: floorTex.roughnessMap,
    roughness: 0.72,
    metalness: 0.36,
    envMapIntensity: 0.28,
  });
  floorMatRef = floorMat;
  const studioFloor = new THREE.Mesh(floorGeo, floorMat);
  studioFloor.rotation.x = -Math.PI / 2;
  studioFloor.position.y = -0.002;
  scene.add(studioFloor);

  // Soft directional keyLight ground shadow disc underneath the car (60 FPS, zero shadow-pass cost)
  const dirShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 6.8),
    new THREE.MeshBasicMaterial({
      map: createShadowBlobTexture(),
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    })
  );
  dirShadow.rotation.x = -Math.PI / 2;
  dirShadow.position.set(-0.35, 0.0005, -0.32);
  scene.add(dirShadow);

  // Subtle under-car ambient glow pool matching door glow color
  const floorGlowMat = new THREE.MeshBasicMaterial({
    map: createFloorGlowTexture(),
    color: new THREE.Color(prefs.glowPrimary),
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  floorGlowMatRef = floorGlowMat;
  const floorGlow = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), floorGlowMat);
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = 0.001;
  scene.add(floorGlow);

  const maxAniso = Math.min(2, renderer.capabilities.getMaxAnisotropy());
  rig = buildAstraStation(maxAniso, prefs.plate, prefs.carColor);
  rig.updateGlowColors(prefs.glowPrimary, prefs.glowSecondary);
  rig.contactShadow.visible = true;
  rig.contactShadow.scale.set(1.12, 1.12, 1);

  const glowTex = createFloorGlowTexture();
  const doorGlowOffsets: Record<DoorPartId, [number, number, number]> = {
    linksvoor: [-1.35, 0.002, 0.35],
    rechtsvoor: [1.35, 0.002, 0.35],
    linksachter: [-1.35, 0.002, -0.75],
    rechtsachter: [1.35, 0.002, -0.75],
    motorkap: [0, 0.002, 2.05],
    achterbak: [0, 0.002, -2.15],
  };
  const doorGlowGeo = new THREE.PlaneGeometry(3.2, 3.2);
  (Object.keys(doorGlowOffsets) as DoorPartId[]).forEach((id) => {
    const mat = new THREE.MeshBasicMaterial({
      map: glowTex,
      color: new THREE.Color(prefs.glowPrimary),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const m = new THREE.Mesh(doorGlowGeo, mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(...doorGlowOffsets[id]);
    rig!.turntable.add(m);
    doorFloorGlowMats[id] = mat;
  });

  // Strip expensive clearcoat/sheen on Mali-G52 while keeping crisp metallic reflections for locked 60 FPS
  rig.root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh && mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        const pm = m as THREE.MeshPhysicalMaterial;
        if ('clearcoat' in pm) {
          pm.clearcoat = 0;
          pm.sheen = 0;
        }
      });
    }
  });
  (Object.values(rig.parts) as Array<{ interiorLight: THREE.PointLight }>).forEach((p) => {
    p.interiorLight.visible = false;
  });
  scene.add(rig.root);

  renderer.compile(scene, camera);

  const resizeObserver = new ResizeObserver(() => {
    const nw = mount.clientWidth;
    const nh = mount.clientHeight;
    if (nw > 0 && nh > 0) {
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    }
  });
  resizeObserver.observe(mount);

  let lastTime = performance.now();
  let glowPhase = 0;
  let fpsFrames = 0;
  let fpsClock = performance.now();
  const loopDur = 12.0;
  const baseSpeed = (Math.PI * 2) / loopDur;

  const tick = () => {
    requestAnimationFrame(tick);
    if (isPaused || !rig) {
      lastTime = performance.now();
      return;
    }

    const now = performance.now();
    const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    rig.turntable.rotation.y =
      (rig.turntable.rotation.y + baseSpeed * dt) % (Math.PI * 2);

    fpsFrames++;
    if (now - fpsClock >= 2000) {
      console.log(`[astra3d] door fps=${Math.round((fpsFrames * 1000) / (now - fpsClock))}`);
      fpsFrames = 0;
      fpsClock = now;
    }

    glowPhase += (3 * dt) / loopDur;

    let maxOpen = 0;
    (Object.keys(rig.parts) as DoorPartId[]).forEach((id) => {
      const part = rig!.parts[id];
      const goal = doorStates[id] ? 1 : 0;
      part.currentProgress = THREE.MathUtils.damp(part.currentProgress, goal, 4.8, dt);
      const p = part.currentProgress;
      if (p > maxOpen) maxOpen = p;
      const angle = THREE.MathUtils.lerp(part.closedAngle, part.openAngle, p);
      if (part.axis === 'x') part.pivot.rotation.x = angle;
      else part.pivot.rotation.y = angle;

      const glowStrength = THREE.MathUtils.smoothstep(p, 0.04, 0.55);
      part.glow.setIntensity(glowStrength);
      part.glow.setPhase(glowPhase);
      const dm = doorFloorGlowMats[id];
      if (dm) {
        dm.opacity = glowStrength * (0.68 + 0.16 * Math.sin(glowPhase * Math.PI * 2));
      }
    });

    floorGlowMat.opacity = 0.22 + 0.35 * maxOpen;

    renderer.render(scene, camera);
  };

  requestAnimationFrame(tick);
}

init();
