// LOOK - "Jangan Menunjuk Kuburan": golden late afternoon at the makam that slowly sinks toward dusk (sore), a clear morning in the yard
// (pagi, pagi2; the flashback is sepia via the stage extra), and a fresh golden dusk at the end (akhir).
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.pagi, 'day'], [R.akhir, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 3, 0] as [number, number, number], warm: [0, 3, 0] as [number, number, number]};
export const MOOD = (f: number) => {
  const n = shotAt(f).name, t = f / 30;
  if (n === 'thumb') return 0.2;
  if (n === 'sore') return 0.06 + 0.18 * Math.min(1, t / R.pagi);
  if (n === 'akhir') return 0.2;
  return 0;
};
export const STORE_FX = false;
