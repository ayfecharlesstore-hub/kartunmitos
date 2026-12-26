// STAGE - "Jangan Keluar Masuk Lewat Jendela, Nanti Rumahnya Kemalingan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: Kai warns, a boy hops out of the window and in again, a thief climbs out with his sack) -> sore (that
// afternoon on the deck: the door is far, the window is near: hup) -> dapur (one take in the kitchen: he lands, Nini Ijah scolds, he laughs, out and in again; night
// falls, the window stays open; midnight: krek, krek, a dark shape under a wide hat steals the fritters; "Tolong, Nini!"; the lamp: the shape hides under the food
// cover; she lifts it: a monkey; it eats on the sill while she explains; they shut and bar the window) -> pintu (from then on: Utuh uses the door; the monkey
// comes back the next day, and knocks).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {LX, ZF, WT, JCX, PCX, JL, KAI, DX, DP, RZ0, JD, JDX, TOP, PIRING, SAKLAR, LUAR_Z, UTUH_L, UTUH_A, NINI_M, NINI_A, MALING, UTUH_N, NINI_N, AMBANG, NINI_J, UTUH_J, TUNGKU} from './jendelaData';
import {T, NAIK, TURUN, KELUAR, MASUK, AMBIL, ANGKAT, NYALA, TUTUP, KUNCI, BUKA, TUTUP_P, TOK, BUKA2} from './waktu';
import type {BalonK, PoseM} from './jendelaKit';
import {lampuAt} from './look';
export {TOTAL, shotAt};

type Mon = {p: V3; pose: PoseM; v?: number; dir?: 1 | -1; s?: number; rz?: number; sq?: number; bayang?: boolean};
export type JendelaFx = {daun: [number, number]; kunci: number; daunL: number; daunLama: number; pintu: number; pisang: number; tudung: {p: V3; s: number; rz: number} | null; gelapT: number; siluet: {p: V3; v: number; mata: boolean; k: number} | null; monyet: Mon | null; teman: number;
  balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null; kilau: {p: V3; k: number}[]; garis: {p: V3; k: number; dir?: 1 | -1; s?: number}[]; api: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: JendelaFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.7, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.0, p[2]];
/** a leap from a to b in [t0, t1], h high */
const loncat = (t: number, [t0, t1]: [number, number], a: V3, b: V3, h: number): V3 => { const u = cl((t - t0) / (t1 - t0)), p = mix(a, b, u); p[1] += 4 * h * u * (1 - u); return p; };
let MON: V3 = [...MALING], TUD: V3 = [...PIRING]; export const monyetNow = () => MON, tudungNow = () => TUD;
/** where the free edge of a shutter is; a 0 closed .. 1 open */
const tepiDaun = (a: number, kanan: boolean): V3 => { const q = 2.55 * a; return kanan ? [DX + JD.x1 - 0.5 * Math.cos(q), 1.05, RZ0 + 0.03 + 0.5 * Math.sin(q)] : [DX + JD.x0 + 0.5 * Math.cos(q), 0.86, RZ0 + 0.03 + 0.5 * Math.sin(q)]; };

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: JendelaFx = {daun: [1, 1], kunci: 0, daunL: 1, daunLama: 1, pintu: 0, pisang: 6, tudung: null, gelapT: 0, siluet: null, monyet: null, teman: 0, balon: null, kilau: [], garis: [], api: false};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; while moving the view follows the motion */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}, y = 0) => { const [x, z] = pathAt(keys.map(([s, a, b]) => [F(s), a, b]), f); let mv = false; for (let i = 1; i < keys.length; i++) if (f >= F(keys[i - 1][0]) && f < F(keys[i][0]) && Math.abs(keys[i][1] - keys[i - 1][1]) >= 0.6) mv = true;   /* v2: short steps keep facing the camera; no 1-frame front flash on a key */ return add(who, [x, y, z], list, mv ? {...o, view: undefined, dir: undefined} : o); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.76, right = true) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };

  if (sh === 'thumb') {
    add('utuh', DP(-0.5, 0.2, 0.25), [[-20, 'lompat', 'shock']], {gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: 1});
    add('malinglama', [DX + JDX + 0.18, JD.y0 + 0.09, RZ0 + 0.06], [[-20, 'squat', 'smirk']], {gaze: 'cam', seed: 5, view: 'front', dir: 1, held: {L: 'karungK'}});
    add('niniijah', DP(0.46, 0, -0.75), [[-20, 'ears', 'shock']], {gaze: 'cam', seed: 6, view: 'front'}); fx.tudung = {p: PIRING, s: 0.8, rz: 0};
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const X = LX + JCX, D: V3 = [X, 0, ZF - 0.72], L: V3 = [X + 0.05, 0, ZF + 0.6], O: [number, number] = [T.keluar - 0.12, T.keluar + 0.4], I: [number, number] = [T.masuk + 0.0, T.masuk + 0.5];
    if (t < I[1] + 0.55) { const p = t < O[1] + 0.02 ? loncat(t, O, D, L, 0.68) : t < I[1] ? loncat(t, I, L, D, 0.68) : mix(D, [X + 0.75, 0, ZF - 0.72], k01(I[1], I[1] + 0.5));
      add('bocahbanjar', p, [[-20, 'idle', 'grin'], [F(O[0]), 'lompat', 'grin'], [F(O[1]), 'bounce', 'happy'], [F(I[0]), 'lompat', 'grin'], [F(I[1]), 'lari', 'grin']], {seed: 3, view: di(I[0], I[1]) ? 'back' : t > I[1] ? undefined : 'front', dir: 1, gaze: di(I[0], I[1] + 1) ? undefined : 'cam'}); }
    add('kaibanjar', KAI, [[-20, 'idle', 'neutral'], [F(0.3), 'talk', 'neutral'], [F(T.jangan - 0.06), 'point', 'angry'], [F(T.nanti - 0.1), 'geleng', 'worried'], [F(4.95), 'ears', 'shock']], {gaze: t < T.jangan - 0.1 ? 'cam' : [LX + JCX, 0.9, ZF], aim: true, seed: 6, view: 'front', talk: says(t, 0, T.kemalinganE)});
    // the thief: up to the window from inside, out with the sack, away on tiptoe
    if (t > 3.95) { const A: V3 = [X + 0.1, 0, ZF - 0.72], B: V3 = [X - 0.1, 0, ZF + 0.62], C: [number, number] = [4.62, 5.16]; if (t < C[1]) { const p = t < C[0] ? mix([X + 1.0, 0, ZF - 0.75], A, sm(k01(3.95, 4.4))) : loncat(t, C, A, B, 0.56); add('malinglama', p, [[0, 'idle', 'smirk'], [F(4.3), 'squat', 'smirk']], {seed: 5, view: 'front', dir: 1, gaze: 'cam', held: {L: 'karungK'}}); }
      else jalan('malinglama', [[C[1], B[0], B[2]], [C[1] + 0.12, B[0], B[2]], [6.7, B[0] - 1.35, B[2] + 0.05]], [[F(C[1]) - 14, 'squat', 'smirk'], [F(C[1]), 'idle', 'smirk'], [F(C[1] + 0.12), 'walk', 'smug']], {seed: 5, view: 'front', dir: 1, pace: 2.1, gaze: 'cam', held: {L: 'karungK'}}); }
  } else if (sh === 'sore') {
    // ================= that afternoon, on the deck =================
    const N = 7.72, J: V3 = [JCX + 0.12, 0, ZF + 0.62], S = [-0.32, -0.28]; fx.pintu = 0;
    if (t < NAIK[0]) jalan('utuh', [[6.2, -2.7, 0.1], [N, S[0], S[1]], [9.38, S[0], S[1]], [NAIK[0] - 0.04, J[0], J[2]]], [[0, 'walk', 'happy'], [F(N), 'idle', 'neutral'], [F(T.malas - 0.05), 'slump', 'tired'], [F(9.05), 'idle', 'smirk'], [F(9.38), 'lari', 'grin']], {seed: 2, view: 'front', dir: 1, pace: 2.2, gaze: di(N, T.malas + 0.1) ? [PCX, 1, ZF] : di(T.malas, 9.0) ? 'cam' : t < 9.38 && t > 9 ? [JCX, 1, ZF] : undefined});
    else add('utuh', loncat(t, NAIK, J, [JCX + 0.06, JL.y0 + 0.03, ZF - WT / 2 + 0.02], 0.34), [[F(NAIK[0]) - 14, 'lari', 'grin'], [F(NAIK[0]), 'lompat', 'grin'], [F(NAIK[1] + 0.05), 'squat', 'grin']], {seed: 2, view: 'back', dir: 1});
    bal(T.malas + 0.05, 9.42, [S[0] + 0.46, 1.4, S[1] - 0.15], 'putar', 0.78, false);
  } else if (sh === 'dapur') {
    // ================= the kitchen, one take =================
    fx.api = t < 29; const LUAR: V3 = [DX - 0.42, 0, LUAR_Z];
    // ---- Utuh ----
    const uo: Partial<PersonP> = {seed: 2, view: 'front', dir: 1};
    if (t < TURUN[1]) add('utuh', t < TURUN[0] ? AMBANG : loncat(t, TURUN, AMBANG, UTUH_L, 0.2), [[0, 'squat', 'grin'], [F(TURUN[0]), 'lompat', 'grin']], {...uo, gaze: 'cam'});
    else if (t < KELUAR[0]) jalan('utuh', [[TURUN[1], UTUH_L[0], UTUH_L[2]], [12.55, UTUH_L[0], UTUH_L[2]], [13.1, UTUH_A[0], UTUH_A[2]], [24.36, UTUH_A[0], UTUH_A[2]], [KELUAR[0] - 0.02, UTUH_L[0], UTUH_L[2]]], [[F(TURUN[1]) - 14, 'lompat', 'grin'], [F(TURUN[1]), 'cheer', 'grin'], [F(12.55), 'walk', 'happy'], [F(13.1), 'idle', 'surprised'], [F(T.lewat2 + 0.4), 'idle', 'smirk'], [F(T.nanti2 + 0.3), 'garuk', 'fake'], [F(T.tawa - 0.04), 'laugh', 'grin'], [F(T.ah - 0.04), 'shrug', 'smug'], [F(T.memang - 0.05), 'talk', 'smirk'], [F(T.meniru - 0.05), 'shrug', 'grin'], [F(24.0), 'idle', 'grin'], [F(24.36), 'lari', 'grin']],
      {...uo, pace: 2.4, gaze: t < 12.5 ? 'cam' : t < T.tawa - 0.1 ? adultF(NINI_A) : t < T.ah ? 'cam' : t < T.memang ? adultF(NINI_A) : 'cam', talk: says(t, T.ah, T.akuE)});
    else if (t < MASUK[1]) { const luar = t >= KELUAR[1] && t < MASUK[0], p = t < KELUAR[1] ? loncat(t, KELUAR, UTUH_L, LUAR, 0.66) : luar ? LUAR : loncat(t, MASUK, LUAR, UTUH_L, 0.66); add('utuh', p, [[F(KELUAR[0]) - 14, 'lari', 'grin'], [F(KELUAR[0]), 'lompat', 'grin'], [F(KELUAR[1]), 'cheer', 'grin'], [F(MASUK[0]), 'lompat', 'grin']], {...uo, view: t < KELUAR[1] ? 'back' : 'front', gaze: t < KELUAR[1] ? undefined : 'cam'}); }
    else if (t < 28.7) jalan('utuh', [[MASUK[1], UTUH_L[0], UTUH_L[2]], [26.92, UTUH_L[0], UTUH_L[2]], [27.2, DX - 0.1, 0.02], [27.52, DX + 1.45, -0.15], [27.72, DX + 2.3, 0.35], [28.6, DX + 2.32, 0.4]], [[F(MASUK[1]) - 20, 'lompat', 'grin'], [F(MASUK[1]), 'cheer', 'grin'], [F(26.92), 'lari', 'happy']], {...uo, pace: 2.4, gaze: 'cam'});
    else if (t > 31.9 && t < 64.0 || t >= 64.0) {
      const A = [DX + 1.87, -2.3], N = UTUH_N;
      jalan('utuh', [[31.9, DX + 3.1, -3.0], [32.55, DX + 1.95, -2.75], [33.0, A[0], A[1]], [38.2, A[0], A[1]], [38.72, N[0], N[2]], [62.66, N[0], N[2]], [63.12, DX - 0.1, -0.22], [63.55, DX - 1.0, -0.75], [63.9, UTUH_J[0], UTUH_J[2]], [65.5, UTUH_J[0], UTUH_J[2]], [65.95, DX - 0.86, -1.3]],
        [[0, 'walk', 'tired'], [F(33.0), 'kucek', 'tired'], [F(T.krek1 + 0.06), 'idle', 'surprised'], [F(T.krek2 + 0.05), 'idle', 'worried'], [F(T.gasp - 0.02), 'lompat', 'shock'], [F(36.1), 'gemetar', 'shock'], [F(38.2), 'lari', 'panik'], [F(38.72), 'kepak', 'panik'], [F(T.adaMaling), 'point', 'panik'], [F(T.pisang - 0.05), 'kepak', 'panik'], [F(T.dicuriE + 0.15), 'gemetar', 'shock'], [F(NYALA + 0.12), 'ears', 'surprised'], [F(T.kekeh + 0.3), 'idle', 'worried'], [F(T.itu + 0.1), 'idle', 'worried'], [F(T.monyet + 0.06), 'lompat', 'shock'], [F(T.monyetE + 0.35), 'laugh', 'grin'], [F(T.lewat4 - 0.1), 'idle', 'happy'], [F(T.tapi - 0.05), 'idle', 'surprised'], [F(T.membuat), 'scratch', 'fake'], [F(T.lagi2), 'idle', 'surprised'], [F(T.bisa - 0.05), 'rub', 'worried'], [F(T.jatuhE + 0.3), 'idle', 'fake'], [F(62.66), 'lari', 'happy'], [F(63.9), 'give', 'happy'], [F(65.5), 'walk', 'happy'], [F(65.95), 'cheer', 'grin'], [F(T.itu4 - 0.02), 'hormat', 'proud'], [F(67.35), 'slump', 'tired']],
        {...uo, pace: 2.6, aim: di(T.adaMaling, T.pisang), sweat: di(T.gasp, T.monyetE), gaze: t < T.krek1 ? 'cam' : t < T.krek2 ? [DX - 0.4, 1.1, RZ0] : t < T.gasp ? PIRING : t < 36.1 ? 'cam' : t < 38.2 ? adultF(MALING) : t < T.adaMaling ? 'cam' : t < T.pisang ? [MALING[0], 0.6, MALING[2]] : t < T.dicuriE + 0.1 ? 'cam' : t < NYALA ? [MALING[0], 0.6, MALING[2]] : t < T.monyet + 0.05 ? [MALING[0], 0.35, MALING[2]] : t < T.monyetE + 0.4 ? MON : t < T.lewat4 ? 'cam' : t < T.tapi ? adultF(NINI_N) : t < T.lagi2 - 0.1 ? [DX + JDX, 0.9, RZ0] : t < T.bisa ? adultF(NINI_N) : t < 62 ? 'cam' : t < 63.9 ? undefined : t < 65.5 ? [DX + JDX, 1, RZ0] : t < 67.35 ? 'cam' : [DX + JDX, 1, RZ0], talk: says(t, T.tolong, T.dicuriE)});
    }
    if (t >= 63.9 && t < 65.5) { const u = P[P.length - 1]; if (u.who === 'utuh') { u.view = 'back'; u.reach = {p: tepiDaun(fx.daun[0], false), k: 0}; } }
    // ---- Nini Ijah ----
    const no: Partial<PersonP> = {seed: 6, view: 'front', pace: 2.0}, W1 = 26.98, W2 = 27.28, PM: V3 = DP(0.4, 0, -0.84);
    if (t < 29.95) { const i = jalan('niniijah', [[0, NINI_M[0], NINI_M[2]], [12.75, NINI_M[0], NINI_M[2]], [13.15, NINI_A[0], NINI_A[2]], [W1, NINI_A[0], NINI_A[2]], [W2 + 0.1, PM[0], PM[2]], [28.45, PM[0], PM[2]], [28.95, DX + 1.66, -0.95], [29.3, DX + 1.87, -1.75], [29.6, DX + 1.95, -2.8], [29.95, DX + 3.1, -3.1]], [[0, 'adukPanci', 'happy'], [F(TURUN[1] - 0.05), 'lompat', 'shock'], [F(TURUN[1] + 0.6), 'idle', 'surprised'], [F(12.75), 'walk', 'worried'], [F(T.nini), 'idle', 'worried'], [F(T.nini + 0.55), 'geleng', 'worried'], [F(T.lewat2 - 0.06), 'point', 'worried'], [F(T.nanti2 - 0.1), 'talk', 'worried'], [F(T.rumah + 0.5), 'geleng', 'worried'], [F(T.maling2E + 0.2), 'idle', 'surprised'], [F(T.ah + 0.35), 'cross', 'angry'], [F(KELUAR[1] - 0.1), 'idle', 'shock'], [F(MASUK[1] - 0.1), 'facepalm', 'tired'], [F(W1), 'walk', 'tired'], [F(W2 + 0.1), 'give', 'happy'], [F(28.2), 'yawn', 'yawn'], [F(28.45), 'walk', 'tired']],
        {...no, aim: di(T.lewat2 - 0.1, T.nanti2 - 0.1) || t < 11, held: t < 26.8 ? {[t < 11 ? 'R' : 'L']: 'sutil'} : undefined, gaze: t < TURUN[1] ? [DX + TUNGKU.x, 0.6, TUNGKU.z] : t < T.lewat2 - 0.1 ? kidF(UTUH_A) : t < T.nanti2 - 0.1 ? [DX + 1.9, 1.1, -2.2] : t < 23.9 ? kidF(UTUH_A) : t < MASUK[1] ? [DX - 0.4, 1, RZ0] : t < W1 ? 'cam' : di(W2, 28.2) ? PIRING : 'cam', talk: says(t, T.lewat2, T.maling2E)});
      if (di(W2 + 0.05, 28.2)) { const h = sm((t - 27.38) / 0.22) * (1 - sm((t - 27.86) / 0.2)); i.reach = {p: [PIRING[0] - 0.04, TOP + 0.6 + 0.34 * h, PIRING[2] + 0.05], k: sm((t - W2 - 0.05) / 0.1) * (1 - sm((t - 28.08) / 0.12))}; } }
    if (t > 41.85) {
      const S = DP(2.26, 0, -1.92), N = NINI_N;
      const i = jalan('niniijah', [[41.85, DX + 3.1, -3.0], [42.3, DX + 1.95, -2.75], [42.5, DX + 1.87, -2.3], [42.92, S[0], S[2]], [44.42, S[0], S[2]], [44.72, DX + 1.74, -1.08], [44.95, DX + 1.34, -0.88], [45.16, N[0], N[2]], [62.98, N[0], N[2]], [63.45, DX + 0.3, -1.0], [64.05, NINI_J[0], NINI_J[2]], [65.5, NINI_J[0], NINI_J[2]], [65.95, DX + 0.16, -1.22]],
        [[0, 'walk', 'surprised'], [F(42.92), 'give', 'surprised'], [F(NYALA + 0.3), 'idle', 'surprised'], [F(T.kekeh - 0.05), 'laugh', 'grin'], [F(44.42), 'walk', 'happy'], [F(T.lihat - 0.03), 'point', 'grin'], [F(46.85), 'give', 'happy'], [F(T.itu), 'give', 'grin'], [F(49.5), 'idle', 'happy'], [F(T.lewat4 - 0.04), 'talk', 'happy'], [F(T.tidak), 'geleng', 'happy'], [F(T.tapi - 0.04), 'point', 'worried'], [F(T.membuat), 'shrug', 'worried'], [F(56.35), 'geleng', 'angry'], [F(T.lagi2 - 0.02), 'talk', 'worried'], [F(T.bisa), 'geleng', 'worried'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(62.45), 'idle', 'happy'], [F(62.98), 'walk', 'happy'], [F(64.05), 'give', 'happy'], [F(65.5), 'walk', 'happy'], [F(65.95), 'idle', 'happy'], [F(T.itu4 - 0.05), 'proud', 'proud'], [F(67.4), 'laugh', 'happy']],
        {...no, aim: di(T.lihat - 0.05, 46.85) || di(T.tapi - 0.1, T.membuat), gaze: t < 42.9 ? [MALING[0], 0.6, MALING[2]] : t < NYALA + 0.1 ? SAKLAR : t < 46.8 ? [MALING[0], 0.35, MALING[2]] : t < T.monyetE + 0.2 ? [MALING[0], 0.4, MALING[2]] : t < 49.6 ? PIRING : t < T.tapi - 0.05 ? kidF(UTUH_N) : t < T.membuat ? [DX + JDX, 0.9, RZ0] : t < T.siapa + 0.5 ? kidF(UTUH_N) : t < T.lagi2 - 0.1 ? [DX + JDX, 0.9, RZ0] : t < T.mungkin - 0.1 ? kidF(UTUH_N) : t < 62.98 ? 'cam' : t < 65.5 ? [DX + JDX, 1, RZ0] : t < 67.4 ? 'cam' : [DX - 0.86, 0.7, -1.3], talk: says(t, T.lihat, T.monyetE) || says(t, T.lewat4, T.jatuhE)});
      if (di(42.92, NYALA + 0.35)) i.reach = {p: [SAKLAR[0], SAKLAR[1] + (t > NYALA - 0.02 ? -0.03 : 0.02), SAKLAR[2] + 0.06], k: sm((t - 42.95) / 0.22) * (1 - sm((t - NYALA - 0.15) / 0.2))};
      if (di(46.85, 49.6)) i.reach = {p: [0, 0, 0], k: sm((t - 46.88) / 0.25) * (1 - sm((t - 49.42) / 0.16))};
      if (di(64.05, 65.5)) { i.view = 'back'; i.reach = {p: [0, 0, 0], k: sm((t - 64.05) / 0.12) * (1 - sm((t - 65.3) / 0.18))}; }
    }
    // ---- the food cover, the thief, the monkey ----
    const HUT: V3 = [MALING[0], 0.6, MALING[2] + 0.02], LANTAI: V3 = [MALING[0], 0.035, MALING[2] + 0.02], ATAS: V3 = [MALING[0] + 0.02, 1.0, MALING[2] - 0.04], MEJA_T: V3 = [PIRING[0], TOP + 0.02, PIRING[2] + 0.08], u0 = T.krek2 - 0.02;
    let tp: V3 = MEJA_T, rz = 0, s = 0.8;
    if (t < 30) { const h = sm((t - 27.38) / 0.22) * (1 - sm((t - 27.86) / 0.2)); tp = [MEJA_T[0], MEJA_T[1] + 0.34 * h, MEJA_T[2]]; rz = 0.12 * h; }
    else if (t < u0) { rz = 0; }
    else if (t < NYALA) { const PINDAH = 36.05, belakang = t < PINDAH, up = sm((t - u0 - 0.04) / 0.3), g = belakang ? 0 : 0.012 * Math.abs(Math.sin(t * 9));
      // it rises behind the table with the cover on its head (seen for half a second), then, while we look at Utuh, it has come round to the front
      const v = t < AMBIL - 0.45 ? 0 : t < AMBIL - 0.22 ? 1 : t < AMBIL + 0.12 ? 2 : t < AMBIL + 0.4 ? 1 : t < AMBIL + 0.62 ? 2 : t < AMBIL + 0.9 ? 1 : 0, y0 = belakang ? -0.62 + 0.8 * up : g, B: V3 = [PIRING[0] - 0.02, y0, -1.98];
      fx.siluet = {p: belakang ? B : [MALING[0], g, MALING[2]], v, mata: (belakang ? t > u0 + 0.36 : true) && (t * 30 | 0) % 74 > 3, k: 1.3}; const rim = (belakang ? B[1] : g) + 0.6;
      if (belakang) { const k = sm((rim - 0.5) / 0.1); tp = [MEJA_T[0] - 0.02 * k, Math.max(MEJA_T[1], rim), MEJA_T[2] + (B[2] + 0.02 - MEJA_T[2]) * k]; s = 0.8 + 0.12 * k; rz = 0.07 * Math.sin((t - u0) * 17) * Math.exp(-(t - u0) * 3); } else { tp = [HUT[0], rim, HUT[2]]; s = 0.92; } fx.gelapT = 1; }
    else if (t < ANGKAT[0]) { const k = k01(NYALA, NYALA + 0.17), g = t > NYALA + 0.3 ? 1 : 0; tp = mix(HUT, LANTAI, k * k); const loncatKecil = [44.75, 46.6, 47.2].reduce((a, q) => a + (t > q && t < q + 0.22 ? Math.sin(Math.PI * (t - q) / 0.22) : 0), 0); tp[1] += 0.07 * loncatKecil; rz = g * 0.018 * Math.sin(t * 34) + 0.05 * loncatKecil; s = 0.92; }
    else if (t < 48.9) { const k = sm(k01(ANGKAT[0], ANGKAT[1])); tp = mix(LANTAI, ATAS, k); rz = -0.24 * k; s = 0.92; }
    else if (t < 49.45) { const k = sm(k01(48.9, 49.42)); tp = mix(ATAS, MEJA_T, k); tp[1] += 0.18 * Math.sin(Math.PI * k); rz = -0.24 * (1 - k); s = 0.92 - 0.12 * k; }
    fx.tudung = {p: tp, s, rz}; TUD = tp; fx.pisang = t < 27.5 ? 3 : t < AMBIL - 0.02 ? 6 : t < AMBIL + 0.52 ? 5 : 4;
    if (di(46.85, 49.6)) { const i = P[P.length - 1]; if (i.who === 'niniijah') i.reach!.p = [tp[0] - Math.sin(rz) * s * 0.6 * -1, tp[1] + s * 0.66, tp[2] + 0.05]; }
    const SILL: V3 = [DX + JDX - 0.04, JD.y0 - 0.15, RZ0 + 0.15], LM: [number, number] = [49.12, 49.62], PG: [number, number] = [56.42, 56.92];
    if (t > ANGKAT[0] - 0.04 && t < LM[0]) { const q = t - T.monyet; fx.monyet = {p: [...MALING], pose: q > 0.62 ? 'nyengir' : 'beku', v: 0, dir: 1, sq: q < 0 ? 0.1 : 0.12 * Math.exp(-q * 7) * Math.cos(q * 26)}; }
    else if (di(LM[0], LM[1])) fx.monyet = {p: loncat(t, LM, [...MALING], SILL, 0.42), pose: 'lompat', dir: -1, bayang: false};
    else if (di(LM[1], PG[0])) fx.monyet = {p: SILL, pose: 'duduk', v: (Math.floor(t * 6) % 2) + (Math.floor(t / 1.4) % 2) * 2, bayang: false, sq: 0.08 * Math.exp(-(t - LM[1]) * 8)};
    else if (di(PG[0], PG[1])) fx.monyet = {p: loncat(t, PG, SILL, [DX + JDX + 0.3, 0, RZ0 - 1.5], 0.5), pose: 'lompat', dir: 1, bayang: false};
    if (fx.monyet) MON = [fx.monyet.p[0], fx.monyet.p[1] + 0.4, fx.monyet.p[2]];
    fx.teman = sm((t - T.membuat - 0.1) / 0.25) * (1 - sm((t - 56.4) / 0.2));
    // ---- the shutters: they creak in the night, they are shut and barred ----
    { const kr = (q: number) => t > q && t < q + 0.9 ? Math.sin((t - q) * 9) * Math.exp(-(t - q) * 3.4) : 0, malam = t > 28.3 && t < 43 ? 0.03 * Math.sin(t * 1.7) : 0; fx.daun = [1 - 0.05 + malam - 0.34 * Math.max(0, kr(T.krek1 - 0.04)) - 0.12 * Math.max(0, kr(T.krek2 - 0.04)), 1 - 0.05 - malam * 0.7 - 0.05 * Math.max(0, kr(T.krek1))]; const c = sm(k01(TUTUP[0], TUTUP[1])); fx.daun = [fx.daun[0] * (1 - c), fx.daun[1] * (1 - c)]; fx.kunci = sm(k01(KUNCI[0], KUNCI[1])); }
    if (di(64.05, 65.5)) { const i = P.find((q) => q.who === 'niniijah')!; const a = tepiDaun(fx.daun[1], true), q = Math.PI / 2 * fx.kunci, b: V3 = [DX + JD.x1 + 0.1 - 0.5 * Math.sin(q), 1.1 + 0.5 * Math.cos(q), RZ0 + 0.2]; i.reach!.p = mix(a, b, sm((t - TUTUP[1] + 0.05) / 0.16)); }
    if (di(63.9, 65.5)) { const i = P.find((q) => q.who === 'utuh')!; i.reach = {p: tepiDaun(fx.daun[0], false), k: sm((t - 63.95) / 0.14) * (1 - sm((t - 64.75) / 0.2))}; }
    // ---- thoughts ----
    bal(T.rumah - 0.1, T.maling2E + 0.35, [NINI_A[0] + 0.02, 1.86, NINI_A[2] - 0.25], 'maling', 0.72, false); bal(T.maling - 0.05, 24.1, [UTUH_A[0] + 0.42, 1.38, UTUH_A[2] - 0.2], 'tiru', 0.78, false); bal(T.melompat3, T.jatuhE + 0.4, [UTUH_N[0] - 0.36, 1.42, UTUH_N[2] - 0.35], 'jatuh', 0.74);
    if (t > KUNCI[1]) { const k = sm((t - KUNCI[1]) / 0.2) * (1 - sm((t - 66.4) / 0.3)); fx.kilau.push({p: [DX + JDX - 0.3, 1.35, RZ0 + 0.25], k}, {p: [DX + JDX + 0.34, 0.86, RZ0 + 0.25], k}); }
  } else if (sh === 'pintu') {
    // ================= from then on: the door; the next day a polite guest =================
    fx.daunL = 0; fx.pintu = sm(k01(BUKA[0], BUKA[1])) * (1 - sm(k01(TUTUP_P[0], TUTUP_P[1]))) + sm(k01(BUKA2[0], BUKA2[1]));
    if (t < TUTUP_P[1]) jalan('utuh', [[68.7, -3.3, -0.05], [70.15, 1.32, -0.42], [70.55, PCX, -0.72], [71.5, PCX + 0.02, ZF - 0.95]], [[0, 'walk', 'happy'], [F(69.5), 'walk', 'smirk'], [F(70.1), 'walk', 'grin']], {seed: 2, view: 'back', dir: 1, pace: 2.3});
    if (t > BUKA2[0] - 0.1) { add('utuh', [PCX + 0.2, 0, ZF - 0.36], [[0, 'idle', 'surprised'], [F(BUKA2[1] + 0.25), 'wave', 'grin']], {seed: 2, view: 'front', dir: 1, gaze: [PCX - 0.6, 0.4, ZF + 0.5]}); add('niniijah', [PCX - 0.12, 0, ZF - 1.0], [[0, 'idle', 'surprised'], [F(BUKA2[1] + 0.35), 'idle', 'happy']], {seed: 6, view: 'front', gaze: [PCX - 0.6, 0.4, ZF + 0.5]}); }
    const D0 = 73.1, D1 = 73.38, A: V3 = [JCX + 0.35, 0, ZF + 0.62], B: V3 = [PCX - 0.46, 0, ZF + 0.36], J1 = 74.68;
    if (t > D0 && t < D1) fx.monyet = {p: [A[0], 2.05 * (1 - Math.pow(k01(D0, D1), 2)), A[2]], pose: 'berdiri', bayang: false};
    else if (di(D1, D1 + 0.2)) fx.monyet = {p: A, pose: 'berdiri', sq: 0.16 * Math.exp(-(t - D1) * 12)};
    else if (di(D1 + 0.2, J1)) { const k = k01(D1 + 0.2, J1); fx.monyet = {p: mix(A, B, k), pose: 'jalan', v: Math.floor(t * 11) % 4, dir: 1}; }
    else if (di(J1, BUKA2[0] + 0.12)) { const n = TOK.some((q) => t >= q - 0.03 && t < q + 0.09); fx.monyet = {p: B, pose: 'ketuk', v: n ? 1 : 0, dir: 1}; TOK.forEach((q) => { const k = (t - q) / 0.2; if (k > 0 && k < 1) fx.garis.push({p: [B[0] + 0.42, 0.52, B[2] + 0.04], k, dir: 1, s: 0.24}); }); }
    else if (t >= BUKA2[0] + 0.12) fx.monyet = {p: B, pose: 'lambai', v: Math.floor(t * 7) % 2, dir: 1};
    if (fx.monyet) MON = [fx.monyet.p[0], fx.monyet.p[1] + 0.4, fx.monyet.p[2]]; else MON = [A[0], 0.4, A[2]];
    { const k = sm((t - 72.0) / 0.2) * (1 - sm((t - 73.0) / 0.2)); fx.kilau.push({p: [JCX - 0.2, 1.3, ZF + 0.1], k}, {p: [JCX + 0.3, 0.9, ZF + 0.1], k}); }
  }
  if (sh === 'dapur') P.forEach((q) => { (q as any).halo = cl((q.p[2] + 2.0) / 0.5) * lampuAt(t); });   // no glow on the wall of the back room
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
