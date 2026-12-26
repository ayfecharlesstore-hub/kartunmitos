// SOLIDS for the checkers - the alun-alun: the beringin trunk, the balai desa plinth and posts, the sign posts, the flagpole, the fallen
// branch, palms, banana plants and the houses round the field. The camera alone also keeps clear of the canopy and limbs, the curtain of
// hanging roots (padded), the balai's roof, its posts (padded) and the flagpole (padded). Jaka lies on the grass on purpose.
import {TREE, BALAI, BRANCH, ROOTS, SWAY_ROOTS, type Box} from './beringinData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
export const SOLIDS: Box[] = [];
SOLIDS.push(b(TREE.x, TREE.z, TREE.r + 0.15, TREE.r + 0.15, 4.0, 'beringin trunk'));
SOLIDS.push(b(BALAI.x, BALAI.z, BALAI.w / 2 + 0.05, BALAI.d / 2 + 0.05, BALAI.h, 'balai floor'));
for (const [px, pz] of [[BALAI.x - BALAI.w / 2 + 0.15, BALAI.z - BALAI.d / 2 + 0.15], [BALAI.x + BALAI.w / 2 - 0.15, BALAI.z - BALAI.d / 2 + 0.15], [BALAI.x - BALAI.w / 2 + 0.15, BALAI.z + BALAI.d / 2 - 0.15], [BALAI.x + BALAI.w / 2 - 0.15, BALAI.z + BALAI.d / 2 - 0.15]])
  SOLIDS.push(b(px, pz, 0.1, 0.1, BALAI.post + 0.9, 'balai post'));
{ const x = BALAI.x - 1.4, z = BALAI.z + BALAI.d / 2 + 1.1; for (const s of [-0.62, 0.62]) SOLIDS.push(b(x + s, z, 0.05, 0.05, 1.5, 'sign post')); }
SOLIDS.push(b(-5.6, 6.6, 0.4, 0.4, 0.16, 'flagpole base'), b(-5.6, 6.6, 0.06, 0.06, 7, 'flagpole'));
SOLIDS.push(b(BRANCH[0], BRANCH[2], 1.05, 0.45, 0.16, 'fallen branch'));
for (const [x, z] of [[-13, 6], [12, -8], [13, 7.5], [-12.5, -6.5], [5.5, -10], [-4.5, -10.5], [11, 11.2], [-9, 11.2]]) SOLIDS.push(b(x, z, 0.22, 0.22, 7, 'palm'));
for (const [x, z] of [[9.5, 6.5], [-10.5, 3.0], [10.5, -2.5], [-3.6, 11.0]]) SOLIDS.push(b(x, z, 0.15, 0.15, 1.8, 'banana'));
for (const [x, z, w] of [[-12, 13.5, 5], [-5.5, 14, 6], [1.5, 13.6, 5.5], [8.5, 14, 6], [15, 13.4, 5], [-9, -12.5, 6], [-1, -13, 6], [7.5, -12.4, 5.5]]) SOLIDS.push(b(x, z, w / 2, 1.5, 3.6, 'house'));
for (const [x, z] of [[15, -4], [16, 4]]) SOLIDS.push(b(x, z, 1.5, 2.5, 3.6, 'house'));
// camera-only
const CAM_X: Box[] = [
  b(TREE.x, TREE.z, TREE.r + 0.5, TREE.r + 0.5, 4.2, 'trunk (padded)'),
  b(TREE.x, TREE.z + 0.2, TREE.canopyR - 0.6, TREE.canopyR - 0.8, 5.5, 'canopy', 4.7),
  b(TREE.x, TREE.z, 3.6, 3.6, 1.6, 'limbs', 3.4),
  ...ROOTS.map(([x, z, top, bot], i): Box => b(x, z, 0.3, 0.3, top - bot + 0.3, `root ${i}`, bot - 0.3)),
  ...SWAY_ROOTS.map(([x, z, top, bot], i): Box => b(x, z, 0.5, 0.5, top - bot + 0.3, `sway root ${i}`, bot - 0.3)),
  b(BALAI.x, BALAI.z, BALAI.w / 2 + 0.9, BALAI.d / 2 + 0.9, 2.2, 'balai roof', BALAI.post),
  ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i): Box => b(BALAI.x + sx * (BALAI.w / 2 - 0.15), BALAI.z + sz * (BALAI.d / 2 - 0.15), 0.35, 0.35, BALAI.post + 0.9, `balai post pad ${i}`)),
  b(-5.6, 6.6, 0.35, 0.35, 7.2, 'flagpole (padded)'),
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && x[6] !== 'balai floor');
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
