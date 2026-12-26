// LOOK - "Jangan Keluar Masuk Lewat Jendela": the legend in sepia; a golden afternoon on the river; the kitchen with its lamp, night falling, the lamp off (moonlight), on again; a bright morning.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {DX} from './jendelaData';
import {MALAM, PADAM, NYALA} from './waktu';
export const TOD: [number, Tod][] = [[0, 'day'], [R.sore, 'golden'], [R.dapur, 'day']];
const cl = (x: number) => Math.min(1, Math.max(0, x));
/** 1 = the lamp is on */
export const lampuAt = (t: number) => t < R.dapur ? 1 : t < PADAM ? 1 : t < PADAM + 0.1 ? 1 - (t - PADAM) / 0.1 : t < NYALA ? 0 : t < NYALA + 0.07 ? 0.6 : t < NYALA + 0.13 ? 0.25 : 1;
/** 0 = late afternoon, 1 = night outside the window */
export const malamAt = (t: number) => t < 0.02 ? 1 : cl((t - MALAM[0]) / (MALAM[1] - MALAM[0]));
let CUR = 0;
export const INTERIOR = {shots: ['thumb', 'dapur'] as string[], get lampK() { return 0.62 * lampuAt(CUR); }, centre: [DX, 0.2] as [number, number], pool: [DX + 0.1, 0.4, -0.6] as [number, number, number], lamp: [DX + 0.3, 2.65, 2.5] as [number, number, number], lampPt: [DX + 0.2, 1.9, 0.6] as [number, number, number], get cool() { return (lampuAt(CUR) < 0.3 ? [DX - 0.4, 1.0, 3.6] : [DX - 0.4, 1.3, -1.5]) as [number, number, number]; }, warm: [DX, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name, t = f / 30; CUR = t; if (n === 'thumb') return 0.1; if (n === 'legenda') return 0.08; if (n !== 'dapur') return 0; return 0.03 + 0.07 * malamAt(t) + 0.88 * (1 - cl(lampuAt(t))); };
export const STORE_FX = false;
