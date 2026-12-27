// STAGE - "Jangan Tidur di Bawah Pohon Beringin, Nanti Ditempeli". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a farmer asleep under the beringin, an old man warns him, a little white
// penunggu wisp floats down and settles on him, mist) -> alun (that hot midday: Jaka herds his goats on the alun-alun, sweats, yawns,
// lies down in the beringin's shade; Mbah Karto, sweeping in front of the balai desa, comes over and warns him; Jaka laughs it off and
// sleeps; the wind swings the hanging roots; his goat Si Belang tugs at his sarung, tears a piece off, comes round to his head and
// breathes in his ear - "Mbeeek!"; Jaka jumps up yelling "Hantu!" and runs off; Mbah Karto laughs; it was only his goat, chewing the
// sarung; Jaka comes back; Mbah Karto explains: old dry branches fall, ants and snakes live in the roots, and who watches the goats? -
// one goat is up on the balai eating the potted plant) -> waspada (another midday: Jaka stands guard in the open with a caping, his
// goats round him) -> akhir (from then on, an afternoon: Jaka walks his goats past the beringin, shakes his head at it - his sarung is
// half gone; Si Belang still chews the other half). Myth framing: "kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {GoatP} from './beringinKit';
import {WORDS} from './timeline';
import {TREE, BRANCH, ANTS_ROOT, SNAKE_HOLE, POT, JAKA_TIDUR, JAKA_HEAD, JAKA_HERD, JAKA_JUMP, JAKA_LARI, JAKA_BALIK, KARTO_JAGA, KARTO_TEGUR, KARTO_DEKAT,
  BELANG_GRAZE, BELANG_SARUNG, BELANG_TELINGA, BELANG_KUNYAH, GOAT2_GRAZE, GOAT3_GRAZE, GOAT3_BALAI, W_JAKA, W_BELANG, W_G2, W_G3, A_START, A_STOP, A_END,
  LEG_PETANI, LEG_KAKEK} from './beringinData';
export {TOTAL, shotAt};

export type BFx = {goats: GoatP[]; tug: number; sway: number; puffs: number; breath: number; burst: number; pot: number; ants: number; ular: number;
  wisp: {p: V3; k: number} | null; mist: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: BFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {jangan: 1.83, nanti: 5.22, siang: 7.4, panas: 8.44, jaka: 10.11, alun: 11.91, matanya: 13.59, berat: 14.19, ia: 15.09, pohon: 16.44, rindang: 17.53,
  mbah: 18.53, penjaga: 19.57, menegur: 20.8, jangan2: 22.03, le: 23.3, nanti2: 24.27, tegurEnd: 25.49, tawa: 26.28, ah: 27.15, ahEnd: 29.9, angin: 31.34, akar: 33.1,
  bergoyang: 33.98, lalu: 35.1, ada: 36.21, sarung: 37.13, napas: 38.8, telinga: 39.88, mbeek: 42.1, mbeekEnd: 42.94, hantu: 43.37, hantuEnd: 45.22, melompat: 45.67,
  lari: 46.94, tawa2: 48.6, mbah2: 49.7, tertawa: 50.42, ternyata: 51.53, kambing: 52.73, sedang: 54.5, mengunyah: 55.27, beringin: 57.23, beringinEnd: 67.04,
  tua: 58.09, dahan: 59.34, patah: 60.34, dan: 61.1, akarnya: 61.85, semut: 62.48, ular: 63.07, kalau: 63.95, siapa: 65.47, kambingmu: 66.42,
  mungkin: 67.8, mitos: 69.08, tapi: 69.96, waspada: 70.93, terbuka: 71.75, itu: 72.79, sejak: 74.92, jaka2: 76.4, tidur2: 77.07, beringin2: 77.63,
  lagi: 78.0, sarungnya: 78.76, tinggal: 79.75, setengah: 80.05};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const KARTO_F = (p: V3) => face(p, 1.35), JAKA_F = (p: V3) => face(p, 1.05);
const HEAD_G: V3 = [JAKA_HEAD[0], 0.2, JAKA_HEAD[2]];
const CANOPY_G: V3 = [TREE.x + 0.5, 4.6, TREE.z + 1.5], BRANCH_G: V3 = [BRANCH[0], 0.1, BRANCH[2]], ROOT_G: V3 = [ANTS_ROOT[0] - 0.4, 0.08, ANTS_ROOT[2]];
const SNAKE_G: V3 = [SNAKE_HOLE[0], 0.1, SNAKE_HOLE[2] + 0.3], POT_G: V3 = [POT[0], POT[1] + 0.3, POT[2]];
/** lying on the back: roll the card +PI/2 about the feet (head to the west on screen from the south), lift so the body rests on the grass */
export const LIE = {roll: Math.PI / 2, lift: 0.17, view: 'front' as const};
const COATS: [string, string][] = [['#f6f2ea', '#8a5a3a'], ['#3a3230', '#f4f0e6'], ['#d8b890', '#6a4a32']];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: BFx = {goats: [], tug: 0, sway: 0, puffs: 0, breath: 0, burst: 0, pot: 1, ants: 0, ular: 0, wisp: null, mist: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path]: the position follows the joined path; the act list gets a 'walk' at each leg's start and the act
   *  it has there at the leg's end, so every change cross-fades (no snaps) */
  const mover = (who: string, legs: [number, number, [number, number, number][]][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr, y = 0) => {
    const path: [number, number, number][] = []; for (const [, , pts] of legs) for (const k of pts) path.push(k);
    const [x, z] = pathAt(path, f);
    const inLeg = (fr: number) => legs.some(([a, b]) => fr >= a && fr < b);
    const at = (fr: number) => { const c = list.filter(([g]) => g <= fr); return c.length ? c[c.length - 1] : [0, 'idle', 'neutral'] as Act[number]; };
    const L: Act = list.filter(([fr]) => !inLeg(fr));
    for (const [a, b] of legs) { const pre = at(a), post = at(b); L.push([a, 'walk', (wexpr ?? pre[2]) as Expr], [b, post[1] === 'walk' ? 'idle' : post[1], post[2]]); }
    L.sort((p, q) => p[0] - q[0]);
    const walking = legs.some(([a, b]) => f >= a && f <= b);
    add(who, [x, y, z], L, walking ? {...o, talk: false} : o);
  };
  const leg = (a: number, b: number, from: V3, to: V3, via?: V3): [number, number, [number, number, number][]] =>
    [F(a), F(b), via ? [[F(a), from[0], from[2]], [F((a + b) / 2), via[0], via[2]], [F(b), to[0], to[2]]] : [[F(a), from[0], from[2]], [F(b), to[0], to[2]]]];
  /** a goat walking along a few timed points [t, x, z] (pose 'walk' while it moves, else `still`) */
  const goat = (pts: [number, number, number][], still: (t: number) => GoatP['pose'], dir: (t: number, moving: boolean, dx: number) => 1 | -1, o: Partial<GoatP> = {}, y = 0) => {
    const path = pts.map(([s, x, z]) => [F(s), x, z] as [number, number, number]); const [x, z] = pathAt(path, f);
    let moving = false, dx = 0; for (let i = 1; i < pts.length; i++) if (t >= pts[i - 1][0] && t < pts[i][0] && Math.hypot(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]) > 0.05) { moving = true; dx = pts[i][1] - pts[i - 1][1]; }
    fx.goats.push({p: [x, y, z], pose: moving ? 'walk' : still(t), dir: dir(t, moving, dx), ...o});
  };
  const grazer = (p: V3, c: number, seed: number, dir: 1 | -1, y = 0) => fx.goats.push({p: [p[0], y, p[2]], pose: Math.floor((f + seed * 37) / 70) % 3 === 2 ? 'stand' : 'eat', dir, coat: COATS[c][0], patch: COATS[c][1], seed, s: 0.92});

  if (sh === 'thumb') {
    // the thumbnail: Jaka lying under the beringin, eyes wide; Si Belang at his ear yelling "MBEEEK!"; the roots hang behind
    add('jakasetengah', JAKA_TIDUR, [[-20, 'idle', 'shock']], {...LIE, gaze: 'cam', sweat: true});
    fx.goats.push({p: BELANG_TELINGA, pose: 'mbeek', dir: 1, cloth: false, seed: 0});
    fx.burst = 0.5; fx.sway = 0.6;
  } else if (sh === 'legenda') {
    // sepia: what old people say - a farmer asleep under the beringin; an old man wags his finger; a little white penunggu floats down
    // from the canopy and settles on him; mist; he shivers in his sleep
    extra.push('sepia');
    const settle = sm((t - 3.6) / 2.0);
    fx.wisp = t < 3.0 ? null : {p: lerp3([0.8, 3.2, -0.7], [0.85, 0.42, -0.42], settle), k: sm((t - 3.0) / 0.6)};
    fx.mist = t < T.nanti - 0.4 ? 0 : cl((t - T.nanti + 0.4) / 1.4) * 0.9 + 0.05;
    add('karyo', LEG_PETANI, [[0, 'idle', 'closed'], [F(T.nanti + 0.3), 'gemetar', 'worried']], {...LIE, gaze: 'cam'});
    mover('kakek', [leg(0, 1.6, [LEG_KAKEK[0] - 1.2, 0, LEG_KAKEK[2] + 0.9], LEG_KAKEK)], [[0, 'idle', 'neutral'], [F(T.jangan), 'point', 'angry'], [F(T.nanti + 0.2), 'idle', 'shock']],
      {gaze: [LEG_PETANI[0] - 0.4, 0.2, LEG_PETANI[2]], aim: true, pace: 1.2}, 'neutral');
  } else if (sh === 'alun') {
    fx.sway = t < T.angin ? 0.12 : t < 41 ? 0.12 + 0.88 * sm((t - T.angin) / 1.5) : 0.4;
    // ---- Jaka ----
    const lieAt = 16.1, upAt = 43.05, torn = t >= 38.45;
    const who = torn ? 'jakasetengah' : 'jaka';
    const jExpr: Act = [[0, 'idle', 'tired'], [F(T.panas), 'tired', 'tired'], [F(T.jaka), 'idle', 'happy'], [F(12.6), 'idle', 'tired'], [F(T.matanya), 'yawn', 'yawn'], [F(14.7), 'idle', 'tired']];
    if (t < 14.7) add(who, JAKA_HERD, jExpr, {seed: 1, held: {R: 'tongkat'}, sweat: true, gaze: t < T.jaka ? 'cam' : t < 12.6 ? face(BELANG_GRAZE, 0.3) : 'cam', view: 'front'});
    else if (t < lieAt) {
      // walks into the shade, then lies down (rolls back over ~0.45 s)
      const stand: V3 = [JAKA_TIDUR[0] - 0.05, 0, JAKA_TIDUR[2] + 0.05];
      mover(who, [leg(14.7, 15.75, JAKA_HERD, stand)], [[0, 'idle', 'tired'], [F(15.75), 'idle', 'tired']], {seed: 1, sweat: true, gaze: [TREE.x, 1.6, TREE.z], pace: 1.4, view: 'front'}, 'tired');
      if (t >= 15.65) { const k = sm((t - 15.65) / 0.45), u = P[P.length - 1]; u.roll = LIE.roll * k; u.lift = LIE.lift * k; u.view = 'front'; u.p = lerp3(stand, JAKA_TIDUR, k); }
    } else if (t < upAt) {
      const lyActs: Act = [[0, 'idle', 'tired'], [F(17.2), 'idle', 'closed'], [F(T.menegur + 0.2), 'idle', 'neutral'], [F(T.tawa - 0.05), 'laugh', 'grin'], [F(T.ah), 'talk', 'smug'],
        [F(T.ahEnd + 0.2), 'idle', 'happy'], [F(30.6), 'idle', 'closed'], [F(37.6), 'idle', 'closed'], [F(40.35), 'idle', 'worried'], [F(41.3), 'idle', 'surprised'], [F(T.mbeek), 'idle', 'shock']];
      add(who, JAKA_TIDUR, lyActs, {seed: 1, ...LIE, talk: says(t, T.ah, T.ahEnd), gaze: 'cam'});
    } else {
      // jumps up yelling, hops, runs off east, stops and looks back, comes back sheepish, listens
      const k = sm((t - upAt) / 0.3), standP: V3 = JAKA_JUMP;
      const actsU: Act = [[F(upAt), 'cheer', 'shock'], [F(T.melompat), 'jingkrak', 'shock'], [F(48.75), 'idle', 'shock'], [F(T.tertawa), 'idle', 'surprised'],
        [F(54.6), 'idle', 'worried'], [F(T.mengunyah), 'facepalm', 'fake'], [F(56.6), 'idle', 'neutral'], [F(T.tua), 'idle', 'surprised'], [F(T.dahan), 'idle', 'worried'],
        [F(T.semut), 'ears', 'shock'], [F(T.kalau), 'scratch', 'fake'], [F(T.kambingmu), 'facepalm', 'shock']];
      mover('jakasetengah', [leg(T.lari, 48.7, standP, JAKA_LARI), leg(52.0, 54.6, JAKA_LARI, JAKA_BALIK)], actsU,
        {seed: 1, talk: says(t, T.hantu, T.hantuEnd), sweat: true, pace: t < 50 ? 3.4 : 1.5, view: t < 54.6 ? 'front' : undefined,
          gaze: t < 48.75 ? 'cam' : t < 52 ? face(BELANG_KUNYAH, 0.4) : t < T.mengunyah ? face(BELANG_KUNYAH, 0.3) : t < T.tua ? KARTO_F(KARTO_DEKAT) : t < T.dahan ? CANOPY_G
            : t < T.dan ? BRANCH_G : t < T.ular ? ROOT_G : t < T.kalau ? SNAKE_G : t < T.siapa ? KARTO_F(KARTO_DEKAT) : POT_G}, t < 50 ? 'shock' : 'worried');
      if (t < upAt + 0.3) { const u = P[P.length - 1]; u.roll = LIE.roll * (1 - k); u.lift = LIE.lift * (1 - k); u.p = lerp3(JAKA_TIDUR, standP, k); }
    }
    // ---- Mbah Karto: sweeping, comes to warn, back to sweeping, laughs, comes up to the goat, explains ----
    const kActs: Act = [[0, 'nyapu', 'neutral'], [F(T.mbah), 'idle', 'neutral'], [F(T.jangan2), 'point', 'worried'], [F(23.9), 'talk', 'worried'], [F(T.tawa), 'geleng', 'sad'],
      [F(T.ah + 0.5), 'idle', 'neutral'], [F(32.2), 'nyapu', 'neutral'], [F(42.3), 'idle', 'surprised'], [F(T.hantu + 0.3), 'idle', 'shock'], [F(T.tawa2), 'idle', 'surprised'],
      [F(T.mbah2), 'laugh', 'grin'], [F(53.4), 'point', 'happy'], [F(T.mengunyah + 0.3), 'laugh', 'grin'], [F(T.beringin), 'talk', 'neutral'], [F(T.tua - 0.1), 'point', 'neutral'],
      [F(T.dahan), 'point', 'worried'], [F(T.dan), 'point', 'neutral'], [F(T.ular), 'point', 'surprised'], [F(T.kalau), 'talk', 'happy'], [F(T.siapa + 0.3), 'point', 'smirk'], [F(66.9), 'idle', 'happy']];
    const kGaze: PersonP['gaze'] = t < T.mbah ? [KARTO_JAGA[0] - 0.3, 0, KARTO_JAGA[2] + 0.5] : t < 32.2 ? HEAD_G : t < 42.3 ? [KARTO_JAGA[0] + 0.3, 0, KARTO_JAGA[2] + 0.5]
      : t < T.ternyata ? JAKA_F(JAKA_JUMP) : t < T.beringin ? face(BELANG_KUNYAH, 0.4) : t < T.tua ? JAKA_F(JAKA_BALIK) : t < T.dahan ? CANOPY_G : t < T.dan ? BRANCH_G
      : t < T.ular ? ROOT_G : t < T.kalau ? SNAKE_G : t < T.siapa ? JAKA_F(JAKA_BALIK) : POT_G;
    mover('karto', [leg(19.2, 21.6, KARTO_JAGA, KARTO_TEGUR), leg(30.0, 32.2, KARTO_TEGUR, KARTO_JAGA), leg(51.6, 53.4, KARTO_JAGA, KARTO_DEKAT)], kActs,
      {held: t < 19.2 || (t > 32.0 && t < 51.6) ? {L: 'sapu'} : undefined, aim: true, pointUp: t >= T.tua - 0.1 && t < T.dahan, talk: says(t, T.jangan2, T.tegurEnd) || says(t, T.beringin, T.beringinEnd),
        gaze: kGaze, pace: 1.15}, 'neutral');
    // ---- goats ----
    const B = BELANG_GRAZE, S = BELANG_SARUNG, TL = BELANG_TELINGA, K = BELANG_KUNYAH;
    goat([[0, B[0], B[2]], [33.2, B[0], B[2]], [35.3, S[0], S[2]], [38.45, S[0], S[2]], [39.2, TL[0] - 0.1, TL[2] + 0.35], [39.6, TL[0], TL[2]], [43.4, TL[0], TL[2]], [44.4, K[0], K[2]]],
      (s) => s < 33.2 ? 'eat' : s < T.ada ? 'stand' : s < 38.45 ? 'tug' : s < T.mbeek ? 'stand' : s < T.mbeekEnd + 0.1 ? 'mbeek' : 'chew',
      (s, mv, dx) => mv ? (dx >= 0 ? 1 : -1) : s < 33.2 ? -1 : s < 38.45 ? -1 : s < 43.4 ? 1 : -1, {cloth: t >= 38.45 && !(t >= T.mbeek && t < T.mbeekEnd + 0.1), seed: 0});
    fx.tug = t >= T.ada - 0.15 && t < 38.45 ? 1 : 0;
    fx.breath = t >= T.napas + 0.3 && t < T.mbeek ? 1 : 0;
    fx.burst = t >= T.mbeek && t < T.mbeek + 1.2 ? (t - T.mbeek) / 1.2 : 0;
    grazer(GOAT2_GRAZE, 1, 3, -1);
    if (t < 44.5) grazer(GOAT3_GRAZE, 2, 5, 1);
    else goat([[44.5, GOAT3_GRAZE[0], GOAT3_GRAZE[2]], [47.5, -4.9, 1.0], [48.6, -5.9, 0.55], [49.3, GOAT3_BALAI[0], GOAT3_BALAI[2]]], () => 'eat', (s, mv, dx) => mv ? (dx >= 0 ? 1 : -1) : -1,
      {coat: COATS[2][0], patch: COATS[2][1], seed: 5, s: 0.92}, t > 48.6 ? 0.42 * sm((t - 48.6) / 0.5) : 0);
    fx.pot = t < 49.3 ? 1 : 1 - 0.8 * sm((t - 49.3) / 17);
    fx.ants = t < 61.2 ? 0 : sm((t - 61.2) / 0.8);
    fx.ular = t < T.ular - 0.25 ? 0 : t < 64.6 ? sm((t - T.ular + 0.25) / 0.7) : 1 - sm((t - 64.6) / 0.6);
    // ---- background villagers: two kids playing far south-west, a woman walking the road ----
    add('joko', [-3.4 + 0.5 * Math.sin(t * 0.7), 0, 6.9], [[0, 'cheer', 'happy'], [F(20), 'idle', 'happy'], [F(30), 'cheer', 'grin'], [F(44), 'idle', 'surprised'], [F(50), 'laugh', 'grin']], {bg: true, gaze: [-2.3, 0.5, 7.2]});
    add('udinkecil', [-2.3, 0, 7.2], [[0, 'laugh', 'grin'], [F(25), 'idle', 'happy'], [F(35), 'cheer', 'happy'], [F(44), 'idle', 'surprised'], [F(50), 'laugh', 'grin']], {bg: true, gaze: [-3.4, 0.5, 6.9]});
    { const x = -11 + ((t - 7.4) * 0.45) % 26; add('ibu2', [x, 0, 9.2], [[0, 'walk', 'happy']], {bg: true, gaze: [x + 3, 1.2, 9.2], pace: 0.9}); }
  } else if (sh === 'waspada') {
    // another midday: Jaka with a caping stands guard in the open sun, his stick in hand, eyes on his goats; the kids play behind
    add('jakacaping', W_JAKA, [[0, 'idle', 'neutral'], [F(T.mitos), 'idle', 'happy'], [F(T.waspada), 'point', 'proud'], [F(72.6), 'idle', 'proud']],
      {seed: 1, held: {R: 'tongkat'}, aim: true, gaze: t < T.mitos ? face(W_G2, 0.3) : t < T.waspada ? face(W_G3, 0.3) : t < 72.6 ? face(W_BELANG, 0.3) : 'cam'});
    grazer(W_BELANG, 0, 0, -1); grazer(W_G2, 1, 3, 1);
    goat([[67.8, W_G3[0] + 0.6, W_G3[2] - 0.4], [70.0, W_G3[0], W_G3[2]], [74.9, W_G3[0], W_G3[2]]], () => 'eat', (s, mv, dx) => mv ? (dx >= 0 ? 1 : -1) : -1, {coat: COATS[2][0], patch: COATS[2][1], seed: 5, s: 0.92});
    add('joko', [0.4 + 0.4 * Math.sin(t * 0.8), 0, 6.6], [[0, 'cheer', 'happy']], {bg: true, gaze: [1.6, 0.5, 7.0]});
    add('udinkecil', [1.6, 0, 7.0], [[0, 'laugh', 'grin']], {bg: true, gaze: [0.4, 0.5, 6.6]});
    add('karto', KARTO_JAGA, [[0, 'nyapu', 'neutral']], {bg: true, held: {L: 'sapu'}, gaze: [KARTO_JAGA[0] - 0.3, 0, KARTO_JAGA[2] + 0.5]});
  } else if (sh === 'akhir') {
    // from then on, an afternoon: Jaka walks his goats past the beringin, stops, shakes his head at it, looks down at his half sarung;
    // Si Belang right behind him, still chewing a scrap of the other half
    const aActs: Act = [[0, 'idle', 'happy'], [F(T.beringin2 - 0.2), 'geleng', 'smirk'], [F(T.sarungnya), 'idle', 'fake'], [F(T.tinggal), 'facepalm', 'fake'], [F(80.9), 'idle', 'fake']];
    mover('jakasetengah', [leg(T.sejak, 77.0, A_START, A_STOP)], aActs, {seed: 1, held: {R: 'tongkat'}, pace: 1.2, view: t < 77.0 ? 'front' : undefined,
      gaze: t < 77.0 ? 'cam' : t < T.sarungnya ? [TREE.x, 2.0, TREE.z] : t < T.tinggal ? [A_STOP[0], 0.2, A_STOP[2] + 0.2] : 'cam'}, 'happy');
    goat([[T.sejak, A_START[0] - 1.0, A_START[2] - 0.15], [77.4, A_STOP[0] - 0.95, A_STOP[2] - 0.15], [81.6, A_STOP[0] - 0.95, A_STOP[2] - 0.15]], () => 'chew', () => 1, {cloth: true, seed: 0});
    goat([[T.sejak, A_START[0] - 2.0, A_START[2] + 0.4], [77.6, A_STOP[0] - 1.9, A_STOP[2] + 0.45], [81.6, A_STOP[0] - 2.0, A_STOP[2] + 0.45]], () => 'eat', () => 1, {coat: COATS[1][0], patch: COATS[1][1], seed: 3, s: 0.92});
    goat([[T.sejak, A_START[0] - 2.7, A_START[2] - 0.5], [77.8, A_STOP[0] - 2.8, A_STOP[2] - 0.55], [81.6, A_STOP[0] - 2.8, A_STOP[2] - 0.55]], () => 'stand', () => 1, {coat: COATS[2][0], patch: COATS[2][1], seed: 5, s: 0.92});
    add('karto', [KARTO_JAGA[0] + 0.4, 0, KARTO_JAGA[2]], [[0, 'nyapu', 'neutral'], [F(T.sarungnya), 'laugh', 'grin']], {bg: true, held: {L: 'sapu'}, gaze: JAKA_F(A_STOP)});
    void A_END;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
