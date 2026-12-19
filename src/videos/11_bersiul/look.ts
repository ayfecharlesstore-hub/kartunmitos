// LOOK - "Jangan Bersiul Malam-Malam": one kampung night (the engine's night mood), the pos ronda under its bulb; the thumbnail too.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [-12.1, 1.35] as [number, number], pool: [-12.1, 0, 1.6] as [number, number, number],
  lamp: [-12.1, 2.1, 1.35] as [number, number, number], lampPt: [-12.1, 2.0, 1.4] as [number, number, number], cool: [-12.1, 2.2, 5.0] as [number, number, number], warm: [-12.1, 2.0, 1.6] as [number, number, number]};
/** night mood 0..1 */
export const MOOD = (_f: number) => 1;
export const STORE_FX = false;
