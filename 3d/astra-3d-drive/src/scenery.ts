// Things Astra Drive stands in the world besides the car: the house number on the destination
// building, traffic lights along the route, Waze / Flitsmeister reports and the emergency-lane
// guidance. All are plain Three.js objects in metres, handed to the car layer to place.
import * as THREE from 'three';

const RED = new THREE.Color('#ff1a12');

/** A canvas-texture label: crisp white digits on a red glass plate (the destination's house number). */
export function houseNumberPlate(text: string): THREE.Group {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, c.width, c.height);
  const r = 46;
  g.fillStyle = 'rgba(12,0,0,0.88)';
  g.strokeStyle = '#ff1a12';
  g.lineWidth = 10;
  g.beginPath();
  g.roundRect(14, 14, c.width - 28, c.height - 28, r);
  g.fill();
  g.stroke();
  g.fillStyle = '#ffffff';
  g.font = '700 150px "Roboto Condensed", Roboto, Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = '#ff1a12';
  g.shadowBlur = 26;
  g.fillText(text, c.width / 2, c.height / 2 + 6);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthTest: false, toneMapped: false });
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), mat);
  plate.renderOrder = 10;
  const pin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 6, 8),
    new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.85, toneMapped: false })
  );
  pin.position.y = -5.2;
  const group = new THREE.Group();
  group.add(plate, pin);
  group.name = 'house-number';
  return group;
}

/** A traffic light on a pole, its three lamps driven by [setTrafficLight]. */
export function trafficLight(): THREE.Group {
  const group = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x0b0c0f, metalness: 0.6, roughness: 0.45 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.6, 10), dark);
  pole.position.y = 1.8;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.15, 0.3), dark);
  head.position.y = 3.95;
  group.add(pole, head);
  const colors = [0xff1a12, 0xffaa00, 0x19ff6a];
  colors.forEach((col, i) => {
    const lamp = new THREE.Mesh(
      new THREE.CircleGeometry(0.13, 20),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.12, toneMapped: false })
    );
    lamp.position.set(0, 4.3 - i * 0.35, 0.155);
    lamp.name = ['red', 'amber', 'green'][i];
    head.add(lamp);
    const back = lamp.clone();
    back.position.z = -0.155;
    back.rotation.y = Math.PI;
    head.add(back);
  });
  // the head's lamps are positioned relative to the pole; keep them on the head
  head.children.forEach((l) => { l.position.y -= 3.95; });
  group.name = 'traffic-light';
  return group;
}

export function setTrafficLight(light: THREE.Object3D, state: 'red' | 'amber' | 'green' | 'unknown'): void {
  for (const name of ['red', 'amber', 'green']) {
    const lamp = light.getObjectByName(name) as THREE.Mesh | undefined;
    lamp?.parent?.children.filter((c) => c.name === name).forEach((c) => {
      ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = state === name ? 1 : 0.12;
    });
  }
}

/** A Waze / Flitsmeister report standing on the road: a glowing column with a ring at its foot. */
export function reportMarker(color: string): THREE.Group {
  const group = new THREE.Group();
  const col = new THREE.Color(color);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.6, 9, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
  );
  beam.position.y = 4.5;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.4, 1.9, 40),
    new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  ring.name = 'ring';
  group.add(beam, ring);
  return group;
}

/**
 * Lane guidance for an emergency vehicle: chevrons in our lane pointing to the side we should
 * move to, and the corridor the emergency vehicle uses pulsing red / blue. Built in the car's
 * own frame (metres, +z ahead, +x left), so it rides along with the car.
 */
export function emergencyGuide(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'emergency-guide';
  const chevron = new THREE.Shape();
  chevron.moveTo(0, 0.9); chevron.lineTo(0.9, 0); chevron.lineTo(0.55, 0); chevron.lineTo(0, 0.55);
  chevron.lineTo(-0.55, 0); chevron.lineTo(-0.9, 0); chevron.closePath();
  const chevGeo = new THREE.ShapeGeometry(chevron);
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(chevGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    // flat on the road with its tip ahead (+z): the shape's +y turned onto the car's +z
    m.rotation.x = Math.PI / 2;
    m.position.set(0, 0.04, 4 + i * 2.6);
    m.name = 'chev';
    group.add(m);
  }
  const corridor = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 60),
    new THREE.MeshBasicMaterial({ color: 0x1a5cff, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  );
  corridor.rotation.x = -Math.PI / 2;
  corridor.position.set(3.4, 0.03, 10);
  corridor.name = 'corridor';
  group.add(corridor);
  group.visible = false;
  return group;
}

/** Animates [emergencyGuide]: [side] is where the driver should move (the corridor is the other side). */
export function updateEmergencyGuide(g: THREE.Object3D, now: number, side: 'left' | 'right'): void {
  const dir = side === 'right' ? -1 : 1; // +x is left in the car frame
  const t = now / 1000;
  g.children.forEach((c, i) => {
    if (c.name === 'chev') {
      // ahead and over to the side to move to, one after the other (a wave running forward)
      c.rotation.z = -dir * 0.55;
      c.position.x = dir * (0.6 + i * 0.35);
      ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - i * 0.7));
    } else if (c.name === 'corridor') {
      c.position.x = -dir * 3.4;
      const mat = (c as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.color.set(Math.floor(t * 4) % 2 === 0 ? 0xff1a12 : 0x1a5cff);
      mat.opacity = 0.18 + 0.14 * Math.abs(Math.sin(t * 8));
    }
  });
}

/**
 * Lightweight neon streetlamp (lantaarnpaal) placed alongside roads in Neon / Music mode.
 * Emissive lamp bar & soft ground pool pulse with musicBeat (shared across lamp pool).
 */
export function streetLamp(): { group: THREE.Group; setBeat: (level: number) => void } {
  const group = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.5, metalness: 0.7 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xff2b14, toneMapped: false });
  const poolMat = new THREE.MeshBasicMaterial({
    color: 0xff2b14,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 4.8, 6), poleMat);
  pole.position.y = 2.4;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.09), poleMat);
  arm.position.set(0.42, 4.78, 0);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.16), bulbMat);
  bulb.position.set(0.68, 4.73, 0);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(2.6, 14), poolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0.68, 0.03, 0);
  group.add(pole, arm, bulb, pool);
  return {
    group,
    setBeat(level: number) {
      const e = Math.max(0, Math.min(1, level));
      bulbMat.color.setRGB(1.0, 0.14 + e * 0.32, 0.08 + e * 0.22);
      poolMat.opacity = 0.18 + e * 0.36;
    },
  };
}

/**
 * The board at a corner, as along a race track: a dark sign with three chevrons pointing the way
 * the route turns, lit one after the other, standing past the corner and facing the driver.
 * [dir] -1 = left, +1 = right. Its front is +z (turn it to face the car with rotation.y).
 */
export function cornerBoard(dir: number): { group: THREE.Group; update: (now: number, k: number) => void } {
  const group = new THREE.Group();
  const w = 5.4, h = 1.7, lift = 1.3;
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color: 0x070303, transparent: true, opacity: 0.86, side: THREE.DoubleSide, toneMapped: false })
  );
  panel.position.y = lift + h / 2;
  const rim = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)),
    new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 0.9, toneMapped: false })
  );
  rim.position.copy(panel.position);
  rim.position.z = 0.01;
  // the legs
  const legMat = new THREE.MeshBasicMaterial({ color: 0x1a1414, toneMapped: false });
  for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, lift, 0.12), legMat);
    leg.position.set(x, lift / 2, -0.05);
    group.add(leg);
  }
  group.add(panel, rim);
  // a chevron ">" pointing +x (right) as a flat shape, mirrored for a left turn
  const shape = new THREE.Shape();
  const cw = 0.62, ch = 1.25, t = 0.3;
  shape.moveTo(-cw / 2, ch / 2);
  shape.lineTo(-cw / 2 + t, ch / 2);
  shape.lineTo(cw / 2, 0);
  shape.lineTo(-cw / 2 + t, -ch / 2);
  shape.lineTo(-cw / 2, -ch / 2);
  shape.lineTo(cw / 2 - t, 0);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  const chevrons: THREE.MeshBasicMaterial[] = [];
  for (let i = 0; i < 3; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide, toneMapped: false, depthWrite: false });
    const m = new THREE.Mesh(geo, mat);
    m.scale.x = dir < 0 ? -1 : 1;
    m.position.set((i - 1) * 1.35 * (dir < 0 ? -1 : 1), lift + h / 2, 0.02);
    m.renderOrder = 3;
    group.add(m);
    chevrons.push(mat);
  }
  // the soft red glow around the board
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 1.5, h * 2.4),
    new THREE.MeshBasicMaterial({ map: glowTexture(), color: RED, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })
  );
  glow.position.set(0, lift + h / 2, -0.04);
  group.add(glow);
  group.name = 'corner-board';
  const white = new THREE.Color('#ffffff'), red = new THREE.Color('#ff2b14');
  return {
    group,
    update(now: number, k: number) {
      // a light running the way of the turn, once every 0.9 s
      const ph = (now / 900) % 1;
      chevrons.forEach((mat, i) => {
        const on = Math.max(0, 1 - Math.abs(ph * 3.4 - i - 0.2) * 1.4);
        mat.color.copy(red).lerp(white, on);
        mat.opacity = k * (0.45 + 0.55 * Math.max(on, 0.35));
      });
      (glow.material as THREE.MeshBasicMaterial).opacity = k * 0.55;
      (panel.material as THREE.MeshBasicMaterial).opacity = k * 0.86;
      (rim.material as THREE.LineBasicMaterial).opacity = k * 0.9;
      group.visible = k > 0.01;
    },
  };
}

let glowTex: THREE.Texture | null = null;
function glowTexture(): THREE.Texture {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 4, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,0.9)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  glowTex = new THREE.CanvasTexture(c);
  return glowTex;
}
