// DATA - "Jangan Bertengkar, Nanti Jadi Monyet". One room: the dining room of a village house in Grobogan (around the origin; the camera on the +z side): the table with ONE banana,
// Tono's chair on the left (-x), Tini's on the right (+x), a window on the garden behind, on the right the door to the back of the house. The sepia legend is on 23_ceker's teras (TX).
import {TX} from '../23_ceker/cekerData';
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export {TX};
export const RX0 = -3.1, RX1 = 3.1, RZ0 = -2.4, RZ1 = 7.6, CEIL = 2.85, WT = 0.12;
export const JN = {x0: 0.3, x1: 1.5, y0: 0.98, y1: 1.9}, PT = {x0: 2.02, x1: 2.8, h: 1.98};      // the window, the door to the back
export const JX = (JN.x0 + JN.x1) / 2, PX = (PT.x0 + PT.x1) / 2;
export const MEJA = {x: 0, z: -0.8, w: 0.92, d: 0.6, h: 0.5}, TOP = MEJA.h;
export const KURSI = {x: 0.75, z: -0.86, w: 0.44, d: 0.42, h: 0.33};                              // at +x (Tini) and -x (Tono)
export const PIRING: V3 = [0, TOP, -0.72], PISANG_M: V3 = [0, TOP + 0.085, -0.68];
export const TONO_D: V3 = [-KURSI.x, 0, KURSI.z + KURSI.d / 2 + 0.1], TINI_D: V3 = [KURSI.x, 0.03, KURSI.z + KURSI.d / 2 + 0.1];
export const TONO_R: V3 = [-0.5, 0, -0.14], TINI_R: V3 = [0.5, 0, -0.14], REBUT: V3 = [0, 0.56, 0.02];   // tugging, the banana between them
export const MBAH_B: V3 = [0.0, 0, -1.5], MBAH_AWAL: V3 = [-2.6, 0, -1.5];
export const TONO_P: V3 = [-0.5, 0, -0.1], TINI_B: V3 = [1.4, 0, -0.42], TINI_J: V3 = [0.36, 0, -0.1];
export const TOPI_K: V3 = [KURSI.x, KURSI.h + 0.012, KURSI.z + 0.1];                              // her hat on her chair
export const MON_K: V3 = [KURSI.x, KURSI.h + 0.01, KURSI.z + 0.14];                               // the monkey's seat
export const MON_J: V3 = [JX - 0.1, JN.y0 + 0.02, RZ0 - 0.3], MON_S: V3 = [0, 0.36, -1.42];       // at the window; on a stool behind the table (the last day)
// the legend
export const L_MBAH: V3 = [TX + 0.98, 0, 0.12], L_A: V3 = [TX - 0.72, 0, 0.72], L_I: V3 = [TX + 0.24, 0, 0.72], L_R: V3 = [TX - 0.24, 0.53, 0.86];
export function dalamSolids(): Box[] { const z0 = RZ0 - WT, J = JN, P = PT; return [
  [RX0 - WT, J.x0, 0, CEIL, z0, RZ0, 'd wall L'], [J.x0, J.x1, 0, J.y0, z0, RZ0, 'd bawah jendela'], [J.x0, J.x1, J.y1, CEIL, z0, RZ0, 'd atas jendela'], [J.x1, P.x0, 0, CEIL, z0, RZ0, 'd wall M'], [P.x0, P.x1, P.h, CEIL, z0, RZ0, 'd lintel'], [P.x1, RX1 + WT, 0, CEIL, z0, RZ0, 'd wall R'],
  [RX0 - WT, RX1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'd wall front'], [RX0 - WT, RX0, 0, CEIL, RZ0, RZ1, 'd wall W'], [RX1, RX1 + WT, 0, CEIL, RZ0, RZ1, 'd wall E'], [RX0 - WT, RX1 + WT, CEIL, CEIL + 0.1, z0, RZ1 + WT, 'd ceiling'],
  bx(MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja'), bx(-KURSI.x, KURSI.z, KURSI.w, KURSI.d, KURSI.h, 'kursi Tono'), bx(KURSI.x, KURSI.z, KURSI.w, KURSI.d, KURSI.h, 'kursi Tini'), bx(-1.95, RZ0 + 0.24, 1.3, 0.46, 0.86, 'bufet')]; }
