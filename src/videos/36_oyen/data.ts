// DATA - "Jangan Memandikan Kucing di Dalam Rumah, Nanti Turun Hujan Lebat". The middle room (ruang tengah) of a Malay house in Peranap, Indragiri Hulu, Riau, around the origin
// (the camera on the +z side): a curtained doorway at the back left, a shuttered window at the back right, the washing basin in the middle of the floor.
// The yard is the 24_merah row, repainted (HX).
import {RUMAH, OPSI, HX} from '../24_merah/merahData';
export {HX};
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
OPSI.jemuran = false; OPSI.lapangan = false;
/** called by set.tsx after every kit has been imported */
export const catRumah = () => { Object.assign(RUMAH[0], {wall: '#c4acec', trim: '#fff6e0', roof: '#b8492e', door: '#18a08c'}); Object.assign(RUMAH[1], {wall: '#7fcfa8'}); Object.assign(RUMAH[2], {wall: '#ffd06a', trim: '#fff4d6'}); };
export const RX0 = -3.0, RX1 = 3.0, RZ0 = -2.3, RZ1 = 9.6, CEIL = 2.9, WT = 0.12;
export const JN = {x0: 0.62, x1: 1.82, y0: 0.86, y1: 2.1}, PT = {x0: -2.62, x1: -1.8, h: 1.98};      // the window, the curtained doorway
export const JX = (JN.x0 + JN.x1) / 2, PX = (PT.x0 + PT.x1) / 2;
export const BUFET = {x: -0.62, z: RZ0 + 0.27, w: 1.5, d: 0.44, h: 0.84};
// ---- the washing ----
export const BAS: V3 = [-0.12, 0, 1.0], BS = 1.32;                                    // the big basin (radius 0.305 * BS at the rim)
export const OYB: V3 = [BAS[0], 0.075, BAS[2]];                                      // Oyen sitting in it
export const OYL: V3 = [-1.52, 0, 1.16];                                             // Oyen on the floor, muddy
export const KOS: V3 = [-1.5, 0.0, -0.35];                                            // the small empty basin
export const M_B: V3 = [-0.8, 0, 1.12], M_PINTU: V3 = [PX, 0, RZ0 - 0.7];
export const A_AWAL: V3 = [3.4, 0, 0.1], A_T: V3 = [1.12, 0, 0.8], A_J: V3 = [JX - 0.62, 0, RZ0 + 0.42], A_N: V3 = [1.12, 0, 0.62];
// ---- the yard ----
export const YB: V3 = [HX + 3.15, 0, 2.82], YM: V3 = [HX + 2.42, 0, 2.94], YA: V3 = [HX + 4.98, 0, 2.7], YO: V3 = [HX + 4.05, 0, 3.1];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function ruangSolids(): Box[] { const z0 = RZ0 - WT, J = JN, P = PT; return [
  [RX0 - WT, P.x0, 0, CEIL, z0, RZ0, 'r wall L'], [P.x0, P.x1, P.h, CEIL, z0, RZ0, 'r lintel'], [P.x1, J.x0, 0, CEIL, z0, RZ0, 'r wall M'], [J.x0, J.x1, 0, J.y0, z0, RZ0, 'r bawah jendela'], [J.x0, J.x1, J.y1, CEIL, z0, RZ0, 'r atas jendela'], [J.x1, RX1 + WT, 0, CEIL, z0, RZ0, 'r wall R'],
  [RX0 - WT, RX1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'r wall front'], [RX0 - WT, RX0, 0, CEIL, RZ0, RZ1, 'r wall W'], [RX1, RX1 + WT, 0, CEIL, RZ0, RZ1, 'r wall E'], [RX0 - WT, RX1 + WT, CEIL, CEIL + 0.1, z0, RZ1 + WT, 'r ceiling'], bx(BUFET.x, BUFET.z, BUFET.w, BUFET.d, BUFET.h, 'bufet')]; }
