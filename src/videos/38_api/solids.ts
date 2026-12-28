// SOLIDS for the checkers - the terrace. The camera stays in front of the wall, under the roof.
import {terasSolids, RX0, RX1, RZ0, RZ1, WT, CEIL, WL, TK, TKG, type Box} from './data';
export const SOLIDS: Box[] = [...terasSolids(), [TK.x0, TK.x1 + TKG, 0, 0.03, TK.z - TK.d / 2, TK.z + TK.d / 2, 'tikar']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['atap teras', 'ambang', 'tikar'].includes(b[6]));
export const CAM_SOLIDS: Box[] = [...SOLIDS, [RX1 + WT, RX1 + 10, -1, 8, RZ0 - 10, RZ1 + 10, 'outside E'], [RX0 - 10, RX0 - 0.1, -1, 8, RZ0 - 10, RZ1 + 10, 'outside W'], [WL, RX1, -1, 8, RZ0 - 10, RZ0 - WT, 'outside N'], [RX0, RX1, -1, 8, RZ1 + WT, RZ1 + 10, 'outside S']]; void CEIL;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'sadar2~', kind: 'POP', why: 'he sits up from lying: the pivot goes from the feet to the seat, the body itself does not jump'}];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
