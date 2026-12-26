// SOLIDS for the checkers - the Balinese yard (keramasData). The camera alone also keeps clear of the trunks and posts (padded).
import {yardSolids, KAMBOJA, METEN, BALE, GENTONG, type Box} from './keramasData';
export const SOLIDS: Box[] = yardSolids();
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.5 && !['anak tangga', 'bale'].includes(b[6]));
const pad = (x: number, z: number, h: number, n: string): Box => [x - 0.5, x + 0.5, 0, h, z - 0.5, z + 0.5, n];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...KAMBOJA.map((p) => pad(p[0], p[2], 2.6, 'kamboja')), ...METEN.posts.map((x) => pad(x, METEN.pz, METEN.top, 'tiang meten')), ...[BALE.x0 + 0.12, BALE.x1 - 0.12].map((x) => pad(x, BALE.z1 - 0.12, BALE.top, 'tiang bale')), pad(GENTONG[0], GENTONG[2], 0.95, 'gentong')];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
