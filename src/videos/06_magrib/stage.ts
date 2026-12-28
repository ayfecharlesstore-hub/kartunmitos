// STAGE - "Pulang Sebelum Magrib". Frame f = voice time f / 30 (identity timeline). Frame 0 is the still thumbnail (shot 'thumb').
// Takes (cut only when time or place changes): sore (sunset on the sawah, one take) -> malam (night search by the bamboo) ->
// legenda (the same bamboo, told as legend: sepia) -> tengah (after midnight, Pak RT parts the bamboo) -> besok (another sunset).
// Myth framing: wewe gombel is what "orang tua dulu" say; she is drawn kind, never scary.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {NOOK, MOUTH, GAPD, BAMBU, SEAT_H, WEWE_P, WEWE_PEEK, WEWE_T, UDIN_T, BANK_Z, TOA, TOA_H} from './magribData';
import type {WewePose} from './magribKit';
export {TOTAL, shotAt};

export type KiteS = {id: string; p: V3; hand: string | null; col: string; col2: string; s: number; roll: number; carry?: string};
export type WeweS = {p: V3; s: number; pose: WewePose; expr: Expr; talk?: boolean; look?: number; dark?: boolean};
export type MFx = {kites: KiteS[]; wewe: WeweS | null; gate: number; torches: string[]; udinKite: boolean; cut: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: MFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
type Act = Parameters<typeof seq>[1];

// ---- the kids' spot on the cross dike (z 33.5) and the kites high over the field, toward the sunset ----
export const U0: V3 = [-9.5, 0, 33.5], B10: V3 = [-11.6, 0, 33.5], A30: V3 = [-7.4, 0, 33.5];
const KU: V3 = [-3.2, 14.5, 47], KB: V3 = [-9.5, 10.5, 45], KA: V3 = [-4.6, 9, 42.5];
const KITE_IN: V3 = [BAMBU[0] - 0.2, 7.2, BAMBU[2] - 1.0], KITE_DOWN: V3 = [NOOK[0], 0.8, NOOK[2]];
const sway = (p: V3, f: number, k = 1): V3 => [p[0] + 0.45 * k * Math.sin(f * 0.031 + p[0]), p[1] + 0.3 * k * Math.sin(f * 0.047 + p[2]), p[2]];
/** where Udin's kite is (used by the camera's 'prop:kiteU' too) */
export function kiteU(f: number): V3 {
  const snap = w('sore', 'putus') + 2, land = F(30.3), gone = F(31.4);
  if (f < snap) return sway(KU, f, f > F(25.8) ? 2.2 : 1);
  if (f < land) { const u = (f - snap) / (land - snap), p = L3(KU, KITE_IN, sm(u)); return [p[0] + 1.2 * Math.sin(u * 9), p[1] + 1.6 * Math.sin(u * Math.PI) + 0.5 * Math.sin(u * 13), p[2]]; }
  return L3(KITE_IN, KITE_DOWN, sm((f - land) / (gone - land)));
}
let LAST = 0; export const lastF = () => LAST;

export function stage(f: number): Stage {
  LAST = f;
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: MFx = {kites: [], wewe: null, gate: 0, torches: [], udinKite: false, cut: 0};
  const extra: string[] = [];
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk a path (frame, x, z): acts before the walk, the walk, then the acts after arrival (one seq list: cross-fades, no snaps) */
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const obor = {R: 'obor'};

  if (sh === 'thumb') {
    // the thumbnail: Udin at dusk on the grass bank, his kite up, the bamboo behind him - and over it, wewe gombel peeking down
    add('anak1', UDIN_T, [[0, 'point', 'shock']], {pointUp: true, gaze: 'cam'});
    fx.kites.push({id: 'u', p: [5.4, 7.2, 57.0], hand: 'anak1', col: '#f2b234', col2: '#c8432a', s: 1.1, roll: 0.25});
    fx.wewe = {p: WEWE_T, s: 1.5, pose: 'stand', expr: 'happy', look: -0.7};
  } else if (sh === 'sore') {
    const satu = w('sore', 'Satu'), lalu = w('sore', 'Lalu'), snap = w('sore', 'putus') + 2, run = w('sore', 'mengejarnya') - 10;
    const ibu = w('sore', 'Dari'), call = w('sore', 'Udin,', 3), seb = w('sore', 'Sebentar,'), azan = w('sore', 'Azan', 2);
    // the three kids fly their kites on the cross dike (z 33.5)
    const kidList = (base: Expr): Act => [[0, 'point', base], [azan - 2, 'point', 'worried']];
    // bocah1: reels his kite down after the azan and walks home along the dike, then down the wide pematang
    const b1walk = satu + 4;
    go('bocah1', [[b1walk, B10[0], B10[2]], [b1walk + 70, -15, 33.5], [b1walk + 76, -15, 33.0], [b1walk + 380, -15, 20.6]],
      [[0, 'point', 'happy'], [azan - 2, 'point', 'worried'], [satu - 14, 'idle', 'worried']], {pointUp: f < satu - 14, gaze: f < azan ? KB : f < satu - 14 ? [TOA[0], TOA_H, TOA[2]] : undefined});
    const a3walk = lalu + 4;
    go('anak3', [[a3walk, A30[0], A30[2]], [a3walk + 14, -7.0, 33.5], [a3walk + 18, -7.0, 33.0], [a3walk + 400, -7.0, 20.6]],
      [[0, 'point', 'happy'], [azan - 2, 'point', 'worried'], [lalu - 14, 'idle', 'worried']], {pointUp: f < lalu - 14, gaze: f < azan ? KA : f < lalu - 14 ? [TOA[0], TOA_H, TOA[2]] : undefined});
    // Udin: flies the highest kite; answers his mother; alone; the string snaps; he chases it
    const kU = kiteU(f);
    let ulist: Act = [...kidList('happy'), [seb - 2, 'point', 'grin'], [azan + 10, 'point', 'happy'], [satu + 10, 'point', 'neutral'], [w('sore', 'Tinggal') - 2, 'point', 'worried'],
      [snap - 2, 'slump', 'shock'], [w('sore', 'Layangannya') - 2, 'point', 'shock'], [run - 6, 'idle', 'worried']];
    ulist = ulist.filter((a) => a[0] < run - 6 || a[1] === 'idle');
    const gz: V3 | 'cam' | undefined = f >= seb - 4 && f < azan ? [-14.3, 1.5, 19.6] : f >= azan && f < satu ? [TOA[0], TOA_H, TOA[2]] : [kU[0], kU[1], kU[2]];
    if (f < run) add('anak1', U0, ulist, {pointUp: f < snap - 2, talk: says(t, 17.9, 19.7), gaze: gz});
    else go('anak1', [[run, U0[0], U0[2]], [run + 96, 0.2, 33.5]], [[0, 'idle', 'worried'], [run, 'walk', 'worried']], {pace: 2.3, gaze: [kU[0], kU[1], kU[2]]});
    // Ibu: comes out of the back door onto the path and calls him home
    go('ibu2', [[ibu - 20, -10.5, 18.6], [ibu - 8, -10.6, 19.3], [ibu + 26, -14.1, 19.5]], [[0, 'idle', 'angry'], [call - 3, 'talk', 'angry'], [seb + 2, 'cross', 'angry'], [azan + 4, 'cross', 'worried']],
      {talk: says(t, 15.9, 17.9), gaze: f >= ibu + 26 ? [U0[0], 0.7, U0[2]] : undefined, bg: f < ibu - 20});
    // kites
    const descend = (base: V3, start: number, who: string, hp: V3): V3 => f < start ? sway(base, f) : L3(sway(base, f), hp, sm((f - start) / 24));
    const b1 = P.find((p) => p.who === 'bocah1')!, a3 = P.find((p) => p.who === 'anak3')!;
    fx.kites.push({id: 'b', p: descend(KB, satu - 14, 'bocah1', [b1.p[0], 0.55, b1.p[2]]), hand: f < satu + 10 ? 'bocah1' : null, col: '#3f9a8c', col2: '#f4ead6', s: 0.85, roll: -0.2, carry: f >= satu + 10 ? 'bocah1' : undefined});
    fx.kites.push({id: 'a', p: descend(KA, lalu - 14, 'anak3', [a3.p[0], 0.55, a3.p[2]]), hand: f < lalu + 10 ? 'anak3' : null, col: '#e86a8a', col2: '#fbf3e0', s: 0.8, roll: 0.15, carry: f >= lalu + 10 ? 'anak3' : undefined});
    if (f < F(31.4)) fx.kites.push({id: 'u', p: kU, hand: f < snap ? 'anak1' : null, col: '#f2b234', col2: '#c8432a', s: 1.0, roll: f > F(25.8) && f < snap ? 0.5 * Math.sin(f * 0.6) : 0.2 + (f >= snap ? 0.8 * Math.sin(f * 0.25) : 0)});
    fx.cut = f >= snap && f < snap + 8 ? 1 : 0;
  } else if (sh === 'malam') {
    // the night search: torches along the dikes and the grass bank; Udin sits inside the bamboo, hugging his kite, unseen
    const s0 = F(32.65), shout = w('malam', '"Udiiin!"'), mer = w('malam', 'Mereka'), hear = w('malam', 'Udin'), tapi = w('malam', 'Tapi'), tidak = w('malam', 'tidak');
    const cry = (i: number): Act => [[shout - 2, 'talk', 'worried'], [shout + 14, 'lookSide', 'worried']];
    go('pakrt', [[s0, -9.5, 46.5], [s0 + 280, -1.2, 46.5]], [[0, 'walk', 'worried'], [s0 + 281, 'lookSide', 'worried']], {held: obor, pace: 1.2}, 'worried');
    go('peronda1', [[s0, -15, 49], [s0 + 120, -15, 53], [s0 + 300, -6.5, 53]], [[0, 'walk', 'worried'], [s0 + 301, 'lookSide', 'tired']], {held: obor, pace: 1.2}, 'worried');
    go('tetangga1', [[s0, -2.0, 40], [s0 + 290, 6.6, 40]], [[0, 'walk', 'tired'], [s0 + 291, 'lookSide', 'tired']], {held: obor, pace: 1.15}, 'tired');
    // Udin's parents: stop on the bank to shout his name, then walk on, right past the opening
    go('bapak', [[s0, 4.0, BANK_Z], [shout - 4, 7.6, BANK_Z], [tapi - 10, 7.6, BANK_Z], [tidak + 60, 16.5, BANK_Z - 0.2]],
      [[0, 'walk', 'worried'], ...cry(0), [tapi - 10, 'walk', 'worried']], {held: obor, talk: says(t, 34.9, 35.3), gaze: f >= tapi && f < tidak + 30 ? [NOOK[0], 0.6, NOOK[2]] : f >= mer ? [-2, 1.4, 46] : undefined}, 'worried');
    go('ibu2', [[s0, 5.6, BANK_Z - 0.5], [shout - 4, 9.0, BANK_Z - 0.5], [tapi - 4, 9.0, BANK_Z - 0.5], [tidak + 66, 17.6, BANK_Z - 0.7]],
      [[0, 'walk', 'worried'], ...cry(1), [tapi - 4, 'walk', 'sad']], {talk: says(t, 34.9, 35.3), gaze: f >= mer && f < tapi ? [-2, 1.4, 46] : undefined}, 'worried');
    // the young man shines his torch right into the opening - sees nothing - and moves on
    go('pemuda', [[s0, -1, 53], [s0 + 120, 8.0, 53.4], [tapi - 40, 10.6, 53.4], [tapi - 6, 11.4, 56.2], [tidak + 40, 11.4, 56.2], [tidak + 90, 16.0, BANK_Z - 0.6]],
      [[0, 'walk', 'worried'], [tapi - 6, 'idle', 'worried'], [tidak + 6, 'shrug', 'sad'], [tidak + 40, 'walk', 'sad']], {held: obor, gaze: f >= tapi - 6 && f < tidak + 40 ? [NOOK[0], 0.5, NOOK[2]] : undefined}, 'worried');
    // Udin: on the bamboo log, hugging the kite, hears everything; waves - nobody sees
    add('anak1', [NOOK[0], 0, NOOK[2]], [[0, 'hold', 'worried'], [hear, 'hold', 'sad'], [tidak + 4, 'wave', 'sad'], [tidak + 40, 'hold', 'sad']],
      {sit: true, gaze: f < tidak - 26 ? [MOUTH[0] - 3, 1.2, MOUTH[2] - 2] : f < tidak + 40 ? [MOUTH[0] - 0.6, 1.6, MOUTH[2] - 0.6] : 'cam'});
    fx.udinKite = true; fx.torches = ['pakrt', 'peronda1', 'tetangga1', 'bapak', 'pemuda'];
  } else if (sh === 'legenda') {
    // told as legend (sepia): wewe gombel stands behind Udin in the bamboo, finger to her lips, kind; she looks out at the torches
    extra.push('sepia');
    const wewe = w('legenda', 'wewe'), ia = w('legenda', 'Ia'), bukan = w('legenda', 'bukan'), tapi = w('legenda', 'tapi');
    add('anak1', [NOOK[0], 0, NOOK[2]], [[0, 'hold', 'sad'], [wewe + 6, 'hold', 'surprised'], [bukan + 4, 'hold', 'happy']],
      {sit: true, gaze: f >= wewe + 6 && f < tapi ? [WEWE_P[0], 2.6, WEWE_P[2]] : [MOUTH[0] - 4, 1.2, MOUTH[2] - 3]});
    fx.udinKite = true;
    const pose: WewePose = f >= ia && f < bukan - 2 ? 'sst' : 'stand';
    fx.wewe = {p: WEWE_P, s: 1.15, pose, expr: f < ia ? 'neutral' : f < bukan ? 'wink' : 'happy', look: f >= tapi ? -0.7 : f >= bukan ? 0.5 : 0};
    // far off: the searchers' torches (the parents still looking)
    add('bapak', [6.0, 0, 46.5], [[0, 'idle', 'worried']], {held: obor, bg: true, gaze: [NOOK[0], 1, NOOK[2]]});
    add('ibu2', [4.8, 0, 46.5], [[0, 'idle', 'sad']], {bg: true, gaze: [NOOK[0], 1, NOOK[2]]});
    fx.torches = ['bapak'];
  } else if (sh === 'tengah') {
    // after midnight: Pak RT parts the bamboo; Udin asleep on the log, hugging his kite; he wakes and tells
    const s0 = F(51.59), sibak = w('tengah', 'menyibak'), udin = w('tengah', 'Udin'), tadi = w('tengah', '"Tadi'), kat = w('tengah', 'katanya.'), ramb = w('tengah', '"Rambutnya'), dia = w('tengah', 'Dia');
    go('pakrt', [[s0, 7.6, BANK_Z], [sibak - 10, MOUTH[0] - 1.05, MOUTH[2] - 1.0], [udin + 30, MOUTH[0] - 1.05, MOUTH[2] - 1.0], [udin + 62, MOUTH[0] + 0.2, MOUTH[2] - 2.0]],
      [[0, 'walk', 'tired'], [sibak - 8, 'push', 'worried'], [udin + 4, 'idle', 'surprised'], [kat - 2, 'idle', 'worried'], [ramb + 6, 'idle', 'shock']],
      {held: f >= sibak - 8 && f < udin + 4 ? undefined : obor, gaze: f >= sibak - 8 ? [NOOK[0], 0.55, NOOK[2]] : undefined}, 'tired');
    fx.gate = sm((f - sibak) / 36);
    add('anak1', [NOOK[0], 0, NOOK[2]], [[0, 'hold', 'closed'], [tadi - 8, 'hold', 'tired'], [ramb - 2, 'talk', 'tired'], [dia + 2, 'point', 'happy']],
      {sit: true, talk: says(t, 57.8, 59.0) || says(t, 59.9, 62.4), pointUp: true, gaze: f < tadi - 8 ? undefined : f < dia ? [MOUTH[0] - 1.05, 1.6, MOUTH[2] - 1.0] : [WEWE_PEEK[0], 6, WEWE_PEEK[2]]});
    fx.udinKite = f < ramb - 2;
    fx.torches = ['pakrt'];
    if (f >= ramb + 20) fx.wewe = {p: WEWE_PEEK, s: 4.2, pose: 'peek', expr: 'happy', look: -0.5, dark: true};
  } else {
    // another sunset: Udin heads home before the azan, kite under his arm, and calls his friends home
    const s0 = F(62.44), skr = w('besok', 'Sekarang'), pul = w('besok', '"Pulang!', 2);
    go('anak1', [[s0, -15, 31.5], [skr - 4, -15, 24.6]], [[0, 'walk', 'happy'], [skr - 2, 'idle', 'neutral'], [pul - 6, 'wave', 'angry']],
      {talk: says(t, 67.2, 68.9), gaze: f >= skr ? [-9.5, 1.0, 33.5] : undefined}, 'happy');
    const kidL = (e: Expr): Act => [[0, 'point', e], [pul + 6, 'point', 'surprised']];
    add('bocah1', [-11.2, 0, 33.5], kidL('happy'), {pointUp: true, gaze: f >= pul + 6 ? [-15, 0.8, 24.6] : [-8, 10, 45]});
    add('anak3', [-7.6, 0, 33.5], kidL('grin'), {pointUp: true, gaze: f >= pul + 8 ? [-15, 0.8, 24.6] : [-4, 9, 42]});
    add('bocah2', [-5.2, 0, 33.5], kidL('happy'), {pointUp: true, gaze: f >= pul + 10 ? [-15, 0.8, 24.6] : [-2, 8, 44]});
    fx.kites.push({id: 'b', p: sway([-8.6, 10.2, 45], f), hand: 'bocah1', col: '#3f9a8c', col2: '#f4ead6', s: 0.85, roll: -0.2});
    fx.kites.push({id: 'a', p: sway([-4.0, 9.0, 42.5], f), hand: 'anak3', col: '#e86a8a', col2: '#fbf3e0', s: 0.8, roll: 0.15});
    fx.kites.push({id: 'c', p: sway([-1.4, 8.0, 44.5], f), hand: 'bocah2', col: '#6a8ad0', col2: '#f2b234', s: 0.8, roll: 0.1});
    fx.kites.push({id: 'u', p: [0, 0, 0], hand: null, carry: 'anak1', col: '#f2b234', col2: '#c8432a', s: 1.0, roll: 0.2});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
