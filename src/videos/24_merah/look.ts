// LOOK - "Jangan Memakai Baju Merah Saat Hujan": the legend in sepia, a gloomy late afternoon that sinks as the clouds come in (yard, field), Paman's plank
// living room with the lamp on (grey rainy light through the window), an overcast afternoon, the same room on a dry, brighter day.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {DX} from './merahData';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['dalam', 'tamu'] as string[], lampK: 0.55, centre: [DX, 0.4] as [number, number], pool: [DX, 0.5, -0.4] as [number, number, number], lamp: [DX + 0.2, 2.6, 2.4] as [number, number, number], lampPt: [DX, 1.9, 1.2] as [number, number, number], cool: [DX + 1.1, 1.5, -0.9] as [number, number, number], warm: [DX, 40, 40] as [number, number, number]};
const cl = (x: number) => Math.min(1, Math.max(0, x));
export const MOOD = (f: number) => { const n = shotAt(f).name, t = f / 30; if (n === 'thumb') return 0.12; if (n === 'legenda') return 0.1; if (n === 'rumah') return 0.02 + 0.12 * cl((t - 7.2) / 3); if (n === 'lapangan') return 0.14 + 0.08 * cl((t - 26.5) / 3); if (n === 'dalam') return 0.12; if (n === 'akhir') return 0.12; return 0.04; };
export const STORE_FX = false;
