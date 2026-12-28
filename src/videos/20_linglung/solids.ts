// SOLIDS for the checkers - 10_bantal's ruang tamu (walls, door gap, TV, stool, armchairs, table) + the long sofa.
import {linglungSolids} from './linglungData';
import {TV, type Box} from '../10_bantal/bantalData';
export const SOLIDS: Box[] = linglungSolids();
const CAM_ONLY: Box[] = [[0.0, 0.4, 2.0, 2.75, 0.4, 0.8, 'lampu gantung'], [TV.x - 0.4, TV.x + 0.4, TV.y + TV.h, TV.y + TV.h + 0.32, TV.z - 0.2, TV.z + 0.2, 'antena tv']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_ONLY];
// Dimas lies on the sofa (rolled card) - the sofa is no obstacle for the logic check; nobody walks through it
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('ceil') && !b[6].includes('kursi panjang') && b[2] < 1.5);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
