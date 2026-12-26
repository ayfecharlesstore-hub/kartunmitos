// DATA - "Jangan Bercermin Saat Hujan": Mak Long's rumah panggung in the rain (the 24_merah kampung, repainted yellow and green like a Malay house) and Laila's plank
// room far away at x DX: a big carved mirror and a window side by side on the back wall. The mirror is a real opening onto a mirrored copy of the room (cerminKit).
import {RUMAH, PORCH, F0, HX, stairY} from '../24_merah/merahData';
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export {HX, F0, PORCH, stairY};
Object.assign(RUMAH[0], {wall: '#f2c648', trim: '#fdf4dc', roof: '#a8563a', door: '#2f8f5a'}); Object.assign(RUMAH[1], {wall: '#6fb0c8'}); Object.assign(RUMAH[2], {wall: '#e08a6a'});
// ---- the room ----
export const DX = 60, RX0 = -2.9, RX1 = 2.9, RZ0 = -1.9, RZ1 = 7.6, CEIL = 2.75, WT = 0.1;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const MIR = {x0: -0.78, x1: 0.56, y0: 0.2, y1: 1.82};                 // the mirror glass (room x)
export const MZ = RZ0 + 0.02;                                                 // the plane of the glass
export const cerminP = (p: V3): V3 => [p[0], p[1], 2 * MZ - p[2]];           // a point seen in the mirror
export const JENDELA = {x0: 1.16, x1: 2.06, y0: 0.82, y1: 1.86}, KOTAK = 0.42; // the window and the depth of its light box
export const MEJA = {x: -1.42, z: -1.62, w: 0.86, d: 0.44, h: 0.62};         // the dresser: powder tin, bottles, the fan with its cable
export const KIPAS: V3 = [DX - 1.62, MEJA.h, -1.64], COLOKAN: V3 = [DX - 2.2, 0.36, RZ0 + 0.012];
export const KASUR = {x: 2.32, z: 0.8, w: 1.08, d: 2.0, h: 0.4};
// ---- where people stand ----
export const L_RIAS: V3 = DP(-0.14, 0, -1.12);                              // Laila at the mirror
export const M_TEGUR: V3 = DP(-1.12, 0, -0.42);                             // Mak Long warns
export const L_LARI: V3 = DP(0.34, 0, 0.62);                                // she runs away from the mirror
export const M_SENTER: V3 = DP(-0.56, 0, 0.42), L_LIHAT: V3 = DP(0.05, 0, -0.98), M_LIHAT: V3 = DP(-0.66, 0, -0.52), M_JELAS: V3 = DP(-0.62, 0, 0.42);
export const L_AMAN: V3 = DP(-0.35, 0, 1.55), M_AMAN: V3 = DP(-1.15, 0, 1.25), L_JENDELA: V3 = DP(1.3, 0, -1.05);
export const L_LEG: V3 = DP(-0.16, 0, -1.0), T_LEG: V3 = DP(-1.2, 0, -0.35);
// ---- the yard ----
export const M_HALAMAN: V3 = [HX + 3.7, 0, 4.7];

const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function kamarSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1, m0 = DX + MIR.x0, m1 = DX + MIR.x1; return [
  [X0 - WT, m0, 0, CEIL, RZ0 - WT, RZ0, 'k wall back'], [m1, X1 + WT, 0, CEIL, RZ0 - WT, RZ0, 'k wall back'], [m0, m1, 0, MIR.y0, RZ0 - WT, RZ0, 'k wall back'], [m0, m1, MIR.y1, CEIL, RZ0 - WT, RZ0, 'k wall lintel'],
  [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'k wall front'], [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'k wall W'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'k wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, RZ0 - WT, RZ1 + WT, 'k ceiling'],
  bx(DX + MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja rias'), bx(DX + KASUR.x, KASUR.z, KASUR.w, KASUR.d, KASUR.h, 'kasur')]; }
