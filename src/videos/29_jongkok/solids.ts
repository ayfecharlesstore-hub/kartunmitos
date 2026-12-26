// SOLIDS for the checkers - the decks and houses on the sea, the stilts under water.
import {luarSolids, bawahSolids, type Box} from './jongkokData';
export const SOLIDS: Box[] = [...luarSolids(), ...bawahSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.2 && !['atap', 'dasar laut'].includes(b[6]));
export const CAM_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'thumb0', kind: 'FLOOR', why: 'he squats on a bench on purpose'}, {key: 'pulang31', kind: 'FLOOR', why: 'the hop of his tumble'}];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
