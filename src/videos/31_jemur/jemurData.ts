// DATA - "Jangan Menjemur Baju Malam Hari, Nanti Kena Ludah Setan": the yard of a Malay stilt house in Siak (the 24_merah row, repainted) with a clothes line of its own,
// a bush at the end of the line, a billy goat tied to a stake; the same yard further east for the sepia legend; Awang's bedroom far away at x DX (its window looks on the shirt).
import {RUMAH, OPSI, HX, F0, PORCH, stairY} from '../24_merah/merahData';
export {HX, F0, PORCH, stairY};
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
OPSI.jemuran = false; OPSI.lapangan = false;
/** called by set.tsx after every kit has been imported (26_cermin paints the same houses for its own story) */
export const catRumah = () => { Object.assign(RUMAH[0], {wall: '#4fb0d8', trim: '#fff4d6', roof: '#b8492e', door: '#f0a020'}); Object.assign(RUMAH[1], {wall: '#f2b84a'}); Object.assign(RUMAH[2], {wall: '#e88a6a', trim: '#fff4d6'}); Object.assign(RUMAH[4], {wall: '#d8a868'}); };
// ---- the clothes line ----
export const TY = 1.42, ZT = 2.9, TIANG: [number, number] = [HX + 2.5, HX + 5.95];           // height of the rope, its z, the two posts
export const BAJU: V3 = [HX + 3.75, TY, ZT + 0.02], BW = 1.06, BH = 0.806;                    // the shirt: the middle of its top edge, width with the sleeves, height
export const LENGAN: V3 = [BAJU[0] + 0.43 * BW, TY - 0.4 * BH, ZT + 0.02];                    // the tip of the right sleeve at rest
export const SEMAK: V3 = [HX + 5.12, 0, ZT - 0.02];                                           // the bush the goat hides behind
export const KAMBING_J: V3 = [HX + 5.02, 0, ZT - 0.32];                                       // the goat behind the bush, its mouth at the sleeve
export const PASAK: V3 = [HX + 7.2, 0, 3.15], KAMBING_M: V3 = [HX + 6.42, 0, 3.05];          // the stake; the goat grazing beside it
export const EMBER: V3 = [HX + 1.42, 0, 3.02];
// ---- where people stand ----
export const A_CUCI: V3 = [HX + 2.02, 0, 3.22], A_JEMUR: V3 = [HX + 2.9, 0, 3.24], A_BICARA: V3 = [HX + 2.86, 0, 3.46], N_TEGUR: V3 = [HX + 1.86, 0, 3.52];
export const A_LIHAT: V3 = [HX + 3.06, 0, 3.42], A_PANIK: V3 = [HX + 2.7, 0, 3.75], A_SEMBUNYI: V3 = [HX + 1.62, 0, 3.42], N_SENTER: V3 = [HX + 2.34, 0, 3.4], A_DENGAR: V3 = [HX + 1.30, 0, 3.52];
export const A_SIANG: V3 = [HX + 2.86, 0, 3.24], N_SIANG: V3 = [HX + 2.1, 0, 3.2], KAMBING_S: V3 = [HX + 4.14, 0, 3.62];
// ---- the legend (sepia) ----
export const LX = 10.2, L_BAJU: V3 = [LX + 3.75, TY, ZT + 0.02], L_BUJANG: V3 = [LX + 2.86, 0, 3.3], L_DATUK: V3 = [LX + 1.5, 0, 3.4], L_SETAN: V3 = [LX + 4.42, 0.86, ZT - 0.12];
// ---- Awang's bedroom ----
export const DX = 60, RX0 = -2.3, RX1 = 2.3, RZ0 = -1.75, RZ1 = 6.4, CEIL = 4.2, WT = 0.1;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const JN = {x0: 0.02, x1: 1.16, y0: 0.98, y1: 1.98}, KASUR = {x0: -1.05, x1: 0.98, z0: -1.7, z1: -0.74, h: 0.36};
export const TIDUR: V3 = DP(0.42, KASUR.h - 0.02, -1.16), DUDUK: V3 = DP(-0.28, 0.03, KASUR.z1 + 0.03), LARI_K: V3 = DP(-1.9, 0, 0.6);
export const BAJU_K: V3 = DP(0.72, 2.0, RZ0 - 1.15);                                         // the shirt seen through the window
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function halamanSolids(): Box[] { const o: Box[] = []; for (const X of [HX, LX]) { for (const e of [2.5, 5.95]) o.push(bx(X + e, ZT, 0.1, 0.1, TY + 0.1, 'tiang jemur')); } o.push(bx(SEMAK[0], SEMAK[2], 0.9, 0.42, 0.5, 'semak'), bx(PASAK[0], PASAK[2], 0.1, 0.1, 0.4, 'pasak'), bx(EMBER[0], EMBER[2], 0.34, 0.34, 0.2, 'ember')); return o; }
export function kamarSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1, J = JN, z0 = RZ0 - WT, K = KASUR; return [
  [X0 - WT, DX + J.x0, 0, CEIL, z0, RZ0, 'k wall L'], [DX + J.x0, DX + J.x1, 0, J.y0, z0, RZ0, 'k bawah jendela'], [DX + J.x0, DX + J.x1, J.y1, CEIL, z0, RZ0, 'k atas jendela'], [DX + J.x1, X1 + WT, 0, CEIL, z0, RZ0, 'k wall R'],
  [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'k wall front'], [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'k wall W'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'k wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, z0, RZ1 + WT, 'k ceiling'], [DX + K.x0, DX + K.x1, 0, K.h, K.z0, K.z1, 'kasur']]; }
