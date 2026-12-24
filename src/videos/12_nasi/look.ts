// LOOK - "Makan Harus Habis": a bright midday in the dapur (legenda in sepia, siang, akhir), the blue night of Raka's bedroom
// (09_rezeki's kamar at x 80), the dark kitchen at night lit only by Kak Sari's phone until Nenek switches the lamp on, and the hot
// sun -> rain over the sawah (not an interior). INTERIOR follows the room of the current frame; lampK switches the lamp.
import type {Tod} from '../../engine/look/look';
import {shotAt, lampAt} from './stage';
let CUR = 0;
const kamar = () => shotAt(CUR).name === 'kamar';
export const TOD: [number, Tod][] = [[0, 'indoor'], [45.2, 'day'], [49.15, 'indoor']];
export const INTERIOR = {shots: ['thumb', 'legenda', 'siang', 'kamar', 'dapur', 'dapur2', 'akhir'] as string[],
  get centre(): [number, number] { return kamar() ? [80, 0.4] : [0.0, 0.2]; },
  get pool(): [number, number, number] { return kamar() ? [79.5, 0.45, -0.5] : [0.0, 0.7, -0.6]; },
  get lamp(): [number, number, number] { return kamar() ? [80.33, 1.9, -1.1] : [0.0, 2.3, 0.3]; },
  get lampPt(): [number, number, number] { return kamar() ? [80.33, 0.95, -1.3] : [0.0, 1.95, -0.95]; },
  get cool(): [number, number, number] { return kamar() ? [81.1, 1.6, -2.4] : [-1.6, 1.9, -3.0]; },
  get warm(): [number, number, number] { return kamar() ? [80, 40, 40] : [1.5, 2.2, 2.0]; },
  get lampK(): number { const s = shotAt(CUR).name; return s === 'kamar' ? 0.5 : (s === 'dapur' || s === 'dapur2') ? lampAt(CUR / 30) : 1; }};
export const MOOD = (f: number) => { CUR = f; const s = shotAt(f).name;
  if (s === 'kamar') return 1;
  if (s === 'dapur' || s === 'dapur2') return 1 - 0.45 * lampAt(f / 30);
  return 0; };
export const STORE_FX = false;
