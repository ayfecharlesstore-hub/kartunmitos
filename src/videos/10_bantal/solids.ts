// SOLIDS for the checkers - the ruang tamu (walls with the door / window gaps, ceiling, TV + cabinet, stool, armchairs, table) and
// Udin's bedroom (09_rezeki's kamar). People sit on the stool / armchairs / bed (sitting on a low seat is not "in a solid").
import {ruangSolids, TV, type Box} from './bantalData';
import {kamarSolids} from '../09_rezeki/rezekiData';
export const SOLIDS: Box[] = [...ruangSolids(), ...kamarSolids()];
// the camera alone also keeps clear of the hanging lamp, the TV antenna and the bedroom's shelf + lamp
const CAM_ONLY: Box[] = [[0.0, 0.4, 2.0, 2.75, 0.4, 0.8, 'lampu gantung'], [TV.x - 0.4, TV.x + 0.4, TV.y + TV.h, TV.y + TV.h + 0.32, TV.z - 0.2, TV.z + 0.2, 'antena tv'],
  [81.6, 82.2, 1.3, 1.8, -0.1, 1.3, 'rak kaleng'], [80.2, 80.46, 0.5, 0.95, -1.57, -1.31, 'lampu meja']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_ONLY];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('ceil') && b[2] < 1.5);   // walls above head height (the door lintel) are no obstacle
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
