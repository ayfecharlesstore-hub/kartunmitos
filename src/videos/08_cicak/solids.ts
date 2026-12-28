// SOLIDS for the checkers - the classroom (walls with window / door gaps, ceiling, desks, benches, teacher's desk) and Doni's room.
// Kids sit on the benches (sitting on a low seat is not "in a solid").
import {kelasSolids, kamarSolids} from './cicakData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kelasSolids(), ...kamarSolids()];
export const CAM_SOLIDS: Box[] = SOLIDS;
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('ceil'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
