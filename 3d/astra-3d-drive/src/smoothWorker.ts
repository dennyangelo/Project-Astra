// The streets' smoothing (smooth.ts) off the page's own thread: a tile is ~13 ms of work, and a
// zoom out asks for dozens at once (the map stood still meanwhile). Built into drive.js as text.
import { smoothTile } from './smooth';

self.onmessage = (e: MessageEvent) => {
  const { id, data, z, lat } = e.data as { id: number; data: ArrayBuffer; z: number; lat: number };
  let out = data;
  try { out = smoothTile(data, z, lat); } catch { out = data; }
  (self as any).postMessage({ id, data: out }, [out]);
};
