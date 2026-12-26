// SOLIDS for the checkers - the Sasak yard and the inside of the bale. The camera alone also keeps clear of posts and trunks (padded) and stays inside the room.
import {yardSolids, ruangSolids, PALMS, BR, POSTP, DX, RX0, RX1, RZ0, RZ1, WT, type Box} from './mandiData';
export const SOLIDS: Box[] = [...yardSolids(), ...ruangSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['teras bale', 'berugaq', 'bangku', 'd ceiling', 'd lintel', 'atap'].includes(b[6]));
const pad = (x: number, z: number, h: number, n: string, q = 0.45): Box => [x - q, x + q, 0, h, z - q, z + q, n];
const X0 = DX + RX0, X1 = DX + RX1;
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...PALMS.map((p) => pad(p[0], p[2], 7, 'kelapa')), ...[BR.x0 + 0.1, BR.x1 - 0.1].map((x) => pad(x, BR.z1 - 0.1, BR.top, 'tiang berugaq', 0.4)), pad(POSTP[0], POSTP[2], 1.1, 'tiang pancuran', 0.3),
  [X1 + WT, X1 + 10, -1, 8, RZ0 - 10, RZ1 + 10, 'outside E'], [X0 - 10, X0 - WT, -1, 8, RZ0 - 10, RZ1 + 10, 'outside W'], [X0, X1, -1, 8, RZ0 - 10, RZ0 - WT, 'outside N'], [X0, X1, -1, 8, RZ1 + WT, RZ1 + 10, 'outside S']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
