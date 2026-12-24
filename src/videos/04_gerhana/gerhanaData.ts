// GERHANA layout (pure data): extra places added to the kampung kit for "Warga Itu Memukul Panci Saat Gerhana Bulan".
// Kampung world (kampungData): houses face +z at z = 0, the lane runs along x at z 4..8, Darto's warung at x 0..5.2.
import {POLES} from '../../engine/kits/kampung/kampungData';
POLES.splice(0, POLES.length, -18.5, -4.6, 25);   // electricity poles moved out of the balai / pos ronda / Narti shots (kit + checkers share this array)
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
/** the moon hangs in this world direction from the camera (above the house row, toward -z) */
export const MOON_DIR: V3 = (() => { const v: V3 = [0.05, 0.53, -0.85]; const l = Math.hypot(...v); return v.map((x) => x / l) as V3; })();
export const MOON_DIST = 120, MOON_R = 7.5;
// ---- pos ronda (night-watch hut) in front of Pak RT's house: raised bamboo floor, zinc roof, the kentongan on the front-right post ----
export const RONDA = {x: -12.1, z: 1.35, w: 1.8, d: 1.3, floor: 0.45, h: 2.3};
export const KENTONGAN: V3 = [-11.3, 1.02, 2.08];   // hanging slit drum (centre), rope to the roof beam at 2.25
// ---- lapangan (village field) beyond the east end of the house row ----
export const FIELD = {x0: 29, x1: 52, z0: -15, z1: 3.4, cx: 40.5, cz: -3};
export const GOAL: V3 = [40.5, 0, -12.5];
export const FIELD_TREES: V3[] = [[31.5, 0, -9], [33, 0, -13.5], [49, 0, -10.5], [47, 0, -14], [51, 0, -4], [30.2, 0, -3.5]];
export const FIELD_LAMP: V3 = [44.2, 0, -7.5];
// ---- legend stage (sepia): a cloud floor far away from the kampung (the kampung is not drawn during the legend) ----
export const LEG: V3 = [60, 0, -40];
export const KALA: V3 = [59.2, 0, -40.1];          // the raksasa (rig, scale 2.3)
export const PEDESTAL: V3 = [61.15, 0, -40.35];    // stone pedestal with the kendi
export const PED_H = 0.95;
export const MOONCHAR: V3 = [62.1, 2.7, -40.2];   // the moon, with a face, floating
export const HEAD_Y = 2.58;                         // centre of the raksasa head above the floor (scale 2.3)

export function gerhanaSolids(): Box[] {
  const o: Box[] = [];
  const r = RONDA; o.push([r.x - r.w / 2, r.x + r.w / 2, 0, r.floor, r.z - r.d / 2, r.z + r.d / 2, 'pos ronda floor']);
  for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) o.push([r.x + a * (r.w / 2 - 0.06) - 0.05, r.x + a * (r.w / 2 - 0.06) + 0.05, 0, r.h, r.z + c * (r.d / 2 - 0.06) - 0.05, r.z + c * (r.d / 2 - 0.06) + 0.05, 'pos ronda post']);
  o.push([GOAL[0] - 1.6, GOAL[0] - 1.45, 0, 1.9, GOAL[2] - 0.08, GOAL[2] + 0.08, 'goal post'], [GOAL[0] + 1.45, GOAL[0] + 1.6, 0, 1.9, GOAL[2] - 0.08, GOAL[2] + 0.08, 'goal post']);
  for (const t of FIELD_TREES) o.push([t[0] - 0.25, t[0] + 0.25, 0, 5, t[2] - 0.25, t[2] + 0.25, 'field tree']);
  o.push([FIELD_LAMP[0] - 0.08, FIELD_LAMP[0] + 0.08, 0, 5, FIELD_LAMP[2] - 0.08, FIELD_LAMP[2] + 0.08, 'field lamp pole']);
  o.push([PEDESTAL[0] - 0.3, PEDESTAL[0] + 0.3, 0, PED_H, PEDESTAL[2] - 0.3, PEDESTAL[2] + 0.3, 'pedestal']);
  return o;
}
