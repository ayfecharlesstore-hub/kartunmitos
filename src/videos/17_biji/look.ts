// LOOK - "Jangan Menelan Biji Buah": the legend in sepia (golden), a bright midday on the teras, the night bedrooms by their bedside
// lamps (indoor, the engine's night mood), a golden afternoon at the end. INTERIOR follows the room of the current frame.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
import {KT, KU} from './bijiData';
let CUR = 0;
const ox = () => (shotAt(CUR).name === 'kamaruti' ? KU : KT);
export const TOD: [number, Tod][] = [[0, 'golden'], [6.17, 'day'], [27.66, 'indoor'], [65.27, 'golden']];
export const INTERIOR = {shots: ['kamar', 'kamaruti'] as string[],
  get centre(): [number, number] { return [ox(), 0.4]; },
  get pool(): [number, number, number] { return [ox() - 0.3, 0.45, -0.6]; },
  get lamp(): [number, number, number] { return [ox() + 0.4, 1.9, -1.1]; },
  get lampPt(): [number, number, number] { return [ox() + 0.4, 0.95, -1.2]; },
  get cool(): [number, number, number] { return [ox() + 0.95, 1.6, -2.4]; },
  get warm(): [number, number, number] { return [ox(), 40, 40]; }};
export const MOOD = (f: number) => { CUR = f; const s = shotAt(f).name; return s === 'kamar' || s === 'kamaruti' ? 1 : s === 'legenda' ? 0.3 : 0; };
export const STORE_FX = false;
