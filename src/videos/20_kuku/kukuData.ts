// DATA - "Jangan Menggigit Kuku, Nanti Umurnya Pendek". Four places, far apart so no set shows in another's frame:
//   teras  - the kampung house front at the origin (17_biji's Teras: facade, open door, tiled teras raised 0.5, Nenek's chair, a little
//            table with tea, the yard). The sepia legend and the morning talk ("Nek, umurku masih panjang, kan?") are here.
//   kamar  - Dewi's bedroom at night (18_sapu's KamarSinta at KX 40: a bed along x, pillow at the west end, nightstand + lamp, window)
//   mimpi  - the birthday dream at DX 80: a pastel party room (dream sky backdrop, bunting, balloons), a table with a two-tier cake and
//            eight candles that vanish one by one (little puffs), two party guests
//   balai  - the balai desa at BX 120: an open pendopo (raised floor, joglo roof) with a "LOMBA MEWARNAI" banner between its front posts,
//            the children and parents sitting on the floor's front edge, Pak RT with a microphone behind the judges' table (trophies,
//            drawings) on the grass east of them, an easel of coloured drawings; grass field, dirt road, houses, palms, a flagpole.
//   Camera az 0 = the camera on the +z (south) side, looking north.
import {HOUSE, TERAS, DOOR, CHAIR, MEJA, POSTS, ROOF, MANGO, FENCE_Z, terasSolids, type V3, type Box} from '../17_biji/bijiData';
import {KX, KROOM, KBED, KNIGHT, KWIN, SINTA_TIDUR, SINTA_DUDUK} from '../18_sapu/sapuData';
export type {V3, Box};
export {HOUSE, TERAS, DOOR, CHAIR, MEJA, POSTS, ROOF, MANGO, FENCE_Z, terasSolids, KX, KROOM, KBED, KNIGHT, KWIN};

// ---------------- teras (origin) ----------------
export const NENEK_KURSI: V3 = [CHAIR.x, TERAS.h, CHAIR.z + CHAIR.d / 2 + 0.03];    // Nenek in her chair on the teras
export const DEWI_PINTU: V3 = [1.0, TERAS.h, 0.18];                               // Dewi runs out of the open door
export const DEWI_NENEK: V3 = [1.45, TERAS.h, 1.15];                               // and stands by Nenek's chair (her left)
// legend (sepia): a girl sits on the teras edge biting her nails, an old woman in the yard wags her finger
export const LEG_GADIS: V3 = [-0.4, TERAS.h - 0.3, TERAS.z1 + 0.04];
export const LEG_NENEK: V3 = [1.9, 0, 2.8];

// ---------------- kamar (KX 40, 18_sapu's room) ----------------
export const DEWI_TIDUR: V3 = SINTA_TIDUR;                                        // feet end; roll PI/2 puts the head on the pillow (-x)
export const DEWI_DUDUK: V3 = SINTA_DUDUK;                                        // sitting up on the bed's front edge after waking
export const BANTAL_PANGKU: V3 = [SINTA_DUDUK[0], 0.47, SINTA_DUDUK[2] + 0.1];     // the pillow pulled onto her lap, hands under it

// ---------------- mimpi (DX 80) ----------------
export const DX = 80;
export const DROOM = {x0: DX - 4, x1: DX + 4, z0: -2.6, z1: 5};
export const TABLE = {x: DX + 0.35, z: -0.55, w: 1.3, d: 0.7, h: 0.66};
export const CAKE: V3 = [TABLE.x - 0.3, TABLE.h, TABLE.z + 0.05];                              // two tiers: r 0.27 h 0.17, r 0.19 h 0.13; candles on the top
export const N_LILIN = 6;
export const LILIN: V3[] = Array.from({length: N_LILIN}, (_, i) => { const a = Math.PI * (0.15 + 0.7 * i / (N_LILIN - 1)); return [CAKE[0] - Math.cos(a) * 0.13, CAKE[1] + 0.3, CAKE[2] + Math.sin(a) * 0.07 - 0.02]; });
export const DEWI_PESTA: V3 = [DX - 0.55, 0, -0.35];                              // Dewi beside the cake (west of the table)
export const TAMU: [string, V3][] = [['lala', [DX + 1.35, 0, -0.75]], ['raka', [DX + 1.75, 0, -0.1]]];

// ---------------- balai (BX 120) ----------------
export const BX = 120;
export const BALAI = {x: BX, z: -1.6, w: 6.0, d: 4.0, h: 0.42, post: 2.6};          // pendopo: floor top h, front edge at z = z + d / 2 = 0.4
export const EDGE_Z = BALAI.z + BALAI.d / 2;
/** sitting on the pendopo's front edge (legs over it): p just in front of the edge; kid hips ~0.31 m, adult ~0.44 m above p */
export const SIT = (x: number, kid: boolean): V3 => [x, BALAI.h - (kid ? 0.3 : 0.43), EDGE_Z + 0.04];
export const DEWI_DUDUK_B: V3 = SIT(BX - 0.55, true);
export const NENEK_DUDUK_B: V3 = SIT(BX + 0.12, false);
export const PENONTON: [string, V3][] = [
  ['sari', SIT(BX - 2.55, true)], ['ibu1', SIT(BX - 1.95, false)], ['bima', SIT(BX - 1.25, true)],
  ['joko', SIT(BX + 0.85, true)], ['ibu2', SIT(BX + 1.5, false)], ['rian', SIT(BX + 2.2, true)]];
export const MEJA_JURI = {x: BX + 3.55, z: 2.05, w: 1.5, d: 0.62, h: 0.74};
export const PAKRT: V3 = [BX + 2.5, 0, 1.75];                                              // behind the judges' table, facing the children
export const PIALA_MEJA: V3[] = [[MEJA_JURI.x + 0.3, MEJA_JURI.h, MEJA_JURI.z + 0.05], [MEJA_JURI.x + 0.5, MEJA_JURI.h, MEJA_JURI.z + 0.05], [MEJA_JURI.x + 0.66, MEJA_JURI.h, MEJA_JURI.z + 0.05]];
export const EASEL: V3 = [BX + 5.0, 0, 1.0];                                      // the easel of coloured drawings
export const BANNER = {x: BX, y: 2.2, z: EDGE_Z - 0.06, w: 4.6, h: 0.5};          // between the front posts, over the sitters
// siang: Dewi stands up, walks to the table, takes the trophy from Pak RT, turns to the crowd and lifts it
export const DEWI_BERDIRI: V3 = [BX - 0.55, 0, EDGE_Z + 0.5];
export const DEWI_JUARA: V3 = [BX + 1.75, 0, 1.6];
// akhir (another day, sore): Dewi waits for her turn at a reading contest, standing in front of the pendopo; Nenek on the edge
export const DEWI_ANTRE: V3 = [BX + 0.95, 0, 1.45];
export const ANTRE: [string, V3][] = [['lala', [BX + 1.7, 0, 1.55]], ['udinkecil', [BX + 2.4, 0, 1.6]]];

export function balaiSolids(): Box[] {
  const B = BALAI, o: Box[] = [], b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
  o.push(b(B.x, B.z, B.w / 2 + 0.05, B.d / 2 + 0.05, B.h, 'balai floor'));
  for (const [px, pz] of balaiPosts()) o.push(b(px, pz, 0.1, 0.1, B.post + 0.9, 'balai post'));
  o.push(b(MEJA_JURI.x, MEJA_JURI.z, MEJA_JURI.w / 2, MEJA_JURI.d / 2, MEJA_JURI.h, 'judges table'));
  o.push(b(EASEL[0], EASEL[2], 0.45, 0.3, 1.6, 'easel'));
  o.push(b(BX - 5.6, 6.6, 0.06, 0.06, 7, 'flagpole'));
  for (const [x, z] of PALMS) o.push(b(x, z, 0.22, 0.22, 7, 'palm'));
  for (const [x, z, w] of HOUSES_S) o.push(b(x, z, w / 2, 1.5, 3.6, 'house'));
  for (const [x, z, w] of HOUSES_N) o.push(b(x, z, w / 2, 1.5, 3.6, 'house'));
  return o;
}
export function balaiPosts(): [number, number][] {
  const B = BALAI, x0 = B.x - B.w / 2, x1 = B.x + B.w / 2, z0 = B.z - B.d / 2, z1 = B.z + B.d / 2;
  return [[x0 + 0.15, z0 + 0.15], [x1 - 0.15, z0 + 0.15], [x0 + 0.15, z1 - 0.15], [x1 - 0.15, z1 - 0.15], [B.x - 1.1, B.z - 0.7], [B.x + 1.1, B.z - 0.7], [B.x - 1.1, B.z + 0.7], [B.x + 1.1, B.z + 0.7]];
}
export const PALMS: [number, number][] = [[BX - 9, 5.5], [BX + 10, 6.5], [BX - 10, -5.5], [BX + 9.5, -6], [BX - 4.5, -9.5], [BX + 5, -10]];
export const HOUSES_S: [number, number, number, string, string][] = [[BX - 10, 13.5, 5, '#f2e6c8', '#b8562e'], [BX - 3.5, 14, 6, '#e8d8b0', '#a84a2a'], [BX + 3.5, 13.6, 5.5, '#d8e8d0', '#b8562e'], [BX + 10, 14, 6, '#f4ead6', '#9a4a2a']];
export const HOUSES_N: [number, number, number, string, string][] = [[BX - 8, -12.5, 6, '#e8e0c8', '#a84a2a'], [BX, -13, 6, '#f2e6c8', '#b8562e'], [BX + 8, -12.4, 5.5, '#dce8d4', '#9a4a2a']];
export {SINTA_TIDUR, SINTA_DUDUK};
