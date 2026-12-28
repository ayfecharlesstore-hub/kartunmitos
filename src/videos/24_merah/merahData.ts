// DATA - "Jangan Memakai Baju Merah Saat Hujan": a Bugis kampung of rumah panggung (stilt houses, gable to the front, a small landing "lego-lego" with
// stairs) in one row along z 0 facing +z, a football field in front of it (centre FC), and Paman Daeng's plank living room (far away at x DX).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const F0 = 1.15, WH = 2.05, PORCH = 1.25, STAIR_D = 1.75, STAIR_N = 6, STAIR_W = 1.05;      // floor height, wall height, landing depth, stairs
export type RumahP = {x: number; w: number; d: number; wall: string; trim: string; roof: string; door: string; k?: number};
/** the main house (Paman Daeng's) first */
export const HX = -16;
/** jemur (engine v5.8): a story with its own clothes line switches the painted one off (before the yard is built) */
export const OPSI = {jemuran: true, lapangan: true, pagarDepan: true, potTangga: true, sandal: true};   // tangga (engine v6.1): no railing across the landing's front edge (someone sits there), no flower pots beside the stairs
export const RUMAH: RumahP[] = [
  {x: HX, w: 5.0, d: 5.2, wall: '#c98a4e', trim: '#f6ecd6', roof: '#8a8f98', door: '#2f7f8a'},
  {x: -25.5, w: 4.8, d: 5.0, wall: '#7fb0a0', trim: '#f6ecd6', roof: '#a8563a', door: '#7a3b22'},
  {x: -7.2, w: 4.8, d: 5.0, wall: '#e0b45a', trim: '#7a3b22', roof: '#a8563a', door: '#2f6f73'},
  {x: 1.4, w: 5.0, d: 5.0, wall: '#8fb4cc', trim: '#f6ecd6', roof: '#8a8f98', door: '#7a3b22'},
  {x: 10.2, w: 4.8, d: 5.0, wall: '#d08a72', trim: '#f6ecd6', roof: '#6f7a88', door: '#2f7f8a'},
  {x: 19.0, w: 5.0, d: 5.0, wall: '#b9c878', trim: '#7a3b22', roof: '#a8563a', door: '#c8432a'}];
export const PALMS: V3[] = [[-20.6, 0, -2.6], [-11.4, 0, -3.4], [-2.8, 0, -4.2], [6.0, 0, -3.0], [14.6, 0, -4.0], [24.5, 0, 1.0], [-30.5, 0, 2.0], [26.0, 0, 10.5], [-29.0, 0, 12.0]];
export const BANANAS: V3[] = [[-12.0, 0, -0.6], [-20.4, 0, 0.2], [5.6, 0, -0.4], [14.9, 0, 0.2]];
/** height of the main house's stairs / landing under (x, z) */
export const stairY = (x: number, z: number) => { if (z <= PORCH + 0.02 && z > -5 && Math.abs(x - HX) < 2.6) return F0; if (Math.abs(x - HX) > STAIR_W / 2 + 0.15 || z > PORCH + STAIR_D) return 0;
  return Math.min(STAIR_N, Math.ceil((PORCH + STAIR_D - z) / (STAIR_D / STAIR_N))) * F0 / STAIR_N; };   // one tread per step, like the visible stairs
// ---- the yard ----
export const BASO_PORCH: V3 = [HX, F0, 0.75], BASO_DOOR: V3 = [HX, F0, -0.55];
export const BASO_R: V3 = [HX + 0.25, 0, 4.45], PAMAN_R: V3 = [HX + 1.45, 0, 4.2];
export const BOLA_R: V3 = [HX + 0.72, 0.115, 4.62];
export const PAMAN_TERAS: V3 = [HX + 0.85, F0, 0.62];
// ---- the field ----
export const FC: V3 = [0, 0, 13];
export const GAWANG = {x: 6.6, z: 13, w: 3.2, h: 1.75, d: 1.0};                                       // the bamboo goal, its mouth facing -x
export const BOLA_K: V3 = [0.36, 0.1, 13.0];
export const KIRI: V3 = [-3.3, 0, 13], KANAN: V3 = [3.3, 0, 13], TENGAH: V3 = [1.3, 0, 13];
export const BOLT_JAUH: V3 = [-1.75, 0, 9.6], BOLT_KIRI: V3 = [-4.55, 0, 12.7], BOLT_KANAN: V3 = [4.55, 0, 12.7];
export const PAMAN_F: V3 = [0.72, 0, 12.8];
// the legend (sepia): the same field, further east
export const LEG_B: V3 = [13.4, 0, 14], LEG_T: V3 = [12.3, 0, 13.9], LEG_BOLT: V3 = [14.5, 0, 13.5];
// ---- the living room ----
export const DX = 60, RX0 = -2.7, RX1 = 2.7, RZ0 = -1.9, RZ1 = 7.4, CEIL = 2.75, WT = 0.1;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const JENDELA = {x0: 0.55, x1: 1.65, y0: 0.85, y1: 1.75}, PINTU = {x0: -2.05, x1: -1.2, h: 1.9};
export const BUFET = {x: 2.05, z: -1.62, w: 1.1, d: 0.42, h: 0.72};
export const VAS: V3 = [DX + 2.05, BUFET.h, -1.58];
export const HANGER: V3 = [DX - 0.55, 1.52, RZ0 + 0.045];
export const PAMAN_D: V3 = DP(-0.42, 0, 0.0), BASO_D: V3 = DP(0.42, 0, 0.12);
export const PAMAN_T: V3 = DP(-0.95, 0, -0.75), BASO_T: V3 = DP(0.35, 0, 0.35);

const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function kampungSolids(): Box[] { const o: Box[] = [];
  RUMAH.forEach((h, i) => { const D = i ? h.d : 0; if (i) o.push([h.x - h.w / 2, h.x + h.w / 2, F0 - 0.15, F0 + WH, -h.d, 0.02, 'rumah']); else { const dw = 0.5, T = 0.12;
      o.push([h.x - h.w / 2, h.x - dw, F0, F0 + WH, -T, 0.02, 'rumah depan L'], [h.x + dw, h.x + h.w / 2, F0, F0 + WH, -T, 0.02, 'rumah depan R'], [h.x - h.w / 2, h.x - h.w / 2 + T, F0, F0 + WH, -h.d, 0, 'rumah W'], [h.x + h.w / 2 - T, h.x + h.w / 2, F0, F0 + WH, -h.d, 0, 'rumah E'], [h.x - h.w / 2, h.x + h.w / 2, F0, F0 + WH, -1.3, -1.2, 'rumah sekat'], [h.x - h.w / 2, h.x + h.w / 2, F0 - 0.15, F0 - 0.005, -h.d, 0.02, 'rumah lantai']); } void D;
    o.push([h.x - h.w / 2 - 0.4, h.x + h.w / 2 + 0.4, F0 + WH, F0 + WH + 2.1, -h.d - 0.4, PORCH + 0.35, 'atap']);
    o.push([h.x - 1.3, h.x + 1.3, F0 - 0.15, F0 - 0.005, 0, PORCH, 'lego-lego']); for (const s of [-1, 1]) o.push(bx(h.x + s * 1.22, PORCH - 0.07, 0.12, 0.12, F0 + WH, 'tiang')); });
  for (const p of PALMS) o.push(bx(p[0], p[2], 0.4, 0.4, 7, 'kelapa')); for (const p of BANANAS) o.push(bx(p[0], p[2], 0.5, 0.5, 2.6, 'pisang'));
  const G = GAWANG; for (const s of [-1, 1]) o.push(bx(G.x, G.z + s * G.w / 2, 0.14, 0.14, G.h, 'tiang gawang'));
  for (let i = 1; i <= STAIR_N; i++) o.push([HX - STAIR_W / 2, HX + STAIR_W / 2, 0, F0 / STAIR_N * i, PORCH + STAIR_D - i * STAIR_D / STAIR_N, PORCH + STAIR_D - (i - 1) * STAIR_D / STAIR_N, 'anak tangga']);
  return o; }
export function ruangSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1; return [
  [X0 - WT, X1 + WT, 0, CEIL, RZ0 - WT, RZ0, 'd wall back'], [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'd wall front'], [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'd wall W'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'd wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, RZ0 - WT, RZ1 + WT, 'd ceiling'],
  bx(DX + BUFET.x, BUFET.z, BUFET.w, BUFET.d, BUFET.h, 'bufet')]; }
