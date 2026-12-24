// DATA - "Jangan Bangun Kesiangan, Rezeki Dipatok Ayam". Three places, far apart so no set ever shows in another's frame:
//   yard   - the kampung lane (kit) + Rina's rumah panggung (07_pintu kit: x 27..33, facade z 0, stairs, fence z 3.1, gate x 29.3..30.7)
//            with a bamboo balai (teras bench) right of the stairs, and the neighbour's chicken coop (Si Jalu's) in the next yard
//   kamar  - Rina's bedroom at KX 80: bed along z (headboard at the back wall), window in the back wall with a ledge outside, a
//            bedside table with three alarm clocks, the outside (ground + painted dawn backdrop) behind it
//   pasar  - the pasar subuh at PX -80: Rina's lapak (table under an awning) between two neighbour stalls, a row opposite, bulbs
import {pintuSolids, stairSolids, fenceSolids, HX1, FENCE_Z} from '../07_pintu/pintuData';
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export {pintuSolids, stairSolids, fenceSolids, FENCE_Z};

// ---------------- yard ----------------
export const BALAI = {x0: 32.25, x1: 33.95, z0: 0.5, z1: 1.1, h: 0.42};       // bamboo bench in front of the facade, right of the stairs
export const RINA_BALAI: V3 = [32.65, 0, 0.78];                                // Rina sitting on it (hips at the seat), facing the yard (+z)
export const TRAY_BALAI: V3 = [33.3, BALAI.h + 0.01, 0.8];                     // the tray of kue set down on the balai
export const JALU_BALAI: V3 = [33.72, BALAI.h, 0.8];                           // Si Jalu on the right end of the balai, beak toward the tray
export const KANDANG = {x0: 38.7, x1: 39.8, z0: 0.35, z1: 1.15, h: 0.8};       // the neighbour's coop (Si Jalu's), in the next yard
export const KANDANG_TOP: V3 = [39.25, KANDANG.h + 0.06, 0.75];               // Jalu up on the coop roof (opening)
export const KANDANG_DOOR: V3 = [39.25, 0, 1.4];                               // in front of the coop
void HX1;
export function yardSolids(): Box[] {
  return [[BALAI.x0, BALAI.x1, 0, BALAI.h, BALAI.z0, BALAI.z1, 'balai'], [KANDANG.x0, KANDANG.x1, 0, KANDANG.h + 0.15, KANDANG.z0, KANDANG.z1, 'kandang']];
}

// ---------------- kamar (Rina's bedroom) ----------------
export const KX = 80, KZ = 0;
export const ROOM = {x0: 77.8, x1: 82.2, z0: -1.6, z1: 3.4, h: 2.6};
export const BED = {x0: 78.95, x1: 80.05, z0: -1.52, z1: 0.48, h: 0.45};      // along z, headboard at the back wall
export const RINA_BED: V3 = [79.5, 0, -1.0];                                   // sitting up against the pillow, facing +z (asleep / awake)
export const WIN = {x0: 80.55, x1: 81.65, y0: 0.95, y1: 1.95};                // window in the back wall
export const LEDGE: V3 = [81.1, 0.97, -1.86];                                  // outside sill where Si Jalu stands
export const NIGHT = {x0: 80.25, x1: 80.85, z0: -1.52, z1: -1.02, h: 0.5};    // bedside table (three alarm clocks on it)
export const CLOCKS: V3[] = [[80.35, NIGHT.h, -1.2], [80.55, NIGHT.h, -1.32], [80.75, NIGHT.h, -1.18]];
export const OUT_Z = -3.3;                                                     // the path behind the house (neighbours walk to the market)
export function kamarSolids(): Box[] {
  const t = 0.12, R = ROOM, o: Box[] = [];
  o.push([R.x0, WIN.x0, 0, R.h, R.z0 - t, R.z0, 'back wall'], [WIN.x1, R.x1, 0, R.h, R.z0 - t, R.z0, 'back wall'],
    [WIN.x0, WIN.x1, 0, WIN.y0, R.z0 - t, R.z0, 'back wall'], [WIN.x0, WIN.x1, WIN.y1, R.h, R.z0 - t, R.z0, 'back wall']);
  o.push([R.x0 - t, R.x0, 0, R.h, R.z0, R.z1, 'wall W'], [R.x1, R.x1 + t, 0, R.h, R.z0, R.z1, 'wall E'], [R.x0 - t, R.x1 + t, R.h, R.h + 0.1, R.z0 - t, R.z1, 'ceiling']);
  o.push([BED.x0, BED.x1, 0, BED.h, BED.z0, BED.z1, 'bed'], [BED.x0, BED.x1, 0, 0.95, BED.z0, BED.z0 + 0.06, 'headboard'], [NIGHT.x0, NIGHT.x1, 0, NIGHT.h, NIGHT.z0, NIGHT.z1, 'nightstand']);
  o.push([78.0, 78.6, 0, 1.8, 1.6, 2.2, 'lemari']);
  return o;
}

// ---------------- pasar subuh ----------------
export const PX = -80, PZ = 0;
export const LAPAK = {x0: -80.8, x1: -79.2, z0: -0.35, z1: 0.35, h: 0.74};   // Rina's table
export const RINA_LAPAK: V3 = [-80, 0, -0.85];                                 // behind it, facing the aisle (+z)
export const STALLS = [   // the neighbour stalls (same row) and the row opposite (facing -z); seller stands behind
  {x0: -82.9, x1: -81.3, z0: -0.35, z1: 0.35, kind: 'sayur', seller: [-82.1, 0, -0.85] as V3, face: 1},
  {x0: -78.7, x1: -77.1, z0: -0.35, z1: 0.35, kind: 'buah', seller: [-77.9, 0, -0.85] as V3, face: 1},
  {x0: -82.4, x1: -80.8, z0: 3.55, z1: 4.25, kind: 'ikan', seller: [-81.6, 0, 4.75] as V3, face: -1},
  {x0: -79.2, x1: -77.6, z0: 3.55, z1: 4.25, kind: 'bumbu', seller: [-78.4, 0, 4.75] as V3, face: -1},
];
export const AISLE_Z = 1.9;
export function pasarSolids(): Box[] {
  const o: Box[] = [[LAPAK.x0, LAPAK.x1, 0, LAPAK.h, LAPAK.z0, LAPAK.z1, 'lapak Rina']];
  for (const s of STALLS) o.push([s.x0, s.x1, 0, 0.74, s.z0, s.z1, 'lapak ' + s.kind]);
  for (const x of [-83.0, -80.9, -79.1, -77.0]) for (const z of [-1.35, 0.85]) o.push([x - 0.05, x + 0.05, 0, 2.35, z - 0.05, z + 0.05, 'tiang']);
  for (const x of [-82.5, -80.7, -79.3, -77.5]) for (const z of [3.05, 5.25]) o.push([x - 0.05, x + 0.05, 0, 2.35, z - 0.05, z + 0.05, 'tiang']);
  o.push([-84, -76, 0, 1.25, -2.6, -2.3, 'dinding pasar'], [-84, -76, 0, 1.25, 6.4, 6.7, 'dinding pasar']);
  return o;
}
