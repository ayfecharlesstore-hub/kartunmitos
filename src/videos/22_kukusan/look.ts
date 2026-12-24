// LOOK - "Jangan Memakai Kukusan di Kepala": the legend in sepia on the riverbank (golden), the morning kitchen (indoor, the fire and a
// window), the bright riverbank and yard (day).
import type {Tod} from '../../engine/look/look';
import {shotAt} from './stage';
import {KX} from './kukusanData';
export const TOD: [number, Tod][] = [[0, 'day'], [0.03, 'golden'], [7.03, 'indoor'], [28.83, 'day']];
export const INTERIOR = {shots: ['dapur'] as string[],
  centre: [KX, -0.6] as [number, number], pool: [KX + 0.2, 0.5, -0.9] as [number, number, number], lamp: [KX + 0.3, 2.35, 0.4] as [number, number, number],
  lampPt: [KX - 0.75, 0.9, -1.0] as [number, number, number], cool: [KX + 1.9, 1.5, 0.2] as [number, number, number], warm: [0, 40, 40] as [number, number, number], lampK: 0.55};
export const MOOD = (f: number) => (shotAt(f).name === 'dapur' ? 0.12 : 0);
export const STORE_FX = false;
