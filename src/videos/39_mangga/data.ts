// DATA - "Jangan Mengambil Buah di Kebun Orang, Nanti Perutnya Bengkak". A Sundanese kampung in Lebak, Banten: the 27_mandi yard (thatched woven houses, stilted leuit), re-used, with Mang Dadang's mango garden behind a bamboo fence.
//   x 0     Abah Sarta's house        x 4..11.9  the garden (fence at z FZ)        x MX  Mang Dadang's house
import {BALE, BH, LUMBUNG, BANANAS, GENANG, PALMS} from '../27_mandi/mandiData';
export {BH};
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const MX = 21.5;
/** called by set.tsx and solids.ts before the yard is built */
let SIAP = false;
export const catKampung = () => { if (SIAP) return; SIAP = true; GENANG[2] = -70; Object.assign(BALE[0], {wall: '#ffd489'}); Object.assign(BALE[4], {z: -4.4, wall: '#a8dcc8'}); LUMBUNG[0] = [2.9, 0, -7.4]; LUMBUNG[4] = [12.2, 0, -6.6]; LUMBUNG[5] = [17.2, 0, -6.0]; BANANAS[2] = [3.0, 0, -3.4]; PALMS[7] = [3.4, 0, -11.5]; };
// ---- the garden ----
export const FZ = -0.75, FH = 0.74, FX0 = 3.9, FX1 = 11.9;                              // the fence: its line, height, ends
export type PohonP = {p: V3; k: number};
export const POHON: PohonP[] = [{p: [8.25, 0, -2.35], k: 1}, {p: [11.0, 0, -2.9], k: 0.95}, {p: [5.1, 0, -3.2], k: 0.9}];
export const DX0 = 7.05;                                                              // he sits here on the fence
export const DAHAN: V3[] = [[8.2, 1.75, -2.2], [7.75, 2.2, -1.35], [7.2, 2.36, -0.72], [6.7, 2.36, -0.56], [6.25, 2.26, -0.5]];   // the low branch over the fence
/** the five mangoes he takes, in this order (centre), all on the side of his right hand, then two that stay; TANGKAP = where he catches them */
export const BUAH5: V3[] = [[DX0 + 0.42, 1.5, -0.42], [DX0 + 0.68, 1.68, -0.44], [DX0 + 0.36, 1.88, -0.44], [DX0 + 0.92, 1.56, -0.42], [DX0 + 0.6, 2.0, -0.46], [DX0 - 0.46, 1.64, -0.42], [DX0 - 0.2, 1.98, -0.44]];
export const TANGKAP: V3 = [DX0 + 0.34, 0.96, -0.42];
export const DUDUK: V3 = [DX0, FH - 0.34, FZ + 0.15];                                   // seated: hips on the top rail
export const U0: V3 = [6.5, 0, 0.5], A0: V3 = [5.42, 0, 0.34], U_P: V3 = [DX0, 0, -0.36], A_PERGI: V3 = [1.9, 0, 0.1];
export const BIJI: V3[] = [[7.32, 0, -0.32], [7.5, 0, -0.2], [7.2, 0, -0.1], [7.42, 0, -0.02], [7.02, 0, -0.2]];
// ---- the legend: the other end of the fence ----
export const L_A: V3 = [9.72, 0, 0.5], L_T: V3 = [10.78, 0, 0.34];
// ---- home ----
export const U_S: V3 = [0.42, 0, 1.0], A_S: V3 = [-0.62, BH, -2.12];
// ---- Mang Dadang's yard ----
export const U_D: V3 = [MX - 0.55, 0, 1.0], M_D: V3 = [MX + 0.52, 0, 0.84], U_LARI: V3 = [MX - 3.3, 0, 1.0], KRJ: V3 = [MX + 0.16, 0, 1.46];
// ---- the last scene: at the fence again ----
export const U_A: V3 = [6.55, 0, 0.5], M_A: V3 = [7.74, 0, 0.34], KRJ_A: V3 = [7.23, 0, 0.84];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export const kebunSolids = (): Box[] => [[FX0, FX1, 0, FH, FZ - 0.05, FZ + 0.05, 'pagar'], [FX0 - 0.05, FX0 + 0.05, 0, FH, -4.4, FZ, 'pagar W'], [FX1 - 0.05, FX1 + 0.05, 0, FH, -4.4, FZ, 'pagar E'], ...POHON.flatMap(({p, k}) => [bx(p[0], p[2], 0.34, 0.34, 2.0, 'batang mangga'), bx(p[0], p[2], 2.8 * k, 2.4 * k, 2.4 * k, 'tajuk mangga', 2.1 * k)])];
