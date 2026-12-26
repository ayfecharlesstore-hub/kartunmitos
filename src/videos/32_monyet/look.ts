// LOOK - "Jangan Bertengkar, Nanti Jadi Monyet": the legend in sepia on a teras; the dining room at noon, sun from the garden window.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {JX} from './monyetData';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['thumb', 'meja', 'siang'] as string[], lampK: 0.42, centre: [0, 0.2] as [number, number], pool: [0.1, 0.5, -0.5] as [number, number, number], lamp: [0.1, 2.65, 2.6] as [number, number, number], lampPt: [0, 1.9, 1.0] as [number, number, number], cool: [JX, 1.5, -1.5] as [number, number, number], warm: [0, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'legenda' ? 0.1 : 0.03; };
export const STORE_FX = false;
