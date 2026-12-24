// STAGE - "Jangan Tidur Saat Matahari Terbenam, Nanti Linglung". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): sore (late afternoon in the ruang tamu: Nenek "kata orang tua dulu" -> Dimas home from
// football, ball under his arm, drops it, tired -> lies down on the long sofa, heavy eyes -> Nenek: "jangan tidur, sudah mau magrib!"
// -> "sebentar saja, Nek..." -> asleep) -> senja (the sky outside goes orange, then dark; Ibu switches on the lamp; azan) -> malam
// (Dimas wakes dizzy, stars round his head -> "Waduh! Sudah pagi!" -> poof: school uniform, grabs his bag, runs to the door -> Ibu:
// "ini masih malam!" laughing -> Dimas stares out into the dark -> Ayah home from work on the teras) -> nanti (a little later, Dimas
// still in uniform on the sofa: the explainer board - inersia tidur, deep sleep, loading, linglung, can't sleep at night, nap right).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SOFA_SEAT, LIE_P, LIE_Y, NENEK_SEAT, IBU_SEAT, DOOR_IN, TERAS, YARD, BOLA_FLOOR, BOARD, WIN, Z0} from './linglungData';
export {TOTAL, shotAt};

export type LFx = {sun: number; sky: number; lamp: boolean; clock: number; bola: V3 | null; zzz: number; stars: number; board: {ph: string; q: number; k: number} | null;
  poof: number; burst: {p: V3; k: number; word: string} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: LFx};

const F = (s: number) => Math.round(s * 30);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
type Act = Parameters<typeof seq>[1];
export const T = {kata: 4.86, lupa: 9.78, sore: 12.3, dimas: 13.7, bola: 14.36, capek: 15.3, pegal: 16.56, rebah: 18.06, kursi: 19.6, berat: 20.94,
  nenek: 22.94, nenekEnd: 26.1, sebentar: 27.18, sebentarEnd: 29.0, lelap: 29.16, tidur: 30.54,
  langit: 31.74, jingga: 32.42, gelap: 33.96, azan: 35.18,
  bangun: 37.2, pusing: 38.54, kunang: 39.92, waduh: 41.7, waduhEnd: 44.4, buru: 45.04, seragam: 45.9, tas: 46.8, lari: 47.84, pintu: 48.3,
  ibu: 49.06, ibuEnd: 50.6, tawa: 51.26, bengong: 53.52, luar: 54.56, ayah: 56.44,
  ternyata: 58.2, inersia: 60.6, kalau: 62.98, dalam: 64.96, dibangun: 67.16, sadar: 68.34, linglung: 71.34, sore2: 73.2, jadi: 76.06, magrib: 79.66, biar: 81.16};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const IBU_MALAM: V3 = [-2.1, 0, -0.2];   // standing by the low table folding laundry
export const THUMB_P: V3 = [1.55, 0, DOOR_IN[2] - 0.15];   // the thumbnail: Dimas in front of the open door, the sun setting outside
const LOOK_OUT: V3 = [8, 1.2, (DOOR_IN[2])];
const HEAD_LIE: V3 = [LIE_P[0] - 0.7, LIE_Y + 0.1, LIE_P[2]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: LFx = {sun: 0, sky: 0, lamp: false, clock: 17.4, bola: null, zzz: 0, stars: 0, board: null, poof: -1, burst: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const mv = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = pathAt(path, f); add(who, [x, 0, z], list, o); };
  const lie = (who: string, expr: 'closed' | 'tired' | 'surprised', o: Partial<PersonP> = {}) => add(who, LIE_P, [[0, 'idle', expr]], {roll: Math.PI / 2, lift: LIE_Y / 0.66, view: 'front', gaze: 'cam', ...o});

  if (sh === 'thumb') {
    // the thumbnail: the sun going down in the window behind; Dimas just woken on the sofa, dazed, stars round his head, still sleepy
    fx.sky = 0.3; fx.sun = 1; fx.clock = 18.0; fx.stars = 1;
    add('dimaslg', THUMB_P, [[0, 'facepalm', 'tired']], {gaze: 'cam', sweat: true});
  } else if (sh === 'sore') {
    fx.clock = 17.25 + t / 31.74 * 0.35;
    // Dimas: in from the yard with the ball under his arm -> drops it, tired, rubs his legs -> to the sofa -> lies down -> heavy eyes -> asleep
    const lying = t >= T.kursi;
    if (t >= T.sore - 0.6 && !lying) {
      const tl: Act = [[0, 'walk', 'happy'], [F(T.dimas + 0.5), 'walk', 'tired'], [F(T.capek), 'idle', 'tired'], [F(T.pegal), 'rub', 'tired'], [F(T.rebah), 'walk', 'tired'], [F(T.kursi - 0.15), 'idle', 'tired']];
      mv('dimaslg', [[F(T.sore - 0.6), YARD[0], YARD[2]], [F(T.dimas + 0.3), TERAS[0], TERAS[2]], [F(T.capek), BOLA_FLOOR[0] + 0.35, BOLA_FLOOR[2] + 0.15], [F(T.rebah), BOLA_FLOOR[0] + 0.35, BOLA_FLOOR[2] + 0.15], [F(T.rebah + 0.3), 1.0, 1.0], [F(T.rebah + 0.65), 0.95, -0.3],
        [F(T.kursi - 0.15), LIE_P[0], LIE_P[2]]], tl, {held: t < T.capek ? {R: 'bola'} : undefined, gaze: t < T.capek ? 'cam' : t < T.rebah ? 'cam' : face(LIE_P, 0.5), sweat: true});
    }
    if (lying) lie('dimaslg', t < T.lelap ? 'tired' : 'closed', {talk: t >= T.sebentar && t < T.sebentarEnd});
    fx.zzz = cl((t - T.tidur) / 0.6);
    fx.bola = t >= T.capek ? [BOLA_FLOOR[0] - 0.25 * cl((t - T.capek) / 0.5), BOLA_FLOOR[1], BOLA_FLOOR[2]] : null;
    // Nenek in her armchair: "kata orang tua dulu" to us -> watches Dimas -> wags her finger: "jangan tidur!" -> shakes her head
    add('nenek', NENEK_SEAT, [[0, 'peel', 'neutral'], [F(T.kata), 'present', 'smug'], [F(T.lupa), 'scratch', 'smug'], [F(T.sore), 'idle', 'happy'], [F(T.rebah), 'idle', 'worried'],
      [F(T.nenek), 'point', 'angry'], [F(T.nenekEnd), 'cross', 'angry'], [F(T.lelap), 'facepalm', 'tired']],
      {sit: true, talk: t >= T.nenek && t < T.nenekEnd, gaze: t < T.sore ? 'cam' : t < T.rebah ? face(DOOR_IN, 0.9) : HEAD_LIE});
  } else if (sh === 'senja') {
    // the sky outside goes orange, then dark; Ibu comes in and switches the lamp on; the azan; Dimas sleeps on
    fx.sky = cl((t - T.langit) / (T.azan - T.langit)); fx.lamp = t >= T.gelap + 0.3; fx.clock = 17.75 + (t - T.langit) / 5.5 * 0.9; fx.zzz = 1;
    fx.bola = [BOLA_FLOOR[0] - 0.25, BOLA_FLOOR[1], BOLA_FLOOR[2]];
    lie('dimaslg', 'closed');
    if (t >= T.jingga) mv('ibu3', [[F(T.jingga), DOOR_IN[0] + 0.6, DOOR_IN[2]], [F(T.gelap), 0.9, 0.9]], [[0, 'walk', 'neutral'], [F(T.gelap), 'point', 'neutral'], [F(T.azan), 'idle', 'worried']],
      {gaze: t < T.gelap ? 'cam' : t < T.azan ? [0.2, 2.2, 0.6] : HEAD_LIE});
  } else if (sh === 'malam') {
    fx.sky = 1; fx.lamp = true; fx.clock = 18.95 + (t - T.bangun) / 21 * 0.2;
    fx.bola = [BOLA_FLOOR[0] - 0.25, BOLA_FLOOR[1], BOLA_FLOOR[2]];
    // Dimas: wakes -> sits up dizzy -> stars -> jumps up "Waduh! Sudah pagi!" -> poof, uniform -> grabs the bag -> runs to the door -> stares out -> sees Ayah
    const uni = t >= T.seragam, up = t >= T.bangun + 0.4;
    fx.stars = t >= T.kunang && t < T.waduh ? cl((t - T.kunang) / 0.4) : 0;
    fx.poof = t >= T.seragam - 0.2 && t < T.seragam + 0.7 ? (t - T.seragam + 0.2) / 0.9 : -1;
    if (!up) lie('dimaslg', t < T.bangun + 0.2 ? 'closed' : 'surprised');
    else {
      const STAND: V3 = [SOFA_SEAT[0], 0, SOFA_SEAT[2] + 0.15];
      const tl: Act = [[0, 'kucek', 'tired'], [F(T.pusing), 'facepalm', 'tired'], [F(T.kunang), 'idle', 'tired'], [F(T.waduh), 'idle', 'shock'], [F(T.waduh + 0.8), 'point', 'shock'],
        [F(T.buru), 'idle', 'worried'], [F(T.seragam + 0.5), 'idle', 'shock'], [F(T.tas), 'idle', 'worried'], [F(T.lari), 'walk', 'worried'], [F(T.pintu + 0.75), 'idle', 'worried'],
        [F(T.ibu), 'idle', 'surprised'], [F(T.bengong), 'idle', 'sad'], [F(T.ayah), 'idle', 'surprised']];
      const sit = t < T.waduh;
      if (sit) add('dimaslg', SOFA_SEAT, tl, {sit: true, gaze: 'cam'});
      else mv(uni ? 'dimaslgsd' : 'dimaslg', [[F(T.waduh), STAND[0], STAND[2]], [F(T.lari), STAND[0], STAND[2]], [F(T.lari + 0.7), 1.0, 0.9], [F(T.pintu + 0.75), DOOR_IN[0] - 0.15, DOOR_IN[2]]], tl,
        {talk: t >= T.waduh && t < T.waduhEnd, held: t >= T.tas ? {L: 'tas'} : undefined,
          gaze: t < T.lari ? 'cam' : t < T.ibu ? LOOK_OUT : t < T.bengong ? face(IBU_MALAM, 1.45) : t < T.ayah ? LOOK_OUT : face(TERAS, 1.6)});
    }
    if (fx.stars > 0) fx.stars = fx.stars;
    // Ibu on the other chair folding laundry -> looks up -> "Dimas, ini masih malam!" -> laughs
    add('ibu3', IBU_MALAM, [[0, 'peel', 'neutral'], [F(T.waduh), 'idle', 'surprised'], [F(T.ibu), 'present', 'grin'], [F(T.tawa), 'cheer', 'grin'], [F(T.bengong), 'facepalm', 'grin']],
      {talk: t >= T.ibu && t < T.ibuEnd, gaze: t < T.waduh ? [IBU_MALAM[0], 0.6, IBU_MALAM[2] + 0.4] : face(uni ? [DOOR_IN[0] - 0.15, 0, DOOR_IN[2]] : SOFA_SEAT, 0.9)});
    // Nenek in her armchair: "tuh kan" -> laughs
    add('nenek', NENEK_SEAT, [[0, 'idle', 'neutral'], [F(T.pusing), 'cross', 'smug'], [F(T.waduh), 'idle', 'surprised'], [F(T.ibu), 'cheer', 'grin'], [F(T.bengong), 'cross', 'smug']],
      {sit: true, gaze: t < T.lari ? SOFA_SEAT : face(DOOR_IN, 0.9)});
    // Ayah home from work: up the teras in the dark, stops at the door, sees Dimas in uniform
    if (t >= T.luar + 0.3) mv('ayah', [[F(T.luar + 0.3), YARD[0] + 0.6, YARD[2]], [F(T.ayah + 0.5), TERAS[0] + 0.3, TERAS[2]]], [[0, 'walk', 'tired'], [F(T.ayah + 0.5), 'idle', 'surprised'], [F(57.3), 'shrug', 'smirk']],
      {held: {R: 'tas'}, gaze: face(DOOR_IN, 0.95)});
    if (t >= T.waduh && t < T.waduh + 0.8) fx.burst = {p: [SOFA_SEAT[0] + 0.9, 1.35, SOFA_SEAT[2] + 0.5], k: (t - T.waduh) / 0.8, word: 'WADUH!'};
  } else {
    // nanti: a little later. Dimas (still in uniform, bag on) dazed on the sofa; Ibu, Nenek, Ayah around; the board explains
    fx.sky = 1; fx.lamp = true; fx.clock = 19.4;
    const ph = t < T.kalau ? 'a' : t < T.dibangun ? 'b' : t < T.linglung ? 'c' : t < T.sore2 ? 'd' : t < T.jadi ? 'e' : 'f';
    const q = ph === 'c' ? Math.round(cl((t - T.sadar) / 2.4) * 10) : ph === 'b' ? Math.round(cl((t - T.dalam) / 1.5) * 6) : 0;
    fx.board = t >= T.inersia - 0.3 ? {ph, q, k: cl((t - T.inersia + 0.3) / 0.4)} : null;
    add('dimaslgsd', SOFA_SEAT, [[0, 'idle', 'tired'], [F(T.inersia), 'scratch', 'worried'], [F(T.linglung), 'idle', 'surprised'], [F(T.jadi), 'idle', 'neutral'], [F(T.biar), 'scratch', 'grin']],
      {sit: true, held: {L: 'tas'}, gaze: t < T.inersia ? 'cam' : t < T.biar ? BOARD : 'cam'});
    add('nenek', NENEK_SEAT, [[0, 'cross', 'smug'], [F(T.jadi), 'point', 'smug'], [F(T.biar), 'cheer', 'grin']], {sit: true, gaze: face(SOFA_SEAT, 0.8)});
    add('ibu3', [SOFA_SEAT[0] + 1.25, 0, SOFA_SEAT[2] + 0.35], [[0, 'cross', 'happy'], [F(T.linglung), 'idle', 'grin'], [F(T.biar), 'cheer', 'grin']], {gaze: t < T.inersia ? face(SOFA_SEAT, 0.8) : BOARD});
    add('ayah', [SOFA_SEAT[0] + 2.05, 0, SOFA_SEAT[2] + 0.75], [[0, 'idle', 'happy'], [F(T.dalam), 'think', 'neutral'], [F(T.sore2), 'shrug', 'smirk'], [F(T.biar), 'idle', 'grin']],
      {gaze: t < T.inersia ? face(SOFA_SEAT, 0.8) : BOARD});
    if (t >= T.biar + 0.3 && t < T.biar + 1.2) fx.burst = {p: [SOFA_SEAT[0] - 0.45, 1.25, SOFA_SEAT[2] + 0.3], k: (t - T.biar - 0.3) / 0.9, word: 'HEHE'};
  }
  void WIN; void Z0;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
