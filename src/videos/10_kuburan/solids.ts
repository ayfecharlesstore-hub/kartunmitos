// SOLIDS for the checkers - the makam (graves, headstones, kamboja trunks, bamboo clumps, village trees) and Agus's yard (kampung kit,
// 07_pintu's rumah panggung + stairs, the jambu trunk). The camera alone also keeps clear of the bamboo fences (padded) and the canopies.
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {pintuSolids, stairSolids, fenceSolids, makamSolids, makamCamSolids, yardSolids, yardCamSolids, type Box} from './kuburanData';
export const SOLIDS: Box[] = [...kampungSolids(), ...pintuSolids(), ...stairSolids(), ...makamSolids(), ...yardSolids()];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...fenceSolids(), ...makamCamSolids(), ...yardCamSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('roof') && !b[6].includes('ceiling'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
