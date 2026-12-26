// DATA - "Jangan Tidur di Bawah Pohon Beringin, Nanti Ditempeli": one place, the village alun-alun (a big grass field) at midday.
//   The old beringin stands at TREE (x 0, z -2.2): a wide buttressed trunk, a huge dark canopy (6-7 m up, ~7 m across) and a curtain of
//   hanging aerial roots round its north, west and east sides (the south side, where Jaka lies, is open). Jaka sleeps in the shade
//   south of the trunk. The balai desa (an open pendopo, raised floor) stands west at BALAI; Mbah Karto sweeps in front of it. A dirt
//   road runs along the field's south edge (z ~8.5); village houses and palms ring the field. Camera az 0 = the camera on the +z (south) side.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

export const TREE = {x: 0, z: -2.2, r: 0.85, canopyY: 6.4, canopyR: 6.2};
export const BALAI = {x: -7.6, z: -1.6, w: 5.0, d: 4.0, h: 0.42, post: 2.6};    // pendopo: floor top h, posts to `post`, joglo roof above
export const POT: V3 = [-6.2, BALAI.h, -0.1];                                     // a potted plant on the pendopo floor's front edge (the goat eats it)
export const BRANCH: V3 = [-2.6, 0, -0.6];                                        // a fallen dead branch on the grass west of the trunk
export const ANTS_ROOT: V3 = [0.95, 0, -1.25];                                    // ants along a surface root at the trunk's south-east foot
export const SNAKE_HOLE: V3 = [-0.75, 0, -1.3];                                   // the little snake peeks out between two surface roots
// hanging aerial roots: [x, z, top y, bottom y] (seeded ring; none in the open south sector where Jaka lies and the cameras stand)
export const ROOTS: [number, number, number, number][] = [];
{ let s = 7; const rnd = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, deg = ((a * 180 / Math.PI) + 360) % 360;
    // a = 0 points to +x (east), PI/2 to +z (south): keep out of 40..160 deg (the south side and the south-east where the goats are)
    if (deg > 35 && deg < 165) continue;
    const r = 2.4 + rnd() * 3.4, top = 4.6 + rnd() * 1.2, bot = 0.6 + rnd() * 2.2;
    ROOTS.push([TREE.x + Math.cos(a) * r, TREE.z + Math.sin(a) * r, top, bot]); } }
/** the few roots that sway in the wind ("Akar beringin bergoyang") - the nearest ones on the west and east */
export const SWAY_ROOTS: [number, number, number, number][] = [[-2.4, -1.0, 5.0, 1.1], [-2.9, -1.7, 5.2, 0.9], [-2.1, -2.9, 5.0, 1.4], [2.5, -1.3, 5.1, 1.2], [2.9, -2.3, 5.3, 0.8], [2.2, -3.2, 5.0, 1.5]];

// ---- people ----
// Jaka lies on his back in the shade south of the trunk, head west: p = his feet (the card rolls +PI/2 about the feet, head to the west)
export const JAKA_TIDUR: V3 = [1.25, 0, -0.5];
export const JAKA_HEAD: V3 = [0.45, 0.18, -0.5];                                  // where his head lies (the goat's muzzle comes here)
export const JAKA_HERD: V3 = [2.4, 0, 0.9];                                       // herding at the start (standing, a stick)
export const JAKA_JUMP: V3 = [0.75, 0, -0.15];                                    // where he lands when he jumps up
export const JAKA_LARI: V3 = [6.2, 0, 3.4];                                       // where he stops running (looks back)
export const JAKA_BALIK: V3 = [1.55, 0, 1.0];                                     // comes back to look at the goat, listens to Mbah Karto
// Mbah Karto: sweeps in front of the balai, comes over to warn Jaka, goes back, laughs from the balai, comes up to the goat and explains
export const KARTO_JAGA: V3 = [-5.4, 0, 1.2], KARTO_TEGUR: V3 = [-1.25, 0, 0.75], KARTO_DEKAT: V3 = [-1.9, 0, 1.05];
// goats: Si Belang (the main one) + two more grazing; Belang's muzzle points along `dir` (1 = facing +x / east on screen from the south)
export const BELANG_GRAZE: V3 = [2.9, 0, 1.9], BELANG_SARUNG: V3 = [1.95, 0, -0.42], BELANG_TELINGA: V3 = [-0.2, 0, -0.4], BELANG_KUNYAH: V3 = [-0.6, 0, 0.35];
export const GOAT2_GRAZE: V3 = [4.2, 0, 3.0], GOAT3_GRAZE: V3 = [-2.6, 0, 2.6];
export const GOAT3_BALAI: V3 = [-6.0, BALAI.h, -0.55];                            // later: up on the pendopo floor, eating the potted plant
// waspada (another day, midday): Jaka stands guard in the open, his goats round him; kids play farther south
export const W_JAKA: V3 = [3.6, 0, 2.6], W_BELANG: V3 = [4.6, 0, 3.4], W_G2: V3 = [2.4, 0, 3.6], W_G3: V3 = [5.2, 0, 1.8];
// akhir (sore): Jaka walks past the beringin with his goats, west to east, stops, shakes his head at the tree, walks on
export const A_START: V3 = [-3.6, 0, 1.6], A_STOP: V3 = [0.6, 0, 1.6], A_END: V3 = [3.4, 0, 2.2];
// legend (sepia): a farmer asleep in the same shade, an old man on the path warns him
export const LEG_PETANI: V3 = [1.25, 0, -0.5], LEG_KAKEK: V3 = [-1.6, 0, 1.2];
