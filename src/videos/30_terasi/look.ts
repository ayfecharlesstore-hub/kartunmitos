// LOOK - "Jangan Membakar Terasi Malam Jumat": the legend in sepia; the night kitchen (one small lamp, the hearth, the lantern outside); the river village by night; a bright noon.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {DX, TUNGKU} from './terasiData';
export const TOD: [number, Tod][] = [[0, 'day']];
let CUR = 'malam';
export const INTERIOR = {shots: ['thumb', 'malam', 'dapur', 'siang'] as string[], get lampK() { return CUR === 'siang' ? 0.62 : 0.32; }, centre: [DX, 0.2] as [number, number], pool: [DX - 0.7, 0.4, -0.7] as [number, number, number], lamp: [DX - 0.6, 2.65, 2.4] as [number, number, number],
  get lampPt() { return (CUR === 'siang' ? [DX + 0.4, 1.9, 0.7] : [DX + TUNGKU.x + 0.35, 1.05, TUNGKU.z + 0.65]) as [number, number, number]; }, get cool() { return (CUR === 'siang' ? [DX + 0.2, 2.1, 3.4] : [DX, 40, 40]) as [number, number, number]; }, warm: [DX, 40, 40] as [number, number, number]};
export const MOOD = (f: number) => { const n = shotAt(f).name; CUR = n; return n === 'legenda' ? 0.08 : n === 'tetangga' ? 0.6 : n === 'thumb' ? 0.36 : n === 'siang' ? 0 : 0.42; };
export const STORE_FX = false;
