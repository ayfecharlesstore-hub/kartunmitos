// STAGE - "Jangan Main Api Malam Hari, Nanti Kencing di Celana". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia) -> teras (the power goes, the glowing twig, the warning, he lies down) -> sadar (midnight: he wakes up soaked, tiptoes backwards, Nek at the door)
// -> kilas (what happened: the mat catches fire, the bucket) -> nasihat (the terrace again) -> akhir (some nights later: the torch; Nek asleep with her bucket).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS, SHOT_REAL as R} from './timeline';
import {ANG, A0, A_U, A_TIDUR, A_DUDUK, A_BDR, A_MDR, RT, RTL, N0, N_P, N_N, N_T, N_D, A_N, API, BANTAL, EMB, EMB0, EMBER3, A_A, NL, L_A, L_T, RZ0, type V3} from './data';
import {T, AMBIL, PUTAR, PUTAR2, NEK_MASUK, KE_UJUNG, TARUH, KE_TIKAR, REBAH, BANGUN, BERDIRI, BTL, MUNDUR, NYALA, LEMPAR, KENA} from './waktu';
import type {BalonK, EmberP} from './kit';
export {TOTAL, shotAt};

export type ApFx = {ranting: {p: V3; a: number; bara: boolean; api?: number} | null; jejak: V3[]; anglo: number; gosong: number; api: {p: V3; s: number; o?: number}[]; asap: {P: V3[]; k: number; n?: number; s1?: number}[]; bantal: {p: V3; rz?: number; s?: number; ro?: number}[]; ember: EmberP[]; genang: {L: [number, number, number, 0 | 1][]; k: number} | null;
  siram: {a: V3; b: V3; k: number} | null; byur: {p: V3; k: number; s?: number} | null; tetes: {p: V3; s?: number}[]; pecik: {p: V3; k: number; s?: number}[]; senter: {p: V3; ke: V3} | null; zz: V3[]; lengan: V3 | null; tikar: boolean;
  kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: ApFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.76, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.12, p[2]];
const jejak = (K: [number, number, number][], t: number): [number, number, boolean] => { if (t <= K[0][0]) return [K[0][1], K[0][2], false]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (t - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e, Math.hypot(x1 - x0, z1 - z0) > 0.05]; } const k = K[K.length - 1]; return [k[1], k[2], false]; };

// ---- the twig: how far round the circle (turns) at time t ----
const LAJU: [number, number, number][] = [[PUTAR[0], T.wus1 - 0.02, 0.72], [T.wus1 - 0.02, T.wus1 + 0.95, 1.45], [T.wus1 + 0.95, T.wus2, 0.6], [T.wus2, T.wus2 + 0.92, 1.45], [T.wus2 + 0.92, PUTAR[1], 0.5], [PUTAR2[0], PUTAR2[1], 0.95]];
const putaran = (t: number) => LAJU.reduce((s, [a, b, w]) => s + w * (cl(t, a, b) - a), 0);
const DIAM = 2.2;                                                                      // the middle of the swing: up and to the left (held still it stands almost upright, close to him)
/** base and direction of the twig when the hand's centre is C, turn u, e = how wide (0 = still) */
const pegang = (C: V3, u: number, e: number): {p: V3; a: number} => { const h = u * Math.PI * 2; return {p: [C[0] + (1 - e) * 0.08 + e * 0.1 * Math.cos(h), C[1] + e * 0.15 * Math.sin(h), C[2]], a: 1.82 + e * (DIAM - 1.82) - e * 0.62 * Math.cos(h)}; };
const ujung = (q: {p: V3; a: number}): V3 => [q.p[0] + RTL * Math.cos(q.a), q.p[1] + RTL * Math.sin(q.a), q.p[2] + 0.05];
const AG: {p: V3; a: number} = {p: [ANG[0] + 0.26, 0.64, ANG[2] + 0.1], a: -2.22 + Math.PI * 2};           // standing in the brazier, tip down in the embers
const LK: [number, number, number, 0 | 1][] = [[0.36, 1.32, 0.95, 0], [-0.12, 1.5, 0.7, 1], [0.86, 1.05, 0.62, 1]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: ApFx = {ranting: null, jejak: [], anglo: 1, gosong: 0, api: [], asap: [], bantal: [], ember: [], genang: null, siram: null, byur: null, tetes: [], pecik: [], senter: null, zz: [], lengan: null, tikar: true, kata: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.92, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  /** drops from the wet shorts at (x, z), one every T s */
  const menetes = (x: number, z: number, y: number, a: number, b: number, Tm = 0.62, seed = 0) => { if (t < a || t > b) return; for (let i = 0; i < 2; i++) { const c = (t - a) / Tm + i * 0.5, m = Math.floor(c), u = c - m, dx = [-0.09, 0.07, 0.0, 0.1, -0.05][(m * 2 + i + seed) % 5]; if (u < 0.42) fx.tetes.push({p: [x + dx, y - (y - 0.05) * (u / 0.42) * (u / 0.42), z + 0.1], s: 0.052 * Math.min(1, u * 14)}); else if (u < 0.85) fx.pecik.push({p: [x + dx, 0.035, z + 0.1], k: (u - 0.42) / 0.43, s: 0.15}); } };
  const kabut = (p: V3, k: number, h = 1.1, n = 6, s1 = 0.36) => { if (k > 0.02) fx.asap.push({P: [[p[0], p[1], p[2]], [p[0] + 0.08, p[1] + h * 0.35, p[2]], [p[0] - 0.05, p[1] + h * 0.7, p[2] - 0.05], [p[0] + 0.12, p[1] + h, p[2] - 0.1]], k, n, s1}); };

  if (sh === 'thumb') {
    fx.tikar = false; fx.anglo = 1; const C: V3 = [-0.47, 0.6, 1.92]; fx.ranting = {...pegang(C, 0.12, 1), bara: true, api: 0.24}; for (let i = 0; i < 26; i++) fx.jejak.push(ujung(pegang(C, 0.12 - i * 0.033, 1)));
    const g = add('amatbasah', [-0.16, 0, 1.9], [[-20, 'idle', 'shock']], {view: 'front', dir: 1, gaze: 'cam', sweat: true, seed: 2}); g.reachL = {p: fx.ranting.p, k: 1};
    add('nekleha', [0.4, 0, 0.9], [[-20, 'point', 'shock']], {view: 'front', dir: -1, aim: true, gaze: [-0.16, 0.3, 1.9], seed: 6});
    fx.genang = {L: [[-0.14, 2.08, 1.05, 0]], k: 1}; for (const [x, y, s] of [[-0.3, 0.17, 0.075], [-0.06, 0.1, 0.085], [-0.18, 0.2, 0.06]]) fx.tetes.push({p: [x, y, 2.04], s}); fx.pecik.push({p: [-0.16, 0.035, 2.08], k: 0.35, s: 0.34});
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); fx.tikar = false; const NN = T.nanti - 0.1, basah = T.kencing - 0.05, C: V3 = [L_A[0] - 0.36, 0.64, L_A[2] + 0.06], e = 1 - sm(k01(NN, NN + 0.35)), u = 0.85 * (Math.min(t, NN + 0.35));
    const q = pegang(C, u, e); fx.ranting = {...q, bara: true}; for (let i = 0; i < 18; i++) fx.jejak.push(ujung(pegang(C, u - i * 0.026, e))); if (e < 0.1) fx.jejak = [];
    const g = add('bocahjwi', L_A, [[-20, 'idle', 'happy'], [F(T.jangan + 0.2), 'idle', 'grin'], [F(NN), 'idle', 'surprised'], [F(basah), 'gemetar', 'shock']], {seed: 3, view: 'front', dir: 1, gaze: t < T.jangan + 0.1 ? C : t < NN ? adultF(L_T) : t < basah ? adultF(L_T) : 'cam'}); g.reachL = {p: q.p, k: 1};
    add('tetuamelayu', L_T, [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.hariE), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(T.kencing + 0.2), 'geleng', 'worried']], {seed: 6, view: 'front', dir: di(T.jangan - 0.1, T.hariE) ? -1 : 1, aim: di(T.jangan - 0.1, T.hariE), gaze: t < T.jangan - 0.1 ? 'cam' : kidF(L_A), talk: says(t, 0, T.celanaE)});
    menetes(L_A[0], L_A[2], 0.2, basah, 99, 0.42); fx.genang = {L: [[L_A[0] + 0.02, L_A[2] + 0.12, 0.85, 0]], k: k01(basah + 0.1, T.celanaE + 0.4)};
  } else if (sh === 'teras') {
    // ================= the power cut, the twig, the warning, he lies down =================
    fx.ember.push({p: EMB0, air: 1, gagang: 1.45});
    // ---- the twig ----
    const K: [number, number, number][] = [[KE_UJUNG[0], A0[0], A0[2]], [KE_UJUNG[1], A_U[0], A_U[2]], [KE_TIKAR[0], A_U[0], A_U[2]], [KE_TIKAR[1], A_TIDUR[0], A_TIDUR[2] - 0.12]], [ax, az, aj] = jejak(K, t), tr = sm(k01(TARUH[0], TARUH[1] - 0.12)), jk = tr * (1 - sm(k01(TARUH[1], KE_TIKAR[0] - 0.02)));
    const naik = aj ? 0.012 * Math.abs(Math.sin(t * 9)) : 0, C: V3 = [ax - 0.36, 0.6 + naik, az + 0.08], e = Math.max(sm(k01(PUTAR[0], PUTAR[0] + 0.4)) * (1 - sm(k01(PUTAR[1] - 0.4, PUTAR[1] + 0.1))), sm(k01(PUTAR2[0], PUTAR2[0] + 0.4)) * (1 - sm(k01(PUTAR2[1] - 0.4, PUTAR2[1] + 0.05)))), am = sm(k01(AMBIL[0] + 0.45, AMBIL[1] + 0.25));
    const h = pegang(C, putaran(t), e), H = t < AMBIL[1] + 0.3 ? {p: arc(AG.p, h.p, am, 0.06), a: mixN(AG.a, h.a, am)} : tr > 0 ? {p: mix(h.p, RT, tr), a: mixN(h.a, Math.PI - 0.0, tr)} : h; fx.ranting = {...H, bara: true, api: 0.085 * sm(k01(TARUH[1] - 0.1, TARUH[1] + 0.3))};
    if (e > 0.15) for (let i = 0; i < 20; i++) { const s = t - i * 0.021; fx.jejak.push(ujung(pegang(C, putaran(s), e))); }
    kabut([ANG[0], 0.42, ANG[2]], 0.5, 1.3, 5, 0.3); if (t > TARUH[1]) kabut([RT[0] - RTL, 0.07, RT[2]], 0.8 * k01(TARUH[1], TARUH[1] + 0.8), 0.8, 5, 0.2);
    fx.bantal.push({p: BANTAL});
    // ---- Amat ----
    const rb = sm(k01(REBAH[0], REBAH[1])), nek: V3 = adultF(N0);
    { const g = add('amat', rb > 0 ? [A_TIDUR[0], 0.03 * rb, mixN(A_TIDUR[2] - 0.12, A_TIDUR[2], rb)] : [ax, 0, az], [[0, 'idle', 'happy'], [F(T.padam + 0.12), 'idle', 'surprised'], [F(T.padamE + 0.35), 'lookSide', 'surprised'], [F(T.amat - 0.05), 'idle', 'smirk'], [F(AMBIL[0]), 'idle', 'happy'], [F(AMBIL[1]), 'idle', 'grin'], [F(T.lingkaran + 0.3), 'idle', 'happy'], [F(T.wus1 - 0.05), 'idle', 'grin'], [F(T.nek + 0.3), 'idle', 'surprised'], [F(T.nanti2 + 0.2), 'idle', 'fake'], [F(T.tawa - 0.05), 'laugh', 'grin'], [F(T.apa - 0.06), 'talk', 'grin'], [F(T.nekE + 0.1), 'idle', 'smirk'], [F(T.aku - 0.05), 'proud', 'grin'],
        [F(PUTAR2[0]), 'idle', 'grin'], [F(T.sampai), 'idle', 'tired'], [F(T.mengantuk - 0.05), 'yawn', 'yawn'], [F(KE_UJUNG[0]), 'walk', 'tired'], [F(KE_UJUNG[1]), 'idle', 'tired'], [F(KE_TIKAR[0]), 'walk', 'tired'], [F(KE_TIKAR[1]), 'idle', 'tired'], [F(REBAH[0] + 0.25), 'idle', 'closed']],
        {seed: 2, view: 'front', dir: 1, pace: 2.0, jongkok: 0.85 * jk || undefined, roll: rb > 0 ? Math.PI / 2 * rb : undefined, lift: rb > 0 ? 0.27 * rb : undefined,
          gaze: aj ? undefined : t < T.padam + 0.1 ? 'cam' : t < T.amat - 0.05 ? [0.35, 2.3, 0.4] : t < AMBIL[1] ? [ANG[0], 0.4, ANG[2] + 0.4] : t < T.nek + 0.3 ? (t < T.lingkaran ? C : [C[0] - 0.1, 0.95, C[2]]) : t < T.tawa - 0.05 ? nek : t < T.aku ? nek : t < PUTAR2[0] ? 'cam' : t < T.mengantuk ? [C[0] - 0.1, 0.9, C[2]] : t < KE_UJUNG[0] ? undefined : t < KE_TIKAR[0] ? RT : 'cam', talk: says(t, T.apa, T.besarE)});
      const kr = sm(k01(AMBIL[0], AMBIL[0] + 0.42)) * (1 - sm(k01(TARUH[1] - 0.02, TARUH[1] + 0.25))); if (kr > 0 && rb === 0) g.reachL = {p: t < TARUH[1] ? H.p : RT, k: kr}; if (!(g.reachL)) g.reachL = undefined; }
    // ---- Nek Leha ----
    if (t < NEK_MASUK[1]) { const [x, z, j] = jejak([[NEK_MASUK[0], N0[0], N0[2]], [NEK_MASUK[0] + 1.1, N_P[0], N_P[2]], [NEK_MASUK[1], N_D[0], N_D[2]]], t), km = kidF(A0);
      add('nekleha', [x, 0, z], [[0, 'idle', 'happy'], [F(T.padam + 0.14), 'idle', 'surprised'], [F(T.amat), 'idle', 'neutral'], [F(T.lingkaran), 'idle', 'worried'], [F(T.wus1 + 0.1), 'idle', 'surprised'], [F(T.wus2 + 0.2), 'idle', 'worried'], [F(T.menegur - 0.05), 'geleng', 'worried'], [F(T.jangan2 - 0.08), 'talk', 'worried'], [F(T.jangan2 + 0.75), 'point', 'worried'], [F(T.nanti2 - 0.05), 'talk', 'worried'], [F(T.celana2E + 0.1), 'idle', 'neutral'], [F(T.apa + 0.3), 'cross', 'surprised'], [F(T.aku + 0.4), 'cross', 'tired'], [F(NEK_MASUK[0]), 'walk', 'neutral']],
        {seed: 6, pace: 1.9, view: j ? 'back' : 'front', dir: di(T.jangan2 + 0.7, T.nanti2 - 0.05) ? -1 : 1, aim: di(T.jangan2 + 0.7, T.nanti2 - 0.05), gaze: j ? undefined : t < T.padam ? 'cam' : t < T.amat ? [0.35, 2.3, 0.4] : di(T.jangan2 + 0.7, T.nanti2 - 0.05) ? [A0[0] - 0.4, 0.7, A0[2]] : km, talk: says(t, T.jangan2, T.celana2E)}); }
    // ---- words and thoughts ----
    kata(T.wus1 - 0.02, T.wus1 + 0.85, [A0[0] + 0.12, 1.42, 0.75], 'WUSSS!', '#ffb23a', 0.82, 0.4, 0.1); kata(T.wus2 - 0.02, T.wus2 + 0.9, [A0[0] - 0.12, 1.5, 0.75], 'WUSSS!', '#ff7a2a', 0.94, 0.5, -0.08);
    bal(T.nanti2 - 0.05, T.celana2E + 0.3, [N0[0] - 0.42, 1.98, 0.35], 'celana', 0.9, true); bal(T.apa - 0.1, T.nekE + 0.3, [A0[0] + 0.5, 1.66, 0.6], 'tanya', 0.86);
    if (t > REBAH[1] + 0.05) fx.zz.push([BANTAL[0] + 0.02, 0.4, 1.25]);
  } else if (sh === 'sadar') {
    // ================= midnight: soaked =================
    fx.gosong = 1; const kg = 1; fx.genang = {L: LK, k: kg}; const up = sm(k01(BANGUN[0], BANGUN[1])), bd = sm(k01(BERDIRI[0], BERDIRI[1])), [mx, mz, mj] = jejak([[MUNDUR[0], A_BDR[0], A_BDR[2]], [mixN(MUNDUR[0], MUNDUR[1], 0.3), 0.32, 0.55], [MUNDUR[1], A_MDR[0], A_MDR[2]]], t); kabut([API[0], 0.07, API[2]], 0.5 * (1 - sm(k01(T.aduh, T.aduh + 1.2))), 0.8, 4, 0.17);
    // ---- the pillow: under his head, in his hands ----
    const bk = sm(k01(BTL[0] + 0.1, BTL[1])), my = 0.03 * (1 - sm(k01(MUNDUR[0], MUNDUR[0] + 0.5))) + (mj ? 0.014 * Math.abs(Math.sin(t * 6)) : 0), TG: V3 = [mx, my + 0.285, mz + 0.2], turun = 0.0; const bp: V3 = t < BTL[0] + 0.1 ? BANTAL : arc(BANTAL, TG, bk, 0.1); fx.bantal.push({p: [bp[0], bp[1] - turun, bp[2]], ro: t > BTL[0] ? 7 : 2, s: mixN(0.42, 0.4, bk)});
    const duduk = up > 0 && bd < 0.02, pos: V3 = up <= 0 ? A_TIDUR : bd < 1 && t < MUNDUR[0] ? mix(A_DUDUK, A_BDR, bd) : [mx, my, mz], nk = adultF(N_P);
    { const L: Act = [[0, 'idle', 'closed'], [F(T.terbangun - 0.12), 'idle', 'surprised'], [F(BANGUN[1]), 'idle', 'surprised'], [F(T.gasp - 0.03), 'ears', 'shock'], [F(T.dingin - 0.08), 'gemetar', 'worried'], [F(T.basah - 0.08), 'lihatTangan', 'surprised'], [F(BERDIRI[0]), 'idle', 'surprised'], [F(T.basah2 - 0.28), 'menunduk', 'lihatBawah'], [F(T.aduh - 0.05), 'ears', 'panik'], [F(T.nenek - 0.05), 'talk', 'panik'], [F(T.aku2 - 0.05), 'ears', 'panik'], [F(T.celana4E - 0.1), 'gemetar', 'panik'], [F(BTL[0]), 'idle', 'panik'], [F(T.bantal + 0.2), 'lookSide', 'fake'], [F(MUNDUR[0]), 'walk', 'fake'], [F(T.mundur), 'walk', 'worried'], [F(MUNDUR[1]), 'idle', 'fake'], [F(T.pintuE), 'idle', 'surprised'], [F(T.nek3 + 0.25), 'gemetar', 'shock'], [F(T.berdiriE + 0.4), 'idle', 'panik'], [F(T.tawa2 + 0.3), 'idle', 'surprised'], [F(T.bukan + 0.3), 'idle', 'worried'], [F(T.air), 'idle', 'surprised'], [F(T.seemberE), 'idle', 'surprised']];
      const g = add('amatbasah', pos, L, {seed: 2, view: 'front', dir: 1, pace: 1.25, sweat: di(T.aduh, T.itu), roll: up < 1 ? Math.PI / 2 * (1 - up) : undefined, lift: up < 1 ? 0.27 * (1 - up) : undefined, terduduk: duduk || undefined, jongkok: up >= 0.5 && bd > 0 && bd < 1 ? 0.9 * (1 - bd) : undefined,
        gaze: up < 0.5 ? 'cam' : t < T.gasp ? undefined : t < T.dingin ? 'cam' : t < T.basah ? 'cam' : t < BERDIRI[0] ? undefined : t < T.aduh - 0.05 ? [pos[0], 0.1, pos[2] + 0.5] : t < BTL[0] ? 'cam' : t < T.bantal + 0.2 ? BANTAL : t < T.mundur ? 'cam' : t < T.pintuE ? [A_MDR[0] - 1.4, 0.9, 2.5] : t < T.tangannya ? nk : nk, talk: says(t, T.aduh, T.celana4E)});
      if (t > BTL[0]) { const k = sm(k01(BTL[0], BTL[0] + 0.12)); g.reach = {p: [bp[0] + 0.17 * bk, bp[1] + 0.02, bp[2] + 0.05], k: k * bk}; g.reachL = {p: [bp[0] - 0.17, bp[1] + 0.02, bp[2] + 0.05], k}; }
      if (bd > 0.8) menetes(pos[0], pos[2], 0.19 + pos[1], BERDIRI[1], T.tapi, 0.66); if (di(T.basah - 0.1, BERDIRI[0])) for (const s of [-1, 1]) { const u = ((t - T.basah + 0.1 + (s > 0 ? 0.2 : 0)) % 0.42) / 0.42; fx.tetes.push({p: [pos[0] + s * 0.24, 0.62 - 0.5 * u * u, pos[2] + 0.16], s: 0.055 * Math.min(1, u * 8)}); } }
    // ---- Nek Leha in the doorway with the bucket ----
    const NM = T.tapi - 0.72; if (t > NM) { const [nx, nz, nj] = jejak([[NM, N_D[0] + 0.86, N_D[2] + 0.1], [NM + 0.36, N_D[0] + 0.14, N_D[2] + 0.1], [NM + 0.74, N_P[0], N_P[2]]], t), N: V3 = [nx, 0, nz], km: V3 = kidF(A_MDR), tk = sm(k01(T.tangannya + 0.25, T.ember - 0.05)) * (1 - sm(k01(T.kosongE + 0.25, T.tawa2 + 0.1))), an = sm(k01(T.itu2 - 0.1, T.air)); const kc = Math.max(tk, an), H: V3 = [N[0] - 0.36, 0.17, N[2] + 0.16], U: V3 = tk > an ? [N[0] - 0.04, 0.36, N[2] + 0.34] : [N[0] - 0.04, 0.42, N[2] + 0.32], eb = mix(H, U, kc), rz = tk * 2.3 * (tk > an ? 1 : 0);
      const g = add('nekleha', N, [[0, 'walk', 'neutral'], [F(NM + 0.74), 'idle', 'neutral'], [F(T.berdiriE), 'idle', 'neutral'], [F(T.tangannya + 0.2), 'idle', 'smirk'], [F(T.tawa2 - 0.05), 'laugh', 'grin'], [F(T.itu - 0.08), 'geleng', 'grin'], [F(T.amat6E), 'idle', 'happy'], [F(T.itu2 - 0.1), 'talk', 'grin']], {seed: 6, pace: 2.2, view: 'front', dir: 1, gaze: nj ? undefined : di(T.ember, T.kosongE + 0.2) ? 'cam' : di(T.itu2, T.seember) ? 'cam' : km, talk: says(t, T.itu, T.seemberE)});
      fx.ember.push({p: eb, rz, gagang: mixN(0, 1.45, kc)}); const y = eb[1]; if (kc < 0.5) g.reachL = {p: [eb[0], y + 0.49, eb[2]], k: 1 - kc * 2}; else { g.reach = {p: [eb[0] + 0.19, y + 0.17, eb[2] + 0.04], k: kc * 2 - 1}; g.reachL = {p: [eb[0] - 0.19, y + 0.17, eb[2] + 0.04], k: kc * 2 - 1}; }
      if (di(T.kosong - 0.05, T.kosong + 0.5)) { const u = k01(T.kosong - 0.05, T.kosong + 0.4); if (u < 1) fx.tetes.push({p: [eb[0] - 0.12, 0.52 - 0.48 * u * u, eb[2] + 0.1], s: 0.08}); else fx.pecik.push({p: [eb[0] - 0.12, 0.02, eb[2] + 0.1], k: k01(T.kosong + 0.4, T.kosong + 0.75), s: 0.2}); } }
    kata(T.dingin - 0.02, T.dingin + 0.75, [A_DUDUK[0], 1.12, 1.1], 'BRRR!', '#8fe0ff', 0.6, 0.8, 0.08); kata(T.nek3 + 0.2, T.berdiriE + 0.35, [A_MDR[0] - 0.05, 1.34, A_MDR[2] + 0.2], 'EH?!', '#ffe23a', 0.56, 0.5, 0.1);
  } else if (sh === 'kilas') {
    // ================= what had happened =================
    fx.bantal.push({p: BANTAL}); const mati = k01(KENA, KENA + 0.16), ny = sm(k01(NYALA[0], NYALA[1])) * (1 - mati); fx.gosong = Math.max(0.12, 0.25 + 0.75 * sm(k01(NYALA[0], KENA))); if (t < NYALA[0]) fx.gosong = 0.04 + 0.2 * k01(R.kilas, NYALA[0]);
    fx.ranting = {p: RT, a: Math.PI, bara: t < KENA + 0.1, api: t < KENA ? 0.11 : 0}; kabut([API[0], 0.1, API[2]], t < KENA ? 0.9 : 0, 1.3, 8, 0.4); if (t > KENA + 0.15) kabut([API[0] - 0.1, 0.1, API[2]], 1.0, 1.5, 9, 0.6);
    if (ny > 0) fx.api.push({p: [API[0] + 0.03, 0.035, API[2]], s: 0.4 * ny}, {p: [API[0] - 0.06, 0.03, API[2] + 0.15], s: 0.27 * sm(ny * 1.6 - 0.6), o: 5}, {p: [API[0] + 0.06, 0.03, API[2] - 0.17], s: 0.29 * sm(ny * 1.6 - 0.5), o: 9});
    add(t < KENA + 0.06 ? 'amat' : 'amatbasah', A_TIDUR, [[0, 'idle', 'closed'], [F(KENA + 0.05), 'idle', 'worried'], [F(KENA + 0.7), 'idle', 'closed']], {roll: Math.PI / 2, lift: 0.27, view: 'front', gaze: 'cam', seed: 2, dir: 1}); if (t < KENA) fx.zz.push([BANTAL[0] + 0.02, 0.4, 1.25]);
    // ---- Nek: the door, the bucket, the throw ----
    const DT = T.mulai0 - 0.2, G0 = T.mulai0 + 0.95, G1 = G0 + 0.35, J1 = LEMPAR - 0.12; if (t > DT) { const [x, z, j] = jejak([[DT, N_D[0] + 0.86, N_D[2] + 0.1], [DT + 0.36, N_D[0] + 0.12, N_D[2] + 0.1], [DT + 0.72, N_P[0], N_P[2] + 0.05], [G1, N_P[0], N_P[2] + 0.05], [J1, N_T[0], N_T[2]]], t);
      const gb = sm(k01(G0, G1)), sw = sm(k01(J1 - 0.22, LEMPAR - 0.02)), th = sm(k01(LEMPAR - 0.02, LEMPAR + 0.24)), bl = sm(k01(KENA + 0.35, KENA + 0.8)), HB: V3 = [x - 0.16, 0.4 + (j ? 0.015 * Math.abs(Math.sin(t * 11)) : 0), z + 0.3], pb: V3 = mix(EMB0, HB, gb); const e: V3 = [pb[0] + 0.22 * sw - 0.5 * th + 0.24 * bl, pb[1] + 0.06 * sw + 0.12 * th - 0.16 * bl, pb[2] + 0.04 * th], rz = -0.45 * sw + 2.0 * th - 1.2 * bl;
      const g = add('nekleha', [x, 0, z], [[0, 'walk', 'worried'], [F(DT + 0.72), 'ears', 'shock'], [F(G0 - 0.12), 'idle', 'panik'], [F(G1), 'walk', 'panik'], [F(J1), 'idle', 'panik'], [F(KENA + 0.3), 'idle', 'tired']], {seed: 6, pace: 2.6, view: 'front', dir: 1, sweat: true, gaze: j ? undefined : t < G0 - 0.12 ? API : t < G1 ? EMB0 : [API[0], 0.1, API[2]]});
      if (gb > 0 || t > G0 - 0.12) { const k = sm(k01(G0 - 0.14, G0 + 0.02)), c = Math.cos(rz), s = Math.sin(rz); g.reachL = {p: [e[0] - 0.17 * c, e[1] + 0.165 - 0.17 * s, e[2] + 0.05], k}; g.reach = {p: [e[0] + 0.17 * c, e[1] + 0.165 + 0.17 * s, e[2] + 0.05], k}; }
      fx.ember.push({p: e, rz, air: t < LEMPAR + 0.04 ? 1 : 0, gagang: 1.45});
      const ax: V3 = [N_T[0] - 0.5, 0.78, N_T[2] + 0.36]; const ks = k01(LEMPAR + 0.02, KENA + 0.02); if (ks > 0 && ks < 1) fx.siram = {a: ax, b: [0.36, 0.14, 1.3], k: ks}; }
    else fx.ember.push({p: EMB0, air: 1});
    if (t > KENA) { fx.byur = {p: [0.3, 0.03, 1.36], k: k01(KENA, KENA + 0.75), s: 1.15}; fx.genang = {L: LK, k: k01(KENA + 0.05, KENA + 0.6)}; } kata(KENA + 0.02, KENA + 1.2, [0.2, 1.36, 1.0], 'BYUUUR!', '#6fd8ff', 1.0, 0.7, 0.06);
  } else if (sh === 'nasihat') {
    // ================= the terrace again: her advice =================
    fx.gosong = 1; fx.genang = {L: LK, k: 1}; fx.ember.push({p: EMB}); fx.bantal.push({p: BANTAL}); fx.ranting = {p: RT, a: Math.PI, bara: false}; fx.anglo = 1; kabut([API[0], 0.07, API[2]], 0.45 * (1 - sm(k01(T.jadi3, T.jadi3 + 1.2))), 0.8, 4, 0.17);
    const km = kidF(A_N), nk = adultF(N_N), TK0: V3 = [API[0], 0.05, API[2]], tj = di(T.api - 0.02, T.jadi2 - 0.1) || di(T.itu4 - 0.1, T.pentingE + 0.1);
    add('amatbasah', A_N, [[0, 'idle', 'surprised'], [F(T.kecil), 'idle', 'surprised'], [F(T.besar2), 'ears', 'shock'], [F(T.tertidur2E), 'idle', 'worried'], [F(T.jangan3), 'idle', 'sad'], [F(T.api4E + 0.1), 'doa', 'sad'], [F(T.mungkin + 0.2), 'garuk', 'fake'], [F(T.tapi2), 'idle', 'neutral'], [F(T.itu4), 'idle', 'happy'], [F(T.desah), 'slump', 'tired']], {seed: 2, view: 'front', dir: 1, gaze: t < T.kecil ? nk : t < T.besar2 ? TK0 : t < T.mungkin ? nk : t < T.tapi2 ? 'cam' : t < T.itu4 ? nk : t < T.desah ? 'cam' : 'cam'});
    menetes(A_N[0], A_N[2], 0.22, R.nasihat - 0.4, T.mungkin, 1.1);
    add('nekleha', N_N, [[0, 'talk', 'worried'], [F(T.api - 0.02), 'point', 'worried'], [F(T.jadi2 - 0.1), 'talk', 'worried'], [F(T.jadi3 - 0.05), 'geleng', 'worried'], [F(T.jangan3), 'talk', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.05), 'talk', 'happy'], [F(T.itu4 - 0.1), 'point', 'happy'], [F(T.pentingE + 0.1), 'proud', 'happy']], {seed: 6, view: 'front', dir: tj ? -1 : 1, aim: tj, gaze: tj ? TK0 : di(T.mungkin - 0.05, T.tapi2) ? 'cam' : km, talk: says(t, T.api, T.pentingE)});
    const BN: V3 = [N_N[0] - 0.44, 1.98, 0.5]; bal(T.kecil + 0.1, T.tertidur2E + 0.12, BN, 'besar', 0.95, true); bal(T.jadi3 + 0.05, T.api4E + 0.35, BN, 'coret', 0.95, true); bal(T.menjauhi - 0.1, T.api5E + 0.35, BN, 'jauh', 0.95, true);
    fx.kilau.push({p: [A_N[0] + 0.3, 0.9, A_N[2] + 0.1], k: k01(T.pentingE, T.pentingE + 0.8)});
  } else {
    // ================= some nights later: the torch; the bucket =================
    fx.anglo = 0; const h = (t - R.akhir) * 0.55 * Math.PI * 2, ke: V3 = [-0.42 + 0.3 * Math.cos(h), 1.62 + 0.26 * Math.sin(h), RZ0 + 0.2], C: V3 = [A_A[0] + 0.33 + 0.02 * Math.cos(h), 0.62 + 0.03 * Math.sin(h), A_A[2] + 0.08]; fx.senter = {p: C, ke};
    const g = add('amat', A_A, [[0, 'idle', 'happy'], [F(T.amat7 + 0.3), 'idle', 'grin'], [F(T.dan), 'idle', 'surprised'], [F(T.setiap + 0.4), 'idle', 'happy']], {seed: 2, view: 'front', dir: 1, gaze: t < T.lagiE + 0.2 ? [ke[0], ke[1], 1.4] : [NL[0] - 0.9, 0.3, 1.6]}); g.reach = {p: C, k: 1};
    const er = sm(k01(T.memeluk - 0.1, T.memeluk + 0.4)), jg = sm(k01(T.untuk - 0.1, T.untuk + 0.25)); const E: V3 = [NL[0] - 0.62, 0.05 + 0.006 * Math.sin(t * 2.2), NL[2] + 0.26];
    const n = add('nekleha', NL, [[0, 'idle', 'closed'], [F(T.untuk - 0.05), 'idle', 'wink'], [F(T.jagaE + 0.25), 'idle', 'closed']], {roll: Math.PI / 2, lift: 0.35, view: 'front', gaze: 'cam', seed: 6, dir: 1}); fx.ember.push({p: [E[0] - 0.03 * er - 0.04 * jg, E[1], E[2]], rz: 0.1 + 0.08 * er, gagang: 1.45, air: 0});
    fx.lengan = [E[0] - 0.02 - 0.03 * er - 0.04 * jg, 0.24, E[2] + 0.3]; n.reach = {p: [E[0] + 0.13 - 0.05 * jg, 0.3, E[2] + 0.2], k: 1}; n.reachL = {p: [E[0] + 0.02 - 0.05 * jg, 0.16, E[2] + 0.2], k: 1};
    fx.bantal.push({p: [NL[0] - 1.12, 0.17, NL[2] - 0.42], s: 0.52}); if (t < T.untuk - 0.1 || t > T.jagaE + 0.3) fx.zz.push([NL[0] - 1.05, 0.5, NL[2] + 0.08]); EMBER3.forEach((p, i) => fx.ember.push({p, air: 1, c: ['#2f9af0', '#ffc02a', '#38b86a'][i]}));
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
