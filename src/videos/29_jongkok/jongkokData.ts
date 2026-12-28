// DATA - "Jangan Makan Sambil Jongkok, Nanti Ususnya Turun". A fishing village on the sea at Kaledupa, Wakatobi: wooden houses on stilts with rumbia roofs, their
// plank decks (top at y 0) over turquoise water (at WY). Along x: x 0 = Kakek Amir's house and deck, x > 5 the jetty and his boat, x LX = an old house (the sepia
// legend); far away at x UX: under water, at the foot of the house's stilts.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export const LX = 36, WY = -0.66, WT = 0.12;
export const ZF = -2.15, HW = 3.1, HH = 2.3, HD = 3.4;                                       // the front wall, half width, wall height, depth of a house
export const PL = {x0: -2.05, x1: -1.15, h: 1.95}, JL = {x0: 0.75, x1: 1.85, y0: 0.78, y1: 1.72};  // door (left) and window (right), relative to the house
export const DECK = {x0: -4.6, x1: 5.0, z1: 2.1}, DER = {z0: -0.55, z1: 0.75};                // the deck, the jetties that join the houses
export const HOUSES = [0, LX];
export const TETANGGA: [number, number, string, string][] = [[-10.4, -3.4, '#ffd98a', '#2fa8a0'], [10.6, -4.6, '#ffb59a', '#e8503a'], [18.4, -3.6, '#a8e0d0', '#e8902a'], [26.2, -4.2, '#f6e4b0', '#3f7fd0'], [46, -3.6, '#ffd98a', '#2fa8a0']];
export const PERAHU: V3 = [7.4, WY, 1.9];
export const JARING = {x0: 2.75, x1: 4.45, z: -1.35, h: 1.45}, RAK = {x: -3.55, z: -0.95, w: 1.3, d: 0.7, h: 0.86};
export const TIKAR = {x: 0.02, z: 0.52, w: 2.5, d: 1.5};
// ---- that noon ----
export const EMBER: V3 = [0.5, 0, -0.22];
export const UDI: V3 = [0.02, 0, 0.16], UDI_B: V3 = [0.0, 0, 0.3];                             // squatting; standing in panic
export const KAKEK_T: V3 = [0.92, 0, -0.1], KAKEK_J: V3 = [3.1, 0, -0.72], KAKEK_M: V3 = [1.06, 0, 0.08], KAKEK_A: V3 = [0.62, 0, 0.2];   // puts the bucket down; at the net; scolding; lifting the hem
export const PIRING_L: V3 = [-0.42, 0, 0.36];
// ---- another day ----
export const UDI_S: V3 = [-0.36, 0, 0.42], KAKEK_S: V3 = [0.46, 0, 0.36];
// ---- the legend ----
export const LEG_B: V3 = [LX - 0.42, 0, 0.35], LEG_T: V3 = [LX + 0.62, 0, 0.25];
// ---- under water ----
export const UX = 80, TIANG = {x: UX, z: 0, r: 0.17}, GUR: V3 = [UX, 1.02, 0.2];
// ---- the thumbnail: a bench on the deck ----
export const BANGKU = {x: -0.02, z: 0.25, w: 0.62, d: 0.34, h: 0.3};

export function luarSolids(): Box[] { const o: Box[] = [];
  for (const X of HOUSES) o.push([X - HW, X + PL.x0, 0, HH, ZF - WT, ZF, 'dinding'], [X + PL.x0, X + PL.x1, PL.h, HH, ZF - WT, ZF, 'atas pintu'], [X + PL.x1, X + HW, 0, HH, ZF - WT, ZF, 'dinding'], [X - HW, X + HW, 0, HH, ZF - HD, ZF - 1.75, 'rumah'], [X - HW - 0.5, X + HW + 0.5, HH - 0.1, HH + 3.0, ZF - HD - 0.6, ZF + 0.85, 'atap']);
  for (const [x, z] of TETANGGA) o.push(bx(x, z, 4.4, 2.8, 2.1, 'rumah tetangga'), bx(x, z, 5.4, 4.0, 2.4, 'atap', 2.1));
  o.push(bx(PERAHU[0], PERAHU[2], 3.4, 0.9, 1.0, 'perahu', WY), bx((JARING.x0 + JARING.x1) / 2, JARING.z, JARING.x1 - JARING.x0 + 0.1, 0.14, JARING.h, 'jaring'), bx(RAK.x, RAK.z, RAK.w, RAK.d, RAK.h, 'rak ikan'));
  return o; }
export function bawahSolids(): Box[] { return [bx(UX, 0, 0.34, 0.34, 6, 'tiang'), bx(UX - 2.3, -1.9, 0.34, 0.34, 6, 'tiang b'), bx(UX + 2.3, -1.9, 0.34, 0.34, 6, 'tiang b'), [UX - 14, UX + 14, -0.5, 0, -14, 14, 'dasar laut']]; }
