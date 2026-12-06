// The Astra rig is a studio model: ~400 meshes, one draw call each. On the map it is a car of
// ~100 px that only turns its wheels and blinks its lights, and each draw call costs the unit's
// CPU more than its triangles cost the GPU. So for driving, every part that never moves is merged
// per material into one mesh; what moves (wheels, steering) or switches on and off stays as built.
// The studio scenes (doors, belts, ...) get the original meshes back: [NavBatch.setActive].
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AstraStationRig } from '../../astra-3d-stage/src/three/buildAstraStation';

export interface NavBatch {
  /** The merged meshes, under the rig's root. */
  readonly group: THREE.Group;
  /** Meshes merged away (hidden while the batch is active). */
  readonly merged: number;
  /** Draw calls the batch has instead. */
  readonly batches: number;
  /** true: driving (batch shown, originals hidden); false: studio (originals back). */
  setActive(on: boolean): void;
  dispose(): void;
}

interface Pose { p: number[]; q: number[]; s: number[]; v: boolean; m: unknown }

function snapshot(root: THREE.Object3D): Map<THREE.Object3D, Pose> {
  const out = new Map<THREE.Object3D, Pose>();
  root.traverse((o) => out.set(o, {
    p: o.position.toArray(), q: o.quaternion.toArray(), s: o.scale.toArray(), v: o.visible,
    m: (o as THREE.Mesh).material,
  }));
  return out;
}

function same(a: number[], b: number[]): boolean {
  for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-6) return false;
  return true;
}

/** Nodes that the rig's own animation moves, hides or re-materials, found by trying it. */
function findAnimated(rig: AstraStationRig): Set<THREE.Object3D> {
  const changed = new Set<THREE.Object3D>();
  const base = snapshot(rig.root);
  const compare = () => {
    for (const [o, b] of snapshot(rig.root)) {
      const a = base.get(o);
      if (!a) continue;
      if (a.v !== b.v || a.m !== b.m || !same(a.p, b.p) || !same(a.q, b.q) || !same(a.s, b.s)) changed.add(o);
    }
  };
  rig.setWheelMotion(1.234, 0.31); compare();
  rig.setWheelMotion(-2.5, -0.42); compare();
  rig.setVehicleLights({ headlights: 1.45, taillights: 1, brakeLights: 1, turnLeft: 1, turnRight: 1, interiorLeds: 1 }); compare();
  rig.setVehicleLights({ headlights: 0, taillights: 0, brakeLights: 0, turnLeft: 0, turnRight: 0, interiorLeds: 0 }); compare();
  // back to how driving starts
  rig.setWheelMotion(0, 0);
  rig.setVehicleLights({ headlights: 0.85, taillights: 0.55, brakeLights: 0, turnLeft: 0, turnRight: 0, interiorLeds: 0.4 });
  return changed;
}

function effectivelyVisible(o: THREE.Object3D, stop: THREE.Object3D): boolean {
  for (let n: THREE.Object3D | null = o; n && n !== stop.parent; n = n.parent) if (!n.visible) return false;
  return true;
}

function flipWinding(g: THREE.BufferGeometry): void {
  const idx = g.getIndex();
  if (!idx) return;
  const a = idx.array as Uint16Array | Uint32Array;
  for (let i = 0; i + 2 < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; }
  idx.needsUpdate = true;
}

export function buildNavBatch(rig: AstraStationRig, keep: ReadonlySet<THREE.Material> = new Set()): NavBatch {
  const root = rig.root;
  const animated = findAnimated(rig);
  root.updateMatrixWorld(true);

  // what can merge: a visible, plain mesh with one material that does not itself move or blink.
  // It merges into its nearest moving ancestor (a wheel, the steering) or into the root: the batch
  // then hangs under that node and moves with it.
  const groups = new Map<string, { frame: THREE.Object3D; mat: THREE.Material; order: number; meshes: THREE.Mesh[]; flip: boolean }>();
  const inv = new Map<THREE.Object3D, THREE.Matrix4>();
  const toFrame = (f: THREE.Object3D) => {
    let m = inv.get(f);
    if (!m) inv.set(f, (m = new THREE.Matrix4().copy(f.matrixWorld).invert()));
    return m;
  };
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh || (mesh as any).isInstancedMesh || (mesh as any).isSkinnedMesh) return;
    if (Array.isArray(mesh.material) || !effectivelyVisible(mesh, root)) return;
    if (mesh.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return;
    const geo = mesh.geometry as THREE.BufferGeometry;
    if (!geo?.attributes?.position || Object.keys(geo.morphAttributes).length) return;
    if (animated.has(mesh) || keep.has(mesh.material)) return;
    let frame: THREE.Object3D = root;
    for (let n: THREE.Object3D | null = mesh.parent; n && n !== root; n = n.parent) if (animated.has(n)) { frame = n; break; }
    const det = new THREE.Matrix4().multiplyMatrices(toFrame(frame), mesh.matrixWorld).determinant();
    const attrs = Object.keys(geo.attributes).sort().map((k) => `${k}${geo.attributes[k].itemSize}`).join(',');
    const flip = det < 0;
    const key = `${frame.uuid}|${mesh.material.uuid}|${mesh.renderOrder}|${geo.index ? 'i' : 'n'}|${attrs}|${flip}`;
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { frame, mat: mesh.material, order: mesh.renderOrder, meshes: [], flip }));
    g.meshes.push(mesh);
  });

  const group = new THREE.Group();
  group.name = 'nav-batch';
  const hidden: THREE.Mesh[] = [];
  const framed: THREE.Mesh[] = [];
  let batches = 0;
  for (const g of groups.values()) {
    if (g.meshes.length < 2) continue; // nothing to gain
    const parts: THREE.BufferGeometry[] = [];
    for (const m of g.meshes) {
      const c = (m.geometry as THREE.BufferGeometry).clone();
      c.applyMatrix4(new THREE.Matrix4().multiplyMatrices(toFrame(g.frame), m.matrixWorld));
      parts.push(c);
    }
    const merged = mergeGeometries(parts, false);
    parts.forEach((p) => p.dispose());
    if (!merged) continue;
    if (g.flip) flipWinding(merged);
    merged.computeBoundingSphere();
    const batch = new THREE.Mesh(merged, g.mat);
    batch.renderOrder = g.order;
    batch.name = 'nav-batch-part';
    if (g.frame === root) group.add(batch);
    else { g.frame.add(batch); framed.push(batch); }
    hidden.push(...g.meshes);
    batches++;
  }
  root.add(group);

  const setActive = (on: boolean) => {
    group.visible = on;
    for (const m of framed) m.visible = on;
    for (const m of hidden) m.visible = !on;
  };
  setActive(true);
  return {
    group, merged: hidden.length, batches, setActive,
    dispose: () => {
      for (const b of [...group.children, ...framed] as THREE.Mesh[]) { b.geometry.dispose(); b.removeFromParent(); }
      group.removeFromParent();
    },
  };
}
