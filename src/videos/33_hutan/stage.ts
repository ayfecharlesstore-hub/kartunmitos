// STAGE - "Jangan Memanggil Nama di Hutan, Nanti Setan yang Menyahut". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: the elder warns, a youth shouts, a silly forest spirit answers) -> hutan (one take: they walk in for rattan; dim, tall trees;
// Atuk warns; Buyung chases a butterfly, turns round: nobody; "Atuuuk!"; a voice from the leaves answers; he hugs the tree; the bush shakes: Atuk; the beo steps out; the lesson)
// -> sore (from then on he walks close to Atuk; the beo still shouts his own words).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {A_ROTAN, B_ROTAN, B_TERIAK, B_PELUK, B_DENGAR, B_DEKAT, A_SEMAK, A_CERITA, A_SORE, B_SORE, L_BUJANG, L_DATUK, L_SETAN, BEO_DALAM, BEO_LUAR, RIMBUN, ROTAN, type V3} from './hutanData';
import {T, LARI, PELUK, NAIK, KELUAR} from './waktu';
import type {PoseB, PoseS, BalonK} from './hutanKit';
export {TOTAL, shotAt};

export type HutanFx = {semak: number; rimbun: number; rotan: {a: V3; b: V3} | null; beo: {p: V3; pose: PoseB; v?: number; s?: number; dir?: 1 | -1; rz?: number; sq?: number; ro?: number} | null; mata: {p: V3; k: number; s?: number} | null; bayang: {p: V3; k: number; s: number} | null;
  setan: {p: V3; pose: PoseS; s: number; k?: number; dir?: number; rz?: number; ro?: number} | null; kupu: V3 | null; daun: {p: V3; k: number} | null; jangka: {p: V3; h: number; k: number} | null; jaring: {p: V3; rz: number} | null; kepul: {p: V3; k: number; s?: number; dx?: number}[]; bintang: {p: V3; k: number; s?: number}[];
  kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: HutanFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.8, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.35, p[2]];
const jejak = (K: [number, number, number][], f: number): [number, number] => { if (f <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (f - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e]; } const k = K[K.length - 1]; return [k[1], k[2]]; };
let KUPU: V3 = [B_ROTAN[0] + 0.5, 1.2, 0.5], BEO: V3 = [...BEO_LUAR]; export const kupuNow = () => KUPU, beoNow = () => BEO;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: HutanFx = {semak: 0, rimbun: 0, rotan: null, beo: null, mata: null, bayang: null, setan: null, kupu: null, daun: null, jangka: null, jaring: null, kepul: [], bintang: [], kata: [], hati: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; a long step across = side view in the walking direction, a long step away = back view, short steps keep facing the camera */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = jejak(keys.map(([s, a, b]) => [F(s), a, b]), f); let w: Partial<PersonP> = o; for (let i = 1; i < keys.length; i++) if (f >= F(keys[i - 1][0]) && f < F(keys[i][0])) { const dx = keys[i][1] - keys[i - 1][1], dz = keys[i][2] - keys[i - 1][2]; if (Math.abs(dx) >= 0.55 && Math.abs(dx) >= Math.abs(dz) * 0.8) w = {...o, view: 'side', dir: Math.sign(dx) as 1 | -1, gaze: undefined}; else if (dz <= -0.6) w = {...o, view: 'back', dir: 1, gaze: undefined}; } return add(who, [x, 0, z], list, w); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.9, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  const ngomong = () => Math.floor(f / 3) % 2;

  if (sh === 'thumb') {
    // the pantangan at its peak: Buyung shouts a name into the forest ... and something behind him shouts back
    add('buyung', [1.24, 0, 1.75], [[-20, 'teriak', 'worried']], {gaze: 'cam', sweat: true, talk: true, seed: 2, view: 'front', dir: 1}); fx.setan = {p: [1.72, 0, -0.35], pose: 'sahut', s: 1.86, dir: -1, ro: 3};
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const H0 = T.memanggil - 0.05, H1 = T.hutanE + 0.05, M0 = T.setan - 0.02;
    add('bujangmelayu', L_BUJANG, [[-20, 'idle', 'happy'], [F(T.jangan + 0.05), 'idle', 'surprised'], [F(H0), 'teriak', 'surprised'], [F(H1 + 0.3), 'idle', 'grin'], [F(M0 + 0.12), 'lompat', 'shock'], [F(M0 + 0.7), 'gemetar', 'shock']], {seed: 3, view: 'front', dir: 1, talk: di(H0 + 0.05, H1), sweat: t > M0 + 0.2, gaze: t < H0 ? adultF(L_DATUK) : t < M0 ? [3.4, 2.0, -0.6] : [L_SETAN[0], 1.3, L_SETAN[2]]});
    add('tetuamelayu', L_DATUK, [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.memanggil - 0.1), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(M0 + 0.15), 'ears', 'shock']], {seed: 6, view: 'front', aim: di(T.jangan - 0.1, T.memanggil - 0.1), gaze: t < T.jangan - 0.1 ? 'cam' : t < M0 ? adultF(L_BUJANG) : [L_SETAN[0], 1.3, L_SETAN[2]], talk: says(t, 0, T.menyahutE)});
    kata(H0 + 0.1, H1 + 0.45, [1.95, 1.98, 0.3], 'HOOOI!', '#ffe23a', 0.95, 1, 0.07);
    const u = sm(k01(M0, M0 + 0.3)); if (u > 0) fx.setan = {p: [L_SETAN[0] - 0.42 * (1 - u), L_SETAN[1], L_SETAN[2]], pose: t < T.yang ? 'diam' : 'sahut', s: 1.62, k: 0.9 + 0.1 * u, dir: -1, rz: 0.03 * Math.sin(t * 6), ro: 1};
    kata(T.menyahut - 0.05, T.menyahutE + 0.55, [3.05, 1.98, 0.1], 'HOOOI...', '#c9a4ff', 1.15, 1, -0.06);
  } else if (sh === 'hutan') {
    // ================= that afternoon, the forest, one take =================
    // ---- Atuk Leman: walks in, works at the rattan, warns; gone; rises out of the bush; tells ----
    const A0 = 6.7, A1 = 10.7, H = LARI[0] + 1.0, S1 = 58.6, S2 = 61.4;
    if (t < H || t >= NAIK[0]) { const muncul = t >= NAIK[0], nk = sm(k01(NAIK[0], NAIK[1])), ov = 0.06 * Math.sin(Math.PI * k01(NAIK[1], NAIK[1] + 0.25));
      const keys: [number, number, number][] = !muncul ? [[A0, -9.1, 0.25], [A1, A_ROTAN[0], A_ROTAN[2]], [99, A_ROTAN[0], A_ROTAN[2]]] : [[NAIK[0], A_SEMAK[0], A_SEMAK[2]], [S1, A_SEMAK[0], A_SEMAK[2]], [S1 + 0.5, -0.5, -1.0], [S1 + 1.0, -0.98, -0.45], [S1 + 1.55, -0.75, 0.2], [S2, A_CERITA[0], A_CERITA[2]], [99, A_CERITA[0], A_CERITA[2]]];
      const tj = di(T.menunjuk - 0.12, T.tawa - 0.05) || di(T.itu3 - 0.1, S1) || di(T.itu4 - 0.08, T.beoE + 0.35);
      const a = jalan('atukleman', keys, [[0, 'walk', 'happy'], [F(A1), 'idle', 'happy'], [F(T.hutannya + 0.1), 'idle', 'neutral'], [F(T.atuk2 + 0.05), 'idle', 'worried'], [F(T.menegur + 0.1), 'geleng', 'worried'], [F(T.jangan2 - 0.05), 'talk', 'worried'], [F(T.jauh), 'point', 'worried'], [F(T.buyung2E), 'talk', 'worried'], [F(T.teriak - 0.05), 'bisik', 'worried'], [F(T.nanti2 - 0.05), 'talk', 'worried'], [F(T.setan2 - 0.05), 'shrug', 'worried'], [F(T.biar), 'cross', 'surprised'], [F(T.kuajak), 'facepalm', 'tired'], [F(T.kenalanE + 0.15), 'idle', 'fake'], [F(NAIK[0]), 'present', 'surprised'], [F(T.muncul + 0.1), 'idle', 'happy'], [F(T.menunjuk - 0.12), 'point', 'grin'], [F(T.tawa - 0.05), 'laugh', 'grin'], [F(T.itu3 - 0.08), 'point', 'grin'], [F(S1), 'walk', 'grin'], [F(S2), 'idle', 'grin'], [F(T.itu4 - 0.08), 'point', 'grin'], [F(T.beoE + 0.35), 'idle', 'happy'], [F(T.bukan - 0.05), 'geleng', 'happy'], [F(T.menyahut4E), 'talk', 'happy'], [F(T.tapi - 0.05), 'talk', 'worried'], [F(T.suara - 0.05), 'dengar', 'worried'], [F(T.menipuE + 0.1), 'talk', 'worried'], [F(T.tersesat - 0.05), 'shrug', 'worried'], [F(T.jadi - 0.05), 'talk', 'happy'], [F(T.tetaplah - 0.05), 'present', 'happy'], [F(T.rombonganE + 0.2), 'idle', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.05), 'talk', 'happy'], [F(T.berpisah), 'elusKepala', 'happy'], [F(T.pentingE + 0.1), 'idle', 'grin']],
        {seed: 6, view: 'front', dir: 1, pace: 1.9, pointUp: tj, aim: di(T.jauh - 0.1, T.buyung2E) || tj, gaze: t < T.hutannya ? kidF(B_ROTAN) : t < T.atuk2 ? 'cam' : t < T.kuajak ? kidF(B_ROTAN) : t < T.kenalanE + 0.15 ? 'cam' : !muncul ? [ROTAN[0], 1.3, ROTAN[2]] : t < T.menunjuk - 0.12 ? kidF(B_PELUK) : t < T.tawa ? BEO_LUAR : t < T.itu3 ? 'cam' : t < S1 ? BEO_LUAR : t < T.itu4 - 0.08 ? kidF(B_DENGAR) : t < T.beoE + 0.35 ? BEO : t < T.mungkin ? kidF(B_DENGAR) : t < T.tapi2 ? 'cam' : kidF(B_DEKAT),
          talk: says(t, T.jangan2, T.menyahut2E) || says(t, T.itu3, T.pentingE)});
      if (muncul && nk < 1) a.p = [a.p[0], -1.15 * (1 - nk), a.p[2]]; else if (muncul && t < NAIK[1] + 0.3) a.p = [a.p[0], ov, a.p[2]];
      if (di(T.kuajak - 0.05, T.kuajak + 0.55)) a.p = [a.p[0] - 0.4, a.p[1], a.p[2]]; // his arm swings into the facepalm just outside the frame
      if (di(T.kenalanE + 0.35, H)) { const y = 0.04 * Math.sin(t * 7), g1: V3 = [a.p[0] - 0.3, 0.92 + y, a.p[2] + 0.12], kk = sm(k01(T.kenalanE + 0.35, T.kenalanE + 0.6)); a.reach = {p: [g1[0] + 0.05, g1[1], g1[2]], k: kk}; a.reachL = {p: [g1[0] - 0.08, g1[1] + 0.05, g1[2]], k: kk}; fx.rotan = {a: [ROTAN[0] + 0.12, 1.42, ROTAN[2] + 0.1], b: [g1[0] + 0.12, g1[1] - 0.02, g1[2]]}; }
      if (t > T.berpisah - 0.05) a.reach = {p: [B_DEKAT[0] - 0.13, 0.62, B_DEKAT[2] + 0.1], k: sm(k01(T.berpisah - 0.05, T.berpisah + 0.3))}; }
    // ---- Buyung ----
    const PL = di(PELUK[0] + 0.4, 60.2), KJ = di(LARI[0], LARI[1]), R0 = 60.2, R1 = 61.0;
    const g = jalan('buyung', [[6.7, -8.3, 0.5], [10.6, B_ROTAN[0], B_ROTAN[2]], [LARI[0], B_ROTAN[0], B_ROTAN[2]], [LARI[1], B_TERIAK[0], B_TERIAK[2]], [PELUK[0], B_TERIAK[0], B_TERIAK[2]], [PELUK[0] + 0.42, B_PELUK[0], B_PELUK[2]], [R0, B_PELUK[0], B_PELUK[2]], [R1, B_DENGAR[0], B_DENGAR[2]], [T.dekat2 > 0 ? T.tetaplah : 73, B_DENGAR[0], B_DENGAR[2]], [T.tetaplah + 0.55, B_DEKAT[0], B_DEKAT[2]], [99, B_DEKAT[0], B_DEKAT[2]]],
      [[0, 'walk', 'happy'], [F(10.6), 'idle', 'happy'], [F(T.hutannya + 0.1), 'idle', 'surprised'], [F(T.pohonnya), 'idle', 'surprised'], [F(T.atuk2), 'idle', 'neutral'], [F(T.dan), 'idle', 'surprised'], [F(T.nanti2), 'idle', 'fake'], [F(T.menyahut2E + 0.05), 'laugh', 'grin'], [F(T.biar - 0.02), 'proud', 'smirk'], [F(T.nanti3 - 0.05), 'talk', 'grin'], [F(LARI[0]), 'lari', 'grin'], [F(LARI[1]), 'idle', 'happy'], [F(T.menoleh - 0.1), 'lookSide', 'surprised'], [F(T.atuk3), 'idle', 'surprised'], [F(T.tidak), 'garuk', 'worried'], [F(T.berteriak - 0.02), 'teriak', 'worried'], [F(T.atuuk1 - 0.05), 'teriak', 'surprised'], [F(T.atuuk1E + 0.3), 'dengar', 'worried'], [F(T.dari + 0.15), 'idle', 'surprised'], [F(T.atuuk2), 'idle', 'surprised'], [F(T.gasp - 0.05), 'lompat', 'shock'], [F(T.serak - 0.05), 'gemetar', 'shock'], [F(T.siapa - 0.05), 'remas', 'worried'], [F(T.siapa2 + 0.05), 'ears', 'shock'], [F(PELUK[0]), 'lariPanik', 'panik'], [F(PELUK[0] + 0.4), 'peluk', 'shock'], [F(T.ampun - 0.05), 'peluk', 'panik'], [F(T.kenalan2E + 0.2), 'peluk', 'worried'], [F(T.bergoyang - 0.3), 'peluk', 'shock'], [F(T.atuk4 + 0.3), 'peluk', 'surprised'], [F(T.tawa), 'peluk', 'fake'], [F(R0), 'walk', 'surprised'], [F(R1), 'idle', 'surprised'], [F(T.beoE + 0.1), 'facepalm', 'fake'], [F(T.bukan + 0.2), 'idle', 'fake'], [F(T.tapi + 0.1), 'idle', 'surprised'], [F(T.kalau + 0.2), 'idle', 'worried'], [F(T.tersesat), 'garuk', 'worried'], [F(T.tetaplah), 'walk', 'happy'], [F(T.tetaplah + 0.55), 'idle', 'happy'], [F(T.mungkin + 0.2), 'idle', 'smirk'], [F(T.tapi2 + 0.1), 'idle', 'happy'], [F(T.itu6 - 0.05), 'proud', 'grin']],
      {seed: 2, view: 'front', dir: di(T.menoleh - 0.1, T.atuk3) ? -1 : 1, pace: KJ ? 3.0 : 2.4, sweat: di(T.gasp, 61), held: di(LARI[0] - 0.02, T.berteriak - 0.3) ? {R: 'jaring'} : undefined, roll: PL ? -0.13 * sm(k01(PELUK[0] + 0.4, PELUK[0] + 0.6)) * (1 - sm(k01(R0 - 0.2, R0))) : undefined,
        gaze: t < T.hutannya ? adultF(A_ROTAN) : t < T.pohonnya ? [-2.5, 2.4, -1.5] : t < T.atuk2 ? [-3.6, 3.2, -1.5] : t < T.menyahut2E ? adultF(A_ROTAN) : t < T.biar ? 'cam' : t < T.nanti3 ? adultF(A_ROTAN) : t < LARI[0] - 0.3 ? 'cam' : t < LARI[0] ? [-3.1, 1.2, 0.5] : t < T.menoleh - 0.1 ? [2.0, 1.5, 0.4] : t < T.tidak ? [-4, 0.9, 0.3] : t < T.berteriak ? 'cam' : t < T.atuuk1E + 0.3 ? [-3, 1.6, 1.5] : t < T.dari + 0.1 ? undefined : t < T.gasp ? [RIMBUN[0], 2.7, 0.0] : t < T.serak ? 'cam' : t < PELUK[0] ? [RIMBUN[0], 2.6, 0.1] : t < T.bergoyang - 0.3 ? 'cam' : t < T.tawa ? [0.2, 1.1, -0.4] : t < T.itu3 ? 'cam' : t < T.beoE + 0.1 ? [BEO_LUAR[0], 2.7, 0.0] : t < T.bukan + 0.2 ? 'cam' : t < T.mungkin ? adultF(A_CERITA) : t < T.tapi2 ? 'cam' : t < T.itu6 ? adultF(A_CERITA) : 'cam',
        talk: says(t, T.biar, T.kenalanE) || says(t, T.atuuk1, T.atuuk1E) || says(t, T.siapa, T.itu1E) || says(t, T.ampun, T.kenalan2E)});
    if (PL) { g.view = 'side'; g.dir = 1; g.gaze = undefined; const kk = sm(k01(PELUK[0] + 0.4, PELUK[0] + 0.62)) * (1 - sm(k01(R0 - 0.18, R0))), j = 0.012 * Math.sin(f * 2.3); g.reach = {p: [3.24, 0.64 + j, 0.3], k: kk}; g.reachL = {p: [3.18, 0.4 - j, 0.26], k: kk}; }
    // the net: held out in front while he runs; dropped when he finds himself alone; it lies on the path
    const JT = T.berteriak - 0.3; if (di(LARI[0] - 0.02, JT)) g.reach = {p: [g.p[0] + 0.4, 0.74 + 0.03 * Math.sin(t * 9), g.p[2] + 0.05], k: sm(k01(LARI[0] - 0.02, LARI[0] + 0.15))}; if (t >= JT) { const u = k01(JT, JT + 0.4), e = u * u; fx.jaring = {p: [B_TERIAK[0] + 0.4 - 1.0 * u, 0.74 * (1 - e) + 0.05 * e, B_TERIAK[2] + 0.05 - 0.6 * u], rz: -1.5 * sm(u)}; }
    // ---- the butterfly ----
    if (di(26.2, 30.6)) { const u = cl((t - LARI[0]) / (LARI[1] - LARI[0])), wob: V3 = [0.1 * Math.sin(t * 5.1), 0.09 * Math.sin(t * 7.3), 0.05 * Math.sin(t * 4)], a: V3 = t < LARI[0] ? mix([-2.7, 2.1, 0.4], [B_ROTAN[0] + 0.72, 1.22, 0.45], sm(k01(26.2, LARI[0]))) : u < 1 ? mix([B_ROTAN[0] + 0.72, 1.22, 0.45], [B_TERIAK[0] + 0.75, 1.36, 0.4], 0.55 * u + 0.45 * sm(u)) : mix([B_TERIAK[0] + 0.75, 1.36, 0.4], [B_TERIAK[0] + 1.6, 3.3, 0.1], sm(k01(LARI[1], 30.6))); KUPU = [a[0] + wob[0], a[1] + wob[1], a[2] + wob[2]]; fx.kupu = KUPU; }
    // ---- the shout; silence; the answer from the leaves ----
    kata(T.tidak - 0.05, T.berteriak - 0.35, [B_TERIAK[0] - 0.02, 1.42, 0.45], '?', '#ffe23a', 0.95, 0.4, -0.08);
    kata(T.atuuk1 - 0.04, T.atuuk1E + 0.45, [1.5, 1.72, 0.3], 'ATUUUK!', '#ffe23a', 1.0, 0.7, 0.07); fx.daun = di(T.atuuk1E + 0.1, T.pohonE) ? {p: [1.5, 2.3, 0.35], k: k01(T.atuuk1E + 0.1, T.pohonE)} : null;
    const bicara = di(T.atuuk2 - 0.03, T.atuuk2E + 0.05) || di(T.siapa2 - 0.03, T.ituuuE + 0.05);
    fx.rimbun = bicara ? 1 : di(T.pohonE - 0.3, T.menyahut3E) ? 0.45 : di(KELUAR[0] - 0.3, KELUAR[1]) ? 0.8 : 0;
    const EY: V3 = [RIMBUN[0] + 0.02, RIMBUN[1] + 0.02, RIMBUN[2] + 0.2]; if (di(T.ada - 0.1, KELUAR[0])) fx.mata = {p: EY, k: sm(k01(T.ada - 0.1, T.ada + 0.1)) * (1 - sm(k01(KELUAR[0] - 0.12, KELUAR[0]))), s: bicara ? 0.5 : 0.42};
    kata(T.atuuk2 - 0.04, T.atuuk2E + 0.35, [1.72, 2.02, 0.35], 'ATUUUK...', '#9cf07a', 1.3, 1.4, -0.06); kata(T.siapa2 - 0.04, T.ituuuE + 0.12, [1.72, 1.86, 0.35], 'SIAPA ITUUU...', '#9cf07a', 1.6, 1.6, 0.05);
    const by = sm(k01(T.siapa2 - 0.1, T.siapa2 + 0.4)) * (1 - sm(k01(T.kenalan2E, T.kenalan2E + 0.5))); if (by > 0) fx.bayang = {p: [2.2, 3.15, -0.9], k: by, s: 3.0};
    bal(T.aku - 0.05, T.kenalan2E + 0.45, [1.56, 1.42, 0.1], 'batal', 0.84, true);
    // ---- the bush ----
    fx.semak = di(T.semak - 0.05, NAIK[1] + 0.25) ? 1 : 0; for (const [d, x, s] of [[0, -0.1, 0.3], [0.06, 0.6, 0.26]]) fx.kepul.push({p: [x, 0.95, -0.2], k: k01(NAIK[0] + d, NAIK[0] + d + 0.5), s});
    // ---- the beo: out of the leaves; black, small, yellow beak; proud; then it listens and repeats ----
    if (t >= KELUAR[0]) { const u = k01(KELUAR[0], KELUAR[1]), hop = u < 1 ? Math.abs(Math.sin(u * Math.PI * 2)) * 0.08 : 0, kc = sm(k01(T.kecil - 0.05, T.kecil + 0.15)); let pose: PoseB = 'diam', v = 0, s = 0.6 - 0.14 * kc + (di(T.hitam - 0.05, T.hitam + 0.35) ? 0.05 * Math.sin(Math.PI * k01(T.hitam - 0.05, T.hitam + 0.35)) : 0), rz = 0;
      if (di(T.paruhnya, T.kuningE + 0.1)) { pose = 'bicara'; v = 0; } if (di(T.itu4 - 0.05, T.beoE + 0.55)) { pose = 'sayap'; v = ngomong(); } if (di(T.kalau, T.ikutiE)) { pose = 'bicara'; v = ngomong(); } if (di(T.kita2 + 0.4, T.jadi)) rz = -0.08; const p = mix(BEO_DALAM, BEO_LUAR, sm(u)); BEO = [p[0], p[1] + s * 0.55, p[2]]; fx.beo = {p: [p[0], p[1] + hop, p[2]], pose, v, s, dir: u < 1 ? -1 : di(T.hitam, T.kecil) ? -1 : t > T.beoE + 0.6 ? -1 : 1, rz, sq: 0.06 * Math.sin(Math.PI * k01(T.kecil - 0.05, T.kecil + 0.3)), ro: 5}; }
    fx.jangka = di(T.kecil - 0.02, T.paruhnya - 0.05) ? {p: [BEO_LUAR[0] - 0.36, BEO_LUAR[1], BEO_LUAR[2] + 0.1], h: 0.46, k: sm(k01(T.kecil - 0.02, T.kecil + 0.15)) * (1 - sm(k01(T.paruhnya - 0.2, T.paruhnya - 0.05)))} : null;
    fx.kilau.push({p: [BEO_LUAR[0] + 0.02, BEO_LUAR[1] + 0.3, BEO_LUAR[2] + 0.1], k: di(T.hitam, T.hitamE + 0.15) ? 1 : 0}, {p: [BEO_LUAR[0] + 0.16, BEO_LUAR[1] + 0.33, BEO_LUAR[2] + 0.12], k: di(T.paruhnya, T.kuningE + 0.25) ? 1 : 0}); fx.kilau = fx.kilau.filter((q) => q.k > 0);
    fx.bintang.push({p: [BEO_LUAR[0], BEO_LUAR[1] + 0.3, BEO_LUAR[2] + 0.12], k: k01(T.burung - 0.02, T.burung + 0.75), s: 0.1});
    // ---- thoughts, hearts ----
    const BN: V3 = [A_ROTAN[0] - 0.42, 2.1, A_ROTAN[2] - 0.25]; bal(T.jangan3 - 0.05, T.nama2E + 0.3, BN, 'teriak', 0.92, true); bal(T.nanti2 + 0.3, T.menyahut2E + 0.35, BN, 'setan', 0.92, true); bal(T.nanti3 - 0.05, T.kenalanE + 0.5, [B_ROTAN[0] + 0.42, 1.52, B_ROTAN[2] - 0.2], 'kenalan', 0.86);
    const BC: V3 = [A_CERITA[0] - 0.42, 2.16, A_CERITA[2] - 0.2]; bal(T.bukan + 0.1, T.menyahut4E + 0.32, BC, 'coret', 0.94, true); bal(T.hutan2E - 0.3, T.menipuE + 0.35, BC, 'tipu', 0.94, true); bal(T.kita2 - 0.05, T.tersesatE + 0.45, BC, 'sesat', 0.94, true); bal(T.tetaplah, T.rombonganE + 0.6, BC, 'rombongan', 0.94, true);
    fx.hati.push({p: [1.2, 1.12, 0.6], k: k01(T.itu6 + 0.1, T.itu6 + 1.3)}, {p: [0.42, 1.72, 0.4], k: k01(T.itu6 + 0.5, T.itu6 + 1.7)});
  } else if (sh === 'sore') {
    // ================= from then on: close to Atuk; the beo shouts on =================
    const W0 = 83.0, W1 = 86.45, AM: V3 = A_SORE, bic = di(T.ampun2 - 0.03, T.setan5E + 0.05) || di(T.ampun3 - 0.03, T.setan6E + 0.05);
    const a = jalan('atukleman', [[W0, -2.95, AM[2]], [W1, AM[0], AM[2]], [99, AM[0], AM[2]]], [[0, 'walk', 'happy'], [F(W1), 'idle', 'happy'], [F(T.dan2 + 0.2), 'idle', 'surprised'], [F(T.setiap), 'idle', 'fake'], [F(T.ampun3 - 0.1), 'laugh', 'grin']], {seed: 6, view: 'front', dir: 1, pace: 1.8, gaze: t < T.dan2 ? kidF(B_SORE) : t < T.ampun3 - 0.1 ? BEO : 'cam'});
    const x = a.p[0], b = add('buyung', [t < W1 ? x + 0.5 : Math.min(B_SORE[0], x + 0.5 + 0.15 * k01(W1, W1 + 0.4)), 0, 0.5], [[0, 'walk', 'happy'], [F(W1 + 0.05), 'idle', 'happy'], [F(T.beonya), 'idle', 'surprised'], [F(T.berteriak2), 'idle', 'fake'], [F(T.ampun2 + 0.1), 'idle', 'shock'], [F(T.setan5E), 'facepalm', 'fake']], {seed: 2, view: t < W1 ? 'side' : 'front', dir: 1, pace: 2.6, gaze: t < W1 ? undefined : t < T.dan2 ? adultF(AM) : t < T.setan5E ? BEO : 'cam'});
    if (t < T.beonya) { const m: V3 = [x + 0.26, 0.6, 0.44], kk = 1 - sm(k01(T.beonya - 0.25, T.beonya)); a.reach = {p: m, k: kk}; b.reachL = {p: [m[0] + 0.02, m[1] - 0.01, m[2] + 0.03], k: kk}; }
    let pose: PoseB = 'diam', v = 0; if (di(T.beonya - 0.1, T.beonyaE)) pose = 'intip'; if (di(T.setiap, T.berteriak2E)) { pose = 'bicara'; v = ngomong(); } if (t > T.ampun2 - 0.05) { pose = 'takut'; v = ngomong(); } if (t > T.setan6E + 0.1) pose = 'sayap';
    const jg = bic ? 0.03 * Math.abs(Math.sin(t * 13)) : 0; fx.beo = {p: [BEO_LUAR[0], BEO_LUAR[1] + jg, BEO_LUAR[2]], pose, v, s: 0.5 + 0.12 * sm(k01(T.setan5E, T.ampun3 + 0.3)), dir: -1, rz: bic ? 0.05 * Math.sin(t * 17) : 0, ro: 5}; BEO = [BEO_LUAR[0], BEO_LUAR[1] + 0.28, BEO_LUAR[2]];
    kata(T.ampun2 - 0.04, T.setan5E + 0.1, [1.35, 3.18, 0.0], 'AMPUN, SETAN!', '#9cf07a', 1.24, 1, 0.06); kata(T.ampun3 - 0.04, T.setan6E + 0.85, [1.2, 3.22, 0.0], 'AMPUN, SETAN!', '#ffe23a', 1.7, 1.3, -0.05);
  }
  void arc; void B_TERIAK; return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
