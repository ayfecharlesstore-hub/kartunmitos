// LOOK - "Jangan Menunjuk Pelangi": a bright after-rain afternoon in the sawah (legenda in sepia), the blue night of Joko's bedroom
// (09_rezeki's kamar at x 80, lit by the bedside lamp), the bright next morning in the same room, the same blue night for the flashback
// (tidur), a clear morning at the teras, the grey sky over the open field (sawah2) clearing as the kids go home.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
import {KX, RINA_BED} from '../09_rezeki/rezekiData';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['kamar', 'pagi', 'tidur', 'pagi2'] as string[], centre: [KX, 0.4] as [number, number], pool: [RINA_BED[0], 0.45, RINA_BED[2] + 0.5] as [number, number, number],
  lamp: [80.33, 1.9, -1.1] as [number, number, number], lampPt: [80.33, 0.95, -1.3] as [number, number, number],
  cool: [81.1, 1.6, -2.4] as [number, number, number], warm: [80, 40, 40] as [number, number, number]};
const NIGHT = new Set(['kamar', 'tidur']);
export const MOOD = (f: number) => (NIGHT.has(shotAt(f).name) ? 1 : 0);
export const STORE_FX = false;
