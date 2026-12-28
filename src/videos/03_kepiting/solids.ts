// SOLIDS for the checkers - "Kepiting di laci uang" (kampung kit) + gate waivers (every waiver needs a reason).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kampungSolids()];
export const LOGIC_SOLIDS: Box[] = kampungSolids();
const JUMP = 'the tuyul is mid-jump from the counter top down to the floor (about 12 frames, a deliberate airborne arc)';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'jepit2', kind: 'FLOOR', why: JUMP},
  {key: 'jepit2~', kind: 'FLOOR', why: JUMP},
];
