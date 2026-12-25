// STAGE - "Jangan Menduduki Batu Nisan, Nanti Kesurupan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: an old man warns a young man sitting on a nisan; a cold mist swirls
// round the young man and he shivers) -> makam (that afternoon: Udin, Sari and Bima play marbles in the yard in front of the village
// cemetery; tired, Udin sits on the old grave's nisan; Mbah Darmo, sweeping the path, warns him; Udin laughs it off; he goes still,
// shivers, then jumps up hopping and screaming; the friends shout "kesurupan!" and run behind the mango tree; Mbah Darmo comes up,
// laughs: Udin's shorts are full of red weaver ants - the nisan sits on their nest; Udin scratches and winces; the friends come back;
// Mbah Darmo explains, pointing at the cracked nisan, the ants, a scorpion under a stone and a little snake in the grass) -> nyekar
// (another morning: the kids sweep, scatter flowers and pray at the old grave with Mbah Darmo) -> akhir (from then on: Udin passes the
// grave, shakes his head, sits on the bamboo bench instead - and an ant walks up the bench). Myth framing: "kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {G_OLD, OLD_N, NEST, RING, BENCH, UDIN_RING, SARI_RING, BIMA_RING, UDIN_SIT, UDIN_HOP, UDIN_STAND, DARMO_SAPU, DARMO_TEGUR, DARMO_DEKAT,
  SARI_WATCH, BIMA_WATCH, STONE, SNAKE, UDIN_LISTEN, SARI_HIDE, BIMA_HIDE, SARI_BACK, BIMA_BACK, NY_UDIN, NY_SARI, NY_BIMA, NY_DARMO, UDIN_BENCH, LEG_PEMUDA, LEG_KAKEK, G_LEG} from './nisanData';
export {TOTAL, shotAt};

export type PFx = {kelereng: number; trail: number; ants: {k: number; y0: number; y1: number; w: number; hop: number; p: V3} | null; burst: number; puffs: number;
  scorp: number; ular: number; benchAnt: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: PFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {kata: 0.0, jangan: 2.0, nanti: 3.93, sore: 6.07, udin: 7.34, sari: 8.02, bima: 8.81, main: 9.33, makam: 10.41, capek: 12.03, duduk: 13.11,
  mbah: 15.92, juru: 16.89, menegur: 18.0, turun: 19.94, turunEnd: 22.07, tawa: 22.39, ah: 23.25, ahEnd: 27.07, tiba: 27.8, diam: 29.01, gemetar: 30.33,
  gasp: 31.51, lalu: 32.22, melompat: 32.6, menjerit: 33.47, kes: 34.36, kesEnd: 36.31, lari: 36.86, dekat: 39.02, tawa2: 40.18, ternyata: 41.21,
  celana: 41.94, batu: 44.37, sarang: 45.49, garuk: 47.16, senyum: 50.09, kata2: 51.97, kata2End: 63.86, duduk2: 55.68, dan: 58.5, semut: 60.6,
  kala: 61.62, ular: 62.92, mungkin: 65.17, tapi: 68.06, itu3: 70.56, sejak: 73.43, udin2: 74.72, nisan2: 75.87, lagi: 76.23, apalagi: 77.21,
  dekat2: 77.94, semut2: 78.48};

// gaze points
const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const UDIN_SIT_F: V3 = [UDIN_SIT[0], UDIN_SIT[1] + 0.6, UDIN_SIT[2]];
const UDIN_F = face(UDIN_STAND, 0.6), LEGS: V3 = [UDIN_STAND[0], 0.15, UDIN_STAND[2]];
const DARMO_F = (p: V3) => face(p, 1.35);
const NEST_G: V3 = [NEST[0], 0.15, NEST[2]], NISAN_G: V3 = [OLD_N.x, OLD_N.h * 0.6, OLD_N.z + 0.1];
const STONE_G: V3 = [STONE[0], 0.05, STONE[2]], SNAKE_G: V3 = [SNAKE.x, 0.05, (SNAKE.z0 + SNAKE.z1) / 2];
const RING_G: V3 = [RING[0], 0, RING[2]];

/** how high Udin's 'jingkrak' hop lifts him this frame (rig: y = 0.1 |sin(f 0.62 + seed)| x scale; seed 0) */
const hopAt = (f: number) => 0.1 * Math.abs(Math.sin(f * 0.62)) * 0.62;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: PFx = {kelereng: 0, trail: 0, ants: null, burst: 0, puffs: 0, scorp: 0, ular: 0, benchAnt: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path]: the position follows the joined path (standing still between and after the legs); the act list
   *  gets a 'walk' at each leg's start and, at its end, the act the list has there, so every change cross-fades (no snaps) */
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

  if (sh === 'thumb') {
    // the thumbnail: Udin hopping and screaming in front of the old grave, ants all over his legs; Sari and Bima scared behind him
    const hop = hopAt(12);
    add('udinkecil', UDIN_HOP, [[-20, 'jingkrak', 'shock']], {seed: 0, gaze: 'cam', sweat: true});
    fx.ants = {k: 1, y0: 0.02, y1: 0.3, w: 0.17, hop, p: UDIN_HOP}; fx.trail = 1; fx.burst = 0.5;
    add('sari', [UDIN_HOP[0] - 0.62, 0, UDIN_HOP[2] - 0.35], [[-20, 'cheer', 'shock']], {gaze: face(UDIN_HOP, 0.6)});
    add('bima', [UDIN_HOP[0] + 0.62, 0, UDIN_HOP[2] - 0.3], [[-20, 'point', 'shock']], {gaze: face(UDIN_HOP, 0.6), aim: true});
  } else if (sh === 'legenda') {
    // sepia: what old people say - a young man sits on a nisan; an old man passing on the path wags his finger; a cold mist swirls round
    // the young man and he shivers (kesurupan, as the old story goes)
    extra.push('sepia');
    fx.puffs = t < T.nanti ? 0 : cl((t - T.nanti) / 2.6) * 0.92 + 0.02;
    add('pemuda', LEG_PEMUDA, [[0, 'idle', 'smug'], [F(T.nanti + 0.3), 'gemetar', 'shock']], {sit: true, gaze: t < T.jangan ? 'cam' : DARMO_F(LEG_KAKEK)});
    mover('kakek', [leg(0, 1.6, [LEG_KAKEK[0] + 0.1, 0, LEG_KAKEK[2] - 1.6], LEG_KAKEK)], [[0, 'idle', 'neutral'], [F(T.jangan), 'point', 'angry'], [F(T.nanti + 0.4), 'idle', 'shock']],
      {gaze: face(LEG_PEMUDA, 0.95), aim: true, pace: 1.2}, 'neutral');
  } else if (sh === 'makam') {
    fx.kelereng = cl((t - 9.4) / 1.2);
    fx.trail = t < T.batu ? 0.35 : 1;
    // ---- Udin ----
    const sitting = t >= 13.45 && t < T.lalu + 0.18;
    const udinActs: Act = [[0, 'squat', 'happy'], [F(11.25), 'tired', 'tired'], [F(13.45), 'idle', 'happy'], [F(T.mbah + 0.3), 'idle', 'neutral'], [F(T.turun + 0.2), 'idle', 'smirk'],
      [F(T.tawa), 'laugh', 'grin'], [F(T.ah), 'talk', 'smug'], [F(T.tiba), 'idle', 'surprised'], [F(T.diam), 'idle', 'worried'], [F(T.gemetar), 'gemetar', 'worried'],
      [F(T.gasp), 'gemetar', 'shock'], [F(T.lalu), 'jingkrak', 'shock'], [F(41.05), 'idle', 'shock'], [F(T.batu + 0.2), 'idle', 'worried'], [F(T.garuk), 'garukKaki', 'fake'],
      [F(T.senyum - 0.2), 'idle', 'sad'], [F(T.semut), 'garukKaki', 'fake'], [F(61.5), 'idle', 'surprised'], [F(T.ular + 0.2), 'idle', 'shock'], [F(64.3), 'idle', 'sad']];
    const udinGaze: PersonP['gaze'] = t < 11.25 ? RING_G : t < 13.45 ? 'cam' : t < T.mbah ? face(BIMA_WATCH, 0.6) : t < T.tiba ? DARMO_F(DARMO_TEGUR) : t < T.lalu ? 'cam'
      : t < 41.05 ? 'cam' : t < T.batu ? LEGS : t < T.garuk ? NEST_G : t < T.senyum ? 'cam' : t < T.kala ? DARMO_F(DARMO_DEKAT) : t < T.ular ? STONE_G : t < 64.3 ? SNAKE_G : DARMO_F(DARMO_DEKAT);
    const talkU = says(t, T.ah, T.ahEnd);
    if (t < 11.85) add('udinkecil', UDIN_RING, udinActs, {seed: 0, gaze: udinGaze, sweat: t > 11.25});
    else if (t < 13.45) {
      // walks from the ring to the old grave, then lowers himself onto the nisan
      const sitP: V3 = [UDIN_SIT[0], 0, UDIN_SIT[2] + 0.28];
      mover('udinkecil', [leg(11.85, 13.2, UDIN_RING, sitP)], udinActs, {seed: 0, gaze: udinGaze, pace: 1.9, sweat: true, ...(t > 12.85 ? {view: 'front' as const} : {})}, 'tired');
      if (t >= 13.2) { const k = sm((t - 13.2) / 0.25); P[P.length - 1].p = lerp3([sitP[0], UDIN_SIT[1], sitP[2]], UDIN_SIT, k); P[P.length - 1].sit = true; }
    } else if (sitting) add('udinkecil', UDIN_SIT, udinActs, {seed: 0, sit: true, talk: talkU, gaze: udinGaze, sweat: t >= T.gemetar});
    else {
      // jumps off the nisan, hops about in front of the grave screaming, then stands still where the ants show
      const j = T.lalu + 0.18, k = sm((t - j) / 0.35);
      const wob: V3 = t < 41.05 ? [0.22 * Math.sin((t - j) * 2.1), 0, 0.1 * Math.sin((t - j) * 2.9)] : [0, 0, 0];
      const settle = sm((t - 41.05) / 0.6);
      const hopP: V3 = [UDIN_HOP[0] + wob[0], 0, UDIN_HOP[2] + wob[2]];
      const p = t < 41.05 ? lerp3([UDIN_SIT[0], 0, UDIN_SIT[2] + 0.1], hopP, k) : lerp3([UDIN_HOP[0] + 0.22 * Math.sin((41.05 - j) * 2.1), 0, UDIN_HOP[2] + 0.1 * Math.sin((41.05 - j) * 2.9)], UDIN_STAND, settle);
      const side = sm((t - 49.4) / 0.7), q = lerp3(p, UDIN_LISTEN, side);
      add('udinkecil', q, side > 0 && side < 1 ? udinActs.concat() : udinActs, {seed: 0, gaze: udinGaze, sweat: true, view: 'front'});
    }
    // the ants on Udin's legs: a few from "Tiba-tiba", all over him when he jumps
    { const u = P[P.length - 1], hop = u.act === 'jingkrak' ? hopAt(f) * sm((t - T.lalu) / 0.15) : 0;
      if (t >= T.tiba - 0.3) fx.ants = sitting ? {k: 0.25 + 0.5 * sm((t - T.tiba) / 3.5), y0: 0.0, y1: 0.4, w: 0.18, hop: 0, p: u.p}
        : {k: t < T.senyum ? 1 : 0.6 - 0.3 * sm((t - T.senyum) / 6), y0: 0.03, y1: 0.31, w: 0.16, hop, p: u.p}; }
    fx.burst = t >= T.menjerit && t < T.menjerit + 1.4 ? (t - T.menjerit) / 1.4 : 0;
    fx.scorp = t < T.kala - 0.3 ? 0 : t < T.ular + 0.6 ? sm((t - T.kala + 0.3) / 0.5) : 1 - sm((t - T.ular - 0.6) / 0.6);
    fx.ular = t < T.ular - 0.2 ? 0 : (t - T.ular + 0.2) / 2.6;
    // ---- Mbah Darmo: sweeping the path, then on the path to warn, then up beside Udin ----
    const darmoActs: Act = [[0, 'nyapu', 'neutral'], [F(T.mbah + 0.2), 'idle', 'worried'], [F(T.turun), 'point', 'worried'], [F(21.5), 'talk', 'worried'], [F(T.tawa), 'geleng', 'sad'],
      [F(T.tiba), 'idle', 'surprised'], [F(T.lalu + 0.2), 'idle', 'shock'], [F(T.kes), 'idle', 'surprised'], [F(T.lari + 0.4), 'think', 'neutral'], [F(40.3), 'idle', 'surprised'],
      [F(T.tawa2 + 0.15), 'laugh', 'grin'], [F(T.ternyata + 0.2), 'point', 'happy'], [F(T.batu), 'point', 'happy'], [F(T.garuk), 'laugh', 'grin'], [F(T.senyum), 'idle', 'happy'],
      [F(T.kata2), 'talk', 'happy'], [F(T.duduk2), 'point', 'neutral'], [F(57.9), 'talk', 'neutral'], [F(T.semut), 'point', 'happy'], [F(T.kala), 'point', 'surprised'],
      [F(T.ular), 'point', 'happy'], [F(64.1), 'idle', 'happy']];
    const darmoGaze: PersonP['gaze'] = t < T.mbah ? [DARMO_SAPU[0] - 0.3, 0, DARMO_SAPU[2] + 0.5] : t < T.lalu ? UDIN_SIT_F : t < T.ternyata ? UDIN_F : t < T.batu ? LEGS
      : t < T.garuk ? NEST_G : t < T.duduk2 ? UDIN_F : t < T.dan ? NISAN_G : t < T.semut ? face(SARI_BACK, 0.6) : t < T.kala ? NEST_G : t < T.ular ? STONE_G : t < 64.1 ? SNAKE_G : UDIN_F;
    mover('darmo', [leg(T.mbah + 0.35, T.menegur + 0.1, DARMO_SAPU, DARMO_TEGUR), leg(T.dekat, 40.3, DARMO_TEGUR, DARMO_DEKAT)], darmoActs,
      {held: {L: 'sapu'}, aim: true, talk: says(t, T.turun, T.turunEnd) || says(t, T.kata2, T.kata2End), gaze: darmoGaze, pace: 1.1}, 'neutral');
    // ---- Sari and Bima: marbles, watch, shout, run behind the mango tree, come back laughing, listen ----
    const kidGaze = (me: V3): PersonP['gaze'] => t < T.sari - 0.2 ? RING_G : t < 11.25 ? 'cam' : t < 12.4 ? RING_G : t < T.mbah ? face(UDIN_SIT, 0.6)
      : t < T.tawa ? DARMO_F(DARMO_TEGUR) : t < T.lari ? (t < T.lalu ? UDIN_SIT_F : UDIN_F) : t < 46.8 ? UDIN_F : t < 49 ? UDIN_F : t < T.semut ? DARMO_F(DARMO_DEKAT)
      : t < T.kala ? NEST_G : t < T.ular ? STONE_G : t < 64.3 ? SNAKE_G : DARMO_F(DARMO_DEKAT);
    const sariActs: Act = [[0, 'squat', 'happy'], [F(T.sari), 'squat', 'grin'], [F(T.bima), 'squat', 'happy'], [F(19.4), 'idle', 'neutral'], [F(T.tawa), 'idle', 'worried'],
      [F(T.tiba), 'idle', 'surprised'], [F(T.lalu + 0.3), 'idle', 'shock'], [F(T.kes), 'cheer', 'shock'], [F(T.lari + 1.6), 'ears', 'shock'], [F(T.garuk), 'idle', 'surprised'],
      [F(48.5), 'laugh', 'grin'], [F(T.senyum), 'idle', 'happy'], [F(T.semut), 'idle', 'surprised'], [F(T.kala), 'facepalm', 'shock'], [F(T.ular + 0.3), 'ears', 'shock'], [F(64.4), 'idle', 'happy']];
    mover('sari', [leg(19.4, 20.6, SARI_RING, SARI_WATCH), leg(T.lari + 0.25, T.lari + 1.8, SARI_WATCH, SARI_HIDE), leg(46.9, 48.4, SARI_HIDE, SARI_BACK)], sariActs,
      {gaze: kidGaze(SARI_WATCH), talk: says(t, T.kes, T.kesEnd), pace: t < 40 && t > T.lari - 0.1 ? 3.2 : 1.8}, t > T.lari - 0.1 && t < 40 ? 'shock' : 'happy');
    const bimaActs: Act = [[0, 'squat', 'happy'], [F(T.bima), 'squat', 'grin'], [F(T.main), 'squat', 'happy'], [F(19.6), 'idle', 'neutral'], [F(T.tawa + 0.1), 'laugh', 'grin'],
      [F(T.ah + 0.8), 'idle', 'smirk'], [F(T.tiba), 'idle', 'surprised'], [F(T.lalu + 0.25), 'idle', 'shock'], [F(T.kes), 'point', 'shock'], [F(T.lari + 1.6), 'ears', 'shock'],
      [F(T.garuk), 'idle', 'surprised'], [F(48.4), 'laugh', 'grin'], [F(T.senyum), 'idle', 'happy'], [F(T.semut), 'idle', 'surprised'], [F(T.kala), 'idle', 'shock'], [F(T.ular + 0.2), 'cheer', 'shock'], [F(64.4), 'idle', 'happy']];
    mover('bima', [leg(19.6, 20.8, BIMA_RING, BIMA_WATCH), leg(T.lari, T.lari + 1.6, BIMA_WATCH, BIMA_HIDE), leg(47.7, 49.2, BIMA_HIDE, BIMA_BACK)], bimaActs,
      {gaze: kidGaze(BIMA_WATCH), aim: true, talk: says(t, T.kes, T.kesEnd), pace: t < 40 && t > T.lari - 0.1 ? 3.2 : 1.8}, t > T.lari - 0.1 && t < 40 ? 'shock' : 'happy');
  } else if (sh === 'nyekar') {
    // another morning: Udin sweeps round the old grave, Sari scatters flowers, Bima pours water; then all four pray; Mbah Darmo smiles
    fx.trail = 0.25;
    const pray = F(T.tapi - 0.1);
    add('udinkecil', NY_UDIN, [[0, 'nyapu', 'neutral'], [pray, 'doa', 'neutral'], [F(T.itu3 + 0.2), 'idle', 'happy']], {seed: 0, held: t < T.tapi - 0.1 ? {L: 'sapu'} : undefined, gaze: t < T.itu3 + 0.2 ? [G_OLD.x, 0.1, G_OLD.z] : DARMO_F(NY_DARMO)});
    add('sari', NY_SARI, [[0, 'tabur', 'happy'], [pray, 'doa', 'neutral'], [F(T.itu3 + 0.3), 'idle', 'happy']], {held: t < T.tapi - 0.1 ? {L: 'bunga'} : undefined, gaze: [G_OLD.x, 0.15, G_OLD.z - 0.3]});
    add('bima', NY_BIMA, [[0, 'hold', 'neutral'], [pray, 'doa', 'neutral'], [F(T.itu3 + 0.25), 'idle', 'happy']], {held: t < T.tapi - 0.1 ? {R: 'kendi'} : undefined, heldRot: 0.9, gaze: [G_OLD.x, 0.15, G_OLD.z]});
    add('darmo', NY_DARMO, [[0, 'idle', 'happy'], [pray, 'doa', 'neutral'], [F(T.itu3), 'idle', 'happy']], {gaze: t < T.itu3 ? [G_OLD.x, 0.3, G_OLD.z] : face(NY_UDIN, 0.6)});
  } else if (sh === 'akhir') {
    // from then on: Sari and Bima at the marbles; Udin, tired, stops at the old grave, shakes his head, walks to the bamboo bench and
    // sits there - an ant walks along the seat toward him and he leaps up
    fx.kelereng = 0.3 + 0.7 * cl((t - 74.0) / 1.0);
    fx.trail = 0.35;
    fx.benchAnt = t < T.apalagi ? 0 : 0.8 * cl((t - T.apalagi) / 0.9);
    add('sari', SARI_RING, [[0, 'squat', 'happy'], [F(T.semut2 - 0.05), 'squat', 'grin']], {gaze: t < 77.6 ? RING_G : face(UDIN_BENCH, 0.5)});
    add('bima', BIMA_RING, [[0, 'squat', 'happy'], [F(T.semut2), 'laugh', 'grin']], {gaze: t < 77.6 ? RING_G : face(UDIN_BENCH, 0.5)});
    const stop: V3 = [G_OLD.x + 0.05, 0, 0.8], seatFront: V3 = [UDIN_BENCH[0], 0, UDIN_BENCH[2] + 0.26];
    const acts: Act = [[0, 'tired', 'tired'], [F(T.udin2 - 0.1), 'idle', 'worried'], [F(75.1), 'geleng', 'neutral'], [F(76.95), 'idle', 'happy'], [F(T.dekat2 + 0.15), 'idle', 'surprised'],
      [F(T.semut2 - 0.02), 'jingkrak', 'shock']];
    const g: PersonP['gaze'] = t < 75.1 ? 'cam' : t < 76.1 ? NISAN_G : t < T.dekat2 + 0.1 ? 'cam' : [BENCH.x + 0.3, BENCH.h, BENCH.z + 0.1];
    if (t < 76.95) mover('udinkecil', [leg(T.sejak, 74.6, [G_OLD.x - 1.6, 0, 1.25], stop), leg(76.1, 76.95, stop, seatFront)], acts, {seed: 0, sweat: true, gaze: g, pace: 1.4}, 'tired');
    else {
      const sit = sm((t - 76.95) / 0.25), up = sm((t - T.semut2) / 0.25);
      const p = lerp3(lerp3(seatFront, UDIN_BENCH, sit), [UDIN_BENCH[0], 0, UDIN_BENCH[2] + 0.35], up);
      add('udinkecil', p, acts, {seed: 0, sit: t < T.semut2, gaze: g, sweat: true, view: 'front'});
    }
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
void G_LEG; void BIMA_RING;
