// SOLIDS for the checkers - the ruang tamu (walls, bufet, cot, Ibu's chair, umbrella stand, low table, bench) and 17_biji's teras at TX
// (facade, teras floor, posts, chair, little table, pots, mango) + the steps and Bu Sri's warung. The camera alone also keeps clear of
// the ceiling lamp, the curtain rod, the teras roof and posts (padded), the mango (padded), the fence (padded) and the warung roof.
// Ibu sits on her chair on purpose; Raka and Ibu walk down the teras steps.
import {rumahSolids, terasTXSolids, TX, HOUSE, ROOF, POSTS, MANGO, FENCE_Z, WARUNG, ROD, X0, X1, Z0, Z1, WT, type Box} from './payungData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
export const SOLIDS: Box[] = [...rumahSolids(), ...terasTXSolids()];
const CAM_X: Box[] = [
  // the ruang tamu: the camera never leaves the room
  [X1 + WT, X1 + 14, -1, 8, Z0 - 14, Z1 + 14, 'outside the room E'], [X0 - 14, X0 - WT, -1, 8, Z0 - 14, Z1 + 14, 'outside the room W'],
  [X0 - WT, X1 + WT, -1, 8, Z0 - 14, Z0 - WT, 'outside the room N'], [X0 - WT, X1 + WT, -1, 8, Z1 + WT, Z1 + 14, 'outside the room S'],
  b(0.0, -0.9, 0.35, 0.35, 0.75, 'ceiling lamp (padded)', 2.15),
  [ROD.x0 - 0.1, ROD.x1 + 0.1, 1.95, 2.35, Z0, Z0 + 0.4, 'curtain rod (padded)'],
  [TX + HOUSE.x0 - 0.4, TX + HOUSE.x1 + 0.4, ROOF.y - 0.15, ROOF.y + 2.2, -HOUSE.depth, ROOF.z1 + 0.35, 'teras roof (padded)'],
  ...POSTS.map(([x, z], i): Box => b(TX + x, z, 0.35, 0.35, ROOF.y, `teras post pad ${i}`)),
  b(TX + MANGO[0], MANGO[2], 0.55, 0.55, 2.2, 'mango trunk (padded)'), b(TX + MANGO[0], MANGO[2], 1.9, 1.7, 2.6, 'mango canopy', 2.0),
  [TX - 12, TX + 12, 0, 1.25, FENCE_Z - 0.35, FENCE_Z + 0.35, 'fence (padded)'],
  b(WARUNG.x, WARUNG.z, WARUNG.w / 2 + 0.6, WARUNG.d / 2 + 0.7, 0.6, 'warung roof (padded)', 2.2),
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && !/teras floor|^kursi$|ceiling|step/.test(x[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
