// SOLIDS for the checkers - the kitchen (walls, stove, table, shelf), the bank and yard (house, well, nangka tree, washing tub, log, river).
// The camera alone also keeps clear of the roof eaves, the tree canopy, the ceiling beams and never leaves the kitchen.
// Ucup steps ONTO the log on purpose; the legend boy and the crocodile stand at the water's edge.
import {dapurSolids, tepiSolids, HOUSE, NANGKA, SUMUR, KX, RX0, RX1, RZ0, RZ1, WT, CEIL, WATER_Y, BANK, type Box} from './kukusanData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
export const SOLIDS: Box[] = [...dapurSolids(), ...tepiSolids()];
const X0 = KX + RX0, X1 = KX + RX1;
const CAM_X: Box[] = [
  [X1 + WT, X1 + 14, -1, 8, RZ0 - 14, RZ1 + 14, 'outside the kitchen E'], [X0 - 14, X0 - WT, -1, 8, RZ0 - 14, RZ1 + 14, 'outside the kitchen W'],
  [X0, X1, -1, 8, RZ0 - 14, RZ0 - WT, 'outside the kitchen N'], [X0, X1, -1, 8, RZ1 + WT, RZ1 + 14, 'outside the kitchen S'], [X0, X1, CEIL - 0.2, CEIL, RZ0, RZ1, 'kitchen beams (padded)'],
  [HOUSE.x0 - 0.7, HOUSE.x1 + 0.7, 2.0, 4.2, HOUSE.z0 - 0.7, HOUSE.z1 + 0.8, 'house eaves (padded)'], [HOUSE.x0 - 0.2, HOUSE.x1 + 0.2, 0, 2.4, HOUSE.z0, HOUSE.z1 + 0.25, 'house (padded)'],
  b(NANGKA[0], NANGKA[2], 0.6, 0.6, 2.3, 'nangka trunk (padded)'), b(NANGKA[0], NANGKA[2], 2.0, 1.8, 3.2, 'nangka canopy', 2.35), b(SUMUR[0], SUMUR[2], 0.7, 0.7, 2.1, 'sumur posts (padded)'),
  [BANK, 11, -1, WATER_Y + 0.25, -40, 40, 'water'],
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && !/ceiling|^log$|river/.test(x[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'thumb0', kind: 'FGBLOCK', why: 'the thumbnail: Ucup IS the subject, placed in front of the crocodile box that frames the picture (checked in still f0)'},
  {key: 'sungai5', kind: 'FLOOR', why: 'he climbs onto the log (0.3 s), checked in still f1095'}, {key: 'sungai5~', kind: 'FLOOR', why: 'he climbs onto the log'},
  {key: 'sungai9', kind: 'FLOOR', why: 'he jumps off the log, checked in still f1265'}, {key: 'sungai9~', kind: 'FLOOR', why: 'he jumps off the log'},
  {key: 'sungai10', kind: 'FLOOR', why: 'he slips and falls into the mud pool, checked in still f1315'}, {key: 'sungai10~', kind: 'FLOOR', why: 'he slips'},
  {key: 'sungai23~', kind: 'FLOOR', why: 'he stands up out of the mud (0.5 s)'},
];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
