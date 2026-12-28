// DATA - "Jangan Pakai Baju Hijau di Pantai Selatan": one beach of the south coast. The shoreline runs along x at z = 0; the sea is
// z < 0, the sand z 0..12, the asphalt parking z 12..20 with the school bus (door side facing the beach, -z). The lifeguard's tower and
// red flag stand on the sand at x 6; the warung oleh-oleh is a stall on the sand at x 16. The legend (Nyi Roro Kidul on the waves at dusk)
// uses the same sea, seen from the sand.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const SHORE = 0, SAND1 = 12, PARK1 = 20;
export const BUS = {x: -3.2, z: 15.2, len: 8.0, w: 2.3, h: 2.8, door: -0.6};      // bus along x; door at x = BUS.x + door on the -z side
export const BUS_DOOR: V3 = [BUS.x + BUS.door, 0, BUS.z - BUS.w / 2 - 0.35];
export const TOWER = {x: 6.2, z: 4.2, h: 1.7, w: 1.3};                            // lifeguard tower (platform height h)
export const FLAG: V3 = [4.6, 0, 3.4];
export const WARUNG = {x: 16, z: 9.5, w: 3.4, d: 1.6, counter: 0.9};             // stall facing -z (the counter on its -z side)
export const WARUNG_FRONT: V3 = [WARUNG.x, 0, WARUNG.z - WARUNG.d / 2 - 0.55];
export const SELLER: V3 = [WARUNG.x + 0.3, 0, WARUNG.z + 0.3];
export const NYI: V3 = [0.5, 0, -11];                                           // Nyi Roro Kidul, standing on the sea (the legend)
// Joko at the water's edge, then backing up the beach
export const EDGE: V3 = [0.6, 0, 0.7], BACK: V3 = [0.9, 0, 3.4];

export function pantaiSolids(): Box[] {
  const o: Box[] = [];
  o.push([BUS.x - BUS.len / 2, BUS.x + BUS.len / 2, 0, BUS.h, BUS.z - BUS.w / 2, BUS.z + BUS.w / 2, 'bus']);
  o.push([TOWER.x - TOWER.w / 2, TOWER.x + TOWER.w / 2, 0, TOWER.h + 1.2, TOWER.z - TOWER.w / 2, TOWER.z + TOWER.w / 2, 'menara penjaga']);
  o.push([FLAG[0] - 0.06, FLAG[0] + 0.06, 0, 3.2, FLAG[2] - 0.06, FLAG[2] + 0.06, 'tiang bendera']);
  o.push([TOWER.x + 1.35, TOWER.x + 1.45, 0, 2.1, TOWER.z + 1.1, TOWER.z + 1.3, 'papan larangan']);
  const W = WARUNG; o.push([W.x - W.w / 2, W.x + W.w / 2, 0, W.counter, W.z - W.d / 2, W.z - W.d / 2 + 0.5, 'meja warung']);
  o.push([W.x - W.w / 2, W.x + W.w / 2, 0, 2.4, W.z + W.d / 2, W.z + W.d / 2 + 0.1, 'dinding warung']);
  o.push([W.x - W.w / 2 - 0.1, W.x + W.w / 2 + 0.1, 2.25, 2.45, W.z - W.d / 2 - 0.5, W.z + W.d / 2, 'atap warung']);
  return o;
}
