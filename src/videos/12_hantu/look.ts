// LOOK - "Kalau Ada Burung Hantu di Atap": blue moonlit nights (engine night mood) on the lane and in the attic; bright mornings/days.
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
const NIGHT = ['thumb', 'malam1', 'malam2', 'malam3', 'loteng'];
export const TOD: [number, Tod][] = [[0, 'golden'], [28.24, 'day'], [35.04, 'golden'], [50.42, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number], lamp: [0, 0, 0] as [number, number, number],
  lampPt: [0, 0, 0] as [number, number, number], cool: [0, 0, 0] as [number, number, number], warm: [0, 0, 0] as [number, number, number]};
export const MOOD = (f: number) => (NIGHT.includes(shotAt(f).name) ? (shotAt(f).name === 'loteng' ? 0.85 : 1) : 0);
export const STORE_FX = false;
