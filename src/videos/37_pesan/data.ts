// DATA - "Jangan Lupa Menyampaikan Pesan Orang, Nanti Matanya Bengkak". A coastal Minang kampung in Padang Pariaman: the 24_merah row of stilt houses, repainted, with a gonjong (upswept ridge) on Rizal's house;
// the lane along z 4..6.7, the kids' field in front of it (z 8+), a guava tree with a bees' nest to the right of Rizal's house, a bale-bale (low wooden platform) to the left of its stairs.
import {RUMAH, OPSI, HX, F0, WH, PORCH} from '../24_merah/merahData';
export {HX, F0, WH, PORCH};
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
/** called by set.tsx after every kit has been imported */
export const catRumah = () => { Object.assign(OPSI, {jemuran: false, lapangan: false, pagarDepan: true, potTangga: false, sandal: false}); Object.assign(RUMAH[0], {wall: '#ff9a4a', trim: '#fff4d6', roof: '#7a4ab0', door: '#18a08c'}); Object.assign(RUMAH[1], {wall: '#5fc0a8'}); Object.assign(RUMAH[2], {wall: '#ffd05a', trim: '#fff4d6', roof: '#c04a34', door: '#2f7fc8'}); Object.assign(RUMAH[3], {wall: '#6ab8e8', trim: '#fff4d6', roof: '#d8563a', door: '#e8a02a'}); Object.assign(RUMAH[4], {wall: '#f08aa0', trim: '#fff4d6'}); };
// ---- the lane and the field ----
export const R_J: V3 = [0.72, 0, 5.3], N_J: V3 = [1.72, 0, 5.2];                       // Rizal and Etek Nur meeting on the lane
// ---- the yard ----
export const PJ: V3 = [HX + 4.0, 0, 2.1];                                             // the guava tree (trunk)
export const SARANG: V3 = [PJ[0] + 0.42, 1.62, PJ[2] + 1.2];                          // the nest: the middle of it, hanging at the front of the crown
export const PETIK: V3 = [PJ[0] - 1.11, 0.8, PJ[2] + 1.04];                           // the guava that he picks
export const R_P: V3 = [PJ[0] - 1.42, 0, PJ[2] + 1.0], R_PINTU: V3 = [HX + 0.5, 0, 3.5], R_LARI: V3 = [HX + 1.25, 0, 3.75];
export const BL: V3 = [HX - 2.1, 0, 3.3], BLW = 1.7, BLD = 0.82, BLH = 0.38;             // the bale-bale
export const R_B: V3 = [HX - 1.72, BLH, 3.34], A_B: V3 = [HX - 0.98, 0, 3.52], BAK: V3 = [HX - 1.42, BLH, 3.58];
// ---- the last scene ----
export const R_A: V3 = [HX + 0.1, 0, 4.3], A_A: V3 = [HX - 0.84, 0, 4.2];
// ---- the legend (sepia): another house of the row ----
export const LX = 10.2, L_ANAK: V3 = [LX - 0.42, 0, 5.2], L_TETUA: V3 = [LX + 0.46, 0, 5.1];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export const halamanSolids = (): Box[] => [bx(PJ[0], PJ[2], 0.3, 0.3, 1.9, 'batang jambu'), bx(PJ[0], PJ[2], 2.9, 2.5, 1.6, 'tajuk jambu', 1.5), bx(BL[0], BL[2], BLW, BLD, BLH - 0.01, 'bale')];
export const BIDUK: V3 = [-6.9, 0, 7.7];
