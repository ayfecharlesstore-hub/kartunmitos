// SOLIDS for the checkers - the cemetery: every kijing (border + soil, 0.2 m) and nisan, the gapura posts, kamboja / mango / palm /
// banana trunks, bamboo clumps, the shed, the bench, the village houses. Udin (and the legend's young man) sit on a nisan and on the
// bench on purpose (sitting on a low seat is not "in a solid"). The camera alone also keeps clear of the bamboo fences, the kamboja
// crowns and the gapura's lintel.
import {GRAVES, nisanS, nisanN, GATE, KAMBOJA, MANGO, BENCH, SHED, type Box} from './nisanData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
export const SOLIDS: Box[] = [];
GRAVES.forEach((g, i) => { SOLIDS.push(b(g.x, g.z, g.w / 2, g.l / 2 - 0.15, g.h, `kijing ${i}`)); for (const n of [nisanS(g), nisanN(g)]) SOLIDS.push(b(n.x, n.z, n.w / 2, n.d / 2, n.h, `nisan ${i}`)); });
{ const px = GATE.w / 2 + GATE.post / 2; for (const s of [-1, 1]) SOLIDS.push(b(GATE.x + s * px, GATE.z, GATE.post / 2, GATE.post / 2, GATE.h + 0.4, 'gapura post')); }
KAMBOJA.forEach((p, i) => SOLIDS.push(b(p[0] + 0.05, p[2], 0.16, 0.16, 1.6, `kamboja ${i}`)));
SOLIDS.push(b(MANGO[0], MANGO[2], 0.28, 0.28, 3.2, 'mango'));
SOLIDS.push([BENCH.x - BENCH.w / 2, BENCH.x + BENCH.w / 2, 0, BENCH.h, BENCH.z - BENCH.d / 2, BENCH.z + BENCH.d / 2, 'bench']);
SOLIDS.push(b(SHED.x, SHED.z, SHED.w / 2, SHED.d / 2, SHED.h + 0.6, 'shed'));
for (const [x, z] of [[-9.5, -6], [9.5, -7.5], [-10.5, 2.5], [0.5, -11], [-6.5, -11.5], [7, -11.5]]) SOLIDS.push(b(x, z, 1.0, 1.0, 7, 'bamboo'));
for (const [x, z] of [[11, 2], [-12, -2], [12.5, 7.5], [-3.5, -13.5]]) SOLIDS.push(b(x, z, 0.22, 0.22, 7, 'palm'));
for (const [x, z] of [[8.6, 6.4], [-8.4, 6.6], [9.0, -2.6]]) SOLIDS.push(b(x, z, 0.15, 0.15, 1.8, 'banana'));
for (const [x, z, w] of [[-6, 13.5, 5], [0.5, 14, 6], [7.5, 13.2, 5.5], [14, 9, 5]]) SOLIDS.push(b(x, z + 4, w / 2, 1.5, 3.6, 'house'));
// camera-only: bamboo fences (padded), kamboja crowns (branches spread ~1 m at 1.4..2.6 m), the gapura lintel
const CAM_X: Box[] = [[-7.95, -7.25, 0, 1.25, -8.5, 0.5, 'fence W'], [7.25, 7.95, 0, 1.25, -8.5, 0.5, 'fence E'], [-8, 8, 0, 1.25, -8.55, -7.85, 'fence N'],
  ...KAMBOJA.map((p, i): Box => [p[0] - 1.05, p[0] + 1.25, 1.3, 2.7, p[2] - 1.15, p[2] + 1.15, `kamboja crown ${i}`]),
  [GATE.x - (GATE.w / 2 + GATE.post), GATE.x + GATE.w / 2 + GATE.post, GATE.h - 0.1, GATE.h + 0.6, GATE.z - 0.3, GATE.z + 0.3, 'gapura lintel'],
  ...KAMBOJA.map((p, i): Box => [p[0] - 0.55, p[0] + 0.65, 0, 1.4, p[2] - 0.55, p[2] + 0.55, `kamboja trunk ${i}`]),
  [MANGO[0] - 0.6, MANGO[0] + 0.6, 0, 2.5, MANGO[2] - 0.6, MANGO[2] + 0.6, 'mango trunk'],
  [MANGO[0] - 1.8, MANGO[0] + 1.8, 2.4, 6, MANGO[2] - 1.6, MANGO[2] + 1.6, 'mango crown']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
// people sit on the nisan and the bench on purpose
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && x[6] !== 'bench' && !x[6].startsWith('nisan'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
