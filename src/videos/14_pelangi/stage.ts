// STAGE - "Jangan Menunjuk Pelangi, Nanti Jarinya Bengkok". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: an old man warns a child pointing at a rainbow) -> sawah (that afternoon,
// the rain stops; Joko, Lala and Rian run up the pematang; a big rainbow; Joko points; Pak Karso, hoeing the dike, warns him; Joko
// laughs and points with both hands) -> kamar (that night: Joko wakes, his index finger stiff and crooked; "Mak!", Mak runs in) ->
// pagi (next morning: Lala and Rian come in) -> tidur (what really happened: Joko asleep hugging his guling, his hand pinned under
// him) -> pagi2 ("Itu kesemutan, Joko!"; he scratches his head with the stiff finger) -> teras (Pak Karso at Joko's house explains)
// -> sawah2 (the open field under grey clouds; lightning strikes the far edge; the kids go home) -> teras2 (from then on Joko only
// waves at rainbows from the teras). Myth framing: "kata orang tua dulu"; the "curse" was just pins and needles.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {SPINE_X, JZ, JOKO_S, LALA_S, RIAN_S, KARSO_S, RUN0, LEG_KID, LEG_KAKEK, OPEN_A, OPEN_B, OPEN_C, JOKO_BED, MAK_IN, MAK_BED,
  LALA_IN, LALA_BED, RIAN_IN, RIAN_BED, LIE, LIE_LIFT, JOKO_STEP, LALA_YARD, RIAN_YARD, KARSO_YARD} from './pelangiData';
import {DOOR_X, FLOOR} from '../07_pintu/pintuData';
export {TOTAL, shotAt};

export type PFx = {rainbow: number; sky: number; rain: number; bolt: number; guling: number; jepit: boolean; blanket: {over: number; chin: number}; lamp: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: PFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {kata: 0.0, jangan: 2.05, nanti: 4.76, sore: 7.63, reda: 9.21, joko: 10.37, lari: 10.45, di: 14.79, besar: 15.89, lihat: 17.22, lihatEnd: 18.62,
  tunjuk: 19.28, pak: 21.46, membetulkan: 22.69, tegur: 23.98, jangan2: 25.75, jangan2End: 28.46, tawa: 29.2, ah: 29.71, ahEnd: 33.19, dua: 33.9,
  malam: 37.88, bangun: 39.03, gasp: 40.05, jari: 40.67, lurus: 42.39, mak: 44.02, makEnd: 46.64, pagi: 48.05, datang: 49.08, tawa2: 50.9, ternyata: 51.5,
  peluk: 53.73, kencang: 54.55, jarinya: 55.67, jepit: 56.54, itu: 59.06, ituEnd: 60.53, garuk: 61.84, senyum: 65.63, dulu: 67.25, duluEnd: 76.56,
  supaya: 70.55, petir: 74.81, kadang: 75.63, mungkin: 77.76, tapi: 79.8, habis: 82.7, pulang: 84.68, sejak: 88.21, lambai: 91.02, teras: 92.54, pelan: 93.99};

// gaze points
const SKY_N: V3 = [SPINE_X + 1, 18, JZ + 40];          // up at the rainbow over the north of the field
const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const JOKO_F = face(JOKO_S, 0.95), KARSO_F = face(KARSO_S, 1.45);
const JOKO_BED_F: V3 = [JOKO_BED[0], 0.95, JOKO_BED[2]], JOKO_STEP_F: V3 = [JOKO_STEP[0], JOKO_STEP[1] + 0.6, JOKO_STEP[2]];
const BOLT_DIR: V3 = [-11, 6, 76];

/** the bolt's brightness: two quick strikes */
export const boltAt = (t: number) => {
  const u = t - (T.petir + 0.02);
  if (u < 0 || u > 1.3) return 0;
  const a = [1, 0.2, 0.9, 0.6, 0.15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.8, 0.3, 0.7, 0.1, 0, 0][Math.floor(u / 0.06)] ?? 0;
  return a;
};

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: PFx = {rainbow: 0, sky: 0.1, rain: 0, bolt: 0, guling: 0, jepit: false, blanket: {over: 0, chin: 0}, lamp: false};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path]: the position follows the joined path (standing still between and after the legs); the act list
   *  gets a 'walk' at each leg's start and, at its end, the act the list has there, so every change cross-fades (no snaps) */
  const mover = (who: string, legs: [number, number, [number, number, number][]][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const path: [number, number, number][] = []; for (const [, , pts] of legs) for (const k of pts) path.push(k);
    const [x, z] = pathAt(path, f);
    const inLeg = (fr: number) => legs.some(([a, b]) => fr >= a && fr < b);
    const at = (fr: number) => { const c = list.filter(([g]) => g <= fr); return c.length ? c[c.length - 1] : [0, 'idle', 'neutral'] as Act[number]; };
    const L: Act = list.filter(([fr]) => !inLeg(fr));
    for (const [a, b] of legs) { const pre = at(a), post = at(b); L.push([a, 'walk', (wexpr ?? pre[2]) as Expr], [b, post[1] === 'walk' ? 'idle' : post[1], post[2]]); }
    L.sort((p, q) => p[0] - q[0]);
    const walking = legs.some(([a, b]) => f >= a && f <= b);
    add(who, [x, 0, z], L, walking ? {...o, talk: false} : o);
  };

  if (sh === 'thumb') {
    // the thumbnail: Joko pointing at the rainbow with both hands, grinning; Pak Karso behind him wagging a finger
    fx.rainbow = 1;
    add('joko', JOKO_S, [[-20, 'point2', 'grin']], {gaze: 'cam'});
    add('karso', [JOKO_S[0] + 0.95, 0, JOKO_S[2] + 0.55], [[-20, 'point', 'angry']], {gaze: JOKO_F, aim: true});
    add('lala', LALA_S, [[-20, 'idle', 'surprised']], {gaze: SKY_N});
  } else if (sh === 'legenda') {
    // sepia: what old people say - a child points up at a rainbow, an old man stops him and wags his finger
    extra.push('sepia');
    fx.rainbow = 1;
    add('bocah1', LEG_KID, [[0, 'idle', 'happy'], [F(T.jangan - 0.4), 'point', 'happy'], [F(T.nanti), 'idle', 'surprised']], {pointUp: true, gaze: t < T.nanti ? SKY_N : face(LEG_KAKEK, 1.4)});
    add('kakek', LEG_KAKEK, [[0, 'idle', 'neutral'], [F(T.jangan + 0.3), 'geleng', 'worried'], [F(T.nanti), 'point', 'angry']], {gaze: face(LEG_KID, 0.9), aim: true});
  } else if (sh === 'sawah') {
    // the rain thins out and stops; the sky clears; the rainbow fades in on "muncul pelangi besar"
    fx.rain = 0.6 * (1 - sm((t - T.sore) / 1.8));
    fx.sky = 0.7 - 0.62 * sm((t - T.sore) / 3.0);
    fx.rainbow = sm((t - T.di) / 1.3);
    const run = (a: number, b: number, end: V3, mid = true): [number, number, [number, number, number][]] => [F(a), F(b), mid
      ? [[F(a), SPINE_X + (end[0] - SPINE_X) * 0.0, RUN0], [F(b - 0.45), SPINE_X, end[2]], [F(b), end[0], end[2]]] : [[F(a), SPINE_X, RUN0], [F(b), end[0], end[2]]]];
    const jokoStart: V3 = [SPINE_X + 0.15, 0, RUN0], lalaStart: V3 = [SPINE_X - 0.45, 0, RUN0 - 0.5], rianStart: V3 = [SPINE_X + 0.7, 0, RUN0 - 0.6];
    // Joko
    const jokoActs: Act = [[0, 'idle', 'happy'], [F(T.besar), 'idle', 'surprised'], [F(T.lihat), 'point', 'happy'], [F(T.tunjuk), 'point', 'grin'], [F(T.tegur), 'idle', 'surprised'],
      [F(T.jangan2), 'idle', 'smirk'], [F(T.tawa), 'laugh', 'grin'], [F(T.ah + 0.6), 'talk', 'smug'], [F(T.dua), 'point2', 'grin']];
    const jokoGaze: PersonP['gaze'] = t < T.di ? 'cam' : t < T.tegur ? SKY_N : t < T.dua ? KARSO_F : SKY_N;
    if (t < T.lari) add('joko', jokoStart, [[0, 'idle', 'happy']], {gaze: t < 9.0 ? [SPINE_X, 8, 60] : 'cam'});
    else mover('joko', [[F(T.lari), F(13.9), [[F(T.lari), jokoStart[0], jokoStart[2]], [F(13.35), SPINE_X, JZ], [F(13.9), JOKO_S[0], JOKO_S[2]]]]], jokoActs,
      {pointUp: true, talk: says(t, T.lihat, T.lihatEnd) || says(t, T.ah, T.ahEnd), gaze: jokoGaze, pace: 2.4}, 'happy');
    // Lala
    const lalaActs: Act = [[0, 'idle', 'happy'], [F(T.besar), 'cheer', 'happy'], [F(T.lihat + 0.4), 'idle', 'happy'], [F(T.tegur), 'idle', 'worried'], [F(T.tawa), 'idle', 'worried'], [F(T.dua + 0.4), 'facepalm', 'tired']];
    if (t < 10.95) add('lala', lalaStart, [[0, 'idle', 'happy']], {gaze: t < 9.0 ? [SPINE_X, 8, 60] : 'cam'});
    else mover('lala', [[F(10.95), F(14.4), [[F(10.95), lalaStart[0], lalaStart[2]], [F(11.55), SPINE_X, RUN0 + 1.6], [F(14.4), LALA_S[0], LALA_S[2]]]]], lalaActs,
      {gaze: t < T.tegur ? SKY_N : t < T.tawa ? KARSO_F : JOKO_F, pace: 2.4}, 'happy');
    // Rian
    const rianActs: Act = [[0, 'idle', 'happy'], [F(T.besar), 'idle', 'surprised'], [F(T.lihat + 0.3), 'bounce', 'happy'], [F(T.tunjuk + 0.5), 'idle', 'happy'], [F(T.tegur), 'idle', 'surprised'],
      [F(T.tawa), 'laugh', 'grin'], [F(31.6), 'idle', 'happy'], [F(T.dua + 0.3), 'idle', 'worried']];
    if (t < 10.6) add('rian', rianStart, [[0, 'idle', 'happy']], {gaze: t < 9.0 ? [SPINE_X, 8, 60] : 'cam'});
    else mover('rian', [[F(10.6), F(14.15), [[F(10.6), rianStart[0], rianStart[2]], [F(11.2), SPINE_X, RUN0 + 1.4], [F(13.75), SPINE_X, JZ], [F(14.15), RIAN_S[0], RIAN_S[2]]]]], rianActs,
      {gaze: t < T.tegur ? SKY_N : t < T.tawa ? KARSO_F : t < T.dua + 0.3 ? JOKO_F : KARSO_F, pace: 2.4}, 'happy');
    // Pak Karso: hoeing the dike, then straightens up and warns Joko; shakes his head at the two hands
    add('karso', KARSO_S, [[0, 'cangkul', 'neutral'], [F(T.tegur), 'idle', 'worried'], [F(T.jangan2), 'point', 'worried'], [F(26.9), 'talk', 'worried'], [F(T.tawa), 'idle', 'surprised'],
      [F(T.dua + 0.3), 'geleng', 'sad']],
      {seed: 0, aim: true, held: t < T.tegur ? {L: 'cangkul'} : undefined, talk: says(t, T.jangan2, T.jangan2End), gaze: t < T.tegur ? [KARSO_S[0] - 0.4, 0, KARSO_S[2] + 0.4] : JOKO_F});
  } else if (sh === 'kamar') {
    // that night: Joko asleep sitting against the pillow -> wakes with a gasp -> stares at his stiff, crooked finger -> "Mak!" -> Mak runs in
    fx.lamp = true; fx.blanket = {over: 0, chin: 0};
    add('joko', JOKO_BED, [[0, 'slump', 'closed'], [F(T.bangun), 'idle', 'tired'], [F(T.gasp), 'lookHand', 'shock'], [F(41.5), 'lookHand', 'worried'], [F(T.mak), 'lookHand', 'shock']],
      {sit: true, held: t >= T.gasp - 0.05 ? {R: 'jari'} : undefined, sweat: t >= T.lurus, talk: says(t, T.mak, T.makEnd),
        gaze: t < T.bangun ? 'cam' : t < T.mak + 1.5 ? 'cam' : [MAK_BED[0], 1.4, MAK_BED[2]]});
    mover('makjoko', [[F(44.3), F(46.0), [[F(44.3), MAK_IN[0], MAK_IN[2]], [F(45.4), MAK_BED[0] + 0.1, 0.6], [F(46.0), MAK_BED[0], MAK_BED[2]]]]],
      [[0, 'idle', 'worried'], [F(46.0), 'idle', 'surprised'], [F(46.9), 'hold', 'worried']], {pace: 2.2, gaze: JOKO_BED_F}, 'shock');
  } else if (sh === 'pagi' || sh === 'pagi2') {
    // the next morning: Joko still in bed staring at his finger; Lala and Rian come in, then laugh; he scratches his head with the stiff finger
    fx.blanket = {over: 0, chin: 0};
    const pagi2 = sh === 'pagi2';
    add('joko', JOKO_BED, pagi2 ? [[0, 'lookHand', 'surprised'], [F(T.garuk), 'garuk', 'fake'], [F(64.4), 'lookHand', 'grin']] : [[0, 'lookHand', 'sad'], [F(T.tawa2), 'idle', 'worried']],
      {sit: true, held: {R: 'jari'}, gaze: pagi2 ? (t < T.garuk ? [LALA_BED[0], 1.0, LALA_BED[2]] : 'cam') : t < 49.4 ? 'cam' : [LALA_BED[0], 1.0, LALA_BED[2]]});
    if (!pagi2) {
      mover('lala', [[F(T.datang), F(50.6), [[F(T.datang), LALA_IN[0], LALA_IN[2]], [F(50.0), LALA_BED[0] + 0.15, 0.9], [F(50.6), LALA_BED[0], LALA_BED[2]]]]],
        [[0, 'idle', 'surprised'], [F(T.tawa2), 'laugh', 'grin']], {gaze: JOKO_BED_F, pace: 1.6}, 'happy');
      mover('rian', [[F(49.35), F(50.8), [[F(49.35), RIAN_IN[0], RIAN_IN[2]], [F(50.8), RIAN_BED[0], RIAN_BED[2]]]]],
        [[0, 'idle', 'surprised'], [F(T.tawa2 + 0.2), 'laugh', 'grin']], {gaze: JOKO_BED_F, pace: 1.6}, 'happy');
    } else {
      add('lala', LALA_BED, [[0, 'laugh', 'grin'], [F(T.itu), 'point', 'grin'], [F(T.ituEnd + 0.2), 'laugh', 'grin'], [F(62.6), 'idle', 'happy']], {talk: says(t, T.itu, T.ituEnd), gaze: JOKO_BED_F, aim: true});
      add('rian', RIAN_BED, [[0, 'laugh', 'grin'], [F(61.2), 'rub', 'grin'], [F(63.0), 'laugh', 'grin']], {gaze: JOKO_BED_F});
    }
  } else if (sh === 'tidur') {
    // what really happened that night: Joko lying on his side hugging the guling tight, his hand pinned under his hip
    fx.lamp = false; fx.guling = sm((t - T.peluk) / 0.5) * (1 - sm((t - 55.4) / 0.5)) * (0.6 + 0.4 * Math.sin(t * 9)); fx.jepit = true;
    add('joko', LIE, [[0, 'hold', 'closed']], {roll: -Math.PI / 2, lift: LIE_LIFT, view: 'front', gaze: 'cam'});
  } else if (sh === 'teras') {
    // Pak Karso comes by Joko's house, smiles and explains; the kids listen
    add('joko', JOKO_STEP, [[0, 'idle', 'sad'], [F(T.dulu + 1.2), 'idle', 'neutral']], {sit: true, held: {R: 'jari'}, gaze: face(KARSO_YARD, 1.45)});
    add('lala', LALA_YARD, [[0, 'idle', 'happy']], {gaze: face(KARSO_YARD, 1.45)});
    add('rian', RIAN_YARD, [[0, 'idle', 'neutral']], {gaze: face(KARSO_YARD, 1.45)});
    add('karso', KARSO_YARD, [[0, 'idle', 'happy'], [F(T.dulu), 'talk', 'smug'], [F(69.3), 'point', 'neutral']], {pointUp: true, talk: says(t, T.dulu, T.duluEnd), gaze: JOKO_STEP_F, aim: true});
  } else if (sh === 'sawah2') {
    // the open field under grey clouds after rain: the kids small among the plots; lightning strikes the far edge; they hurry home down the spine
    fx.sky = 0.8 - 0.65 * sm((t - T.tapi) / 6); fx.bolt = boltAt(t);
    const scared = t >= T.petir + 0.1;
    const home = (who: string, p: V3, a: number, list: Act, endZ: number) => { const b = a + (p[0] - SPINE_X) / 3.0;
      mover(who, [[F(a), F(b + 5.6), [[F(a), p[0], p[2]], [F(b), SPINE_X, p[2]], [F(b + 5.6), SPINE_X, endZ]]]],
        list, {gaze: scared && t < T.mungkin ? BOLT_DIR : 'cam', pace: 1.9}, 'worried'); };
    home('rian', OPEN_C, T.tapi, [[0, 'idle', 'happy'], [F(T.petir + 0.12), 'ears', 'shock'], [F(T.mungkin), 'idle', 'worried']], 24.2);
    home('joko', OPEN_A, T.tapi + 0.75, [[0, 'idle', 'neutral'], [F(T.petir + 0.1), 'ears', 'shock'], [F(T.mungkin), 'idle', 'worried']], 25.6);
    home('lala', OPEN_B, T.tapi + 1.5, [[0, 'idle', 'happy'], [F(T.petir + 0.15), 'ears', 'shock'], [F(T.mungkin), 'idle', 'worried']], 27.0);
  } else if (sh === 'teras2') {
    // from then on: a rainbow over the yard; Joko only waves at it from the teras, slowly; Mak smiles in the doorway
    fx.rainbow = 1;
    add('joko', JOKO_STEP, [[0, 'idle', 'happy'], [F(T.lambai), 'wave', 'happy'], [F(T.pelan + 0.3), 'idle', 'happy']], {sit: true, gaze: [JOKO_STEP[0] + 2, 20, 60]});
    add('makjoko', [DOOR_X + 0.2, FLOOR, -0.5], [[0, 'idle', 'happy'], [F(T.teras), 'cross', 'happy']], {gaze: JOKO_STEP_F});
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
