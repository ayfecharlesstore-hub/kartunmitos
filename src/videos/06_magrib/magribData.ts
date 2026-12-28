// MAGRIB layout (pure data): "Pulang Sebelum Magrib". The sawah lies behind the kampung's second house row (backs at z 18):
// a dirt path along the backs (z 19.2), a small musholla with its loudspeaker at the west end, then paddy plots split by
// pematang (dikes), a saung, a scarecrow, and at the far end (z ~58) the rumpun bambu where Udin disappears.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
/** paddy plot grid: pematang lines (dikes) along z at these x, and along x at these z */
export const PX = [-31, -23, -15, -7, 1, 9, 17, 25];
export const PZ = [20.6, 27, 33.5, 40, 46.5, 53];
export const SPINE_X = -15;                 // the wide pematang that leads from the kampung path into the field
export const PEM_W = 0.5, SPINE_W = 0.8;    // dike widths
export const PATH_Z = 19.3;                 // dirt path along the backs of the house row
export const MUSHOLLA = {x0: -23.2, x1: -18.2, z0: 12.6, z1: 18.0, h: 3.0};
export const TOA: V3 = [-17.5, 0, 18.9];    // loudspeaker pole beside the musholla
export const TOA_H = 6.2;
export const BAMBU: V3 = [15, 0, 59];       // centre of the bamboo clump (hollow inside)
export const BAMBU_R = 2.9;                 // outer radius of the ring of culms
export const GAP_A = Math.atan2(-21, -17);  // direction of the opening (toward the field centre), radians in the x-z plane
export const NOOK: V3 = [BAMBU[0] + Math.cos(GAP_A) * 0.5, 0, BAMBU[2] + Math.sin(GAP_A) * 0.5];   // where Udin sits inside
export const SAUNG: V3 = [-3, 0, 50.0];
export const SAUNG_W = 2.4, SAUNG_D = 2.0, SAUNG_FLOOR = 0.5;
export const SCARE: V3 = [5, 0, 37];
export const TREES: V3[] = [[-28, 0, 60], [-20, 0, 63], [-6, 0, 64], [4, 0, 66], [26, 0, 62], [31, 0, 50], [32, 0, 34]];
export const PALMS2: V3[] = [[-29, 0, 57.5], [24.5, 0, 21.5], [28, 0, 44]];
/** kids' kite spot (cross pematang z 33.5) */
export const KITE_SPOT: V3 = [-9.5, 0, PZ[2]];
export function magribSolids(): Box[] {
  const o: Box[] = [];
  const m = MUSHOLLA; o.push([m.x0, m.x1, 0, m.h, m.z0, m.z1, 'musholla']);
  o.push([TOA[0] - 0.08, TOA[0] + 0.08, 0, TOA_H, TOA[2] - 0.08, TOA[2] + 0.08, 'toa pole']);
  // the bamboo clump: a ring of culm groups (solid) with the opening and a hollow inside
  for (const c of BAMBU_CLUMPS) o.push([c[0] - 0.32, c[0] + 0.32, 0, 7, c[2] - 0.32, c[2] + 0.32, 'bamboo']);
  o.push([SAUNG[0] - SAUNG_W / 2, SAUNG[0] + SAUNG_W / 2, 0, SAUNG_FLOOR, SAUNG[2] - SAUNG_D / 2, SAUNG[2] + SAUNG_D / 2, 'saung floor']);
  o.push([SCARE[0] - 0.1, SCARE[0] + 0.1, 0, 1.9, SCARE[2] - 0.1, SCARE[2] + 0.1, 'scarecrow']);
  for (const t of TREES) o.push([t[0] - 0.4, t[0] + 0.4, 0, 7, t[2] - 0.4, t[2] + 0.4, 'tree']);
  for (const t of PALMS2) o.push([t[0] - 0.2, t[0] + 0.2, 0, 7, t[2] - 0.2, t[2] + 0.2, 'palm']);
  return o;
}
/** groups of culms on the ring (each ~0.6 m across), skipping the opening (~70 deg wide) */
export const BAMBU_CLUMPS: V3[] = (() => { const o: V3[] = []; const n = 14;
  for (let i = 0; i < n; i++) { const a = GAP_A + Math.PI * 0.2 + (i / (n - 1)) * Math.PI * 1.6, r = BAMBU_R - 0.35 * (i % 2);
    o.push([BAMBU[0] + Math.cos(a) * r, 0, BAMBU[2] + Math.sin(a) * r]); }
  return o; })();
/** unit direction of the opening, its mouth on the ring, and the bamboo log Udin sits on inside */
export const GAPD: [number, number] = [Math.cos(GAP_A), Math.sin(GAP_A)];
export const MOUTH: V3 = [BAMBU[0] + GAPD[0] * BAMBU_R, 0, BAMBU[2] + GAPD[1] * BAMBU_R];
export const SEAT_H = 0.27;
/** wewe gombel stands just behind Udin (legend), and peeks over the far side of the clump (midnight / thumbnail) */
export const WEWE_P: V3 = [BAMBU[0] - GAPD[0] * 0.45, 0, BAMBU[2] - GAPD[1] * 0.45];
export const WEWE_PEEK: V3 = [BAMBU[0] - GAPD[0] * 3.6 + 1.2, 0, BAMBU[2] - GAPD[1] * 3.6 - 1.0];
/** the searchers walk the grass bank between the last dike and the clump */
export const BANK_Z = 54.9;
export function seatSolids(): Box[] { return [[NOOK[0] - 0.45, NOOK[0] + 0.45, 0, SEAT_H, NOOK[2] - 0.15, NOOK[2] + 0.15, 'bamboo log seat']]; }
/** thumbnail: wewe gombel half behind the west edge of the clump, Udin on the bank in front */
export const WEWE_T: V3 = [10.2, 0, 61.6];
export const UDIN_T: V3 = [7.6, 0, 52.4];
