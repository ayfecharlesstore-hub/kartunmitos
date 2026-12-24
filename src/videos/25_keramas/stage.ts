// STAGE - "Jangan Keramas Saat Jumat Kliwon, Nanti Rambutnya Rontok". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, the yard long ago: an elder whispers; a long-haired woman washes her hair by the old jar; it falls
// out in locks and she is bald) -> halaman (that afternoon, one take, 60 s: Kadek comes home, hair full of dust; takes the shampoo and the basin; Dadong Sari
// warns: tomorrow, today is Jumat Kliwon; can shampoo read a calendar?; Kadek washes in the yard, singing, the foam grows into a mountain; eyes shut, the hand
// pats the floor and closes on a fistful of ... hair!; panic; Dadong pours water over the foam: it is the broom; the hair is fine; she explains) -> bale (the
// golden hour on the pavilion: Dadong combs the clean hair) -> akhir (another morning: foam again, and the broom gets a shampoo of its own).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {K_GATE, K_DEBU, K_AMBIL, K_BICARA, D_JAUH, D_TEGUR, K_CUCI, BASKOM_C, IJUK, SAPU, K_PANIK, D_SIRAM, D_JELAS, LEG_K, LEG_T, K_BALE, D_BALE, D_AKHIR, SAPU_B, K_GOSOK, BASKOM_A, KAL, SAMPO_R, BASKOM_R, GATE} from './keramasData';
import type {BalonK} from './keramasKit';
export {TOTAL, shotAt};

export type HelaiP = {p: V3; t0: number; vx: number; s?: number};
export type KeramasFx = {sampoR: boolean; baskomR: boolean; baskom: {p: V3; busa: number} | null; taruh: {name: string; p: V3; s?: number; dy?: number}[]; sapu: number; sapuB: {k: number; goyang: number} | null; helai: HelaiP[]; hold?: number;
  debu: {p: V3; k: number; s?: number}[]; guyur: {a: V3; c: V3; k: number} | null; jatuh: {p: V3; y: number; k: number} | null; genang: {p: V3; k: number} | null; tumpuk: {p: V3; w: number; v: number; k: number}[]; nada: {p: V3; a: number; b: number}[]; gel: {p: V3; a: number; b: number; n?: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number} | null; kilau: {p: V3; k: number}[]; bunga: {p: V3; w: number; n?: number} | null; kal: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: KeramasFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];
/** start time of the n-th occurrence of a word (from the real voice) */
const w = (word: string, n = 1): number => { let k = 0; for (const [q, s] of WORDS) if (q.toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return s; throw new Error(`word ${word}#${n}`); };
const wE = (word: string, n = 1): number => { let k = 0; for (const [q, , e] of WORDS) if (q.toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return e; throw new Error(`word ${word}#${n}`); };
// key times (voice clock)
export const T = {jangan: w('jangan'), keramas: w('keramas'), jumat: w('jumat'), nanti: w('nanti'), rontok: w('rontok'), rontokE: wE('rontok'), sore: w('sore'), kadek: w('kadek'), bermainE: wE('bermain'), rambutnya2: w('rambutnya', 2), panjang: w('panjang'), penuh: w('penuh'), debuE: wE('debu'), ia: w('ia'), sampo: w('sampo'), baskom: w('baskom'), dadong: w('dadong'), pelanE: wE('pelan'),
  besok: w('besok'), ini: w('ini'), jumat2: w('jumat', 2), nanti2: w('nanti', 2), rontok2: w('rontok', 2), pesanE: wE('rontok', 2), tawa: 25.62, ah: w('ah'), memang: w('memangnya'), membaca: w('membaca'), kalE: wE('kalender'),
  keramas2: w('keramas', 2), nyanyi: w('bernyanyi'), nyanyiE: wE('bernyanyi'), busanya: w('busanya'), tinggi: w('setinggi'), gunung: w('gunung'), gunungE: wE('gunung'), mata: w('matanya'), terpejam: w('terpejam'), tangan: w('tangannya'), meraba: w('meraba'), lantaiE: wE('lantai'), gasp: 40.93, ada: w('ada'), rambut: w('rambut'), rambutE: wE('rambut'),
  tolong: w('tolong'), rambutku: w('rambutku'), semuaE: wE('semua'), aku: w('aku'), botakE: wE('botak'), datang: w('datang'), siram: w('menyiram'), busanya2E: wE('busanya', 2), tawaD: 51.27, buka: w('buka'), dekE: wE('dek', 2), itu: w('itu', 2), sapu: w('sapu'), ijukE: wE('ijuk'),
  rambutmu: w('rambutmu', 2), utuhE: wE('utuh'), beberapa: w('beberapa'), biasaE: wE('biasa'), yang: w('yang', 2), pentingE: wE('penting'), dijaga: w('dijaga'), bersihE: wE('bersih'), dan: w('dan', 3), sampai: w('sampai'), tuntasE: wE('tuntas'),
  mungkin: w('mungkin'), mitosE: wE('mitos'), tapi: w('tapi'), merawat: w('merawat'), baikE: wE('baik'), tetap: w('tetap'), pentingE2: wE('penting', 2), sigh: 75.95, sejak: w('sejak'), kadek4: w('rajin'), keramas4E: wE('keramas', 3), dan2: w('sapu', 2) - 0.18, ijuknyaE: wE('ijuknya'), ikut: w('ikut'), dikeramasi: w('dikeramasi'), akhirE: wE('juga')};
export const TUANG = T.siram + 0.14, TUANG_E = TUANG + 1.1, BILAS = T.dan + 0.3, BILAS_E = BILAS + 1.5, TARUH = 30.95, PUNGUT = T.sampo + 0.02, PUNGUT2 = T.baskom + 0.02, KIBAS = [T.panjang + 0.25, T.penuh + 0.1, T.penuh + 0.72], GENGGAM = T.lantaiE + 0.14;
const L3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const up = (p: V3, y: number): V3 => [p[0], p[1] + y, p[2]];
const KID = 0.76, KIDJ = 0.62, DAD = 1.06;   // eye height: Kadek standing / crouching, Dadong

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: KeramasFx = {sampoR: true, baskomR: true, baskom: null, taruh: [], sapu: 0, sapuB: null, helai: [], debu: [], guyur: null, jatuh: null, genang: null, tumpuk: [], nada: [], gel: [], balon: null, kilau: [], bunga: null, kal: true};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; outside the moves the act list's view / dir hold */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = pathAt(keys.map(([s, a, b]) => [F(s), a, b]), f), p: V3 = [x, 0, z]; let mv = false; for (let i = 1; i < keys.length; i++) if (f > F(keys[i - 1][0]) && f < F(keys[i][0]) && (keys[i][1] !== keys[i - 1][1] || keys[i][2] !== keys[i - 1][2])) mv = true; return add(who, p, list, mv ? {...o, view: undefined, dir: undefined} : o); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a));
  const puff = (a: number, p: V3, d = 0.75, s = 0.2) => { const k = (t - a) / d; if (k > 0 && k < 1) fx.debu.push({p, k, s}); };
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.78) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s}; };

  if (sh === 'thumb') {
    const k: V3 = [-1.2, 0, 1.5]; fx.sapu = -1; fx.kal = false;
    add('kadek', k, [[-20, 'angkatIjuk', 'shock']], {gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: -1, busa: 0.2, held: {R: 'ijuk'}});
    P[0].act = 'lookHand'; add('dadongsari', [-0.73, 0, 1.0], [[-20, 'pegangBuku', 'shock']], {gaze: up(k, KID), seed: 6, view: 'front', dir: -1, reach: {p: [-0.78, 0.58, 1.14], k: 1}});
    fx.hold = 1.15; fx.helai = [[-1.52, 1.08, -0.06], [-1.54, 0.72, -0.1], [-0.94, 0.36, 0.06], [-1.5, 0.9, -0.04], [-1.46, 0.5, -0.1], [-0.98, 0.98, 0.04]].map(([x, y, vx]) => ({p: [x, y, 1.56] as V3, t0: 0, vx, s: 0.24}));
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    const lepas = T.nanti + 0.25, botak = T.rontok + 0.18;
    add('kadeklama', LEG_K, [[-20, 'pegangRambut', 'happy'], [F(T.jangan + 0.1), 'pegangTopi', 'happy'], [F(T.jumat + 0.2), 'pegangTopi', 'surprised'], [F(lepas - 0.1), 'lihatTangan', 'worried'], [F(botak), 'ears', 'shock']],
      {as: t > botak ? 'kadeklamabotak' : undefined, seed: 3, view: 'front', dir: 1, gaze: t < T.jangan ? up(LEG_K, 0.4) : t < T.jumat ? 'cam' : t < lepas ? up(LEG_T, 1.1) : 'cam', sweat: t > botak, busa: t > T.jangan - 0.1 && t < botak ? 0.02 + 0.2 * sm((t - T.jangan) / 0.8) : 0});
    add('tetuabali', LEG_T, [[-20, 'bisik', 'neutral'], [F(T.jangan - 0.06), 'point', 'angry'], [F(T.nanti - 0.1), 'point', 'worried'], [F(botak + 0.05), 'shrug', 'worried']], {gaze: t < T.jangan ? 'cam' : up(LEG_K, 0.95), aim: true, seed: 6, view: 'front', pointUp: t > T.jumat - 0.1 && t < T.nanti + 0.4});
    if (t > lepas) fx.helai = Array.from({length: 16}, (_, i) => ({p: [LEG_K[0] + (i % 2 ? 1 : -1) * (0.27 + 0.16 * ((i * 0.618) % 1)), 0.62 + 0.55 * ((i * 0.37) % 1), LEG_K[2] + 0.08 + 0.02 * (i % 3)] as V3, t0: lepas + i * 0.085, vx: ((i % 5) - 2) * 0.09, s: 0.26}));
    fx.kal = false; fx.kilau = [];
  } else if (sh === 'halaman') {
    // ================= that afternoon: the yard, one take =================
    const LARI = T.kalE + 0.1, TARO = TARUH, DEBU = t < TUANG, crouch = t >= TARO - 0.02;
    const PN = T.tolong - 0.05, basah = t > TUANG + 0.5, gone = t > T.buka;
    // ---- Kadek ----
    const pk: [number, number, number][] = [[8.0, K_GATE[0], K_GATE[2]], [11.3, K_DEBU[0], K_DEBU[2]], [T.debuE + 0.05, K_DEBU[0], K_DEBU[2]], [T.ia + 0.32, K_AMBIL[0], K_AMBIL[2]], [PUNGUT2 + 0.3, K_AMBIL[0], K_AMBIL[2]], [PUNGUT2 + 0.7, K_BICARA[0], K_BICARA[2]], [LARI, K_BICARA[0], K_BICARA[2]], [TARO, K_CUCI[0], K_CUCI[2]], [PN, K_CUCI[0], K_CUCI[2]],
      [PN + 0.35, K_CUCI[0] + 0.05, 0.82], [T.rambutku - 0.1, K_CUCI[0] + 0.05, 0.82], [T.rambutku + 0.62, 0.2, 0.6], [T.rambutku + 1.35, -1.25, 0.5], [T.aku - 0.02, K_PANIK[0], K_PANIK[2]], [90, K_PANIK[0], K_PANIK[2]]];
    const kl: Act = [[0, 'walk', 'grin'], [F(11.3), 'idle', 'happy'], [F(T.panjang - 0.15), 'pegangRambut', 'surprised'], [F(KIBAS[0]), 'geleng', 'closed'], [F(T.debuE - 0.1), 'idle', 'worried'], [F(T.debuE + 0.05), 'walk', 'happy'], [F(T.ia + 0.32), 'idle', 'happy'], [F(PUNGUT + 0.04), 'bawaSampo', 'grin'], [F(PUNGUT2 + 0.3), 'walk', 'happy'], [F(PUNGUT2 + 0.7), 'bawaSampo', 'surprised'],
      [F(T.ini - 0.05), 'bawaSampo', 'surprised'], [F(T.nanti2 + 0.2), 'bawaSampo', 'smirk'], [F(T.tawa - 0.06), 'bawaSampo', 'grin'], [F(T.ah - 0.04), 'bawaSampo', 'smug'], [F(T.membaca), 'bawaSampo', 'grin'], [F(LARI), 'walk', 'grin'], [F(TARO), 'keramas', 'grin'], [F(T.busanya - 0.1), 'keramas', 'happy'], [F(T.tinggi + 0.1), 'kepalaBusa', 'grin'],
      [F(T.mata - 0.35), 'keramas', 'happy'], [F(T.mata + 0.02), 'keramas', 'perih'], [F(T.tangan - 0.12), 'meraba', 'perih'], [F(T.gasp), 'angkatIjuk', 'perih'], [F(T.ada - 0.02), 'angkatIjuk', 'panik'], [F(PN), 'jingkrak', 'panik'], [F(T.rambutku - 0.1), 'lariPanik', 'panik'], [F(T.aku - 0.02), 'ears', 'panik'], [F(T.botakE + 0.1), 'jongkokPeluk', 'perih'],
      [F(TUANG_E + 0.3), 'gemetarPeluk', 'perih'], [F(T.dekE - 0.25), 'lookHand', 'surprised'], [F(T.sapu + 0.05), 'lookHand', 'worried'], [F(T.ijukE + 0.08), 'shrug', 'fake'], [F(T.rambutmu + 0.25), 'pegangRambut', 'surprised'], [F(T.rambutmu + 1.2), 'pegangRambut', 'happy'], [F(T.beberapa), 'idle', 'surprised'], [F(T.biasaE), 'idle', 'happy'], [F(T.yang + 0.1), 'pegangRambut', 'happy'], [F(BILAS - 0.5), 'jongkokPeluk', 'closed'], [F(BILAS_E + 0.05), 'cheer', 'grin']];
    const heldK = t < PUNGUT ? undefined : t < TARO ? {R: 'sampo', L: t >= PUNGUT2 ? 'baskom' : undefined} : t >= GENGGAM && t < T.ijukE + 0.25 ? {R: 'ijuk'} : undefined;
    let busa = t < TARO + 0.25 ? 0 : t < T.busanya ? 0.32 * sm((t - TARO - 0.25) / 1.4) : 0.32 + 0.68 * sm((t - T.busanya - 0.1) / (T.gunung + 0.1 - T.busanya - 0.1)); if (t > TUANG + 0.12) busa *= 1 - sm((t - TUANG - 0.12) / 0.62);
    const k = jalan('kadek', pk, kl, {as: basah ? 'kadekbasah' : undefined, seed: 2, view: 'front', dir: 1, pace: t > PN ? 2.5 : t > LARI - 0.05 && t < TARO ? 2.3 : 1.6, held: heldK as any, debu: DEBU && t < TARO + 0.7, busa, bendera: t > T.gunung - 0.05 && t < T.tangan ? sm((t - T.gunung + 0.05) / 0.3) * (1 - sm((t - T.tangan + 0.3) / 0.25)) : 0,
      busaMata: t > T.gunungE + 0.4 ? sm((t - T.gunungE - 0.4) / 0.8) * (1 - sm((t - TUANG - 0.1) / 0.3)) : 0, sweat: t > T.ada && t < TUANG,
      gaze: t < 11.4 ? undefined : t < T.debuE ? 'cam' : t < PUNGUT ? [SAMPO_R[0], 0.5, 0.4] : t < PUNGUT2 ? [BASKOM_R[0] - 0.4, 0.4, 0.4] : t < PUNGUT2 + 0.7 ? 'cam' : t < T.tawa ? up(D_TEGUR, DAD) : t < T.ah ? 'cam' : t < T.memang ? up(D_TEGUR, DAD) : t < LARI ? 'cam' : t < T.buka + 0.4 ? 'cam' : t < T.ijukE + 0.1 ? undefined : t < T.rambutmu + 0.3 ? 'cam' : t < T.yang ? up(D_SIRAM, DAD) : 'cam', talk: says(t, T.ah, T.kalE) || says(t, T.tolong, T.botakE)});
    if (t >= 11.2 && t < 90) { /* the standing beats keep the front view */ }
    // the reaching hands: the shampoo, the basin; the fistful on the floor
    if (t > T.ia + 0.3 && t < PUNGUT + 0.3) k.reach = {p: [SAMPO_R[0], 0.48, SAMPO_R[2] + 0.1], k: sm((t - T.ia - 0.32) / 0.3) * (1 - sm((t - PUNGUT - 0.02) / 0.24))};
    if (t > T.meraba + 0.35 && t < T.gasp + 0.05) k.reach = {p: [IJUK[0] + 0.06 * Math.sin(t * 7) * (1 - sm((t - T.lantaiE + 0.3) / 0.3)), 0.055 + 0.03 * Math.abs(Math.sin(t * 9)) * (1 - sm((t - T.lantaiE + 0.3) / 0.3)), IJUK[2]], k: sm((t - T.meraba - 0.35) / 0.35) * (1 - sm((t - T.gasp + 0.04) / 0.08))};
    // ---- things: bench, basin, broom, suds, water ----
    fx.sampoR = t < PUNGUT; fx.baskomR = t < PUNGUT2;
    if (t >= TARO - 0.02) { fx.baskom = {p: BASKOM_C, busa: t < TUANG ? sm((t - TARO - 0.3) / 2) * 0.9 : 0.55}; fx.taruh.push({name: 'sampo', p: [-1.62, 0, 1.52]}); }
    fx.sapu = t < TARO ? 0 : sm((t - T.busanya + 0.4) / 1.2); if (t > T.itu - 0.19) fx.sapu = -1;   // -1: the broom is in Dadong's hand
    if (fx.sapu > 0 && t > TUANG_E) fx.sapu *= 0.6;
    if (t > T.busanya) for (const [x, z, q, v] of [[-1.55, 1.95, 0.42, 1], [-0.72, 1.92, 0.36, 3], [-1.62, 1.12, 0.3, 2]] as [number, number, number, number][]) fx.tumpuk.push({p: [x, 0, z], w: q, v, k: sm((t - T.busanya - 0.3 * v) / 0.9) * (t > TUANG_E ? 0.7 : 1)});
    if (t > TARO + 0.5 && t < T.tolong) fx.gel.push({p: [K_CUCI[0], 0.55, K_CUCI[2] + 0.1], a: TARO + 0.5, b: T.tangan - 0.2});
    fx.nada.push({p: [K_CUCI[0], 0.82, K_CUCI[2]], a: T.keramas2 + 0.35, b: T.busanya + 0.1});
    for (const q of KIBAS) puff(q, [K_DEBU[0], 0.72, K_DEBU[2]], 0.8, 0.22);
    if (t > T.ada && t < TUANG + 0.4) { const src: V3 = [k.p[0] + (t > PN ? 0.2 : 0.31), t > PN ? 0.75 : 0.5, k.p[2] + 0.05]; fx.helai = Array.from({length: 12}, (_, i) => { const t0 = T.ada + 0.1 + i * 0.52, q = t < t0 ? src : [pathAt(pk.map(([s, a, b]) => [F(s), a, b]), F(t0))[0] + (t0 > PN ? 0.2 : 0.31), src[1], pathAt(pk.map(([s, a, b]) => [F(s), a, b]), F(t0))[1] + 0.05] as V3; return {p: q, t0, vx: ((i % 3) - 1) * 0.1, s: 0.17}; }); }
    bal(T.memang + 0.3, T.kalE + 0.05, [K_BICARA[0] - 0.42, 1.5, 0.05], 'kalender', 0.86);
    bal(T.aku - 0.1, T.botakE + 0.42, [K_PANIK[0] + 0.62, 1.42, 0.6], 'botak', 0.8);
    // ---- Dadong Sari ----
    const pd: [number, number, number][] = [[PUNGUT - 0.15, D_JAUH[0], D_JAUH[2]], [T.dadong + 0.1, D_TEGUR[0], D_TEGUR[2]], [31.6, D_TEGUR[0], D_TEGUR[2]], [33.6, D_JAUH[0], D_JAUH[2]], [T.botakE - 0.15, D_JAUH[0], D_JAUH[2]], [T.datang + 0.42, D_SIRAM[0], D_SIRAM[2]], [TUANG_E + 0.2, D_SIRAM[0], D_SIRAM[2]], [TUANG_E + 0.75, D_JELAS[0], D_JELAS[2]], [BILAS - 1.0, D_JELAS[0], D_JELAS[2]], [BILAS - 0.5, D_SIRAM[0], D_SIRAM[2]], [90, D_SIRAM[0], D_SIRAM[2]]];
    const dl: Act = [[0, 'hold', 'happy'], [F(PUNGUT - 0.15), 'walk', 'surprised'], [F(T.dadong + 0.1), 'geleng', 'worried'], [F(T.besok - 0.06), 'talk', 'worried'], [F(T.ini - 0.08), 'point', 'worried'], [F(T.nanti2 - 0.08), 'talk', 'worried'], [F(T.rontok2 - 0.05), 'pat', 'worried'], [F(T.pesanE + 0.3), 'idle', 'surprised'], [F(T.ah + 0.35), 'cross', 'neutral'], [F(T.membaca + 0.1), 'cross', 'surprised'], [F(T.kalE + 0.15), 'geleng', 'tired'], [F(31.6), 'walk', 'neutral'], [F(33.6), 'hold', 'happy'], [F(T.gasp + 1), 'idle', 'surprised'],
      [F(T.botakE - 0.15), 'walk', 'worried'], [F(T.datang + 0.42), 'siram', 'surprised'], [F(TUANG_E + 0.02), 'tawaB', 'grin'], [F(T.buka - 0.06), 'talk', 'happy'], [F(T.itu - 0.2), 'tunjukSapu', 'grin'], [F(T.ijukE + 0.4), 'tunjukSapu', 'happy'], [F(T.rambutmu - 0.05), 'jelasB', 'happy'], [F(T.pentingE - 0.1), 'talk', 'happy'], [F(BILAS - 1.0), 'walk', 'happy'], [F(BILAS - 0.5), 'siram', 'happy'], [F(BILAS_E + 0.1), 'proud', 'happy']];
    const pour = t > T.datang - 0.6 && t < TUANG_E + 0.1, pour2 = t > BILAS - 0.7 && t < BILAS_E + 0.1;
    const d = jalan('dadongsari', pd, dl, {seed: 6, view: 'front', dir: -1, pointUp: t > T.ini - 0.1 && t < T.nanti2 - 0.1, pace: t > T.botakE - 0.2 && t < T.siram ? 2.4 : 1.7,
      gaze: t < PUNGUT ? 'cam' : t < T.ini - 0.1 ? up(K_BICARA, KID) : t < T.nanti2 - 0.1 ? (t < T.jumat2 + 0.35 ? KAL : up(K_BICARA, KID)) : t < 31.6 ? up(K_BICARA, KID) : t < T.botakE - 0.2 ? 'cam' : t > T.beberapa && t < T.biasaE ? 'cam' : up(K_PANIK, KID), talk: says(t, T.besok, T.pesanE) || says(t, T.buka, T.ijukE) || says(t, T.rambutmu, T.tuntasE),
      held: (t > TUANG - 0.08 && t < TUANG_E) || (t > BILAS - 0.08 && t < BILAS_E) ? {R: 'gayungT', L: fx.sapu === -1 ? 'sapuijukR' : undefined} : pour || pour2 ? {R: 'gayung', L: fx.sapu === -1 ? 'sapuijukR' : undefined} : fx.sapu === -1 ? {L: 'sapuijukR'} : undefined, heldRot: 0});
    void d;
    const lip = (): V3 => [D_SIRAM[0] - 0.6, 1.13, D_SIRAM[2] + 0.02], head: V3 = [K_PANIK[0], 0.8 + 0.3 * busa, K_PANIK[2]];
    if (t > TUANG && t < TUANG_E + 0.12) fx.guyur = {a: lip(), c: head, k: k01(TUANG, TUANG_E + 0.12)}; if (t > BILAS && t < BILAS_E + 0.12) fx.guyur = {a: lip(), c: head, k: k01(BILAS, BILAS_E + 0.12)};
    if (t > TUANG + 0.1) { fx.jatuh = {p: K_PANIK, y: 0.95, k: k01(TUANG + 0.1, TUANG + 1.5)}; fx.genang = {p: up(K_PANIK, 0), k: 0.72 * sm((t - TUANG - 0.3) / 1.2)}; for (const [x, z, q, v] of [[-0.98, 0.95, 0.36, 2], [-0.2, 0.98, 0.32, 1]] as [number, number, number, number][]) fx.tumpuk.push({p: [x, 0, z], w: q, v, k: sm((t - TUANG - 0.8) / 0.5)}); }
    if (t > T.ijukE + 0.2 && t < T.ijukE + 3) fx.helai = [{p: [K_PANIK[0] + 0.3, 0.62, K_PANIK[2] + 0.06], t0: T.ijukE + 0.22, vx: 0.04, s: 0.24}, {p: [K_PANIK[0] + 0.33, 0.66, K_PANIK[2] + 0.07], t0: T.ijukE + 0.26, vx: 0.12, s: 0.22}];
    bal(T.beberapa - 0.3, T.biasaE + 0.25, [K_PANIK[0] + 0.28, 1.62, 0.55], 'helai', 0.86); bal(T.pentingE - 0.02, T.bersihE + 0.12, [K_PANIK[0] - 0.02, 1.5, 0.62], 'bersih', 0.72);
    if (t > BILAS + 0.7) { const q = sm((t - BILAS - 0.7) / 0.4); fx.kilau.push({p: [K_PANIK[0] - 0.24, 0.75, K_PANIK[2] + 0.1], k: q}, {p: [K_PANIK[0] + 0.24, 0.45, K_PANIK[2] + 0.1], k: q * 0.8}); }
    // a friend waves goodbye at the gate
    if (t < 13) jalan('temankadek', [[9.9, GATE.x - 0.28, -6.0], [11.4, GATE.x - 3.4, -6.4]], [[0, 'wave', 'grin'], [F(9.9), 'walk', 'happy']], {seed: 4, view: 'front', gaze: 'cam'});
    void gone; void crouch; void SAPU; void L3;
  } else if (sh === 'bale') {
    // ================= the golden hour on the pavilion: combing =================
    const u = ((t - T.merawat + 0.1) % 1.25) / 1.25, comb = t > T.tapi - 0.1 && t < T.tetap - 0.05, dn = u < 0.72 ? sm(u / 0.72) : 1 - sm((u - 0.72) / 0.28);
    const s: V3 = [K_BALE[0] + 0.3 + 0.03 * Math.sin(dn * 3), 1.12 - 0.5 * dn, K_BALE[2] - 0.1];
    add('kadek', K_BALE, [[0, 'idle', 'happy'], [F(T.mungkin + 0.2), 'shrug', 'smirk'], [F(T.tapi - 0.1), 'remas', 'closed'], [F(T.tetap - 0.1), 'pegangRambut', 'grin']], {as: 'kadekrapi', sit: true, seed: 2, view: 'front', dir: 1, gaze: 'cam'});
    const d = add('dadongsari', D_BALE, [[0, 'nyisir', 'happy'], [F(T.mungkin + 0.05), 'shrug', 'smirk'], [F(T.tapi - 0.15), 'nyisir', 'happy'], [F(T.tetap - 0.05), 'point', 'happy']], {sit: true, seed: 6, view: 'front', aim: true, pointUp: true, gaze: t < T.mungkin ? up(K_BALE, 0.8) : t < T.tapi - 0.2 ? 'cam' : t < T.tetap - 0.1 ? up(K_BALE, 0.8) : 'cam', dir: -1, held: {R: 'sisir'}});
    if (comb || t < T.mungkin + 0.05) d.reach = {p: s, k: t < T.mungkin + 0.05 ? 1 - sm((t - T.mungkin + 0.25) / 0.25) : sm((t - T.tapi + 0.1) / 0.3) * (1 - sm((t - T.tetap + 0.35) / 0.28))}; if (t > T.tetap - 0.05) d.held = undefined;
    fx.bunga = {p: [K_BALE[0], 3.4, K_BALE[2] + 1.0], w: 5, n: 7}; { const q = sm((t - T.tetap + 0.05) / 0.4); if (q > 0) fx.kilau.push({p: [K_BALE[0] - 0.24, 0.92, K_BALE[2] + 0.12], k: q}, {p: [K_BALE[0] + 0.25, 0.7, K_BALE[2] + 0.12], k: q * 0.8}); }
  } else if (sh === 'akhir') {
    // ================= from then on: foam again, and a shampoo for the broom =================
    const G0 = T.ijuknyaE - 0.05; fx.kal = true; fx.sampoR = false; fx.baskomR = false; fx.baskom = {p: BASKOM_A, busa: 0.95}; fx.taruh.push({name: 'sampo', p: [-1.98, 0, 1.38]});
    const kk: V3 = L3([BASKOM_A[0], 0, BASKOM_A[2] - 0.44], K_GOSOK, sm((t - G0) / 0.55));
    const k = add('kadek', kk, [[0, 'keramas', 'happy'], [F(T.sejak), 'keramas', 'nyanyi'], [F(T.kadek4 - 0.1), 'keramas', 'grin'], [F(T.keramas4E), 'keramas', 'happy'], [F(G0), 'walk', 'grin'], [F(G0 + 0.55), 'gosokSapu', 'grin']], {seed: 2, view: 'front', dir: 1, busa: 0.72 + 0.06 * Math.sin(t * 1.4), gaze: t < G0 ? 'cam' : t < T.dikeramasi + 0.4 ? [SAPU_B[0], 0.8, SAPU_B[2] + 0.4] : 'cam'});
    if (t > G0 + 0.55) k.reach = {p: [SAPU_B[0] - 0.13, 0.86 + 0.05 * Math.sin(t * 21), SAPU_B[2] + 0.05], k: sm((t - G0 - 0.55) / 0.3)};
    fx.sapuB = {k: sm((t - T.sejak) / 1.0), goyang: t > G0 + 0.6 ? 1 : 0};
    add('dadongsari', D_AKHIR, [[0, 'idle', 'surprised'], [F(T.sigh - 0.1), 'slump', 'tired'], [F(T.sejak - 0.05), 'geleng', 'happy'], [F(T.dan2 - 0.1), 'idle', 'surprised'], [F(T.ikut - 0.1), 'facepalm', 'tired'], [F(T.akhirE - 0.25), 'tawaB', 'grin']], {seed: 6, view: 'front', dir: -1, gaze: t < T.sejak ? up([BASKOM_A[0], 0, BASKOM_A[2]], 0.6) : t < T.dan2 - 0.1 ? 'cam' : t < T.ikut ? [SAPU_B[0], 0.9, SAPU_B[2]] : 'cam'});
    fx.nada.push({p: [BASKOM_A[0], 0.85, BASKOM_A[2] - 0.4], a: T.sejak, b: T.keramas4E}); fx.gel.push({p: [BASKOM_A[0], 0.5, BASKOM_A[2] - 0.3], a: 74, b: 90, n: 8}, {p: [SAPU_B[0], 0.7, SAPU_B[2]], a: T.dan2 - 1.5, b: 90, n: 7});
    for (const [x, z, q, v] of [[-2.05, 1.85, 0.4, 1], [-1.05, 1.95, 0.36, 3], [-0.05, 1.7, 0.4, 2]] as [number, number, number, number][]) fx.tumpuk.push({p: [x, 0, z], w: q, v, k: 1});
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
