// SOLIDS for the checkers - the kampung yard (27_mandi) and the mango garden.
import {catKampung, kebunSolids, KRJ, type Box} from './data';
import {yardSolids} from '../27_mandi/mandiData';
catKampung();
export const SOLIDS: Box[] = [...yardSolids(), ...kebunSolids(), [KRJ[0] - 0.26, KRJ[0] + 0.26, 0, 0.3, KRJ[2] - 0.2, KRJ[2] + 0.2, 'keranjang']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['atap', 'teras bale', 'pagar'].includes(b[6]));
export const CAM_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [...['kebun11', 'kebun11~'].map((key) => ({key, kind: 'FLOOR', why: 'he jumps up on the fence'})), ...['dadang5', 'dadang5~', 'dadang6~'].map((key) => ({key, kind: 'FLOOR', why: 'the gas lifts him into the air (his shadow stays on the ground)'}))];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
