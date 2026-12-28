// DATA - "Jangan Tidur Saat Matahari Terbenam, Nanti Linglung": Dimas' house = 10_bantal's ruang tamu (window in the back wall,
// TV, Nenek's armchair, the other chair, the open door to the teras in the east wall) plus a long wooden sofa (kursi panjang) where
// Dimas falls asleep, his football on the floor, and the floating explainer board (otak) in the last take.
import {Z0, KURSI, KURSI2, DOOR, X1, WIN, ruangSolids, type Box, type V3} from '../10_bantal/bantalData';
export {Z0, KURSI, KURSI2, DOOR, X1, WIN, type V3, type Box};
export const SOFA = {x: -0.35, z: -1.9, w: 1.75, d: 0.62, h: 0.42};
export const SOFA_SEAT: V3 = [SOFA.x + 0.25, 0, SOFA.z + SOFA.d / 2 + 0.03];       // Dimas sitting (the card just in front of the seat)
export const LIE_P: V3 = [SOFA.x - SOFA.w / 2 + 0.95, 0, SOFA.z + 0.12], LIE_Y = SOFA.h + 0.1;   // lying: the feet end, lifted onto the seat
export const NENEK_SEAT: V3 = [KURSI.x, 0, KURSI.z - 0.04];
export const IBU_SEAT: V3 = [KURSI2.x, 0, KURSI2.z - 0.04];
export const DOOR_IN: V3 = [X1 - 0.45, 0, (DOOR.z0 + DOOR.z1) / 2], TERAS: V3 = [X1 + 1.0, 0, (DOOR.z0 + DOOR.z1) / 2], YARD: V3 = [X1 + 3.4, 0, (DOOR.z0 + DOOR.z1) / 2];
export const BOLA_FLOOR: V3 = [1.5, 0.11, 1.35];
export const CLOCK_P: V3 = [1.4, 2.0, Z0 + 0.03];
export const BOARD: V3 = [-0.1, 1.78, -2.75];                                        // the explainer board floats here (nanti)
export function linglungSolids(): Box[] {
  const S = SOFA, o = ruangSolids();
  o.push([S.x - S.w / 2, S.x + S.w / 2, 0, S.h, S.z - S.d / 2, S.z + S.d / 2, 'kursi panjang']);
  return o;
}
