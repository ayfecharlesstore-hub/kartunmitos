// LOOK - "Jangan Menyebut Buaya di Sungai": the legend in sepia, a bright morning on the river that darkens a little while the back is in the water, a golden later day, a bright yard.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {MUNCUL, T} from './waktu';
export const TOD: [number, Tod][] = [[0, 'day'], [R.akhir, 'golden'], [R.rumah, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 40, 40] as [number, number, number], lamp: [0, 40, 40] as [number, number, number], lampPt: [0, 40, 40] as [number, number, number], cool: [0, 40, 40] as [number, number, number], warm: [0, 40, 40] as [number, number, number]};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** 0 = calm, 1 = the back is beside the boat */
export const tegang = (f: number) => { const t = f / 30; return shotAt(f).name !== 'sungai' ? 0 : sm((t - T.bua2E) / 0.9) * 0.45 * (1 - sm((t - T.duk) / 0.4)) + sm((t - MUNCUL[0]) / 0.8) * (1 - sm((t - T.tawa2 + 0.1) / 0.5)); };
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'thumb' ? 0.16 : n === 'legenda' ? 0.1 : 0.2 * tegang(f); };
export const STORE_FX = false;
