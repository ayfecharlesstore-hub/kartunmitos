// DATA - "Jangan Menelan Biji Buah, Nanti Tumbuh di Perut". Three places, far apart so no set shows in another's frame:
//   teras    - a kampung house front at the origin: facade at z 0 (door + window), a tiled teras floor raised TERAS.h (z 0..TERAS.z1),
//              posts and a roof overhang, Mbah Uti's wooden chair and a little table, the plate of watermelon; a yard south of it
//              (mango tree, potted plants, bamboo fence with a gate). Tole and Rina sit on the teras' front edge, legs over the yard.
//   kamar    - Tole and Rina's bedroom at KT (x 40): two beds side by side along z (headboards at the back wall), a night window between
//   kamaruti - Mbah Uti's bedroom at KU (x 60): one bed, a lemari, a framed photo, a lamp on the nightstand
//   Camera az 0 = the camera on the +z (south) side, looking north at the house / the beds.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

// ---------------- teras ----------------
export const HOUSE = {x0: -4.2, x1: 4.2, h: 3.25, depth: 4.0};                      // facade z 0, the house goes back to z -depth
export const TERAS = {x0: -4.0, x1: 4.0, z1: 1.9, h: 0.5};                      // tiled floor z 0..z1, top at h
export const DOOR = {x0: 0.55, x1: 1.45, h: 2.4};                                // open front door (dark inside, a curtain)
export const WIN = {x0: -2.6, x1: -1.4, y0: 1.25, y1: 2.15};                        // front window with shutters
export const POSTS: [number, number][] = [[-3.8, 1.72], [3.8, 1.72]];
export const ROOF = {y: 3.0, z1: 2.35};                                         // the overhang: flat slab y 2.75..2.9 over z -0.3..z1
export const CHAIR = {x: 2.25, z: 0.75, w: 0.52, d: 0.5, seat: TERAS.h + 0.45, back: TERAS.h + 1.05};   // Mbah Uti's chair, facing +z
export const MEJA = {x: 3.05, z: 0.75, w: 0.5, d: 0.45, h: TERAS.h + 0.55};       // a little table with her glass of tea
export const PLATE: V3 = [0.12, TERAS.h, 1.42];                                  // the big plate of watermelon slices between the kids
export const SAUCER: V3 = [1.05, TERAS.h, 1.62];                                 // Rina's little saucer for the seeds (later Tole's)
export const MANGO: V3 = [-5.2, 0, 4.6];
export const POTS: V3[] = [[-3.45, TERAS.h, 1.6], [3.5, TERAS.h, 1.6]];
export const FENCE_Z = 7.2, GATE: [number, number] = [-0.9, 0.9];
// people (sitting cards: p just in front of the seat's front edge; kid hips sit at ~0.5 x scale = 0.31..0.34 m, the teras is 0.32 high)
export const TOLE_DUDUK: V3 = [-0.55, TERAS.h - 0.31, TERAS.z1 + 0.04];
export const RINA_DUDUK: V3 = [0.72, TERAS.h - 0.34, TERAS.z1 + 0.04];
export const UTI_KURSI: V3 = [CHAIR.x, TERAS.h, CHAIR.z + CHAIR.d / 2 + 0.03];
// legend (sepia): a boy sits on the teras edge eating watermelon, an old man in the yard wags his finger
export const LEG_BOCAH: V3 = [-0.2, TERAS.h - 0.31, TERAS.z1 + 0.04];
export const LEG_KAKEK: V3 = [2.0, 0, 2.75];

// ---------------- the bedrooms (same layout as 09_rezeki's kamar, shifted) ----------------
export const KT = 40, KU = 60;
export const ROOM = {x0: -2.2, x1: 2.2, z0: -1.6, z1: 5.2, h: 2.6};               // local to the room's x origin
export const BED = {x0: -1.05, x1: 0.05, z0: -1.52, z1: 0.48, h: 0.45};          // headboard at the back wall
export const BED2 = {x0: 0.95, x1: 2.0, z0: -1.52, z1: 0.48, h: 0.45};           // Rina's bed (kamar only)
export const NIGHT = {x0: 0.25, x1: 0.8, z0: -1.52, z1: -1.06, h: 0.5};          // nightstand between the beds
export const RWIN = {x0: 0.4, x1: 1.5, y0: 1.05, y1: 1.95};                       // back-wall window (night outside)
export const TOLE_BED: V3 = [KT - 0.5, 0.14, -0.95];                              // Tole sitting up against his pillow, blanket on the lap
export const RINA_BED: V3 = [KT + 1.47, 0.14, -0.95];
export const UTI_BED: V3 = [KU - 0.5, 0.0, -0.95];                                // Mbah Uti sitting up in her bed (adult hips ~0.44)
export const TOLE_UTI: V3 = [KU + 0.6, 0, -0.35];                                // Tole beside her bed after he runs in
export const TOLE_MASUK: V3 = [KU + 0.9, 0, 3.8];                                // where he runs in from (the open front of the room)
export const RINA_PINTU: V3 = [KU + 1.55, 0, 0.75];                              // Rina comes in later and stands by the end of the bed
export function roomSolids(ox: number, two: boolean): Box[] {
  const t = 0.12, R = ROOM, o: Box[] = [], X = (x: number) => ox + x;
  o.push([X(R.x0), X(RWIN.x0), 0, R.h, R.z0 - t, R.z0, 'back wall'], [X(RWIN.x1), X(R.x1), 0, R.h, R.z0 - t, R.z0, 'back wall'],
    [X(RWIN.x0), X(RWIN.x1), 0, RWIN.y0, R.z0 - t, R.z0, 'back wall'], [X(RWIN.x0), X(RWIN.x1), RWIN.y1, R.h, R.z0 - t, R.z0, 'back wall']);
  o.push([X(R.x0) - t, X(R.x0), 0, R.h, R.z0, R.z1, 'wall W'], [X(R.x1), X(R.x1) + t, 0, R.h, R.z0, R.z1, 'wall E'], [X(R.x0) - t, X(R.x1) + t, R.h, R.h + 0.1, R.z0 - t, R.z1, 'ceiling']);
  o.push([X(BED.x0), X(BED.x1), 0, BED.h, BED.z0, BED.z1, 'bed'], [X(BED.x0), X(BED.x1), 0, 0.95, BED.z0, BED.z0 + 0.06, 'headboard'], [X(NIGHT.x0), X(NIGHT.x1), 0, NIGHT.h, NIGHT.z0, NIGHT.z1, 'nightstand']);
  if (two) o.push([X(BED2.x0), X(BED2.x1), 0, BED2.h, BED2.z0, BED2.z1, 'bed 2'], [X(BED2.x0), X(BED2.x1), 0, 0.95, BED2.z0, BED2.z0 + 0.06, 'headboard 2']);
  o.push([X(-2.0), X(-1.4), 0, 1.8, 1.6, 2.2, 'lemari']);
  return o;
}
export function terasSolids(): Box[] {
  const o: Box[] = [];
  o.push([HOUSE.x0, DOOR.x0, 0, HOUSE.h, -0.14, 0, 'facade'], [DOOR.x1, HOUSE.x1, 0, HOUSE.h, -0.14, 0, 'facade'], [DOOR.x0, DOOR.x1, DOOR.h, HOUSE.h, -0.14, 0, 'facade over door']);
  o.push([DOOR.x0, DOOR.x1, 0, HOUSE.h, -HOUSE.depth, -1.2, 'inside']);
  o.push([TERAS.x0, TERAS.x1, 0, TERAS.h, 0, TERAS.z1, 'teras floor']);
  for (const [x, z] of POSTS) o.push([x - 0.08, x + 0.08, 0, ROOF.y, z - 0.08, z + 0.08, 'post']);
  o.push([CHAIR.x - CHAIR.w / 2, CHAIR.x + CHAIR.w / 2, TERAS.h, CHAIR.seat, CHAIR.z - CHAIR.d / 2, CHAIR.z + CHAIR.d / 2, 'chair'],
    [CHAIR.x - CHAIR.w / 2, CHAIR.x + CHAIR.w / 2, TERAS.h, CHAIR.back, CHAIR.z - CHAIR.d / 2, CHAIR.z - CHAIR.d / 2 + 0.06, 'chair back']);
  o.push([MEJA.x - MEJA.w / 2, MEJA.x + MEJA.w / 2, TERAS.h, MEJA.h, MEJA.z - MEJA.d / 2, MEJA.z + MEJA.d / 2, 'meja']);
  for (const p of POTS) o.push([p[0] - 0.2, p[0] + 0.2, TERAS.h, TERAS.h + 0.75, p[2] - 0.2, p[2] + 0.2, 'pot']);
  o.push([MANGO[0] - 0.3, MANGO[0] + 0.3, 0, 3, MANGO[2] - 0.3, MANGO[2] + 0.3, 'mango trunk']);
  return o;
}
