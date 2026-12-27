// LOOK - "Jangan Menduduki Batu Nisan": a golden afternoon at the village cemetery (the legend in sepia, a touch of dusk), a clear
// morning for the nyekar, the golden afternoon again at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
export const TOD: [number, Tod][] = [[0, 'golden'], [65.17, 'day'], [73.43, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number],
  lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'legenda' ? 0.3 : 0);
export const STORE_FX = false;
