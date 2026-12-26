// LOOK - "Jangan Menjemur Baju Malam Hari": the legend in sepia; the yard by moonlight, darker at midnight; Awang's dark room with moonlight from the window; a bright day.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {DX, RZ0} from './jemurData';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['tidur', 'tengah'] as string[], lampK: 0.08, centre: [DX, 0.2] as [number, number], pool: [DX - 0.2, 0.4, -0.8] as [number, number, number], lamp: [DX - 0.9, 2.45, 2.2] as [number, number, number], lampPt: [DX - 1.5, 1.5, 0.2] as [number, number, number], cool: [DX + 0.6, 1.6, RZ0 + 0.7] as [number, number, number], warm: [DX, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'legenda' ? 0.12 : n === 'siang' ? 0 : n === 'thumb' ? 0.6 : n === 'jemur' ? 0.68 : n === 'tidur' || n === 'tengah' ? 0.85 : n === 'lendir' ? 0.76 : 0.82; };
export const STORE_FX = false;
