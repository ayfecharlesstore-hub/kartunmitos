// STAGE - "Jangan Makan Ceker Ayam, Nanti Tulisannya Jelek". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, the teras long ago: a boy chews a chicken foot over his book, Mbah wags his finger -
// "jangan makan ceker ayam" - then the boy holds up his page: chicken scratches, a hen scratching beside him) -> malam (that night, one take: Emak
// stirs the pot of sop ceker, Udin eats one, two, FIVE feet, the bones pile up; Emak warns; he laughs: "ceker kan masuk perut, bukan masuk
// tangan!") -> kelas (the next day, one take: he scribbles to be first out to play; his page looks like chicken scratches; he stares at his
// hands: they turn into chicken feet; "Tolong, Bu Guru!"; Bu Guru looks at the book and laughs, his hands are fine, he only hurried; he
// practises slowly) -> sore (from then on, the teras: he writes every afternoon; his first neat sentence: "Emak, minta ceker lagi.").
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {UDIN_K, HALAMAN_K, HAL_W, HAL_D, GURU_UDIN, TEMAN, SEAT, DP, TP, PANCI, PH, MANGKUK, TULANG, TOP, UDIN_M, EMAK_M, UDIN_T, HALAMAN_T, EMAK_PINTU, EMAK_T, LEG_BOCAH, LEG_MBAH, LEG_AYAM} from './cekerData';
import type {BalonK} from './cekerKit';
export {TOTAL, shotAt};

export type CekerFx = {hal: {p: V3; kind: string; k: number; writer: 1 | -1} | null; pensil: {p: V3; flip: boolean} | null; cepat: V3 | null; tulang: number; lempar: {k: number; from: V3}[]; isi: number; angka: {p: V3; w: string; k: number}[];
  bulu: {p: V3; k: number}[]; puf: {p: V3; k: number; s: number}[]; ayam: {p: V3; pose: number; s: number; flip?: boolean} | null; balon: {p: V3; kind: BalonK; k: number; s?: number} | null; kilau: {p: V3; k: number} | null; uap: {p: V3; s: number; id: string}[]; besar: {p: V3; w: number; rz: number} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: CekerFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];
/** start time of the n-th occurrence of a word (from the real voice) */
const w = (word: string, n = 1): number => { let k = 0; for (const [q, s] of WORDS) if (q.toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return s; throw new Error(`word ${word}#${n}`); };

// key times (voice clock)
export const T = {jangan: w('jangan'), makan: w('makan'), nanti: w('nanti'), jelek: w('jelek'), malam: w('malam'), emak: w('emak'), sop: w('sop'), udin: w('udin'), makan2: w('makan', 2), satu: w('satu'), dua: w('dua'), lima: w('lima'), limaEnd: 17.58, emak2: w('emak', 2), sudah: w('sudah'), nanti2: w('nanti', 2), seperti: w('seperti'), tegurEnd: 24.4,
  tawa1: 25.0, ah: w('ah'), ceker5: w('kan') - 0.24, bukan: w('bukan'), tanganEnd: 30.19, menulis: w('menulis'), supaya: w('supaya'), duluanEnd: 35.92, ia: w('ia'), gasp: 37.72, tulisannya: w('tulisannya', 2), mirip: w('mirip'), cakaranEnd: 40.22, udin3: w('udin', 3), menatap: w('menatap'), rasanya: w('rasanya'), berubah: w('berubah'), jadi: w('jadi'), tolong: w('tolong'), tanganku: w('tanganku'), ayamEnd: 48.04, ayam: 47.88,
  bu2: w('bu', 2), melihat: w('melihat', 2), tertawa: w('tertawa'), tanganmu: w('tanganmu'), baik: w('baikbaik'), dinEnd: 53.67, kamu: w('kamu'), buruEnd: 55.89, cekertidak: w('tidak') - 0.25, jelekEnd: 58.69, tulisan: w('tulisan', 2), kalau: w('kalau'), pelan: w('pelanpelan'), latihEnd: 63.32, mungkin: w('mungkin'), tapi: w('tapi'), sabar: w('sabar'), itu: 69.15, tetap: w('tetap'),
  sigh: 71.6, sejak: w('sejak'), udin4: w('berlatih', 2) - 0.18, dan: w('dan', 2), kalimat: w('kalimat'), rapi2: w('rapi', 2), emakE: w('emak', 4), minta: w('minta'), lagiEnd: 79.32};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.68, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.03, p[2]];
/** the frames on which the hands change (sfx.ts) and the bones land */
export const UBAH_L = T.berubah + 0.02, UBAH_R = T.jadi + 0.02, NORMAL = T.baik + 0.02;
export const JATUH = [14.32, 15.78, 16.92, 17.2, 17.48];
export const ANGKAT_K = 36.42, BALIK = T.tulisannya - 0.06, ANGKAT_T = 76.95;
const TEMPO = 0.36;
/** the pen point on a page: writing progress k over 4 rows of the two pages; fast = scribbling back and forth */
const FIST: [number, number] = [0.036, 0.068];
function pen(page: V3, writer: 1 | -1, t: number, fast: boolean): V3 {
  const u = fast ? Math.abs(((t * 1.9) % 2) - 1) : (t * 0.3) % 1, row = fast ? Math.floor(t * 0.95) % 3 : Math.floor(t * 0.3) % 3, x = (-0.1 + 0.2 * u) * writer, z = (-0.028 + row * 0.024) * writer;
  return [page[0] + x + 0.006 * Math.sin(t * (fast ? 60 : 16)), page[1] + 0.012 + (fast ? 0.004 * Math.abs(Math.sin(t * 47)) : 0.0025 * Math.abs(Math.sin(t * 13))), page[2] + z + (fast ? 0.007 : 0.004) * Math.sin(t * (fast ? 43 : 11))]; }

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: CekerFx = {hal: null, pensil: null, cepat: null, tulang: 0, lempar: [], isi: 4, angka: [], bulu: [], puf: [], ayam: null, balon: null, kilau: null, uap: [], besar: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const walker = (who: string, a: number, b: number, pts: V3[], list: Act, o: Partial<PersonP> = {}) => {
    const n = pts.length, path = pts.map((q, i) => [F(a + (b - a) * i / (n - 1)), q[0], q[2]] as [number, number, number]), [x, z] = pathAt(path, f), on = f >= F(a) && f <= F(b), pre = list.filter(([g]) => g <= F(a)), post = list.filter(([g]) => g <= F(b));
    const L: Act = [...list.filter(([g]) => g < F(a) || g > F(b)), [F(a), 'walk', pre.length ? pre[pre.length - 1][2] : 'happy'], [F(b), post.length ? post[post.length - 1][1] : 'idle', post.length ? post[post.length - 1][2] : 'happy']]; L.sort((p, q) => p[0] - q[0]);
    add(who, [x, 0, z], L, on ? {...o, view: undefined, dir: undefined} : o); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a));

  if (sh === 'thumb') {
    const u: V3 = DP(0.0, 0.2, -1.12);
    add('udincs', u, [[-20, 'gigitB', 'shock']], {sit: true, gaze: 'cam', sweat: true, held: {R: 'ceker'}, seed: 2, view: 'front', dir: 1});
    add('emak', DP(-0.33, 0, -1.86), [[-20, 'ears', 'shock']], {gaze: kidF(u), seed: 6, view: 'front'});
    fx.besar = {p: DP(0.245, 0.76, -0.78), w: 0.38, rz: -0.1}; fx.tulang = 5; fx.isi = 4;
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const SHOW = T.nanti - 0.12, show = t > SHOW;
    add('bocahceker', LEG_BOCAH, [[-20, 'gigit', 'grin'], [F(T.jangan + 0.3), 'gigit', 'surprised'], [F(T.makan), 'gigit', 'smirk'], [F(SHOW), 'pegangBuku', 'surprised'], [F(T.nanti + 0.45), 'pegangBuku', 'shock']],
      {sit: true, seed: 3, view: 'front', dir: 1, held: show ? {L: 'bukuCakar'} : {R: 'ceker'}, gaze: t < T.jangan ? 'cam' : show ? 'cam' : adultF(LEG_MBAH), sweat: t > T.nanti + 0.5});
    add('mbahceker', LEG_MBAH, [[-20, 'idle', 'neutral'], [F(0.5), 'talk', 'neutral'], [F(T.jangan - 0.05), 'point', 'angry'], [F(T.nanti - 0.1), 'idle', 'worried'], [F(T.jelek + 0.1), 'geleng', 'sad']], {gaze: kidF(LEG_BOCAH), aim: true, seed: 6, view: 'front'});
    if (!show) fx.hal = {p: HALAMAN_T, kind: 'bukuPolos', k: 0, writer: -1};
    fx.ayam = {p: LEG_AYAM, pose: t < T.nanti ? 0 : [1, 2][Math.floor((t - T.nanti) * 5) % 2], s: 0.46, flip: true};
  } else if (sh === 'malam') {
    // ================= that night, the dining table, one take =================
    fx.uap = [{p: [PANCI[0], TOP + PH + 0.08, PANCI[2]], s: 1, id: 'panci'}]; const n = JATUH.filter((q) => t >= q).length; fx.tulang = n; fx.isi = t > 30.3 ? 0 : t < 10.3 ? 4 : Math.max(1, 3 - n);
    const mouth: V3 = [UDIN_M[0] + 0.05, UDIN_M[1] + 0.62, UDIN_M[2] + 0.1]; for (const q of JATUH) { const k = (t - (q - TEMPO)) / TEMPO; if (k > 0 && k < 1) fx.lempar.push({k, from: mouth}); }
    for (const [a, b, s] of [[T.satu + 0.05, 14.65, '1'], [T.dua + 0.05, 16.12, '2'], [T.lima + 0.02, 18.15, '5']] as [number, number, string][]) if (t > a && t < b) fx.angka.push({p: DP(0.76, 1.12, -1.55), w: s, k: k01(a, b)});
    const eat = (t > 10.55 && t < 19.4) || t > 30.62, uActs: Act = [[0, 'idle', 'happy'], [F(8.7), 'bounce', 'happy'], [F(9.6), 'idle', 'grin'], [F(10.15), 'give', 'grin'], [F(10.5), 'gigit', 'grin'], [F(T.satu), 'gigit', 'happy'], [F(T.lima), 'gigit', 'grin'], [F(18.0), 'idle', 'fake'], [F(T.emak2 + 0.4), 'idle', 'neutral'], [F(T.nanti2), 'idle', 'smirk'], [F(T.tawa1 - 0.08), 'laugh', 'grin'],
      [F(T.ah - 0.05), 'shrug', 'smug'], [F(T.ceker5 - 0.1), 'perut', 'happy'], [F(T.bukan - 0.05), 'lihatTangan', 'grin'], [F(30.25), 'give', 'smug'], [F(30.58), 'gigit', 'smug']];
    add('udincs', UDIN_M, uActs, {sit: true, seed: 2, view: 'front', dir: 1, held: eat ? {R: 'ceker'} : undefined, gaze: t < 10.1 ? face(PANCI, 0.8) : t < 10.5 ? MANGKUK : t < T.emak2 ? 'cam' : t < T.tawa1 ? adultF(EMAK_M) : t < T.ah ? 'cam' : t < T.ceker5 ? adultF(EMAK_M) : 'cam',
      talk: says(t, T.ah, T.tanganEnd)});
    const eActs: Act = [[0, 'adukPanci', 'happy'], [F(T.udin), 'adukPanci', 'happy'], [F(T.satu + 0.4), 'idle', 'happy'], [F(T.dua + 0.3), 'idle', 'surprised'], [F(T.lima + 0.3), 'ears', 'shock'], [F(T.emak2 - 0.1), 'geleng', 'worried'], [F(T.sudah - 0.05), 'talk', 'neutral'], [F(T.nanti2 - 0.05), 'talk', 'worried'], [F(T.seperti), 'present', 'worried'], [F(T.tegurEnd + 0.15), 'idle', 'neutral'], [F(T.ah + 0.4), 'geleng', 'sad'], [F(T.bukan + 0.2), 'idle', 'fake'], [F(30.7), 'geleng', 'tired']];
    add('emak', EMAK_M, eActs, {seed: 6, view: 'front', dir: 1, held: t < T.satu + 0.4 ? {R: 'sendoksayur'} : undefined, gaze: t < T.emak ? face(PANCI, 0.75) : t < T.sop ? 'cam' : t < T.udin ? face(PANCI, 0.75) : kidF(UDIN_M), talk: says(t, T.sudah, T.tegurEnd)});
    if (t > T.seperti - 0.15 && t < T.tegurEnd + 0.35) fx.balon = {p: DP(-0.02, 1.62, -1.75), kind: 'cakar', k: k01(T.seperti - 0.15, T.tegurEnd + 0.35), s: 0.7};
  } else if (sh === 'kelas') {
    // ================= the next day in class, one take =================
    const own = t >= ANGKAT_K && t < T.udin3 - 0.12, guru = t >= T.melihat - 0.3 && t < T.tulisan - 0.25, latih = t >= T.kalau - 0.35 && t < T.mungkin - 0.3, latih2 = t >= T.tapi - 0.1 && t < T.itu - 0.1, fast = t < 36.2, write = fast || latih || latih2;
    if (!own && !guru) fx.hal = {p: HALAMAN_K, writer: 1, ...(t < T.bu2 + 3 ? {kind: 'bukuCakar', k: t < 36.2 ? 0.12 + 0.88 * k01(31.6, 36.0) : 1} : {kind: 'bukuLatih', k: 0.75 * k01(T.kalau, T.mungkin - 0.3) + 0.25 * k01(T.tapi, T.itu)})};
    let reach: PersonP['reach']; if (write) { const q = pen(HALAMAN_K, 1, t, fast); fx.pensil = {p: q, flip: false}; reach = {p: [q[0] - FIST[0], q[1] + FIST[1], q[2]]}; if (fast && t > 32.6 && t < 34.75) fx.cepat = [HALAMAN_K[0], HALAMAN_K[1] + 0.07, HALAMAN_K[2] - 0.05]; }
    const uActs: Act = [[0, 'tulis', 'smirk'], [F(T.menulis), 'tulis', 'grin'], [F(T.supaya), 'tulis', 'grin'], [F(ANGKAT_K - 0.1), 'pegangBuku', 'happy'], [F(37.1), 'pegangBuku', 'neutral'], [F(T.gasp - 0.03), 'pegangBuku', 'shock'], [F(T.udin3 - 0.12), 'lihatTangan', 'worried'], [F(T.rasanya + 0.2), 'lihatTangan', 'surprised'], [F(UBAH_L), 'lihatTangan', 'shock'],
      [F(T.tolong - 0.1), 'kepak', 'shock'], [F(T.ayamEnd + 0.25), 'lihatTangan', 'worried'], [F(NORMAL + 0.05), 'lihatTangan', 'surprised'], [F(T.dinEnd - 0.25), 'lihatTangan', 'happy'], [F(T.kamu - 0.02), 'idle', 'fake'], [F(54.9), 'garuk', 'fake'], [F(T.cekertidak - 0.1), 'perut', 'surprised'], [F(57.6), 'perut', 'happy'], [F(T.jelekEnd + 0.1), 'idle', 'happy'],
      [F(T.kalau - 0.35), 'tulis', 'happy'], [F(T.mungkin - 0.3), 'idle', 'happy'], [F(T.mungkin + 0.9), 'shrug', 'smug'], [F(T.tapi - 0.12), 'tulis', 'happy'], [F(T.itu - 0.1), 'hormat', 'proud'], [F(70.6), 'idle', 'grin']];
    const cL = sm((t - UBAH_L) / 0.2) * (1 - sm((t - NORMAL) / 0.12)), cR = sm((t - UBAH_R) / 0.2) * (1 - sm((t - NORMAL) / 0.12)), jg = sm((t - T.ayam + 0.1) / 0.2) * (1 - sm((t - NORMAL) / 0.12));
    add('udincssd', UDIN_K, uActs, {sit: true, seed: 2, view: 'front', dir: 1, pace: fast ? 2.4 : 0.8, reach, held: own ? {L: t < BALIK ? 'bukuSampul' : 'bukuCakar'} : undefined, ceker: [cL, cR], jengger: jg, sweat: t > T.gasp && t < NORMAL + 0.3,
      ...(t > T.udin3 - 0.12 && t < T.tolong - 0.1 ? {} : {gaze: t < T.supaya ? face(HALAMAN_K, 0.4) : t < 36.2 ? [UDIN_K[0] - 0.7, 1.2, UDIN_K[2]] as V3 : t < 37.0 ? [UDIN_K[0], 0.5, -1.2] as V3 : t < T.udin3 ? 'cam' as const : t < T.tanganku ? adultF(GURU_UDIN) : t < T.ayamEnd + 0.2 ? 'cam' as const : t < NORMAL ? adultF(GURU_UDIN) : t < T.kamu ? 'cam' as const : t < T.cekertidak ? adultF(GURU_UDIN) : t < T.jelekEnd ? 'cam' as const : t < T.kalau - 0.35 ? adultF(GURU_UDIN) : t < T.mungkin - 0.3 ? face(HALAMAN_K, 0.4) : t < T.tapi - 0.1 ? 'cam' as const : t < T.itu - 0.1 ? face(HALAMAN_K, 0.4) : 'cam' as const}),
      talk: says(t, T.tolong, T.ayamEnd)});
    // Bu Guru strolls at the back of the aisle, then comes to his desk
    const gActs: Act = [[0, 'idle', 'happy'], [F(T.tolong + 0.2), 'idle', 'surprised'], [F(48.95), 'idle', 'surprised'], [F(T.melihat - 0.35), 'pegangBuku', 'surprised'], [F(T.tertawa - 0.35), 'tawaB', 'grin'], [F(T.tanganmu - 0.05), 'jelasB', 'happy'], [F(T.kamu), 'jelasB', 'smirk'], [F(T.cekertidak - 0.05), 'jelasB', 'happy'], [F(T.tulisan - 0.25), 'give', 'happy'], [F(T.kalau - 0.1), 'idle', 'happy'], [F(62.6), 'talk', 'happy'], [F(T.latihEnd + 0.2), 'idle', 'happy'], [F(T.mungkin + 0.4), 'shrug', 'smirk'], [F(T.tapi), 'idle', 'happy'], [F(T.tetap), 'proud', 'proud']];
    walker('buguru', 46.55, 48.85, [[0.1, 0, 2.55], [0.12, 0, 0.9], GURU_UDIN], gActs, {seed: 5, pace: 1.9, view: 'front', dir: 1, held: guru ? {L: t < T.tertawa - 0.6 ? 'bukuSampul' : 'bukuCakar'} : undefined,
      gaze: t < 48.8 ? kidF(UDIN_K) : t < T.tertawa - 0.5 ? [GURU_UDIN[0], 0.55, GURU_UDIN[2] - 0.5] : t < T.tanganmu ? 'cam' : t < T.kalau ? kidF(UDIN_K) : t < T.mungkin ? face(HALAMAN_K, 0.4) : t < T.tapi ? 'cam' : t < T.itu ? kidF(UDIN_K) : 'cam', talk: says(t, T.tanganmu, T.latihEnd)});
    // the class: writing; heads turn at the scream; some laugh; back to work, a smile at the end
    TEMAN.forEach((who, i) => { const near = who === 'murid1' || who === 'murid4' || who === 'murid5', d = i * 0.09;
      const L: Act = [[0, 'tulis', i % 3 ? 'neutral' : 'happy'], [F(T.tolong + 0.15 + d), near ? 'point' : 'idle', 'shock'], [F(T.tanganku + 0.1 + d), i % 3 === 0 ? 'point' : i % 3 === 1 ? 'laugh' : 'ears', i % 3 === 2 ? 'shock' : 'grin'], [F(T.bu2 + 0.4 + d), 'idle', 'grin'], [F(T.kamu + d), 'tulis', 'happy'], [F(T.itu + d), 'idle', 'happy']];
      const busy = t < T.tolong + 0.15 + d || (t > T.kamu + d && t < T.itu + d); add(who, SEAT[who], L, {sit: true, seed: 11 + i * 3, view: 'front', bg: true, held: busy ? {R: 'pensil'} : undefined, gaze: busy ? face([SEAT[who][0], 0, SEAT[who][2] - 0.34], 0.4) : t < T.itu ? kidF(UDIN_K) : 'cam'}); });
    const hL: V3 = [UDIN_K[0] + 0.25, 0.66, UDIN_K[2] - 0.05], hR: V3 = [UDIN_K[0] - 0.25, 0.66, UDIN_K[2] - 0.05];
    for (const [a, p] of [[UBAH_L - 0.08, hL], [UBAH_R - 0.08, hR], [NORMAL - 0.06, hL], [NORMAL - 0.03, hR]] as [number, V3][]) { const k = (t - a) / 0.5; if (k > 0 && k < 1) fx.puf.push({p, k, s: 0.3}); }
    for (const a of [UBAH_R + 0.05, T.tolong + 0.1, T.tanganku + 0.1, T.ayam]) { const k = (t - a) / 1.5; if (k > 0 && k < 1) fx.bulu.push({p: [UDIN_K[0], 0.72, UDIN_K[2] - 0.12], k}); }
    const bal = (a: number, b: number, kind: BalonK, p: V3, s = 0.62) => { if (t > a && t < b) fx.balon = {p, kind, k: k01(a, b), s}; };
    bal(T.supaya - 0.1, 36.25, 'main', [UDIN_K[0] - 0.5, 1.3, UDIN_K[2] + 0.1]); bal(T.cekertidak + 0.1, T.jelekEnd + 0.3, 'perut', [UDIN_K[0] - 0.5, 1.28, UDIN_K[2] + 0.1]); bal(T.tulisan, T.kalau + 0.05, 'rapi', [UDIN_K[0] - 0.5, 1.28, UDIN_K[2] + 0.1]);
  } else if (sh === 'sore') {
    // ================= from then on: every afternoon on the teras =================
    const up = t >= ANGKAT_T, write = t < 76.75;
    if (!up) fx.hal = {p: HALAMAN_T, kind: 'bukuRapi', k: 0.1 + 0.9 * k01(71.8, 76.6), writer: -1};
    let reach: PersonP['reach']; if (write) { const q = pen(HALAMAN_T, -1, t, false); fx.pensil = {p: q, flip: false}; reach = {p: [q[0] + FIST[0], q[1] + FIST[1], q[2]]}; }
    add('udincs', UDIN_T, [[0, 'tulis', 'happy'], [F(T.dan), 'tulis', 'proud'], [F(ANGKAT_T - 0.12), 'pegangBuku', 'proud'], [F(T.emakE - 0.03), 'pegangBuku', 'grin']], {sit: true, seed: 2, view: 'front', dir: 1, pace: 0.8, reach, held: up ? {L: 'bukuRapi'} : undefined, gaze: write ? face(HALAMAN_T, 0.4) : t < T.minta ? adultF(EMAK_T) : 'cam', talk: says(t, T.emakE, T.lagiEnd)});
    walker('emak', 72.6, 74.7, [EMAK_PINTU, TP(1.2, 0, -0.75), EMAK_T], [[0, 'idle', 'happy'], [F(74.7), 'hidang', 'happy'], [F(T.emakE + 0.25), 'hidang', 'surprised'], [F(T.minta + 0.3), 'hidang', 'grin']], {seed: 6, pace: 1.5, view: 'front', dir: 1, held: {L: 'mangkukceker'}, gaze: t < T.emakE ? kidF(UDIN_T) : t < T.minta + 0.5 ? kidF(UDIN_T) : 'cam'});
    { const e = P[P.length - 1]; if (e.act === 'walk') { e.act = 'bawaMangkuk'; e.view = 'front'; e.dir = 1; } if (e.from) e.from = {...e.from, act: e.act === 'hidang' ? 'hidang' : 'bawaMangkuk'}; }   // the bowl stays in both hands while Emak walks
    if (up) fx.kilau = {p: [UDIN_T[0] + 0.12, 0.56, UDIN_T[2] + 0.06], k: sm((t - ANGKAT_T - 0.1) / 0.3)};
    fx.ayam = {p: TP(-1.75, 0, 0.75), pose: Math.floor(t * 1.5) % 5 === 3 ? 1 : 0, s: 0.42, flip: true};
    if (t > 74.7) fx.uap = [{p: [EMAK_T[0] - 0.02, 0.82, EMAK_T[2] + 0.05], s: 0.55, id: 'mangkuk'}];
  }
  void HAL_W; void HAL_D; void TULANG;
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
