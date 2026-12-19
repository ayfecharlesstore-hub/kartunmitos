// LOOK - "Jangan Pakai Baju Hijau di Pantai Selatan": the legend at dusk (golden, a touch of night), the beach in bright midday sun.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
export const TOD: [number, Tod][] = [[0, 'golden'], [9.32, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number],
  lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'legenda' ? 0.35 : 0);
export const STORE_FX = false;
