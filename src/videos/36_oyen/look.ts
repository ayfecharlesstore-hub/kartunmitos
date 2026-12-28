// LOOK - "Jangan Memandikan Kucing di Dalam Rumah": the legend in sepia; a sunny yard; the middle room, a little dim while the shutters are closed, bright once they open.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {JX} from './data';
import {BUKA} from './waktu';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['thumb', 'legenda', 'ruang'] as string[], lampK: 0.5, centre: [0, 0.4] as [number, number], pool: [0.0, 0.5, 0.4] as [number, number, number], lamp: [0.0, 2.7, 2.8] as [number, number, number], lampPt: [0, 1.9, 1.6] as [number, number, number], cool: [JX, 1.5, -1.4] as [number, number, number], warm: [0, 40, 40] as [number, number, number]};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** 0 = shutters closed .. 1 = open */
export const buka = (f: number) => sm((f / 30 - BUKA[0]) / (BUKA[1] - BUKA[0]));
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'legenda' ? 0.1 : n === 'ruang' ? 0.03 + 0.13 * (1 - buka(f)) : 0.02; };
export const STORE_FX = false;
