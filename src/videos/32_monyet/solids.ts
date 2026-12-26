// SOLIDS for the checkers - the dining room and the legend's teras. The camera stays inside the room.
import {dalamSolids, RX0, RX1, RZ0, RZ1, WT, type Box} from './monyetData';
import {terasSolids} from '../23_ceker/cekerData';
export const SOLIDS: Box[] = [...dalamSolids(), ...terasSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['d ceiling', 'd lintel'].includes(b[6]));
export const CAM_SOLIDS: Box[] = [...SOLIDS, [RX1 + WT, RX1 + 10, -1, 8, RZ0 - 10, RZ1 + 10, 'outside E'], [RX0 - 10, RX0 - WT, -1, 8, RZ0 - 10, RZ1 + 10, 'outside W'], [RX0, RX1, -1, 8, RZ0 - 10, RZ0 - WT, 'outside N'], [RX0, RX1, -1, 8, RZ1 + WT, RZ1 + 10, 'outside S']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
