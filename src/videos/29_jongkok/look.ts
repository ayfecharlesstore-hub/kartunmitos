// LOOK - "Jangan Makan Sambil Jongkok": the legend in sepia, a bright noon over the sea, a fresh morning, the blue world under water.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], lampK: 0.6, centre: [500, 0] as [number, number], pool: [500, 0, 0] as [number, number, number], lamp: [500, 2.6, 2.4] as [number, number, number], lampPt: [500, 1.9, 1.2] as [number, number, number], cool: [500, 1.5, -0.9] as [number, number, number], warm: [500, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'legenda' ? 0.08 : n === 'laut' ? 0.16 : 0; };
export const STORE_FX = false;
