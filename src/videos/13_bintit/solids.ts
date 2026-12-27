// SOLIDS for the checkers - Tono's house (walls with the door gaps, ceiling, the bathroom box + tub, the dapur passage, the padasan,
// the table + Nenek's chair), the puskesmas room (x 40), and the kampung kit (the marbles yard in front of the yellow house).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {rumahSolids, puskesmasSolids, CEIL, type Box} from './bintitData';
// the kampung is only drawn in the kelereng take (x 15..26): its other boxes overlap the house at the origin and are left out
export const SOLIDS: Box[] = [...rumahSolids(), ...puskesmasSolids(), ...kampungSolids().filter((b) => b[0] > 14 && b[1] < 27)];
// the camera alone also keeps clear of the hanging lamp
const CAM_ONLY: Box[] = [[0.2, 0.6, CEIL - 0.75, CEIL, 0.4, 0.8, 'lampu gantung']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_ONLY];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('ceil') && !b[6].includes('lintel') && b[2] < 1.5);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
