// DATA - "Jangan Foto Bertiga, Nanti yang Tengah Kena Sial": a school yard (halaman sekolah) on graduation day around the origin.
// The school's facade faces +z at z = FACADE (classrooms behind it), a concrete walk in front of it, then the grass yard where the
// photo is taken; the flag pole stands west, a blue graduation tent with chairs east, the school fence + gate far on the +z side.
// The three friends pose on the line z = 0 facing +z; Pak Darto's tripod camera stands at TRIPOD looking back at them (-z).
// Far west (x = SX) an old photo studio for the "kata orang tua dulu" legend; far east (x = RX0 ...) three small bedrooms.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const FACADE = -5.0, WALK1 = -3.4, FENCE_Z = 13;
export const SCHOOL = {x0: -13, x1: 13, h: 3.2, d: 7};
export const FLAG: V3 = [-7.2, 0, -2.4];
export const TENT = {x0: 5.2, x1: 10.8, z0: 2.6, z1: 7.4, h: 2.6};
export const TRIPOD: V3 = [0, 0, 3.0];                  // the camera's lens at y 1.15, facing -z
export const LENS_Y = 1.15;
export const DARTO_CAM: V3 = [0.42, 0, 3.42];           // Pak Darto behind / beside the tripod
// the three friends, first line-up (Bayu in the middle), and the final line-up with the gap for Pak Darto
export const SPOT: Record<string, V3> = {putri: [-0.52, 0, 0], bayusmp: [0, 0, 0], dimas: [0.52, 0, 0]};
export const SPOT2: Record<string, V3> = {bayusmp: [-1.12, 0, 0], putri: [-0.6, 0, 0], dimas: [0.62, 0, 0]};
export const MID: V3 = [0.02, 0, 0.05];                 // Pak Darto's spot in the middle
export const FALL: V3 = [0.86, 0, 0.62];                // his feet where he lands: lying (roll +90 deg) his body spans x 0.86 .. -0.8, across the middle
// trees (mango) and extras' spots
export const TREES: V3[] = [[-10.5, 0, 1.5], [9.6, 0, -2.6], [-12.5, 0, 8.5], [13.5, 0, 6.5]];
// ---- legend: the old photo studio ----
export const SX = -60, SZ = 0;
export const S_CAM: V3 = [SX - 0.2, 0, SZ + 3.4];             // the old box camera on its wooden tripod, facing -z
// ---- the bedrooms (open on the +z side): back wall at z = RZ - 1.4, the framed photo above the bed ----
export const ROOMS: {x: number; wall: string; floor: string; bed: string}[] = [
  {x: 60, wall: '#8fc4d8', floor: '#b88a5a', bed: '#2f6fa8'},    // Dimas
  {x: 72, wall: '#f2c4c8', floor: '#c8a070', bed: '#c84a6a'},    // Putri
  {x: 84, wall: '#c8dca0', floor: '#a8784a', bed: '#e8a030'},    // Bayu
];
export const RZ = 0;
export const FRAME_Y = 1.5, FRAME_W = 0.9, FRAME_H = 0.66;     // the framed photo (centre height, size); landscape print
export const frameP = (i: number): V3 => [ROOMS[i].x, FRAME_Y, RZ - 1.4 + 0.07];

export function fotoSolids(): Box[] {
  const o: Box[] = [];
  const S = SCHOOL;
  o.push([S.x0, S.x1, 0, S.h + 1.6, FACADE - S.d, FACADE, 'gedung sekolah']);
  o.push([FLAG[0] - 0.08, FLAG[0] + 0.08, 0, 7, FLAG[2] - 0.08, FLAG[2] + 0.08, 'tiang bendera']);
  o.push([FLAG[0] - 0.7, FLAG[0] + 0.7, 0, 0.3, FLAG[2] - 0.7, FLAG[2] + 0.7, 'alas tiang bendera']);
  for (const t of TREES) o.push([t[0] - 0.3, t[0] + 0.3, 0, 3.2, t[2] - 0.3, t[2] + 0.3, 'pohon mangga']);
  const T = TENT; for (const x of [T.x0, T.x1]) for (const z of [T.z0, T.z1]) o.push([x - 0.06, x + 0.06, 0, T.h, z - 0.06, z + 0.06, 'tiang tenda']);
  o.push([T.x0 - 0.3, T.x1 + 0.3, T.h, T.h + 1.2, T.z0 - 0.3, T.z1 + 0.3, 'atap tenda']);
  for (let r = 0; r < 3; r++) o.push([T.x0 + 0.5, T.x1 - 0.5, 0, 0.45, T.z0 + 1.1 + r * 1.2, T.z0 + 1.5 + r * 1.2, 'kursi tenda']);
  o.push([-30, 30, 0, 1.6, FENCE_Z, FENCE_Z + 0.2, 'pagar sekolah']);
  o.push([TRIPOD[0] - 0.22, TRIPOD[0] + 0.22, 0, 1.32, TRIPOD[2] - 0.22, TRIPOD[2] + 0.22, 'tripod kamera']);
  // legend studio
  o.push([SX - 3, SX + 3, 0, 3, SZ - 1.6, SZ - 1.45, 'latar studio']);
  o.push([S_CAM[0] - 0.3, S_CAM[0] + 0.3, 0, 1.5, S_CAM[2] - 0.3, S_CAM[2] + 0.35, 'kamera kotak']);
  // bedrooms: back wall, west wall, bed
  for (const r of ROOMS) {
    o.push([r.x - 2.4, r.x + 2.4, 0, 2.7, RZ - 1.55, RZ - 1.4, 'dinding kamar']);
    o.push([r.x - 2.55, r.x - 2.4, 0, 2.7, RZ - 1.55, RZ + 2.6, 'dinding samping']);
    o.push([r.x - 1.0, r.x + 1.0, 0, 0.45, RZ - 1.38, RZ - 0.4, 'kasur']);
  }
  return o;
}
