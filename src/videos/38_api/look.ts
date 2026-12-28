// LOOK - "Jangan Main Api Malam Hari": the legend in sepia; the terrace by night: the bulb on, off (the brazier, the oil lamp and the moon are left), deep night, a calm night at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {PADAM} from './waktu';
export const TOD: [number, Tod][] = [[0, 'day']];
const cl = (x: number) => Math.min(1, Math.max(0, x));
/** 1 = the bulb is on (it blinks once before the power goes) */
export const lampuAt = (f: number) => { const n = shotAt(f).name, t = f / 30; if (n === 'akhir') return 1; if (n !== 'teras') return 0; return t < PADAM ? 1 : t < PADAM + 0.07 ? 0.3 : t < PADAM + 0.14 ? 0.85 : cl(1 - (t - PADAM - 0.14) / 0.1); };
let CUR = 0;
export const INTERIOR = {shots: ['thumb', 'legenda', 'teras', 'sadar', 'kilas', 'nasihat', 'akhir'] as string[], get lampK() { return 0.34 + 0.24 * CUR; }, centre: [0, 0.4] as [number, number], pool: [0.0, 0.5, 0.6] as [number, number, number], lamp: [0.1, 2.75, 3.0] as [number, number, number],
  get lampPt() { return (CUR > 0.5 ? [0.3, 1.95, 1.3] : [-0.9, 1.1, 1.5]) as [number, number, number]; }, cool: [-2.4, 1.9, 0.6] as [number, number, number], warm: [0, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name, l = lampuAt(f); CUR = n === 'legenda' ? 1 : l; return n === 'legenda' ? 0.1 : n === 'thumb' ? 0.3 : n === 'teras' ? 0.16 + 0.38 * (1 - l) : n === 'akhir' ? 0.22 : n === 'kilas' ? 0.5 : n === 'sadar' ? 0.6 : 0.54; };
export const STORE_FX = false;
