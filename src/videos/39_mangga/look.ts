// LOOK - "Jangan Mengambil Buah di Kebun Orang": the legend in sepia; a bright noon at the garden; late afternoon at home and at Mang Dadang's; a bright morning at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 40, 40] as [number, number, number], lamp: [0, 40, 40] as [number, number, number], lampPt: [0, 40, 40] as [number, number, number], cool: [0, 40, 40] as [number, number, number], warm: [0, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'legenda' ? 0.12 : n === 'sore' || n === 'dadang' ? 0.14 : 0; };
export const STORE_FX = false;
