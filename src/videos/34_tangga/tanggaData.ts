// DATA - "Jangan Duduk di Tangga Rumah, Nanti Malaikat Tidak Bisa Lewat": the yard and the front stairs of a Bugis stilt house in Pangkep (the 24_merah row, repainted), a yard lamp on a
// post in front of the stairs; the same row further east for the sepia legend. The stairs run along +z: foot at z 3.0, six treads up to the landing (z 1.25).
import {RUMAH, OPSI, HX, F0, PORCH, STAIR_D, STAIR_N, STAIR_W, stairY} from '../24_merah/merahData';
export {HX, F0, PORCH, STAIR_D, STAIR_N, STAIR_W, stairY};
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
OPSI.jemuran = false; OPSI.lapangan = false; OPSI.pagarDepan = false; OPSI.potTangga = false;
/** called by set.tsx after every kit has been imported */
export const catRumah = () => { Object.assign(RUMAH[0], {wall: '#f0a83e', trim: '#fff4d6', roof: '#c04a34', door: '#1f8fa8'}); Object.assign(RUMAH[1], {wall: '#5fb8a0'}); Object.assign(RUMAH[2], {wall: '#6ab0d8', trim: '#fff4d6'}); Object.assign(RUMAH[4], {wall: '#e88a6a'}); };
export const TREAD = F0 / STAIR_N, RUN = STAIR_D / STAIR_N;
/** sitting on the middle of the stairs: the feet on the second tread, the seat on the third */
export const DUDUK: V3 = [HX + 0.1, 2 * TREAD, 2.44];
export const MINGGIR: V3 = [HX + 0.34, 3 * TREAD, 2.27];                                      // pressed to the side so that somebody can pass
export const N_TEGUR: V3 = [HX - 0.98, 0, 3.4], N_LAMPU: V3 = [HX - 1.6, 0, 4.28], N_CERITA: V3 = [HX - 0.78, 0, 3.5], B_CERITA: V3 = [HX + 0.14, 0, 3.5];
export const LAMPU: V3 = [HX - 2.2, 0, 4.4], LAMPU_H = 2.12;                                // the lamp post; the height of the bulb
// ---- the goose ----
export const G0: V3 = [HX - 0.44, 0, 3.72], G1: V3 = [HX - 0.24, 0, 3.24], G2: V3 = [HX - 0.18, TREAD, 2.87], G_MAKAN: V3 = [HX + 1.3, 0, 3.3], G_DUDUK: V3 = [HX, 3 * TREAD - 0.01, 2.36];
// ---- the last scene: on the landing's edge, legs dangling ----
export const TERAS: V3 = [HX + 0.86, F0 - 0.33, PORCH + 0.07], N_AKHIR: V3 = [HX - 0.72, 0, 3.92], D_AKHIR: V3 = [HX + 0.72, 0, 4.0];
// ---- the legend (sepia): another house of the row ----
export const LX = 1.4, L_ANAK: V3 = [LX + 0.1, 2 * TREAD, 2.44], L_TETUA: V3 = [LX + 1.02, 0, 3.4], L_CAHAYA: V3 = [LX - 0.5, 0.86, 3.6];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export const halamanSolids = (): Box[] => [bx(LAMPU[0], LAMPU[2], 0.12, 0.12, 2.4, 'tiang lampu')];
