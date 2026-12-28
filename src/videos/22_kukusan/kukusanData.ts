// DATA - "Jangan Memakai Kukusan di Kepala, Nanti Dicaplok Buaya". Two places, far apart so no set shows in another's frame:
//   sungai - the riverbank at the origin: the river flows along z at x > BANK, the grass bank is at x < BANK, a fallen log lies on the mud
//            along the water, a mud pool beside it. Bude Ratmi's kitchen house stands inland (west, x -11..-7.2, its door facing +z); between
//            them a yard with a well, a washing tub and a nangka tree. The sepia legend is shot on the same bank, further up (z ~ 7).
//   dapur  - the inside of the kitchen at x KX (woven bamboo walls, a clay stove with a fire and a steaming pot, a table with the kukusan).
//   Camera az 0 = the camera on the +z side looking -z; az -90 = the camera inland (-x side) looking at the river (+x).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

// ---------------- the riverbank and the yard (origin) ----------------
export const BANK = 1.55, WATER = 2.25, FAR = 10.5, WATER_Y = -0.3;                    // grass edge, waterline, far bank, water level
export const LOG = {x: 0.98, z: 0.35, len: 2.1, r: 0.15};                              // the fallen log (along z), its top at ~0.27
export const LOG_TOP = 0.255;
export const MUD = {x: -0.2, z: -1.0, rx: 0.62, rz: 0.56};                              // the mud pool Ucup falls into
export const PINTU = {x: -8.4, w: 0.95, h: 1.95};                                      // the kitchen door (house front at z HOUSE.z1)
export const HOUSE = {x0: -11.2, x1: -7.0, z0: -4.6, z1: -1.2, h: 2.35};
export const SUMUR: V3 = [-6.15, 0, -1.9];                                             // the well
export const NANGKA: V3 = [-3.75, 0, -2.7];                                            // the jackfruit tree
export const TUB: V3 = [-5.0, 0.26, -0.45];                                            // washing tub on a low bench (its bottom)
export const UCUP_CUCI: V3 = [-5.62, 0, -0.55], BUDE_CUCI: V3 = [-4.22, 0, -0.6];

export const UCUP_PINTU: V3 = [PINTU.x, 0, HOUSE.z1 + 0.35], UCUP_LARI: V3 = [-7.4, 0, 0.55];
export const UCUP_TEPI: V3 = [-0.75, 0, 0.4], UCUP_RABA: V3 = [0.35, 0, 0.38], UCUP_LOG: V3 = [LOG.x - 0.02, LOG_TOP, 0.36];
export const UCUP_LANDING: V3 = [0.2, 0, -0.62], UCUP_LUMPUR: V3 = [MUD.x, -0.265, MUD.z];
export const UCUP_BERDIRI: V3 = [MUD.x - 0.05, 0, MUD.z + 0.12];
export const BUDE_DATANG: V3 = [-2.6, 0, -5.4], BUDE_TEPI: V3 = [-0.3, 0, -1.72];
export const BUAYA: V3 = [1.12, 0, 0.42];                                              // where the "crocodile" rises (over the log), facing Ucup (-z)
// legend (sepia), further up the bank
export const LZ = 7.0;
export const LEG_BOCAH: V3 = [0.15, 0, LZ], LEG_MBAH: V3 = [-0.1, 0, LZ - 1.05], LEG_BUAYA: V3 = [1.75, -0.12, LZ + 0.72];

// ---------------- dapur (KX) ----------------
export const KX = -60;
export const K = (x: number, y: number, z: number): V3 => [KX + x, y, z];
export const RX0 = -2.7, RX1 = 2.7, RZ0 = -2.7, RZ1 = 8.0, CEIL = 2.7, WT = 0.1;
export const KWIN = {x0: 0.35, x1: 1.45, y0: 1.0, y1: 1.85};                           // back-wall window
export const KDOOR = {z0: -0.3, z1: 0.75, h: 2.0};                                     // east wall doorway (daylight outside)
export const TUNGKU = {x: -0.75, z: -1.55, w: 0.95, d: 0.6, h: 0.42};                  // the clay stove
export const PANCI: V3 = [KX - 0.75, TUNGKU.h, -1.55];
export const MEJA = {x: 1.35, z: -1.3, w: 1.05, d: 0.7, h: 0.5};
export const KUKUSAN_MEJA: V3 = [KX + 1.22, MEJA.h, -1.24];
export const BUDE_MASAK: V3 = K(-1.55, 0, -1.45);
export const UCUP_MEJA: V3 = K(0.48, 0, -1.0), UCUP_TENGAH: V3 = K(0.42, 0, -0.35);

const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
export function dapurSolids(): Box[] {
  const X0 = KX + RX0, X1 = KX + RX1, o: Box[] = [];
  o.push([X0 - WT, KX + KWIN.x0, 0, CEIL, RZ0 - WT, RZ0, 'k wall back'], [KX + KWIN.x1, X1 + WT, 0, CEIL, RZ0 - WT, RZ0, 'k wall back'], [KX + KWIN.x0, KX + KWIN.x1, 0, KWIN.y0, RZ0 - WT, RZ0, 'k wall back'],
    [X0 - WT, X0, 0, CEIL, RZ0, RZ1, 'k wall W'], [X0 - WT, X1 + WT, 0, CEIL, RZ1, RZ1 + WT, 'k wall front'],
    [X1, X1 + WT, 0, CEIL, RZ0, KDOOR.z0, 'k wall E'], [X1, X1 + WT, 0, CEIL, KDOOR.z1, RZ1, 'k wall E'], [X0 - WT, X1 + WT, CEIL, CEIL + 0.1, RZ0 - WT, RZ1 + WT, 'k ceiling']);
  o.push(bx(KX + TUNGKU.x, TUNGKU.z, TUNGKU.w, TUNGKU.d, TUNGKU.h + 0.32, 'tungku'), bx(KX + MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja'), bx(KX - 2.35, -2.2, 0.55, 0.8, 1.7, 'rak'));
  return o;
}
export function tepiSolids(): Box[] {
  const H = HOUSE; return [
    [H.x0, PINTU.x - PINTU.w / 2, 0, H.h, H.z0, H.z1, 'house W'], [PINTU.x + PINTU.w / 2, H.x1, 0, H.h, H.z0, H.z1, 'house E'], [PINTU.x - PINTU.w / 2, PINTU.x + PINTU.w / 2, 0, H.h, H.z0, H.z1 - 0.9, 'house inside'],
    bx(SUMUR[0], SUMUR[2], 1.0, 1.0, 0.62, 'sumur'), bx(NANGKA[0], NANGKA[2], 0.42, 0.42, 3.0, 'nangka'), bx(TUB[0], TUB[2], 0.78, 0.52, 0.45, 'tub'),
    [LOG.x - LOG.r, LOG.x + LOG.r, 0, 0.27, LOG.z - LOG.len / 2, LOG.z + LOG.len / 2, 'log'], [BANK + 0.1, FAR, -1, 0.02, -40, 40, 'river'],
  ];
}
