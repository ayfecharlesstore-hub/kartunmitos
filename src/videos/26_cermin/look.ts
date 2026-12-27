// LOOK - "Jangan Bercermin Saat Hujan": the yard under grey rain; Laila's room with the lamp on, dark when the power goes, the torch, the lamp back; the same room in sepia
// (the legend), on another rainy day, and on a bright morning.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {DX} from './cerminData';
import {PADAM, NYALA} from './waktu';
export const TOD: [number, Tod][] = [[0, 'day']];
const cl = (x: number) => Math.min(1, Math.max(0, x));
/** 1 = the lamp is on (it blinks twice before the power goes) */
export const lampuAt = (t: number) => t < PADAM ? 1 : t < PADAM + 0.07 ? 0.25 : t < PADAM + 0.14 ? 0.8 : t < NYALA ? 0 : t < NYALA + 0.08 ? 0.5 : t < NYALA + 0.16 ? 0.1 : 1;
let CUR = 0;
export const INTERIOR = {shots: ['thumb', 'legenda', 'kamar', 'akhir', 'pagi'] as string[], get lampK() { return 0.6 * lampuAt(CUR); }, centre: [DX, 0.4] as [number, number], pool: [DX, 0.5, -0.6] as [number, number, number], lamp: [DX + 0.2, 2.6, 2.4] as [number, number, number], lampPt: [DX, 1.9, 1.0] as [number, number, number], cool: [DX + 1.7, 1.5, -0.9] as [number, number, number], warm: [DX, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name, t = f / 30; CUR = t; if (n === 'thumb') return 0.08; if (n === 'legenda') return 0.06; if (n === 'luar') return 0.16; if (n === 'akhir') return 0.1; if (n === 'pagi') return 0;
  return 0.08 + 0.6 * (1 - cl(lampuAt(t))); };
export const STORE_FX = false;
