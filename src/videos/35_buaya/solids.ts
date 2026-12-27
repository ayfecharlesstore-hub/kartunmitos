// SOLIDS for the checkers. On the river there is only the boat and the log (the camera keeps clear of both); in the yard the house front stands behind.
import {LX, RX, RZ, WY, LOG, type Box} from './data';
export const SOLIDS: Box[] = [[-70, 60, -1, 9, -40, -14.5, 'tepi seberang']];
export const LOGIC_SOLIDS: Box[] = [];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...[0, LX].map((x): Box => [x - 2.1, x + 2.1, WY - 0.2, 0.5, -0.55, 0.55, 'sampan']), [LOG[0] - 1.6, LOG[0] + 1.6, WY - 0.5, 0.35, 0.6, 1.25, 'batang']];
void RX; void RZ;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = ['thumb0', ...['sungai11', 'sungai12', 'sungai13', 'sungai14', 'sungai15'].flatMap((k) => [k, k + '~'])].map((key) => ({key, kind: 'FLOOR', why: 'Igo stands on the seat board of the boat on purpose (the pantangan: standing up and shouting)'}));
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
