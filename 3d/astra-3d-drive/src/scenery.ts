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
    const m = new THREE.Mesh(chevGeo, new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.04, 5 + i * 3.2);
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
      c.rotation.z = dir * -0.75; // point diagonally towards the side to move to
      c.position.x = dir * (0.4 + ((t * 1.6 + i * 0.2) % 1) * 0.8);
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
