// LOOK - "Jangan Tidur di Bawah Pohon Beringin": the legend in sepia at dusk, a hot bright midday on the alun-alun (and the next day),
// a golden afternoon at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
export const TOD: [number, Tod][] = [[0, 'golden'], [7.4, 'day'], [74.92, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number],
  lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'legenda' ? 0.3 : 0);
export const STORE_FX = false;
