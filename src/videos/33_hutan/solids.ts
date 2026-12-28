// SOLIDS for the checkers - the trunks, the bush, the rattan clump. The camera stays on the open side of the path (z > 0.9).
import {hutanSolids, CB1, type Box} from './hutanData';
export const SOLIDS: Box[] = hutanSolids();
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const CAM_SOLIDS: Box[] = [...SOLIDS, [CB1[0] - 0.1, 2.9, 2.1, 3.2, -0.8, 0.1, 'dahan']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
