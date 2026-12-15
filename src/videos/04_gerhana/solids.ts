// SOLIDS for the checkers - "Gerhana" (kampung kit + pos ronda, field, legend pedestal) + gate waivers (every waiver needs a reason).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {gerhanaSolids} from './gerhanaData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kampungSolids(), ...gerhanaSolids()];
export const LOGIC_SOLIDS: Box[] = [...kampungSolids(), ...gerhanaSolids()];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
