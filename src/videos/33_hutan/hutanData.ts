// DATA - "Jangan Memanggil Nama di Hutan, Nanti Setan yang Menyahut": a forest path at the edge of a kampung in Rokan Hulu, Riau. The path runs along x (z -0.4 .. 1.2), the camera
// stays on its +z side. From the left: the rattan clump where Atuk works, a stretch of path, the big bush, the big tree with the low branch (leaf clump = where the beo hides).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const POHON = {x: 3.0, z: -0.8, r: 0.52};
/** the low branch: from the trunk to the left, rising a little */
export const CB0: V3 = [2.78, 2.2, -0.58], CB1: V3 = [0.72, 2.54, -0.36], CBR = 0.075;
const cab = (x: number): V3 => { const k = (CB0[0] - x) / (CB0[0] - CB1[0]); return [x, CB0[1] + (CB1[1] - CB0[1]) * k + CBR * 0.9, CB0[2] + (CB1[2] - CB0[2]) * k]; };
export const BEO_DALAM: V3 = cab(2.2), BEO_LUAR: V3 = cab(1.42);                          // the beo inside the leaves; out on the open branch
export const RIMBUN: V3 = [2.2, 2.62, -0.24];                                             // the leaf clump on the branch
export const SEMAK: V3 = [0.22, 0, -0.5];                                                 // the big bush Atuk comes out of
export const ROTAN: V3 = [-5.5, 0, -1.15];                                                // the rattan clump
// ---- where people stand ----
export const A_ROTAN: V3 = [-4.72, 0, 0.3], B_ROTAN: V3 = [-3.72, 0, 0.55], B_TERIAK: V3 = [1.5, 0, 0.5], B_PELUK: V3 = [2.64, 0, 0.3], B_DENGAR: V3 = [1.44, 0, 0.5], B_DEKAT: V3 = [1.22, 0, 0.52];
export const A_SEMAK: V3 = [0.24, 0, -1.02], A_CERITA: V3 = [0.62, 0, 0.3], A_SORE: V3 = [0.55, 0, 0.3], B_SORE: V3 = [1.2, 0, 0.5];
export const L_BUJANG: V3 = [1.95, 0, 0.45], L_DATUK: V3 = [0.62, 0, 0.3], L_SETAN: V3 = [3.72, 0, -0.62];   // the legend (sepia), at the same tree
/** trunks: [x, z, radius]; the first row stays behind the bush and the rattan */
export const BATANG: [number, number, number][] = [[-9.9, -1.9, 0.3], [-8.2, -2.7, 0.24], [-6.9, -1.9, 0.34], [-4.2, -2.5, 0.26], [-2.6, -1.9, 0.36], [-1.2, -2.8, 0.22], [1.35, -2.7, 0.27], [4.75, -2.1, 0.3], [6.2, -2.8, 0.25], [7.6, -1.9, 0.34], [9.4, -2.6, 0.28], [-11.8, -2.6, 0.32]];
const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export const hutanSolids = (): Box[] => [bx(POHON.x, POHON.z, 1.0, 0.96, 7, 'pohon besar'), bx(SEMAK[0], SEMAK[2], 1.3, 0.4, 0.68, 'semak'), bx(ROTAN[0], ROTAN[2], 0.9, 0.5, 2.2, 'rumpun rotan'), ...BATANG.map(([x, z, r]) => bx(x, z, r * 2, r * 2, 7, 'batang'))];
