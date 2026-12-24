// DATA - "Jangan Keramas Saat Jumat Kliwon": the yard (natah) of a Balinese family house, seen from the +z side: a brick wall with its roofed gate
// (angkul-angkul) at the back left, the main house (bale daja) with a thatched roof and a veranda at the back right, an open pavilion (bale) on the left,
// a frangipani tree, a clay water jar, and the paved washing spot in the middle. The camera always looks toward -z.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const WALL_Z = -5.2, WALL_H = 1.55, WALL_T = 0.36;
export const GATE = {x: -4.6, w: 1.3, h: 2.25, pw: 0.62, pd: 0.8};                                   // opening width, pillar height / width / depth
export const METEN = {x0: 1.3, x1: 7.3, z0: -4.6, z1: -1.0, h: 0.4, bx0: 1.75, bx1: 6.85, bz0: -4.5, bz1: -2.4, top: 2.55, rise: 1.8, posts: [1.5, 3.3, 5.3, 7.1], pz: -1.16};
export const BALE = {x0: -9.4, x1: -6.6, z0: -2.7, z1: -0.6, h: 0.3, seat: 0.52, top: 2.2, rise: 1.45};
export const KAMBOJA: V3[] = [[-2.75, 0, -2.6], [8.7, 0, -2.0], [-10.8, 0, -3.6]];
export const PALMS: V3[] = [[-7.4, 0, -9.2], [-1.6, 0, -8.6], [2.6, 0, -9.8], [9.6, 0, -8.4], [-12.6, 0, -8.8]];
export const BANANAS: V3[] = [[-12.4, 0, -4.2], [0.2, 0, -7.0], [10.6, 0, -4.4]];
export const PURA: V3[] = [[9.6, 0, -4.0], [10.9, 0, -3.6]];                                          // two small family shrines in the far right corner
export const KAL: V3 = [1.5, 1.56, METEN.pz + 0.13];                                                  // the wall calendar on the veranda post
export const RAK = {x: 0.35, z: -0.82, w: 1.35, d: 0.34, h: 0.36};                                    // the low bench with the shampoo and the basin
export const SAMPO_R: V3 = [0.82, 0.36, -0.8], BASKOM_R: V3 = [-0.02, 0.36, -0.82];
export const GENTONG: V3 = [-2.2, 0, 0.7];
export const PAVE = {x: -0.95, z: 1.15, r: 2.05};
// ---- people ----
export const K_GATE: V3 = [GATE.x, 0, -4.4], K_DEBU: V3 = [-0.6, 0, 0.55], K_AMBIL: V3 = [0.4, 0, -0.32], K_BICARA: V3 = [0.72, 0, 0.12];
export const D_JAUH: V3 = [4.35, 0, 0.1], D_TEGUR: V3 = [1.98, 0, 0.0];
export const K_CUCI: V3 = [-1.1, 0, 1.2], BASKOM_C: V3 = [-1.1, 0, 1.68];
export const IJUK: V3 = [-0.735, 0, 1.4];                                                             // the bristles of the broom on the floor, at Kadek's right hand
export const SAPU = {head: [-0.74, 0, 1.36] as V3, end: [0.52, 0, 0.98] as V3};
export const K_PANIK: V3 = [-0.6, 0, 0.72], D_SIRAM: V3 = [0.08, 0, 0.7], D_JELAS: V3 = [0.5, 0, 0.62];
export const LEG_K: V3 = [-5.0, 0, -2.5], LEG_T: V3 = [-3.98, 0, -2.42], LEG_G: V3 = [-5.95, 0, -2.75];
export const K_BALE: V3 = [-8.12, 0.17, -0.53], D_BALE: V3 = [-7.55, 0.2, -0.95];
export const D_AKHIR: V3 = [0.65, 0, 0.55], SAPU_B: V3 = [-0.42, 0, 1.42], K_GOSOK: V3 = [-0.86, 0, 1.24], BASKOM_A: V3 = [-1.55, 0, 1.55];

const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function yardSolids(): Box[] { const o: Box[] = [], G = GATE, M = METEN, B = BALE, gx0 = G.x - G.w / 2 - G.pw, gx1 = G.x + G.w / 2 + G.pw;
  o.push([-15, gx0, 0, WALL_H, WALL_Z - WALL_T / 2, WALL_Z + WALL_T / 2, 'tembok'], [gx1, 13, 0, WALL_H, WALL_Z - WALL_T / 2, WALL_Z + WALL_T / 2, 'tembok']);
  for (const s of [-1, 1]) o.push(bx(G.x + s * (G.w + G.pw) / 2, WALL_Z, G.pw, G.pd, G.h, 'pilar gapura')); o.push([gx0 - 0.35, gx1 + 0.35, G.h, G.h + 1.2, WALL_Z - 0.9, WALL_Z + 0.9, 'atap gapura']);
  o.push([M.x0, M.x1, 0, M.h, M.z0, M.z1, 'lantai meten'], [M.bx0, M.bx1, M.h, M.top + 0.1, M.bz0, M.bz1, 'meten'], [M.x0 - 0.7, M.x1 + 0.7, M.top, M.top + M.rise, M.z0 - 0.5, M.z1 + 0.7, 'atap meten'], [3.6, 5.0, 0, 0.2, M.z1, M.z1 + 0.4, 'anak tangga']);
  for (const x of M.posts) o.push(bx(x, M.pz, 0.18, 0.18, M.top, 'tiang meten'));
  o.push([B.x0, B.x1, 0, B.seat, B.z0, B.z1, 'bale']); for (const x of [B.x0 + 0.12, B.x1 - 0.12]) for (const z of [B.z0 + 0.12, B.z1 - 0.12]) o.push(bx(x, z, 0.16, 0.16, B.top, 'tiang bale')); o.push([B.x0 - 0.6, B.x1 + 0.6, B.top, B.top + B.rise, B.z0 - 0.6, B.z1 + 0.6, 'atap bale']);
  for (const p of KAMBOJA) o.push(bx(p[0], p[2], 0.3, 0.3, 1.4, 'kamboja')); for (const p of PALMS) o.push(bx(p[0], p[2], 0.4, 0.4, 7, 'kelapa')); for (const p of BANANAS) o.push(bx(p[0], p[2], 0.5, 0.5, 2.6, 'pisang')); for (const p of PURA) o.push(bx(p[0], p[2], 0.8, 0.8, 2.6, 'sanggah'));
  o.push(bx(RAK.x, RAK.z, RAK.w, RAK.d, RAK.h, 'rak'), bx(GENTONG[0], GENTONG[2], 0.72, 0.72, 0.72, 'gentong'), bx(LEG_G[0], LEG_G[2], 0.72, 0.72, 0.72, 'gentong lama'));
  return o; }
