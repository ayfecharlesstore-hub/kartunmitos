// LOOK - "Kepiting di laci uang": a Javanese kampung lane; night beats use the blue mood + the warung's practical lamp pool.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.warung, 'golden'], [R.jam, 'day'], [R.nenek, 'golden'], [R.main, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [2.6, 1.2] as [number, number], pool: [2.6, 0, 2.7] as [number, number, number],
  lamp: [2.6, 2.8, 2.0] as [number, number, number], lampPt: [2.6, 2.6, 1.6] as [number, number, number], cool: [2.6, 2.2, 5.0] as [number, number, number], warm: [2.6, 2.6, 1.4] as [number, number, number]};
const NIGHT: Record<string, number> = {hook: 1, jam: 1, hitung: 1, hilang: 1, main: 0.85, jepit: 0.85, getar: 1, lari: 1, warung: 0.35, nenek: 0.3};
/** night mood 0..1 (0 = none), per beat */
export const MOOD = (f: number) => NIGHT[shotAt(f).name] ?? 0;
/** engine v3: not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
