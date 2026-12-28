// SOLIDS for the checkers - the kampung row (24_merah) and the lamp post. The camera alone also keeps clear of the stairs, the post and the trunks (padded).
import {kampungSolids, PALMS} from '../24_merah/merahData';
import {halamanSolids, HX, LX, F0, PORCH, LAMPU, type Box} from './tanggaData';
export const SOLIDS: Box[] = [...kampungSolids(), ...halamanSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !['atap', 'lego-lego', 'anak tangga', 'rumah lantai'].includes(b[6]));
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...[HX, LX].map((x): Box => [x - 0.7, x + 0.7, 0, F0 * 0.8, PORCH, PORCH + 1.75, 'tangga']), [LAMPU[0] - 0.4, LAMPU[0] + 0.4, 0, 2.7, LAMPU[2] - 0.4, LAMPU[2] + 0.4, 'tiang lampu'], ...PALMS.map((p): Box => [p[0] - 0.55, p[0] + 0.55, 0, 7, p[2] - 0.55, p[2] + 0.55, 'kelapa'])];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
