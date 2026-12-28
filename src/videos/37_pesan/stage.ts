// STAGE - "Jangan Lupa Menyampaikan Pesan Orang, Nanti Matanya Bengkak". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: an elder gives a boy a message; his eyes swell) -> jalan (one take: Etek Nur whispers the message, Rizal runs home, the runaway kite, the field, dusk, the message flies off)
// -> halaman (next morning: the guava tree, the bees, two stings) -> teras (Amak's cold compress on the bale-bale; he remembers: the nest) -> akhir (messages delivered, even to the bees: from afar, with a helmet).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS, SHOT_REAL as R} from './timeline';
import {HX, R_J, N_J, PJ, SARANG, PETIK, R_P, R_PINTU, R_LARI, R_B, A_B, BAK, R_A, A_A, L_ANAK, L_TETUA, type V3} from './data';
import {T, LARI, KEJAR, TANGKAP, KE_POHON, PETIKT, KELUARL, SENGAT, PULANGL, RABA, KOMPRES, BUKA, PANGGIL, HELM, KACA} from './waktu';
import type {BalonK, LebahP} from './kit';
export {TOTAL, shotAt};

export type PsFx = {petik: boolean; goyang: number; sarang: {getar: number; buka: number; s?: number; p?: V3} | null; lebah: LebahP[]; letup: {p: V3; k: number; s?: number}[]; layang: {p: V3; s?: number; rz?: number} | null; surat: {p: V3; s?: number; rz?: number; sayap?: boolean}[]; air: {p: V3; s?: number; lap?: boolean} | null; tetes: {p: V3; s?: number}[];
  kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; kilau: {p: V3; k: number}[]; sama: {p: V3; k: number; s?: number} | null; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: PsFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const pop = (k: number) => k <= 0 ? 0 : k < 0.5 ? 1.18 * sm(k / 0.5) : 1.18 - 0.18 * sm((k - 0.5) / 0.5);
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.76, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.15, p[2]];
/** position on a path of [t, x, z] keys; moving? ; direction of travel in x */
const jejak = (K: [number, number, number][], t: number): [number, number, boolean, 1 | -1] => { if (t <= K[0][0]) return [K[0][1], K[0][2], false, 1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (t - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e, Math.hypot(x1 - x0, z1 - z0) > 0.05, x1 >= x0 ? 1 : -1]; } const k = K[K.length - 1]; return [k[1], k[2], false, 1]; };
/** smooth curve through [t, x, y, z] keys (Catmull-Rom) */
const kurva = (K: [number, number, number, number][], t: number): V3 => { if (t <= K[0][0]) return [K[0][1], K[0][2], K[0][3]]; const n = K.length; if (t >= K[n - 1][0]) return [K[n - 1][1], K[n - 1][2], K[n - 1][3]]; let i = 1; while (K[i][0] < t) i++; const p0 = K[Math.max(0, i - 2)], p1 = K[i - 1], p2 = K[i], p3 = K[Math.min(n - 1, i + 1)], u = (t - p1[0]) / (p2[0] - p1[0]); return [1, 2, 3].map((d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u * u + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u * u * u)) as V3; };
let RZC: V3 = [...R_J], LYC: V3 = [-6, 2.6, 7.2]; export const rizalNow = (): V3 => RZC; export const layangNow = (): V3 => LYC;
/** the run home and the run after the kite */
export const LK: [number, number, number][] = [[8.0, -0.55, 5.4], [9.75, R_J[0], R_J[2]], [LARI[0], R_J[0], R_J[2]], [LARI[1], -3.3, 5.6], [KEJAR[0], -3.3, 5.6], [31.35, -1.7, 8.7], [32.35, 0.3, 9.7], [TANGKAP - 0.12, 0.75, 9.9]];
const KITE: [number, number, number, number][] = [[27.3, -6.6, 2.9, 6.6], [28.5, -4.7, 2.4, 6.6], [29.4, -3.6, 2.2, 6.7], [30.3, -2.4, 2.15, 8.2], [31.3, -0.8, 1.85, 9.4], [32.2, 0.95, 1.5, 9.9], [32.7, 1.12, 1.62, 9.95], [TANGKAP, 0.77, 1.37, 9.83]];
/** the bee i: out of the nest, round his head, (0 and 1) into an eye, home again */
const PINTU_S: V3 = [SARANG[0] + 0.02, SARANG[1] - 0.06, SARANG[2] + 0.06];
function lebahDi(i: number, t: number, H: V3): LebahP | null { const t0 = KELUARL + i * 0.09, t1 = t0 + 0.72, p0 = PULANGL[0] + i * 0.05, p1 = PULANGL[1] + i * 0.06; if (t < t0 || t > p1) return null;
  const orb = (q: number): V3 => { const a = q * (4.6 + 0.35 * (i % 3)) * (i % 2 ? 1 : -1) + i * 2.1, r = 0.5 + 0.07 * (i % 3); return [H[0] + Math.cos(a) * r, H[1] + 0.12 + 0.17 * Math.sin(q * 5.1 + i * 1.9) + 0.05 * (i % 2), H[2] + 0.06 + 0.32 * Math.sin(a)]; };   // half of the way round they pass behind his head
  const at = (q: number): V3 => { let p = q < t1 ? arc(PINTU_S, orb(q), sm((q - t0) / (t1 - t0)), 0.12) : q < p0 ? orb(q) : arc(orb(q), PINTU_S, sm((q - p0) / (p1 - p0)), 0.18); if (i < 2) { const S = SENGAT[i], k = sm((q - S + 0.3) / 0.28) * (1 - sm((q - S - 0.04) / 0.3)); if (k > 0) p = mix(p, [H[0] + (i ? 0.075 : -0.075), H[1] + 0.02, H[2] + 0.16], k); } return p; };
  const p = at(t), v = at(t + 0.03), masuk = i < 2 && Math.abs(t - SENGAT[i]) < 0.32; return {p, dir: masuk ? (i ? -1 : 1) : v[0] >= p[0] ? 1 : -1, marah: true, s: 0.2, rz: cl((v[1] - p[1]) * 6, -0.4, 0.4) * (v[0] >= p[0] ? 1 : -1), jejak: t < t1 || t > p0 ? [0.07, 0.14, 0.21].map((d) => at(Math.max(t0, t - d))) : undefined}; }

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: PsFx = {petik: t > PETIKT && sh !== 'thumb', goyang: 0, sarang: null, lebah: [], letup: [], layang: null, surat: [], air: null, tetes: [], kata: [], hati: [], kilau: [], sama: null, balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.92, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  const letup = (a: number, p: V3, s = 0.42) => { const k = k01(a, a + 0.36); if (k > 0 && k < 1) fx.letup.push({p, k, s}); };

  if (sh === 'thumb') {
    const q: V3 = [PJ[0] - 0.16, 0, PJ[2] + 1.95]; RZC = q; fx.sarang = {getar: 0, buka: 1, s: 0.54, p: [q[0] + 0.49, 1.04, q[2] - 0.75]}; const H: V3 = [q[0], 0.72, q[2]];
    add('rizal', q, [[-20, 'ears', 'shock']], {view: 'front', dir: 1, gaze: 'cam', seed: 2, bengkak: [1.25, 1.25]});
    add('amak', [q[0] - 0.52, 0, q[2] - 1.25], [[-20, 'pegangPipi', 'shock']], {view: 'front', dir: 1, gaze: kidF(q), seed: 6});
    fx.lebah.push({p: [H[0] + 0.25, H[1] + 0.21, H[2] + 0.2], dir: -1, s: 0.17, rz: 0.15}, {p: [H[0] - 0.29, H[1] + 0.02, H[2] + 0.2], dir: 1, s: 0.16, rz: -0.12}, {p: [H[0] + 0.33, H[1] - 0.12, H[2] + 0.2], dir: -1, s: 0.16, rz: -0.1});
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const S0 = T.matanya + 0.45, S1 = T.bengkak - 0.02, BL_: V3 = [L_ANAK[0] + 0.42, 1.78, L_ANAK[2] - 0.2];
    add('anakminang', L_ANAK, [[-20, 'idle', 'happy'], [F(T.jangan), 'dengar', 'neutral'], [F(T.lupa + 0.6), 'idle', 'happy'], [F(T.orangE + 0.1), 'garuk', 'fake'], [F(T.nanti + 0.15), 'idle', 'surprised'], [F(S0), 'lihatTangan', 'shock'], [F(S1 + 0.1), 'gemetar', 'panik']], {seed: 3, view: 'front', dir: 1, bengkak: [pop(k01(S0, S0 + 0.3)), pop(k01(S1, S1 + 0.3))], gaze: t < T.orangE + 0.1 ? adultF(L_TETUA) : t < T.nanti ? 'cam' : t < S0 ? adultF(L_TETUA) : 'cam'});
    add('tetuaminang', L_TETUA, [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.05), 'talk', 'worried'], [F(T.lupa + 0.3), 'point', 'worried'], [F(T.orangE), 'geleng', 'worried'], [F(T.nanti), 'talk', 'worried'], [F(S1), 'geleng', 'tired']], {seed: 6, view: 'front', dir: -1, aim: false, gaze: t < T.jangan + 0.02 ? 'cam' : kidF(L_ANAK), talk: says(t, 0, S0)});
    letup(S0 - 0.03, [L_ANAK[0] - 0.1, 0.74, L_ANAK[2] + 0.2], 0.26); letup(S1 - 0.03, [L_ANAK[0] + 0.11, 0.74, L_ANAK[2] + 0.2], 0.26); bal(T.jangan, T.orangE + 0.35, BL_, 'surat', 0.86, true);
  } else if (sh === 'jalan') {
    // ================= late afternoon, one take: the lane -> the field -> dusk =================
    const [rx, rz, rj, rd] = jejak(LK, t), dapat = t >= TANGKAP, jump = Math.sin(Math.PI * k01(32.42, TANGKAP)), rp: V3 = [rx, 0.24 * jump, rz]; RZC = [rx, 0, rz];
    const lyk = kurva(KITE, t); LYC = dapat ? [rx + 0.02, 1.37 + 0.025 * Math.abs(Math.sin((t - TANGKAP) * 6)) * (1 - k01(34.3, 34.8)), rz - 0.07] : [lyk[0], lyk[1] + 0.05 * Math.sin(t * 5), lyk[2]]; if (t > 26.8) fx.layang = {p: LYC, s: 0.66, rz: dapat ? 0.06 * Math.sin(t * 5) * (1 - k01(34.3, 34.8)) : 0.24 * Math.sin(t * 3.1) - 0.12};
    const g = add('rizal', rp, [[0, 'walk', 'happy'], [F(9.75), 'wave', 'happy'], [F(T.etek2), 'idle', 'happy'], [F(T.membisikkan - 0.1), 'dengar', 'surprised'], [F(T.amakE + 0.3), 'idle', 'happy'], [F(T.jangan2), 'idle', 'fake'], [F(T.nanti2 + 0.1), 'idle', 'surprised'], [F(T.tawa - 0.1), 'laugh', 'grin'], [F(T.masa - 0.06), 'talk', 'grin'], [F(T.bengkak3), 'present', 'smirk'], [F(T.memangnya - 0.06), 'talk', 'grin'], [F(T.meninju - 0.1), 'flex', 'grin'], [F(T.meninjuE + 0.15), 'idle', 'happy'], [F(LARI[0]), 'lari', 'grin'], [F(LARI[1]), 'idle', 'surprised'], [F(T.layang - 0.1), 'point', 'grin'], [F(KEJAR[0]), 'lari', 'grin'], [F(32.38), 'cheer', 'grin'], [F(TANGKAP + 0.1), 'cheer', 'grin'], [F(34.2), 'cheer', 'happy']],
      {seed: 2, pace: rj && t > 20 ? 1.9 : 1.6, view: rj && t < 32.36 ? 'side' : 'front', dir: rj ? rd : di(LARI[0], KEJAR[0]) ? -1 : 1, pointUp: di(T.layang - 0.12, KEJAR[0]),
        gaze: rj && t < 32.36 ? undefined : t < T.masa ? adultF(N_J) : t < T.memangnya - 0.06 ? adultF(N_J) : t < T.meninjuE + 0.15 ? 'cam' : t < LARI[0] ? adultF(N_J) : t < KEJAR[0] ? LYC : t < T.pesannya2 ? LYC : 'cam', talk: says(t, T.masa, T.meninjuE)});
    if (dapat) { const k = sm(k01(TANGKAP, TANGKAP + 0.12)); g.reach = {p: [LYC[0] + 0.13, LYC[1] - 0.09, LYC[2]], k}; g.reachL = {p: [LYC[0] - 0.13, LYC[1] - 0.09, LYC[2]], k}; }
    if (t < 29.9) add('eteknur', N_J, [[0, 'idle', 'happy'], [F(9.2), 'wave', 'happy'], [F(T.etek2 - 0.1), 'idle', 'neutral'], [F(T.membisikkan - 0.15), 'bisik', 'neutral'], [F(T.amakE + 0.35), 'idle', 'happy'], [F(T.sampaikan - 0.06), 'talk', 'happy'], [F(T.jangan2 - 0.06), 'point', 'worried'], [F(T.lupa2E + 0.15), 'talk', 'worried'], [F(T.bengkak2E + 0.15), 'idle', 'neutral'], [F(T.masa + 0.3), 'cross', 'tired'], [F(LARI[0] - 0.1), 'idle', 'surprised'], [F(LARI[0] + 0.5), 'wave', 'worried']],
      {seed: 6, view: 'front', dir: -1, pointUp: di(T.jangan2 - 0.1, T.lupa2E + 0.2), bg: t > 29, gaze: t < T.membisikkan - 0.15 ? kidF(rp) : t < LARI[0] ? kidF(R_J) : [-4, 0.8, 5.5], talk: says(t, T.sampaikan, T.bengkak2E)});
    const BT: V3 = [(R_J[0] + N_J[0]) / 2 - 0.1, 1.98, R_J[2] - 0.25], BR: V3 = [R_J[0] + 0.05, 1.62, R_J[2] - 0.2];
    bal(T.sebuah - 0.2, T.amakE + 0.75, BT, 'tanya', 0.92, true); bal(T.nanti2 + 0.05, T.bengkak2E + 0.4, BT, 'mata', 0.92, true); bal(T.pesannya - 0.1, T.meninjuE + 0.4, BR, 'tinju', 0.92);
    // the message, forgotten: it leaves his head and flies away
    if (t > T.pesannya2 + 0.18) { const k = k01(T.pesannya2 + 0.18, T.pesannya2 + 0.48), a: V3 = [rx - 0.48, 1.22 + 0.03 * Math.sin(t * 6), rz + 0.12], u = k01(T.lupa3 - 0.05, 35.6), b: V3 = [rx - 1.7, 3.3, rz - 1.2]; fx.surat.push({p: arc(a, b, u * u * 0.55 + 0.45 * u, 0.12), s: 0.5 * pop(k) * (1 - 0.35 * u), sayap: true, rz: 0.16 * Math.sin(t * 5)}); }
    kata(T.lupa3 + 0.02, T.lupa3E + 0.35, [rx - 0.02, 2.12, rz - 0.1], 'LUPA!', '#ffe23a', 0.86, 0.4, -0.06); letup(T.putus + 0.02, [LYC[0] - 0.08, LYC[1] - 0.42, LYC[2] + 0.05], 0.22);
  } else if (sh === 'halaman') {
    // ================= the next morning: the guava tree =================
    const KP: [number, number, number][] = [[KE_POHON[0] - 0.5, R_PINTU[0], R_PINTU[2]], [KE_POHON[1], R_P[0], R_P[2]], [RABA[0], R_P[0], R_P[2]], [RABA[1], R_LARI[0], R_LARI[2]]], [x, z, jl] = jejak(KP, t), hop = di(SENGAT[0], PULANGL[0] + 0.2) ? 0 : 0, q: V3 = [x, hop, z]; RZC = q; const H: V3 = [x, 0.72, z];
    const ambil = t >= PETIKT, bk: [number, number] = [pop(k01(SENGAT[0] + 0.02, SENGAT[0] + 0.36)), pop(k01(SENGAT[1] + 0.02, SENGAT[1] + 0.36))], buta = t > SENGAT[0];
    const g = add('rizal', q, [[0, 'walk', 'happy'], [F(KE_POHON[1]), 'idle', 'happy'], [F(PETIKT + 0.25), 'lookHand', 'grin'], [F(T.tiba + 0.1), 'idle', 'surprised'], [F(T.nguung + 0.1), 'gemetar', 'shock'], [F(T.gasp), 'ears', 'shock'], [F(SENGAT[0]), 'jingkrak', 'perih'], [F(PULANGL[0] + 0.12), 'lookHand', 'sad'], [F(T.amak2 - 0.06), 'teriak', 'panik'], [F(RABA[0]), 'raba', 'panik'], [F(T.kutukan), 'raba', 'sad']],
      {seed: 2, pace: 1.8, view: jl && !buta ? 'side' : 'front', dir: 1, held: ambil ? {R: 'jambu'} : undefined, bengkak: buta ? bk : undefined, sweat: di(T.nguung, SENGAT[0]),
        gaze: jl && !buta ? undefined : t < PETIKT + 0.25 ? PETIK : t < T.tiba ? 'cam' : t < T.nguung + 0.1 ? SARANG : t < SENGAT[0] ? [H[0] + 0.5 * Math.cos(t * 7), 1.0, H[2]] : t < T.amak2 - 0.06 ? 'cam' : [HX, 1, 3.5], talk: says(t, T.amak2, T.kutukE)});
    const tk = sm(k01(KE_POHON[1] - 0.05, PETIKT - 0.12)) * (1 - sm(k01(PETIKT + 0.3, PETIKT + 0.55))); if (tk > 0) g.reach = {p: [PETIK[0] - 0.02, PETIK[1] - 0.06, PETIK[2] + 0.05], k: tk};
    fx.goyang = di(PETIKT - 0.2, PETIKT + 0.9) ? 1 - k01(PETIKT + 0.1, PETIKT + 0.9) : di(T.tiba, T.nguungE) ? 0.6 : 0;
    fx.sarang = {getar: di(PETIKT, PETIKT + 0.5) ? 0.3 : sm(k01(T.tiba - 0.1, T.tiba + 0.2)) * (1 - sm(k01(T.nguungE, T.gasp + 0.3))), buka: 0.12 + 0.55 * sm(k01(T.tiba, T.nguung)) * (1 - sm(k01(PULANGL[1] - 0.2, PULANGL[1] + 0.6)))};
    for (let i = 0; i < 5; i++) { const b = lebahDi(i, t, H); if (b) fx.lebah.push(b); }
    letup(SENGAT[0], [H[0] - 0.1, 0.76, H[2] + 0.28], 0.3); letup(SENGAT[1], [H[0] + 0.12, 0.76, H[2] + 0.28], 0.3);
    kata(T.nguung - 0.02, T.gasp - 0.03, [PJ[0] - 0.62, 1.88, SARANG[2] + 0.6], 'NGUUUNG!', '#ffd21e', 1.3, 1.2, 0.06); kata(T.aduh1, T.aduh1 + 0.5, [H[0] - 0.34, 1.34, H[2] + 0.35], 'ADUH!', '#ff8a7a', 0.66, 0.5, 0.12); kata(T.aduh2, T.aduh2 + 0.62, [H[0] + 0.26, 1.36, H[2] + 0.35], 'ADUH!', '#ff8a7a', 0.72, 0.5, -0.12);
    { const k = k01(T.sebesar - 0.05, T.jambu2E + 0.45); if (k > 0 && k < 1) fx.sama = {p: [H[0] - 0.02, 1.34, H[2] + 0.1], k, s: 0.8}; }
    bal(T.kutukan - 0.15, T.kutukE + 0.3, [x - 0.12, 1.66, z - 0.15], 'kutuk', 0.92);
  } else if (sh === 'teras') {
    // ================= a little later: on the bale-bale beside the stairs =================
    const kp = sm(k01(KOMPRES[0], KOMPRES[0] + 0.35)) * (1 - sm(k01(KOMPRES[1], KOMPRES[1] + 0.4))), sisi = sm(k01(T.dingin - 0.75, T.dingin - 0.4)), tepuk = 0.012 * Math.sin(t * 9), H: V3 = [R_B[0], R_B[1] + 0.565, R_B[2]], kecil = 1 - 0.1 * k01(54, 60) - 0.1 * k01(64, 74); RZC = R_B;
    fx.sarang = {getar: 0.25 * sm(k01(BUKA[0], BUKA[1])) * (1 - k01(64, 65)), buka: 0.12 + 0.88 * sm(k01(BUKA[0], BUKA[1])) * (1 - 0.6 * sm(k01(66.8, 67.0)) * 0)}; fx.air = {p: BAK, s: 0.36, lap: t > 62.2};
    const SR: V3 = SARANG, AK = adultF(A_B);
    const g = add('rizal', R_B, [[0, 'idle', 'sad'], [F(T.mengompres), 'idle', 'closed'], [F(T.dinginE + 0.4), 'idle', 'neutral'], [F(T.apaE + 0.2), 'think', 'neutral'], [F(T.katanya - 0.06), 'talk', 'neutral'], [F(T.hati - 0.06), 'talk', 'worried'], [F(T.ada2 - 0.05), 'talk', 'surprised'], [F(T.jambu3E + 0.1), 'idle', 'shock'], [F(T.tawa2 + 0.5), 'idle', 'fake'], [F(T.itu2 + 0.3), 'garuk', 'fake'], [F(T.kalau), 'idle', 'sad'], [F(T.kita), 'idle', 'worried'], [F(T.mungkin), 'idle', 'neutral'], [F(T.tapi2 + 0.2), 'idle', 'happy'], [F(T.pentingE + 0.1), 'proud', 'happy'], [F(T.desah - 0.1), 'slump', 'closed']],
      {seed: 2, sila: true, view: 'front', dir: 1, held: undefined, bengkak: [kecil, kecil], gaze: t < T.apaE + 0.2 ? AK : t < T.katanya - 0.06 ? 'cam' : t < T.ada2 - 0.05 ? AK : t < T.tawa2 + 0.4 ? SR : t < T.itu3 ? AK : t < T.kalau ? SR : t < T.mungkin ? AK : t < T.tapi2 ? 'cam' : t < T.pentingE ? AK : 'cam', talk: says(t, T.katanya, T.jambu3E)});
    void g; const lp: V3 = [H[0] + 0.1 - 0.19 * sisi, H[1] + 0.015 + tepuk, H[2] + 0.22];
    const a = add('amak', A_B, [[0, 'idle', 'worried'], [F(T.dinginE + 0.5), 'idle', 'worried'], [F(T.memangnya2 - 0.06), 'talk', 'neutral'], [F(T.apaE + 0.15), 'idle', 'surprised'], [F(T.hati), 'idle', 'worried'], [F(T.ada2 + 0.2), 'idle', 'surprised'], [F(T.jambu3E + 0.1), 'idle', 'shock'], [F(T.tawa2 - 0.1), 'laugh', 'grin'], [F(T.itu2 - 0.06), 'talk', 'happy'], [F(T.bukan), 'geleng', 'happy'], [F(T.itu3 - 0.08), 'point', 'grin'], [F(T.lebah2E + 0.3), 'idle', 'happy'], [F(T.kalau - 0.06), 'talk', 'happy'], [F(T.menjauh - 0.1), 'point', 'worried'], [F(T.itu4E + 0.1), 'idle', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.mitosE + 0.2), 'idle', 'happy'], [F(T.tapi2 - 0.05), 'talk', 'happy'], [F(T.itu6 - 0.05), 'talk', 'happy'], [F(T.pentingE + 0.15), 'idle', 'happy']],
      {seed: 6, view: 'front', dir: 1, held: {L: 'lapbasah'}, reachL: {p: t < 65 ? lp : [H[0] + 0.02, H[1] + 0.3 + 0.01 * Math.sin(t * 6), H[2] + 0.12], k: t < 65 ? kp : sm(k01(T.pentingE + 0.15, T.pentingE + 0.5))},
        gaze: t < T.ada2 + 0.2 ? H : t < T.tawa2 - 0.1 ? SR : t < T.itu3 - 0.08 ? H : t < T.lebah2E + 0.3 ? SR : t < T.menjauh - 0.1 ? H : t < T.itu4E + 0.1 ? SR : t < T.mungkin - 0.05 ? H : t < T.tapi2 - 0.05 ? 'cam' : H, talk: says(t, T.memangnya2, T.apaE) || says(t, T.itu2, T.itu4E) || says(t, T.mungkin, T.pentingE)});
    if (t > 62.2) a.held = undefined;   // the cloth is in the bowl again (changed while the camera looks at the nest)
    for (let i = 0; i < 2; i++) { const u = (t * 1.3 + i * 0.5) % 1; if (kp > 0.9) fx.tetes.push({p: [lp[0] + (i ? 0.06 : -0.05), lp[1] - 0.1 - 0.34 * u * u, lp[2] + 0.04], s: 0.045}); }
    // two bees show up at their door
    if (di(BUKA[0], 67.9)) for (let i = 0; i < 2; i++) { const k = sm(k01(BUKA[0] + 0.15 * i, BUKA[0] + 0.5 + 0.15 * i)), a2 = t * 2.6 + i * 3; fx.lebah.push({p: mix(PINTU_S, [SR[0] + (i ? 0.42 : -0.44) + 0.06 * Math.cos(a2), SR[1] + 0.05 + 0.08 * Math.sin(a2 * 1.4), SR[2] + 0.2], k), dir: i ? -1 : 1, marah: true, s: 0.19}); }
    const BRK: V3 = [H[0] - 0.12, 1.78, H[2] - 0.2], BA: V3 = [A_B[0] - 0.36, 2.0, A_B[2] - 0.25];
    bal(T.rizal6 + 0.25, T.katanyaE + 0.2, BRK, 'ingat', 0.86, true); bal(T.hati - 0.06, T.ada2 - 0.05, BRK, 'awas', 0.8, true); bal(T.kalau + 0.1, T.sampaikan2E + 0.12, BA, 'sampai', 0.9, true); bal(T.kita + 0.12, T.itu4E + 0.45, BA, 'jauh', 0.92, true); bal(T.mungkin + 0.5, T.mitosE + 0.35, BA, 'coret', 0.92, true); bal(T.itu6 - 0.1, T.pentingE + 0.75, BA, 'centang', 0.86, true);
    fx.hati.push({p: [H[0] + 0.3, H[1] + 0.42, H[2] + 0.2], k: k01(T.pentingE + 0.5, T.pentingE + 1.7)});
  } else {
    // ================= from then on: every message is delivered; the bees too, from afar, with a helmet =================
    RZC = R_A; const up = 0.62 * (1 - sm(k01(HELM[0], HELM[1]))), pakai = t >= HELM[0] - 0.12, teriak = di(PANGGIL[0] - 0.15, PANGGIL[1]); fx.sarang = {getar: 0, buka: 1};
    add('rizal', R_A, [[0, 'idle', 'happy'], [F(T.rizal8), 'hormat', 'happy'], [F(T.selalu + 0.25), 'talk', 'happy'], [F(T.pesanE + 0.12), 'idle', 'grin'], [F(T.bahkan), 'idle', 'smirk'], [F(PANGGIL[0] - 0.15), 'teriak', 'panik'], [F(PANGGIL[1]), 'idle', 'happy'], [F(KACA + 0.1), 'proud', 'grin']],
      {seed: 2, view: 'front', dir: 1, corong: teriak, helm: pakai ? {up, visor: t >= KACA ? 1 : 0} : undefined, gaze: t < T.pesanE + 0.12 ? adultF(A_A) : t < PANGGIL[1] ? [SARANG[0], 0.9, SARANG[2]] : 'cam', talk: teriak && says(t, T.pesan10, T.jauhE) || di(T.selalu + 0.25, T.pesanE)});
    const a = add('amak', A_A, [[0, 'idle', 'happy'], [F(T.selalu + 0.2), 'idle', 'surprised'], [F(T.pesanE), 'cheer', 'grin'], [F(T.bahkan + 0.1), 'ears', 'happy'], [F(T.dari - 0.4), 'idle', 'worried'], [F(HELM[1] + 0.15), 'proud', 'grin']], {seed: 6, view: 'front', dir: 1, kukusan: t > T.lebah3 + 0.35 ? {slide: 0, baskom: true} : undefined, gaze: t < T.dari - 0.4 ? kidF(R_A) : t < HELM[0] - 0.3 ? SARANG : t < HELM[1] + 0.15 ? kidF(R_A) : 'cam'});
    const hk = sm(k01(HELM[0] - 0.35, HELM[0] - 0.12)) * (1 - sm(k01(HELM[1] + 0.05, HELM[1] + 0.3))); if (hk > 0) a.reach = {p: [R_A[0] - 0.25, 0.86 + up * 0.66, R_A[2] + 0.1], k: hk};
    bal(T.rizal8 + 0.15, T.pesanE + 0.4, [R_A[0] + 0.12, 1.7, R_A[2] - 0.2], 'centang', 0.88); kata(PANGGIL[0] + 0.02, PANGGIL[0] + 1.15, [R_A[0] + 0.42, 1.42, R_A[2]], 'ADA PESAN!', '#ffe23a', 1.05, 0.7, 0.05);
    { const u = k01(T.pesan10 + 0.25, T.sampaikan3E - 0.1); if (u > 0 && u < 1) fx.surat.push({p: arc([R_A[0] + 0.6, 0.9, R_A[2] + 0.05], [SARANG[0] - 0.4, SARANG[1] - 0.05, SARANG[2] + 0.25], sm(u), 0.4), s: 0.42 * Math.min(1, u * 8), sayap: true, rz: 0.1 * Math.sin(t * 6)}); else if (u >= 1) fx.surat.push({p: [SARANG[0] - 0.42, SARANG[1] - 0.02, SARANG[2] + 0.24], s: 0.3}); }
    for (let i = 0; i < 2; i++) { const a2 = t * 2.4 + i * 3; fx.lebah.push({p: [SARANG[0] + (i ? 0.44 : -0.42) + 0.04 * Math.cos(a2), SARANG[1] + (i ? 0.1 : 0.17) + 0.05 * Math.sin(a2 * 1.4), SARANG[2] + 0.2 + 0.02 * i], dir: i ? -1 : 1, marah: false, s: 0.2}); }
    kata(T.sampaikan3E - 0.05, T.jauhE + 0.5, [SARANG[0] - 0.02, SARANG[1] + 0.62, SARANG[2] + 0.35], 'OKE!', '#9cf07a', 0.85, 0.2, -0.06);
  }
  fx.hati = fx.hati.filter((q) => q.k > 0 && q.k < 1); fx.kilau = fx.kilau.filter((q) => q.k > 0 && q.k < 1);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
void R;
