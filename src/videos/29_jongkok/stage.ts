// STAGE - "Jangan Makan Sambil Jongkok, Nanti Ususnya Turun". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: the elder warns, a boy eats squatting, "usus" slides down in the bubble) -> pulang (one take on the
// deck, 67 s: Kakek Amir comes home from the sea with a yellow bucket, an octopus looks out of it; La Udi squats right in front of it with his plate; Kakek scolds, La
// Udi jokes; one, two, three mouthfuls while an arm sneaks out of the bucket behind him; something cold at his waist; he looks down: a long thing hangs from under
// his shirt; panic; Kakek lifts the shirt: PLOP, the octopus; Kakek explains; numb legs, he tumbles; he sits down properly) -> sejak (another day, both sit
// cross-legged) -> laut (under water: the octopus hugs a stilt and misses La Udi's waist).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {LX, EMBER, UDI, UDI_B, KAKEK_T, KAKEK_J, KAKEK_M, KAKEK_A, PIRING_L, UDI_S, KAKEK_S, LEG_B, LEG_T, UX, GUR, BANGKU, PL, ZF} from './jongkokData';
import {T, TARUH, JONGKOK, JULUR, PINDAH, BERDIRI, KELUAR, SINGKAP, PLOP, JATUH, SILA} from './waktu';
import type {BalonK, EmberP} from './jongkokKit';
export {TOTAL, shotAt};

export type JongkokFx = {ember: EmberP | null; julur: number; piring: {p: V3; n: number; rz?: number} | null; angka: {p: V3; w: string; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null; kilau: {p: V3; k: number}[];
  plop: {p: V3; k: number} | null; cipratan: {p: V3; k: number; s?: number} | null; dingin: {p: V3; k: number} | null; semut: {p: V3; k: number} | null; pusing: {p: V3; k: number} | null; debu: {p: V3; k: number} | null; bangku: boolean; rindu: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: JongkokFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** a walk along keys: every leg starts and stops softly (pathAt ran at full speed into a stop) */
const jejak = (K: [number, number, number][], f: number): [number, number] => { if (f <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (f - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * sm(u)]; } const k = K[K.length - 1]; return [k[1], k[2]]; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.7, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.0, p[2]];
/** the octopus blinks now and then */
const mataG = (f: number): 'buka' | 'kedip' => f % 83 < 4 || (f + 40) % 131 < 4 ? 'kedip' : 'buka';
const PINTU_X = (PL.x0 + PL.x1) / 2;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: JongkokFx = {ember: null, julur: 0, piring: null, angka: [], balon: null, kilau: [], plop: null, cipratan: null, dingin: null, semut: null, pusing: null, debu: null, bangku: false, rindu: false};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; while moving far the view follows the motion, short steps keep facing the camera */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = jejak(keys.map(([s, a, b]) => [F(s), a, b]), f); let d = 0; for (let i = 1; i < keys.length; i++) if (f >= F(keys[i - 1][0]) && f < F(keys[i][0]) && Math.abs(keys[i][1] - keys[i - 1][1]) >= 0.6) d = Math.sign(keys[i][1] - keys[i - 1][1]); return add(who, [x, 0, z], list, d ? {...o, view: 'side', dir: d as 1 | -1, gaze: undefined} : o); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.76, right = true) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const tanda = (a: number, b: number) => { const k = k01(a, b); return k > 0 && k < 1 ? k : 0; };

  if (sh === 'thumb') {
    fx.bangku = true; add('laudi', [BANGKU.x, BANGKU.h, BANGKU.z + BANGKU.d / 2 + 0.03], [[-20, 'jkKaget', 'shock']], {jongkok: 1, held: {L: 'piringnasi3'}, gurita: {mode: 'lengan', k: 1, pj: 0.8}, gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: 1});
    add('kakekamir', [0.74, 0, -0.06], [[-20, 'point', 'shock']], {gaze: [BANGKU.x + 0.3, 0.2, BANGKU.z + 0.2], aim: true, seed: 6, view: 'front', reach: {p: [0.42, 0.52, 0.2], k: 1}}); fx.ember = {p: [-0.66, 0, -0.12], isi: 0};
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const N = T.nanti, eat = t > 1.2 && t < N - 0.1;
    add('bocahbuton', LEG_B, [[-20, 'jkSuap', 'happy'], [F(0.5), 'jkMakan', 'happy'], [F(T.jangan + 0.2), 'jkSuap', 'grin'], [F(T.jangan + 0.55), 'jkMakan', 'happy'], [F(N - 0.1), 'jkDiam', 'surprised'], [F(T.turun - 0.05), 'jkKaget', 'shock']], {jongkok: 1, held: {L: 'piringnasi2', ...(t > 0.45 && t < N - 0.1 ? {R: 'kepalnasi'} : {})}, seed: 3, view: 'front', dir: 1, gaze: t < T.jangan ? 'cam' : t < T.jangan + 0.6 ? adultF(LEG_T) : t < N ? 'cam' : t < T.turun ? adultF(LEG_T) : 'cam', sweat: t > T.turun}); void eat;
    add('tetuabuton', LEG_T, [[-20, 'idle', 'neutral'], [F(0.3), 'talk', 'neutral'], [F(T.jangan - 0.06), 'point', 'angry'], [F(N - 0.1), 'geleng', 'worried'], [F(T.turun + 0.1), 'talk', 'worried']], {gaze: t < T.jangan - 0.1 ? 'cam' : kidF(LEG_B), aim: true, seed: 6, view: 'front', talk: says(t, 0, T.turunE)});
    bal(N + 0.05, 5.52, [LEG_B[0] - 0.06, 1.36, LEG_B[2] - 0.2], 'turun', 0.8);
  } else if (sh === 'pulang') {
    // ================= the deck by the sea, one take =================
    const KD = 8.3;   // Kakek stands, the bucket goes down
    // ---- the bucket and the octopus in it ----
    { const isi = t < 29.2 || t > 56.6 ? 1 : 0, A: V3 = [KAKEK_T[0] - 0.3, 0.09, KAKEK_T[2] + 0.02]; if (t >= TARUH[0]) { const k = sm(k01(...TARUH)), goyang = di(24.7, 29.2) ? 0.02 * Math.sin(t * 9) : di(TARUH[1], TARUH[1] + 0.5) ? 0.05 * Math.exp(-(t - TARUH[1]) * 7) * Math.sin((t - TARUH[1]) * 30) : 0;
        fx.ember = {p: mix(A, EMBER, k), isi: isi as 0 | 1, mata: mataG(f), lx: di(10.6, 29.2) ? -1 : t > 56 ? -0.5 : 0, naik: t < 9.4 ? 1 : t < T.kakek2 ? 1 : t < 17.6 ? sm(1 - k01(14.7, 15.0)) : t < 24.2 ? sm(k01(17.6, 18.0)) : 1, rz: goyang}; }
      fx.julur = t < PINDAH - 0.3 ? sm(k01(...JULUR)) : 0; }
    // ---- La Udi ----
    const uo: Partial<PersonP> = {seed: 2, view: 'front', dir: 1}, s0 = T.satu, s1 = T.dua, s2 = T.tiga, n = t < s0 + 0.35 ? 3 : t < s1 + 0.3 ? 2 : t < s2 + 0.3 ? 1 : 0, piring = `piringnasi${n}`;
    const D: [number, number] = [PINTU_X, ZF - 0.75], A = T.udi1 - 0.35, S1: [number, number] = [-0.62, 0.05];
    const gur: PersonP['gurita'] = t < PINDAH ? undefined : t < KELUAR[0] ? {mode: 'benjol'} : t < PLOP - 0.02 ? {mode: 'lengan', k: sm(k01(...KELUAR)), pj: 0.48, liar: di(T.ususku3 - 0.1, T.kakek5 - 0.2) || di(T.tolong - 0.1, T.tolongE)} : {mode: 'peluk', k: 1, pj: 0.34, liar: t < PLOP + 0.5, mata: di(T.tawaK, 49.7) || di(T.gurita2 - 0.1, T.dari2) ? 'senang' : mataG(f)};
    if (t >= A && t < JONGKOK[0] + 0.02) {
      const u = jalan('laudi', [[A, D[0], D[1]], [A + 0.42, D[0], ZF + 0.5], [A + 1.25, S1[0], S1[1]], [T.laparE + 0.12, S1[0], S1[1]], [JONGKOK[0], UDI[0], UDI[2]]], [[0, 'walk', 'happy'], [F(A + 1.25), 'jkPerut', 'worried'], [F(T.laparE + 0.12), 'walk', 'grin']], {...uo, pace: 2.2, held: {L: piring}, gaze: 'cam'}); if (t < A + 0.42) { u.view = 'front'; u.dir = 1; } if (f >= F(T.laparE + 0.12) - 1) { u.view = 'front'; u.dir = 1; u.gaze = [EMBER[0], 0.4, EMBER[2]]; }
    } else if (t >= JONGKOK[0] + 0.02 && t < BERDIRI[0]) {
      const eat1 = di(T.tepat - 0.7, T.kakek2 - 0.05), eat2 = di(T.la3 - 0.1, 29.4), sua = (x: number): Act => [[F(x - 0.4), 'jkSuap', 'grin'], [F(x - 0.08), 'jkMakan', 'happy']];
      add('laudi', UDI, [[F(JONGKOK[0]) - 12, 'walk', 'grin'], [F(JONGKOK[0] + 0.02), 'jkDiam', 'grin'], [F(T.jongkok2 - 0.1), 'jkSuap', 'grin'], [F(T.jongkok2 + 0.22), 'jkMakan', 'happy'], [F(T.ember - 0.1), 'jkSuap', 'grin'], [F(T.ember + 0.2), 'jkMakan', 'happy'], [F(T.kakek2 + 0.05), 'jkDiam', 'surprised'], [F(T.udi2E), 'jkDiam', 'smirk'], [F(T.turun2E + 0.12), 'jkTawa', 'grin'], [F(T.ah - 0.04), 'jkOmong', 'smug'], [F(T.memang - 0.05), 'jkOmong', 'smirk'], [F(T.tangga), 'jkOmong', 'grin'], [F(T.tanggaE + 0.2), 'jkDiam', 'grin'],
        [F(T.la3 - 0.1), 'jkSuap', 'grin'], [F(T.la3 + 0.22), 'jkMakan', 'happy'], [F(25.35), 'jkSuap', 'grin'], [F(25.62), 'jkMakan', 'happy'], ...sua(s0), ...sua(s1), ...sua(s2), [F(29.3), 'jkDiam', 'happy'], [F(T.tiba - 0.02), 'jkKaget', 'surprised'], [F(T.ada + 0.3), 'jkDiam', 'worried'], [F(T.dingin - 0.05), 'jkKaget', 'shock'], [F(T.la4 - 0.05), 'jkDiam', 'worried']],
        {...uo, jongkok: k01(JONGKOK[0], JONGKOK[1]), held: {L: piring, ...(eat1 || eat2 ? {R: 'kepalnasi'} : {})}, gurita: gur, lookY: undefined, sweat: t > T.dingin, gaze: t < T.jongkok2 ? [EMBER[0], 0.4, EMBER[2]] : t < T.kakek2 ? 'cam' : t < T.turun2E + 0.1 ? adultF(KAKEK_M) : t < T.ah ? 'cam' : t < T.memang ? adultF(KAKEK_M) : t < T.la4 ? 'cam' : [UDI[0] + 0.3, -0.4, UDI[2] + 0.2], talk: says(t, T.ah, T.tanggaE)} as Partial<PersonP>);
    } else if (t >= BERDIRI[0] && t < 56.6) {
      const U = UDI_B, tol = T.tolong;
      const p = t < BERDIRI[1] ? mix(UDI, U, sm(k01(...BERDIRI))) : [U[0] + (di(tol, T.kakek5) ? 0.1 * Math.sin((t - tol) * 3.4) * sm(k01(tol, tol + 0.3)) * (1 - sm(k01(T.kakek5 - 0.5, T.kakek5))) : 0), 0, U[2]] as V3;
      add('laudi', p, [[F(BERDIRI[0]) - 14, 'jkDiam', 'worried'], [F(BERDIRI[0]), 'lompat', 'shock'], [F(BERDIRI[0] + 0.42), 'jkSyok', 'shock'], [F(T.panjang), 'jkSyok', 'shock'], [F(tol - 0.08), 'kepak', 'panik'], [F(T.ususku2 - 0.05), 'jkSyok', 'shock'], [F(T.turun3E - 0.1), 'kepak', 'panik'], [F(T.ususku3), 'kepak', 'shock'], [F(T.bergerak), 'jkSyok', 'panik'], [F(T.datang), 'gemetar', 'shock'], [F(T.baju2), 'jkSyok', 'worried'], [F(PLOP - 0.02), 'jkSyok', 'shock'], [F(T.gurita + 0.2), 'jkSyok', 'surprised'], [F(T.pinggang2E + 0.2), 'shrug', 'fake'], [F(T.itu + 0.1), 'shrug', 'surprised'], [F(T.gurita2), 'garuk', 'fake'], [F(T.kakek6E), 'garuk', 'grin']],
        {...uo, jongkok: 1 - k01(...BERDIRI), gurita: gur, singkap: t >= PLOP - 0.02, sweat: t < T.tawaK, gaze: t < T.gasp + 0.5 ? 'cam' : t < T.panjang ? [p[0] + 0.5, -0.3, p[2] + 0.2] : t < T.menjuntai ? 'cam' : t < tol - 0.1 ? [p[0] + 0.5, -0.3, p[2] + 0.2] : t < T.ususku2 ? KAKEK_J : t < T.turun3E ? [p[0] + 0.5, -0.3, p[2] + 0.2] : t < T.datang ? 'cam' : t < T.angkat ? adultF(KAKEK_A) : t < T.seekor ? [p[0] + 0.4, -0.4, p[2] + 0.2] : t < T.gurita + 0.2 ? 'cam' : t < T.tawaK + 0.2 ? [p[0] + 0.4, -0.4, p[2] + 0.2] : t < T.itu ? 'cam' : t < T.dari2 ? adultF(KAKEK_A) : t < T.kakek6E ? [EMBER[0], 0.3, EMBER[2]] : 'cam', talk: says(t, tol, T.bergerakE)});
    } else if (t >= 56.6) {
      // numb legs, a tumble, then he sits down properly with his plate
      const jt = t < JATUH[0] ? 0 : sm(k01(...JATUH)), si = t >= SILA, goy = di(T.kesemutan, JATUH[0]) ? sm(k01(T.kesemutan, T.kesemutanE)) : 0, hop = di(JATUH[0], JATUH[1]) ? 0.1 * Math.sin(Math.PI * k01(JATUH[0], JATUH[1])) : 0;
      add('laudi', [UDI[0] + 0.035 * goy * Math.sin(t * 13), hop, UDI[2]], [[0, 'idle', 'happy'], [F(T.kakimu - 0.1), 'idle', 'worried'], [F(T.kesemutan - 0.05), 'garukKaki', 'worried'], [F(T.dan2), 'jkSyok', 'shock'], [F(JATUH[0]), 'lompat', 'shock'], [F(JATUH[1] + 0.1), 'rub', 'worried'], [F(T.jadi + 0.2), 'garuk', 'fake'], [F(T.makan5E - 0.2), 'idle', 'happy'], [F(SILA - 0.06), 'jkDiam', 'happy'], [F(T.tenangE + 0.1), 'jkSuap', 'grin'], [F(T.tenangE + 0.45), 'jkMakan', 'happy'], [F(T.mitosE - 0.1), 'jkDiam', 'happy'], [F(T.tapi2 - 0.05), 'jkSuap', 'happy'], [F(T.duduk4 - 0.3), 'jkMakan', 'happy'], [F(T.makan6E), 'jkDiam', 'proud'], [F(T.itu5), 'jkOmong', 'proud'], [F(T.pentingE + 0.2), 'jkDiam', 'closed']],
        {...uo, jongkok: jt || si ? undefined : 1, terduduk: t >= JATUH[0] + 0.1 && !si, sila: si, held: si ? {L: 'piringnasi2', ...(di(T.tenangE + 0.35, T.mitosE - 0.15) || di(T.duduk4 - 0.35, T.makan6E - 0.05) ? {R: 'kepalnasi'} : {})} : undefined, sweat: di(T.kesemutan, T.jadi), gaze: t < T.kakimu ? adultF(KAKEK_M) : t < T.dan2 ? [UDI[0] + 0.1, -0.5, UDI[2] + 0.4] : t < T.jadi ? 'cam' : t < SILA ? adultF(KAKEK_M) : 'cam'});
      const ks = tanda(T.kakimu + 0.1, JATUH[0]); if (ks) fx.semut = {p: [UDI[0], 0.12, UDI[2] + 0.1], k: ks}; const kd = tanda(JATUH[1] - 0.04, JATUH[1] + 0.6); if (kd) fx.debu = {p: [UDI[0], 0, UDI[2] + 0.12], k: kd}; const kp = tanda(JATUH[1] + 0.02, T.makan5E - 0.1); if (kp) fx.pusing = {p: [UDI[0], 0.86, UDI[2] + 0.04], k: kp};
      if (t < SILA) fx.piring = {p: PIRING_L, n: 0}; }
    // his plate stands on the deck while he panics
    if (t >= BERDIRI[0] && t < 56.6) { const k = k01(BERDIRI[0], BERDIRI[0] + 0.34); fx.piring = {p: [UDI[0] - 0.1 + (PIRING_L[0] - UDI[0] + 0.1) * k, 0.1 * (1 - k * k) + 0.12 * Math.sin(Math.PI * k), UDI[2] + 0.06 + (PIRING_L[2] - UDI[2] - 0.06) * k], n: 0, rz: 0.5 * Math.sin(Math.PI * k)}; }
    for (const [a, b, s] of [[s0 - 0.04, s1 - 0.14, '1'], [s1 - 0.04, s2 - 0.12, '2'], [s2 - 0.04, 29.75, '3']] as [number, number, string][]) { const k = tanda(a, b); if (k) fx.angka.push({p: [UDI[0] + 0.44, 0.86, UDI[2] + 0.02], w: s, k}); }
    { const k = tanda(T.dingin + 0.08, T.la4 - 0.15); if (k) fx.dingin = {p: [UDI[0], 0.34, UDI[2] + 0.12], k}; }
    // ---- Kakek Amir ----
    const ko: Partial<PersonP> = {seed: 6, view: 'front'}, M = 13.2;
    if (t < M) jalan('kakekamir', [[5.4, 4.5, 0.1], [KD, KAKEK_T[0], KAKEK_T[2]], [T.udi1 + 0.1, KAKEK_T[0], KAKEK_T[2]], [T.udi1 + 1.6, KAKEK_J[0], KAKEK_J[2]]], [[0, 'bawaEmber', 'happy'], [F(TARUH[0]), 'raih', 'happy'], [F(TARUH[1] + 0.02), 'proud', 'grin'], [F(T.udi1 + 0.1), 'walk', 'happy'], [F(T.udi1 + 1.6), 'peel', 'happy']], {...ko, pace: 1.7, dir: t < T.udi1 ? -1 : 1, held: t < TARUH[0] ? {R: 'emberG'} : undefined, gaze: t < T.udi1 ? 'cam' : [KAKEK_J[0] + 0.4, 0.8, -1.3]});
    else if (t < 41.9) { const B = 24.05, C = 25.4; jalan('kakekamir', [[M, KAKEK_J[0], KAKEK_J[2]], [M + 1.35, KAKEK_M[0], KAKEK_M[2]], [B, KAKEK_M[0], KAKEK_M[2]], [C, KAKEK_J[0], KAKEK_J[2]]], [[F(M) - 20, 'peel', 'happy'], [F(M), 'walk', 'worried'], [F(M + 1.35), 'idle', 'worried'], [F(T.kakek2 + 0.3), 'geleng', 'worried'], [F(T.duduk1 - 0.08), 'point', 'worried'], [F(T.nanti2 - 0.1), 'talk', 'worried'], [F(T.turun2E + 0.15), 'idle', 'surprised'], [F(T.ah + 0.3), 'cross', 'angry'], [F(T.tangga - 0.1), 'facepalm', 'tired'], [F(B), 'walk', 'tired'], [F(C), 'peel', 'happy']],
        {...ko, aim: true, pace: 1.7, gaze: t < C ? (t > T.tangga ? 'cam' : kidF(UDI)) : [KAKEK_J[0] + 0.4, 0.8, -1.3], talk: says(t, T.duduk1, T.turun2E)}); }
    else { const G = T.kakek5 - 0.3, H = T.datang + 0.35, up = sm(k01(SINGKAP - 0.1, SINGKAP + 0.2)), PI = 53.75, PJ = 54.3;
      const i = jalan('kakekamir', [[G, KAKEK_J[0], KAKEK_J[2]], [H, KAKEK_A[0], KAKEK_A[2]], [T.gurita + 0.25, KAKEK_A[0], KAKEK_A[2]], [T.gurita + 0.7, KAKEK_A[0] + 0.3, KAKEK_A[2] - 0.04], [PI, KAKEK_A[0] + 0.3, KAKEK_A[2] - 0.04], [PJ, KAKEK_M[0], KAKEK_M[2]]], [[0, 'peel', 'surprised'], [F(G), 'lari', 'worried'], [F(H), 'give', 'worried'], [F(PLOP), 'give', 'surprised'], [F(T.gurita + 0.25), 'walk', 'surprised'], [F(T.gurita + 0.7), 'idle', 'surprised'], [F(T.tawaK - 0.1), 'laugh', 'grin'], [F(T.itu - 0.15), 'point', 'grin'], [F(T.itu2 - 0.1), 'point', 'happy'], [F(T.dari2 - 0.05), 'talk', 'grin'], [F(PI), 'walk', 'happy'], [F(PJ), 'talk', 'happy'], [F(T.tidak - 0.1), 'geleng', 'happy'], [F(T.usus + 0.2), 'idle', 'happy'], [F(T.kakimu - 0.05), 'point', 'worried'], [F(T.kesemutan), 'geleng', 'worried'], [F(T.dan2), 'talk', 'worried'], [F(JATUH[0] + 0.1), 'ears', 'shock'], [F(T.jadi - 0.05), 'talk', 'happy'], [F(T.duduklah - 0.05), 'present', 'happy'], [F(T.mungkin - 0.08), 'shrug', 'smirk'], [F(T.mitosE + 0.15), 'idle', 'happy'], [F(T.duduk4 - 0.1), 'present', 'happy'], [F(T.itu5 - 0.05), 'proud', 'proud'], [F(T.pentingE + 0.3), 'idle', 'happy']],
        {...ko, aim: t < T.tidak || t > T.kakimu - 0.1, pace: 2.4, gaze: t < T.angkat ? kidF(UDI_B) : t < T.gurita ? [UDI_B[0], 0.3, UDI_B[2]] : t < T.tawaK - 0.1 ? kidF(UDI_B) : t < T.itu - 0.1 ? 'cam' : t < T.dari2 - 0.1 ? [UDI_B[0], 0.4, UDI_B[2]] : t < PI ? [EMBER[0], 0.3, EMBER[2]] : t < T.tidak ? kidF(UDI) : t < T.kakimu - 0.1 ? 'cam' : t < T.mungkin - 0.1 ? kidF(UDI) : t < T.duduk4 ? 'cam' : kidF(UDI), talk: says(t, T.itu, T.kakek6E) || says(t, T.makan4, T.tenangE)});
      if (t >= H && t < T.gurita + 0.3) { i.reach = {p: [UDI_B[0] + 0.14, 0.23 + 0.17 * up, UDI_B[2] + 0.07], k: sm(k01(H, H + 0.2)) * (1 - sm(k01(T.gurita, T.gurita + 0.28)))}; }
      if (di(T.itu - 0.15, T.dari2)) i.reach = {p: [UDI_B[0] + 0.42, 0.38, UDI_B[2] + 0.06], k: sm(k01(T.itu - 0.15, T.itu + 0.05)) * (1 - sm(k01(T.dari2 - 0.2, T.dari2)))}; }
    // ---- bubbles, comic marks ----
    bal(T.nanti2 + 0.1, T.turun2E + 0.42, [KAKEK_M[0] - 0.52, 1.5, KAKEK_M[2] - 0.35], 'turun', 0.74); bal(T.memang + 0.05, T.tanggaE + 0.3, [UDI[0] - 0.4, 1.2, UDI[2] - 0.25], 'tangga', 0.8); bal(T.tidak - 0.05, T.kakimu - 0.12, [KAKEK_M[0] + 0.6, 1.5, KAKEK_M[2] - 0.35], 'bukan', 0.74, false);
    { const k = tanda(PLOP - 0.02, PLOP + 0.85); if (k) { fx.plop = {p: [UDI_B[0] - 0.1, 1.24, UDI_B[2] - 0.05], k}; } const c = tanda(PLOP - 0.02, PLOP + 0.7); if (c) fx.cipratan = {p: [UDI_B[0] + 0.04, 0.4, UDI_B[2] + 0.12], k: c}; }
  } else if (sh === 'sejak') {
    // ================= from then on: sitting down to eat =================
    add('laudi', UDI_S, [[0, 'jkMakan', 'happy'], [F(T.la6 - 0.2), 'jkSuap', 'grin'], [F(T.la6 + 0.15), 'jkMakan', 'happy'], [F(T.selalu + 0.3), 'jkSuap', 'happy'], [F(T.selalu + 0.65), 'jkMakan', 'happy'], [F(T.duduk5 - 0.02), 'jkOmong', 'proud']], {sila: true, held: {L: 'piringnasi3', ...(t < T.duduk5 - 0.05 ? {R: 'kepalnasi'} : {})}, seed: 2, view: 'front', dir: 1, gaze: di(73.9, 74.7) ? adultF(KAKEK_S) : 'cam'});
    add('kakekamir', KAKEK_S, [[0, 'jkMakan', 'happy'], [F(T.la6), 'jkSuap', 'happy'], [F(T.la6 + 0.35), 'jkMakan', 'happy'], [F(T.duduk5 - 0.3), 'jkOmong', 'grin']], {sila: true, held: {L: 'piringnasi2', ...(t < T.duduk5 - 0.35 ? {R: 'kepalnasi'} : {})}, seed: 5, view: 'front', dir: 1, gaze: t < 73.9 ? 'cam' : kidF(UDI_S)});
    const k = sm(k01(T.duduk5, T.duduk5 + 0.3)); if (k > 0.02) fx.kilau.push({p: [UDI_S[0] - 0.26, 0.74, UDI_S[2] + 0.1], k}, {p: [UDI_S[0] + 0.25, 0.44, UDI_S[2] + 0.14], k});
  } else if (sh === 'laut') {
    // ================= under water: the octopus misses La Udi's waist =================
    fx.rindu = true; bal(T.masih - 0.1, 83.4, [GUR[0] + 0.52, GUR[1] + 0.78, GUR[2] - 0.05], 'rindu', 0.9, false); void UX; void LX;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
