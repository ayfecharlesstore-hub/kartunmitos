// LOOK - "Jangan Membuka Payung": the legend in sepia (golden), the rainy afternoon in the ruang tamu (indoor, the ceiling lamp on,
// a cool grey daylight through the window and the door), the rainy teras at the end (overcast day, a little dusky).
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
let CUR = 0;
export const TOD: [number, Tod][] = [[0, 'indoor'], [0.03, 'golden'], [7.3, 'indoor'], [67.1, 'day']];
export const INTERIOR = {shots: ['thumb', 'legenda', 'rumah'] as string[],
  get centre(): [number, number] { return [0, -0.6]; },
  get pool(): [number, number, number] { return [0, 0.6, -0.9]; },
  get lamp(): [number, number, number] { return [0, 2.2, -0.9]; },
  get lampPt(): [number, number, number] { return [0, 1.4, -0.9]; },
  get cool(): [number, number, number] { return [-1.9, 1.5, -3.6]; },
  get warm(): [number, number, number] { return [0, 40, 40]; }};
export const MOOD = (f: number) => { CUR = f; const s = shotAt(f).name; return s === 'akhir' ? 0.25 : s === 'legenda' ? 0.2 : 0.3; };
export const STORE_FX = false;
void CUR;
