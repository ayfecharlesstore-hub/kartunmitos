// SOLIDS for the checkers - kampung kit + pos ronda (04_gerhana) + Nenek's chair + clothesline.
import {kampungSolids} from '../../engine/kits/kampung/kampungData';
import {gerhanaSolids} from '../04_gerhana/gerhanaData';
import {ayamSolids} from './ayamData';
type Box = [number, number, number, number, number, number, string];
const rondaOnly = () => gerhanaSolids().filter((b) => b[6].startsWith('pos ronda'));
export const SOLIDS: Box[] = [...kampungSolids(), ...rondaOnly(), ...ayamSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
