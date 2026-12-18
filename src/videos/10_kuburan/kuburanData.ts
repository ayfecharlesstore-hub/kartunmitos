// DATA - "Jangan Menunjuk Kuburan, Nanti Jarinya Bengkak". Two places, far apart so no set ever shows in another's frame:
//   makam - a dirt footpath (along x, z 1.75..3.05) past the kampung graveyard at GX -80: a bamboo fence (z 0.9) with a gate,
//           old headstones on earth mounds and three kamboja trees behind it, bamboo clumps, the sunset sky; grass on the village side
//   yard  - Agus's home: the kampung lane (kit) + 07_pintu's rumah panggung (x 27..33, facade z 0, stairs, fence z 3.1, gate 29.3..30.7)
//           with a jambu tree (a rangrang ant nest in its leaves) right of the stairs
import {pintuSolids, stairSolids, fenceSolids, FENCE_Z} from '../07_pintu/pintuData';
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export {pintuSolids, stairSolids, fenceSolids, FENCE_Z};

// ---------------- makam ----------------
export const GX = -80;
export const PATH = {z0: 1.75, z1: 3.05, zc: 2.4};
export const MFENCE = {z: 0.9, x0: -93, x1: -67, gate: [-79.6, -78.4] as [number, number], h: 1.05};
export const KAMBOJA: V3[] = [[-82.3, 0, -1.9], [-76.0, 0, -3.3], [-80.6, 0, -6.0]];
export type Grave = {x: number; z: number; w: number; l: number; h: number; stone: string; tilt: number; kind: 'round' | 'flat' | 'peak'};
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
export const GRAVES: Grave[] = (() => {
  const rnd = R(77), o: Grave[] = [], stones = ['#e8e4d8', '#d6d2c4', '#c8c4b4', '#b8b8a8', '#e0dccc'];
  for (const [row, z] of [[0, -0.9], [1, -2.9], [2, -4.9], [3, -6.9]] as [number, number][]) for (let i = 0; i < 6; i++) {
    const x = -86.2 + i * 2.15 + (row % 2) * 0.9 + (rnd() - 0.5) * 0.4;
    if (Math.abs(x - (-79)) < 0.8 && row === 0) continue;                 // the walk in from the gate stays clear
    if (Math.hypot(x - KAMBOJA[0][0], z - KAMBOJA[0][2]) < 1.1 || Math.hypot(x - KAMBOJA[1][0], z - KAMBOJA[1][2]) < 1.1 || Math.hypot(x - KAMBOJA[2][0], z - KAMBOJA[2][2]) < 1.1) continue;
    o.push({x, z: z + (rnd() - 0.5) * 0.3, w: 0.62 + rnd() * 0.12, l: 1.5 + rnd() * 0.2, h: 0.62 + rnd() * 0.28, stone: stones[Math.floor(rnd() * 5)], tilt: (rnd() - 0.5) * 0.16, kind: (['round', 'flat', 'peak'] as const)[Math.floor(rnd() * 3)]});
  }
  return o;
})();
export const BAMBU_CLUMPS: V3[] = [[-90.5, 0, -6.5], [-71.5, 0, -7.5], [-87.5, 0, -10.5], [-75, 0, -11.5]];
export const VILLAGE_TREES: V3[] = [[-86.5, 0, 6.2], [-73.5, 0, 6.8], [-68.5, 0, 4.6], [-91.5, 0, 5.2]];
export const NISAN_A: V3 = [-80.95, 0.75, -0.95];     // the nearest old headstone (close-ups)
export const DARMO_SWEEP: V3 = [-78.3, 0, -1.6];      // Kakek Darmo sweeping between the graves
export const DARMO_GATE: V3 = [-79.0, 0, 1.45];       // in the gate, facing the path
export const STOP = {agus: [-80.3, 0, 2.3] as V3, tika: [-81.0, 0, 2.55] as V3, ujang: [-79.6, 0, 2.6] as V3};   // west of the gate: the camera keeps a clear spot in front of Kakek
export function makamSolids(): Box[] {
  const o: Box[] = [];
  for (const g of GRAVES) { o.push([g.x - g.w / 2, g.x + g.w / 2, 0, 0.22, g.z - g.l / 2, g.z + g.l / 2, 'kubur']); o.push([g.x - 0.2, g.x + 0.2, 0, g.h, g.z - g.l / 2 - 0.02, g.z - g.l / 2 + 0.1, 'nisan']); }
  for (const k of KAMBOJA) o.push([k[0] - 0.22, k[0] + 0.22, 0, 2.2, k[2] - 0.22, k[2] + 0.22, 'kamboja']);
  for (const b of BAMBU_CLUMPS) o.push([b[0] - 0.5, b[0] + 0.5, 0, 7, b[2] - 0.5, b[2] + 0.5, 'bambu']);
  for (const t of VILLAGE_TREES) o.push([t[0] - 0.2, t[0] + 0.2, 0, 3, t[2] - 0.2, t[2] + 0.2, 'pohon']);
  return o;
}
/** camera-only: the bamboo fence (padded) and its gate posts, the kamboja canopies */
export function makamCamSolids(): Box[] {
  const F = MFENCE, o: Box[] = [[F.x0, F.gate[0], 0, 1.25, F.z - 0.3, F.z + 0.3, 'pagar'], [F.gate[1], F.x1, 0, 1.25, F.z - 0.3, F.z + 0.3, 'pagar']];
  for (const x of F.gate) o.push([x - 0.3, x + 0.3, 0, 1.6, F.z - 0.3, F.z + 0.3, 'tiang gerbang']);
  for (const k of KAMBOJA) o.push([k[0] - 1.5, k[0] + 1.5, 2.0, 3.6, k[2] - 1.4, k[2] + 1.4, 'tajuk kamboja']);
  return o;
}

// ---------------- yard (Agus's house) ----------------
export const JAMBU: V3 = [34.9, 0, 1.2];               // the jambu tree right of the stairs, inside the fence
export const NEST: V3 = [34.55, 1.9, 1.6];           // the rangrang nest (leaves stuck together) on a low branch
export const AGUS_YARD: V3 = [31.9, 0, 1.95];   // clear of the potted plant right of the stairs (31.2, 1.7)           // Agus in the yard, facing the lane (+z)
export const IBU_YARD: V3 = [32.85, 0, 1.7];
export const TIKA_GATE: V3 = [28.4, 0, 2.0], UJANG_GATE: V3 = [28.9, 0, 2.35];   // the friends just inside the gate
export const AGUS_NEST: V3 = [34.25, 0, 2.05];         // yesterday: Agus under the jambu tree, poking up at the nest
export function yardSolids(): Box[] { return [[JAMBU[0] - 0.18, JAMBU[0] + 0.18, 0, 1.6, JAMBU[2] - 0.18, JAMBU[2] + 0.18, 'jambu']]; }
export function yardCamSolids(): Box[] { return [[JAMBU[0] - 1.6, JAMBU[0] + 1.6, 2.2, 3.6, JAMBU[2] - 1.5, JAMBU[2] + 1.5, 'tajuk jambu']]; }
