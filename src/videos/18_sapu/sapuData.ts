// DATA - "Kalau Menyapu Tidak Bersih, Nanti Suaminya Brewokan". Three places, far apart so no set shows in another's frame:
//   ruang  - Sinta's ruang tamu at the origin: tiled floor, a big tikar in the middle, a lemari on legs against the west wall (the
//            kolong under it), Bapak's bedroom doorway (curtain) and a window in the back wall (z Z0), the kitchen doorway in the east
//            wall, two wooden chairs + a low table by the west wall (front part). Everyone faces +z (the camera side).
//   kamar  - Sinta's bedroom at night (KX 40): a bed along x against the back wall (pillow at the west end), nightstand + lamp, window.
//   mimpi  - the dream wedding (MX 80): a pelaminan stage with a carved gold backdrop, two thrones, flower stands, a red carpet, guests.
//   Camera az 0 = the camera on the +z side, looking -z.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

// ---------------- ruang tamu ----------------
export const X0 = -3.2, X1 = 3.2, Z0 = -4.0, Z1 = 4.6, CEIL = 2.9, WT = 0.12;
export const LEMARI = {x0: X0, x1: X0 + 0.5, z0: -3.15, z1: -2.05, leg: 0.2, h: 1.95};   // on legs: the kolong is 0..leg
export const BDOOR = {x0: 1.4, x1: 2.3, h: 2.05};                                          // Bapak's bedroom doorway (back wall)
export const WIN = {x0: -0.6, x1: 0.5, y0: 0.95, y1: 1.9};                                   // back-wall window
export const KDOOR = {z0: -3.1, z1: -2.25, h: 2.05};                                         // kitchen doorway (east wall)
export const TIKAR = {x0: -0.5, x1: 1.7, z0: -2.35, z1: -0.85};
export const KURSI1 = {x: -2.65, z: -0.95, w: 0.56, d: 0.56, h: 0.45}, KURSI2 = {x: -2.65, z: 0.15, w: 0.56, d: 0.56, h: 0.45};
export const MEJA = {x: -2.65, z: -0.4, w: 0.42, d: 0.42, h: 0.5};
// the dust: the pile Sinta pushes under the tikar's east edge, the bump it makes there; the dust under the lemari
export const PILE0: V3 = [2.3, 0, -1.55], PILE1: V3 = [1.62, 0, -1.55], BUMP: V3 = [1.42, 0, -1.55];
export const KOLONG: V3 = [LEMARI.x1 - 0.12, 0.05, (LEMARI.z0 + LEMARI.z1) / 2];
// people (ruang)
export const SINTA_R: V3 = [2.55, 0, -1.2];          // sweeping at the tikar's east edge (sore)
export const IBU_IN: V3 = [X1 + 0.9, 0, (KDOOR.z0 + KDOOR.z1) / 2], IBU_R: V3 = [2.1, 0, -2.75];   // Ibu comes in from the kitchen
export const SINTA_L: V3 = [-2.05, 0, -2.55];        // pagi: sweeping under the lemari (side view, facing -x)
export const IBU_P: V3 = [0.35, 0, -2.0];            // pagi: Ibu watching
export const BAPAK_IN: V3 = [1.85, 0, -4.9], BAPAK_DOOR: V3 = [1.85, 0, -3.55], BAPAK_P: V3 = [-0.85, 0, -2.85];
export const SINTA_A: V3 = [2.45, 0, -1.45];         // akhir: sweeping under the folded-back corner of the tikar
export const IBU_SEAT: V3 = [KURSI1.x, 0, KURSI1.z + KURSI1.d / 2 + 0.03], BAPAK_SEAT: V3 = [KURSI2.x, 0, KURSI2.z + KURSI2.d / 2 + 0.03];
// legend (sepia): a girl sweeps dust under the tikar, an old woman warns from the kitchen door, a bearded groom pops up beside her
export const LEG_GADIS: V3 = [2.55, 0, -1.2], LEG_NENEK: V3 = [2.6, 0, -2.85], LEG_BREWOK: V3 = [1.6, 0, -0.55];

// ---------------- Sinta's bedroom (night) ----------------
export const KX = 40;
export const KROOM = {x0: KX - 2.0, x1: KX + 2.0, z0: -1.7, z1: 3.8, h: 2.6};
export const KBED = {x0: KX - 1.55, x1: KX + 0.45, z0: -1.66, z1: -0.66, h: 0.45};      // along x, headboard at the west end
export const KNIGHT = {x0: KX + 0.6, x1: KX + 1.05, z0: -1.66, z1: -1.2, h: 0.5};
export const KWIN = {x0: KX - 1.1, x1: KX - 0.1, y0: 1.15, y1: 1.95};
export const SINTA_TIDUR: V3 = [KX - 0.52, KBED.h - 0.02, -1.12];   // feet end; lying with roll PI/2 the head goes -x (onto the pillow)
export const SINTA_DUDUK: V3 = [KX - 0.55, 0, KBED.z1 + 0.03];    // sitting up on the bed's front edge after waking
export const SAPU_K: V3 = [KX + 0.12, 0, KBED.z1 + 0.12];        // the broom leaning on the bed by the foot end (her left)

// ---------------- the dream wedding ----------------
export const MX = 80;
export const STAGE = {x0: MX - 1.9, x1: MX + 1.9, z0: -1.9, z1: 0.3, h: 0.24};
export const BRIDE: V3 = [MX - 0.5, STAGE.h, -0.55], GROOM: V3 = [MX + 0.5, STAGE.h, -0.55];
export const GUESTS: [string, V3][] = [['ibu1', [MX - 3.0, 0, 0.9]], ['tetangga1', [MX - 3.6, 0, 1.6]], ['kakek', [MX - 2.6, 0, 2.0]],
  ['ibu2', [MX + 3.0, 0, 0.9]], ['tetangga2', [MX + 3.5, 0, 1.7]], ['anak1', [MX + 2.6, 0, 2.1]]];

// ---------------- solids ----------------
export function ruangSolids(): Box[] {
  const o: Box[] = [], t = WT;
  o.push([X0 - t, WIN.x0, 0, CEIL, Z0 - t, Z0, 'wall back'], [WIN.x1, BDOOR.x0, 0, CEIL, Z0 - t, Z0, 'wall back'], [BDOOR.x1, X1 + t, 0, CEIL, Z0 - t, Z0, 'wall back'],
    [WIN.x0, WIN.x1, 0, WIN.y0, Z0 - t, Z0, 'wall back'], [WIN.x0, WIN.x1, WIN.y1, CEIL, Z0 - t, Z0, 'wall back'], [BDOOR.x0, BDOOR.x1, BDOOR.h, CEIL, Z0 - t, Z0, 'wall back']);
  o.push([X0 - t, X1 + t, 0, CEIL, Z1, Z1 + t, 'wall front'], [X0 - t, X0, 0, CEIL, Z0, Z1, 'wall W']);
  o.push([X1, X1 + t, 0, CEIL, Z0, KDOOR.z0, 'wall E'], [X1, X1 + t, 0, CEIL, KDOOR.z1, Z1, 'wall E'], [X1, X1 + t, KDOOR.h, CEIL, KDOOR.z0, KDOOR.z1, 'wall E']);
  o.push([X0 - t, X1 + t, CEIL, CEIL + 0.1, Z0 - t, Z1 + t, 'ceiling']);
  o.push([LEMARI.x0, LEMARI.x1, LEMARI.leg, LEMARI.h, LEMARI.z0, LEMARI.z1, 'lemari']);
  for (const K of [KURSI1, KURSI2]) o.push([K.x - K.w / 2, K.x + K.w / 2, 0, K.h, K.z - K.d / 2, K.z + K.d / 2, 'chair'], [K.x - K.w / 2, K.x - K.w / 2 + 0.06, 0, K.h + 0.5, K.z - K.d / 2, K.z + K.d / 2, 'chair back']);
  o.push([MEJA.x - MEJA.w / 2, MEJA.x + MEJA.w / 2, 0, MEJA.h, MEJA.z - MEJA.d / 2, MEJA.z + MEJA.d / 2, 'meja']);
  o.push([BDOOR.x0 - 0.2, BDOOR.x1 + 1.0, 0, CEIL, Z0 - 3.2, Z0 - 3.0, 'bapak room back'], [X1 + 0.1, X1 + 2.6, 0, CEIL, KDOOR.z0 - 1.6, KDOOR.z0 - 1.4, 'kitchen wall']);
  return o;
}
export function kamarSolids(): Box[] {
  const o: Box[] = [], t = 0.12, R = KROOM;
  o.push([R.x0 - t, KWIN.x0, 0, R.h, R.z0 - t, R.z0, 'back wall'], [KWIN.x1, R.x1 + t, 0, R.h, R.z0 - t, R.z0, 'back wall'],
    [KWIN.x0, KWIN.x1, 0, KWIN.y0, R.z0 - t, R.z0, 'back wall'], [KWIN.x0, KWIN.x1, KWIN.y1, R.h, R.z0 - t, R.z0, 'back wall']);
  o.push([R.x0 - t, R.x0, 0, R.h, R.z0, R.z1, 'wall W'], [R.x1, R.x1 + t, 0, R.h, R.z0, R.z1, 'wall E'], [R.x0 - t, R.x1 + t, R.h, R.h + 0.1, R.z0 - t, R.z1, 'ceiling']);
  o.push([KBED.x0, KBED.x1, 0, KBED.h, KBED.z0, KBED.z1, 'bed'], [KBED.x0, KBED.x0 + 0.06, 0, 0.95, KBED.z0, KBED.z1, 'headboard'], [KNIGHT.x0, KNIGHT.x1, 0, KNIGHT.h, KNIGHT.z0, KNIGHT.z1, 'nightstand']);
  o.push([R.x1 - 0.55, R.x1, 0, 1.8, 1.2, 2.2, 'lemari kamar']);
  return o;
}
export function mimpiSolids(): Box[] {
  const o: Box[] = [];
  o.push([STAGE.x0, STAGE.x1, 0, STAGE.h, STAGE.z0, STAGE.z1, 'pelaminan']);
  o.push([MX - 2.1, MX + 2.1, 0, 2.9, STAGE.z0 - 0.15, STAGE.z0, 'backdrop']);
  for (const x of [MX - 0.5, MX + 0.5]) o.push([x - 0.35, x + 0.35, STAGE.h, STAGE.h + 1.25, -1.6, -1.25, 'throne']);
  for (const x of [MX - 2.35, MX + 2.35]) o.push([x - 0.3, x + 0.3, 0, 1.4, -1.3, -0.7, 'flowers']);
  return o;
}
