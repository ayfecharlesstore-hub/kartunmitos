// SOLIDS for the checkers - the kampung row (24_merah) and Laila's room. The mirrored room behind the glass is a picture: its twins are not in any solid, and the camera never goes there.
import {kampungSolids, PALMS} from '../24_merah/merahData';
import {kamarSolids, HX, F0, PORCH, DX, RX0, RX1, RZ0, type Box} from './cerminData';
export const SOLIDS: Box[] = [...kampungSolids(), ...kamarSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !['atap', 'lego-lego', 'anak tangga', 'rumah lantai', 'k ceiling', 'k wall lintel'].includes(b[6]));
export const CAM_SOLIDS: Box[] = [...SOLIDS, [HX - 0.7, HX + 0.7, 0, F0 * 0.8, PORCH, PORCH + 1.75, 'tangga'], ...PALMS.map((p): Box => [p[0] - 0.55, p[0] + 0.55, 0, 7, p[2] - 0.55, p[2] + 0.55, 'kelapa']), [DX + RX0, DX + RX1, 0, 3, RZ0 - 3, RZ0 + 0.45, 'cermin']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
