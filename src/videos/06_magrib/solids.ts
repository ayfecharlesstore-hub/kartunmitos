// SOLIDS for the checkers - kampung kit (the house rows) + the sawah set (musholla, loudspeaker pole, bamboo, saung, scarecrow, trees).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {magribSolids, seatSolids, PX, PZ} from './magribData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kampungSolids(), ...magribSolids(), ...seatSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // prop:bambu is the clump itself (its box sits inside the culms), so the clump always 'hides' it: the wide shots show the bamboo, not something behind it
  {key: 'sore17', kind: 'OCCL', why: 'subject prop:bambu is the bamboo clump; its own culms are the subject'},
  {key: 'sore19', kind: 'OCCL', why: 'subject prop:bambu is the bamboo clump; its own culms are the subject'},
];
// rice plots: the camera stays >= 0.8 m over them (tips reach ~0.48 m; lower puts blades across the lens = FLICKER)
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
for (let i = 0; i + 1 < PX.length; i++) for (let j = 0; j + 1 < PZ.length; j++)
  LOW_ZONES.push([PX[i] + 0.2, PX[i + 1] - 0.2, PZ[j] + 0.2, PZ[j + 1] - 0.2, 0.8, `rice plot ${i},${j}`]);
export const LOW_WAIVERS = [
  {from: 0, to: 0, why: 'thumbnail still: held low angle through the rice, chosen and reviewed; nothing moves across the lens'},
];
