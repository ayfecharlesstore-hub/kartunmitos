// STAGE - "Jangan Makan Sebelum Mandi, Nanti Perutnya Buncit". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a muddy boy eats, Papuq wags his finger, the boy's belly swells) -> halaman (that afternoon: Jaya
// comes home behind his football, through the puddle; he is covered in mud, and starving) -> rumah (one take inside the bale: Inaq Sari scolds, Jaya jokes, she goes
// to the kitchen; one, two, three plates; his shirt feels tight; he looks down: a huge round belly; "Tolong, Inaq!"; she comes, lifts the shirt: DUK, the football;
// both laugh; the germs) -> sumur (the washing place: the dipper, the soap, the spout; clean Jaya) -> sejak (from then on: washed before the meal on the berugaq)
// -> akhir (the ball hangs in its net; he lifts his shirt: nothing in there).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {RUMAH_J, GENANG, LEG_B, LEG_T, DX, DP, TOP, JAYA_M, INAQ_M, PIRING, JAYA_B, INAQ_B, JAYA_S, INAQ_S, JAYA_C, JAYA_Y, INAQ_Y, JAYA_A, INAQ_A, JARING} from './mandiData';
import {T, GENANGAN, PANTUL, TETES, LEMPAR, PIRING_T, BUNCIT, SINGKAP, LEPAS, MENDARAT, TURUN, TUANG, TUANG_E, CUCI, CUCI_E} from './waktu';
import type {BalonK} from './mandiKit';
export {TOTAL, shotAt};

export type MandiFx = {bola: {p: V3; rz: number; sq?: number; mud?: boolean} | null; tetes: {p: V3; k: number; up?: boolean}[]; nasi: number; tumpuk: number; goyang: number; terbang: {k: number; n: number} | null; angka: {p: V3; w: string; k: number}[]; duk: {p: V3; k: number} | null; kuman: {p: V3; k: number} | null;
  balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null; kilau: {p: V3; k: number}[]; guyur: {a: V3; c: V3; k: number} | null; jatuh: {p: V3; y: number; k: number} | null; gel: {p: V3; a: number; b: number; n?: number}[]; pancur: number; jaring: boolean; genang: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: MandiFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.7, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.0, p[2]];
/** 0 -> 1 with a springy overshoot (the belly pops out) */
const pegas = (u: number) => u <= 0 ? 0 : 1 - Math.exp(-u * 6.5) * Math.cos(u * 17);
let CUR: V3 = [0, 0.12, 0]; export const bolaNow = () => CUR;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: MandiFx = {bola: null, tetes: [], nasi: 0, tumpuk: 0, goyang: 0, terbang: null, angka: [], duk: null, kuman: null, balon: null, kilau: [], guyur: null, jatuh: null, gel: [], pancur: 0.13, jaring: true, genang: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; while moving the view follows the motion */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}, y = 0) => { const [x, z] = pathAt(keys.map(([s, a, b]) => [F(s), a, b]), f); let mv = false; for (let i = 1; i < keys.length; i++) if (f > F(keys[i - 1][0]) && f < F(keys[i][0]) && (keys[i][1] !== keys[i - 1][1] || keys[i][2] !== keys[i - 1][2])) mv = true; return add(who, [x, y, z], list, mv ? {...o, view: undefined, dir: undefined} : o); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a));
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.72, right = true) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };

  if (sh === 'thumb') {
    const j = JAYA_B; add('jaya', [j[0] - 0.02, 0, j[2]], [[-20, 'gendut', 'shock']], {mud: 2, buncit: 1.3, gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: 1});
    add('inaqsari', DP(1.12, 0, -0.55), [[-20, 'ears', 'shock']], {gaze: [j[0], 0.4, j[2]], seed: 6, view: 'front'}); fx.tumpuk = 3; fx.nasi = 1;
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const B = T.buncit - 0.02, g = pegas((t - B) / 0.62);
    add('bocahsasak', LEG_B, [[-20, 'eat', 'happy'], [F(T.jangan + 0.2), 'eat', 'surprised'], [F(3.6), 'eat', 'smirk'], [F(B - 0.3), 'idle', 'surprised'], [F(B), 'gendut', 'shock']], {sit: true, seed: 3, view: 'front', dir: 1, mud: 2, held: t < B - 0.3 ? {R: 'suapnasi'} : undefined, buncit: g * 1.02, gaze: t < T.jangan ? 'cam' : t < B - 0.3 ? adultF(LEG_T) : 'cam', sweat: t > B + 0.1});
    add('papuq', LEG_T, [[-20, 'idle', 'neutral'], [F(0.35), 'talk', 'neutral'], [F(T.jangan - 0.06), 'point', 'angry'], [F(T.nanti - 0.1), 'geleng', 'worried'], [F(B + 0.12), 'ears', 'shock']], {gaze: t < T.jangan - 0.1 ? 'cam' : kidF(LEG_B), aim: true, seed: 6, view: 'front'});
  } else if (sh === 'halaman') {
    // ================= that afternoon: home from football =================
    const J = RUMAH_J, N = 8.72, PG = 13.45;
    const j = jalan('jaya', [[6.3, -5.6, 1.95], [N, J[0], J[2]], [PG + 0.12, J[0], J[2]], [15.4, 0.05, -1.5]], [[0, 'lari', 'grin'], [F(N), 'bounce', 'grin'], [F(T.bolaE + 0.1), 'idle', 'happy'], [F(T.badan - 0.02), 'pamer', 'surprised'], [F(T.lumpur - 0.04), 'pamer', 'fake'], [F(T.tapi - 0.05), 'perut', 'worried'], [F(T.lapar - 0.05), 'perut', 'tired'], [F(13.3), 'idle', 'grin'], [F(PG + 0.12), 'lari', 'grin']],
      {seed: 2, view: 'front', dir: 1, pace: 2.4, mud: t > GENANGAN + 0.08 ? 2 : 1, held: t > PG - 0.12 ? {L: 'bolaB'} : undefined, gaze: t < T.tapi ? 'cam' : t < 13.2 ? 'cam' : [0, 0.8, -2]});
    // the ball rolls ahead of him, he kicks it up once, it bounces beside him
    { const u = k01(6.3, N); let p: V3, rz: number, sq = 0; if (t < PANTUL - 0.5) { p = [j.p[0] + 0.52 + 0.3 * Math.abs(Math.sin(u * 6.5 * Math.PI / 2)) * (1 - u), 0.125 + 0.08 * Math.abs(Math.sin(u * 13)) * (1 - u), J[2] + 0.36 - 0.18 * u]; rz = -p[0] / 0.125; }
      else { const q = t - (PANTUL - 0.5); p = [J[0] + 0.52, 0.125, J[2] + 0.18]; rz = -p[0] / 0.125 - 2.2 * Math.min(q, 1.1); let a = 0, d = 0.5, h = 0.5; for (let i = 0; i < 5; i++) { if (q < a + d) { const v = (q - a) / d; p[1] = 0.125 + 4 * h * v * (1 - v); if (i && v < 0.12) sq = 0.16 * (1 - v / 0.12); break; } a += d; d *= 0.66; h *= 0.42; } }
      if (t < PG - 0.12) fx.bola = {p, rz, sq, mud: true}; }
    { const k = (t - GENANGAN) / 0.7; if (k > 0 && k < 1) fx.tetes.push({p: [GENANG[0], 0.04, GENANG[2] + 0.1], k, up: true}); } { const k = (t - TETES) / 0.75; if (k > 0 && k < 1) fx.tetes.push({p: [J[0], 0.42, J[2] + 0.1], k}); } { const k = (t - T.badan - 0.1) / 0.75; if (k > 0 && k < 1) fx.tetes.push({p: [J[0], 0.4, J[2] + 0.1], k}); }
    bal(T.tapi + 0.2, T.sekaliE - 0.05, [J[0] + 0.42, 1.36, J[2] - 0.2], 'lapar', 0.66, false); void j;
  } else if (sh === 'rumah') {
    // ================= inside the bale, one take =================
    // ---- the meal ----
    const n = PIRING_T.filter((q) => t >= q).length; fx.tumpuk = n; for (let i = 0; i < 3; i++) { const k = (t - (PIRING_T[i] - LEMPAR)) / LEMPAR; if (k > 0 && k < 1) fx.terbang = {k, n: i}; const q = t - PIRING_T[i]; if (q > 0) fx.goyang = Math.exp(-q * 5); }
    const mulai = [24.6, PIRING_T[0] + 0.02, PIRING_T[1] + 0.02, 99], habis = PIRING_T.map((q) => q - LEMPAR); fx.nasi = t < T.makan ? 1 : 0; for (let i = 0; i < 3; i++) if (t >= mulai[i] && t < habis[i]) fx.nasi = i ? sm((t - mulai[i]) / 0.14) * (1 - 0.6 * k01(mulai[i] + 0.2, habis[i])) : 1 - 0.6 * k01(T.makan, habis[i]);
    for (const [a, b, s] of [[T.satu, 27.72, '1'], [T.dua, 28.92, '2'], [T.tiga, 30.75, '3']] as [number, number, string][]) if (t > a && t < b) fx.angka.push({p: DP(0.5, 1.02, -0.85), w: s, k: k01(a, b)});
    // ---- Jaya ----
    const BERDIRI = 33.92, TIBA = 35.02, lift = t >= SINGKAP && t < TURUN, eat = t > T.jaya3 + 0.05 && t < T.piring3E - 0.1;
    const duduk: Act = [[0, 'idle', 'grin'], [F(T.inaq + 0.5), 'raih', 'grin'], [F(T.pelanE - 0.1), 'idle', 'surprised'], [F(T.nanti2 + 0.1), 'idle', 'smirk'], [F(T.tawa - 0.05), 'laugh', 'grin'], [F(T.ah - 0.06), 'shrug', 'smug'], [F(T.memang - 0.06), 'talk', 'smirk'], [F(T.mencium), 'shrug', 'grin'], [F(T.badanE + 0.12), 'idle', 'grin'], [F(T.jaya3 + 0.02), 'eat', 'grin'], [F(T.satu), 'eat', 'happy'], [F(T.dua), 'eat', 'grin'], [F(T.tiga), 'eat', 'happy'], [F(T.piring3E - 0.08), 'perut', 'happy'], [F(T.tiba + 0.05), 'idle', 'surprised'], [F(T.bajunya - 0.05), 'tarikKerah', 'worried']];
    const berdiri: Act = [[F(T.bajunya - 0.05), 'tarikKerah', 'worried'], [F(BERDIRI), 'walk', 'worried'], [F(TIBA - 0.12), 'menunduk', 'sad'], [F(T.gasp - 0.02), 'idle', 'shock'], [F(BUNCIT + 0.05), 'gendut', 'shock'], [F(T.tolong - 0.08), 'kepak', 'shock'], [F(T.perutku - 0.05), 'gendut', 'shock'], [F(T.sebentar - 0.05), 'kepak', 'panik'], [F(T.meletusE + 0.1), 'gendut', 'shock'], [F(T.datang + 0.3), 'gendut', 'worried'], [F(T.angkat - 0.05), 'shrug', 'worried'], [F(LEPAS + 0.02), 'shrug', 'surprised'], [F(T.tawaI - 0.1), 'idle', 'fake'], [F(T.bukan - 0.05), 'perut', 'surprised'], [F(T.itu2 + 0.3), 'garuk', 'fake'], [F(T.setelah), 'garuk', 'grin'], [F(T.belum - 0.05), 'idle', 'surprised'], [F(T.tidak + 0.1), 'perut', 'happy'], [F(T.tapi2 + 0.1), 'idle', 'surprised'], [F(T.badan2 + 0.25), 'gemetar', 'shock']];
    const jo: Partial<PersonP> = {seed: 2, view: 'front', dir: 1, mud: 2};
    if (t < BERDIRI) add('jaya', JAYA_M, duduk, {...jo, sit: true, held: eat ? {R: 'suapnasi'} : undefined, gaze: t < T.inaq + 0.4 ? [PIRING[0], TOP + 0.1, PIRING[2]] : t < T.tawa - 0.1 ? adultF(INAQ_M) : t < T.ah - 0.05 ? 'cam' : t < T.memang ? adultF(INAQ_M) : 'cam', talk: says(t, T.ah, T.badanE), sweat: t > T.bajunya + 0.2});
    else { const p1 = JAYA_M; const g = t < BUNCIT ? 0 : t < LEPAS ? pegas((t - BUNCIT) / 0.7) + (t > T.sebentar && t < T.meletusE + 0.2 ? 0.07 * Math.sin(t * 21) * sm((t - T.sebentar) / 0.4) : 0) : 0;
      const j = jalan('jaya', [[BERDIRI, p1[0], p1[2]], [BERDIRI + 0.34, DX + 0.62, -0.74], [BERDIRI + 0.66, DX + 0.76, -0.2], [TIBA, JAYA_B[0], JAYA_B[2]]], berdiri, {...jo, pace: 2.5, buncit: g, buka: t >= SINGKAP + 0.12, singkap: t >= LEPAS && lift, sweat: t > T.gasp && t < T.tawaI, gaze: t < TIBA ? 'cam' : t < T.gasp ? [JAYA_B[0] + 0.02, 0.1, JAYA_B[2] + 0.5] : t < T.perutnya + 0.5 ? 'cam' : t < T.tolong ? 'cam' : t < T.perutku ? DP(1.75, 1, -2.6) : t < T.inaqD + 0.2 ? 'cam' : t < T.dan ? adultF(INAQ_B) : t < LEPAS ? [JAYA_B[0] + 0.1, 0.2, JAYA_B[2] + 0.4] : t < T.tawaI ? CUR : t < T.bukan ? 'cam' : t < T.itu2 ? adultF(INAQ_B) : t < T.itu2 + 0.6 ? CUR : t < T.setelah ? 'cam' : t < T.tidak ? adultF(INAQ_B) : t < T.tapi2 ? 'cam' : t < T.badan2 + 0.2 ? adultF(INAQ_B) : 'cam', talk: says(t, T.tolong, T.meletusE)});
      if (t < TIBA) { j.view = 'front'; j.dir = 1; }
      if (t > T.bulat - 0.1 && t < T.tolong - 0.3) { j.view = 'side'; j.dir = -1; } }
    // ---- Inaq Sari: beside the table, then to the kitchen; back at his scream ----
    const PERGI = 24.35, HILANG = 26.6, DATANG = T.meletusE + 0.35, SAMPAI = T.datang + 0.55;
    if (t < HILANG) { const i = jalan('inaqsari', [[0, INAQ_M[0], INAQ_M[2]], [PERGI, INAQ_M[0], INAQ_M[2]], [PERGI + 0.55, DX - 0.72, -1.55], [PERGI + 1.6, DX + 1.3, -1.85], [HILANG, DX + 1.78, -3.35]], [[0, 'idle', 'worried'], [F(T.inaq - 0.1), 'geleng', 'worried'], [F(T.mandi2 - 0.06), 'point', 'worried'], [F(T.nanti2 - 0.1), 'talk', 'worried'], [F(T.perutmu), 'geleng', 'worried'], [F(T.pesanE + 0.2), 'idle', 'surprised'], [F(T.ah + 0.35), 'cross', 'angry'], [F(T.badanE - 0.25), 'facepalm', 'tired'], [F(PERGI), 'walk', 'tired']], {seed: 6, view: 'front', aim: true, pace: 1.7, gaze: t < T.badanE - 0.3 ? kidF(JAYA_M) : 'cam', talk: says(t, T.mandi2, T.pesanE)}); void i; }
    if (t > DATANG) { const tawa = t > T.tawaI - 0.12 && t < T.itu - 0.15, i = jalan('inaqsari', [[DATANG, DX + 1.78, -3.35], [T.inaqD + 0.35, DX + 1.72, -1.6], [SAMPAI, INAQ_B[0], INAQ_B[2]]], [[0, 'walk', 'worried'], [F(SAMPAI), 'give', 'worried'], [F(LEPAS + 0.04), 'give', 'surprised'], [F(T.sebuah + 0.3), 'idle', 'surprised'], [F(T.tawaI - 0.12), 'laugh', 'grin'], [F(T.itu - 0.15), 'point', 'grin'], [F(T.itu2 - 0.12), 'point', 'happy'], [F(T.bolamuE + 0.2), 'laugh', 'grin'], [F(T.setelah - 0.1), 'tahanTawa', 'happy'], [F(T.inaq5), 'idle', 'happy'], [F(T.jelas), 'idle', 'happy'], [F(T.belum - 0.06), 'geleng', 'happy'], [F(T.perut), 'talk', 'happy'], [F(T.tapi2 - 0.06), 'jelasB', 'worried'], [F(T.kuman), 'geleng', 'worried']],
        {seed: 6, view: 'front', aim: t < T.bolamu + 1, pace: 2.5, gaze: t < T.dan - 0.1 ? kidF(JAYA_B) : t < LEPAS ? [JAYA_B[0], 0.35, JAYA_B[2]] : t < T.tawaI ? CUR : tawa ? 'cam' : t < T.itu2 - 0.1 ? [JAYA_B[0], 0.42, JAYA_B[2]] : t < T.bolamuE + 0.15 ? CUR : t < T.inaq5 ? 'cam' : t < T.belum ? kidF(JAYA_B) : kidF(JAYA_B), talk: says(t, T.itu, T.bolamuE) || says(t, T.belum, T.kumanE)});
      if (t >= SAMPAI && t < TURUN + 0.35) { i.view = 'side'; i.dir = -1; const up = sm((t - SINGKAP) / 0.42), k = sm((t - SAMPAI) / 0.25) * (1 - sm((t - TURUN) / 0.3)); i.reach = {p: [JAYA_B[0] + 0.12, 0.225 + 0.2 * up, JAYA_B[2] + 0.06], k}; } }
    // she points down at his belly, then at the ball: the hand stays below his chin
    if (t > T.itu - 0.15 && t < T.bolamuE + 0.2) { const i = P[P.length - 1]; if (i.who === 'inaqsari') i.reach = {p: [JAYA_B[0] + 0.23, t < T.itu2 - 0.1 ? 0.36 : 0.26, JAYA_B[2] + 0.08], k: sm((t - T.itu + 0.15) / 0.2) * (1 - sm((t - T.bolamuE) / 0.2))}; }
    // ---- the football: out of the shirt, DUK, bounces, rolls towards us ----
    if (t >= LEPAS) { const u = t - LEPAS, q = t - MENDARAT, x0 = JAYA_B[0], z0 = JAYA_B[2] + 0.08, R = 0.125; let p: V3, sq = 0; if (q < 0) p = [x0, 0.31 - (0.31 - R) * Math.pow(u / (MENDARAT - LEPAS), 2), z0 + 0.1 * u]; else { let a = 0, d = 0.44, h = 0.26, y = 0; for (let i = 0; i < 5; i++) { if (q < a + d) { const v = (q - a) / d; y = 4 * h * v * (1 - v); if (v < 0.14) sq = 0.2 * (1 - v / 0.14) * Math.pow(0.6, i); break; } a += d; d *= 0.72; h *= 0.5; } const s = 1 - Math.exp(-q * 1.15); p = [x0 - 0.52 * s, R + y, z0 + 0.02 + 0.36 * s]; }
      fx.bola = {p, rz: 0.25 + (p[0] - x0) * -8, sq, mud: true}; const k = k01(MENDARAT - 0.02, MENDARAT + 0.85); if (k > 0 && k < 1) fx.duk = {p: [JAYA_B[0] - 0.46, 0.36, JAYA_B[2] + 0.2], k}; }
    // ---- thoughts, germs ----
    bal(T.nanti2 + 0.15, T.pesanE + 0.4, DP(-0.42, 1.52, -0.86), 'perut', 0.74, false); bal(T.nasi - 0.05, T.badanE + 0.3, DP(0.5, 1.36, -0.9), 'nasi', 0.76, false);
    bal(T.sebentar - 0.05, T.meletusE + 0.25, [JAYA_B[0] - 0.42, 1.34, JAYA_B[2] - 0.15], 'letus', 0.7); bal(T.itu2 + 0.05, T.setelah + 0.15, [JAYA_B[0] - 0.36, 1.36, JAYA_B[2] - 0.15], 'simpan', 0.74);
    { const k = k01(T.badan2 + 0.1, T.jadi - 0.1); if (k > 0 && k < 1) fx.kuman = {p: [JAYA_B[0], 0, JAYA_B[2] + 0.02], k}; }
  } else if (sh === 'sumur') {
    // ================= the washing place, one take =================
    const busa = t < TUANG ? 0.5 : 0.5 * (1 - sm((t - TUANG - 0.35) / 0.55)), GANTI = T.tapi3 - 0.27, bersih = t > GANTI, KE = TUANG_E + 0.02, DI = CUCI - 0.12, BALIK = GANTI + 0.02;
    const j = jalan('jaya', [[60, JAYA_S[0], JAYA_S[2]], [KE, JAYA_S[0], JAYA_S[2]], [DI, JAYA_C[0], JAYA_C[2]], [BALIK, JAYA_C[0], JAYA_C[2]], [BALIK + 0.05, JAYA_S[0], JAYA_S[2]]], [[0, 'keramas', 'happy'], [F(T.sebelum2), 'keramas', 'happy'], [F(TUANG - 0.1), 'idle', 'closed'], [F(TUANG_E - 0.15), 'shake', 'happy'], [F(KE), 'walk', 'happy'], [F(DI), 'cuciTangan', 'happy'], [F(CUCI_E + 0.1), 'cheer', 'grin'], [F(BALIK + 0.05), 'idle', 'happy'], [F(T.tapi3 - 0.05), 'pamer', 'proud'], [F(T.bersih), 'cheer', 'grin'], [F(T.itu5 - 0.05), 'hormat', 'proud']],
      {as: bersih ? 'jayabersih' : undefined, seed: 2, view: 'front', dir: 1, pace: 2.2, mud: t < TUANG + 0.32 ? 2 : 0, busa: busa > 0.02 ? busa : undefined, held: undefined, gaze: t < T.sebelum2 ? adultF(INAQ_S) : t < T.makan3E ? 'cam' : t < KE ? undefined : t < CUCI_E ? [JAYA_C[0], 0.3, JAYA_C[2] + 0.2] : t < T.tapi3 ? adultF(INAQ_S) : 'cam'});
    if (t >= BALIK && t < BALIK + 0.1) { j.view = 'front'; j.dir = 1; }
    const tuang = t > TUANG - 0.1 && t < TUANG_E;
    add('inaqsari', INAQ_S, [[0, 'talk', 'happy'], [F(T.sebelum2), 'talk', 'happy'], [F(TUANG - 0.5), 'siram', 'happy'], [F(TUANG_E + 0.05), 'idle', 'happy'], [F(T.cuci - 0.3), 'talk', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.mitosE + 0.1), 'idle', 'happy'], [F(T.tapi3), 'present', 'happy'], [F(T.itu5 - 0.05), 'proud', 'proud']], {seed: 6, view: 'front', dir: t < T.mungkin - 0.05 ? -1 : 1, held: t < TUANG_E + 0.05 && t > TUANG - 0.6 ? {R: tuang ? 'gayungT' : 'gayung'} : undefined, gaze: t < T.sebelum2 ? kidF(JAYA_S) : t < TUANG - 0.5 ? 'cam' : t < T.mungkin ? kidF(t < KE ? JAYA_S : JAYA_C) : t < T.tapi3 ? 'cam' : t < T.itu5 ? kidF(JAYA_S) : 'cam', talk: says(t, T.jadi, T.sabunE)});
    if (t > TUANG && t < TUANG_E + 0.1) fx.guyur = {a: [INAQ_S[0] - 0.61, 1.15, INAQ_S[2] + 0.02], c: [JAYA_S[0], 0.8 + 0.28 * busa, JAYA_S[2]], k: k01(TUANG, TUANG_E + 0.1)}; { const k = (t - TUANG - 0.25) / 1.0; if (k > 0 && k < 1) fx.jatuh = {p: JAYA_S, y: 0.75, k}; }
    fx.genang = sm((t - TUANG - 0.3) / 0.6); if (t > DI && t < CUCI_E + 0.15) fx.pancur = 0.34; fx.gel.push({p: [JAYA_S[0], 0.55, JAYA_S[2] + 0.1], a: 63.5, b: TUANG + 0.6}, {p: [JAYA_C[0], 0.35, JAYA_C[2] + 0.1], a: CUCI + 0.15, b: 73, n: 11});
    if (bersih && t > T.tapi3 - 0.2) { const k = sm((t - T.tapi3 + 0.2) / 0.3); fx.kilau.push({p: [JAYA_S[0] - 0.24, 0.86, JAYA_S[2] + 0.1], k}, {p: [JAYA_S[0] + 0.25, 0.5, JAYA_S[2] + 0.1], k}); }
  } else if (sh === 'sejak') {
    // ================= from then on: washed first, then the meal on the berugaq =================
    const N = 77.72, j = jalan('jaya', [[75.8, JAYA_Y[0] - 3.1, JAYA_Y[2] + 0.35], [N, JAYA_Y[0], JAYA_Y[2]]], [[0, 'lari', 'grin'], [F(N), 'idle', 'grin'], [F(T.selalu - 0.1), 'cheer', 'grin'], [F(T.mandi4 + 0.25), 'lihatTangan', 'happy'], [F(T.makan5E - 0.25), 'perut', 'grin']], {as: 'jayabersih', seed: 2, view: 'front', dir: 1, pace: 2.4, held: {L: 'handuk'}, gaze: t < N ? undefined : 'cam'});
    if (t > T.selalu - 0.1) j.held = undefined;
    add('inaqsari', INAQ_Y, [[0, 'idle', 'happy'], [F(76.6), 'wave', 'happy'], [F(T.jaya7 + 0.2), 'idle', 'surprised'], [F(T.mandi4), 'cheer', 'grin'], [F(T.makan5E - 0.1), 'present', 'happy']], {seed: 6, view: 'front', dir: 1, gaze: kidF(j.p as V3)}); fx.kilau.push({p: [j.p[0] - 0.22, 0.88, j.p[2] + 0.1], k: sm((t - T.selalu) / 0.3)}, {p: [j.p[0] + 0.24, 0.46, j.p[2] + 0.1], k: sm((t - T.selalu) / 0.3)});
  } else if (sh === 'akhir') {
    // ================= the ball: in its net =================
    const A = T.disimpan - 0.42;
    add('jaya', JAYA_A, [[0, 'eat', 'happy'], [F(T.tidak2 - 0.15), 'idle', 'happy'], [F(T.tidak2 + 0.05), 'geleng', 'happy'], [F(A), 'angkatBaju', 'grin'], [F(T.akhirE - 0.05), 'angkatBaju', 'wink']], {as: 'jayabersih', seed: 2, view: 'front', dir: 1, held: t < T.tidak2 - 0.15 ? {R: 'suapnasi'} : undefined, singkap: t >= A + 0.12, gaze: t < T.dan3 + 0.2 ? 'cam' : t < T.tidak2 - 0.2 ? JARING : 'cam'});
    add('inaqsari', INAQ_A, [[0, 'idle', 'happy'], [F(T.dan3 + 0.1), 'point', 'happy'], [F(T.tidak2 - 0.05), 'idle', 'happy'], [F(A + 0.2), 'laugh', 'grin']], {seed: 6, view: 'front', aim: t < T.tidak2 + 0.4, gaze: t < T.tidak2 - 0.1 ? JARING : t < A + 0.2 ? kidF(JAYA_A) : 'cam'});
    fx.kilau.push({p: [JARING[0] - 0.1, JARING[1] + 0.08, JARING[2] + 0.1], k: 1}, {p: [JARING[0] + 0.12, JARING[1] - 0.1, JARING[2] + 0.1], k: 1});
  }
  CUR = fx.bola ? fx.bola.p : CUR;
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
