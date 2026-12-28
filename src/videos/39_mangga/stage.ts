// STAGE - "Jangan Mengambil Buah di Kebun Orang, Nanti Perutnya Bengkak". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia) -> kebun (noon: the mangoes, the warning, the fence, five of them) -> sore (home: the tummy rumbles, swells) -> dadang (the confession, the gas, what it was, the advice)
// -> akhir (some morning later: he asks first; a ripe mango; Mang Dadang shuts his nose).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {FH, FZ, DX0, BUAH5, TANGKAP, DUDUK, U0, A0, U_P, A_PERGI, BIJI, L_A, L_T, U_S, A_S, U_D, M_D, U_LARI, KRJ, U_A, M_A, KRJ_A, type V3} from './data';
import {T, PERGI, KE_PAGAR, LOMPAT, PETIK, TERBANG, BUANG, TUMBUH, LARI, NAIK, TURUN, BERI, PUT, HIDUNG, AKHIR} from './waktu';
import type {BalonK, GasP} from './kit';
export {TOTAL, shotAt};

export type MgFx = {ada: boolean[]; mangga: {p: V3; s?: number; kind?: 'mentah' | 'matang' | 'gigit'; rz?: number; daun?: boolean; ro?: number}[]; biji: {p: V3; rz?: number}[]; keranjang: V3 | null; gas: GasP[]; bau: {p: V3; s: number}[];
  angka: {p: V3; w: string; k: number; s?: number}[]; kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: MgFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const back = (x: number) => { x = cl(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.76, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.12, p[2]];
const jejak = (K: [number, number, number][], t: number): [number, number, boolean] => { if (t <= K[0][0]) return [K[0][1], K[0][2], false]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (t - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e, Math.hypot(x1 - x0, z1 - z0) > 0.05]; } const k = K[K.length - 1]; return [k[1], k[2], false]; };
const SEMUA: boolean[] = [];

/** how round the belly is at time t (1 = a football under the shirt, 1.5 = a balloon) */
const perutAt = (t: number) => { let b = 0; for (const [a, d, to] of TUMBUH) b = mixN(b, to, back((t - a) / d)); return b; };
const MULUT: V3 = [DX0 + 0.02, DUDUK[1] + 0.66, DUDUK[2] + 0.12];                      // where the mango is when he bites it

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: MgFx = {ada: SEMUA, mangga: [], biji: [], keranjang: null, gas: [], bau: [], angka: [], kata: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.92, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  const angka = (a: number, b: number, p: V3, w: string, s = 0.42) => { const k = k01(a, b); if (k > 0 && k < 1) fx.angka.push({p, w, k, s}); };
  /** a stream of n puffs that leave `from` between a and b, drift along d, live L seconds */
  const gas = (a: number, b: number, from: (s: number) => V3, d: V3, n: number, L: number, s0: number, seed = 0) => { for (let i = 0; i < n; i++) { const s = mixN(a, b, n > 1 ? i / (n - 1) : 0), u = (t - s) / L; if (u <= 0 || u >= 1) continue; const q = from(s), h = hash(i + seed), g = hash(i * 3.7 + seed + 9), e = 1 - Math.pow(1 - u, 2.2); fx.gas.push({p: [q[0] + (d[0] + (h - 0.5) * 0.5) * e, Math.max(0.12, q[1] + (d[1] + (g - 0.5) * 0.35) * e + 0.14 * u), q[2] - 0.05 + 0.012 * i], s: s0 * (0.75 + 0.5 * g) * Math.min(1, u * 7) * (1 - sm((u - 0.6) / 0.4)), v: (i % 2) as 0 | 1, rz: (h - 0.5) * 0.8 + u * 0.4}); } };

  if (sh === 'thumb') {
    fx.ada = [false, true, false, true, true, true, true];
    const g = add('ujang', [7.0, 0, 1.0], [[-20, 'gendutTinggi', 'shock']], {view: 'front', dir: 1, gaze: 'cam', sweat: true, seed: 2, buncit: 1.75}); void g;
    add('mangdadang', [7.86, 0, -1.3], [[-20, 'ears', 'shock']], {view: 'front', dir: -1, gaze: [7.0, 0.5, 1.0], seed: 6});
    fx.biji.push({p: [6.5, 0, 1.25], rz: 0.2}, {p: [7.52, 0, 1.3], rz: -0.3}, {p: [7.66, 0, 1.06], rz: 0.5});
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const NN = T.nanti + 0.18, b = back(k01(NN, NN + 0.45)) * 0.88 + back(k01(T.bengkak - 0.1, T.bengkak + 0.3)) * 0.55, pg = t < NN + 0.1;
    const g = add('bocahsunda', L_A, [[-20, 'idle', 'happy'], [F(T.jangan + 0.2), 'idle', 'surprised'], [F(T.nanti - 0.1), 'idle', 'worried'], [F(NN), 'menunduk', 'lihatBawah'], [F(T.bengkak + 0.1), 'gendut', 'shock']], {seed: 3, view: 'front', dir: 1, gaze: t < T.jangan + 0.1 ? 'cam' : t < NN ? adultF(L_T) : t < T.bengkak + 0.1 ? undefined : 'cam', buncit: b > 0.02 ? b : undefined, held: pg ? {R: t < T.mengambil ? 'mangga' : 'mangga'} : undefined});
    if (pg) g.reach = {p: [L_A[0] + 0.29, 0.36, L_A[2] + 0.12], k: 1};
    add('tetuasunda', L_T, [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.orangE), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(T.bengkak + 0.2), 'geleng', 'worried']], {seed: 6, view: 'front', dir: -1, aim: false, gaze: t < T.jangan - 0.1 ? 'cam' : kidF(L_A), talk: says(t, 0, T.bengkakE)});
  } else if (sh === 'kebun') {
    // ================= noon at the fence =================
    fx.ada = PETIK.map((a) => t < a); const pohon: V3 = [DX0 + 0.1, 1.75, -0.4], abah: V3 = adultF(A0);
    // ---- Ujang: looks up, laughs at the warning, walks to the fence, jumps up on it, eats five ----
    const [ux, uz, uj] = jejak([[KE_PAGAR[0], U0[0], U0[2]], [KE_PAGAR[1], U_P[0], U_P[2]]], t), lk = k01(LOMPAT[0] + 0.12, LOMPAT[1]), duduk = lk >= 1, jq = sm(k01(LOMPAT[0] - 0.1, LOMPAT[0] + 0.06)) * (1 - sm(k01(LOMPAT[0] + 0.06, LOMPAT[0] + 0.2)));
    const berdiriY = FH - 0.27, up: V3 = duduk ? DUDUK : lk > 0 ? [ux, berdiriY * (1 - Math.pow(1 - lk, 2)) + 0.16 * 4 * lk * (1 - lk) * 0.5, mixN(U_P[2], DUDUK[2], sm(lk))] : [ux, 0, uz];
    const tiba = PETIK.map((a) => a + TERBANG), makan = t >= tiba[0] - 0.1 && t < BUANG[4]; let i0 = -1; tiba.forEach((a, i) => { if (t >= a) i0 = i; }); const pegang = i0 >= 0 && t < BUANG[i0] ? (t < tiba[i0] + 0.3 ? 'mangga' : 'manggaG') : undefined;
    { const g = add('ujang', up, [[0, 'idle', 'happy'], [F(T.melihat - 0.05), 'idle', 'surprised'], [F(T.mangga), 'idle', 'grin'], [F(T.gantung), 'idle', 'grin'], [F(T.hijau), 'idle', 'happy'], [F(T.besar2 - 0.05), 'present', 'grin'], [F(T.besar2E + 0.15), 'idle', 'grin'], [F(T.menegur), 'idle', 'surprised'], [F(T.nanti2 + 0.2), 'idle', 'fake'], [F(T.tawa - 0.05), 'laugh', 'grin'], [F(T.mangga2 - 0.06), 'talk', 'grin'], [F(T.kebun3E + 0.1), 'proud', 'smirk'], [F(T.begitu + 0.1), 'lookSide', 'smirk'], [F(KE_PAGAR[0]), 'walk', 'smirk'], [F(KE_PAGAR[1]), 'idle', 'grin'],
        [F(LOMPAT[1]), 'idle', 'grin'], ...PETIK.flatMap((a, i): Act => [[F(a - 0.2), 'idle', i % 2 ? 'happy' : 'grin'], [F(tiba[i]), 'gigit', i % 2 ? 'grin' : 'happy']]), [F(BUANG[4]), 'perut', 'grin'], [F(T.dimakanE + 0.05), 'perut', 'happy']],
        {seed: 2, view: 'front', dir: 1, pace: 2.1, sit: duduk || undefined, tanah: up[1] > 0 ? 0 : undefined, jongkok: jq > 0.01 ? 0.7 * jq : undefined, held: pegang ? {R: pegang} : undefined, gaze: uj ? undefined : t < T.melihat - 0.05 ? 'cam' : t < T.menegur ? pohon : t < T.tawa ? abah : t < T.bahE ? (t < T.mangga2 ? 'cam' : abah) : t < T.begitu ? 'cam' : t < LOMPAT[1] ? pohon : makan ? 'cam' : 'cam', talk: says(t, T.mangga2, T.kebun3E)});
      const kp = sm(k01(LOMPAT[0] - 0.12, LOMPAT[0] + 0.05)) * (1 - sm(k01(LOMPAT[1] - 0.05, LOMPAT[1] + 0.15))); if (kp > 0.01) { g.reach = {p: [DX0 + 0.2, FH + 0.02, FZ + 0.12], k: kp}; g.reachL = {p: [DX0 - 0.2, FH + 0.02, FZ + 0.12], k: kp}; }
      PETIK.forEach((a, i) => { const kt = sm(k01(a - 0.2, a + 0.05)) * (1 - sm(k01(tiba[i], tiba[i] + 0.2))); if (kt > 0.01) g.reach = {p: TANGKAP, k: kt}; }); if (duduk) { const q = Math.max(sm(k01(LOMPAT[1] + 0.1, LOMPAT[1] + 0.35)) * (1 - sm(k01(BUANG[4], BUANG[4] + 0.2))), 0); if (q > 0.01) g.reachL = {p: [DX0 - 0.21, FH + 0.03, DUDUK[2] + 0.05], k: q}; } }
    PETIK.forEach((a, i) => { const k = k01(a, a + TERBANG); if (k > 0 && k < 1) fx.mangga.push({p: mix(BUAH5[i], [TANGKAP[0], TANGKAP[1] + 0.07, TANGKAP[2] + 0.05], k * (0.45 + 0.55 * k)), s: 0.25, rz: (i % 2 ? 1 : -1) * 0.3 * Math.sin(Math.PI * k), ro: 9}); const b = k01(BUANG[i], BUANG[i] + 0.42); if (b > 0) fx.biji.push({p: b < 1 ? arc([MULUT[0] + 0.16, MULUT[1] - 0.1, MULUT[2]], BIJI[i], b, 0.16) : BIJI[i], rz: b < 1 ? -7 * (1 - b) + 0.3 * (i - 2) : 0.3 * (i - 2)}); });
    angka(T.satu + 0.1, T.dua - 0.12, [DX0 - 0.54, 1.3, -0.2], '1'); angka(T.dua + 0.02, T.lima - 0.1, [DX0 - 0.54, 1.3, -0.2], '2', 0.46); angka(T.lima + 0.02, T.semua - 0.06, [DX0 - 0.54, 1.3, -0.2], '5', 0.54);
    // ---- Abah Sarta: the warning, then home ----
    if (t < PERGI[1]) { const [x, z, j] = jejak([[PERGI[0], A0[0], A0[2]], [PERGI[1], A_PERGI[0], A_PERGI[2]]], t), km = kidF(U0);
      add('abahsarta', [x, 0, z], [[0, 'idle', 'happy'], [F(T.gantung), 'idle', 'neutral'], [F(T.besar2E), 'idle', 'worried'], [F(T.menegur - 0.05), 'geleng', 'worried'], [F(T.jangan2 - 0.08), 'talk', 'worried'], [F(T.jangan2 + 0.7), 'point', 'worried'], [F(T.nanti2 - 0.05), 'talk', 'worried'], [F(T.bengkak2E + 0.1), 'idle', 'neutral'], [F(T.mangga2 + 0.3), 'cross', 'surprised'], [F(T.bukan + 0.2), 'geleng', 'tired'], [F(PERGI[0]), 'walk', 'neutral']],
        {seed: 6, pace: 1.7, view: j ? 'side' : 'front', dir: j ? -1 : 1, gaze: j ? undefined : t < T.mangga ? 'cam' : di(T.gantung, T.besar2E) ? pohon : km, talk: says(t, T.jangan2, T.bengkak2E)}); }
    bal(T.nanti2 - 0.05, T.bengkak2E + 0.35, [A0[0] + 0.3, 2.02, 0.4], 'perut', 0.92); bal(T.masuk - 0.1, T.kebun3E + 0.25, [U0[0] - 0.42, 1.68, 0.6], 'mulut', 0.94, true);
    [[T.gantung + 0.05, 0], [T.gantung + 0.35, 1], [T.hijau, 2], [T.besar2, 4]].forEach(([a, i]) => { const k = k01(a, a + 0.7); if (k > 0 && k < 1) fx.kilau.push({p: [BUAH5[i][0] + 0.1, BUAH5[i][1] + 0.08, BUAH5[i][2] + 0.1], k}); });
  } else if (sh === 'sore') {
    // ================= late afternoon, in front of the house =================
    const g1 = k01(T.kru1 - 0.04, T.kru1E + 0.14), g2 = k01(T.kru2 - 0.04, T.kru2E + 0.14), kr = (g1 > 0 && g1 < 1) || (g2 > 0 && g2 < 1), b = perutAt(t) + 0.02 * Math.sin(t * 5) * cl(perutAt(t) - 0.5), bangun = T.abah3 + 0.16;
    add('ujang', U_S, [[0, 'perut', 'happy'], [F(T.sore + 0.5), 'perut', 'worried'], [F(T.kru1), 'perut', 'surprised'], [F(T.kru1E + 0.15), 'menunduk', 'lihatBawah'], [F(T.kru2), 'perut', 'worried'], [F(T.gasp - 0.03), 'ears', 'shock'], [F(T.perut + 0.12), 'menunduk', 'lihatBawah'], [F(T.makin - 0.05), 'gendut', 'panik'], [F(T.dan2 - 0.2), 'gendut', 'surprised'], [F(T.seperti), 'gendutTinggi', 'shock'], [F(T.abah3 - 0.1), 'teriak', 'panik'], [F(T.perutku - 0.08), 'gendut', 'panik'], [F(T.aku - 0.05), 'gendutTinggi', 'shock'], [F(T.kutukan + 0.1), 'gendut', 'panik']],
      {seed: 2, view: 'front', dir: 1, sweat: t > T.gasp, buncit: b > 0.02 ? b : undefined, gaze: t < T.kru1E + 0.15 ? 'cam' : t < T.kru2 ? undefined : di(T.perut + 0.12, T.makin - 0.05) ? undefined : 'cam', talk: says(t, T.abah3, T.mangga6E)});
    add('abahsarta', A_S, [[0, 'idle', 'closed'], [F(bangun), 'idle', 'surprised'], [F(T.perutku + 0.2), 'jkSyok', 'shock'], [F(T.kutukan), 'garuk', 'surprised']], {seed: 6, view: 'front', dir: 1, gaze: t < bangun ? 'cam' : [U_S[0], 0.6, 1.0]});
    kata(T.kru1 - 0.03, T.kru1E + 0.28, [U_S[0] - 0.05, 1.34, 1.05], 'KRUCUK!', '#8fe03a', 0.66, 0.8, 0.12); kata(T.kru2 - 0.03, T.kru2E + 0.3, [U_S[0] + 0.12, 1.36, 1.05], 'KRUCUK!', '#ffe23a', 0.72, 0.9, -0.1);
    bal(T.seperti + 0.2, T.abah3 - 0.06, [U_S[0] + 0.62, 1.72, 0.7], 'balon', 0.72); bal(T.kutukan - 0.1, T.mangga6E + 0.4, [U_S[0] - 0.3, 1.78, 0.7], 'kutuk', 0.92, true);
  } else if (sh === 'dadang') {
    // ================= Mang Dadang's yard =================
    fx.keranjang = KRJ; const [lx, lz, lj] = jejak([[LARI[0], U_LARI[0], U_LARI[2]], [LARI[1], U_D[0], U_D[2]]], t), md = adultF(M_D), km = kidF(U_D);
    const nk = sm(k01(NAIK[0], NAIK[1])), tr = sm(k01(TURUN[0], TURUN[1])), y = 0.6 * nk * (1 - tr), hv = cl(y / 0.6), wx = hv * 0.05 * Math.sin((t - NAIK[0]) * 9), up: V3 = [lx + wx, y, lz], bk = t < NAIK[0] ? 1.6 + (t > T.tiba ? 0.05 * Math.sin(t * 50) * cl((t - T.tiba) * 2) : 0.015 * Math.sin(t * 6)) : Math.max(0, 1.6 - 0.45 * k01(NAIK[0], NAIK[1]) - 0.35 * k01(NAIK[1], TURUN[1]) - 0.8 * sm(k01(T.kempes - 0.5, T.kempes - 0.12)));
    add('ujang', up, [[0, 'lariPanik', 'panik'], [F(LARI[1]), 'idle', 'panik'], [F(T.mang3 - 0.06), 'talk', 'panik'], [F(T.maaf - 0.05), 'doa', 'sad'], [F(T.aku2 - 0.04), 'talk', 'sad'], [F(T.mangga7), 'doa', 'sad'], [F(T.tiba - 0.1), 'gendut', 'surprised'], [F(T.tibaE - 0.25), 'gendut', 'panik'], [F(NAIK[0]), 'gendutTinggi', 'shock'], [F(TURUN[0]), 'gendutTinggi', 'fake'], [F(TURUN[1]), 'menunduk', 'lihatBawah'], [F(T.kempes + 0.15), 'perut', 'grin'], [F(T.mang5 + 0.1), 'garuk', 'fake'], [F(T.itu), 'idle', 'surprised'], [F(T.anginE), 'perut', 'surprised'], [F(T.kamu + 0.2), 'garuk', 'fake'],
        [F(T.lain), 'idle', 'sad'], [F(T.minta + 0.2), 'idle', 'neutral'], [F(T.pasti), 'idle', 'surprised'], [F(T.dan5), 'idle', 'happy'], [F(T.matang), 'present', 'grin'], [F(T.mungkin - 0.1), 'garuk', 'fake'], [F(T.tapi), 'idle', 'neutral'], [F(T.izin), 'idle', 'happy'], [F(T.itu5 - 0.05), 'doa', 'happy']],
      {seed: 2, view: lj ? 'side' : 'front', dir: 1, pace: 2.7, sweat: t < TURUN[1], buncit: bk > 0.02 ? bk : undefined, roll: hv > 0.01 ? hv * 0.16 * Math.sin((t - NAIK[0]) * 7.5) : undefined, tanah: y > 0.001 ? 0 : undefined,
        gaze: lj ? undefined : t < T.tiba ? md : t < TURUN[1] ? 'cam' : t < T.mang5 ? undefined : t < T.mungkin - 0.1 ? md : t < T.tapi ? 'cam' : t < T.itu5 ? md : 'cam', talk: says(t, T.mang3, T.dadang3E)});
    const pantat = (s: number): V3 => { const n = sm(cl((s - NAIK[0]) / (NAIK[1] - NAIK[0]))) * (1 - sm(cl((s - TURUN[0]) / (TURUN[1] - TURUN[0])))); return [U_D[0] - 0.12, 0.26 + 0.6 * n, U_D[2] - 0.12]; };
    gas(NAIK[0] - 0.03, T.duutE, pantat, [-0.22, -0.2, 0], 12, 1.2, 0.56, 1); gas(T.duutE + 0.1, TURUN[1] - 0.25, pantat, [-0.16, -0.2, 0], 7, 1.0, 0.4, 40);
    kata(T.duut - 0.02, T.tawa2 + 0.42, [U_D[0] + 0.42, 1.86, 1.1], 'DUUUUUT!', '#b8f04a', 1.36, 0.9, 0.06);
    const pg = t > T.dan5 - 0.35 && t < T.mungkin - 0.25, ak = sm(k01(T.dan5 - 0.35, T.dan5));
    const m = add('mangdadang', M_D, [[0, 'idle', 'happy'], [F(LARI[0] + 0.6), 'idle', 'surprised'], [F(T.maaf), 'idle', 'surprised'], [F(T.aku2 + 0.3), 'cross', 'surprised'], [F(T.tiba), 'idle', 'surprised'], [F(NAIK[0] + 0.02), 'jkSyok', 'shock'], [F(TURUN[1]), 'idle', 'surprised'], [F(T.mang5 + 0.1), 'laugh', 'grin'], [F(T.itu - 0.08), 'geleng', 'grin'], [F(T.itu2 - 0.06), 'talk', 'grin'], [F(T.manggaku - 0.06), 'talk', 'worried'], [F(T.kamu - 0.05), 'point', 'grin'], [F(T.lima2E + 0.15), 'idle', 'happy'], [F(T.lain - 0.05), 'talk', 'happy'], [F(T.pasti - 0.05), 'proud', 'happy'], [F(T.dan5 - 0.3), 'give', 'happy'], [F(T.mungkin - 0.22), 'shrug', 'smirk'], [F(T.tapi - 0.05), 'talk', 'happy'], [F(T.itu5 - 0.05), 'proud', 'happy']],
      {seed: 6, view: 'front', dir: di(T.kamu - 0.1, T.dan5 - 0.33) ? -1 : -1, gaze: di(T.mungkin - 0.2, T.tapi) ? 'cam' : pg && t > T.matang ? 'cam' : t < LARI[0] + 0.5 ? KRJ : [up[0], up[1] + 0.76, up[2]], held: pg ? {R: 'manggaM'} : undefined, talk: says(t, T.itu, T.matangE)}); if (pg) m.reach = {p: mix([KRJ[0] + 0.02, 0.42, KRJ[2] - 0.2], [M_D[0] - 0.47, 0.68, M_D[2] + 0.16], ak), k: 1};
    if (pg) fx.kilau.push({p: [M_D[0] - 0.4, 0.98, M_D[2] + 0.3], k: k01(T.matang, T.matang + 0.8)});
    const BM: V3 = [M_D[0] - 0.42, 2.02, 0.95]; bal(T.itu2 + 0.1, T.anginE + 0.08, BM, 'angin', 0.88, true); bal(T.manggaku + 0.1, T.mentahE + 0.08, BM, 'mentah', 0.88, true); bal(T.kamu + 0.1, T.lima2E + 0.4, BM, 'lima', 0.92, true); bal(T.minta - 0.15, T.beriE + 0.08, BM, 'izin', 0.94, true); bal(T.meminta + 0.1, T.pentingE + 0.35, [M_D[0] - 0.5, 2.02, 0.95], 'izin', 0.98, true);
  } else {
    // ================= some morning later: he asks first =================
    fx.keranjang = KRJ_A; const md = adultF(M_A), km = kidF(U_A), HM: V3 = [M_A[0] - 0.47, 0.64, M_A[2] + 0.16], HU: V3 = [U_A[0] + 0.32, 0.37, U_A[2] + 0.12], bw = k01(BERI[0], BERI[1]), pm = t > T.setiap - 0.1 && t < BERI[0], pu = t >= BERI[1], hd = t >= HIDUNG;
    const u = add('ujang', U_A, [[0, 'slump', 'tired'], [F(T.sejak - 0.1), 'idle', 'happy'], [F(T.selalu - 0.1), 'doa', 'happy'], [F(T.izin2E + 0.2), 'idle', 'happy'], [F(T.setiap), 'idle', 'surprised'], [F(BERI[0] - 0.1), 'idle', 'grin'], [F(BERI[1] + 0.1), 'idle', 'grin'], [F(PUT - 0.1), 'idle', 'surprised'], [F(PUT + 0.35), 'idle', 'fake'], [F(T.hidung), 'idle', 'grin']],
      {seed: 2, view: 'front', dir: 1, gaze: t < T.sejak ? 'cam' : t < T.lalu - 0.1 ? (di(BERI[0], T.matang2E + 0.1) ? [HM[0], 0.7, 0.8] : md) : t < T.cepat + 0.3 ? 'cam' : t < T.hidung ? md : 'cam', held: pu ? {R: 'manggaM'} : undefined}); if (t > BERI[0] - 0.25) u.reach = {p: HU, k: sm(k01(BERI[0] - 0.25, BERI[0] + 0.15))};
    const m = add('mangdadang', M_A, [[0, 'idle', 'happy'], [F(T.selalu + 0.3), 'idle', 'grin'], [F(T.izin2 + 0.1), 'proud', 'happy'], [F(T.setiap - 0.1), 'give', 'happy'], [F(T.matang2E), 'proud', 'happy'], [F(PUT + 0.2), 'idle', 'surprised'], [F(HIDUNG), 'tutupHidung', 'perih']], {seed: 6, view: 'front', dir: -1, gaze: di(T.dan6 - 0.1, T.setiap - 0.1) ? 'cam' : hd ? (t > T.hidung ? 'cam' : km) : km, held: pm ? {R: 'manggaM'} : undefined});
    if (pm || (bw > 0 && bw < 1)) m.reach = {p: mix([KRJ_A[0] + 0.02, 0.42, KRJ_A[2] - 0.2], HM, sm(k01(T.setiap - 0.1, T.setiap + 0.4))), k: 1};
    if (bw > 0 && bw < 1) fx.mangga.push({p: arc([HM[0], HM[1] + 0.1, HM[2] + 0.06], [HU[0], HU[1] + 0.07, HU[2] + 0.06], sm(bw), 0.08), s: 0.24, kind: 'matang', ro: 9});
    if (pu) fx.kilau.push({p: [HU[0] + 0.1, HU[1] + 0.2, HU[2] + 0.12], k: k01(BERI[1], BERI[1] + 0.8)});
    gas(PUT, PUT + 0.3, () => [U_A[0] - 0.14, 0.28, U_A[2] - 0.1], [-0.16, 0.06, 0], 4, 1.5, 0.4, 70); kata(PUT, PUT + 0.85, [U_A[0] - 0.32, 1.3, 0.62], 'PUT!', '#b8f04a', 0.74, 0.5, 0.12);
    if (t > HIDUNG) fx.bau.push({p: [U_A[0] - 0.31, 0.62 + 0.05 * Math.sin(t * 3), 0.4], s: 0.26 * sm(k01(HIDUNG, HIDUNG + 0.3))});
    bal(T.selalu - 0.05, T.izin2E + 0.3, [U_A[0] - 0.2, 1.72, 0.6], 'centang', 0.78, true);
  }
  void AKHIR;
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
