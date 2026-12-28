// DATA - "Jangan Duduk di Atas Bantal, Nanti Bisulan": the ruang tamu of Udin's house around the origin (TV on a low cabinet against
// the back wall z = Z0, the family faces -z to watch it; Nenek's wooden armchair on the left, Udin's tall dingklik in the middle, a
// second chair on the right; the front door in the east wall opens onto the teras), and Udin's bedroom at night (09_rezeki's kamar, KX 80).
// Sitting on the bantal raises the sitter by the pillow's thickness (BANTAL_H): the rig puts the hips at ~0.5 x scale.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const X0 = -3.0, X1 = 3.0, Z0 = -4.4, Z1 = 3.4, CEIL = 2.9, WT = 0.12;
export const DOOR = {z0: 1.6, z1: 2.55, h: 2.1};                                   // east wall doorway (to the teras)
export const WIN = {x0: -2.55, x1: -1.45, y0: 0.9, y1: 1.95};                        // window in the back wall, left of the TV
export const CAB = {x: 0.2, z: Z0 + 0.3, w: 1.3, d: 0.46, h: 0.5};                   // TV cabinet
export const TV = {x: 0.2, y: CAB.h, w: 0.86, h: 0.6, d: 0.36, z: CAB.z};            // the box TV on it (screen faces +z)
export const SCREEN: V3 = [TV.x, TV.y + TV.h / 2 + 0.02, TV.z + TV.d / 2 + 0.012];
export const BANTAL_H = 0.12;
export const DINGKLIK = {x: 0.3, z: 0.55, w: 0.34, d: 0.28, h: 0.31};              // Udin's tall wooden stool
export const KURSI = {x: -1.15, z: 0.7, w: 0.62, d: 0.56, h: 0.45};                // Nenek's wooden armchair (seat height)
export const KURSI2 = {x: 1.75, z: 0.2, w: 0.62, d: 0.56, h: 0.45};                // the other chair
export const MEJA = {x: -2.3, z: -0.9, w: 0.7, d: 0.45, h: 0.42};                 // low table with a jar of kerupuk
// seats (the person's p; y = the pillow when they sit on the bantal)
export const UDIN_SEAT: V3 = [DINGKLIK.x, 0, DINGKLIK.z - DINGKLIK.d / 2 - 0.03];   // the card stands just in front of the seat, so the seat hides behind him
export const NENEK_SEAT: V3 = [KURSI.x, 0, KURSI.z - 0.04];
/** the bantal on the dingklik (top of the stool), on the armchair at the end */
export const BANTAL_DINGKLIK: V3 = [DINGKLIK.x, DINGKLIK.h, DINGKLIK.z];
export const BANTAL_KURSI: V3 = [KURSI.x, KURSI.h, KURSI.z + 0.03];
// pagi: where people stand
export const IBU_P: V3 = [0.95, 0, 1.15], UDIN_P: V3 = [-0.05, 0, 1.35];
export const REMOTE_FLOOR: V3 = [0.62, 0.012, 1.55];
// outside the door
export const TERAS_X = 4.6;

// ---- Udin's bedroom = 09_rezeki's kamar (bed along z at the back wall) ----
export const KX = 80;
export const UDIN_BED: V3 = [79.5, 0.14, -1.0];

export function ruangSolids(): Box[] {
  const o: Box[] = [];
  o.push([X0 - WT, X1 + WT, 0, CEIL, Z0 - WT, Z0, 'wall back'], [X0 - WT, X1 + WT, 0, CEIL, Z1, Z1 + WT, 'wall front']);
  o.push([X0 - WT, X0, 0, CEIL, Z0, Z1, 'wall W']);
  o.push([X1, X1 + WT, 0, CEIL, Z0, DOOR.z0, 'wall E'], [X1, X1 + WT, 0, CEIL, DOOR.z1, Z1, 'wall E'], [X1, X1 + WT, DOOR.h, CEIL, DOOR.z0, DOOR.z1, 'wall E']);
  o.push([X0 - WT, X1 + WT, CEIL, CEIL + 0.1, Z0 - WT, Z1 + WT, 'ceiling']);
  o.push([CAB.x - CAB.w / 2, CAB.x + CAB.w / 2, 0, CAB.h, CAB.z - CAB.d / 2, CAB.z + CAB.d / 2, 'tv cabinet']);
  o.push([TV.x - TV.w / 2, TV.x + TV.w / 2, TV.y, TV.y + TV.h, TV.z - TV.d / 2, TV.z + TV.d / 2, 'tv']);
  const D = DINGKLIK; o.push([D.x - D.w / 2, D.x + D.w / 2, 0, D.h, D.z - D.d / 2, D.z + D.d / 2, 'dingklik']);
  for (const K of [KURSI, KURSI2]) o.push([K.x - K.w / 2, K.x + K.w / 2, 0, K.h, K.z - K.d / 2, K.z + K.d / 2, 'kursi']);
  const M = MEJA; o.push([M.x - M.w / 2, M.x + M.w / 2, 0, M.h, M.z - M.d / 2, M.z + M.d / 2, 'meja']);
  return o;
}
