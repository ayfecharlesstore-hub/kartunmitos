// KUCING data - "Jangan Menabrak Kucing, Nanti Celaka": every place is in the engine's kampung kit (lane along x at z 4..8, house fronts
// at z 0, opposite row at z 12). Pure data + the precomputed bicycle paths (no three/React), shared by stage, kit, takes and checkers.
import {BALAI, BALAI_H, MANGO, type V3, type Box} from '../../engine/kits/kampung/kampungData';
export type {V3, Box};
export {MANGO};

// ---- places ----
export const KAKEK_BALAI: V3 = [12.6, 0, BALAI[2] + 0.53];          // Kakek sits on Nenek's bamboo balai-balai (front edge), facing the lane
export const SEMAK: V3 = [8.6, 0, 9.75];                            // the bushes on the far side of the lane, in front of the opposite row
export const SEMAK_R = 0.72;
export const BENCH = {x0: 3.55, x1: 5.0, z: 2.78, d: 0.32, h: 0.42};  // a wooden bench in front of Pak Darto's warung
export const KAKEK_BENCH: V3 = [4.35, 0, BENCH.z + BENCH.d / 2 + 0.06];
export const BIMO_WARUNG: V3 = [2.25, 0, 3.05];
export const DARTO_P: V3 = [2.55, 0, 1.15];
export const KUCING_WARUNG: V3 = [5.75, 0, 3.35];
export const SEPEDA_PARKIR: V3 = [0.2, 0, 4.35];                    // Bimo's bike on its stand by the warung
export const LAYANG: V3 = [16.05, 3.15, 3.35];                      // the kite stuck in the front of the mango canopy
export const BIMO_LAYANG: V3 = [15.7, 0, 4.45];
export const KUCING_LAYANG: V3 = [14.45, 0, 3.6];
export const BIMO_SANDAL0: V3 = [-11.5, 0, 5.0], BIMO_SANDAL1: V3 = [-6.1, 0, 5.0];
export const SANDAL: V3 = [-5.75, 0, 5.12];
export const KUCING_SANDAL: V3 = [-4.0, 0, 3.4];
export const NENEK_LEG: V3 = [-19.8, 0, 2.6];
// the ending at the balai: Bimo gives the striped cat a piece of ikan asin every afternoon
export const BIMO_IKAN: V3 = [11.55, 0, 3.55], KUCING_IKAN: V3 = [12.35, 0, 3.55], SEPEDA_IKAN: V3 = [10.55, 0, 4.4], IKAN_LANTAI: V3 = [12.08, 0, 3.58];

// ---- the bicycles: Catmull-Rom through [t, x, z] keys, precomputed per frame (position, heading, distance travelled) ----
export type BikeKey = [number, number, number];
const FR = 30;
function spline(keys: BikeKey[], t: number): [number, number] {
  if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
  const n = keys.length; if (t >= keys[n - 1][0]) return [keys[n - 1][1], keys[n - 1][2]];
  let i = 0; while (keys[i + 1][0] < t) i++;
  const p0 = keys[Math.max(0, i - 1)], p1 = keys[i], p2 = keys[i + 1], p3 = keys[Math.min(n - 1, i + 2)], u = (t - p1[0]) / (p2[0] - p1[0]);
  const cr = (a: number, b: number, c: number, d: number) => 0.5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  return [cr(p0[1], p1[1], p2[1], p3[1]), cr(p0[2], p1[2], p2[2], p3[2])];
}
export type BikeAt = {x: number; z: number; hx: number; hz: number; dist: number; speed: number};
export function bikeTable(keys: BikeKey[]): (t: number) => BikeAt {
  const t0 = keys[0][0], t1 = keys[keys.length - 1][0], n = Math.ceil((t1 - t0) * FR) + 2, T: BikeAt[] = [];
  let d = 0, hx = 1, hz = 0;
  for (let i = 0; i < n; i++) {
    const t = t0 + i / FR, [x, z] = spline(keys, t), [x2, z2] = spline(keys, t + 1 / FR), [xb, zb] = spline(keys, t - 1 / FR);
    const dx = x2 - xb, dz = z2 - zb, sp = Math.hypot(dx, dz) * FR / 2;
    if (sp > 0.05) { hx = dx / Math.hypot(dx, dz); hz = dz / Math.hypot(dx, dz); }
    if (i > 0) d += Math.hypot(x - T[i - 1].x, z - T[i - 1].z);
    T.push({x, z, hx, hz, dist: d, speed: sp});
  }
  return (t: number) => { const i = Math.max(0, Math.min(n - 1, Math.round((t - t0) * FR))); return T[i]; };
}
// Bimo, that afternoon: fast along the lane -> circles showing off in front of Kakek -> off east -> U-turn -> back west fast ->
// brushes the cat's tail at x 8.1 (27.8 s) -> wobbles, brakes, stops at x 4.7
export const BIKE_JALAN = bikeTable([[6.0, -17.0, 5.9], [8.0, -6.5, 5.9], [10.0, 4.0, 5.9], [11.3, 10.5, 5.6], [12.4, 13.2, 5.0], [13.6, 14.5, 6.1], [14.8, 13.1, 7.2],
  [16.0, 11.4, 6.5], [17.2, 12.0, 5.0], [18.4, 13.7, 5.3], [19.4, 14.7, 6.2], [20.4, 16.0, 6.6], [22.0, 19.5, 6.5], [22.8, 21.0, 5.7], [23.4, 20.7, 4.9],
  [24.2, 19.3, 5.3], [26.0, 13.6, 5.75], [27.8, 8.1, 5.8], [28.5, 6.3, 5.95], [29.2, 5.05, 6.05], [29.8, 4.7, 6.05], [34.0, 4.7, 6.05]]);
// Bimo, from then on: slowly west past the balai; stops at x 14.2 to let the cat cross; rides on slowly
export const BIKE_AKHIR = bikeTable([[62.2, 21.5, 6.1], [64.9, 14.6, 6.0], [65.4, 14.25, 6.0], [67.6, 14.2, 6.0], [68.4, 13.6, 6.0], [73.1, 5.4, 6.0]]);
// the legend: an old man on an ontel bike, west end of the lane; brushes a cat at 3.4 s, wobbles to a stop
export const BIKE_LEG = bikeTable([[0.0, -25.0, 6.2], [3.4, -18.8, 6.1], [3.9, -18.0, 6.2], [4.4, -17.6, 6.15], [6.2, -17.6, 6.15]]);

// cat crossings (the striped cat): [t, x, z] keys, straight walks
export const CAT_JALAN: BikeKey[] = [[24.4, 8.15, 2.75], [27.6, 8.15, 6.05]];
export const CAT_AKHIR: BikeKey[] = [[65.3, 13.2, 3.4], [67.5, 13.2, 8.0]];

export function kucingSolids(): Box[] {
  const s = SEMAK, r = SEMAK_R;
  return [
    [s[0] - r * 1.4, s[0] + r * 1.4, 0, 0.85, s[2] - r * 0.6, s[2] + r * 0.6, 'semak'],
    [BENCH.x0, BENCH.x1, 0, BENCH.h, BENCH.z - BENCH.d / 2, BENCH.z + BENCH.d / 2, 'bench'],
  ];
}
export {BALAI, BALAI_H};
