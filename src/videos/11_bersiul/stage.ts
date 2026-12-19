// STAGE - "Jangan Bersiul Malam-Malam, Nanti Didatangi Makhluk Halus". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): ronda (that night at the pos ronda: Bayu whistles, the banana leaves rustle, a hoarse
// voice, the two beat the kentongan, out of the banana clump comes Pak RT in his sarung with a dead torch; he scolds, sits, sips the
// coffee and explains; a young mother at the next door rocks her baby) | akhir (another night: Bayu almost whistles, stops, gaple instead).
// Myth framing: "kata orang tua dulu"; the "makhluk halus" is only ever Pak RT.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {SEAT, KENT_R, KENT_L, PISANG, BAYU_KENT, DONI_KENT, RT_HIDE, RT_STAND, IBU_DOOR, RONDA, DOOR_A, DOOR_B} from './bersiulData';
import type {PosFx} from './bersiulKit';
export {TOTAL, shotAt};

export type BFx = PosFx & {porchA: number; porchB: number; shake: number; spill: number; burst: {p: V3; k: number; word: string; s: number} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: BFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];

// ---- key moments (word starts) ----
export const T = {kopi: 9.03, kacang: 9.87, kent: 10.84, sebelas: 12.76, siul: 14.76, fiu1: 17.59, fiu2: 18.77, sikut: 20.16, bay: 21.25, bayEnd: 24.02,
  ah: 24.14, ahEnd: 26.43, daun: 27.89, goyang: 29.49, kresek1: 30.21, kresek2: 31.05, serak: 33.4, siapa: 34.15, manggil: 36.28, lompat: 36.99, pukul: 37.8,
  pukulEnd: 39.72, muncul: 39.99, pohon: 41.15, rt: 42.68, senter: 44.34, kalian: 45.17, kalianEnd: 50.43, garuk: 50.7, tertawa: 52.4, tumpah: 53.74,
  duduk: 54.68, seruput: 55.15, orang: 56.15, orangEnd: 64.67, bayi: 63.63, mitos: 64.81, jaga: 69.56, tetangga: 70.83, gaple: 75.25};
export const BAYU_MOUTH: V3 = [SEAT.R[0], 1.3, SEAT.R[2] + 0.1];
const KENT_HIT = (f: number, off: number) => { const per = 9, u = (((f + off) % per) + per) % per / per; return u < 0.12 ? 1 - u / 0.12 : -0.4 * Math.sin(Math.PI * (u - 0.12) / 0.88); };
/** a kentongan hit frame (stick down) for the sfx: f % 9 == 0 for Bayu (seed 0), (f + 4) % 9 == 0 for Doni (seed 1.5) */
export const BAYU_SEED = 0, DONI_SEED = 1.5;

let LAST = 0; export const lastF = () => LAST;
export function stage(f: number): Stage {
  LAST = f;
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: BFx = {porchA: 0, porchB: 0, hitL: 0, hitR: 0, kopi: 2, piring: true, gaple: false, shake: 0, spill: 0, burst: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const stick = {R: 'stick'};
  const pisang: V3 = [PISANG[0], 1.5, PISANG[2]];

  if (sh === 'thumb') {
    // the thumbnail: Bayu whistling on the pos, Doni beside him frozen, eyes on the banana clump shaking behind them
    fx.shake = 0.6;
    add('bayu', SEAT.R, [[0, 'idle', 'whistle']], {sit: true, gaze: 'cam'});
    add('doni2', SEAT.L, [[0, 'ears', 'shock']], {sit: true, gaze: pisang});
    fx.burst = {p: [BAYU_MOUTH[0] + 0.28, BAYU_MOUTH[1] + 0.22, BAYU_MOUTH[2] + 0.1], k: 0.5, word: 'FIUUUIT~', s: 0.6};
  } else if (sh === 'ronda') {
    const rtIn = t >= 39.55;
    const rtSit = t >= 55.0;
    fx.kopi = t >= 55.1 ? 1 : 2;
    fx.piring = t < 51.3;
    fx.spill = t < T.tumpah ? 0 : cl((t - T.tumpah) / 0.5);
    // the banana leaves: a breath of wind, then "bergoyang ... kresek, kresek", and again when Pak RT pushes through
    fx.shake = Math.max(sm((t - 28.4) / 0.6) * (1 - sm((t - 31.6) / 0.6)), t > 30.1 && t < 30.6 ? 1 : 0, t > 30.95 && t < 31.45 ? 1 : 0, 0.8 * sm((t - 39.7) / 0.3) * (1 - sm((t - 41.4) / 0.6)));
    // ---- Bayu: sits on the right, bored, whistles; jumps down to his kentongan; scratches his head; stands listening ----
    const bayuL: Act = [[0, 'idle', 'neutral'], [F(9.6), 'eat', 'happy'], [F(11.4), 'idle', 'happy'], [F(T.sebelas), 'tired', 'tired'], [F(T.siul), 'idle', 'whistle'],
      [F(16.4), 'lookSide', 'whistle'], [F(T.sikut + 0.1), 'idle', 'surprised'], [F(20.9), 'idle', 'smirk'], [F(T.ah), 'shrug', 'smug'], [F(T.ahEnd + 0.1), 'idle', 'smug'],
      [F(28.2), 'lookSide', 'worried'], [F(31.8), 'idle', 'worried'], [F(33.4), 'idle', 'shock']];
    if (t < 36.45) add('bayu', SEAT.R, bayuL, {sit: true, seed: BAYU_SEED, talk: says(t, T.ah, T.ahEnd),
      gaze: t < 14.76 ? [-12.6, 1.2, 2.4] : t < T.sikut ? 'cam' : t < T.ahEnd ? [SEAT.L[0], 1.25, SEAT.L[2]] : t < 28.2 ? 'cam' : pisang});
    else {
      const bl: Act = [[0, 'idle', 'shock'], [F(37.15), 'kentong', 'shock'], [F(T.pukulEnd), 'idle', 'shock'], [F(42.1), 'idle', 'surprised'], [F(T.kalian), 'slump', 'worried'],
        [F(T.garuk - 0.15), 'scratch', 'fake'], [F(51.85), 'idle', 'grin'], [F(54.3), 'idle', 'happy'], [F(T.mitos), 'idle', 'happy']];
      go('bayu', [[F(36.45), SEAT.R[0], SEAT.R[2] + 0.2], [F(37.1), BAYU_KENT[0], BAYU_KENT[2]]], bl,
        {seed: BAYU_SEED, held: t < T.pukulEnd + 0.3 ? stick : undefined,
          gaze: t < T.pukulEnd ? KENT_R : t < 42.1 ? pisang : t < 51.9 ? [RT_STAND[0], 1.45, RT_STAND[2]] : t < 54.3 ? [SEAT.L[0], 1.0, SEAT.L[2]] : t < 64.8 ? [SEAT.C[0], 1.0, SEAT.C[2]] : 'cam'}, 'shock');
    }
    // ---- Doni: sits on the left; sips coffee; nervous at the whistling; nudges Bayu, whispers; covers his ears; beats his kentongan;
    //      sits back down, laughs so hard his kacang rebus spills ----
    const doniSit1: Act = [[0, 'idle', 'happy'], [F(8.6), 'drink', 'happy'], [F(9.9), 'idle', 'happy'], [F(T.sebelas), 'tired', 'tired'], [F(T.siul + 0.4), 'idle', 'worried'],
      [F(16.4), 'lookSide', 'worried'], [F(19.84), 'give', 'worried'], [F(20.9), 'talk', 'worried'], [F(T.bayEnd + 0.1), 'idle', 'worried'], [F(T.ahEnd), 'idle', 'neutral'],
      [F(28.0), 'lookSide', 'shock'], [F(31.6), 'idle', 'shock'], [F(T.siapa), 'ears', 'shock']];
    if (t < 36.45) add('doni2', SEAT.L, doniSit1, {sit: true, held: t >= 8.6 && t < 9.9 ? {R: 'kopi'} : undefined,
      talk: says(t, T.bay, T.bayEnd), gaze: t < 14.76 ? 'cam' : t < T.ahEnd ? [SEAT.R[0], 1.25, SEAT.R[2]] : t < 28.0 ? 'cam' : pisang});
    else if (t < 50.6) {
      const dl: Act = [[0, 'idle', 'shock'], [F(37.15), 'kentong', 'shock'], [F(T.pukulEnd), 'idle', 'shock'], [F(42.1), 'idle', 'surprised'], [F(T.kalian), 'slump', 'worried']];
      go('doni2', [[F(36.45), SEAT.L[0], SEAT.L[2] + 0.2], [F(37.1), DONI_KENT[0], DONI_KENT[2]]], dl,
        {seed: DONI_SEED, held: t < T.pukulEnd + 0.3 ? stick : undefined, gaze: t < T.pukulEnd ? KENT_L : t < 42.1 ? pisang : [RT_STAND[0], 1.45, RT_STAND[2]]}, 'shock');
    } else {
      // back to his seat (hidden by the camera's whip at 50.53), takes the plate and laughs; the kacang spill at "tumpah"
      const tip = sm((t - (T.tumpah - 0.25)) / 0.35);
      add('doni2', SEAT.L, [[0, 'idle', 'happy'], [F(51.3), 'hold', 'happy'], [F(51.96), 'hold', 'grin'], [F(54.2), 'idle', 'fake'], [F(T.mitos), 'idle', 'happy']],
        {sit: true, held: t >= 51.3 ? {R: tip > 0.5 ? 'piring' : 'kacang'} : undefined, heldRot: 1.4 * tip * (1 - sm((t - 54.3) / 0.4)),
          gaze: t < 54.2 ? [BAYU_KENT[0], 1.45, BAYU_KENT[2]] : t < 64.8 ? [SEAT.C[0], 1.0, SEAT.C[2]] : 'cam'});
    }
    // ---- kentongan swing on the rig's hit frames ----
    if (t >= 37.15 && t < T.pukulEnd) { fx.hitR = KENT_HIT(f, Math.floor(BAYU_SEED * 3)); fx.hitL = KENT_HIT(f, Math.floor(DONI_SEED * 3)); }
    // ---- Pak RT: pushes out of the banana clump with a dead torch, scolds, sits, sips the coffee, explains ----
    if (rtIn && !rtSit) {
      const rl: Act = [[0, 'idle', 'angry'], [F(T.rt), 'idle', 'angry'], [F(43.9), 'shake', 'angry'], [F(T.kalian), 'point', 'angry'], [F(46.1), 'talk', 'angry'],
        [F(48.0), 'point', 'angry'], [F(49.2), 'talk', 'angry'], [F(T.kalianEnd), 'cross', 'smirk'], [F(52.0), 'idle', 'happy']];
      go('pakrt2', [[F(39.82), RT_HIDE[0], RT_HIDE[2]], [F(41.0), -9.2, 1.55], [F(41.9), RT_STAND[0], RT_STAND[2]]], rl,
        {held: {R: 'senter'}, talk: says(t, T.kalian, T.kalianEnd), gaze: t < 52.0 ? [(BAYU_KENT[0] + DONI_KENT[0]) / 2, 1.3, 2.3] : [SEAT.L[0], 1.0, SEAT.L[2]]}, 'angry');
      if (t >= 54.22) P.pop();
      if (t >= 54.22) go('pakrt2', [[F(54.22), RT_STAND[0], RT_STAND[2]], [F(54.62), -11.0, 2.62], [F(55.0), SEAT.C[0], SEAT.C[2] + 0.2]], [[0, 'walk', 'happy']], {held: {R: 'senter'}, gaze: [SEAT.C[0], 1.0, SEAT.C[2]]}, 'happy');
    } else if (rtSit) {
      const sl: Act = [[0, 'idle', 'happy'], [F(T.seruput), 'drink', 'closed'], [F(55.95), 'idle', 'happy'], [F(T.orang), 'talk', 'neutral'], [F(59.34), 'present', 'happy'],
        [F(60.5), 'talk', 'neutral'], [F(61.39), 'talk', 'worried'], [F(62.99), 'point', 'neutral'], [F(64.2), 'idle', 'happy'], [F(66.6), 'idle', 'proud']];
      add('pakrt2', SEAT.C, sl, {sit: true, held: t >= T.seruput && t < 55.95 ? {R: 'kopi'} : undefined, talk: says(t, T.orang, T.orangEnd),
        gaze: t < T.orang ? 'cam' : t < 62.99 ? [BAYU_KENT[0], 1.45, BAYU_KENT[2]] : t < 64.2 ? [IBU_DOOR[0], 1.4, IBU_DOOR[2]] : 'cam'});
    }
    // ---- a young mother at Bu Narti's door, rocking the baby the whistling would have woken ----
    fx.porchA = t >= 38.3 ? 1 : 0; fx.porchB = t >= 38.6 && t < 46.0 ? 1 : 0;
    if (t >= 59.0) add('ibu4', IBU_DOOR, [[0, 'hold', 'tired'], [F(63.4), 'hold', 'closed'], [F(65.4), 'hold', 'happy']], {held: {R: 'bayi'}, gaze: t < 63.4 ? [RONDA.x, 1.2, RONDA.z + 1] : [IBU_DOOR[0] + 0.2, 1.0, IBU_DOOR[2] - 0.4]});
    // ---- neighbours across the lane open their doors at the kentongan, then go back in ----
    if (t >= 38.3 && t < 46.0) {
      add('bapak', DOOR_A, [[0, 'idle', 'shock'], [F(40.2), 'cross', 'angry']], {gaze: [-11.5, 1.4, 2.5]});
      if (t >= 38.6) add('tetangga2', DOOR_B, [[0, 'idle', 'surprised'], [F(40.6), 'scratch', 'tired']], {gaze: [-11.5, 1.4, 2.5]});
    }
    // ---- comic bursts ----
    const bw = (t0: number, dur: number) => (t - t0) / dur;
    const fu1 = bw(T.fiu1, 0.86), fu2 = bw(T.fiu2, 0.9), kr1 = bw(T.kresek1, 0.5), kr2 = bw(T.kresek2, 0.5), tk = bw(T.pukul, 1.6), sr = bw(55.35, 0.6);
    const mouth: V3 = [SEAT.R[0] + 0.32, 1.55, SEAT.R[2] + 0.12];
    if (fu1 >= 0 && fu1 < 1) fx.burst = {p: mouth, k: fu1, word: 'FIUUUIT~', s: 0.36};
    else if (fu2 >= 0 && fu2 < 1) fx.burst = {p: [mouth[0] + 0.1, mouth[1] + 0.08, mouth[2]], k: fu2, word: 'FIUUUIT~', s: 0.36};
    else if (kr1 >= 0 && kr1 < 1) fx.burst = {p: [PISANG[0] + 0.2, 2.0, PISANG[2] + 0.5], k: kr1, word: 'KRESEK!', s: 0.4};
    else if (kr2 >= 0 && kr2 < 1) fx.burst = {p: [PISANG[0] - 0.2, 1.8, PISANG[2] + 0.5], k: kr2, word: 'KRESEK!', s: 0.4};
    else if (tk >= 0 && tk < 1) fx.burst = {p: [RONDA.x, 2.55, RONDA.z + 1.0], k: tk, word: 'TONG! TONG!', s: 0.5};
    else if (sr >= 0 && sr < 1) fx.burst = {p: [SEAT.C[0] + 0.3, 1.5, SEAT.C[2] + 0.15], k: sr, word: 'SRUPUT~', s: 0.3};
  } else if (sh === 'akhir') {
    // another night: the gaple game on the floor; Bayu purses his lips, Doni gives him a look, Bayu grins and lays a tile softly;
    // Pak RT walks the lane with a torch that works now
    fx.gaple = true; fx.piring = false; fx.kopi = 2;
    add('bayu', SEAT.R, [[0, 'idle', 'whistle'], [F(72.6), 'idle', 'fake'], [F(73.3), 'hold', 'happy'], [F(T.gaple - 0.1), 'give', 'smug'], [F(76.0), 'hold', 'happy']],
      {sit: true, held: t >= 73.3 ? {R: 'gaple'} : undefined, gaze: t < 72.6 ? 'cam' : t < 73.3 ? [SEAT.L[0], 1.2, SEAT.L[2]] : t < 76.0 ? [-12.1, 0.45, 1.6] : 'cam'});
    add('doni2', SEAT.L, [[0, 'idle', 'angry'], [F(72.6), 'cross', 'smirk'], [F(73.3), 'hold', 'happy']], {sit: true, held: t >= 73.3 ? {R: 'gaple'} : undefined,
      gaze: t < 73.3 ? [SEAT.R[0], 1.2, SEAT.R[2]] : [-12.1, 0.45, 1.6]});
    go('pakrt2', [[F(71.85), -18.5, 5.6], [F(76.7), -6.2, 5.6]], [[0, 'walk', 'happy'], [F(75.5), 'wave', 'happy'], [F(76.6), 'walk', 'happy']],
      {held: {R: 'senter'}, gaze: t > 75.2 && t < 76.6 ? [SEAT.C[0], 1.2, SEAT.C[2]] : [-2, 1.3, 5.6]}, 'happy');
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
