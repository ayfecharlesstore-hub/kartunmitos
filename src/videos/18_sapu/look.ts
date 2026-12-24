// LOOK - "Kalau Menyapu Tidak Bersih": the legend in sepia (golden), a golden afternoon in the ruang tamu, the night bedroom by its
// bedside lamp (indoor, the engine's night mood), the dream wedding in bright day light, a bright morning, a golden afternoon at the end.
// INTERIOR follows the room of the current frame.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
import {KX, KBED, KNIGHT} from './sapuData';
let CUR = 0;
const kamar = () => { const s = shotAt(CUR).name; return s === 'kamar' || s === 'bangun'; };
const NX = (KNIGHT.x0 + KNIGHT.x1) / 2;
export const TOD: [number, Tod][] = [[0, 'golden'], [27.6, 'indoor'], [31.95, 'day'], [40.1, 'indoor'], [43.1, 'day'], [76.3, 'golden']];
export const INTERIOR = {shots: ['thumb', 'legenda', 'ruang', 'kamar', 'bangun', 'pagi', 'akhir'] as string[],
  get centre(): [number, number] { return kamar() ? [KX - 0.3, 0.2] : [0.0, -1.2]; },
  get pool(): [number, number, number] { return kamar() ? [KX - 0.5, 0.45, -1.1] : [0.0, 0.4, -1.4]; },
  get lamp(): [number, number, number] { return kamar() ? [NX, 1.9, -1.2] : [0.5, 2.2, -1.2]; },
  get lampPt(): [number, number, number] { return kamar() ? [NX - 0.2, 0.95, -1.1] : [0.5, 1.9, -1.0]; },
  get cool(): [number, number, number] { return kamar() ? [KX - 0.6, 1.6, -2.4] : [2.6, 1.6, 2.1]; },
  get warm(): [number, number, number] { return kamar() ? [KX, 40, 40] : [-1.2, 2.2, -2.4]; }};
export const MOOD = (f: number) => { CUR = f; const s = shotAt(f).name; return s === 'kamar' || s === 'bangun' ? 1 : s === 'legenda' ? 0.3 : s === 'akhir' ? 0.2 : 0; };
export const STORE_FX = false;
void KBED;
