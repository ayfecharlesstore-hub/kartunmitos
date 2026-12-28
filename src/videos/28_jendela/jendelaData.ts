// DATA - "Jangan Keluar Masuk Lewat Jendela, Nanti Rumahnya Kemalingan". A Banjar village on a river: wooden houses on stilts joined by plank decks, all at y 0,
// the water at WY. Outside, along x:   x 0 = the house of Utuh and Nini Ijah (window, far door)      x LX = an older house (the sepia legend)
// Inside: the kitchen at x DX (the same window from within; a strip of deck, the river and the far bank behind it).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];

// ---------------- outside ----------------
export const LX = 30, WY = -0.62, WT = 0.12;
export const ZF = -1.4, HW = 2.9, HH = 2.35, HD = 3.3;                                     // the front face of the wall, half width, wall height, depth of a house
export const JL = {x0: -1.95, x1: -0.75, y0: 0.5, y1: 1.74}, PL = {x0: 1.4, x1: 2.36, h: 1.96};   // window and door in the front wall (relative to the house)
export const DECK = {x0: -4.2, x1: 4.2, z1: 1.35}, TIT = {z0: -0.95, z1: 0.42};             // the deck in front of a house, the walkway that joins the houses
export const JCX = (JL.x0 + JL.x1) / 2, PCX = (PL.x0 + PL.x1) / 2;
export const HOUSES = [0, LX];
export const TETANGGA: [number, number, string, string][] = [[-8.6, -2.6, '#7fc4c0', '#a84a3a'], [8.8, -2.9, '#e89a6a', '#5a6a8a'], [16.6, -2.6, '#8fb8e0', '#8a4a3a'], [21.4, -3.0, '#f0d080', '#4a7a6a'], [38.8, -2.8, '#8fd0a8', '#8a4a3a']];
export const JUKUNG: V3 = [5.75, WY, 1.5];
// the legend
export const KAI: V3 = [LX + 0.35, 0, 0.55];
// Utuh outside, that afternoon
export const UTUH_S: V3 = [0.12, 0, -0.35];

// ---------------- the kitchen ----------------
export const DX = 60;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const RX0 = -2.9, RX1 = 2.9, RZ0 = -2.4, RZ1 = 7.6, CEIL = 2.8;
export const JD = {x0: -1.0, x1: 0.2, y0: 0.5, y1: 1.74}, PT = {x0: 1.45, x1: 2.3, h: 1.95};
export const JDX = (JD.x0 + JD.x1) / 2;
export const MEJA = {x: 0.98, z: -1.45, w: 0.92, d: 0.55, h: 0.5}, TUNGKU = {x: -2.15, z: -1.8, w: 0.95, d: 0.62, h: 0.46};
export const TOP = MEJA.h;
export const PIRING: V3 = DP(0.98, TOP, -1.42);
export const SAKLAR: V3 = DP(2.62, 1.12, RZ0);
export const LUAR_Z = RZ0 - WT - 0.62;                                                     // where he lands on the deck outside
export const UTUH_L: V3 = DP(-0.42, 0, -1.42), UTUH_A: V3 = DP(-0.12, 0, -0.62), NINI_M: V3 = DP(-1.42, 0, -1.12), NINI_A: V3 = DP(-1.12, 0, -0.72);
export const MALING: V3 = DP(0.32, 0, -0.86), UTUH_N: V3 = DP(1.7, 0, -0.3), NINI_N: V3 = DP(1.0, 0, -0.72);
export const AMBANG: V3 = DP(-0.42, JD.y0 + 0.02, RZ0 - WT / 2 + 0.02);
export const NINI_J: V3 = DP(0.36, 0, -1.92), UTUH_J: V3 = DP(-1.14, 0, -1.9);

export function luarSolids(): Box[] { const o: Box[] = [];
  for (const X of HOUSES) { const y = HH, zb = ZF - WT; o.push([X - HW, X + JL.x0, 0, y, zb, ZF, 'dinding'], [X + JL.x0, X + JL.x1, 0, JL.y0, zb, ZF, 'bawah jendela'], [X + JL.x0, X + JL.x1, JL.y1, y, zb, ZF, 'atas jendela'], [X + JL.x1, X + PL.x0, 0, y, zb, ZF, 'dinding'], [X + PL.x0, X + PL.x1, PL.h, y, zb, ZF, 'atas pintu'], [X + PL.x1, X + HW, 0, y, zb, ZF, 'dinding'],
    [X - HW, X + HW, 0, y, ZF - HD - 0.1, ZF - 1.75, 'rumah'], [X - HW - 0.5, X + HW + 0.5, y - 0.1, y + 3.2, ZF - HD - 0.6, ZF + 0.8, 'atap']); }
  for (const [x, z] of TETANGGA) o.push(bx(x, z, 4.2, 2.6, 2.1, 'rumah tetangga'), bx(x, z, 5.0, 3.6, 2.4, 'atap', 2.1));
  o.push(bx(JUKUNG[0], JUKUNG[2], 2.4, 0.8, 1.0, 'jukung', WY)); return o; }
export function dalamSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1, J = JD, P = PT, z0 = RZ0 - WT; return [
  [X0 - WT, DX + J.x0, 0, CEIL, z0, RZ0, 'd wall L'], [DX + J.x0, DX + J.x1, 0, J.y0, z0, RZ0, 'd bawah jendela'], [DX + J.x0, DX + J.x1, J.y1, CEIL, z0, RZ0, 'd atas jendela'], [DX + J.x1, DX + P.x0, 0, CEIL, z0, RZ0, 'd wall M'], [DX + P.x0, DX + P.x1, P.h, CEIL, z0, RZ0, 'd lintel'], [DX + P.x1, X1 + WT, 0, CEIL, z0, RZ0, 'd wall R'],
  [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'd wall front'], [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'd wall W'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'd wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, z0, RZ1 + WT, 'd ceiling'],
  bx(DX + MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja'), bx(DX + TUNGKU.x, TUNGKU.z, TUNGKU.w, TUNGKU.d, TUNGKU.h, 'tungku')]; }
