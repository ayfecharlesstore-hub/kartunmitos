// SOLIDS for the checkers - the sawah (06_magrib: musholla, bamboo, saung, scarecrow, trees) + the kampung kit behind it; Joko's bedroom
// (09_rezeki's kamar); Joko's rumah panggung (07_pintu) with its stairs and the yard fence. People sit on the bed and the top stair tread
// (sitting on a low seat is not "in a solid"); Joko lies on the bed in the flashback (on purpose).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {magribSolids, PX, PZ} from '../06_magrib/magribData';
import {kamarSolids} from '../09_rezeki/rezekiData';
import {pintuSolids, stairSolids, fenceSolids} from '../07_pintu/pintuData';
import type {Box} from './pelangiData';
export const SOLIDS: Box[] = [...kampungSolids(), ...magribSolids(), ...kamarSolids(), ...pintuSolids(), ...stairSolids()];
// the camera alone also keeps clear of the bamboo fence and gate posts (padded), the bedroom's shelf of tins and the bedside lamp
const KAMAR_CAM: Box[] = [[81.6, 82.2, 1.3, 1.8, -0.1, 1.3, 'rak kaleng'], [80.2, 80.46, 0.5, 0.95, -1.57, -1.31, 'lampu meja']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...fenceSolids(), ...KAMAR_CAM];
// people sit on the top stair tread and Joko lies on the bed in the flashback: the stairs and the bed are not obstacles for them
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('roof') && !b[6].includes('ceiling') && b[2] < 1.5 && b[6] !== 'stair' && b[6] !== 'bed');
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
for (let i = 0; i + 1 < PX.length; i++) for (let j = 0; j + 1 < PZ.length; j++) LOW_ZONES.push([PX[i] + 0.2, PX[i + 1] - 0.2, PZ[j] + 0.2, PZ[j + 1] - 0.2, 0.8, `rice plot ${i},${j}`]);
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
