// LOOK - "Jangan Bangun Kesiangan": the blue light of subuh (mood ~0.6: the yard, the market under its bulbs, the bedroom by its lamp),
// broad day for "kesiangan" (telat, the empty market, the teras), and a sunrise over the market (pasar2: the mood lifts as the sun comes up).
import type {Tod} from '../../engine/look/look';
import {stage, shotAt} from './stage';
import {KX, RINA_BED} from './rezekiData';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: ['kamar', 'telat', 'alarm'] as string[], centre: [KX, 0.4] as [number, number], pool: [RINA_BED[0], 0.45, RINA_BED[2] + 0.5] as [number, number, number],
  lamp: [80.33, 1.9, -1.1] as [number, number, number], lampPt: [80.33, 0.95, -1.3] as [number, number, number],
  cool: [81.1, 1.6, -2.4] as [number, number, number], warm: [80, 40, 40] as [number, number, number]}   // the engine's warm interior fill is parked far away: subuh stays blue, Rina's own lamp lights the bed;
const MC = new Map<number, number>();
export const MOOD = (f: number) => { let m = MC.get(f); if (m === undefined) { m = shotAt(f).name === 'thumb' ? 0 : Math.min(1, stage(f).fx.mood * 1.35); /* the light needs ~0.8+ to read as blue dawn */ MC.set(f, m); } return m; };
export const STORE_FX = false;
