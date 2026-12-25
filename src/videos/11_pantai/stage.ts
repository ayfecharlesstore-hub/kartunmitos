// STAGE - "Jangan Pakai Baju Hijau di Pantai Selatan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (dusk: Nyi Roro Kidul on the waves, "kata orang tua dulu") -> pantai (one
// school-trip day: the bus, Joko in green, his friends back off, he laughs it off, runs to the water, the wave rises, the lifeguard
// whistles, the current, Joko backs off and gets soaked, the lifeguard's warning) -> warung (the souvenir stall: the only kaos that
// fits is green with the queen's face on it). Myth framing: "kata orang tua dulu"; the danger is the waves.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {BUS_DOOR, EDGE, BACK, NYI, FLAG, WARUNG_FRONT, SELLER} from './pantaiData';
export {TOTAL, shotAt};

export type PFx = {mood: 'siang' | 'legenda'; wave: {z: number; h: number; foam: number}; splash: number; splashP: V3; drips: boolean; arus: number; glow: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: PFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
type Act = Parameters<typeof seq>[1];

export const T = {nyi: 5.36, ajak: 7.22, libur: 9.32, turun: 12.34, joko: 13.16, mundur: 14.54, jok: 15.84, jokEnd: 17.0, ketawa: 17.08, mitos: 18.18, mitosEnd: 19.4,
  lari: 19.5, ombak: 20.68, priit: 22.18, peluit: 23.76, bukan: 24.82, ombak2: 25.88, arus: 27.66, joMundur: 29.38, basah: 30.44, mitosnya: 31.82, jangan: 33.54,
  beli: 35.28, kaos: 35.98, satu: 37.7, hijau: 39.04, gambar: 39.74};
export const HIT = 30.3;   // the wave surges onto Joko

// the school group (spot after getting off the bus); they back away from Joko at "mundur", then walk down to watch from the top of the beach
const GROUP: [string, V3, number, V3][] = [
  ['anak1', [-6.0, 0, 11.0], 10.0, [-3.6, 0, 6.6]], ['anak2', [-4.6, 0, 10.0], 10.6, [-2.6, 0, 6.2]], ['anak3', [-1.6, 0, 10.2], 11.2, [-1.6, 0, 6.9]],
  ['bocah1', [-0.8, 0, 11.4], 11.7, [-0.7, 0, 6.4]], ['murid1', [-6.6, 0, 12.4], 9.4, [-4.5, 0, 7.2]]];
const JOKO_OFF: V3 = [-3.5, 0, 12.2];
const PENJAGA: V3 = [4.9, 0, 2.5];
const GURU: V3 = [-8.2, 0, 13.4];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: PFx = {mood: 'siang', wave: {z: -8, h: 0, foam: 0}, splash: 0, splashP: [0, 0, 0], drips: false, arus: 0, glow: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const JOKO_FACE: V3 = [0, 0.75, 0];

  if (sh === 'thumb') {
    fx.wave = {z: -3.6, h: 2.4, foam: 1};
    add('joko', [0.6, 0, 1.6], [[0, 'cheer', 'grin']], {gaze: 'cam'});
    add('anak2', [-0.9, 0, 3.2], [[0, 'point', 'shock']], {gaze: [0.6, 0.75, 1.6]});
    add('bocah1', [1.9, 0, 3.0], [[0, 'ears', 'shock']], {gaze: [0.6, 0.75, 1.6]});
  } else if (sh === 'legenda') {
    // dusk; Nyi Roro Kidul stands on the sea in green; she beckons at "bisa diajak ke laut"
    fx.mood = 'legenda'; fx.glow = sm((t - 3.0) / 2.0); fx.wave = {z: -6 + 0.4 * Math.sin(t), h: 0.35, foam: 0.3};
    add('nyiroro', NYI, [[0, 'idle', 'neutral'], [F(T.nyi), 'present', 'smug'], [F(T.ajak), 'wave', 'smug'], [F(8.6), 'present', 'neutral']], {gaze: 'cam'});
  } else if (sh === 'pantai') {
    // the sea: the wave builds far out from "ombak", rolls in, surges up the sand at HIT; then calm
    const wh = t < T.ombak ? 0.3 : t < HIT ? 0.3 + 2.3 * sm((t - T.ombak) / 2.2) : 0.3;
    const wz = t < T.ombak ? -8 : t < T.bukan ? -8 + 1.5 * sm((t - T.ombak) / 4) : t < HIT ? -6.5 + 6.2 * sm((t - T.joMundur + 1.2) / 2.1) : -8;
    const surge = t > T.joMundur - 1.2 && t < HIT ? sm((t - T.joMundur + 1.2) / 2.1) : 0;   // breaking: the wall flattens into a surge as it runs up the sand
    fx.wave = {z: wz, h: wh * (1 - 0.8 * surge), foam: cl((t - T.ombak) / 2)};
    fx.arus = t >= T.arus && t < T.joMundur + 0.2 ? (t - T.arus) / 1.9 : 0;
    fx.splashP = [BACK[0], 0, BACK[2] - 0.2]; fx.splash = t >= HIT - 0.1 && t < HIT + 1.1 ? (t - HIT + 0.1) / 1.2 : 0;
    fx.drips = t >= HIT + 0.4;
    // Joko: gets off the bus -> friends back off -> laughs -> "cuma mitos" -> runs to the water -> stares at the wave -> backs off -> soaked
    const jl: Act = [[0, 'idle', 'happy'], [F(T.joko + 0.2), 'idle', 'happy'], [F(T.mundur), 'idle', 'surprised'], [F(T.jok + 0.4), 'idle', 'neutral'], [F(T.ketawa), 'cheer', 'grin'],
      [F(T.mitos), 'shrug', 'smirk'], [F(T.lari), 'walk', 'happy'], [F(22.0), 'idle', 'surprised'], [F(T.priit + 0.3), 'lookSide', 'shock'], [F(T.bukan), 'idle', 'worried'],
      [F(T.joMundur), 'walk', 'shock'], [F(HIT), 'shake', 'shock'], [F(T.basah + 0.6), 'slump', 'sad'], [F(T.mitosnya), 'idle', 'tired'], [F(T.jangan), 'scratch', 'tired']];
    if (t >= T.turun - 0.05) go('joko', [[F(T.turun), BUS_DOOR[0], BUS_DOOR[2]], [F(T.joko + 0.2), JOKO_OFF[0], JOKO_OFF[2]], [F(T.lari), JOKO_OFF[0], JOKO_OFF[2]], [F(22.0), EDGE[0], EDGE[2]],
      [F(T.joMundur), EDGE[0], EDGE[2]], [F(HIT), BACK[0], BACK[2]]], jl, {talk: says(t, T.mitos, T.mitosEnd),
        gaze: t < T.mundur ? 'cam' : t < T.ketawa ? [-2.0, 0.75, 11.9] : t < T.lari ? 'cam' : t < T.priit + 0.3 ? [0.6, 1.0, -6] : t < T.joMundur ? [PENJAGA[0], 1.6, PENJAGA[2]] : t < T.mitosnya ? 'cam' : [PENJAGA[0], 1.6, PENJAGA[2]]});
    // the group: off the bus in turn, gather; back off at "mundur"; bocah1 shouts "Jok! Ganti bajumu!"; laugh; walk down to watch; gasp at the splash
    for (const [i, [w, spot, t0, watch]] of GROUP.entries()) {
      const away: V3 = [spot[0] + (spot[0] - JOKO_OFF[0]) * 0.35, 0, spot[2] + (spot[2] - JOKO_OFF[2]) * 0.35 - 0.25];
      const wt = 19.8 + i * 0.35, wend = wt + 2.6;
      const list: Act = [[0, 'idle', 'happy'], [F(T.mundur), 'idle', 'shock'], [F(T.jok), w === 'bocah1' ? 'point' : 'ears', w === 'bocah1' ? 'angry' : 'worried'], [F(T.ketawa), 'idle', 'worried'],
        [F(wt), 'walk', 'worried'], [F(T.priit + 0.2), 'idle', 'shock'], [F(HIT + 0.2), 'cheer', 'grin'], [F(T.mitosnya), 'idle', 'happy']];
      if (t < t0) continue;
      go(w, [[F(t0), BUS_DOOR[0], BUS_DOOR[2]], [F(t0 + 1.1), spot[0], spot[2]], [F(T.mundur), spot[0], spot[2]], [F(T.mundur + 0.6), away[0], away[2]], [F(wt), away[0], away[2]], [F(wend), watch[0], watch[2]]],
        list, {talk: w === 'bocah1' && says(t, T.jok, T.jokEnd), gaze: t < T.lari ? [JOKO_OFF[0], 0.75, JOKO_OFF[2]] : [EDGE[0], 0.75, EDGE[2] + 1]});
    }
    // Bu Guru by the bus (a teacher who shepherds them), then follows to the beach top
    go('guru', [[F(9.3), GURU[0], GURU[2]], [F(20.6), GURU[0], GURU[2]], [F(23.4), -7.6, 9.0]], [[0, 'present', 'happy'], [F(T.mundur), 'idle', 'surprised'], [F(T.ketawa), 'facepalm', 'tired'],
      [F(20.6), 'walk', 'worried'], [F(T.priit + 0.4), 'point', 'shock'], [F(HIT + 0.3), 'facepalm', 'tired']], {gaze: t < T.lari ? [JOKO_OFF[0], 0.75, JOKO_OFF[2]] : [EDGE[0], 0.75, EDGE[2]]});
    // the lifeguard: watching -> blows the whistle hard -> points, waves Joko back -> wags a finger, points at the waves
    add('penjaga', PENJAGA, [[0, 'cross', 'neutral'], [F(T.ombak + 0.6), 'idle', 'worried'], [F(T.priit - 0.1), 'drink', 'angry'], [F(T.peluit + 0.5), 'wave', 'angry'],
      [F(T.bukan), 'point', 'angry'], [F(T.arus), 'present', 'worried'], [F(T.joMundur), 'wave', 'worried'], [F(T.mitosnya), 'talk', 'neutral'], [F(T.jangan), 'point', 'angry']],
      {held: {R: 'peluit'}, gaze: t < T.bukan ? [EDGE[0], 0.75, EDGE[2]] : t < T.joMundur ? [0, 1.0, -4] : t < T.mitosnya ? [BACK[0], 0.75, BACK[2]] : 'cam'});
    // other visitors on the beach (under the parasols, by the flag) - they react to the whistle
    add('ibu3', [-7.4, 0, 7.6], [[0, 'idle', 'happy'], [F(T.priit + 0.3), 'idle', 'surprised']], {gaze: t < T.priit ? [-6.2, 1, 8.2] : [EDGE[0], 0.75, EDGE[2]]});
    add('bapak', [-8.0, 0, 8.5], [[0, 'eat', 'happy'], [F(T.priit + 0.3), 'idle', 'surprised']], {held: t < T.priit ? {R: 'kerupuk'} : undefined, gaze: t < T.priit ? 'cam' : [EDGE[0], 0.75, EDGE[2]]});
    add('gadis', [9.6, 0, 7.6], [[0, 'wave', 'happy'], [F(T.priit + 0.3), 'idle', 'surprised']], {gaze: t < T.priit ? [10.5, 1, 6.8] : [EDGE[0], 0.75, EDGE[2]]});
    add('kakek', [11.4, 0, 6.2], [[0, 'idle', 'neutral'], [F(T.priit + 0.3), 'point', 'surprised']], {gaze: [EDGE[0], 0.75, EDGE[2]]});
  } else {
    // warung: Joko (still dripping) at the counter; the seller hands over the only kaos that fits; he holds it up - green, the queen's face
    fx.drips = true;
    const J: V3 = [WARUNG_FRONT[0] - 0.3, 0, WARUNG_FRONT[2]];
    add('joko', J, [[0, 'idle', 'tired'], [F(T.kaos), 'talk', 'neutral'], [F(T.satu - 0.3), 'hold', 'happy'], [F(38.46), 'hold', 'surprised'], [F(T.hijau), 'hold', 'shock'], [F(T.gambar + 0.4), 'hold', 'rage']],
      {held: t >= T.satu - 0.3 ? {R: 'kaosnyi'} : undefined, gaze: t < T.satu - 0.3 ? [SELLER[0], 1.45, SELLER[2]] : 'cam'});
    add('ibu2', SELLER, [[0, 'idle', 'happy'], [F(T.kaos), 'present', 'happy'], [F(T.satu - 0.8), 'give', 'happy'], [F(T.satu), 'proud', 'smug']], {gaze: [J[0], 0.75, J[2]]});
    add('bocah1', [J[0] - 1.2, 0, J[2] + 0.1], [[0, 'idle', 'happy'], [F(T.hijau), 'idle', 'shock'], [F(T.gambar), 'cheer', 'grin']], {gaze: [J[0], 0.75, J[2]]});
    add('anak2', [J[0] + 1.3, 0, J[2] + 0.1], [[0, 'idle', 'happy'], [F(T.hijau + 0.15), 'ears', 'shock'], [F(T.gambar + 0.1), 'cheer', 'grin']], {gaze: [J[0], 0.75, J[2]]});
  }
  void JOKO_FACE; void FLAG;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
