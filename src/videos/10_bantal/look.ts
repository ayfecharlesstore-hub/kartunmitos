// LOOK - "Jangan Duduk di Atas Bantal": a golden afternoon in the ruang tamu (sore), a blue night in Udin's bedroom (malam, the
// engine's night mood), a bright morning (pagi) and a warm lamp-lit evening (akhir: the ceiling lamp + the pink TV glow).
// INTERIOR follows the room of the current frame (the kamar is 09_rezeki's room at x 80).
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
let CUR = 0;
const kamar = () => shotAt(CUR).name === 'malam';
export const TOD: [number, Tod][] = [[0, 'golden'], [19.94, 'indoor'], [39.46, 'golden']];
export const INTERIOR = {shots: ['thumb', 'sore', 'malam', 'pagi', 'akhir'] as string[],
  get centre(): [number, number] { return kamar() ? [80, 0.4] : [0.2, 0.8]; },
  get pool(): [number, number, number] { return kamar() ? [79.5, 0.45, -0.5] : [0.1, 0.4, 0.9]; },
  get lamp(): [number, number, number] { return kamar() ? [80.33, 1.9, -1.1] : [0.2, 2.1, 0.6]; },
  get lampPt(): [number, number, number] { return kamar() ? [80.33, 0.95, -1.3] : [0.2, 1.9, 0.8]; },
  get cool(): [number, number, number] { return kamar() ? [81.1, 1.6, -2.4] : [2.6, 1.6, 2.1]; },
  get warm(): [number, number, number] { return kamar() ? [80, 40, 40] : [-1.2, 2.2, -1.6]; }};
export const MOOD = (f: number) => { CUR = f; const s = shotAt(f).name; return s === 'malam' ? 1 : s === 'akhir' ? 0.45 : 0; };
export const STORE_FX = false;
