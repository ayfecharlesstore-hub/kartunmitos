// LOOK - "Jangan Foto Bertiga": the legend in a warm old studio (golden + sepia), graduation day in bright late-morning sun, the
// bedrooms in the same daylight.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [0.03, 'golden'], [6.42, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number],
  lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
