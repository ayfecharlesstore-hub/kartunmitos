// LOOK - "Pulang Sebelum Magrib": golden hour that sinks toward dusk through the afternoon take, deep night for the search,
// sepia for the legend, darkest after midnight, and a fresh golden sunset at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.malam, 'day'], [R.besok, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 3, 0] as [number, number, number], warm: [0, 3, 0] as [number, number, number]};
const AZAN = 19.68, END_SORE = 32.65;
export const MOOD = (f: number) => {
  const n = shotAt(f).name, t = f / 30;
  if (n === 'thumb') return 0.3;
  if (n === 'sore') return t < AZAN ? 0.04 + 0.1 * (t / AZAN) : 0.14 + 0.3 * Math.min(1, (t - AZAN) / (END_SORE - AZAN));
  if (n === 'malam') return 0.95;
  if (n === 'legenda') return 0.72;
  if (n === 'tengah') return 1;
  return 0.06;
};
export const STORE_FX = false;
