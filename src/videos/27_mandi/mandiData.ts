// DATA - "Jangan Makan Sebelum Mandi, Nanti Perutnya Buncit". A Sasak kampung in Lombok: one yard along x (thatched bale, stilted lumbung, a berugaq, a bamboo
// water spout) and, far away at x DX, the inside of Inaq Sari's bale.
//   rumah  x 0    - the bale in front of which Jaya comes home            sumur  x SX  - the washing place (jar, bamboo spout)
//   legenda x LX  - in front of a lumbung (sepia)                          akhir  x BX  - the berugaq
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];

// ---------------- the yard ----------------
export type BaleP = {x: number; z: number; w: number; d: number; h: number; k?: number; wall: string};
export const BALE: BaleP[] = [{x: 0, z: -4.4, w: 4.6, d: 3.4, h: 1.75, wall: '#e8c07a'}, {x: -7.4, z: -7.6, w: 4.2, d: 3.2, h: 1.7, wall: '#dcae66'}, {x: 7.0, z: -7.8, w: 4.2, d: 3.2, h: 1.7, wall: '#e6ba70'}, {x: -20.5, z: -6.8, w: 4.4, d: 3.2, h: 1.7, wall: '#dcae66'}, {x: 21.5, z: -7.4, w: 4.4, d: 3.2, h: 1.7, wall: '#e8c07a'}, {x: 34.5, z: -7.4, w: 4.4, d: 3.2, h: 1.7, wall: '#dcae66'}];
export const BH = 0.4;                                                                    // the clay terrace of a bale
export const LUMBUNG: V3[] = [[4.3, 0, -4.6], [-4.6, 0, -6.2], [-11.4, 0, -5.4], [-16.6, 0, -6.4], [10.6, 0, -5.6], [17.8, 0, -6.0], [28.9, 0, -4.3], [25.2, 0, -7.0]];
export const PALMS: V3[] = [[-3.0, 0, -9.4], [9.4, 0, -10.5], [-13.6, 0, -9.5], [-23.5, 0, -8.0], [15.0, 0, -9.6], [26.8, 0, -10.0], [32.0, 0, -8.8], [2.4, 0, -11.0]];
export const BANANAS: V3[] = [[-16.2, 0, -2.6], [-11.3, 0, -2.4], [3.1, 0, -2.6], [31.2, 0, -3.6]];
export const RUMAH_J: V3 = [-0.1, 0, 1.6];                                                // Jaya stops here
export const GENANG: V3 = [-2.2, 0, 1.75];                                                // the mud puddle he runs through
export const PINTU_R: V3 = [0, 0, -1.6];
// ---- the washing place ----
export const SX = -14;
export const GENTONG: V3 = [SX + 1.32, 0, 0.28], POSTP: V3 = [SX - 1.18, 0, 0.72];
export const JAYA_S: V3 = [SX - 0.05, 0, 0.75], INAQ_S: V3 = [SX + 0.72, 0, 0.6];
export const JAYA_C: V3 = [SX - 0.42, 0, 0.6], PIPA: V3 = [JAYA_C[0] - 0.05, 0.5, JAYA_C[2] + 0.13], BATU: V3 = [JAYA_C[0] - 0.05, 0, JAYA_C[2] + 0.17];
// ---- the legend ----
export const LX = 29;
export const LEG_B: V3 = [LX - 0.45, 0, 0.85], LEG_T: V3 = [LX + 0.66, 0, 0.75];
// ---- the berugaq ----
export const BX = 14;
export const BR = {x0: BX - 1.45, x1: BX + 1.45, z0: -1.35, z1: 0.62, h: 0.42, top: 2.2};
export const JAYA_Y: V3 = [BX - 0.35, 0, 1.5], INAQ_Y: V3 = [BX + 0.5, 0, 1.38];
export const JAYA_A: V3 = [BX - 0.18, BR.h, 0.05], INAQ_A: V3 = [BX + 0.62, BR.h, -0.1];
export const JARING: V3 = [BX - 0.92, 1.42, 0.36];                                        // the ball in its net, hanging from the beam

// ---------------- inside the bale ----------------
export const DX = 50;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const RX0 = -2.9, RX1 = 2.9, RZ0 = -2.6, RZ1 = 4.6, CEIL = 2.8, WT = 0.12;
export const JENDELA = {x0: -2.15, x1: -1.1, y0: 1.0, y1: 1.85}, PINTU = {x0: 1.3, x1: 2.2, h: 1.95};
export const MEJA = {x: -0.1, z: -0.36, w: 1.12, d: 0.5, h: 0.36}, BANGKU = {x: -0.02, z: -0.8, w: 0.6, d: 0.24, h: 0.16};
export const TOP = MEJA.h;
export const JAYA_M: V3 = DP(0.0, 0, -0.78), INAQ_M: V3 = DP(-1.0, 0, -0.66);
export const PIRING: V3 = DP(0.02, TOP, -0.27), TUMPUK: V3 = DP(0.33, TOP, -0.3), BAKUL: V3 = DP(-0.4, TOP, -0.36);
export const JAYA_B: V3 = DP(0.62, 0, 0.42), INAQ_B: V3 = DP(1.13, 0, 0.36);
export const DAPUR: V3 = DP(1.75, 0, -3.2);

export function yardSolids(): Box[] { const o: Box[] = [];
  for (const b of BALE) { o.push(bx(b.x, b.z, b.w, b.d, BH + b.h, 'bale')); o.push([b.x - b.w / 2 - 0.9, b.x + b.w / 2 + 0.9, BH + b.h - 0.05, BH + b.h + 2.6, b.z - b.d / 2 - 0.9, b.z + b.d / 2 + 1.0, 'atap']); o.push([b.x - b.w / 2 - 0.4, b.x + b.w / 2 + 0.4, 0, BH, b.z - b.d / 2, b.z + b.d / 2 + 0.85, 'teras bale']); }
  for (const p of LUMBUNG) { for (const sx of [-1, 1]) for (const sz of [-1, 1]) o.push(bx(p[0] + sx * 0.72, p[2] + sz * 0.62, 0.18, 0.18, 1.5, 'tiang lumbung')); o.push(bx(p[0], p[2], 2.5, 2.2, 2.6, 'lumbung', 1.45)); }
  for (const p of PALMS) o.push(bx(p[0], p[2], 0.4, 0.4, 7, 'kelapa')); for (const p of BANANAS) o.push(bx(p[0], p[2], 0.5, 0.5, 2.6, 'pisang'));
  o.push(bx(GENTONG[0], GENTONG[2], 0.76, 0.76, 0.75, 'gentong'), bx(POSTP[0], POSTP[2], 0.14, 0.14, 0.95, 'tiang pancuran'), bx(SX, -1.45, 4.6, 0.12, 1.3, 'pagar bambu'));
  o.push([BR.x0, BR.x1, 0, BR.h - 0.005, BR.z0, BR.z1, 'berugaq'], [BR.x0 - 0.7, BR.x1 + 0.7, BR.top, BR.top + 1.7, BR.z0 - 0.7, BR.z1 + 0.7, 'atap']); for (const x of [BR.x0 + 0.1, BR.x1 - 0.1]) for (const z of [BR.z0 + 0.1, BR.z1 - 0.1]) o.push(bx(x, z, 0.14, 0.14, BR.top, 'tiang berugaq'));
  return o; }
export function ruangSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1; return [
  [X0 - WT, DX + PINTU.x0, 0, CEIL, RZ0 - WT, RZ0, 'd wall back L'], [DX + PINTU.x1, X1 + WT, 0, CEIL, RZ0 - WT, RZ0, 'd wall back R'], [DX + PINTU.x0, DX + PINTU.x1, PINTU.h, CEIL, RZ0 - WT, RZ0, 'd lintel'],
  [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'd wall front'], [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'd wall W'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'd wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, RZ0 - WT, RZ1 + WT, 'd ceiling'],
  bx(DX + MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja'), bx(DX + BANGKU.x, BANGKU.z, BANGKU.w, BANGKU.d, BANGKU.h, 'bangku'), bx(DX - 0.25, RZ0 + 0.2, 1.2, 0.4, 0.75, 'rak')]; }
