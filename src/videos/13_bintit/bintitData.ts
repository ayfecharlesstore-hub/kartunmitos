// DATA - "Jangan Mengintip Orang Mandi, Nanti Bintitan": Tono's house around the origin (the ruang tengah: the kamar mandi door and
// the curtained doorway to the dapur in the back wall z = Z0, a padasan (clay water jar with a spout) between them, the dining table
// with Nenek on the right, a window in the west wall, the front door in the east wall), the small bathroom behind the back wall,
// the puskesmas room at x 40, and the kampung (engine kit) for the game of kelereng in front of the yellow house (x 19.6).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const X0 = -3.2, X1 = 3.2, Z0 = -2.6, Z1 = 5.2, CEIL = 2.8, WT = 0.12;
export const KM = {x0: -1.25, x1: -0.35, h: 2.0};                           // the kamar mandi door in the back wall (hinge at x0, opens inward)
export const KM_X = (KM.x0 + KM.x1) / 2;
export const KEYHOLE: V3 = [KM.x1 - 0.12, 0.86, Z0 + 0.03];                // the keyhole under the handle
export const DAPUR = {x0: 2.1, x1: 2.9, h: 2.0};                            // doorway to the dapur with a batik curtain
export const BATH = {x0: -2.1, x1: 0.5, z0: -4.7};                         // the bathroom box behind the back wall
export const BAK = {x0: -2.0, x1: -1.0, z0: -4.6, z1: -3.9, h: 0.75};       // the tiled water tub
export const DOOR_E = {z0: 1.6, z1: 2.5, h: 2.1};                           // the front door (east wall, open)
export const WIN = {z0: -1.2, z1: 0.0, y0: 0.9, y1: 1.9};                   // window in the west wall
export const PADASAN: V3 = [0.75, 0, Z0 + 0.38];                            // the clay jar on its brick stand (spout faces +z)
export const PAD_H = 0.5, PAD_R = 0.27;
export const SPOUT: V3 = [PADASAN[0], PAD_H + 0.17, PADASAN[2] + PAD_R + 0.1];
export const MEJA = {x: 2.0, z: 0.55, w: 1.3, d: 0.8, h: 0.74};
export const KURSI = {x: 2.0, z: -0.25, w: 0.46, d: 0.44, h: 0.45};        // Nenek's chair, behind the table (she faces +z)
export const NENEK_SEAT: V3 = [KURSI.x, 0, KURSI.z + KURSI.d / 2 + 0.03];
export const CLOCK: V3 = [1.35, 2.05, Z0 + 0.03];
// where people stand
export const TONO_DOOR: V3 = [KM.x1 - 0.12, 0, Z0 + 0.42];                 // at the keyhole
export const TONO_KNOCK: V3 = [KM_X + 0.1, 0, Z0 + 0.62];
export const IBU_BEHIND: V3 = [0.55, 0, Z0 + 1.35];
export const TONO_WASH: V3 = [PADASAN[0] + 0.4, 0, Z0 + 0.95];
export const DAPUR_IN: V3 = [(DAPUR.x0 + DAPUR.x1) / 2, 0, Z0 - 0.7];
// ---- the puskesmas room at x 40 ----
export const PX = 40, PZ0 = -2.4, PZ1 = 5.0, PW = 3.0;
export const DESK = {x: PX + 1.25, z: PZ0 + 0.75, w: 1.2, d: 0.6, h: 0.75};
export const BED = {x: PX - 2.1, z: PZ0 + 1.4, w: 0.75, d: 1.9, h: 0.62};
export const STOOL = {x: PX, z: -0.25, w: 0.34, h: 0.42};
export const TONO_STOOL: V3 = [STOOL.x, 0, STOOL.z + 0.2];
export const BIDAN_P: V3 = [PX + 0.75, 0, -0.45], IBU_PUSK: V3 = [PX - 0.75, 0, -0.55];
export const POSTER: V3 = [PX - 0.1, 1.55, PZ0 + 0.02];
// ---- kelereng in the kampung: a circle scratched in the dirt yard in front of the yellow house ----
export const RING: V3 = [19.4, 0, 1.9];
export const KIDS: [string, V3][] = [['tono', [19.95, 0, 2.6]], ['joko', [18.6, 0, 2.05]], ['anak1', [20.35, 0, 1.6]], ['bocah1', [19.4, 0, 1.15]]];

export function rumahSolids(): Box[] {
  const o: Box[] = [];
  o.push([X0 - WT, KM.x0, 0, CEIL, Z0 - WT, Z0, 'wall back'], [KM.x1, DAPUR.x0, 0, CEIL, Z0 - WT, Z0, 'wall back'], [DAPUR.x1, X1 + WT, 0, CEIL, Z0 - WT, Z0, 'wall back']);
  o.push([KM.x0, KM.x1, KM.h, CEIL, Z0 - WT, Z0, 'wall back lintel'], [DAPUR.x0, DAPUR.x1, DAPUR.h, CEIL, Z0 - WT, Z0, 'wall back lintel']);
  o.push([X0 - WT, X1 + WT, 0, CEIL, Z1, Z1 + WT, 'wall front'], [X0 - WT, X0, 0, CEIL, Z0, Z1, 'wall W']);
  o.push([X1, X1 + WT, 0, CEIL, Z0, DOOR_E.z0, 'wall E'], [X1, X1 + WT, 0, CEIL, DOOR_E.z1, Z1, 'wall E'], [X1, X1 + WT, DOOR_E.h, CEIL, DOOR_E.z0, DOOR_E.z1, 'wall E lintel']);
  o.push([X0 - WT, X1 + WT, CEIL, CEIL + 0.1, Z0 - WT, Z1 + WT, 'ceiling']);
  // the bathroom box (walls + tub) and the dapur passage behind the curtain
  o.push([BATH.x0 - WT, BATH.x0, 0, CEIL, BATH.z0, Z0, 'bath wall'], [BATH.x1, BATH.x1 + WT, 0, CEIL, BATH.z0, Z0, 'bath wall'], [BATH.x0, BATH.x1, 0, CEIL, BATH.z0 - WT, BATH.z0, 'bath wall']);
  o.push([BAK.x0, BAK.x1, 0, BAK.h, BAK.z0, BAK.z1, 'bak mandi']);
  o.push([DAPUR.x0 - WT, DAPUR.x0, 0, CEIL, Z0 - 1.6, Z0, 'dapur wall'], [DAPUR.x1, DAPUR.x1 + WT, 0, CEIL, Z0 - 1.6, Z0, 'dapur wall']);
  o.push([PADASAN[0] - PAD_R, PADASAN[0] + PAD_R, 0, PAD_H + 2 * PAD_R, PADASAN[2] - PAD_R, PADASAN[2] + PAD_R, 'padasan']);
  const M = MEJA; o.push([M.x - M.w / 2, M.x + M.w / 2, 0, M.h, M.z - M.d / 2, M.z + M.d / 2, 'meja']);
  const K = KURSI; o.push([K.x - K.w / 2, K.x + K.w / 2, 0, K.h, K.z - K.d / 2, K.z + K.d / 2, 'kursi']);
  return o;
}
export function puskesmasSolids(): Box[] {
  const o: Box[] = [], x0 = PX - PW, x1 = PX + PW;
  o.push([x0 - WT, x1 + WT, 0, CEIL, PZ0 - WT, PZ0, 'pusk wall'], [x0 - WT, x1 + WT, 0, CEIL, PZ1, PZ1 + WT, 'pusk wall'], [x0 - WT, x0, 0, CEIL, PZ0, PZ1, 'pusk wall'], [x1, x1 + WT, 0, CEIL, PZ0, PZ1, 'pusk wall']);
  o.push([x0 - WT, x1 + WT, CEIL, CEIL + 0.1, PZ0 - WT, PZ1 + WT, 'ceiling']);
  const D = DESK; o.push([D.x - D.w / 2, D.x + D.w / 2, 0, D.h, D.z - D.d / 2, D.z + D.d / 2, 'meja bidan']);
  const B = BED; o.push([B.x - B.w / 2, B.x + B.w / 2, 0, B.h, B.z - B.d / 2, B.z + B.d / 2, 'ranjang periksa']);
  o.push([STOOL.x - STOOL.w / 2, STOOL.x + STOOL.w / 2, 0, STOOL.h, STOOL.z - STOOL.w / 2, STOOL.z + STOOL.w / 2, 'bangku']);
  o.push([x1 - 0.45, x1, 0, 1.8, -0.6, 0.6, 'lemari obat']);
  return o;
}
