// DATA - "Jangan Menduduki Batu Nisan, Nanti Kesurupan": one place, the village cemetery (makam desa) and the dirt yard in front of it.
//   The cemetery lies north (-z) of an open front edge (a row of white stones, z 0.25) with a brick gapura over the path at x 0.
//   Graves run north-south (kijing: a low tiled border with a nisan at each end). The yard (z 0.8 .. 8) is where the kids play marbles.
//   Udin's grave G_OLD is the oldest one, just east of the path in the front row: a dark mossy kijing whose cracked south nisan sits on
//   a red-ant nest (a soil mound at its base). Mbah Darmo sweeps the path. A bamboo bench (lincak) stands at the yard's west side.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

export const FRONT_Z = 0.25;                                   // the row of white stones along the cemetery's front edge
export const GATE = {x: -2.8, z: 0.35, w: 1.5, h: 2.1, post: 0.32};   // brick gapura over the path (posts at x +-0.91)
export const PATH = {x0: -0.55, x1: 0.55};                     // the inner path between the graves (Mbah Darmo sweeps it); the gapura stands west of it
export type Grave = {x: number; z: number; w: number; l: number; h: number; nisan: number; old?: boolean; tile: string; stone: string};
// kijing centre x, z (the grave spans z - l/2 .. z + l/2), border height h, nisan height
export const G_OLD: Grave = {x: 1.8, z: -1.45, w: 0.8, l: 1.8, h: 0.2, nisan: 0.42, old: true, tile: '#8a8a78', stone: '#7a7a6a'};
export const G_LEG: Grave = {x: -5.8, z: -1.45, w: 0.8, l: 1.8, h: 0.2, nisan: 0.5, old: true, tile: '#9a9684', stone: '#868272'};
export const GRAVES: Grave[] = [G_OLD, G_LEG];
{ const cols = ['#f2efe6', '#e8e6de', '#f4f0e4', '#dcd8cc'], stones = ['#6a6e78', '#585c66', '#7a7e86', '#8a8478'];
  let i = 0;
  for (const z of [-1.45, -3.85, -6.25]) for (const x of [-5.8, -3.8, -1.8, 1.8, 3.8, 5.8]) {
    if (z === -1.45 && (x === 1.8 || x === -5.8)) continue;
    if (z === -3.85 && x === 3.8) continue;                      // a kamboja tree stands there
    GRAVES.push({x, z, w: 0.8, l: 1.8, h: 0.18 + (i % 3) * 0.04, nisan: 0.36 + (i % 4) * 0.04, tile: cols[i % 4], stone: stones[(i * 3) % 4]}); i++; } }
/** the south nisan of a grave (the one facing the yard): centre x, z and its size */
export const nisanS = (g: Grave) => ({x: g.x, z: g.z + g.l / 2 - 0.08, w: 0.3, d: 0.12, h: g.nisan});
export const nisanN = (g: Grave) => ({x: g.x, z: g.z - g.l / 2 + 0.08, w: 0.3, d: 0.12, h: g.nisan + 0.04});
export const OLD_N = nisanS(G_OLD);                            // Udin's seat: top at y 0.42, front face at z OLD_N.z + 0.06
export const NEST: V3 = [G_OLD.x + 0.24, 0, OLD_N.z + 0.12];   // the ant nest: a soil mound at the nisan's south-east foot
export const KAMBOJA: V3[] = [[3.8, 0, -3.85], [-4.8, 0, -2.65], [0.95, 0, -5.0], [-4.8, 0, -5.1], [6.75, 0, -4.9]];
export const BENCH = {x: 3.6, z: 1.6, w: 1.5, d: 0.42, h: 0.32};   // bamboo lincak (seat top 0.32: a kid's hip height)
export const RING: V3 = [-1.7, 0, 3.0];                         // the ring of marbles in the yard
export const SHED = {x: -9.0, z: -1.2, w: 2.0, d: 1.6, h: 2.0};     // the juru kunci's little shed by the west fence

// ---- people ----
// playing marbles around the ring (squatting)
export const UDIN_RING: V3 = [RING[0] + 0.66, 0, RING[2] - 0.25], SARI_RING: V3 = [RING[0] - 0.62, 0, RING[2] - 0.2], BIMA_RING: V3 = [RING[0] + 0.15, 0, RING[2] + 0.6];
// Udin sits on the old grave's south nisan, facing the yard (+z); hips at 0.31 (scale 0.62) -> p.y = seat top - 0.31
export const UDIN_SIT: V3 = [OLD_N.x, OLD_N.h - 0.31, OLD_N.z + OLD_N.d / 2 + 0.03];
export const UDIN_HOP: V3 = [G_OLD.x - 0.1, 0, 0.55];          // where he hops about once he jumps up
export const UDIN_STAND: V3 = [G_OLD.x - 0.05, 0, 0.62];
export const UDIN_LISTEN: V3 = [G_OLD.x + 0.55, 0, 0.8];   // after scratching he steps aside (east) to listen
// Mbah Darmo sweeps the path, then stands on it to warn Udin; later comes up beside him
export const DARMO_SAPU: V3 = [-0.15, 0, -2.6], DARMO_TEGUR: V3 = [0.2, 0, -0.75], DARMO_DEKAT: V3 = [0.75, 0, 0.42];
// Sari and Bima watch from the yard, then run off east behind the mango tree, then come back to listen
export const SARI_WATCH: V3 = [-0.75, 0, 2.15], BIMA_WATCH: V3 = [-0.05, 0, 2.55];
export const SARI_HIDE: V3 = [6.0, 0, 4.75], BIMA_HIDE: V3 = [6.95, 0, 3.6];
export const MANGO: V3 = [6.4, 0, 3.0];
export const SARI_BACK: V3 = [-0.3, 0, 1.4], BIMA_BACK: V3 = [-1.0, 0, 1.9];
// nyekar (another day, morning): around the old grave
export const NY_UDIN: V3 = [2.75, 0, -1.05], NY_SARI: V3 = [2.75, 0, -1.95], NY_BIMA: V3 = [0.9, 0, -1.25], NY_DARMO: V3 = [1.85, 0, 0.45];
// akhir: Udin on the bench; Sari and Bima at the ring
export const UDIN_BENCH: V3 = [BENCH.x - 0.25, BENCH.h - 0.31, BENCH.z + BENCH.d / 2 + 0.03];
// legend (sepia): a young man on the nisan of G_LEG, an old man warns him from the path
export const LEG_PEMUDA: V3 = [G_LEG.x, nisanS(G_LEG).h - 0.5, nisanS(G_LEG).z + 0.06 + 0.03], LEG_KAKEK: V3 = [-4.8, 0, -0.3];
export const STONE: V3 = [G_OLD.x - 0.62, 0, G_OLD.z + 1.05];   // the loose stone the scorpion peeks out from (front-west corner of the old grave)
export const SNAKE = {x: 2.8, z0: -2.3, z1: -1.05};                // the little snake glides south between the old grave and the next one east
