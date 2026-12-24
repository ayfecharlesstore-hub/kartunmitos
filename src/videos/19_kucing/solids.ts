// SOLIDS for the checkers - the kampung kit + the story's bushes and the warung bench. Riders sit on their saddles and Kakek on the
// balai / bench on purpose. The camera alone also keeps clear of the mango canopy, the palms (padded) and the opposite house row.
import {kampungSolids, PALMS, MANGO, POLES} from '../../engine/kits/kampung/kampungData';
POLES[2] = 19.5;   // as set.tsx (checkers load solids without the set)
import {kucingSolids, type Box} from './kucingData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
export const SOLIDS: Box[] = [...kampungSolids(), ...kucingSolids()];
const CAM_X: Box[] = [
  b(MANGO[0], MANGO[2], 0.55, 0.55, 3.0, 'mango trunk (padded)'),
  b(MANGO[0], MANGO[2], 2.0, 1.8, 2.4, 'mango canopy', 2.9),
  ...PALMS.map((p, i): Box => b(p[0], p[2], 0.5, 0.5, 7, `palm pad ${i}`)),
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && !/balai|bench/.test(x[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
