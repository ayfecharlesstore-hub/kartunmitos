// STAGE - "Jangan Memakai Baju Merah Saat Hujan, Nanti Disambar Petir". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, the field long ago: a boy in a red shirt under the first rain, an elder wags his finger, a bolt
// strikes beside him, his hair stands on end) -> rumah (that afternoon at Paman Daeng's rumah panggung: the clouds come, Baso shows off his new red football
// shirt on the landing; Paman warns; he laughs: can lightning see colours?) -> lapangan (one take: he runs to the field, the rain pours, he kicks the ball alone;
// the sky lights up, DUAR; he runs left, a bolt on the left; right, a bolt on the right; "Tolong, Paman!"; Paman comes and pulls him away) -> dalam (the living
// room: Paman laughs and explains) -> akhir (from then on: a cloudy afternoon, he runs up the stairs) -> tamu (the bare hanger; he plays ball in the living room).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {DX, FC, HX, F0, stairY, BASO_PORCH, BASO_R, PAMAN_R, BOLA_R, PAMAN_TERAS, BOLA_K, KIRI, KANAN, TENGAH, BOLT_JAUH, BOLT_KIRI, BOLT_KANAN, PAMAN_F, LEG_B, LEG_T, LEG_BOLT, PAMAN_D, BASO_D, PAMAN_T, BASO_T, VAS, DP} from './merahData';
import type {BalonK} from './merahKit';
export {TOTAL, shotAt};

export type Bolt = {p: V3; k: number; h?: number; hold?: boolean; bs?: number; lean?: 0 | 1};
export type MerahFx = {m: number; rain: number; flash: number; fp: V3; bolts: Bolt[]; scorch: {p: V3; age: number; s?: number}[]; puffs: {p: V3; k: number; s?: number}[]; duar: {p: V3; k: number; s?: number} | null; bola: {p: V3; rz: number; sq?: number} | null; balon: {p: V3; kind: BalonK; k: number; s?: number} | null; kilau: {p: V3; k: number} | null; vas: number; hang: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: MerahFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];
/** start time of the n-th occurrence of a word (from the real voice) */
const w = (word: string, n = 1): number => { let k = 0; for (const [q, s] of WORDS) if (q.toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return s; throw new Error(`word ${word}#${n}`); };
// key times (voice clock)
export const T = {jangan: w('jangan'), merah: w('merah'), hujan: w('hujan'), nanti: w('nanti'), petir: w('petir'), petirEnd: 6.21, sore: w('sore'), langit: w('langit'), baso: w('baso'), baju2: w('baju', 2), merah2: w('merah', 2), menyala: w('menyala'), paman: w('paman'), ganti: w('ganti'), basoEnd: 17.37, nanti2: w('nanti', 2), pesanEnd: 18.98,
  tawa: 19.46, ah: w('ah'), memang: w('memangnya'), melihat: w('melihat'), warnaEnd: 24.84, berlari: w('berlari'), hujan2: w('hujan', 2), ia: w('ia'), tendang: w('menendang'), sendiri: w('sendirian'), tiba: w('tibatiba'), langit2: w('langit', 2), menyala2: w('menyala', 2), gasp: 34.39, duar: w('duar'), kiri: w('kiri'), petir3: w('petir', 4), kanan: w('kanan'), petir4: w('petir', 5), tolong: w('tolong'), petirnya: w('petirnya'), bajuku: w('bajuku'), bajukuEnd: 45.56,
  datang: w('datang'), menarik: w('menariknya'), masuk: w('masuk'), tawaP: 49.11, tidak: w('petir', 6), bajumu2: w('bajumu', 2), basoE: 53.3, peduli: w('petir', 7), warna2: w('warna', 2), warna2End: 55.08, yang: w('yang'), bermain: w('bermain'), terbukaEnd: 58.49, atau: w('atau'), pohonEnd: 60.37, kalau: w('kalau'), cepat: w('cepat'), rumahEnd: 63.23, mungkin: w('mungkin'), tapi: w('tapi'), itu: w('itu', 4), tetap: w('tetap'), pentingEnd: 70.25,
  sigh: 71.08, sejak: w('sejak'), baso6: w('masuk', 3) - 0.3, mendung2: w('mendung', 2), dan: w('dan', 2), dipakai: w('dipakai'), bola3: w('bola', 3), tamuEnd: 78.86};

const kidF = (p: V3): V3 => [p[0], p[1] + 0.68, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.03, p[2]];
/** hit frames, shared with sfx.ts: the strikes, the kick, the bounces */
export const K_LEG = T.petir - 0.2, K_KILAT = [T.langit2 + 0.06, T.menyala2 + 0.1], K_DUAR = T.duar, K_KIRI = T.petir3 + 0.02, K_KANAN = T.petir4 + 0.02, K_JAUH = T.petirnya + 0.75, K_JENDELA = T.kalau + 0.05;
export const TENDANG = T.tendang + 0.12, TENDANG_T = T.bola3 + 0.04, TEMBOK = TENDANG_T + 0.3, KENA_VAS = TEMBOK + 0.36, HUJAN0 = T.hujan2 - 0.12;
const HIT = 6 / 30;   // the foot meets the ball 6 frames into the act 'tendang'
const fade = (t: number, a: number, amp: number, d: number) => t < a ? 0 : amp * Math.exp(-(t - a) / d) * Math.min(1, (t - a) * 30 + 0.4);
const L3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
let CUR: V3 = [0, 0.1, 13]; export const bolaNow = () => CUR;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: MerahFx = {m: 1, rain: 0, flash: 0, fp: [0, 0, 0], bolts: [], scorch: [], puffs: [], duar: null, bola: null, balon: null, kilau: null, vas: 0, hang: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; y follows the stairs; outside the moves the act list's view / dir hold */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = pathAt(keys.map(([s, a, b]) => [F(s), a, b]), f), p: V3 = [x, sh === 'rumah' || sh === 'akhir' ? stairY(x, z) : 0, z];
    let mv = false; for (let i = 1; i < keys.length; i++) if (f > F(keys[i - 1][0]) && f < F(keys[i][0]) && (keys[i][1] !== keys[i - 1][1] || keys[i][2] !== keys[i - 1][2])) mv = true; return add(who, p, list, mv ? {...o, view: undefined, dir: undefined} : o); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a));
  const strike = (a: number, p: V3, life = 0.95, h = 5.4, lean: 0 | 1 = 0) => { const k = (t - a) / life; if (k > 0 && k < 1) fx.bolts.push({p, k, h, lean}); if (t > a) fx.scorch.push({p, age: t - a}); fx.flash = Math.max(fx.flash, fade(t, a, 1, 0.22)); if (t > a - 0.02) fx.fp = p; };
  const puff = (a: number, p: V3, d = 0.7, s = 0.22) => { const k = (t - a) / d; if (k > 0 && k < 1) fx.puffs.push({p, k, s}); };

  if (sh === 'thumb') {
    const b: V3 = [-6.92, 0, 8.4]; fx.rain = 0.9; fx.flash = 0.18; fx.fp = [-6, 0, 8];
    add('baso', b, [[-20, 'lompat', 'shock']], {as: 'basokaget', gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: 1, lift: 0});
    add('pamandaeng', [-6.55, 0, 5.7], [[-20, 'ears', 'shock']], {gaze: kidF(b), aim: true, seed: 6, view: 'front'});
    fx.bolts.push({p: [-6.2, 0, 8.3], k: 0.4, h: 1.95, hold: true, bs: 0.62}); fx.bola = {p: [-6.62, 0.115, 8.85], rz: 0.4};
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    fx.m = 0.55 + 0.45 * k01(1.5, 4.2); fx.rain = sm((t - 3.2) / 1.0) * 0.85;
    add('basolama', LEG_B, [[-20, 'bounce', 'happy'], [F(1.75), 'idle', 'surprised'], [F(T.merah - 0.1), 'pamer', 'smirk'], [F(T.hujan + 0.3), 'idle', 'surprised'], [F(K_LEG), 'lompat', 'shock'], [F(K_LEG + 0.75), 'gemetar', 'shock']], {as: t > K_LEG + 0.06 ? 'basolamakaget' : undefined, seed: 3, view: 'front', dir: 1, gaze: t < T.jangan ? 'cam' : t < K_LEG ? adultF(LEG_T) : 'cam', sweat: t > K_LEG + 0.2});
    add('tetuabugis', LEG_T, [[-20, 'idle', 'neutral'], [F(0.4), 'talk', 'neutral'], [F(T.jangan - 0.05), 'point', 'angry'], [F(T.nanti - 0.1), 'point', 'worried'], [F(K_LEG + 0.05), 'ears', 'shock']], {gaze: t < T.jangan ? 'cam' : kidF(LEG_B), aim: true, seed: 6, view: 'front', pointUp: t > T.nanti - 0.1 && t < K_LEG});
    strike(K_LEG, LEG_BOLT, 0.95, 5.0, 1); puff(K_LEG + 0.2, [LEG_B[0], 1.0, LEG_B[2]], 0.9);
  } else if (sh === 'rumah') {
    // ================= that afternoon: the yard of the rumah panggung =================
    fx.m = 0.68 + 0.2 * sm((t - 6.9) / 2.6);
    const LARI = T.warnaEnd + 0.02;
    const bL: Act = [[0, 'idle', 'happy'], [F(8.75), 'walk', 'grin'], [F(9.7), 'pamer', 'grin'], [F(T.merah2 - 0.05), 'pamer', 'proud'], [F(12.95), 'walk', 'happy'], [F(14.35), 'idle', 'happy'], [F(T.ganti + 0.3), 'idle', 'surprised'], [F(T.nanti2 + 0.25), 'idle', 'smirk'], [F(T.tawa - 0.06), 'laugh', 'grin'], [F(T.ah - 0.05), 'shrug', 'smug'], [F(T.memang - 0.05), 'talk', 'smirk'], [F(T.melihat), 'pamer', 'grin'], [F(LARI), 'lari', 'grin']];
    jalan('baso', [[8.75, HX, -0.75], [9.65, BASO_PORCH[0], BASO_PORCH[2]], [12.95, BASO_PORCH[0], BASO_PORCH[2]], [13.75, HX, 3.05], [14.35, BASO_R[0], BASO_R[2]], [LARI, BASO_R[0], BASO_R[2]], [27.7, HX + 3.6, 6.4]], bL, {seed: 2, view: 'front', dir: 1, pace: t > LARI - 0.1 ? 2.6 : 1.7, gaze: t < 13 ? 'cam' : t < T.tawa ? adultF(PAMAN_R) : t < T.ah ? 'cam' : t < T.memang ? adultF(PAMAN_R) : t < T.melihat ? 'cam' : 'cam', talk: says(t, T.ah, T.warnaEnd)});
    if (t > T.merah2 - 0.1 && t < 13.0) fx.kilau = {p: [BASO_PORCH[0], F0 + 0.4, BASO_PORCH[2] + 0.1], k: sm((t - T.merah2 + 0.1) / 0.3) * (1 - sm((t - 12.7) / 0.3))};
    const pL: Act = [[0, 'idle', 'neutral'], [F(T.langit - 0.15), 'point', 'worried'], [F(9.5), 'idle', 'surprised'], [F(T.merah2), 'idle', 'worried'], [F(T.paman - 0.1), 'geleng', 'worried'], [F(T.ganti - 0.06), 'point', 'worried'], [F(16.7), 'talk', 'worried'], [F(T.nanti2 - 0.08), 'point', 'angry'], [F(T.pesanEnd + 0.3), 'idle', 'surprised'], [F(T.ah + 0.3), 'cross', 'angry'], [F(T.warnaEnd), 'ears', 'shock']];
    const up = (t > T.langit - 0.2 && t < 9.5) || (t > T.nanti2 - 0.1 && t < T.pesanEnd + 0.25);
    add('pamandaeng', PAMAN_R, pL, {seed: 6, view: 'front', aim: true, pointUp: up, gaze: t < T.langit - 0.15 ? 'cam' : t < 9.4 ? [HX - 3, 7, 9] : t < 12.9 ? [HX, F0 + 0.7, 0.75] : kidF(BASO_R), talk: says(t, T.ganti, T.pesanEnd)});
    const kb = k01(T.memang + 0.25, T.warnaEnd + 0.1); if (kb > 0 && kb < 1) fx.balon = {p: [BASO_R[0] - 0.42, 1.52, BASO_R[2] - 0.1], kind: 'mata', k: kb, s: 0.74};
    { const u = t < LARI + 0.12 ? 0 : (t - LARI - 0.12) / 0.7, p: V3 = u <= 0 ? BOLA_R : [BOLA_R[0] + 3.6 * u, 0.115 + 0.2 * Math.abs(Math.sin(u * 5)), BOLA_R[2] + 1.4 * u]; fx.bola = {p: [p[0], Math.max(0.115, p[1]), p[2]], rz: -u * 14}; }
  } else if (sh === 'lapangan') {
    // ================= the field, one take =================
    fx.m = 0.88 + 0.12 * k01(25.5, 28); fx.rain = sm((t - HUJAN0) / 0.9);
    // the ball: rolls ahead of him, waits, is kicked into the goal
    { const u = k01(25.4, 27.4), k = (t - TENDANG) / 0.62; let p: V3, rz: number, sq = 0;
      if (k <= 0) { p = [-5.0 + (BOLA_K[0] + 5.0) * (1 - (1 - u) * (1 - u) * 0.55 - (1 - u) * 0.45), 0.115 + 0.07 * Math.abs(Math.sin(u * 9)) * (1 - u), 12.75 + 0.25 * u]; rz = -p[0] / 0.115; }
      else if (k < 1) { p = [BOLA_K[0] + 6.75 * k, 0.115 + 2.9 * k * (1 - k) + 0.35 * k, 13]; rz = -40 * k; sq = k < 0.12 ? 0.18 : 0; }
      else { const q = t - TENDANG - 0.62, y = 0.465 * Math.max(0, 1 - q * q * 9) + 0.12 * Math.abs(Math.sin(q * 7)) * Math.exp(-q * 3); p = [7.11 - 0.25 * (1 - Math.exp(-q * 3)), 0.115 + (q < 0.34 ? y : 0.12 * Math.abs(Math.sin(q * 7)) * Math.exp(-q * 3)), 13]; rz = -40 + q; }
      fx.bola = {p, rz, sq}; }
    const kaget = t >= K_DUAR + 0.05, pull = t >= T.menarik - 0.02, HY = 0.45;
    const pB: [number, number, number][] = [[25.4, -5.4, 12.7], [26.75, -1.5, 12.95], [27.45, -0.45, 13], [28.75, -0.45, 13], [29.2, BOLA_K[0] - 0.33, 13], [36.45, BOLA_K[0] - 0.33, 13], [37.75, KIRI[0], 13], [39.3, KIRI[0], 13], [40.72, KANAN[0], 13], [42.0, KANAN[0], 13], [42.72, TENGAH[0], 13], [T.menarik - 0.02, TENGAH[0], 13], [49.8, -4.3 + TENGAH[0] - PAMAN_F[0], 11.45]];
    const bL: Act = [[0, 'lari', 'grin'], [F(27.45), 'idle', 'surprised'], [F(T.hujan2 + 0.4), 'cheer', 'grin'], [F(28.75), 'walk', 'happy'], [F(29.2), 'idle', 'grin'], [F(TENDANG) - 6, 'tendang', 'grin'], [F(TENDANG + 0.55), 'bounce', 'grin'], [F(31.35), 'idle', 'happy'], [F(T.tiba - 0.1), 'idle', 'surprised'], [F(T.langit2 + 0.1), 'idle', 'surprised'], [F(T.gasp - 0.05), 'tutupMulut' as any, 'shock'], [F(K_DUAR + 0.02), 'lompat', 'shock'], [F(35.75), 'gemetar', 'shock'], [F(36.45), 'lariPanik', 'shock'], [F(37.75), 'lompat', 'shock'], [F(38.55), 'gemetar', 'shock'], [F(39.3), 'lariPanik', 'shock'], [F(40.72), 'lompat', 'shock'], [F(41.5), 'gemetar', 'shock'], [F(42.0), 'lariPanik', 'shock'], [F(42.72), 'ronta', 'shock'], [F(T.bajuku - 0.35), 'pamer', 'shock'], [F(45.75), 'jingkrak', 'shock'], [F(46.75), 'idle', 'worried'], [F(T.menarik - 0.02), 'lari', 'worried']];
    const list = bL.map(([a, b, c]) => [a, (b as any) === 'tutupMulut' ? 'ears' : b, c] as Act[number]);
    const b = jalan('baso', pB, list, {as: kaget ? 'basokaget' : undefined, seed: 2, view: 'front', dir: 1, pace: t > 36 ? 2.7 : 2.3, sweat: kaget, gaze: t < T.hujan2 ? 'cam' : t < 28.6 ? [0, 7, 15] : t < 31.3 ? [6, 0.8, 13] : t < T.gasp ? [-1.5, 8, 15] : t < 46.3 ? 'cam' : [PAMAN_F[0], 1.03, PAMAN_F[2]], talk: says(t, T.tolong, T.bajukuEnd)});
    if (t >= 28.75 && t < TENDANG + 0.55) { b.view = 'side'; b.dir = 1; }
    if (t > 44.25) { const q = jalan('pamandaeng', [[44.1, -7.4, 10.6], [45.8, -1.3, 12.4], [46.6, PAMAN_F[0], PAMAN_F[2]], [T.menarik - 0.02, PAMAN_F[0], PAMAN_F[2]], [49.8, -4.3, 11.2]], [[0, 'lari', 'worried'], [F(46.6), 'idle', 'worried'], [F(T.menarik - 0.02), 'tarik', 'worried']], {seed: 6, pace: 2.1, view: 'side', dir: 1, gaze: kidF(TENGAH)});
      if (t > 46.85) { const rk = sm((t - 46.85) / 0.3), g: V3 = [(q.p[0] + b.p[0]) / 2, HY, (q.p[2] + b.p[2]) / 2 + 0.05]; q.reach = {p: g, k: rk}; b.reach = {p: g, k: rk}; if (pull) { b.view = q.view = 'side'; b.dir = q.dir = -1; } else { b.view = 'side'; b.dir = -1; } } }
    // "langit menyala": two flashes inside the clouds with a bolt far behind the houses; then the strikes
    for (const a of K_KILAT) fx.flash = Math.max(fx.flash, fade(t, a, 0.85, 0.24)); fx.fp = [-4, 0, 0];
    { const k = (t - K_KILAT[0]) / 1.05; if (k > 0 && k < 1) fx.bolts.push({p: [-9, 0, -46], k: k * 0.54, h: 40}); } { const k = (t - K_JAUH) / 0.6; if (k > 0 && k < 1) fx.bolts.push({p: [12, 0, -46], k: k * 0.54, h: 40}); fx.flash = Math.max(fx.flash, fade(t, K_JAUH, 0.5, 0.2)); }
    strike(K_DUAR, BOLT_JAUH); strike(K_KIRI, BOLT_KIRI); strike(K_KANAN, BOLT_KANAN, 0.95, 5.4, 1);
    { const k = k01(K_DUAR + 0.02, K_DUAR + 1.05); if (k > 0 && k < 1) fx.duar = {p: [0.72, 1.42, 12.8], k, s: 1.35}; }
    puff(K_DUAR + 0.12, [BOLA_K[0] - 0.33, 1.05, 13], 0.9);
  } else if (sh === 'dalam') {
    // ================= Paman's living room, one take =================
    fx.rain = t < 63.5 ? 1 : 1 - 0.5 * k01(63.5, 68); fx.flash = fade(t, K_JENDELA, 0.9, 0.25) + fade(t, T.tapi + 0.6, 0.35, 0.3);
    const jd: V3 = [DX + 1.1, 1.3, -2.2];
    add('pamandaeng', PAMAN_D, [[0, 'idle', 'grin'], [F(T.tawaP - 0.08), 'laugh', 'grin'], [F(T.tidak - 0.08), 'geleng', 'grin'], [F(T.bajumu2 - 0.1), 'talk', 'happy'], [F(T.peduli - 0.1), 'shrug', 'happy'], [F(T.yang - 0.1), 'talk', 'neutral'], [F(T.bermain - 0.05), 'geleng', 'worried'], [F(T.atau - 0.05), 'talk', 'worried'], [F(T.kalau - 0.1), 'point', 'worried'], [F(T.cepat - 0.06), 'talk', 'happy'], [F(T.rumahEnd + 0.15), 'idle', 'happy'], [F(T.mungkin + 0.1), 'shrug', 'smirk'], [F(T.tapi - 0.1), 'idle', 'happy'], [F(T.itu - 0.05), 'proud', 'proud'], [F(70.6), 'idle', 'happy']],
      {seed: 6, view: 'front', aim: true, pointUp: t > T.kalau - 0.1 && t < T.cepat - 0.06, gaze: t < T.tidak ? 'cam' : t < T.peduli ? kidF(BASO_D) : t < T.yang ? 'cam' : t < T.mungkin ? kidF(BASO_D) : t < T.tapi ? 'cam' : t < T.itu - 0.1 ? jd : 'cam', talk: says(t, T.tidak, T.rumahEnd)});
    add('baso', BASO_D, [[0, 'gemetarPeluk', 'shock'], [F(51.6), 'gemetarPeluk', 'worried'], [F(T.basoE), 'pamer', 'worried'], [F(T.warna2), 'pamer', 'surprised'], [F(T.yang), 'idle', 'surprised'], [F(T.atau), 'idle', 'worried'], [F(K_JENDELA + 0.06), 'ears', 'shock'], [F(T.cepat + 0.1), 'idle', 'surprised'], [F(T.rumahEnd - 0.2), 'hormat', 'happy'], [F(T.mungkin), 'idle', 'happy'], [F(T.tapi + 0.65), 'idle', 'surprised'], [F(T.itu - 0.05), 'hormat', 'happy'], [F(70.75), 'slump', 'tired']],
      {as: 'basokaget', seed: 2, view: 'front', dir: 1, sweat: t < 53, gaze: t < T.tidak ? 'cam' : t < T.basoE ? adultF(PAMAN_D) : t < T.yang ? 'cam' : t < K_JENDELA ? adultF(PAMAN_D) : t < T.cepat ? 'cam' : t < T.mungkin ? adultF(PAMAN_D) : t < T.tapi ? 'cam' : t < T.itu - 0.1 ? jd : 'cam'});
    const bal = (a: number, b: number, kind: BalonK, y = 1.56, s = 0.76) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p: DP(0.52, y, -0.1), kind, k, s}; };
    bal(T.peduli + 0.1, T.warna2End + 0.35, 'warna', 1.7, 1.02); bal(T.bermain - 0.05, T.terbukaEnd + 0.12, 'lapangan'); bal(T.atau + 0.02, T.pohonEnd + 0.12, 'pohon', 1.7, 1.02); bal(T.cepat, T.rumahEnd + 0.4, 'rumah');
  } else if (sh === 'akhir') {
    // ================= from then on: every cloudy afternoon =================
    fx.m = 0.9; const N = 72.75;
    jalan('baso', [[N, HX - 0.75, 5.1], [73.45, HX - 0.1, 3.15], [74.3, HX, 1.05], [75.3, HX, -0.95]], [[0, 'idle', 'happy'], [F(T.sejak - 0.02), 'idle', 'surprised'], [F(N), 'lari', 'grin']], {as: 'basobiru', seed: 2, pace: 2.5, view: 'front', dir: 1, gaze: t < T.sejak - 0.1 ? 'cam' : t < N ? [HX - 3, 7, 9] : undefined});
    add('pamandaeng', PAMAN_TERAS, [[0, 'idle', 'happy'], [F(T.sejak + 0.2), 'point', 'happy'], [F(73.4), 'wave', 'grin'], [F(74.6), 'proud', 'grin']], {seed: 6, view: 'front', aim: true, pointUp: t < 73.4, gaze: t < N ? kidF([HX - 0.75, 0, 5.1]) : t < 74.7 ? [HX, F0 + 0.4, 1.4] : 'cam'});
    fx.bola = {p: [HX - 1.5, 0.115, 4.7], rz: 0.3};
  } else if (sh === 'tamu') {
    // ================= the living room, the red shirt again =================
    fx.m = 0.4; const kick = F(TENDANG_T) - 6;
    add('pamandaeng', PAMAN_T, [[0, 'idle', 'surprised'], [F(T.dan + 0.1), 'point', 'surprised'], [F(76.55), 'shrug', 'surprised'], [F(TEMBOK - 0.12), 'ears', 'shock'], [F(KENA_VAS + 0.35), 'facepalm', 'tired']], {seed: 6, view: 'front', aim: true, pointUp: true, gaze: t < T.dan + 0.05 ? 'cam' : t < 76.5 ? [DX - 0.3, 1.45, -1.8] : t < 77.0 ? 'cam' : t < TEMBOK - 0.15 ? kidF(BASO_T) : 'cam', sweat: t > TEMBOK});
    const b = jalan('baso', [[76.75, DX + 2.15, 1.25], [77.55, BASO_T[0], BASO_T[2]]], [[0, 'lari', 'grin'], [F(77.55), 'idle', 'grin'], [kick, 'tendang', 'grin'], [F(TENDANG_T + 0.42), 'cheer', 'grin'], [F(KENA_VAS + 0.05), 'idle', 'surprised'], [F(KENA_VAS + 0.45), 'shrug', 'fake']], {seed: 2, pace: 2.4, view: 'front', dir: 1, gaze: t < TENDANG_T + 0.3 ? undefined : t < KENA_VAS + 0.4 ? [VAS[0], 1, VAS[2]] : 'cam'});
    if (t >= 77.5 && t < TENDANG_T + 0.42) { b.view = 'side'; b.dir = -1; }
    const B0: V3 = [BASO_T[0] - 0.33, 0.115, BASO_T[2]], W0: V3 = [DX + 0.08, 1.62, -1.78], V0: V3 = [VAS[0] - 0.2, 0.95, VAS[2] + 0.02], E0: V3 = [DX + 1.15, 0.115, 0.3];
    let p: V3, rz: number; if (t < TENDANG_T) { const u = k01(76.75, 77.5); p = [DX + 1.75 + (B0[0] - DX - 1.75) * u, 0.115 + 0.08 * Math.abs(Math.sin(u * 8)) * (1 - u), 1.25 + (B0[2] - 1.25) * u]; rz = u * 16; } else if (t < TEMBOK) { const u = k01(TENDANG_T, TEMBOK); p = L3(B0, W0, u); p[1] += 0.25 * u * (1 - u) * 4 * 0.5; rz = 16 + 9 * u; } else if (t < KENA_VAS) { const u = k01(TEMBOK, KENA_VAS); p = L3(W0, V0, u); p[1] += 0.35 * u * (1 - u); rz = 25 - 9 * u; } else { const u = k01(KENA_VAS, KENA_VAS + 0.5), q = t - KENA_VAS - 0.5; p = L3(V0, E0, u); p[1] = 0.115 + 0.835 * (1 - u * u) + (q > 0 ? 0.16 * Math.abs(Math.sin(q * 7)) * Math.exp(-q * 2.5) : 0); rz = 16 + 8 * u; }
    fx.bola = {p, rz}; { const q = t - KENA_VAS; fx.vas = q > 0 ? 0.42 * Math.exp(-q * 1.5) * Math.cos(q * 11) * -1 : 0; } fx.hang = 0.16 * Math.sin(t * 5.2) * Math.exp(-(t - 75.4) * 0.5) + (t > TEMBOK ? 0.25 * Math.sin((t - TEMBOK) * 13) * Math.exp(-(t - TEMBOK) * 2.5) : 0);
  }
  void FC;
  CUR = fx.bola ? fx.bola.p : CUR;
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
