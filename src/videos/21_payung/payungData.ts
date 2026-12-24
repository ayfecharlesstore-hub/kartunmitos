// DATA - "Jangan Membuka Payung di Dalam Rumah, Nanti Hidupnya Susah". Two places, far apart so no set shows in another's frame:
//   rumah  - Raka's ruang tamu at the origin (own room, same style as 10_bantal): back wall z = Z0 with a window (two curtain panels on
//            a rod), a wooden bufet with the toples kerupuk on top, the baby's wooden cot in the back right corner with Ibu's chair
//            beside it (facing +z), a tikar in the middle, the open door in the east wall (rain outside), an umbrella stand by it.
//            The sepia legend is shot here too (another boy, Nenek).
//   teras  - 17_biji's house front shifted to TX (x 50): teras raised 0.5 with two steps down to the yard, the yard, the fence and a
//            small warung beyond the open gate (Bu Sri's kios). Raka opens the umbrella on the teras and shelters Ibu to the warung.
//   Camera az 0 = the camera on the +z side, looking -z (at the back wall / the house front).
import {HOUSE, TERAS, DOOR as TDOOR, WIN as TWIN, POSTS, ROOF, CHAIR, MEJA as TMEJA, MANGO, POTS, FENCE_Z, GATE, terasSolids} from '../17_biji/bijiData';
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export {HOUSE, TERAS, TDOOR, TWIN, POSTS, ROOF, CHAIR, TMEJA, MANGO, POTS, FENCE_Z, GATE};

// ---------------- rumah (origin) ----------------
export const X0 = -3.2, X1 = 3.2, Z0 = -3.4, Z1 = 4.8, CEIL = 2.9, WT = 0.12;
export const DOOR = {z0: 0.55, z1: 1.5, h: 2.1};                                     // east wall doorway (rain outside)
export const WIN = {x0: -2.5, x1: -1.4, y0: 0.85, y1: 1.95};                          // back-wall window
export const ROD = {x0: -3.05, x1: -0.88, y: 2.16, z: Z0 + 0.11};                     // curtain rod
export const TIRAI = {w: 0.44, top: 2.13, bot: 0.62, xl: -2.79, xr: -1.13, z: Z0 + 0.12};   // the two curtain panels (left / right of the window)
export const BUFET = {x: -0.25, z: Z0 + 0.22, w: 1.0, d: 0.42, h: 0.8};               // wooden sideboard against the back wall
export const TOPLES: V3 = [BUFET.x - 0.3, BUFET.h, BUFET.z + 0.05];                    // the kerupuk jar on the bufet (left end)
export const TOPLES_JATUH: V3 = [BUFET.x - 0.12, 0.0, BUFET.z + 0.72];                 // where it lands, on its side
export const KERUPUK_LANTAI: V3 = [BUFET.x - 0.3, 0.0, BUFET.z + 0.85];                // the spilled kerupuk spread around here
export const COT = {x: 2.1, z: Z0 + 0.42, w: 0.95, d: 0.6, h: 0.5, rail: 0.84};         // the baby's wooden cot (box bayi), mattress top h
export const BAYI_COT: V3 = [COT.x, COT.h + 0.02, COT.z + 0.04];
export const KURSI = {x: 1.15, z: Z0 + 0.5, w: 0.5, d: 0.48, h: 0.45};                  // Ibu's wooden chair, facing +z (back on the -z side)
export const IBU_DUDUK: V3 = [KURSI.x, 0, KURSI.z + KURSI.d / 2 + 0.03];
export const STAND: V3 = [X1 - 0.28, 0, DOOR.z0 - 0.28];                               // umbrella stand (a tall pot) by the door
export const MEJA = {x: -2.3, z: 0.9, w: 0.7, d: 0.45, h: 0.42};                      // low table on the west side (glasses, a fan)
export const SOFA = {x: -0.3, z: Z1 - 0.45, w: 1.8, d: 0.6, h: 0.42};                 // a bench against the front wall (never framed much)

// people
export const RAKA_PINTU: V3 = [X1 - 0.62, 0, (DOOR.z0 + DOOR.z1) / 2];                 // at the doorway, looking out at the rain
export const RAKA_STAND: V3 = [X1 - 0.55, 0, STAND[2] + 0.22];                         // takes the umbrella out of the stand
export const RAKA_TENGAH: V3 = [0.55, 0, -1.0];                                      // opens it and spins on the tikar
export const RAKA_TOPLES: V3 = [-0.62, 0, -2.42];                                     // spinning near the bufet: the umbrella's edge hits the jar
export const RAKA_TIRAI: V3 = [-1.05, 0, -2.92];                                       // and on to the window: it hooks the curtain
export const RAKA_AKHIR: V3 = [-0.9, 0, -1.7];                                      // after: stands in the mess, then squats to pick up kerupuk
export const IBU_COT: V3 = [COT.x - 0.75, 0, COT.z + 0.68];                           // Ibu stands by the cot, picks up the baby
export const IBU_JELASKAN: V3 = [0.35, 0, -1.55];                                      // and comes over to Raka with the baby on her arm
// legend (sepia): a boy opens an umbrella in the middle of the room, Nenek in the doorway side wags her finger
export const LEG_BOCAH: V3 = [-0.25, 0, -1.6];
export const LEG_NENEK: V3 = [1.05, 0, -1.0];

// ---------------- teras (TX) ----------------
export const TX = 50;
export const T = (x: number, y: number, z: number): V3 => [TX + x, y, z];
export const STEP = {x: 1.25, w: 1.7, z0: TERAS.z1, d: 0.3};                          // two steps down from the teras front edge (in front of the door)
export const RAKA_TERAS_PINTU: V3 = T(1.0, TERAS.h, 0.35);                           // comes out of the door
export const RAKA_TERAS: V3 = T(1.0, TERAS.h, 1.45);                                // opens the umbrella at the teras edge
export const IBU_TERAS_PINTU: V3 = T(0.15, TERAS.h, -0.5);                         // waits inside, behind the facade (out of view)
export const IBU_TERAS: V3 = T(1.55, TERAS.h, 1.35);
export const WARUNG = {x: TX + 5.0, z: 3.3, w: 2.4, d: 1.3, h: 0.95};                // Bu Sri's kios east of the yard: its counter faces -x (the path); w along z, d along x
export const IBU_WARUNG: V3 = [WARUNG.x - WARUNG.d / 2 - 0.55, 0, WARUNG.z - 0.3];
export const RAKA_WARUNG: V3 = [WARUNG.x - WARUNG.d / 2 - 0.65, 0, WARUNG.z + 0.32];
export const PENJUAL: V3 = [WARUNG.x + 0.12, 0, WARUNG.z];                           // Bu Sri behind the counter

export function rumahSolids(): Box[] {
  const o: Box[] = [];
  o.push([X0 - WT, WIN.x0, 0, CEIL, Z0 - WT, Z0, 'wall back'], [WIN.x1, X1 + WT, 0, CEIL, Z0 - WT, Z0, 'wall back'],
    [WIN.x0, WIN.x1, 0, WIN.y0, Z0 - WT, Z0, 'wall back'], [WIN.x0, WIN.x1, WIN.y1, CEIL, Z0 - WT, Z0, 'wall back']);
  o.push([X0 - WT, X1 + WT, 0, CEIL, Z1, Z1 + WT, 'wall front'], [X0 - WT, X0, 0, CEIL, Z0, Z1, 'wall W']);
  o.push([X1, X1 + WT, 0, CEIL, Z0, DOOR.z0, 'wall E'], [X1, X1 + WT, 0, CEIL, DOOR.z1, Z1, 'wall E'], [X1, X1 + WT, DOOR.h, CEIL, DOOR.z0, DOOR.z1, 'wall E lintel']);
  o.push([X0 - WT, X1 + WT, CEIL, CEIL + 0.1, Z0 - WT, Z1 + WT, 'ceiling']);
  const bx = (x: number, z: number, w: number, d: number, h: number, n: string, y0 = 0): Box => [x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, n];
  o.push(bx(BUFET.x, BUFET.z, BUFET.w, BUFET.d, BUFET.h, 'bufet'), bx(COT.x, COT.z, COT.w, COT.d, COT.rail, 'cot'));
  o.push(bx(KURSI.x, KURSI.z, KURSI.w, KURSI.d, KURSI.h, 'kursi'), bx(KURSI.x, KURSI.z - KURSI.d / 2 + 0.03, KURSI.w, 0.06, 1.0, 'kursi back'));
  o.push(bx(STAND[0], STAND[2], 0.26, 0.26, 0.55, 'umbrella stand'), bx(MEJA.x, MEJA.z, MEJA.w, MEJA.d, MEJA.h, 'meja'), bx(SOFA.x, SOFA.z, SOFA.w, SOFA.d, SOFA.h, 'bench'));
  return o;
}
/** 17_biji's teras + house shifted by TX, plus the steps, the warung */
export function terasTXSolids(): Box[] {
  const o: Box[] = terasSolids().map((b) => [b[0] + TX, b[1] + TX, b[2], b[3], b[4], b[5], 'teras ' + b[6]] as Box);
  o.push([TX + 0.0, TX + 1.5, 0, TERAS.h, -0.6, 0, 'doorway sill (inside)']);
  o.push([TX + STEP.x - STEP.w / 2, TX + STEP.x + STEP.w / 2, 0, TERAS.h * 0.66, STEP.z0, STEP.z0 + STEP.d, 'step 1'],
    [TX + STEP.x - STEP.w / 2, TX + STEP.x + STEP.w / 2, 0, TERAS.h * 0.33, STEP.z0 + STEP.d, STEP.z0 + 2 * STEP.d, 'step 2']);
  const W = WARUNG, xf = W.x - W.d / 2;
  o.push([xf, xf + 0.35, 0, W.h, W.z - W.w / 2, W.z + W.w / 2, 'warung counter'], [W.x + W.d / 2 - 0.1, W.x + W.d / 2, 0, 2.4, W.z - W.w / 2, W.z + W.w / 2, 'warung back']);
  for (const sz of [-1, 1]) o.push([xf - 0.35, xf - 0.23, 0, 2.3, W.z + sz * W.w / 2 - 0.06, W.z + sz * W.w / 2 + 0.06, 'warung post']);
  return o;
}
/** y of a walker on the steps (teras top -> yard), by z */
export const stepY = (x: number, z: number) => {
  if (Math.abs(x - TX - STEP.x) > STEP.w / 2 + 0.03) return z < TERAS.z1 ? TERAS.h : 0;
  if (z < STEP.z0) return TERAS.h; if (z < STEP.z0 + STEP.d) return TERAS.h * 0.66; if (z < STEP.z0 + 2 * STEP.d) return TERAS.h * 0.33; return 0;
};
