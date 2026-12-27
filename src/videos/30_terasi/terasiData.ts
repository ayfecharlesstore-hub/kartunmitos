// DATA - "Jangan Membakar Terasi Malam Jumat, Nanti Didatangi Harimau Jadi-jadian". A Banjar village on a river: wooden houses on stilts joined by plank decks, all at y 0,
// the water at WY. Outside, along x:   x 0 = the neighbours' house (Amang Udin, Acil Mina)   x GX = the house of Galuh and Kai Saman   x LX = an older house (the sepia legend)
// Inside: the kitchen at x DX: the door and the window in the back wall (z RZ0), a lantern on the terrace rail behind the window, the bare east wall that catches its light.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];

// ---------------- outside ----------------
export const LX = 30, GX = -8.6, WY = -0.62, WT = 0.12;
export const ZF = -1.4, HW = 2.9, HH = 2.35, HD = 3.3;                                     // the front face of the wall, half width, wall height, depth of a house
export const JL = {x0: -1.95, x1: -0.75, y0: 0.5, y1: 1.74}, PL = {x0: 1.4, x1: 2.36, h: 1.96};   // window and door in the front wall (relative to the house)
export const DECK = {x0: -4.2, x1: 4.2, z1: 1.35}, TIT = {z0: -0.95, z1: 0.42};             // the deck in front of a house, the walkway that joins the houses
export const JCX = (JL.x0 + JL.x1) / 2, PCX = (PL.x0 + PL.x1) / 2;
export const HOUSES = [0, GX, LX];
export const TETANGGA: [number, number, string, string][] = [[-17.4, -2.6, '#e89a6a', '#5a6a8a'], [8.8, -2.9, '#f0d080', '#4a7a6a'], [16.6, -2.6, '#8fb8e0', '#8a4a3a'], [21.4, -3.0, '#f0d080', '#4a7a6a'], [38.8, -2.8, '#8fd0a8', '#8a4a3a']];
/** the cat asleep on the neighbours' deck; the smoke's way from Galuh's door to them */
export const KUCING_L: V3 = [0.92, 0, 0.1];
export const JALUR: V3[] = [[GX + 2.1, 1.35, ZF + 0.25], [GX + 3.6, 1.95, ZF + 0.9], [-3.2, 1.75, 0.0], [-1.5, 1.35, -0.6], [0.2, 0.95, -0.25], [1.7, 1.3, -0.7]];
// the legend
export const DATU: V3 = [LX + 1.05, 0, 0.3], PEMUDA: V3 = [LX - 0.62, 0, 0.2], ANGLO: V3 = [LX - 0.05, 0, 0.62], JADI: V3 = [LX - 1.15, 0, -0.72];

// ---------------- the kitchen ----------------
export const DX = 60;
export const DP = (x: number, y: number, z: number): V3 => [DX + x, y, z];
export const RX0 = -2.9, RX1 = 2.9, RZ0 = -2.4, RZ1 = 7.6, CEIL = 2.8;
export const JD = {x0: 0.85, x1: 1.75, y0: 0.72, y1: 1.62}, PT = {x0: -0.55, x1: 0.35, h: 1.95}, TR = {z0: 0.75, z1: 1.7, h: 1.95};   // window, door (back wall), the curtained doorway (west wall)
export const JDX = (JD.x0 + JD.x1) / 2, PDX = (PT.x0 + PT.x1) / 2;
export const TUNGKU = {x: -1.85, z: -1.42, w: 1.0, d: 0.72, h: 0.44};
export const API: V3 = DP(TUNGKU.x + 0.02, TUNGKU.h + 0.02, TUNGKU.z + 0.02);
export const LENTERA: V3 = DP(0.62, 0.98, -4.2);
export const AMBANG: V3 = DP(1.42, JD.y0 + 0.02, RZ0 - WT / 2);                              // where the cat sits on the sill
export const BAY: V3 = DP(RX1, 0.34, 0.62);                                                 // the foot of the shadow on the east wall
export const GALUH_M: V3 = DP(-0.98, 0, -1.02), KAI_M: V3 = DP(-0.06, 0, -0.5), GALUH_T: V3 = DP(1.72, 0, 0.8), KAI_P: V3 = DP(-0.78, 0, -1.72);
export const GALUH_N: V3 = DP(0.92, 0, -0.2), KAI_N: V3 = DP(0.02, 0, -0.62), KUCING_N: V3 = DP(-0.72, 0, 0.12);
// the bright day: Galuh and Kai at the stove, the mat with the meal
export const GALUH_S: V3 = DP(-0.98, 0, -0.98), KAI_S: V3 = DP(-2.52, 0, -0.98), TIKAR: V3 = DP(0.95, 0, 0.5), KUCING_S: V3 = DP(0.14, 0.012, 0.66);

export function luarSolids(): Box[] { const o: Box[] = [];
  for (const X of HOUSES) { const y = HH, zb = ZF - WT; o.push([X - HW, X + JL.x0, 0, y, zb, ZF, 'dinding'], [X + JL.x0, X + JL.x1, 0, JL.y0, zb, ZF, 'bawah jendela'], [X + JL.x0, X + JL.x1, JL.y1, y, zb, ZF, 'atas jendela'], [X + JL.x1, X + PL.x0, 0, y, zb, ZF, 'dinding'], [X + PL.x0, X + PL.x1, PL.h, y, zb, ZF, 'atas pintu'], [X + PL.x1, X + HW, 0, y, zb, ZF, 'dinding'],
    [X - HW, X + HW, 0, y, ZF - HD - 0.1, ZF - 1.75, 'rumah'], [X - HW - 0.5, X + HW + 0.5, y - 0.1, y + 3.2, ZF - HD - 0.6, ZF + 0.8, 'atap']); }
  for (const [x, z] of TETANGGA) o.push(bx(x, z, 4.2, 2.6, 2.1, 'rumah tetangga'), bx(x, z, 5.0, 3.6, 2.4, 'atap', 2.1)); return o; }
export function dalamSolids(): Box[] { const X0 = DX + RX0, X1 = DX + RX1, J = JD, P = PT, z0 = RZ0 - WT; return [
  [X0 - WT, DX + P.x0, 0, CEIL, z0, RZ0, 'd wall L'], [DX + P.x0, DX + P.x1, P.h, CEIL, z0, RZ0, 'd lintel'], [DX + P.x1, DX + J.x0, 0, CEIL, z0, RZ0, 'd wall M'], [DX + J.x0, DX + J.x1, 0, J.y0, z0, RZ0, 'd bawah jendela'], [DX + J.x0, DX + J.x1, J.y1, CEIL, z0, RZ0, 'd atas jendela'], [DX + J.x1, X1 + WT, 0, CEIL, z0, RZ0, 'd wall R'],
  [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'd wall front'], [X0 - WT, X0, 0, CEIL, RZ0, TR.z0, 'd wall W1'], [X0 - WT, X0, TR.h, CEIL, TR.z0, TR.z1, 'd lintel'], [X0 - WT, X0, 0, CEIL, TR.z1, RZ1, 'd wall W2'], [X1, X1 + WT, 0, CEIL, RZ0, RZ1, 'd wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, z0, RZ1 + WT, 'd ceiling'],
  bx(DX + TUNGKU.x, TUNGKU.z, TUNGKU.w, TUNGKU.d, TUNGKU.h, 'tungku')]; }
