// LOOK - "Warga Itu Memukul Panci Saat Gerhana Bulan": a kampung night under an eclipsed moon; the legend is sepia (stage extra).
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [R.kahyangan, 'golden'], [R.langit, 'day'], [R.pukul, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [2.6, 1.2] as [number, number], pool: [2.6, 0, 2.7] as [number, number, number],
  lamp: [2.6, 2.8, 2.0] as [number, number, number], lampPt: [2.6, 2.6, 1.6] as [number, number, number], cool: [2.6, 2.2, 5.0] as [number, number, number], warm: [2.6, 2.6, 1.4] as [number, number, number]};
const NIGHT: Record<string, number> = {gang: 1, balai: 1, kahyangan: 0, langit: 0.15, pukul: 1, lapangan: 0.9, kerupuk: 0.9};
/** night mood 0..1 per beat (the field brightens a little as the moon comes back) */
export const MOOD = (f: number) => NIGHT[shotAt(f).name] ?? 0;
/** engine v3: not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
