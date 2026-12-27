// LOOK - "Ayam Berkokok Tengah Malam": a kampung night (the floodlight is the one hard white light), then a bright morning.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.pagi, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [2.6, 1.2] as [number, number], pool: [2.6, 0, 2.7] as [number, number, number],
  lamp: [2.6, 2.8, 2.0] as [number, number, number], lampPt: [2.6, 2.6, 1.6] as [number, number, number], cool: [2.6, 2.2, 5.0] as [number, number, number], warm: [2.6, 2.6, 1.4] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'pagi' ? 0 : 0.92);
export const STORE_FX = false;
