// LOOK - "Jangan Menggigit Kuku": the legend in sepia (golden), a bright morning and midday at the balai desa, the night bedroom by its
// bedside lamp (indoor, the engine's night mood), the birthday dream in bright day light, a bright morning on the teras, a golden
// afternoon at the end. INTERIOR follows the bedroom (18_sapu's KamarSinta).
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
import {KX, KNIGHT} from './kukuData';
let CUR = 0;
const NX = (KNIGHT.x0 + KNIGHT.x1) / 2;
export const TOD: [number, Tod][] = [[0, 'golden'], [7.5, 'day'], [31.83, 'indoor'], [34.03, 'day'], [41.53, 'indoor'], [44.9, 'day'], [74.5, 'golden']];
export const INTERIOR = {shots: ['kamar', 'bangun'] as string[],
  get centre(): [number, number] { return [KX - 0.3, 0.2]; },
  get pool(): [number, number, number] { return [KX - 0.5, 0.45, -1.1]; },
  get lamp(): [number, number, number] { return [NX, 1.9, -1.2]; },
  get lampPt(): [number, number, number] { return [NX - 0.2, 0.95, -1.1]; },
  get cool(): [number, number, number] { return [KX - 0.6, 1.6, -2.4]; },
  get warm(): [number, number, number] { return [KX, 40, 40]; }};
export const MOOD = (f: number) => { CUR = f; const s = shotAt(f).name; return s === 'kamar' || s === 'bangun' ? 1 : s === 'legenda' ? 0.3 : s === 'akhir' ? 0.15 : 0; };
export const STORE_FX = false;
void CUR;
