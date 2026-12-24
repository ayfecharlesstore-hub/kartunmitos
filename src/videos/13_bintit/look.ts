// LOOK - "Jangan Mengintip Orang Mandi": bright school mornings inside Tono's house (pagi, besok, akhir), the bright puskesmas room
// (x 40), and a golden afternoon in the kampung for the marbles flashback (kelereng). INTERIOR follows the room of the current frame.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
let CUR = 0;
const pusk = () => shotAt(CUR).name === 'puskesmas';
export const TOD: [number, Tod][] = [[0, 'indoor'], [54.76, 'golden'], [60.5, 'indoor']];
export const INTERIOR = {shots: ['thumb', 'pagi', 'besok', 'puskesmas', 'akhir'] as string[],
  get centre(): [number, number] { return pusk() ? [40, 0.4] : [0.2, 0.0]; },
  get pool(): [number, number, number] { return pusk() ? [40, 0.4, -0.3] : [0.0, 0.4, -1.4]; },
  get lamp(): [number, number, number] { return pusk() ? [40, 2.4, 0.4] : [0.4, 2.1, 0.6]; },
  get lampPt(): [number, number, number] { return pusk() ? [40, 2.2, 0.4] : [0.4, 1.9, 0.6]; },
  get cool(): [number, number, number] { return pusk() ? [37.2, 1.6, 0.5] : [-3.0, 1.5, -0.6]; },
  get warm(): [number, number, number] { return pusk() ? [42, 2.2, 2.0] : [3.0, 1.8, 2.0]; }};
export const MOOD = (f: number) => { CUR = f; return 0; };
export const STORE_FX = false;
