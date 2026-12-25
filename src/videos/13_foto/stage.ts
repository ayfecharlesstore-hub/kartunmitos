// STAGE - "Jangan Foto Bertiga, Nanti yang Tengah Kena Sial". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, an old photo studio: three villagers pose, a little rain cloud gathers
// over the middle one) -> halaman (graduation day in the school yard, ONE take: the three friends line up for Pak Darto, Bayu backs
// out of the middle, Putri too, Dimas shakes his head, they push and pull and fall in a heap; Pak Darto laughs, takes the middle
// himself, sets the self-timer, runs, trips on his own shoelace, cekrek; the print; "Tuh kan"; he gets up and tells them what bad
// luck really is; side by side) -> kamar1 / kamar2 / kamar3 (later: the framed photo in each friend's bedroom).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {SPOT, SPOT2, DARTO_CAM, MID, FALL, TRIPOD, LENS_Y, SX, SZ, S_CAM, ROOMS, RZ, FRAME_Y} from './fotoData';
export {TOTAL, shotAt};

export type FFx = {blink: number; shot: number; cloud: number; border: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
type Act = Parameters<typeof seq>[1];
/** insert a walk from frame a to b into an act list (acts inside the span are dropped; the act in force at b resumes) - cross-fades kept */
const withWalk = (L: Act, a: number, b: number, e: Expr = 'happy'): Act => {
  const before = L.filter(([x]) => x < a), after = L.filter(([x]) => x > b), atB = [...L].reverse().find(([x]) => x <= b) ?? [0, 'idle', 'happy'];
  return [...before, [a, 'walk', e], [b, atB[1], atB[2]], ...after] as Act;
};

export const T = {nanti: 4.33, sial0: 5.59, hari: 6.42, darto: 9.6, ayo: 12.72, ayoEnd: 14.56, tapi: 14.64, mundurB: 15.59, eh: 16.14, ehEnd: 19.07,
  putri: 19.36, aku: 20.23, akuEnd: 21.41, dimas: 21.49, apalagi: 22.34, apalagiEnd: 23.18, mereka: 23.63, jatuh: 26.44, rumput: 27.33,
  tertawa: 27.94, ya: 29.15, yaEnd: 30.9, pasang: 30.98, lari: 32.69, tiga: 33.85, dua: 34.53, sandung: 35.76, cekrek: 37.63, fotonya: 38.17,
  tuh: 42.64, tuhEnd: 44.71, bangun: 45.27, bukan: 46.5, bukanEnd: 52.05, mungkin: 52.05, tapiK: 53.8, terlalu: 55.91, sejak: 57.67};
export const FALL_T = 36.05;   // Pak Darto hits the grass
export const PILE_T = 26.62;   // the kids hit the grass

const KIDS = ['putri', 'bayusmp', 'dimas'] as const;
const START: Record<string, V3> = {putri: [-4.3, 0, 0.5], bayusmp: [-3.3, 0, 0.5], dimas: [-2.3, 0, 0.5]};
const BACK: Record<string, V3> = {bayusmp: [0.05, 0, -0.8], putri: [-0.62, 0, -0.78], dimas: [0.66, 0, -0.76]};
// the heap on the grass: feet position, roll, lift, landing order (bottom first)
const PILE: Record<string, {p: V3; roll: number; lift: number}> = {
  bayusmp: {p: [0.6, 0, -0.62], roll: Math.PI / 2, lift: 0.24},
  putri: {p: [-0.62, 0, -0.52], roll: -Math.PI / 2, lift: 0.62},
  dimas: {p: [0.88, 0, -0.28], roll: 1.2, lift: 0.4},
};
const DARTO_RUN: V3 = [0.95, 0, 0.98];   // where he trips (his feet), then falls across the middle (feet at FALL)

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: FFx = {blink: 0, shot: 0, cloud: 0, border: 0}, extra: string[] = [];
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const KIDH = 0.85, AD = 1.45;
  const at = (p: V3, h = KIDH): V3 => [p[0], h, p[2]];

  if (sh === 'legenda') {
    // sepia: the old studio; the villagers stand stiff for the long exposure; at "nanti yang di tengah kena sial" a cloud gathers over the middle one
    extra.push('sepia');
    fx.cloud = sm((t - T.nanti) / 0.8);
    const L: V3 = [SX - 0.62, 0, SZ - 0.45], M: V3 = [SX, 0, SZ - 0.5], Rr: V3 = [SX + 0.62, 0, SZ - 0.45];
    add('tetangga1', L, [[0, 'proud', 'neutral'], [F(T.sial0 + 0.1), 'lookSide', 'surprised']], {gaze: t < T.sial0 ? 'cam' : [M[0], 1.9, M[2]]});
    add('tetangga2', M, [[0, 'proud', 'neutral'], [F(T.nanti + 0.3), 'idle', 'worried'], [F(T.sial0), 'ears', 'shock']], {gaze: t < T.nanti + 0.3 ? 'cam' : [M[0], 2.3, M[2]]});
    add('tetangga3', Rr, [[0, 'proud', 'neutral'], [F(T.sial0 + 0.2), 'lookSide', 'surprised']], {gaze: t < T.sial0 ? 'cam' : [M[0], 1.9, M[2]]});
    add('kakek', [S_CAM[0] + 0.75, 0, S_CAM[2] + 0.2], [[0, 'present', 'neutral'], [F(2.6), 'point', 'neutral'], [F(T.nanti + 0.4), 'idle', 'worried']], {gaze: [M[0], 1.3, M[2]]});
  } else if (sh === 'thumb' || sh === 'halaman') {
    // ---- the photo: timer lamp, flash, print border ----
    fx.blink = t >= 32.3 && t < T.cekrek ? ((t * (t > 34.5 ? 4 : 2)) % 1 < 0.5 ? 1 : 0) : 0;
    fx.shot = t >= T.cekrek && t < T.cekrek + 0.25 ? 1 - (t - T.cekrek) / 0.25 : 0;
    fx.border = sh === 'halaman' && t >= T.fotonya && t < T.tuh - 0.15 ? cl((t - T.fotonya) / 0.25) : 0;
    const thumb = sh === 'thumb', tt = thumb ? 39.6 : t;   // the thumbnail is the print moment
    const photo = tt >= T.cekrek - 0.1 && tt < T.tuh;
    // ---- the three friends ----
    const upAt = 29.3, upEnd = 29.75, spot2At = 30.85;
    for (const [i, w] of KIDS.entries()) {
      const s0 = START[w], s1 = SPOT[w], bk = BACK[w], s2 = SPOT2[w], pl = PILE[w];
      const back = w === 'bayusmp' ? T.mundurB : w === 'putri' ? T.putri + 0.1 : T.apalagi - 0.2;
      // jostling: they shove and tug each other toward the middle, closing in until they topple
      const jx = (k: number) => 0.13 * Math.sin((tt - T.mereka) * 5.2 + k * 2.1);
      const tumble = sm((tt - (T.jatuh - 0.12 + i * 0.06)) / 0.3);
      const rise = sm((tt - upAt - i * 0.08) / (upEnd - upAt));
      let p: V3, roll = 0, lift = 0;
      if (tt < T.mereka) {
        const path: [number, number, number][] = [[F(7.25 + i * 0.12), s0[0], s0[2]], [F(9.0 + i * 0.2), s1[0], s1[2]]];
        if (tt >= T.ayo + 0.8) path.push([F(T.ayo + 0.8), s1[0], s1[2]], [F(T.ayo + 1.3), s1[0] * 0.82, s1[2]]);
        if (tt >= back) path.push([F(back), s1[0] * 0.82, s1[2]], [F(back + 0.55), bk[0], bk[2]]);
        const [x, z] = pathAt(path, f); p = [x, 0, z];
        if (thumb) p = s2;
      } else if (tt < T.jatuh - 0.12 + i * 0.06) {
        const k = sm((tt - (T.jatuh - 0.9)) / 0.7);   // closing in on the middle just before the fall
        p = [lerp(bk[0] + jx(i), bk[0] * 0.6, k), 0, bk[2]];
      } else if (tt < upAt) {
        p = [lerp(bk[0] * 0.6, pl.p[0], tumble), 0, lerp(bk[2], pl.p[2], tumble)]; roll = pl.roll * tumble; lift = pl.lift * tumble;
      } else if (tt < upEnd + 0.2) {
        p = pl.p; roll = pl.roll * (1 - rise); lift = pl.lift * (1 - rise);
      } else {
        const [x, z] = pathAt([[F(upEnd + 0.2), pl.p[0], pl.p[2]], [F(spot2At), s2[0], s2[2]]], f); p = [x, 0, z];
      }
      if (thumb) { p = s2; roll = 0; lift = 0; }
      const walking = (tt >= 7.25 + i * 0.12 && tt < 9.0 + i * 0.2) || (tt >= upEnd + 0.2 && tt < spot2At);
      const L: Act = [[0, 'idle', 'happy'], [F(T.darto), 'wave', 'happy'], [F(11.2), 'idle', 'happy'], [F(T.ayo + 0.8), 'idle', 'happy']];
      if (w === 'bayusmp') L.push([F(T.tapi), 'idle', 'surprised'], [F(T.eh), 'shake', 'worried'], [F(T.ehEnd + 0.2), 'idle', 'worried']);
      else L.push([F(T.mundurB), 'idle', 'surprised']);
      if (w === 'putri') L.push([F(T.aku), 'cross', 'angry'], [F(T.akuEnd + 0.2), 'idle', 'smug']);
      if (w === 'dimas') L.push([F(T.dimas), 'geleng', 'neutral'], [F(T.apalagi), 'cross', 'smirk']);
      L.push([F(T.mereka + i * 0.15), w === 'bayusmp' ? 'pull' : 'push', 'angry'], [F(T.jatuh - 0.1), 'trip', 'shock'], [F(PILE_T + 0.1), 'slump', 'tired'],
        [F(T.tertawa + 0.4), 'idle', 'tired'], [F(upAt), 'idle', 'happy'], [F(spot2At), 'idle', 'happy'], [F(T.tiga), 'cheer', 'grin'],
        [F(T.sandung + 0.1), 'idle', 'shock'], [F(FALL_T + 0.35), 'laugh', 'grin']);
      if (w === 'bayusmp') L.push([F(T.tuh), 'point', 'smug'], [F(T.tuhEnd + 0.1), 'laugh', 'grin']);
      else L.push([F(T.tuh), 'laugh', 'grin']);
      L.push([F(T.bangun), 'idle', 'happy'], [F(T.bukan), 'idle', 'neutral'], [F(49.3), 'idle', 'worried'], [F(T.mungkin), 'lookSide', 'happy'],
        [F(T.tapiK + 0.2 * i), 'pat', 'happy'], [F(T.terlalu + 0.15 * i), 'cheer', 'grin']);
      const darto: V3 = t < T.lari ? [DARTO_CAM[0], 1.5, DARTO_CAM[2]] : [MID[0], 1.0, MID[2] + 0.6];
      const gaze: V3 | 'cam' = thumb ? 'cam' : tt < T.darto ? [0, KIDH, 0.6] : tt < T.tapi ? darto : tt < T.mereka ? at(SPOT.bayusmp) : tt < T.tertawa ? at([0, 0, -0.5], 0.5)
        : tt < T.pasang ? [DARTO_CAM[0], AD, DARTO_CAM[2]] : tt < T.sandung - 0.2 ? [TRIPOD[0], LENS_Y, TRIPOD[2]] : tt < T.fotonya ? [FALL[0] - 0.8, 0.3, FALL[2]]
          : tt < T.tuh ? [TRIPOD[0], LENS_Y, TRIPOD[2]] : tt < T.bangun ? [FALL[0] - 0.8, 0.3, FALL[2]] : tt < T.mungkin ? [FALL[0], AD, FALL[2]] : tt < T.tapiK ? 'cam' : [MID[0], AD, MID[2]];
      const LW = withWalk(withWalk(L, F(7.25 + i * 0.12), F(9.0 + i * 0.2)), F(upEnd + 0.2), F(spot2At));
      void walking;
      add(w, p, thumb ? [[0, 'laugh', 'grin']] : LW, {roll, lift, view: tt >= T.tapi && tt < T.jatuh ? 'front' : undefined, gaze: roll !== 0 ? undefined : gaze,
        talk: (w === 'bayusmp' && (says(tt, T.eh, T.ehEnd) || says(tt, T.tuh, T.tuhEnd))) || (w === 'putri' && says(tt, T.aku, T.akuEnd)) || (w === 'dimas' && says(tt, T.apalagi, T.apalagiEnd))});
    }
    // ---- Pak Darto: behind his tripod -> "rapat ya" -> laughs at the heap -> takes the middle himself -> sets the timer -> runs ->
    //      trips on his shoelace and falls across the middle -> lies there for the print -> gets up smiling -> his lesson -> side by side
    {
      let p: V3 = DARTO_CAM, roll = 0, lift = 0;
      const down = sm((tt - (T.sandung + 0.05)) / (FALL_T - T.sandung - 0.05)), up = sm((tt - T.bangun) / 0.65);
      if (thumb || (tt >= T.sandung + 0.05 && tt < T.bangun + 0.65)) { p = thumb || tt >= T.bangun ? FALL : [lerp(DARTO_RUN[0], FALL[0], down), 0, lerp(DARTO_RUN[2], FALL[2], down)]; roll = Math.PI / 2 * (thumb ? 1 : tt < T.bangun ? down : 1 - up); lift = 0.26 * (thumb ? 1 : tt < T.bangun ? down : 1 - up); }
      else if (tt >= T.lari && tt < T.sandung + 0.05) { const [x, z] = pathAt([[F(T.lari), DARTO_CAM[0], DARTO_CAM[2]], [F(33.5), 1.45, 2.3], [F(T.sandung + 0.05), DARTO_RUN[0], DARTO_RUN[2]]], f); p = [x, 0, z]; }
      else if (tt >= T.bangun + 0.65) { const [x, z] = pathAt([[F(T.mungkin), FALL[0], FALL[2]], [F(52.6), 0.35, 0.78], [F(53.2), MID[0], MID[2]]], f); p = [x, 0, z]; }
      const running = !thumb && tt >= T.lari && tt < T.sandung;
      const L: Act = [[0, 'idle', 'happy'], [F(T.darto), 'present', 'happy'], [F(T.ayo), 'talk', 'happy'], [F(T.ayoEnd + 0.1), 'idle', 'happy'],
        [F(T.tapi + 0.2), 'idle', 'surprised'], [F(T.eh + 0.5), 'scratch', 'worried'], [F(T.dimas), 'idle', 'tired'], [F(T.mereka + 0.4), 'facepalm', 'tired'],
        [F(T.jatuh), 'idle', 'shock'], [F(T.tertawa), 'laugh', 'grin'], [F(T.ya), 'talk', 'happy'], [F(T.pasang), 'push', 'happy'], [F(32.4), 'idle', 'happy'],
        [F(T.sandung - 0.05), 'trip', 'shock'], [F(FALL_T + 0.1), 'slump', 'shock'], [F(T.fotonya - 0.3), 'idle', 'grin'], [F(T.tuh + 0.3), 'idle', 'tired'],
        [F(T.bangun), 'idle', 'happy'], [F(T.bukan), 'talk', 'happy'], [F(49.1), 'present', 'neutral'], [F(50.0), 'talk', 'happy'], [F(T.mungkin), 'idle', 'happy'],
        [F(53.2), 'pat', 'happy'], [F(T.terlalu), 'cheer', 'grin']];
      const L2 = withWalk(withWalk(L.filter(([x]) => x < F(T.lari) || x >= F(T.sandung - 0.05)), F(T.lari), F(T.sandung - 0.05)), F(T.mungkin), F(53.2), 'happy');
      const gaze: V3 | 'cam' = thumb ? 'cam' : tt < T.pasang ? (tt < T.mereka ? [SPOT.bayusmp[0], KIDH, SPOT.bayusmp[2]] : [0, 0.4, -0.6]) : tt < 32.4 ? [TRIPOD[0], LENS_Y, TRIPOD[2]]
        : tt < T.sandung ? [MID[0], 1.0, MID[2]] : tt < T.bangun + 0.65 ? [TRIPOD[0], LENS_Y, TRIPOD[2]] : tt < T.mungkin ? [SPOT2.bayusmp[0] + 0.6, KIDH, 0] : tt < T.tapiK ? 'cam' : 'cam';
      add('darto', p, thumb ? [[0, 'slump', 'grin']] : L2, {roll, lift, view: !thumb && ((tt >= T.mungkin && tt < 53.3) || (tt >= T.lari && tt < T.bangun + 0.65)) ? 'front' : undefined, pace: running ? 2.4 : undefined, gaze: roll !== 0 ? undefined : gaze,
        talk: says(tt, T.ayo, T.ayoEnd) || says(tt, T.ya, T.yaEnd) || says(tt, T.bukan, T.bukanEnd)});
    }
    // ---- other graduates and families round the yard (they turn to look at the heap and at the fall) ----
    const look = (p: V3): V3 | 'cam' => (tt >= T.mereka && tt < T.ya) ? [0, 0.5, -0.5] : (tt >= T.sandung && tt < T.bangun) ? [FALL[0] - 0.8, 0.3, FALL[2]] : p;
    const ex = (who: string, p: V3, idleAct: 'talk' | 'idle' | 'wave' | 'proud', partner: V3) =>
      add(who, p, [[0, idleAct, 'happy'], [F(T.jatuh + 0.3), 'idle', 'surprised'], [F(T.tertawa), 'laugh', 'grin'], [F(T.ya), idleAct, 'happy'],
        [F(FALL_T + 0.2), 'idle', 'shock'], [F(T.fotonya), 'laugh', 'grin'], [F(T.bangun), idleAct, 'happy']], {gaze: look(partner)});
    ex('smp1', [-4.3, 0, -2.2], 'talk', [-3.6, 1.4, -1.9]); ex('ibu1', [-3.6, 0, -1.9], 'proud', [-4.3, 0.9, -2.2]);
    ex('guru', [-5.4, 0, -1.4], 'idle', [-4.3, 0.9, -2.2]);
    ex('smp2', [4.0, 0, -2.4], 'talk', [4.6, 0.9, -2.0]); ex('smp3', [4.6, 0, -2.0], 'idle', [4.0, 0.9, -2.4]); ex('bapak', [5.3, 0, -2.5], 'proud', [4.3, 0.9, -2.2]);
    ex('smp4', [6.4, 0, 1.6], 'wave', [7.1, 1.4, 1.9]); ex('ibu2', [7.1, 0, 1.9], 'talk', [6.4, 0.9, 1.6]); ex('pemuda', [-6.0, 0, 0.3], 'idle', [-5.6, 0.9, 0.0]);
    ex('gadis', [-5.5, 0, -0.05], 'talk', [-6.0, 1.4, 0.3]);
  } else {
    // ---- the bedrooms: each friend looks up at the framed photo, Pak Darto still in the middle ----
    const i = sh === 'kamar1' ? 0 : sh === 'kamar2' ? 1 : 2, who = ['dimas', 'putri', 'bayusmp'][i], r = ROOMS[i];
    const fr: V3 = [r.x, FRAME_Y, RZ - 1.33];
    add(who, [r.x + 0.75, 0, RZ + 0.25], [[0, 'idle', 'happy'], [F(t - shotAt(f).lf / 30 + 0.5), i === 2 ? 'cheer' : 'proud', i === 2 ? 'grin' : 'happy']], {gaze: fr});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
void TOTAL;
