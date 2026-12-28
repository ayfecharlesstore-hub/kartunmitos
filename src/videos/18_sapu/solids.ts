// SOLIDS for the checkers - the ruang tamu (walls with the window / door gaps, ceiling, lemari on legs, chairs, table), Sinta's bedroom
// (walls, bed, nightstand, lemari) and the dream pelaminan (stage, backdrop, thrones, flower stands). Sinta lies / sits on her bed and
// the bride and groom stand on the stage on purpose. The camera alone also keeps clear of the hanging lamp and the bedside lamp.
import {ruangSolids, kamarSolids, mimpiSolids, KNIGHT, type Box} from './sapuData';
export const SOLIDS: Box[] = [...ruangSolids(), ...kamarSolids(), ...mimpiSolids()];
const CAM_ONLY: Box[] = [[0.3, 0.7, 2.1, 2.9, -1.4, -1.0, 'lampu gantung'], [KNIGHT.x0, KNIGHT.x1, KNIGHT.h, KNIGHT.h + 0.5, KNIGHT.z0, KNIGHT.z1, 'lampu meja']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_ONLY];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !/ceil|^bed$|pelaminan/.test(b[6]) && b[2] < 1.5);
const LYING = 'Sinta lies asleep on her bed (roll PI/2, feet on the mattress at y 0.43); she is on the bed on purpose, stills f860, f930, f1215 show her on the pillow';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = ['kamar0', 'kamar1', 'kamar1~', 'kamar2', 'kamar2~', 'bangun0', 'bangun0~', 'kamar0~'].map((key) => ({key, kind: 'FLOOR', why: LYING}));
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
