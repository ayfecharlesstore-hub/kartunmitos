// LOOK - "Jangan Duduk di Depan Pintu": a bright kampung day for every take (afternoon light), no night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3, 0] as [number, number, number], lampPt: [0, 3, 0] as [number, number, number], cool: [0, 3, 0] as [number, number, number], warm: [0, 3, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
