// Kampung (Indonesia) set layout - pure data (no three/React): used by kampung.tsx (render), stage.ts and the checkers.
// World: facades face +z at z = 0 (houses occupy z -6..0); the concrete lane runs along x at z 4..8; a second row faces -z at z = 12.
// Warung Pak Darto (open kiosk) sits at x 0..5.2 with its counter centred on x 2.6 - right under the engine's night lamp pool
// (spot at [2.6, 3.0, 2.3] -> [2.6, 0, 2.7]), so every night scene at the warung gets the warm pool for free.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];   // x0,x1,y0,y1,z0,z1,name
export type House = {x0: number; x1: number; h: number; wall: string; trim: string; roof: string; door?: number; win?: number; z?: number; flip?: boolean; sign?: string; signBg?: string; signFg?: string};
export const DEPTH = 6;
export const HOUSES: House[] = [
  {x0: -23, x1: -17, h: 3.3, wall: '#e9c27a', trim: '#f6eedc', roof: '#9a4a2a', door: -19.8, win: 2},
  {x0: -17, x1: -10.6, h: 3.6, wall: '#f2e3c0', trim: '#3f8a86', roof: '#b2502f', door: -13.0, win: 2, sign: 'KETUA RT 03', signBg: '#2f6f73', signFg: '#fbf3e0'},   // Pak RT
  {x0: -10.6, x1: -5.6, h: 3.2, wall: '#a9cfae', trim: '#f4ead6', roof: '#8a4a2a', door: -9.4, win: 1},    // Bu Narti (stall in front)
  {x0: -5.6, x1: -0.6, h: 3.3, wall: '#e8b0a0', trim: '#f8efe0', roof: '#b2502f', door: -3.0, win: 1},     // the locked door
  {x0: 5.8, x1: 10.2, h: 3.4, wall: '#9ec3d6', trim: '#f4ead6', roof: '#8a4a2a', door: 9.2, win: 1},
  {x0: 10.2, x1: 16.2, h: 3.5, wall: '#f2d27a', trim: '#7a3b22', roof: '#b2502f', door: 15.0, win: 2},     // Nenek (balai-balai in front)
  {x0: 16.2, x1: 22, h: 3.2, wall: '#c8dca0', trim: '#f4ead6', roof: '#9a4a2a', door: 18.2, win: 2},
  // opposite row (faces -z), seen in reverse angles from behind the counter
  {x0: -14, x1: -8, h: 3.4, wall: '#f2d27a', trim: '#f4ead6', roof: '#b2502f', door: -10.5, win: 2, z: 12, flip: true},
  {x0: -8, x1: -2, h: 3.2, wall: '#a8d0c8', trim: '#7a3b22', roof: '#8a4a2a', door: -4.2, win: 1, z: 12, flip: true},
  {x0: -2, x1: 4.4, h: 3.6, wall: '#e8b8c8', trim: '#f4ead6', roof: '#9a4a2a', door: 0.6, win: 2, z: 12, flip: true},
  {x0: 4.4, x1: 10, h: 3.3, wall: '#f4efe2', trim: '#2f6f73', roof: '#b2502f', door: 8.0, win: 1, z: 12, flip: true},
  {x0: 10, x1: 16, h: 3.4, wall: '#e9c27a', trim: '#f6eedc', roof: '#8a4a2a', door: 12.4, win: 2, z: 12, flip: true},
];
// ---- Warung Pak Darto ----
export const WARUNG = {x0: 0, x1: 5.2, h: 3.0, front: 2.35};                  // kiosk floor slab z 0..front, roof eave at the front
export const COUNTER = {x0: 0.9, x1: 4.3, z0: 1.7, z1: 2.2, h: 0.72};         // counter body; seller side is -z
export const DRAWER: V3 = [2.6, 0.61, 1.92];                                  // drawer centre when closed (opens toward -z)
export const DRAWER_W = 0.52, DRAWER_D = 0.4, DRAWER_H = 0.11, DRAWER_OPEN = 0.34;
export const DARTO: V3 = [2.55, 0, 1.05];                                     // Darto's spot behind the counter
export const CLOCK: V3 = [1.6, 2.4, 0.1];                                    // wall clock on the kiosk back wall
export const BACKDOOR: V3 = [4.45, 0, 0.0];                                   // door to the house behind
export const PRICE: V3 = [2.6, 1.98, 2.45];                                  // price board hung on the front-right post
export const BUCKET: V3 = [3.05, 0, 3.3];                                    // crab bucket in front of the counter
export const SHUTTER = {x0: 0.15, x1: 5.05, y0: 0.01, y1: 2.42, z: 2.38};
// ---- the rest of the kampung ----
export const STALL: V3 = [-8.0, 0, 1.45];                                      // Bu Narti's stall table (drawer at its front-left)
export const STALL_W = 1.5, STALL_D = 0.7, STALL_H = 0.62;
export const RT_TABLE: V3 = [-14.6, 0, 1.3];                                   // Pak RT's terrace table with the clay celengan
export const RT_TABLE_H = 0.72;
export const LOCKDOOR: V3 = [-3.0, 0, 0.0];
export const BOARD: V3 = [7.6, 0, 1.6];                                        // RT notice board on two posts
export const BALAI: V3 = [12.6, 0, 1.7];                                       // bamboo balai-balai
export const BALAI_W = 2.0, BALAI_D = 1.0, BALAI_H = 0.45;
export const PALMS: V3[] = [[-18.4, 0, 2.0], [17.0, 0, 2.2], [-6, 0, 10.6], [11.0, 0, 10.4], [24, 0, 2.6]];
export const BANANAS: V3[] = [[-5.0, 0, 1.4], [10.6, 0, 0.9], [16.5, 0, 1.2], [-11.4, 0, 10.8], [4.0, 0, 10.9]];
export const POLES: number[] = [-12.4, -6.8, 13.2];
export const MANGO: V3 = [16.9, 0, 0.6];

export function kampungSolids(): Box[] {
  const o: Box[] = [];
  for (const h of HOUSES) { const z = h.z ?? 0; o.push(h.flip ? [h.x0, h.x1, 0, h.h, z - 0.05, z + DEPTH, 'house'] : [h.x0, h.x1, 0, h.h, -DEPTH, z + 0.05, 'house']); }
  o.push([WARUNG.x0, WARUNG.x1, 0, WARUNG.h, -DEPTH, 0.05, 'warung back']);
  o.push([COUNTER.x0, COUNTER.x1, 0, COUNTER.h, COUNTER.z0, COUNTER.z1, 'counter']);
  o.push([0.1, 0.3, 0, 2.5, WARUNG.front - 0.12, WARUNG.front + 0.08, 'post L'], [4.9, 5.1, 0, 2.5, WARUNG.front - 0.12, WARUNG.front + 0.08, 'post R']);
  o.push([0.3, 0.9, 0, 1.0, 0.05, 0.45, 'crate stack']);
  o.push([STALL[0] - STALL_W / 2, STALL[0] + STALL_W / 2, 0, STALL_H, STALL[2] - STALL_D / 2, STALL[2] + STALL_D / 2, 'narti stall']);
  o.push([RT_TABLE[0] - 0.4, RT_TABLE[0] + 0.4, 0, RT_TABLE_H, RT_TABLE[2] - 0.3, RT_TABLE[2] + 0.3, 'rt table']);
  o.push([BOARD[0] - 0.8, BOARD[0] + 0.8, 0, 2.2, BOARD[2] - 0.1, BOARD[2] + 0.1, 'notice board']);
  o.push([BALAI[0] - BALAI_W / 2, BALAI[0] + BALAI_W / 2, 0, BALAI_H, BALAI[2] - BALAI_D / 2, BALAI[2] + BALAI_D / 2, 'balai-balai']);
  for (const t of PALMS) o.push([t[0] - 0.2, t[0] + 0.2, 0, 7, t[2] - 0.2, t[2] + 0.2, 'palm']);
  for (const t of BANANAS) o.push([t[0] - 0.25, t[0] + 0.25, 0, 2.6, t[2] - 0.25, t[2] + 0.25, 'banana']);
  o.push([MANGO[0] - 0.3, MANGO[0] + 0.3, 0, 6, MANGO[2] - 0.3, MANGO[2] + 0.3, 'mango']);
  for (const x of POLES) o.push([x - 0.1, x + 0.1, 0, 7, 3.3, 3.5, 'pole']);
  return o;
}
