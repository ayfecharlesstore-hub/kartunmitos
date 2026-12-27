// SOLIDS for the checkers - the houses on the river and the kitchen. The camera stays inside the kitchen, and outside in front of the houses.
import {luarSolids, dalamSolids, DX, RX0, RX1, RZ0, RZ1, WT, type Box} from './terasiData';
export const SOLIDS: Box[] = [...luarSolids(), ...dalamSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['d ceiling', 'd lintel', 'atap'].includes(b[6]));
const X0 = DX + RX0, X1 = DX + RX1;
export const CAM_SOLIDS: Box[] = [...SOLIDS, [X1 + WT, X1 + 10, -1, 8, RZ0 - 10, RZ1 + 10, 'outside E'], [X0 - 10, X0 - WT, -1, 8, RZ0 - 10, RZ1 + 10, 'outside W'], [X0, X1, -1, 8, RZ0 - 10, RZ0 - WT, 'outside N'], [X0, X1, -1, 8, RZ1 + WT, RZ1 + 10, 'outside S']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
