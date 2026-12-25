// SOLIDS for the checkers - the dapur (walls with the door gap, ceiling, counter, lemari, table, chairs, the hallway wall), Raka's
// bedroom (09_rezeki's kamar) and the sawah (06_magrib). People sit on the chairs / bed (sitting on a low seat is not "in a solid").
import {dapurSolids, LAMP, type Box} from './nasiData';
import {kamarSolids} from '../09_rezeki/rezekiData';
import {magribSolids, PX, PZ} from '../06_magrib/magribData';
export const SOLIDS: Box[] = [...dapurSolids(), ...kamarSolids(), ...magribSolids()];
// the camera alone also keeps clear of the hanging lamp and the bedroom's shelf + lamp
const CAM_ONLY: Box[] = [[LAMP[0] - 0.25, LAMP[0] + 0.25, LAMP[1] - 0.1, 2.8, LAMP[2] - 0.25, LAMP[2] + 0.25, 'lampu gantung'],
  [81.6, 82.2, 1.3, 1.8, -0.1, 1.3, 'rak kaleng'], [80.2, 80.46, 0.5, 0.95, -1.57, -1.31, 'lampu meja']];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_ONLY];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !b[6].includes('ceil') && b[2] < 1.5);
const MUD = 'Pak Tani stands ankle-deep in the paddy mud (feet 0.12 m under the water on purpose; checked in stills f1380-f1470)';
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = ['sawah0', 'sawah1', 'sawah1~', 'sawah2', 'sawah2~'].map((key) => ({key, kind: 'FLOOR', why: MUD}));
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
for (let i = 0; i + 1 < PX.length; i++) for (let j = 0; j + 1 < PZ.length; j++) LOW_ZONES.push([PX[i] + 0.2, PX[i + 1] - 0.2, PZ[j] + 0.2, PZ[j + 1] - 0.2, 0.8, `rice plot ${i},${j}`]);
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
