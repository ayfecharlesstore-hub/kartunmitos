// SOLIDS for the checkers - kampung kit (the house rows) + the sawah set (musholla, loudspeaker pole, bamboo, saung, scarecrow, trees).
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {magribSolids, seatSolids} from './magribData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...kampungSolids(), ...magribSolids(), ...seatSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // prop:bambu is the clump itself (its box sits inside the culms), so the clump always 'hides' it: the wide shots show the bamboo, not something behind it
  {key: 'sore17', kind: 'OCCL', why: 'subject prop:bambu is the bamboo clump; its own culms are the subject'},
  {key: 'sore19', kind: 'OCCL', why: 'subject prop:bambu is the bamboo clump; its own culms are the subject'},
];
