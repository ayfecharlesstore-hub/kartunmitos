// SOLIDS for the checkers - the school, the flag pole, trees, the tent, the fence, the tripod; the old studio; the bedrooms.
import {fotoSolids, type Box} from './fotoData';
export const SOLIDS: Box[] = fotoSolids();
import {TRIPOD} from './fotoData';
// the tripod's thin legs are not in SOLIDS' small box; a camera passing within ~0.6 m of them fills the frame with a dark blurred leg
// (final_check FLICKER at 9.67 s and 36.03 s on the first render), so the camera gets a padded box
export const CAM_SOLIDS: Box[] = [...SOLIDS, [TRIPOD[0] - 0.6, TRIPOD[0] + 0.6, 0, 1.7, TRIPOD[2] - 0.6, TRIPOD[2] + 0.6, 'tripod kamera (kamera)'] as Box];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.5);
// lying people (the heap 26.5-29.8 s, Pak Darto 35.8-45.9 s and the thumbnail) are drawn rolled flat; the checkers still put their
// heads at standing height, so occlusion / overlap reports on them in those frames are checked in stills, not real
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'thumb0', kind: 'OCCL', why: 'Pak Darto lies flat in front of the kids (thumbnail); the checker stands him up - frame 0 checked'},
  {key: 'halaman', kind: 'LOGIC', why: 'PP bayusmp/dimas f794-915 only: the three friends tumble into one heap on the grass by design ("jatuh bertumpuk"); stills f800/f820 checked'},
];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
