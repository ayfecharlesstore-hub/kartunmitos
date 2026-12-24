// LOOK - "Jangan Menabrak Kucing": the legend in sepia (golden), a golden afternoon in the lane, a bright next morning and day for the
// mishaps, golden afternoons for the ending. No interiors.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.sandal, 'day'], [R.akhir, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [2.6, 1.2] as [number, number], pool: [2.6, 0, 2.7] as [number, number, number],
  lamp: [2.6, 2.8, 2.0] as [number, number, number], lampPt: [2.6, 2.6, 1.6] as [number, number, number], cool: [2.6, 2.2, 5.0] as [number, number, number], warm: [2.6, 2.6, 1.4] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'legenda' ? 0.15 : 0);
export const STORE_FX = false;
