// SOLIDS for the checkers - the kampung row (24_merah), the clothes line, Awang's room. The camera stays in front of the houses and inside the room.
import {kampungSolids, PALMS} from '../24_merah/merahData';
import {halamanSolids, kamarSolids, DX, RX0, RX1, RZ0, RZ1, WT, HX, F0, PORCH, type Box} from './jemurData';
export const SOLIDS: Box[] = [...kampungSolids(), ...halamanSolids(), ...kamarSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !['atap', 'lego-lego', 'anak tangga', 'rumah lantai', 'k ceiling', 'kasur'].includes(b[6]));
const X0 = DX + RX0, X1 = DX + RX1;
export const CAM_SOLIDS: Box[] = [...SOLIDS, [HX - 0.7, HX + 0.7, 0, F0 * 0.8, PORCH, PORCH + 1.75, 'tangga'], ...PALMS.map((p): Box => [p[0] - 0.55, p[0] + 0.55, 0, 7, p[2] - 0.55, p[2] + 0.55, 'kelapa']), [X1 + WT, X1 + 10, -1, 8, RZ0 - 10, RZ1 + 10, 'outside E'], [X0 - 10, X0 - WT, -1, 8, RZ0 - 10, RZ1 + 10, 'outside W'], [X0, X1, -1, 8, RZ0 - 10, RZ0 - WT, 'outside N'], [X0, X1, -1, 8, RZ1 + WT, RZ1 + 10, 'outside S']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = ['tidur0', 'tengah0', 'tengah1~'].map((key) => ({key, kind: 'FLOOR', why: 'he lies on his bed'}));
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
