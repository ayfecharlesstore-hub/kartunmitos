// SOLIDS for the checkers - the row of houses, the guava tree, the bale-bale.
import {halamanSolids, PJ, BL, BLW, BLD, BLH, BIDUK, type Box} from './data';
import {kampungSolids} from '../24_merah/merahData';
const G = kampungSolids().filter((b) => b[6] !== 'tiang gawang' || true);
export const SOLIDS: Box[] = [...G, ...halamanSolids(), [BIDUK[0] - 1.3, BIDUK[0] + 1.3, 0, 0.8, BIDUK[2] - 0.45, BIDUK[2] + 0.45, 'biduk']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['atap', 'lego-lego', 'anak tangga', 'rumah lantai', 'bale'].includes(b[6]));
export const CAM_SOLIDS: Box[] = [...SOLIDS, [PJ[0] - 1.7, PJ[0] + 1.9, 0, 3.2, PJ[2] - 1.5, PJ[2] + 1.75, 'tajuk (kamera)']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'jalan12', kind: 'FLOOR', why: 'he jumps for the kite'}, {key: 'jalan13~', kind: 'FLOOR', why: 'he jumps for the kite'}];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
void BL; void BLW; void BLD; void BLH;
