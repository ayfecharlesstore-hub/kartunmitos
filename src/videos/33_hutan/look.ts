// LOOK - "Jangan Memanggil Nama di Hutan": the legend in sepia; a dim green forest in the late afternoon, darker while the voice answers; a golden afternoon at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number], lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
const cl = (x: number) => Math.min(1, Math.max(0, x));
export const MOOD = (f: number) => { const n = shotAt(f).name, t = f / 30; if (n === 'thumb') return 0.34; if (n === 'legenda') return 0.12; if (n === 'sore') return 0.02; return 0.24 + 0.2 * cl((t - 35.2) / 1.6) * (1 - cl((t - 57.2) / 1.2)); };
export const STORE_FX = false;
