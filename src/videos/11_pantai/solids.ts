// SOLIDS for the checkers - the bus, the lifeguard tower, the flag pole, the warung (counter, back wall, awning).
import {pantaiSolids, type Box} from './pantaiData';
export const SOLIDS: Box[] = pantaiSolids();
export const CAM_SOLIDS: Box[] = [...SOLIDS, [-20, 40, -2, -0.15, -200, 0, 'laut (kamera jangan di bawah air)'] as Box];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.5);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
