// LOOK - "Jangan Makan Sebelum Mandi": a sunny kampung yard (day), the warm inside of the bale, the legend in sepia.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {DX} from './mandiData';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['thumb', 'rumah'] as string[], lampK: 0.6, centre: [DX, 0.2] as [number, number], pool: [DX + 0.2, 0.5, 0] as [number, number, number], lamp: [DX + 0.2, 2.6, 2.6] as [number, number, number], lampPt: [DX, 1.9, 1.2] as [number, number, number], cool: [DX - 1.6, 1.5, -0.9] as [number, number, number], warm: [DX, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'thumb' ? 0.02 : n === 'legenda' ? 0.12 : n === 'rumah' ? 0.05 : 0; };
export const STORE_FX = false;
