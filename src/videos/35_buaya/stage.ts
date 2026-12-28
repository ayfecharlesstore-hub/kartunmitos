// STAGE - "Jangan Menyebut Buaya di Sungai, Nanti Buayanya Datang". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a boy shouts on the river, the elder warns, a crocodile comes) -> sungai (one take: Igo and Kakek Lunsa fish; the whispered
// warning; Igo stands and shouts; a dark shape, the bump; a long dark jagged back; the fish; the knocks; a drifting log; the lesson) -> akhir (another day: he sits still) -> rumah (the bench).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS, SHOT_REAL as R} from './timeline';
import {WY, LX, RX, IGO, IGO_P, KAKEK, EMBER, PAPAN, LOG, TOKP, L_ANAK, L_TETUA, L_BUAYA, R_IGO, R_KAKEK, BANGKU, type V3} from './data';
import {T, BANGUN, BAYANG, JATUH, MUNCUL, GESER, BALIK, LEMPAR, TERBANG, PANTUL, TOK} from './waktu';
import type {BalonK} from './kit';
export {TOTAL, shotAt};

type Rock = {y: number; pz: number; px: number};
export type BuayaFx = {sampan: {x: number; rock: Rock; tua?: boolean; isi: number}[]; batang: {p: V3; dalam: number; naik: number; rz: number} | null; dayung: {ujung: V3; arah: V3} | null; joran: {g: V3; u: V3; a: V3 | null}[];
  ikan: {p: V3; rz: number; v: number; s?: number}[]; riak: {p: V3; k: number; s?: number}[]; cip: {p: V3; k: number; s?: number}[]; gel: {p: V3; k: number} | null; bayang: {p: V3; k: number} | null; buaya: {p: V3; mulut: number; s: number; flip?: boolean; rz?: number} | null;
  bangku: number | null; kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: BuayaFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.78, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.15, p[2]];
/** how the boat lies on the water: a slow swell; Igo standing makes it wobble; the bump throws it, then it settles */
const goyang = (t: number, inti: boolean): Rock => { const s = Math.sin; let pz = 0.008 * s(t * 1.3), px = 0.01 * s(t * 1.05 + 1), y = 0.008 * s(t * 1.6);
  if (inti) { const b = sm((t - BANGUN[0]) / 0.5) * (1 - sm((t - T.bua2E - 0.2) / 0.8)); pz += 0.026 * b * s(t * 4.4); const u = t - T.duk; if (u > 0) { const q = Math.exp(-u * 0.62); pz += 0.115 * q * s(u * 6.1); px += 0.06 * q * s(u * 5.2 + 0.4); y += 0.06 * q * Math.abs(s(u * 6.1)); }
    const g = sm((t - GESER[0]) / 0.3) * (1 - sm((t - GESER[1]) / 0.9)); pz += -0.03 * g; for (const l of LEMPAR) { const v = t - l; if (v > 0) pz += 0.012 * Math.exp(-v * 4) * s(v * 16); } }
  return {y, pz, px}; };
const LOGR = {x: 0, dalam: -0.7, naik: 0, rz: 0}; let LOGP: V3 = [...LOG]; export const logNow = (): V3 => LOGP;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: BuayaFx = {sampan: [], batang: null, dayung: null, joran: [], ikan: [], riak: [], cip: [], gel: null, bayang: null, buaya: null, bangku: null, kata: [], hati: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.92, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  const v2 = (n: number) => Math.floor(f / n) % 2;
  /** a point of the boat (rest coordinates) -> the world */
  const di_ = (r: Rock, X: number) => (p: V3): V3 => [X + (p[0] - X) - (p[1]) * r.pz, p[1] + r.y + (p[0] - X) * r.pz - p[2] * r.px, p[2]];
  const riak = (a: number, d: number, p: V3, s: number) => fx.riak.push({p, k: k01(a, a + d), s});

  if (sh === 'thumb') {
    // the pantangan at its peak: Igo on the bench of the boat, a crocodile with open jaws right beside it
    const r: Rock = {y: 0.02, pz: -0.05, px: 0}, b = di_(r, 0); fx.sampan.push({x: 0, rock: r, isi: 3});
    add('igo', b([-0.5, PAPAN, -0.12]), [[-20, 'ears', 'shock']], {view: 'front', dir: 1, gaze: 'cam', sweat: true, seed: 2, roll: 0.06}); add('kakeklunsa', b([0.7, -0.15, -0.05]), [[-20, 'gemetar', 'shock']], {sit: true, view: 'front', dir: 1, gaze: [-0.2, 0.5, 1.2], seed: 6});
    fx.buaya = {p: [0.62, WY - 0.3, 1.0], mulut: 1, s: 1.22, rz: -0.1}; fx.cip.push({p: [0.62, WY, 1.12], k: 0.3, s: 0.8}, {p: [-0.86, WY, 1.12], k: 0.45, s: 0.55});
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const r = goyang(t, false), b = di_(r, LX), K0 = T.nanti + 0.1, K1 = T.datangE - 0.35; if (t > K0 + 0.4) { r.pz += 0.03 * Math.sin((t - K0) * 6) * Math.exp(-(t - K0 - 0.4)); } fx.sampan.push({x: LX, rock: r, tua: true, isi: -1}); const bw: V3 = [LX - 0.1, 0.4, 1.2];
    add('anaktaman', b(L_ANAK), [[-20, 'idle', 'happy'], [F(T.menyebut - 0.1), 'teriak', 'grin'], [F(T.sungaiE + 0.1), 'idle', 'surprised'], [F(K0 + 0.35), 'ears', 'shock']], {sit: true, seed: 3, view: 'front', dir: 1, roll: r.pz, gaze: t < T.menyebut ? 'cam' : t < T.sungaiE + 0.1 ? [LX - 2.5, 0.7, 2] : t < K0 + 0.2 ? adultF(L_TETUA) : bw});
    add('tetuataman', b(L_TETUA), [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'worried'], [F(T.buaya - 0.05), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(K0 + 0.5), 'gemetar', 'shock']], {sit: true, seed: 6, view: 'front', aim: di(T.jangan - 0.1, T.buaya - 0.05), roll: r.pz, gaze: t < T.jangan - 0.1 ? 'cam' : t < K0 + 0.2 ? kidF(L_ANAK) : bw, talk: says(t, 0, T.nanti + 0.3)});
    kata(T.buaya - 0.1, T.sungaiE + 0.25, [LX - 0.74, 1.5, 0.1], 'BUAYA!', '#ffe23a', 0.95, 0.4, 0.06);
    const u = sm(k01(K0, K1)); if (u > 0) { fx.buaya = {p: [L_BUAYA[0] + 0.7 * (1 - u), L_BUAYA[1] - 0.8 * (1 - u) + 0.015 * Math.sin(t * 3), L_BUAYA[2]], mulut: sm(k01(K1 - 0.45, K1 + 0.1)) * (0.85 + 0.15 * Math.sin(t * 9)), s: 0.92}; riak(K0, 1.3, [L_BUAYA[0], WY, 1.3], 1.8); fx.cip.push({p: [L_BUAYA[0] - 0.5, WY, 1.32], k: k01(K0 + 0.25, K0 + 0.95), s: 0.75}, {p: [L_BUAYA[0] + 0.45, WY, 1.32], k: k01(K0 + 0.35, K0 + 1.05), s: 0.7}); }
  } else if (sh === 'sungai' || sh === 'akhir') {
    const inti = sh === 'sungai', r = goyang(t, inti), b = di_(r, 0);
    // ---- the rods: held while they fish, laid over the rail afterwards ----
    const p0 = inti ? sm(k01(T.tawa - 0.35, T.tawa - 0.05)) : 0, p1 = inti ? sm(k01(T.berbisik - 0.55, T.berbisik - 0.2)) : 0, tk = 0.02 * Math.sin(t * 2.1);
    const GI = mix([-1.0, 0.5, 0.26], [-0.98, 0.36, 0.38], p0), UI = mix([-1.72, 1.2 + tk, 0.95], [-1.86, 0.74, 0.8], p0), GK = mix([1.12, 0.62, 0.24], [1.16, 0.36, 0.38], p1), UK = mix([1.86, 1.42 - tk, 0.95], [2.0, 0.78, 0.8], p1);
    const AI: V3 = [-1.8, WY + 0.012 * Math.sin(t * 3), 1.12], AK: V3 = [1.98, WY + 0.012 * Math.sin(t * 2.7 + 1), 1.1];
    fx.joran.push({g: b(GI), u: b(UI), a: AI}, {g: b(GK), u: b(UK), a: AK}); if (!(inti && t > T.duk)) for (const [q, o] of [[AI, 0], [AK, 1.1]] as [V3, number][]) { if (inti && o === 0 && t > BAYANG[0]) continue; const c = (t + o) % 2.4; fx.riak.push({p: q, k: c / 1.7, s: 0.42}); }
    if (!inti) {
      // ================= another day: he sits still =================
      const DN = T.dan - 0.05; fx.sampan.push({x: 0, rock: r, isi: 2});
      add('igo', b(IGO), [[0, 'idle', 'happy'], [F(T.sejak), 'idle', 'closed'], [F(T.igo6), 'idle', 'happy'], [F(T.duduk + 0.1), 'proud', 'happy'], [F(DN), 'idle', 'surprised'], [F(T.kayunyaE - 0.35), 'shrug', 'smirk']], {sit: true, seed: 2, view: 'front', dir: 1, roll: r.pz, reachL: {p: b(GI), k: 1 - sm(k01(DN + 0.1, DN + 0.3))}, gaze: t < T.igo6 ? AI : t < DN ? 'cam' : t < T.kayunyaE - 0.35 ? [LOG[0], 0, LOG[2] + 0.4] : 'cam'});
      add('kakeklunsa', b(KAKEK), [[0, 'idle', 'happy'], [F(T.tenang3E - 0.2), 'idle', 'grin']], {sit: true, seed: 6, view: 'front', dir: 1, roll: r.pz, reach: {p: b(GK), k: 1}, gaze: t < T.igo6 + 0.2 ? AK : kidF(IGO)});
      fx.hati.push({p: [0.55, 1.35, 0.3], k: k01(T.tenang3E - 0.2, T.tenang3E + 1.0)});
      fx.kilau.push({p: [-0.5, 1.02, 0.3], k: k01(T.duduk, T.duduk + 0.9)});
    } else {
      // ================= that morning, one take =================
      const L3 = LEMPAR[LEMPAR.length - 1], isi = t < T.semua ? 3 : t < LEMPAR[1] ? 2 : t < LEMPAR[2] ? 1 : 0; fx.sampan.push({x: 0, rock: r, isi});
      // ---- the log: a dark shape gliding in, the bump, the ridged back, turned over ----
      const mk = k01(MUNCUL[0], MUNCUL[1]), nk = sm(k01(BALIK[0], BALIK[1])), D0 = -0.72, bob = 0.012 * Math.sin(t * 1.9); LOGR.dalam = D0 + (0.02 - D0) * sm(mk) + 0.13 * nk + bob * sm(mk); LOGR.naik = nk; LOGR.rz = 0.02 * Math.sin(t * 1.1) * sm(mk) + 0.075 * nk + 0.05 * Math.sin(Math.PI * k01(BALIK[0], BALIK[1] + 0.3));
      for (const k of TOK) { const v = t - k; if (v > 0 && v < 0.6) LOGR.dalam -= 0.03 * Math.exp(-v * 9) * Math.cos(v * 18); } for (const l of LEMPAR) { const v = t - l - TERBANG; if (v > 0 && v < 0.6) LOGR.dalam -= 0.018 * Math.exp(-v * 9) * Math.cos(v * 18); }
      LOGP = [LOG[0], WY + LOGR.dalam, LOG[2]]; if (t > MUNCUL[0]) fx.batang = {p: [LOG[0], WY, LOG[2]], dalam: LOGR.dalam, naik: LOGR.naik, rz: LOGR.rz};
      if (t > BAYANG[0]) { const u = sm(k01(BAYANG[0], BAYANG[1])), bp: V3 = t < T.duk ? mix([-3.6, WY, 2.5], [LOG[0], WY, 0.74], u) : mix([LOG[0], WY, 0.74], LOG, sm(k01(T.duk, T.duk + 1.2))); fx.bayang = {p: bp, k: sm(k01(BAYANG[0], BAYANG[0] + 0.4))}; }
      riak(T.duk - 0.02, 1.5, [-0.35, WY, 0.7], 1.5); riak(T.duk + 0.5, 1.5, [0.7, WY, 0.7], 1.3); riak(T.bergoyang, 1.5, [-0.8, WY, 0.7], 1.5); fx.cip.push({p: [-0.34, WY, 0.6], k: k01(T.duk - 0.02, T.duk + 0.7), s: 1.05}, {p: [-1.25, WY, 0.5], k: k01(T.bergoyang - 0.1, T.bergoyang + 0.5), s: 0.55}, {p: [1.2, WY, 0.5], k: k01(T.bergoyang + 0.18, T.bergoyang + 0.8), s: 0.55});
      const gk = k01(T.gasp + 0.1, MUNCUL[1]); if (gk > 0 && gk < 1) fx.gel = {p: [LOG[0], WY, LOG[2]], k: gk}; riak(MUNCUL[0], 1.6, [LOG[0] - 0.5, WY, LOG[2]], 1.6); riak(MUNCUL[0] + 0.25, 1.7, [LOG[0] + 0.5, WY, LOG[2]], 1.6); riak(T.kasar, 1.6, [LOG[0] - 0.8, WY, LOG[2]], 1.3); fx.cip.push({p: [LOG[0] - 0.6, WY, LOG[2] + 0.2], k: k01(MUNCUL[0] + 0.22, MUNCUL[0] + 0.9), s: 0.7}, {p: [LOG[0] + 0.6, WY, LOG[2] + 0.2], k: k01(MUNCUL[0] + 0.32, MUNCUL[0] + 1.0), s: 0.65});
      riak(BALIK[0], 1.5, [LOG[0] + 0.8, WY, LOG[2]], 1.5); fx.cip.push({p: [LOG[0] + 1.0, WY, LOG[2] + 0.2], k: k01(BALIK[0] + 0.1, BALIK[0] + 0.75), s: 0.7});
      // ---- Kakek Lunsa ----
      const D1 = T.kakek4 - 0.05, D2 = D1 + 0.45, D3 = T.tawa2 + 0.45, D4 = D3 + 0.65, dk = sm(k01(D1, D2)) * (1 - sm(k01(D3, D4)));
      { // the paddle: beside him on the rail; lifted; knocking tok tok tok
        let h = 0.3; const N = TOK.length; if (t >= D2 - 0.1) { h = 0.3 * (1 - sm(k01(TOK[0] - 0.28, TOK[0]))); for (let i = 0; i < N; i++) { const a = TOK[i], c = i + 1 < N ? TOK[i + 1] : TOK[i] + 0.7; if (t >= a && t < c) h = i + 1 < N ? 0.17 * Math.sin(Math.PI * k01(a, c)) : 0.3 * sm(k01(a + 0.08, c)); } if (t > TOK[N - 1] + 0.7) h = 0.3; }
        const U0: V3 = b([2.52, 0.6, 0.3]), A0: V3 = b([1.3, 0.36, 0.42]), U1: V3 = [TOKP[0], TOKP[1] + h, TOKP[2]], A1: V3 = b([1.3, 0.72 + h * 0.25, 0.34]); let U = mix(U0, U1, dk), A = mix(A0, A1, dk); if (t > D3) { const q = sm(k01(D3, D4)); U = mix(U1, b([1.62, 0.3, 0.52]), q); A = mix(A1, b([2.42, 0.72, 0.4]), q); } fx.dayung = {ujung: U, arah: A};
        const L = Math.hypot(A[0] - U[0], A[1] - U[1], A[2] - U[2]), q = (m: number): V3 => mix(U, A, m / L), pegang = dk > 0.02 ? dk : 0;
        const bg: V3 = [-0.3, 0.35, 0.3], hd: V3 = kidF(t < GESER[0] ? IGO : IGO_P), log: V3 = [LOG[0], 0, LOG[2]], rail = di(T.duk, T.bergoyangE + 0.9) ? sm(k01(T.duk, T.duk + 0.2)) * (1 - sm(k01(T.bergoyangE + 0.6, T.bergoyangE + 0.9))) : 0, el = sm(k01(T.itu5 - 0.05, T.itu5 + 0.3));
        const g = add('kakeklunsa', b(KAKEK), [[0, 'idle', 'happy'], [F(T.airnya), 'idle', 'closed'], [F(T.kakek2 - 0.1), 'idle', 'neutral'], [F(T.berbisik - 0.05), 'bisik', 'neutral'], [F(T.jangan2 - 0.05), 'geleng', 'worried'], [F(T.buaya2 - 0.05), 'bisik', 'worried'], [F(T.nanti2 - 0.08), 'talk', 'worried'], [F(T.dipanggilE + 0.05), 'idle', 'neutral'], [F(T.kalau), 'cross', 'surprised'], [F(T.kusuruh + 0.4), 'cross', 'tired'], [F(BANGUN[0]), 'idle', 'surprised'], [F(T.bua1 + 0.1), 'ears', 'worried'], [F(T.sini), 'geleng', 'worried'], [F(T.bua2), 'facepalm', 'tired'], [F(T.bua2E + 0.5), 'idle', 'neutral'], [F(T.duk), 'idle', 'surprised'], [F(T.samping), 'idle', 'neutral'], [F(T.muncul + 0.2), 'idle', 'surprised'], [F(T.kasar), 'elus', 'neutral'], [F(T.kakek3 + 0.2), 'idle', 'surprised'], [F(T.ampun + 0.4), 'elus', 'smirk'], [F(T.ini + 0.3), 'geleng', 'smirk'], [F(LEMPAR[1]), 'laugh', 'grin'], [F(D1), 'idle', 'smirk'], [F(T.tok1 - 0.1), 'idle', 'closed'], [F(T.tawa2), 'laugh', 'grin'], [F(T.buaya4 - 0.05), 'talk', 'grin'], [F(T.bunyinya), 'shrug', 'grin'], [F(T.ini2 - 0.05), 'point', 'grin'], [F(T.hanyutE + 0.15), 'laugh', 'grin'],
          [F(T.menyebut2 - 0.05), 'talk', 'happy'], [F(T.tidak), 'geleng', 'happy'], [F(T.tapi - 0.05), 'talk', 'neutral'], [F(T.kita), 'present', 'happy'], [F(T.kalau2 - 0.05), 'talk', 'worried'], [F(T.sampannya - 0.05), 'geleng', 'worried'], [F(T.terbalikE + 0.2), 'idle', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.05), 'talk', 'happy'], [F(T.hati), 'present', 'happy'], [F(T.itu5 - 0.05), 'elusKepala', 'happy']],
          {sit: true, view: 'front', dir: di(T.berbisik - 0.1, T.jangan2) || di(T.buaya2 - 0.05, T.nanti2 - 0.08) || di(T.ini2 - 0.08, T.hanyutE + 0.15) || t > T.itu5 - 0.05 ? -1 : 1, seed: 6, roll: r.pz * 0.9, sweat: false,
            gaze: t < T.airnya ? 'cam' : t < T.kakek2 - 0.1 ? AK : t < T.dipanggilE ? hd : t < T.kusuruh + 0.4 ? hd : t < BANGUN[0] ? 'cam' : t < T.bua2 ? [-0.7, 1.1, 0.1] : t < T.duk ? undefined : t < T.samping ? hd : t < T.kakek3 ? log : t < T.ampun ? hd : t < T.ini ? 'cam' : t < D1 ? hd : t < T.tawa2 ? log : t < T.ini2 ? hd : t < T.hanyutE + 0.15 ? log : t < T.mungkin ? hd : t < T.tapi2 ? 'cam' : hd,
            talk: says(t, T.di, T.dipanggilE) || says(t, T.buaya4, T.pentingE)});
        if (p1 < 1) g.reach = {p: b(GK), k: 1 - p1}; if (rail > 0) { g.reach = {p: b([1.24, 0.33, 0.36]), k: rail}; g.reachL = {p: b([0.44, 0.33, 0.4]), k: rail}; } if (pegang) { g.reach = {p: q(1.12), k: pegang}; g.reachL = {p: q(0.68), k: pegang}; }
        if (el > 0) g.reach = {p: [IGO_P[0] + 0.16, 0.92, 0.3], k: el}; void bg; void L3; }
      // ---- Igo ----
      { const naik = sm(k01(BANGUN[0], BANGUN[1])) * (1 - sm(k01(JATUH[0], JATUH[1]))), gs = sm(k01(GESER[0], GESER[1])), berdiri = t > BANGUN[0] + 0.12 && t < JATUH[0] + 0.2; let p: V3 = mix(IGO, IGO_P, gs); p = [p[0] + 0.06 * naik, p[1] + naik * (PAPAN - IGO[1]) + 0.05 * Math.sin(Math.PI * k01(GESER[0], GESER[1])) + 0.05 * Math.sin(Math.PI * k01(BANGUN[0], BANGUN[1])), p[2] - 0.14 * naik];
        const log: V3 = [LOG[0] - 0.1, 0, LOG[2]], ka = adultF(KAKEK), rail = t > T.duk ? sm(k01(JATUH[1] - 0.05, JATUH[1] + 0.12)) * (1 - sm(k01(T.gasp - 0.15, T.gasp + 0.05))) : 0, EB = b([EMBER[0] + 0.02, 0.44, 0.16]);
        const g = add('igo', b(p), [[0, 'idle', 'happy'], [F(T.sungainya), 'idle', 'grin'], [F(T.kakek2), 'idle', 'surprised'], [F(T.jangan2), 'idle', 'neutral'], [F(T.nanti2 + 0.2), 'idle', 'fake'], [F(T.tawa - 0.05), 'laugh', 'grin'], [F(T.kalau - 0.05), 'talk', 'smirk'], [F(T.kusuruh - 0.05), 'present', 'grin'], [F(T.kek - 0.05), 'proud', 'smug'], [F(BANGUN[0]), 'cheer', 'grin'], [F(T.bua1 - 0.12), 'teriak', 'grin'], [F(T.bua1E + 0.04), 'wave', 'grin'], [F(T.bua2 - 0.1), 'teriak', 'grin'], [F(T.bua2E + 0.12), 'dengar', 'smirk'], [F(T.duk - 0.25), 'idle', 'surprised'], [F(T.duk), 'ears', 'shock'], [F(JATUH[1]), 'idle', 'panik'], [F(T.gasp - 0.05), 'ears', 'shock'], [F(T.samping + 0.1), 'idle', 'worried'], [F(T.muncul - 0.1), 'gemetarPeluk', 'shock'], [F(T.gelap), 'gemetar', 'shock'], [F(T.bergerigi - 0.05), 'ears', 'panik'], [F(GESER[0]), 'gemetarPeluk', 'panik'], [F(T.buayanya - 0.08), 'point', 'shock'], [F(T.ampun - 0.06), 'doa', 'panik'], [F(T.aku), 'doa', 'perih'], [F(T.ini - 0.1), 'idle', 'panik'], [F(L3 + 0.45), 'gemetarPeluk', 'worried'], [F(T.dayungE), 'gemetarPeluk', 'shock'], [F(T.tok1 + 0.1), 'idle', 'surprised'], [F(T.tawa2 + 0.1), 'idle', 'fake'], [F(T.bunyinya), 'think', 'surprised'], [F(T.ini2), 'idle', 'surprised'], [F(T.hanyutE), 'garuk', 'fake'],
          [F(T.menyebut2), 'idle', 'surprised'], [F(T.tidak + 0.2), 'idle', 'fake'], [F(T.tapi), 'idle', 'neutral'], [F(T.kita), 'idle', 'happy'], [F(T.kalau2), 'idle', 'surprised'], [F(T.sampannya), 'gemetarPeluk', 'worried'], [F(T.terbalikE + 0.3), 'idle', 'neutral'], [F(T.mungkin), 'garuk', 'fake'], [F(T.tapi2), 'idle', 'happy'], [F(T.itu5), 'idle', 'closed']],
          {sit: !berdiri, view: 'front', dir: di(T.buayanya - 0.08, T.ampun - 0.06) ? -1 : 1, seed: 2, roll: r.pz * 0.9 + 0.3 * Math.sin(Math.PI * k01(T.duk, JATUH[1])), sweat: di(T.duk, T.tawa2), pointUp: false, aim: di(T.buayanya - 0.1, T.ampun - 0.06) ? true : undefined,
            gaze: t < T.sungainya ? 'cam' : t < T.airnya ? [-3, 1.0, 2] : t < T.kakek2 ? AI : t < T.nanti2 + 0.2 ? ka : t < T.tawa - 0.05 ? 'cam' : t < T.kek - 0.05 ? ka : t < BANGUN[0] ? 'cam' : t < T.bua1 - 0.1 ? 'cam' : t < T.bua2E + 0.1 ? [-1.6, 0.8, 2.2] : t < T.duk - 0.25 ? [-2.2, 0.4, 2.2] : t < T.duk ? log : t < T.samping ? 'cam' : t < T.muncul ? log : t < T.gelap ? log : t < T.kakek3 ? [LOG[0], 0, 1.4] : t < T.buayanya ? ka : t < T.ampun ? log : t < T.aku ? log : t < T.ini ? 'cam' : t < L3 + 0.45 ? log : t < T.tawa2 ? log : t < T.ini2 ? ka : t < T.hanyutE ? log : t < T.menyebut2 ? 'cam' : t < T.mungkin ? ka : t < T.tapi2 ? 'cam' : t < T.itu5 ? ka : 'cam',
            talk: says(t, T.kalau, T.kekE) || says(t, T.bua1, T.bua2E) || says(t, T.kakek3, T.ikankuE)});
        if (p0 < 1) g.reachL = {p: b(GI), k: 1 - p0}; if (rail > 0) { g.reachL = {p: b([-1.05, 0.33, 0.38]), k: rail}; g.reach = {p: b([-0.42, 0.33, 0.42]), k: rail}; }
        // the fish: a hand into the bucket, a fish held up, then one after the other
        const lontar = (l: number): {h: V3; k: number} | null => { const S: V3 = [IGO_P[0] - 0.28, 0.8, 0.1], A: V3 = [IGO_P[0] - 0.32, 0.56, 0.2]; if (t < l - 0.2 || t > l + 0.16) return null; return t < l ? {h: mix(EB, S, sm(k01(l - 0.2, l - 0.04))), k: 1} : {h: mix(S, A, sm(k01(l, l + 0.12))), k: 1}; };
        if (t > T.ini - 0.1 && t < L3 + 0.45) { const angkat = sm(k01(T.ambil - 0.05, T.ambil + 0.2)); let h: V3 = mix(EB, b([IGO_P[0] - 0.27, 0.78, 0.1]), angkat); let pegangI = t > T.ini + 0.1 && t < LEMPAR[0]; if (t >= LEMPAR[0]) { h = EB; pegangI = false; for (const l of LEMPAR) { const o = lontar(l); if (o) { h = o.h; pegangI = t < l && t > l - 0.17; } } } else if (t > T.semua) h = [h[0], h[1] + 0.03 * Math.sin(t * 20), h[2]];
          const kk = sm(k01(T.ini - 0.1, T.ini + 0.12)) * (1 - sm(k01(L3 + 0.2, L3 + 0.45))); g.reachL = {p: h, k: kk}; g.dir = 1; if (pegangI) fx.ikan.push({p: [h[0] - 0.02, h[1] + 0.13, h[2] + 0.04], rz: -1.35 + 0.25 * Math.sin(t * 22), v: v2(2), s: 0.38}); }
        LEMPAR.forEach((l, i) => { const S: V3 = [IGO_P[0] - 0.26, 0.9, 0.2], E: V3 = [LOG[0] - 0.62 + 0.2 * i, WY + 0.34, LOG[2] + 0.02], O: V3 = [E[0] - 0.12 + 0.1 * i, WY, LOG[2] + 0.62], u = k01(l, l + TERBANG), w = k01(l + TERBANG, l + TERBANG + PANTUL); if (u > 0 && u < 1) fx.ikan.push({p: arc(S, E, u, 0.3), rz: 0.6 + u * 7, v: v2(2), s: 0.38}); else if (u >= 1 && w < 1) fx.ikan.push({p: arc(E, O, w, 0.26), rz: 1.2 + w * 5, v: v2(2), s: 0.38}); const S1 = l + TERBANG + PANTUL; fx.cip.push({p: O, k: k01(S1 - 0.02, S1 + 0.5), s: 0.42}); riak(S1, 1.0, O, 0.7); }); }
      // ---- words and thoughts ----
      kata(T.bua1 - 0.02, T.bua1E + 0.1, [-0.6, 1.78, 0.2], 'BUAYAAA!', '#ffe23a', 1.35, 1.0, 0.06); kata(T.bua2 - 0.02, T.bua2E + 0.28, [-0.36, 1.8, 0.2], 'BUAYAAA!', '#ffb23a', 1.35, 1.2, -0.06); kata(T.duk - 0.02, T.duk + 0.95, [0.02, 1.62, 0.5], 'DUK!', '#ff7a3a', 1.35, 1.4, -0.08);
      TOK.forEach((k, i) => kata(k - 0.02, (i < 2 ? TOK[i + 1] : k + 0.62), [0.4 + 0.05 * (i - 1), 1.46 + 0.05 * (i % 2), 0.12], 'TOK!', ['#ffe23a', '#9cf07a', '#7fd8ff'][i], 0.9, 0.4, 0.1 - 0.1 * i));
      const BK: V3 = [KAKEK[0] - 0.36, 1.86, -0.2], BI: V3 = [IGO[0] + 0.42, 1.62, -0.2];
      bal(T.merasa - 0.15, T.tawa + 0.05, BK, 'dengar', 0.98, true); bal(T.kusuruh - 0.05, T.kekE + 0.2, BI, 'antre', 0.98); bal(T.menyebut2 + 0.1, T.buaya5E + 0.3, BK, 'coret', 0.98, true); bal(T.kita - 0.05, T.waspadaE + 0.25, BK, 'tenang', 0.98, true); bal(T.berdiri2 - 0.05, T.sampan5E + 0.2, BK, 'goyang', 0.98, true); bal(T.sampannya - 0.02, T.terbalikE + 0.5, BK, 'balik', 0.98, true);
      fx.hati.push({p: [IGO_P[0] + 0.02, 1.16, 0.3], k: k01(T.itu5 + 0.1, T.itu5 + 1.3)}, {p: [KAKEK[0] + 0.05, 1.42, 0.3], k: k01(T.itu5 + 0.4, T.itu5 + 1.6)}); fx.kilau.push({p: [LOG[0] + 1.1, 0.42, LOG[2] + 0.2], k: k01(T.batang + 0.1, T.batang + 1.0)});
    }
  } else {
    // ================= the yard: the log is a bench now =================
    fx.bangku = k01(T.si - 0.04, T.si + 0.3); const NM: V3 = [BANGKU[0] + 0.1, 0.3, BANGKU[2] + 0.4];
    add('igo', R_IGO, [[0, 'idle', 'grin'], [F(T.bangku - 0.05), 'cheer', 'grin'], [F(T.rumahE + 0.1), 'idle', 'happy'], [F(T.namanya - 0.05), 'think', 'smirk'], [F(T.si - 0.05), 'cheer', 'grin']], {sit: true, view: 'front', dir: 1, seed: 2, gaze: t < T.namanya ? 'cam' : t < T.si ? NM : 'cam'});
    add('kakeklunsa', R_KAKEK, [[0, 'idle', 'happy'], [F(T.bangku), 'idle', 'grin'], [F(T.namanya - 0.05), 'idle', 'surprised'], [F(T.si), 'laugh', 'grin']], {sit: true, view: 'front', dir: 1, seed: 6, gaze: t < T.bangku ? 'cam' : t < T.namanya ? kidF(R_IGO) : t < T.si ? NM : kidF(R_IGO)});
    fx.hati.push({p: [RX + 0.1, 1.2, 0.95], k: k01(T.si + 0.1, T.si + 1.3)}); fx.kilau.push({p: [RX - 1.2, 0.72, 0.9], k: k01(T.siE - 0.2, T.siE + 0.8)}, {p: [RX + 0.62, 0.45, 1.0], k: k01(T.si + 0.2, T.si + 1.2)});
  }
  fx.kilau = fx.kilau.filter((q) => q.k > 0 && q.k < 1); fx.hati = fx.hati.filter((q) => q.k > 0 && q.k < 1); fx.riak = fx.riak.filter((q) => q.k > 0 && q.k < 1); fx.cip = fx.cip.filter((q) => q.k > 0 && q.k < 1);
  void R; return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
