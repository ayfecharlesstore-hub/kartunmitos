// SOLIDS for the checkers - "Jangan Bersiul": kampung kit + the pos ronda (floor, posts, roof) + the banana clump. Sitting on the pos
// floor is sitting on a low seat (not "in a solid"). The camera alone also keeps clear of the bamboo fence and the two kentongan.
import {kampungSolids, bersiulSolids, KENT_R, KENT_L, type Box} from './bersiulData';
export const SOLIDS: Box[] = [...kampungSolids(), ...bersiulSolids()];
const FENCE: Box[] = (() => { const o: Box[] = []; const gaps: [number, number][] = [[-16.9, -8.6], [-4.2, 6.4], [11.2, 14.0], [-9.1, -6.9]];
  for (let x = -30; x < 30; x += 1) if (!gaps.some(([a, b]) => x + 0.5 > a && x + 0.5 < b)) o.push([x, x + 1, 0, 1.25, 3.05 - 0.35, 3.05 + 0.35, 'fence (camera)']); return o; })();
const KENT: Box[] = [KENT_R, KENT_L].map((k) => [k[0] - 0.15, k[0] + 0.15, k[1] - 0.3, 2.3, k[2] - 0.15, k[2] + 0.15, 'kentongan (camera)'] as Box);
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...FENCE, ...KENT];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('roof'));
const W_PIS = 'the subject is the banana clump itself (prop:pisang / prop:daun): the clump\'s own solid box "hides" its centre; stills f110, f830, f1000, f1210 show the leaves in frame';
const W_POP = 'sitting down / jumping up at the middle of an in-take whip (full motion blur, about 1 frame): the whip hides the change of pose';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  ...['ronda2', 'ronda19', 'ronda20', 'ronda21', 'ronda23', 'ronda29'].map((key) => ({key, kind: 'OCCL', why: W_PIS})),
  ...['ronda26~', 'ronda26', 'ronda37~', 'ronda41~', 'ronda41'].flatMap((key) => [{key, kind: 'POP', why: W_POP}, {key, kind: 'SNAP', why: W_POP}]),
];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
