// DATA - "Jangan Duduk di Depan Pintu": a rumah panggung at the east end of the kampung lane (x 27..33, facade at z 0, facing the
// lane), its stairs down to the yard, a kitchen annex on its right with a window, a low bamboo fence with a gate, two chairs.
// The kampung kit's lane, houses and sky stay; a few houses are added to the kit's arrays (east end, both sides of the lane).
import {HOUSES, PALMS, BANANAS, type Box} from '../../engine/kits/kampung/kampungData';
export type V3 = [number, number, number];
// the kit's own arrays, extended once at import time (kit and checkers share them)
if (!HOUSES.some((h) => h.x0 === 38)) {
  HOUSES.push({x0: 38, x1: 44, h: 3.4, wall: '#a9cfae', trim: '#f4ead6', roof: '#8a4a2a', door: 41.2, win: 1},
    {x0: 22, x1: 28.6, h: 3.4, wall: '#f4efe2', trim: '#2f6f73', roof: '#b2502f', door: 24.4, win: 2, z: 12, flip: true},
    {x0: 28.6, x1: 35, h: 3.6, wall: '#e8b0a0', trim: '#f8efe0', roof: '#9a4a2a', door: 32.2, win: 2, z: 12, flip: true},
    {x0: 35, x1: 41, h: 3.3, wall: '#f2d27a', trim: '#7a3b22', roof: '#8a4a2a', door: 38.6, win: 1, z: 12, flip: true});
  const i = PALMS.findIndex((p) => p[0] === 24); if (i >= 0) PALMS.splice(i, 1);   // the palm in front of the new yard would fill wide shots
}
export const HX0 = 27, HX1 = 33, HZ1 = 0, HZ0 = -5;           // the house box (facade at z 0)
export const FLOOR = 1.3, WALL_TOP = 3.8;                      // raised floor, wall top
export const DOOR_X = 30, DOOR_W = 1.1, DOOR_H = 2.0;          // doorway in the facade
export const WINS = [28.25, 31.75];                            // facade windows (centre x), sill 2.0, top 3.0
export const STAIR = {x: 30, w: 1.2, z0: 0.05, z1: 1.95, n: 6};   // n treads; tread i (1..n) top = i * rise, z from z1 - i*run
export const RISE = FLOOR / STAIR.n, RUN = (STAIR.z1 - STAIR.z0) / STAIR.n;
/** height of the stair tread under (x, z), 0 off the stairs */
export const stairY = (x: number, z: number) => {
  if (Math.abs(x - STAIR.x) > STAIR.w / 2 || z > STAIR.z1 || z < STAIR.z0) return z < STAIR.z0 && z > HZ0 && x > HX0 && x < HX1 ? FLOOR : 0;
  return Math.min(STAIR.n, Math.ceil((STAIR.z1 - z) / RUN)) * RISE;
};
export const ANNEX = {x0: 33, x1: 35.6, z0: -4.2, z1: -1.2, top: 3.4, win: [33.75, 35.05, 1.95, 3.1] as [number, number, number, number]};
export const FENCE_Z = 3.1, FENCE_X0 = 23.2, FENCE_X1 = 37.4, GATE = [29.3, 30.7] as [number, number];
export const CHAIRS: V3[] = [[28.8, 0, 2.3], [31.2, 0, 2.3]];   // 'sekarang': two wooden chairs in the yard, facing each other a little
export const CHAIR_H = 0.45;
export const TREES: V3[] = [[27.6, 0, -8.5], [33.8, 0, -8.0], [21.4, 0, 16.5], [30.2, 0, 17.4], [39.0, 0, 16.2], [45.5, 0, -3]];
export const PALMS2: V3[] = [[25.6, 0, -6.2], [36.6, 0, -6.8]];
export const BANANAS2: V3[] = [[24.4, 0, -1.4], [36.8, 0, -2.6]];
// people's marks
export const SARI_SIT: V3 = [DOOR_X, FLOOR - 0.45, 0.45];      // on the top tread in the doorway (hips at the floor), feet on the next tread
export const IBU_WIN: V3 = [34.4, FLOOR, -1.75];               // inside the kitchen, at the window
export const IBU_DOOR: V3 = [DOOR_X + 0.3, FLOOR, -0.55];            // just inside the doorway (lusa)
export const LANE_Z = 5.4, GATE_STOP: V3 = [30.6, 0, 5.2];
export function pintuSolids(): Box[] {
  const o: Box[] = [], t = 0.12;
  // walls (door and window gaps left open so the camera may look in; the gaps themselves are not solid)
  o.push([HX0, DOOR_X - DOOR_W / 2, FLOOR, WALL_TOP, -t, 0.02, 'facade L'], [DOOR_X + DOOR_W / 2, HX1, FLOOR, WALL_TOP, -t, 0.02, 'facade R']);
  o.push([HX0, HX0 + t, FLOOR, WALL_TOP, HZ0, 0, 'wall W'], [HX1 - t, HX1, FLOOR, WALL_TOP, HZ0, 0, 'wall E'], [HX0, HX1, FLOOR, WALL_TOP, HZ0, HZ0 + t, 'wall back']);
  o.push([HX0, HX1, FLOOR - 0.15, FLOOR, HZ0, 0.06, 'floor']);   // reaches the top tread (sill)
  o.push([HX0 - 0.6, HX1 + 0.6, WALL_TOP, WALL_TOP + 1.9, HZ0 - 0.9, 0.9, 'roof']);
  for (const x of [HX0 + 0.15, DOOR_X - 1.4, DOOR_X + 1.4, HX1 - 0.15]) for (const z of [-0.15, -2.5, HZ0 + 0.15]) o.push([x - 0.1, x + 0.1, 0, FLOOR - 0.15, z - 0.1, z + 0.1, 'stilt']);
  const a = ANNEX; const w = a.win;   // the front wall with its window left open (Ibu looks out of it)
  o.push([a.x0, w[0], FLOOR, a.top, a.z1 - t, a.z1, 'annex front'], [w[1], a.x1, FLOOR, a.top, a.z1 - t, a.z1, 'annex front'],
    [w[0], w[1], FLOOR, w[2], a.z1 - t, a.z1, 'annex front'], [w[0], w[1], w[3], a.top, a.z1 - t, a.z1, 'annex front'], [a.x1 - t, a.x1, FLOOR, a.top, a.z0, a.z1, 'annex E'], [a.x0, a.x1, FLOOR, a.top, a.z0, a.z0 + t, 'annex back'],
    [a.x0, a.x1, FLOOR - 0.15, FLOOR, a.z0, a.z1, 'annex floor'], [a.x0 - 0.3, a.x1 + 0.3, a.top, a.top + 0.6, a.z0 - 0.4, a.z1 + 0.5, 'annex roof']);
  for (const t2 of [...TREES, ...PALMS2]) o.push([t2[0] - 0.25, t2[0] + 0.25, 0, 7, t2[2] - 0.25, t2[2] + 0.25, 'tree']);
  for (const t2 of BANANAS2) o.push([t2[0] - 0.25, t2[0] + 0.25, 0, 2.6, t2[2] - 0.25, t2[2] + 0.25, 'banana']);
  return o;
}
/** stairs as boxes, for the camera only (people walk on them) */
export function stairSolids(): Box[] { const o: Box[] = [];
  for (let i = 1; i <= STAIR.n; i++) o.push([STAIR.x - STAIR.w / 2, STAIR.x + STAIR.w / 2, 0, i * RISE, STAIR.z1 - i * RUN, STAIR.z1 - (i - 1) * RUN, 'stair']);
  return o; }
export {BANANAS};

// the bamboo fence and its gate posts, padded, for the camera only (a lens that brushes a post flickers in the render)
export const fenceSolids = (): Box[] => [
  [FENCE_X0, GATE[0] - 0.05, 0, 1.25, FENCE_Z - 0.35, FENCE_Z + 0.35, 'fence'], [GATE[1] + 0.05, FENCE_X1, 0, 1.25, FENCE_Z - 0.35, FENCE_Z + 0.35, 'fence'],
  ...GATE.map((x): Box => [x - 0.35, x + 0.35, 0, 1.5, FENCE_Z - 0.35, FENCE_Z + 0.35, 'gate post'])];
