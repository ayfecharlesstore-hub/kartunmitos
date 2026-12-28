// LOOK - "Jangan Makan Ceker Ayam": the legend in sepia on the teras (golden), the dining room at night (indoor, the hanging lamp), the bright
// classroom (indoor daylight, as 08_cicak), the golden afternoon on the teras.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
import {DX} from './cekerData';
export const TOD: [number, Tod][] = [[0, 'indoor'], [0.03, 'golden'], [6.9, 'indoor'], [71.33, 'golden']];
export const INTERIOR = {shots: ['thumb', 'malam'] as string[],
  centre: [DX, -0.6] as [number, number], pool: [DX, 0.5, -1.0] as [number, number, number], lamp: [DX, 2.3, 0.3] as [number, number, number],
  lampPt: [DX, 1.75, -0.3] as [number, number, number], cool: [DX, 40, 40] as [number, number, number], warm: [0, 40, 40] as [number, number, number], lampK: 0.55};
export const MOOD = (f: number) => { const s = shotAt(f).name; return s === 'malam' ? 0.08 : s === 'thumb' ? 0.03 : 0; };
export const STORE_FX = false;
