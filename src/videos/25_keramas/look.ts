// LOOK - "Jangan Keramas Saat Jumat Kliwon": the legend in sepia at dusk, a warm late afternoon in the yard, the golden hour on the pavilion, a clear morning.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0, 'day'], [1 / 30, 'golden'], [246 / 30, 'day'], [2052 / 30, 'golden'], [2265 / 30, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number],
  lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'legenda' ? 0.26 : 0);
export const STORE_FX = false;
