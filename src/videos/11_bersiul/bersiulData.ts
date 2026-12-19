// BERSIUL layout (pure data): the kampung kit at night + the pos ronda in front of Pak RT's house (04_gerhana's spot), a banana
// clump just behind-right of the pos (between the pos and Bu Narti's door), two kentongan on the outer front posts.
// Kampung world: facades face +z at z = 0, the bamboo fence runs at z 3.05, the lane along x at z 4..8.
import {POLES, RT_TABLE, kampungSolids} from '../../engine/kits/kampung/kampungData';
POLES.splice(0, POLES.length, -18.6, -3.9, 13.2);   // the poles moved away from the pos ronda / banana shots (kit + checkers share this array)
RT_TABLE[0] = -21.0; RT_TABLE[2] = 1.3;             // Pak RT's terrace table moved to the next yard: the pos ronda stands alone
export {kampungSolids};
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const RONDA = {x: -12.1, z: 1.35, w: 1.8, d: 1.3, floor: 0.45, h: 2.3};
export const FLOOR_Z1 = RONDA.z + RONDA.d / 2;                     // front edge of the bamboo floor (2.0)
export const KENT_R: V3 = [-11.02, 1.3, 2.1];                        // kentongan on the front-right post (Bayu's)
export const KENT_L: V3 = [-13.18, 1.3, 2.1];                        // kentongan on the front-left post (Doni's)
export const PISANG: V3 = [-10.05, 0, 0.85];                         // banana clump behind-right of the pos
// seats on the front edge of the floor (hips at the edge, legs hanging)
export const SEAT = {L: [-12.62, 0, 2.03] as V3, C: [-12.08, 0, 2.03] as V3, R: [-11.56, 0, 2.03] as V3};   // just in front of the floor's front edge (z 2.0)
// floor props (on the bamboo floor, y = RONDA.floor)
export const KOPI: V3[] = [[-12.3, RONDA.floor, 1.42], [-11.85, RONDA.floor, 1.38]];
export const PIRING: V3 = [-12.1, RONDA.floor + 0.01, 1.2];          // plate of kacang rebus
export const GAPLE_FLOOR: V3 = [-12.1, RONDA.floor + 0.005, 1.45];   // the gaple game laid out between them (akhir)
export const SPILL: V3 = [-12.55, 0.005, 2.45];                      // where Doni's kacang lands on the ground
// people
export const BAYU_KENT: V3 = [-10.62, 0, 2.2];                       // Bayu beating his kentongan (drum at his right)
export const DONI_KENT: V3 = [-12.78, 0, 2.38];                      // Doni beating his
export const RT_HIDE: V3 = [-9.35, 0, 0.3];                         // Pak RT behind the banana leaves
export const RT_STAND: V3 = [-10.05, 0, 2.75];                       // Pak RT scolding them
export const IBU_DOOR: V3 = [-10.2, 0, 11.55];                       // the young mother at the door across the lane (the bapak's house) with the baby
export const DOOR_A: V3 = [-10.5, 0, 11.62], DOOR_B: V3 = [-4.2, 0, 11.62];   // the two neighbours who open their doors at the kentongan

export function bersiulSolids(): Box[] {
  const o: Box[] = [];
  const r = RONDA; o.push([r.x - r.w / 2, r.x + r.w / 2, 0, r.floor, r.z - r.d / 2, r.z + r.d / 2, 'pos ronda floor']);
  for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) o.push([r.x + a * (r.w / 2 - 0.06) - 0.05, r.x + a * (r.w / 2 - 0.06) + 0.05, 0, r.h, r.z + c * (r.d / 2 - 0.06) - 0.05, r.z + c * (r.d / 2 - 0.06) + 0.05, 'pos ronda post']);
  o.push([r.x - r.w / 2 - 0.25, r.x + r.w / 2 + 0.25, r.h - 0.02, r.h + 0.15, r.z - r.d / 2 - 0.25, r.z + r.d / 2 + 0.45, 'pos ronda roof']);
  o.push([PISANG[0] - 0.3, PISANG[0] + 0.3, 0, 2.4, PISANG[2] - 0.3, PISANG[2] + 0.3, 'banana clump']);
  return o;
}
