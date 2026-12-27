// DATA - "Jangan Makan Ceker Ayam, Nanti Tulisannya Jelek". Three places, far apart so no set shows in another's frame:
//   kelas  - the classroom of 08_cicak around the origin (the class faces -z; faces are shot from az ~180, the front of the room)
//   malam  - Emak's dining room at x DX (planks, a night window, a sideboard; the table with the big soup pot; the camera on the +z side)
//   sore   - the teras of the same house at x TX (tiles, a plank wall with a door and a window, posts, the yard); the sepia legend is shot here too
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
import {SEATS as CS, DESK as CDESK, ROWS} from '../08_cicak/cicakData';

// ---------------- kelas ----------------
export const UDIN_K: V3 = [CS.doni[0], 0, CS.doni[2]];                                 // front row, left column, aisle side
export const HALAMAN_K: V3 = [UDIN_K[0], CDESK.h + 0.009, ROWS[0] + 0.03];             // the centre of his open book on the desk
export const HAL_W = 0.3, HAL_D = 0.2;
export const GURU_PAPAN: V3 = [0.45, 0, -3.3], GURU_UDIN: V3 = [-0.36, 0, -0.62];
export const TEMAN = ['murid1', 'murid2', 'murid3', 'murid4', 'murid5', 'murid6', 'murid7', 'murid8', 'murid9'] as const;
export const SEAT: Record<string, V3> = CS as any;

// ---------------- malam: the dining room ----------------
export const DX = 34;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const RX0 = -2.9, RX1 = 2.9, RZ0 = -3.0, RZ1 = 4.2, CEIL = 2.75, WT = 0.12;
export const MEJA = {x: 0, z: -0.95, w: 1.6, d: 0.84, h: 0.56};
export const TOP = MEJA.h;
export const JENDELA = {x0: -1.95, x1: -0.85, y0: 1.1, y1: 1.95};
export const PINTU_D = {x0: 1.3, x1: 2.15, h: 2.0};                                    // the curtained doorway in the back wall
export const PANCI: V3 = DP(-0.24, TOP, -0.92), PR = 0.2, PH = 0.15;
export const MANGKUK: V3 = DP(0.32, TOP, -0.94), TULANG: V3 = DP(0.61, TOP, -0.82);
export const KURSI = {x: 0.4, z: -1.84};
export const UDIN_M: V3 = DP(0.4, 0.2, -1.6), EMAK_M: V3 = DP(-0.5, 0, -1.62);

// ---------------- sore / legenda: the teras ----------------
export const TX = -32;
export const TP = (x: number, y: number, z: number): V3 => [TX + x, y, z];
export const T_X0 = -2.8, T_X1 = 2.8, T_Z0 = -1.55, T_Z1 = 1.55;                         // the tiled floor (top at y 0); the yard lies at YARD_Y
export const YARD_Y = -0.24;
export const PINTU_T = {x0: 0.95, x1: 1.8, h: 2.0}, JENDELA_T = {x0: -1.95, x1: -0.95, y0: 0.95, y1: 1.8};
export const MEJA_T = {x: -0.1, z: -0.14, w: 0.95, d: 0.38, h: 0.36}, BANGKU_T = {x: -0.1, z: -0.5, w: 0.8, d: 0.22, h: 0.16};
export const UDIN_T: V3 = TP(-0.1, 0, -0.5), HALAMAN_T: V3 = TP(-0.1, MEJA_T.h + 0.009, -0.17);
export const EMAK_PINTU: V3 = TP(1.38, 0, -1.15), EMAK_T: V3 = TP(0.72, 0, -0.52);
export const LEG_BOCAH: V3 = TP(-0.1, 0, -0.5), LEG_MBAH: V3 = TP(0.72, 0, -0.55), LEG_AYAM: V3 = TP(-0.74, 0, 0.12);

const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function malamSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1; return [
  [X0 - WT, X1 + WT, 0, CEIL, RZ0 - WT, RZ0, 'd wall back'], [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'd wall front'], [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'd wall W'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'd wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, RZ0 - WT, RZ1 + WT, 'd ceiling'],
  bx(DX + MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja makan'), bx(DX + KURSI.x, KURSI.z, 0.4, 0.4, 0.38, 'kursi'), bx(DX - 1.4, RZ0 + 0.24, 1.7, 0.48, 0.85, 'bufet')]; }
export function terasSolids(): Box[] { return [
  [TX - 4, TX + PINTU_T.x0, 0, 2.6, T_Z0 - 0.12, T_Z0, 't wall W'], [TX + PINTU_T.x1, TX + 4, 0, 2.6, T_Z0 - 0.12, T_Z0, 't wall E'],
  bx(TX + MEJA_T.x, MEJA_T.z, MEJA_T.w, MEJA_T.d, MEJA_T.h, 'meja teras'), bx(TX + BANGKU_T.x, BANGKU_T.z, BANGKU_T.w, BANGKU_T.d, BANGKU_T.h, 'bangku teras'),
  bx(TX - 2.55, T_Z1 - 0.12, 0.14, 0.14, 2.6, 'tiang'), bx(TX + 2.55, T_Z1 - 0.12, 0.14, 0.14, 2.6, 'tiang')]; }
