// STAGE - "Jangan Menabrak Kucing, Nanti Celaka". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes), all in the kampung kit: legenda (sepia: an old man on an ontel bike brushes a cat in the
// lane, an old woman wags her finger; a little storm cloud over him) -> jalan (that afternoon: Bimo speeds round the kampung on his bike,
// circles showing off in front of Kakek on the balai-balai, laughs off the warning, U-turns, and on the way back his front tyre brushes
// a striped cat's tail; it jumps, runs into the bushes, peeks out unhurt) -> sandal (next morning: his sandal strap snaps, he hops) ->
// layang (his kite stuck in the mango tree) -> esteh (at Pak Darto's warung: gulping his es teh in a hurry, it spills on his shorts;
// "Tolong, Kek!" - Kakek, with his kopi on the bench, laughs and explains; the cat licks its paw nearby) -> akhir (from then on, an
// afternoon: Bimo rides slowly, stops to let the cat cross) -> ikan (every afternoon at the balai Bimo gives the cat a piece of ikan asin).
// The striped cat watches every mishap. Myth framing: "kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import {crankAngle} from '../../engine/chars/pedal';
import {LOOKS, type Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CatPose} from './kucingKit';
import {WORDS} from './timeline';
import {KAKEK_BALAI, KAKEK_BENCH, BIMO_WARUNG, DARTO_P, KUCING_WARUNG, SEPEDA_PARKIR, LAYANG, BIMO_LAYANG, KUCING_LAYANG, BIMO_SANDAL0, BIMO_SANDAL1, SANDAL,
  KUCING_SANDAL, NENEK_LEG, BIMO_IKAN, KUCING_IKAN, SEPEDA_IKAN, IKAN_LANTAI, SEMAK, BIKE_JALAN, BIKE_AKHIR, BIKE_LEG, CAT_JALAN, CAT_AKHIR, type BikeAt} from './kucingData';
export {TOTAL, shotAt};

export type Bike = {p: V3; h: [number, number]; dist: number; speed: number; k: number; ontel: boolean; col: string; wobble: number};
export type Cat = {p: V3; pose: CatPose; h?: [number, number]; y: number; spin: number; s?: number};
export type KucingFx = {bikes: Bike[]; cat: Cat | null; burst: {p: V3; k: number} | null; sandal: number; hand: V3 | null; teh: {k: number; stain: boolean} | null;
  awan: {p: V3; k: number} | null; ikan: number; hati: number; semak: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: KucingFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {jangan: 2.09, kucing0: 3.42, nanti0: 4.4, celaka0: 4.7,
  sore: 6.09, bimo: 7.54, ngebut: 9.86, kakek: 11.24, pelan: 12.63, mo: 13.94, kalau: 14.74, nanti: 16.73, tegurEnd: 18.22, tawa: 18.78, ah: 19.39, mana: 20.44, ahEnd: 22.08,
  tiba: 23.38, seekor: 24.53, ban: 26.77, ekor: 27.8, gasp: 28.6, melompat: 29.14, lari: 30.2, semak: 30.54, kucingnya: 31.56, apa: 32.29,
  tapi: 33.31, bimoS: 34.55, sial: 35.11, sandalnya: 36.55, putus: 37.27, layang: 38.12, pohon: 39.15,
  es: 40.04, tumpah: 40.62, celana: 41.12, tolong: 42.15, aku: 43.3, tolongEnd: 44.96, kakekT: 45.46, tawaK: 46.4, itu: 47.67, kutukan: 48.7, kamu: 50.06, tadiEnd: 52.73,
  kalau2: 53.35, ngebut2: 53.97, yang: 54.69, sendiri: 57.07, dan: 58.06, kucing2: 58.27, hidup: 59.08, kasihan: 59.93, terluka: 60.97, kakekEnd: 61.57,
  mungkin: 62.37, mitos: 63.76, tapi2: 64.59, hati: 64.73, sayang: 65.71, binatang: 66.42, itu3: 67.86, penting: 68.28, sigh: 69.24, sejak: 69.96, bimo3: 71.01, pelan3: 71.95,
  ikan: 73.02, kucing3: 73.31, dapat: 74.25, sepotong: 74.5, asin: 75.34, setiap: 75.69, sore3: 75.86, end: 77.33};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const SEAT = (who: string, k: number) => 0.42 * k - 0.5 * (LOOKS[who as keyof typeof LOOKS].scale ?? 1);   // rider p.y: hips on the saddle
/** a person's head height (standing) */
const headY = (who: string) => 1.33 * (LOOKS[who as keyof typeof LOOKS].scale ?? 1);
const catAlong = (keys: [number, number, number][], t: number): {x: number; z: number; moving: boolean; h: [number, number]} => {
  const [a, b] = [keys[0], keys[keys.length - 1]], u = cl((t - a[0]) / (b[0] - a[0]));
  const dx = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1;
  return {x: a[1] + dx * u, z: a[2] + dz * u, moving: t > a[0] && t < b[0], h: [dx / l, dz / l]};
};
/** current frame for dynamic camera props (takes.ts PROPS getters) */
export let CUR_CAT: V3 = [0, 0.15, 0];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: KucingFx = {bikes: [], cat: null, burst: null, sandal: 0, hand: null, teh: null, awan: null, ikan: 0, hati: 0, semak: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path] (as 17_biji): the act list gets a 'walk' at each leg's start, and its own act at the leg's end */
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
  const leg = (a: number, b: number, from: V3, to: V3): [number, number, [number, number, number][]] => [F(a), F(b), [[F(a), from[0], from[2]], [F(b), to[0], to[2]]]];
  /** a rider on a bike: pedalling side view while moving; stopped = sitting on the saddle, front view, free to look and gesture */
  const rider = (who: string, b: BikeAt, k: number, expr: Expr, o: Partial<PersonP> = {}, col = '#d8302a', ontel = false, wobble = 0, stops: [number, number, PersonP['act']][] = []) => {
    const y = SEAT(who, k);
    fx.bikes.push({p: [b.x, 0, b.z], h: [b.hx, b.hz], dist: b.dist, speed: b.speed, k, ontel, col, wobble});
    // pedalling, except in the stop windows (sitting still on the saddle, side view kept so the card never flips; cross-faded)
    const L: Act = [[-999, 'gowes', expr]]; for (const [a2, b2, act] of stops) L.push([F(a2), act ?? 'idle', expr], [F(b2), 'gowes', expr]);
    L.sort((p, q) => p[0] - q[0]);
    P.push({who: who as any, p: [b.x, y, b.z], ...seq(f, L, 8), expr, sit: true, seed: 3, view: 'side', heading: [b.hx, b.hz], pace: Math.max(0.3, b.speed / (2 * Math.PI * 0.17 * k * 2.2)), pedal: {k, a: crankAngle(b.dist, k)}, ...o});   // v4.6: feet on the bike's pedals
  };
  const parked = (p: V3, h: [number, number]) => fx.bikes.push({p, h, dist: 0, speed: 0, k: 1, ontel: false, col: '#d8302a', wobble: 0});
  const KAKEK_F = face(KAKEK_BALAI, 1.02);

  if (sh === 'thumb') {
    // the thumbnail (frame 0): Bimo speeding past Kakek's balai, his front tyre right at the striped cat's tail; the cat leaps high with
    // its fur up ("MEONG!"), Bimo's face in shock, a storm cloud with lightning already over his head ("nanti celaka"); Kakek points
    const b: BikeAt = {x: 14.75, z: 5.75, hx: -1, hz: 0, dist: 1.1, speed: 4};
    rider('bimo', b, 1, 'shock', {pace: 1.5, sweat: true});
    add('kakek', KAKEK_BALAI, [[-20, 'point', 'shock']], {sit: true, aim: true, seed: 6, gaze: face([b.x, 0, b.z], 0.7)});
    fx.cat = {p: [14.1, 0, 6.25], pose: 'jump', h: [1, 0], y: 0.22, spin: 0.12, s: 0.86};
    fx.burst = {p: [14.05, 1.05, 6.35], k: 0.5};
    fx.awan = {p: [14.8, 1.42, 5.75], k: 1};
    CUR_CAT = [14.1, 0.5, 6.25];
  } else if (sh === 'legenda') {
    // sepia, what old people say: an old man pedals his ontel down the lane, a cat crosses; an old woman wags her finger: "jangan
    // menabrak kucing"; the tyre brushes the cat, it leaps away; "nanti celaka": a storm cloud over him, rain on his head
    extra.push('sepia');
    const b = BIKE_LEG(t);
    rider('karyo', b, 1.5, t < T.kucing0 ? 'happy' : t < T.nanti0 ? 'surprised' : 'shock', {}, '#2a2a30', true, t > 3.4 && t < 4.3 ? 0.08 * Math.sin((t - 3.4) * 30) * (1 - (t - 3.4) / 0.9) : 0, [[4.35, 99, 'idle']]);
    add('nenek', NENEK_LEG, [[0, 'idle', 'neutral'], [F(T.jangan - 0.1), 'point', 'angry'], [F(T.nanti0 + 0.3), 'geleng', 'worried']], {aim: true, gaze: face([b.x, 0, b.z], 1.2), talk: false});
    const c = catAlong([[1.0, -18.8, 3.9], [3.3, -18.8, 6.25]], t);
    if (t < 3.42) fx.cat = {p: [c.x, 0, c.z], pose: c.moving ? 'walk' : 'sit', h: c.h, y: 0, spin: 0};
    else if (t < 3.95) fx.cat = {p: [-18.8, 0, 6.3], pose: 'jump', h: [0, 1], y: 0.35 * Math.sin(cl((t - 3.42) / 0.53) * Math.PI), spin: 0};
    else { const u = cl((t - 3.95) / 0.8); fx.cat = {p: [-18.8 + 0.6 * u, 0, 6.3 + 2.6 * u], pose: 'run', h: [0.22, 0.97], y: 0, spin: 0}; }
    fx.burst = t > 3.42 && t < 4.2 ? {p: [-18.9, 0.95, 6.4], k: (t - 3.42) / 0.78} : null;
    fx.awan = t > T.nanti0 - 0.1 ? {p: [b.x, 2.15, b.z], k: sm((t - T.nanti0 + 0.1) / 0.5)} : null;
    CUR_CAT = [fx.cat.p[0], 0.15 + fx.cat.y, fx.cat.p[2]];
  } else if (sh === 'jalan') {
    const b = BIKE_JALAN(t);
    const bExpr: Expr = t < T.kakek ? 'grin' : t < T.tawa ? 'smug' : t < T.ahEnd ? 'grin' : t < T.ekor ? 'happy' : t < T.melompat ? 'shock' : t < T.kucingnya ? 'surprised' : 'worried';
    const wob = t > T.ekor && t < 29.0 ? 0.09 * Math.sin((t - T.ekor) * 26) * (1 - (t - T.ekor) / 1.2) : 0;
    rider('bimo', b, 1, bExpr, {talk: says(t, T.ah, T.ahEnd)}, '#d8302a', false, wob, [[29.7, 99, 'idle']]);
    // Kakek on the balai-balai: watches Bimo, warns him gently, shakes his head, startles at the cat
    const kActs: Act = [[0, 'idle', 'happy'], [F(T.ngebut), 'idle', 'surprised'], [F(T.kakek), 'idle', 'worried'], [F(T.pelan), 'talk', 'neutral'], [F(T.kalau), 'point', 'worried'],
      [F(T.nanti), 'talk', 'worried'], [F(T.tegurEnd + 0.2), 'idle', 'neutral'], [F(T.mana), 'geleng', 'sad'], [F(T.ahEnd + 0.4), 'idle', 'worried'], [F(T.ekor), 'idle', 'shock'],
      [F(T.lari + 0.3), 'idle', 'worried'], [F(T.kucingnya), 'idle', 'neutral']];
    add('kakek', KAKEK_BALAI, kActs, {sit: true, aim: true, seed: 6, talk: says(t, T.pelan, T.tegurEnd), gaze: t < T.ekor - 0.6 ? face([b.x, 0, b.z], 0.7) : t < T.kucingnya ? face(SEMAK, 0.4) : face([b.x, 0, b.z], 0.7)});
    // the neighbours along the lane: startled as he zooms past
    add('narti', [-8.0, 0, 0.85], [[0, 'idle', 'neutral'], [F(8.2), 'idle', 'shock'], [F(9.0), 'geleng', 'angry'], [F(11.5), 'idle', 'neutral']], {gaze: face([b.x, 0, b.z], 0.8), seed: 11});
    add('tetangga2', [-3.0, 0, 1.6], [[0, 'idle', 'happy'], [F(8.9), 'idle', 'surprised'], [F(9.8), 'idle', 'neutral']], {gaze: face([b.x, 0, b.z], 0.8), seed: 13});
    add('bocah2', [-16.4, 0, 2.5], [[0, 'cheer', 'happy'], [F(7.4), 'idle', 'happy']], {gaze: face([b.x, 0, b.z], 0.6), seed: 15});
    add('udinkecil', [-15.1, 0, 2.6], [[0, 'wave', 'happy'], [F(7.6), 'idle', 'happy']], {gaze: face([b.x, 0, b.z], 0.6), seed: 17});
    add('darto', DARTO_P, [[0, 'idle', 'neutral'], [F(9.6), 'idle', 'surprised'], [F(10.6), 'idle', 'neutral']], {gaze: face([b.x, 0, b.z], 0.8), seed: 19});
    // the striped cat: sits by the notice board, then crosses -> the tyre brushes its tail -> leaps -> runs into the bushes -> peeks out
    if (t < CAT_JALAN[0][0]) fx.cat = {p: [CAT_JALAN[0][1], 0, CAT_JALAN[0][2]], pose: t > 22.6 ? 'walk' : 'lick', h: [1, 0], y: 0, spin: 0};
    else if (t < T.ekor) { const c = catAlong(CAT_JALAN, t); fx.cat = {p: [c.x, 0, c.z], pose: 'walk', h: c.h, y: 0, spin: 0}; }
    else if (t < 29.75) { const hop = t > 29.0 ? Math.sin(cl((t - 29.0) / 0.75) * Math.PI) : 0; fx.cat = {p: [8.15, 0, 6.15 + 0.4 * cl((t - 29.0) / 0.75)], pose: 'jump', h: [-0.3, 1], y: 0.5 * hop + (t < 28.0 ? 0.15 * Math.sin(cl((t - T.ekor) / 0.2) * Math.PI) : 0), spin: 0}; }
    else if (t < 30.9) { const u = cl((t - 29.75) / 1.15); fx.cat = {p: [8.15 + 0.35 * u, 0, 6.55 + (SEMAK[2] - 0.5 - 6.55) * u], pose: 'run', h: [0.12, 1], y: 0, spin: 0}; }
    else if (t >= 31.3) fx.cat = {p: [SEMAK[0] - 0.15, 0.36 - 0.12 * (1 - sm((t - 31.3) / 0.4)), SEMAK[2] - 0.62], pose: t > 32.6 ? 'lick' : 'peek', h: [-1, 0], y: 0, spin: 0};
    fx.burst = t > T.ekor && t < T.ekor + 0.9 ? {p: [8.0, 0.9, 6.3], k: (t - T.ekor) / 0.9} : null;
    fx.semak = t > 30.7 && t < 31.5 ? Math.sin((t - 30.7) * 25) : 0;
    if (fx.cat) CUR_CAT = [fx.cat.p[0], fx.cat.p[1] + 0.15 + fx.cat.y, fx.cat.p[2]];
  } else if (sh === 'sandal') {
    // next morning: Bimo walks down the lane; the cat watches from the fence gap; snap - his sandal strap breaks, he hops on one foot
    const bActs: Act = [[0, 'walk', 'happy'], [F(T.sandalnya), 'trip', 'shock'], [F(T.sandalnya + 0.35), 'angkatKaki', 'shock'], [F(T.putus + 0.2), 'angkatKaki', 'sad']];
    mover('bimo', [leg(T.tapi, T.sandalnya, BIMO_SANDAL0, BIMO_SANDAL1)], bActs, {seed: 3, view: t < T.sandalnya ? 'side' : 'front', gaze: t < T.sandalnya ? 'cam' : face(SANDAL, 0.1), pace: 1.6}, 'happy');
    fx.sandal = t < T.sandalnya + 0.05 ? 0 : cl((t - T.sandalnya - 0.05) / 0.4);
    fx.cat = {p: KUCING_SANDAL, pose: t > T.putus ? 'lick' : 'sit', h: [1, 0], y: 0, spin: 0};
    add('narti', [-8.0, 0, 0.85], [[0, 'idle', 'neutral'], [F(T.putus), 'laugh', 'grin']], {gaze: face(BIMO_SANDAL1, 0.8), seed: 11});
    CUR_CAT = [KUCING_SANDAL[0], 0.2, KUCING_SANDAL[2]];
  } else if (sh === 'layang') {
    // that afternoon: his kite caught in the mango tree; he tugs and tugs; the cat sits on the lane edge, watching
    add('bimo', BIMO_LAYANG, [[0, 'tarikTali', 'worried'], [F(T.pohon), 'tarikTali', 'sad']], {seed: 3, gaze: LAYANG});
    fx.hand = [BIMO_LAYANG[0] + 0.12, 0.86, BIMO_LAYANG[2] + 0.02];
    fx.cat = {p: KUCING_LAYANG, pose: 'sit', h: [1, 0], y: 0, spin: 0};
    CUR_CAT = [KUCING_LAYANG[0], 0.2, KUCING_LAYANG[2]];
  } else if (sh === 'esteh') {
    // Pak Darto's warung: Bimo hurries up sucking his es teh -> stumbles, it spills on his shorts -> "Tolong, Kek!" -> Kakek on the
    // bench laughs -> explains; at "kucing juga makhluk hidup" he points at the cat licking its paw by the post
    parked(SEPEDA_PARKIR, [1, 0]);
    const wet = t > T.tumpah + 0.35;
    const bActs: Act = [[0, 'drink', 'happy'], [F(T.tumpah - 0.05), 'trip', 'shock'], [F(T.celana), 'idle', 'shock'], [F(T.tolong), 'jingkrak', 'shock'], [F(T.aku), 'talk', 'worried'],
      [F(T.tolongEnd + 0.1), 'idle', 'worried'], [F(T.kakekT + 0.4), 'idle', 'fake'], [F(T.itu), 'idle', 'sad'], [F(T.kamu), 'scratch', 'fake'], [F(T.tadiEnd), 'idle', 'neutral'],
      [F(T.dan), 'idle', 'surprised'], [F(T.kasihan), 'idle', 'sad'], [F(T.terluka + 0.3), 'idle', 'happy']];
    mover('bimo', [leg(T.es - 0.2, T.tumpah - 0.05, [0.7, 0, 3.6], BIMO_WARUNG)], bActs, {seed: 3, held: t < T.tumpah ? {R: 'esteh'} : undefined,
      talk: says(t, T.tolong, T.tolongEnd), view: t < T.tumpah ? 'side' : undefined, dir: t < T.tumpah ? 1 : undefined,
      gaze: t < T.tolong ? 'cam' : t < T.dan ? face(KAKEK_BENCH, 0.95) : t < T.terluka ? face(KUCING_WARUNG, 0.2) : face(KAKEK_BENCH, 0.95)}, 'happy');
    fx.teh = {k: t < T.tumpah ? 0 : cl((t - T.tumpah) / 0.5), stain: wet};
    const kActs: Act = [[0, 'idle', 'neutral'], [F(T.tumpah + 0.1), 'idle', 'surprised'], [F(T.tolong + 0.3), 'idle', 'smirk'], [F(T.kakekT), 'laugh', 'grin'], [F(T.itu), 'talk', 'happy'],
      [F(T.kamu), 'point', 'smirk'], [F(T.tadiEnd), 'idle', 'neutral'], [F(T.kalau2), 'talk', 'neutral'], [F(T.yang), 'point', 'worried'], [F(T.sendiri), 'talk', 'neutral'],
      [F(T.kucing2), 'point', 'neutral'], [F(T.kasihan), 'talk', 'sad'], [F(T.kakekEnd), 'idle', 'happy']];
    add('kakek', KAKEK_BENCH, kActs, {sit: true, aim: true, seed: 6, talk: says(t, T.itu, T.tadiEnd) || says(t, T.kalau2, T.kakekEnd),
      gaze: t >= T.kucing2 - 0.2 && t < T.kasihan ? face(KUCING_WARUNG, 0.2) : face(BIMO_WARUNG, 0.75)});
    add('darto', DARTO_P, [[0, 'idle', 'neutral'], [F(T.tumpah + 0.2), 'idle', 'surprised'], [F(T.celana + 0.2), 'laugh', 'grin'], [F(T.tolongEnd), 'idle', 'smirk']], {gaze: face(BIMO_WARUNG, 0.75), seed: 19});
    fx.cat = {p: KUCING_WARUNG, pose: t > T.kucing2 && t < T.kasihan ? 'sit' : 'lick', h: [-1, 0], y: 0, spin: 0};
    CUR_CAT = [KUCING_WARUNG[0], 0.2, KUCING_WARUNG[2]];
  } else if (sh === 'akhir') {
    // from then on: Bimo rides slowly past the balai, waves to Kakek; stops to let the striped cat cross in front; rides on
    const b = BIKE_AKHIR(t);
    rider('bimo', b, 1, t < T.itu3 ? 'happy' : 'proud', {}, '#d8302a', false, 0, [[65.0, 67.55, 'wave']]);
    add('kakek', KAKEK_BALAI, [[0, 'idle', 'happy'], [F(63.2), 'wave', 'happy'], [F(64.4), 'idle', 'happy'], [F(T.itu3), 'idle', 'proud'], [F(T.sejak), 'idle', 'happy']],
      {sit: true, aim: true, seed: 6, gaze: face([b.x, 0, b.z], 0.75)});
    const c = catAlong(CAT_AKHIR, t);
    fx.cat = t < CAT_AKHIR[0][0] ? {p: [13.2, 0, 3.4], pose: 'sit', h: [0, 1], y: 0, spin: 0} : {p: [c.x, 0, c.z], pose: c.moving ? 'walk' : 'sit', h: c.moving ? c.h : [-1, 0], y: 0, spin: 0};
    add('narti', [-8.0, 0, 0.85], [[0, 'idle', 'happy']], {gaze: face([b.x, 0, b.z], 0.8), seed: 11});
    add('tetangga2', [-3.0, 0, 1.6], [[0, 'idle', 'happy'], [F(71.5), 'wave', 'happy']], {gaze: face([b.x, 0, b.z], 0.8), seed: 13});
    add('darto', DARTO_P, [[0, 'idle', 'happy']], {gaze: face([b.x, 0, b.z], 0.8), seed: 19});
    CUR_CAT = [fx.cat.p[0], 0.15, fx.cat.p[2]];
  } else if (sh === 'ikan') {
    // every afternoon at the balai: Bimo holds out a piece of ikan asin, drops it; the cat eats; hearts; Kakek laughs
    parked(SEPEDA_IKAN, [-1, 0]);
    const drop = T.sepotong + 0.3;
    add('bimo', BIMO_IKAN, [[0, 'give', 'happy'], [F(drop + 0.1), 'squat', 'happy'], [F(T.setiap), 'squat', 'proud']], {seed: 3, held: t < drop ? {R: 'ikanasin'} : undefined, gaze: face(KUCING_IKAN, 0.2)});
    add('kakek', KAKEK_BALAI, [[0, 'idle', 'happy'], [F(T.asin), 'laugh', 'grin'], [F(76.6), 'idle', 'happy']], {sit: true, seed: 6, gaze: face(BIMO_IKAN, 0.5)});
    fx.ikan = t < drop ? 0 : 1;
    fx.cat = {p: KUCING_IKAN, pose: t < drop + 0.2 ? 'sit' : 'eat', h: [-1, 0], y: 0, spin: 0};
    fx.hati = t > T.asin ? ((t - T.asin) % 1.1) / 1.1 : 0;
    CUR_CAT = [KUCING_IKAN[0], 0.2, KUCING_IKAN[2]];
  }
  void IKAN_LANTAI; void headY;
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
