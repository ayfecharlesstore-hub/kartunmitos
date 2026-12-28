// SOLIDS for the checkers - kampung kit (+ the houses 07_pintu adds), Rina's rumah panggung, the balai and the coop; Rina's bedroom;
// the pasar (tables, poles, walls). Rina sits on the balai and on her bed (sitting on a low seat is not "in a solid").
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {pintuSolids, stairSolids, fenceSolids, yardSolids, kamarSolids, pasarSolids, type Box} from './rezekiData';
export const SOLIDS: Box[] = [...kampungSolids(), ...pintuSolids(), ...stairSolids(), ...yardSolids(), ...kamarSolids(), ...pasarSolids()];
// the camera alone also keeps clear of the bamboo fence and gate posts (padded) and of the awnings over the stalls
const AWN: Box[] = [[-83.1, -76.9, 1.95, 2.5, -1.5, 1.0, 'awning'], [-82.6, -77.4, 1.95, 2.5, 2.9, 5.4, 'awning']];
// and of the bedroom's shelf of kue tins (east wall) and the lamp on the nightstand
const KAMAR_CAM: Box[] = [[81.6, 82.2, 1.3, 1.8, -0.1, 1.3, 'rak kaleng'], [80.2, 80.46, 0.5, 0.95, -1.57, -1.31, 'lampu meja']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...fenceSolids(), ...AWN, ...KAMAR_CAM];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('roof') && !b[6].includes('ceiling'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'pasar4', kind: 'OCCL', why: 'Rina MCU/CU at her stall with the buyers standing beside the camera (out of the 9:16 frame): the near-camera projection flags them; stills f280, f1565, f1610, f1725, f1790 show her face clear'},
  {key: 'pasar22', kind: 'OCCL', why: 'Rina MCU/CU at her stall with the buyers standing beside the camera (out of the 9:16 frame): the near-camera projection flags them; stills f280, f1565, f1610, f1725, f1790 show her face clear'},
  {key: 'pasar23', kind: 'OCCL', why: 'Rina MCU/CU at her stall with the buyers standing beside the camera (out of the 9:16 frame): the near-camera projection flags them; stills f280, f1565, f1610, f1725, f1790 show her face clear'},
  {key: 'pasar25', kind: 'OCCL', why: 'Rina MCU/CU at her stall with the buyers standing beside the camera (out of the 9:16 frame): the near-camera projection flags them; stills f280, f1565, f1610, f1725, f1790 show her face clear'},
  {key: 'pasar26', kind: 'OCCL', why: 'Rina MCU/CU at her stall with the buyers standing beside the camera (out of the 9:16 frame): the near-camera projection flags them; stills f280, f1565, f1610, f1725, f1790 show her face clear'},
  {key: 'teras2~', kind: 'POP', why: 'she sits / stands at the middle of an in-take whip (full motion blur, ~1 frame), the cut the whip hides'},
  {key: 'teras7~', kind: 'POP', why: 'she sits / stands at the middle of an in-take whip (full motion blur, ~1 frame), the cut the whip hides'},
];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
