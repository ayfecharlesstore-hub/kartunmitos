// SOLIDS for the checkers - the teras (facade, floor, posts, chair, table, pots, mango trunk) and the two bedrooms (walls, beds,
// nightstand, lemari). The camera alone also keeps clear of the roof overhang (padded), the posts (padded), the mango canopy and the
// fence. Kids sit on the teras edge and in bed on purpose.
import {terasSolids, roomSolids, KT, KU, ROOF, HOUSE, POSTS, MANGO, FENCE_Z, type Box} from './bijiData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
export const SOLIDS: Box[] = [...terasSolids(), ...roomSolids(KT, true), ...roomSolids(KU, false)];
const CAM_X: Box[] = [
  [HOUSE.x0 - 0.4, HOUSE.x1 + 0.4, ROOF.y - 0.15, ROOF.y + 2.2, -HOUSE.depth, ROOF.z1 + 0.35, 'roof (padded)'],
  ...POSTS.map(([x, z], i): Box => b(x, z, 0.35, 0.35, ROOF.y, `post pad ${i}`)),
  b(MANGO[0], MANGO[2], 0.55, 0.55, 2.2, 'mango trunk (padded)'),
  b(MANGO[0], MANGO[2], 1.9, 1.7, 2.6, 'mango canopy', 2.0),
  [-12, 12, 0, 1.25, FENCE_Z - 0.35, FENCE_Z + 0.35, 'fence (padded)'],
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && !/teras floor|^bed|chair$|ceiling/.test(x[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
