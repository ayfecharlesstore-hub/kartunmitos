// DATA - "Kalau Ada Burung Hantu di Atap, Ada Kabar Buruk": the kampung lane (engine kit) - Pak Karyo's house is the blue house
// x 5.8..10.2 (door 9.2), Warung Pak Darto x 0..5.2, the pos ronda (04_gerhana) at x -12.1; the sawah behind the opposite row
// (06_magrib); the loteng / gudang beras of Pak Karyo's house is built apart at x 60 (an attic under a pitched roof).
import {POLES, BANANAS} from '../../engine/kits/kampung/kampungData';
POLES.splice(0, POLES.length, -18.5, -4.6, 25);   // poles out of the pos ronda / warung shots (as in 04_gerhana)
for (const x of [4.0, -5.0]) { const i = BANANAS.findIndex((b) => b[0] === x); if (i >= 0) BANANAS.splice(i, 1); }   // bananas out of the warung camera's way
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const KARYO_HOUSE = {x0: 5.8, x1: 10.2, h: 3.4, door: 9.2};
/** a point on the front slope of Pak Karyo's roof (eave at z 0.6, y 3.4 -> ridge z -3, y 4.9) */
export const roofY = (z: number) => 3.4 + (0.6 - z) * (1.5 / 3.6);
export const OWL_ROOF: V3 = [7.6, roofY(-0.6), -0.6];
export const KARYO_N: V3 = [9.7, 0, 2.5], BUKARYO_N: V3 = [8.4, 0, 3.1];    // in front of the house at night
// the loteng (attic) at x 60: floor y 0, side walls low (0.5), ridge 2.5 along x, gable ends at x 56.5 and 63.5
export const LX0 = 56.5, LX1 = 63.5, LZ = 2.6, LRIDGE = 2.5, LWALL = 0.5;
export const HATCH: V3 = [57.6, 0, 1.2];
export const KARYO_L: V3 = [58.2, 0, 0.9];
export const SACKS: V3[] = [[61.6, 0, -1.6], [62.4, 0, -1.1], [60.8, 0, -1.9], [62.6, 0, 0.3], [61.7, 0, -0.5]];
export const VENT: V3 = [63.45, 1.55, 0.0];                                  // the vent in the far gable: the owl looks in
// the rumah burung hantu (rubuha): in the sawah on the spine dike, and later on Pak Karyo's roof ridge
export const RUBUHA_SAWAH: V3 = [-15, 0, 30.0];
export const RUBUHA_ROOF: V3 = [8.6, 4.9, -3.0];
export const PETANI: V3 = [-14.2, 0, 27.6];
export function hantuSolids(): Box[] {
  return [[LX0 - 0.1, LX0, 0, LRIDGE, -LZ, LZ, 'gable W'], [LX1, LX1 + 0.1, 0, LRIDGE, -LZ, LZ, 'gable E'],
    [LX0, LX1, 0, LWALL, -LZ - 0.1, -LZ, 'wall N'], [LX0, LX1, 0, LWALL, LZ, LZ + 0.1, 'wall S'],
    ...SACKS.map((s, i) => [s[0] - 0.3, s[0] + 0.3, 0, 0.75, s[2] - 0.25, s[2] + 0.25, 'karung ' + i] as Box),
    [RUBUHA_SAWAH[0] - 0.08, RUBUHA_SAWAH[0] + 0.08, 0, 4.2, RUBUHA_SAWAH[2] - 0.08, RUBUHA_SAWAH[2] + 0.08, 'tiang rubuha']];
}
/** the attic's sloping roof, for the camera only (the camera must stay under it) */
export function lotengCam(): Box[] {
  const o: Box[] = [];
  for (let i = 0; i < 6; i++) { const z = LZ * (1 - i / 6), y = LWALL + (LRIDGE - LWALL) * (i / 6); o.push([LX0, LX1, y + 0.15, y + 2, z - LZ / 6, z, 'atap S'], [LX0, LX1, y + 0.15, y + 2, -z, -z + LZ / 6, 'atap N']); }
  return o;
}
