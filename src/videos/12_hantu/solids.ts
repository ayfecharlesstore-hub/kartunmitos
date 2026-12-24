// SOLIDS for the checkers - kampung kit + pos ronda (04_gerhana) + sawah (06_magrib) + the attic, sacks and the rumah burung hantu pole.
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {gerhanaSolids} from '../04_gerhana/gerhanaData';
import {magribSolids, PX, PZ} from '../06_magrib/magribData';
import {hantuSolids, lotengCam, type Box} from './hantuData';
export const SOLIDS: Box[] = [...kampungSolids(), ...gerhanaSolids().filter((b) => /ronda/.test(b[6])), ...magribSolids(), ...hantuSolids()];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...lotengCam()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.5);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'loteng0', kind: 'FLOOR', why: 'Pak Karyo climbs up through the open floor hatch (y -1.15 -> 0 over 1.6 s): he is meant to be below the floor; stills f1180 show only his head above the hatch'},
  {key: 'loteng3', kind: 'OCCL', why: 'subject prop:karung is the pile of rice sacks itself; the front sack "hides" the subject box'},
  {key: 'loteng4', kind: 'OCCL', why: 'subject prop:karung is the pile of rice sacks itself; the front sack "hides" the subject box'},
];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
for (let i = 0; i + 1 < PX.length; i++) for (let j = 0; j + 1 < PZ.length; j++) LOW_ZONES.push([PX[i] + 0.2, PX[i + 1] - 0.2, PZ[j] + 0.2, PZ[j + 1] - 0.2, 0.8, `rice plot ${i},${j}`]);
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
