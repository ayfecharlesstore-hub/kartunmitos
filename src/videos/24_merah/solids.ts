// SOLIDS for the checkers - the kampung row + field (merahData) and the living room. The camera alone also keeps clear of the goal, the stairs and
// the trunks (padded), and stays inside the room.
import {kampungSolids, ruangSolids, GAWANG, HX, PORCH, STAIR_D, STAIR_W, F0, PALMS, DX, RX0, RX1, RZ0, RZ1, WT, CEIL, type Box} from './merahData';
export const SOLIDS: Box[] = [...kampungSolids(), ...ruangSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !['atap', 'lego-lego', 'anak tangga', 'rumah lantai', 'd ceiling'].includes(b[6]));
const G = GAWANG, X0 = DX + RX0, X1 = DX + RX1;
export const CAM_SOLIDS: Box[] = [...SOLIDS, [G.x - 0.6, G.x + G.d + 0.5, 0, G.h + 0.3, G.z - G.w / 2 - 0.6, G.z - G.w / 2 + 0.6, 'gawang'], [G.x - 0.6, G.x + G.d + 0.5, 0, G.h + 0.3, G.z + G.w / 2 - 0.6, G.z + G.w / 2 + 0.6, 'gawang'],
  [HX - STAIR_W / 2 - 0.15, HX + STAIR_W / 2 + 0.15, 0, F0 * 0.8, PORCH, PORCH + STAIR_D, 'tangga'], ...PALMS.map((p): Box => [p[0] - 0.55, p[0] + 0.55, 0, 7, p[2] - 0.55, p[2] + 0.55, 'kelapa'])];
void X0; void X1; void RZ0; void RZ1; void WT; void CEIL;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
