// DATA - "Kejatuhan Cicak, Tanda Bakal Sial": a kelas 4 SD classroom around the origin (board on the front wall at z = Z0, the class
// faces -z), two columns of double desks with low benches, the teacher's desk front right, windows on the east wall, the door on the
// west wall; and, far to the east, Doni's little room at night for the "semalam" flashback.
// The cast is small (kids ~0.8 m sitting), so the room is sized to them: ceiling 2.7 m.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const X0 = -3.6, X1 = 3.6, Z0 = -4.2, Z1 = 4.4, CEIL = 2.7, WT = 0.12;   // room interior, wall thickness
export const BOARD = {x0: -1.9, x1: 1.1, y0: 0.8, y1: 1.9, z: Z0 + 0.06};          // whiteboard (front face)
export const DOOR = {z0: 2.9, z1: 3.85, h: 2.05};                                     // west wall doorway
export const WINDOWS = [-2.6, 0.0, 2.6];                                              // east wall window centres (z), 1.2 wide, sill 0.85, top 2.05
export const WIN_W = 1.2, WIN_Y0 = 0.85, WIN_Y1 = 2.05;
export const COLS = [-1.2, 1.2], ROWS = [-0.9, 0.45, 1.8];                            // double desks: centre x of each column, centre z of each row
export const DESK = {w: 0.95, d: 0.38, h: 0.36}, BENCH = {w: 0.95, d: 0.22, h: 0.16, dz: 0.36};   // bench centre = desk z + dz
export const TDESK = {x: 2.1, z: -2.9, w: 1.05, d: 0.55, h: 0.62};                  // teacher's desk
// seats: kid -> [x, 0, z] (on the bench, behind the desk)
const seat = (c: number, r: number, side: -1 | 1): V3 => [COLS[c] + side * 0.24, 0, ROWS[r] + BENCH.dz];
export const SEATS: Record<string, V3> = {
  murid1: seat(0, 0, -1), doni: seat(0, 0, 1), murid2: seat(1, 0, -1), murid3: seat(1, 0, 1),
  murid4: seat(0, 1, -1), murid5: seat(0, 1, 1), murid6: seat(1, 1, -1), murid7: seat(1, 1, 1),
  murid8: seat(0, 2, -1), murid9: seat(1, 2, -1),
};
export const DONI = SEATS.doni;
/** Doni's head top (sitting, kid scale 0.62): where the cicak lands */
export const DONI_HEAD: V3 = [DONI[0], 0.86, DONI[2] - 0.02];
export const GURU_BOARD: V3 = [0.3, 0, -3.6], GURU_DESK: V3 = [1.15, 0, -3.45];
// the cicak's marks on the ceiling
export const C_START: V3 = [0.2, CEIL, -1.6], C_STOP: V3 = [DONI[0], CEIL, DONI[2] - 0.02];
export const C_FRONT: V3 = [-2.2, CEIL, -1.6], C_END: V3 = [0.0, CEIL, 1.2];
// ---- the flashback room (semalam), far east ----
export const KX = 24, KZ = 0;                                                         // room centre; back wall at KZ - 1.6
export const KAMAR = {x0: KX - 2.2, x1: KX + 2.2, z0: KZ - 1.6, z1: KZ + 3.4, h: 2.6};
export const K_TABLE: V3 = [KX, 0, KZ - 0.15], K_SEAT: V3 = [KX, 0, KZ - 0.6];   // the table is on the camera side of Doni
export const K_LAMP: V3 = [KX + 0.5, 0.36, KZ - 0.28];

export function kelasSolids(): Box[] {
  const o: Box[] = [];
  // walls (window and door gaps open)
  o.push([X0 - WT, X1 + WT, 0, CEIL, Z0 - WT, Z0, 'wall front'], [X0 - WT, X1 + WT, 0, CEIL, Z1, Z1 + WT, 'wall back']);
  o.push([X0 - WT, X0, 0, CEIL, Z0, DOOR.z0, 'wall W'], [X0 - WT, X0, 0, CEIL, DOOR.z1, Z1, 'wall W'], [X0 - WT, X0, DOOR.h, CEIL, DOOR.z0, DOOR.z1, 'wall W']);
  let z = Z0; for (const c of WINDOWS) { o.push([X1, X1 + WT, 0, CEIL, z, c - WIN_W / 2, 'wall E']); o.push([X1, X1 + WT, 0, WIN_Y0, c - WIN_W / 2, c + WIN_W / 2, 'wall E'], [X1, X1 + WT, WIN_Y1, CEIL, c - WIN_W / 2, c + WIN_W / 2, 'wall E']); z = c + WIN_W / 2; }
  o.push([X1, X1 + WT, 0, CEIL, z, Z1, 'wall E']);
  o.push([X0 - WT, X1 + WT, CEIL, CEIL + 0.1, Z0 - WT, Z1 + WT, 'ceiling']);
  // furniture
  for (const c of COLS) for (const r of ROWS) {
    o.push([c - DESK.w / 2, c + DESK.w / 2, 0, DESK.h, r - DESK.d / 2, r + DESK.d / 2, 'desk']);
    o.push([c - BENCH.w / 2, c + BENCH.w / 2, 0, BENCH.h, r + BENCH.dz - BENCH.d / 2, r + BENCH.dz + BENCH.d / 2, 'bench']);
  }
  const T = TDESK; o.push([T.x - T.w / 2, T.x + T.w / 2, 0, T.h, T.z - T.d / 2, T.z + T.d / 2, 'teacher desk']);
  return o;
}
export function kamarSolids(): Box[] {
  const K = KAMAR, o: Box[] = [];
  o.push([K.x0 - WT, K.x1 + WT, 0, K.h, K.z0 - WT, K.z0, 'kamar back'], [K.x0 - WT, K.x0, 0, K.h, K.z0, K.z1, 'kamar W'], [K.x1, K.x1 + WT, 0, K.h, K.z0, K.z1, 'kamar E']);
  o.push([K.x0 - WT, K.x1 + WT, K.h, K.h + 0.1, K.z0 - WT, K.z1, 'kamar ceiling']);
  o.push([K_TABLE[0] - 0.45, K_TABLE[0] + 0.45, 0, 0.36, K_TABLE[2] - 0.22, K_TABLE[2] + 0.22, 'kamar table']);
  return o;
}
