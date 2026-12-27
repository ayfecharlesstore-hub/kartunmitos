// LOOK - "Jangan Duduk di Tangga Rumah": the legend in sepia; a golden late afternoon that sinks into a blue evening while Becce sleeps; a bright morning at the end.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {GELAP} from './waktu';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 40, 40] as [number, number, number], lamp: [0, 40, 40] as [number, number, number], lampPt: [0, 40, 40] as [number, number, number], cool: [0, 40, 40] as [number, number, number], warm: [0, 40, 40] as [number, number, number]};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** 0 = afternoon .. 1 = evening */
export const malam = (f: number) => { const n = shotAt(f).name; return n === 'thumb' ? 1 : n === 'sore' ? sm((f / 30 - GELAP[0]) / (GELAP[1] - GELAP[0])) : 0; };
export const MOOD = (f: number) => { const n = shotAt(f).name; return n === 'thumb' ? 0.62 : n === 'legenda' ? 0.12 : 0.86 * malam(f); };
export const STORE_FX = false;
