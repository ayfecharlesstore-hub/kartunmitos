// SOLIDS for the checkers - the classroom (08_cicak), the dining room and the teras. The camera alone also stays inside the rooms, off the
// teras posts / roof edge, and out of the yard fence.
import {kelasSolids} from '../08_cicak/cicakData';
import {malamSolids, terasSolids, DX, RX0, RX1, RZ0, RZ1, WT, CEIL, TX, T_Z0, T_Z1, YARD_Y, type Box} from './cekerData';
export const SOLIDS: Box[] = [...kelasSolids(), ...malamSolids(), ...terasSolids()] as Box[];
const X0 = DX + RX0, X1 = DX + RX1;
const CAM_X: Box[] = [
  [X1 + WT, X1 + 12, -1, 8, RZ0 - 12, RZ1 + 12, 'outside the dining room E'], [X0 - 12, X0 - WT, -1, 8, RZ0 - 12, RZ1 + 12, 'outside the dining room W'], [X0, X1, -1, 8, RZ0 - 12, RZ0 - WT, 'outside N'], [X0, X1, -1, 8, RZ1 + WT, RZ1 + 12, 'outside S'],
  [DX - 0.36, DX + 0.36, 1.95, CEIL, -1.3, -0.6, 'hanging lamp (padded)'], [TX - 2.95, TX - 2.15, -1, 2.7, T_Z1 - 0.5, T_Z1 + 0.25, 'post (padded)'], [TX + 2.15, TX + 2.95, -1, 2.7, T_Z1 - 0.5, T_Z1 + 0.25, 'post (padded)'],
  [TX - 4.5, TX + 4.5, 2.35, 3.4, T_Z0 - 1, T_Z1 + 1.1, 'teras roof'], [TX - 12, TX + 12, -2, YARD_Y + 0.1, T_Z1, 30, 'yard ground'],
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && !/ceil/.test(x[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
