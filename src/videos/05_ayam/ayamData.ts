// AYAM layout (pure data): "Ayam Berkokok Tengah Malam, Satu Kampung Gelisah". Kampung kit + the pos ronda from 04_gerhana.
// All the night action stays on ONE lane (one take); only the morning is a new take (time changes).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
import {RONDA} from '../04_gerhana/gerhanaData';
import {POLES, BANANAS} from '../../engine/kits/kampung/kampungData';
POLES.splice(0, POLES.length, -18.5, 7.2, 25);
{ const i = BANANAS.findIndex((b) => b[0] === -5.0 && b[2] === 1.4); if (i >= 0) BANANAS.splice(i, 1); }   // the banana by the locked door sits on the camera path door -> stove   // keep the lane between the door, the stove and the clothesline free of poles (camera path)
export {RONDA};
export const KENT: V3 = [-11.3, 1.02, 2.08];
/** Pak Darto's rooster perches on the front edge of the pos ronda floor, right under the new floodlight */
export const AYAM: V3 = [RONDA.x - 0.45, RONDA.floor, RONDA.z + 0.5];
export const LAMP: V3 = [RONDA.x - 0.45, 2.12, RONDA.z + 0.66];      // floodlight on the front beam, aimed down at the rooster
export const SWITCH: V3 = [RONDA.x + RONDA.w / 2 - 0.06, 1.25, RONDA.z + RONDA.d / 2 + 0.03];   // switch box on the front-right post
export const CHAIR: V3 = [-15.4, 0, 1.32];                            // Nenek's chair at Pak RT's terrace table
export const JEMURAN = {x0: -6.95, x1: -5.85, z: 1.25, h: 1.7};      // clothesline in Bu Narti's side yard
export const KOMPOR: V3 = [-7.6, 0.62, 1.45];                         // little two-burner stove on Bu Narti's stall
export const DOOR_LOCKED: V3 = [-3.0, 1.0, 0.06];                     // the padlocked door
export function ayamSolids(): Box[] {
  return [
    [CHAIR[0] - 0.22, CHAIR[0] + 0.22, 0, 0.45, CHAIR[2] - 0.2, CHAIR[2] + 0.2, 'nenek chair'],
    [JEMURAN.x0 - 0.04, JEMURAN.x0 + 0.04, 0, JEMURAN.h, JEMURAN.z - 0.04, JEMURAN.z + 0.04, 'jemuran pole'],
    [JEMURAN.x1 - 0.04, JEMURAN.x1 + 0.04, 0, JEMURAN.h, JEMURAN.z - 0.04, JEMURAN.z + 0.04, 'jemuran pole'],
  ];
}
