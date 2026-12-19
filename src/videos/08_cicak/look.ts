// LOOK - "Kejatuhan Cicak": a bright morning classroom (indoor light through the windows); the flashback is last night in
// Doni's room by the desk lamp (night mood + sepia).
import type {Tod} from '../../engine/look/look';
import {SHOT_START} from './timeline';
import {KX, KZ, K_LAMP} from './cicakData';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const INTERIOR = {shots: ['semalam'] as string[], centre: [KX, KZ] as [number, number], pool: [KX, 0.36, KZ - 0.2] as [number, number, number],
  lamp: [K_LAMP[0], K_LAMP[1] + 0.32, K_LAMP[2]] as [number, number, number], lampPt: [K_LAMP[0], K_LAMP[1] + 0.3, K_LAMP[2]] as [number, number, number],
  cool: [KX - 1.8, 2.0, KZ + 1.0] as [number, number, number], warm: [K_LAMP[0], K_LAMP[1] + 0.3, K_LAMP[2]] as [number, number, number]};
export const MOOD = (f: number) => (f >= SHOT_START.semalam && f < SHOT_START.nilai ? 1 : 0);
export const STORE_FX = false;
