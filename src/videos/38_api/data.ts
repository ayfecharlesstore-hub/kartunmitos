// DATA - "Jangan Main Api Malam Hari, Nanti Kencing di Celana". The terrace (teras) of a wooden Malay house in Air Molek, Indragiri Hulu, Riau, around the origin (the camera on the +z side):
// a green plank wall with a closed window and the door at the right, a rail and the dark yard at the left, a mat on the boards, a clay brazier.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const RX0 = -3.6, RX1 = 3.0, RZ0 = -1.9, RZ1 = 9.6, CEIL = 2.95, WT = 0.12;
export const WL = -1.62;                                                               // the house wall runs from here to RX1; left of it: the rail
export const JN = {x0: -0.66, x1: 0.46, y0: 0.92, y1: 2.02}, PT = {x0: 1.24, x1: 2.12, h: 2.02};
export const JX = (JN.x0 + JN.x1) / 2, PX = (PT.x0 + PT.x1) / 2;
export const ANG: V3 = [-1.62, 0, 0.62], ANGH = 0.27;                                  // the brazier
export const LAMP: V3 = [0.35, 2.36, 0.2], PEL: V3 = [2.5, 0, -1.3], PELH = 0.5;        // the bulb; the oil lamp on its stool
export const TK = {x0: -1.12, x1: 0.62, z: 1.16, d: 0.86};                             // the mat; its right end burns
export const TKX = (TK.x0 + TK.x1) / 2;
export const A0: V3 = [-0.92, 0, 0.62], A_U: V3 = [1.12, 0, 0.98], A_TIDUR: V3 = [0.2, 0.03, 1.2], A_DUDUK: V3 = [-0.1, 0.03, 1.22], A_BDR: V3 = [-0.1, 0.03, 1.25], A_MDR: V3 = [0.84, 0, -0.5];
export const RT: V3 = [0.98, 0.075, 1.24], RTL = 0.42;                                 // the twig on the boards: its base; the tip touches the mat's end
export const N0: V3 = [0.86, 0, 0.3], N_P: V3 = [PX + 0.06, 0, RZ0 + 0.36], N_N: V3 = [0.98, 0, 0.62], A_N: V3 = [-0.42, 0.03, 1.0];
export const API: V3 = [TK.x1 - 0.07, 0.035, 1.2];                                     // where the mat burns
export const BANTAL: V3 = [-0.64, 0.15, 0.86];
export const EMB: V3 = [1.56, 0, 0.72], EMB0: V3 = [0.94, 0, RZ0 + 0.36], N_T: V3 = [1.34, 0, 0.34], N_D: V3 = [PX, 0, RZ0 - 0.7];   // the bucket after the splash / by the door, full; where Nek throws from; inside the door
// ---- the last scene ----
export const A_A: V3 = [-1.18, 0, 0.35], NL: V3 = [1.64, 0, 1.2], TKG = 0.78, EMBER3: V3[] = [[1.9, 0, 0.62], [2.32, 0, 0.62], [2.11, 0.335, 0.62]];
// ---- the legend ----
export const L_A: V3 = [-0.62, 0, 0.8], L_T: V3 = [0.5, 0, 0.55];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function terasSolids(): Box[] { const z0 = RZ0 - WT, J = JN, P = PT; return [
  [WL, J.x0, 0, CEIL, z0, RZ0, 'dinding L'], [J.x0, J.x1, 0, CEIL, z0, RZ0, 'jendela'], [J.x1, P.x0, 0, CEIL, z0, RZ0, 'dinding M'], [P.x0, P.x1, P.h, CEIL, z0, RZ0, 'ambang'], [P.x1, RX1 + WT, 0, CEIL, z0, RZ0, 'dinding R'],
  [RX1, RX1 + WT, 0, CEIL, RZ0, RZ1, 'dinding E'], [RX0 - 0.1, RX0, 0, 0.9, RZ0, RZ1, 'pagar W'], [RX0, WL, 0, 0.9, RZ0 - 0.1, RZ0, 'pagar N'], [RX0 - WT, RX1 + WT, CEIL, CEIL + 0.1, z0, RZ1 + WT, 'atap teras'],
  bx(ANG[0], ANG[2], 0.36, 0.36, ANGH, 'anglo'), bx(PEL[0], PEL[2], 0.4, 0.4, PELH, 'bangku')]; }
