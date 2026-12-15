import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
export {TOTAL, shotAt};
export const CAST = ['udin', 'nenek', 'pakrt', 'narti', 'darto', 'tetangga1', 'tetangga2', 'tetangga3', 'ibu1', 'ibu2', 'ibu3', 'pemuda', 'gadis', 'bapak', 'kakek', 'peronda1', 'peronda2', 'anak1', 'anak2', 'anak3', 'bocah1', 'bocah2', 'kala'];
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: any[]; meters: any[]; things: any; clock: number; nStoryCars: number; fx: any};
export function stage(f: number): Stage {
  const who = CAST[Math.min(CAST.length - 1, Math.max(0, Math.round(f)))];
  const P: PersonP[] = [{who: who as any, p: who === 'kala' ? [-2, 0, 1.0] : [-2, 0, 5.6], act: 'idle', expr: 'happy', gaze: 'cam', lf: 40}];
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx: {moon: 1, kent: 0, ronda: true, leg: {place: 'kampung', puffs: [], kendi: true}, shutter: 0, clock: 10}};
}
