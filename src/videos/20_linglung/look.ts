// LOOK - "Jangan Tidur Saat Matahari Terbenam": a golden late afternoon in the ruang tamu (sore), dusk falling (senja: the engine's
// night mood ramps in), a lamp-lit evening (malam, nanti). One room (10_bantal's), so INTERIOR is fixed.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
export const TOD: [number, Tod][] = [[0, 'golden'], [37.2, 'indoor']];
export const INTERIOR = {shots: ['thumb', 'sore', 'senja', 'malam', 'nanti'] as string[], centre: [0.2, 0.0] as [number, number], pool: [0.0, 0.4, -0.8] as [number, number, number],
  lamp: [0.2, 2.1, 0.6] as [number, number, number], lampPt: [0.2, 1.9, 0.8] as [number, number, number], cool: [2.6, 1.6, 2.1] as [number, number, number], warm: [-1.2, 2.2, -1.6] as [number, number, number]};
export const MOOD = (f: number) => { const s = shotAt(f).name, t = f / 30; return s === 'thumb' ? 0.12 : s === 'sore' ? 0 : s === 'senja' ? Math.min(0.45, Math.max(0, (t - 32.4) / 3.0 * 0.45)) : 0.45; };
export const STORE_FX = false;
