// SOLIDS for the checkers - kampung kit (with the houses this story adds) + the rumah panggung, its annex, chairs and trees.
// The stairs are solid for the camera only: people walk up them (their feet follow the treads).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {pintuSolids, stairSolids} from './pintuData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kampungSolids(), ...pintuSolids(), ...stairSolids()];
export const LOGIC_SOLIDS: Box[] = [...kampungSolids(), ...pintuSolids().filter((b) => !b[6].includes('roof'))];   // roofs are overhead: people stand under them
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
