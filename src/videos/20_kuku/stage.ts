// STAGE - "Jangan Menggigit Kuku, Nanti Umurnya Pendek". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, a teras: a girl bites her nails, an old woman wags her finger - "jangan
// menggigit kuku" - and an hourglass pops over the girl and runs out: "nanti umurnya pendek") -> balai (that morning, the balai desa:
// Dewi and Nenek sit on the pendopo's edge with the other children, waiting for the colouring contest results; Dewi is nervous and
// bites her nails, one finger, two, three; Nenek warns her gently; Dewi laughs it off) -> kamar (that night, Dewi asleep in bed, the
// dream glow comes) -> mimpi (her birthday dream: the cake's candles vanish one by one; "Tidak! Lilinku jangan diambil!") -> bangun (she
// bolts up and hides her hands under the pillow) -> pagi (the next morning, the teras: she runs to Nenek; Nenek laughs, explains the
// germs under nails, the sore belly, the broken nails) -> siang (midday, the balai desa: Dewi's name is called, second place; she takes
// the trophy and lifts it with neat fingers; she shows Nenek her clean hands) -> akhir (from then on, another contest, sore: nervous,
// she squeezes the hem of her dress instead). Myth framing: "kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {NENEK_KURSI, DEWI_PINTU, DEWI_NENEK, LEG_GADIS, LEG_NENEK, DEWI_TIDUR, DEWI_DUDUK, DX, DEWI_PESTA, TAMU, LILIN, N_LILIN, CAKE,
  BX, DEWI_DUDUK_B, NENEK_DUDUK_B, PENONTON, PAKRT, EASEL, DEWI_BERDIRI, DEWI_JUARA, DEWI_ANTRE, ANTRE, MEJA_JURI, BANTAL_PANGKU} from './kukuData';
export {TOTAL, shotAt};

export type KukuFx = {angka: {n: string; k: number}[]; jam: {p: V3; k: number; pop: number} | null; lilin: number[]; puff: {p: V3; k: number}[];
  kuman: {p: V3; k: number} | null; bubble: {kind: 'perut' | 'rusak'; k: number} | null; bantal: number; selimut: number; kilau: {p: V3; k: number} | null;
  lamp: boolean; mimpi: number; banner: 'mewarnai' | 'puisi'; sky: 'siang' | 'sore'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: KukuFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {jangan0: 2.23, kuku0: 3.47, nanti0: 4.63, pendek0: 6.08,
  pagiB: 7.5, dewi: 8.62, pengumuman: 9.49, lomba: 10.04, dewi2: 12.37, gugup: 12.92, tanpa: 14.43, ia: 15.6, kukunya: 16.1, satu: 17.11, dua: 18.44, tiga: 19.63,
  nenek: 21.22, jangan: 22.74, nduk: 23.75, nanti: 24.42, tegurEnd: 25.95, tawa: 26.52, ah: 27.12, masa: 28.46, ahEnd: 30.53,
  malam: 31.83, mimpi0: 33.02, ultah: 34.22, gasp: 35.63, tapi: 36.18, hilang: 37.23, tidak: 38.88, lilinku: 39.81, mimpiEnd: 41.1,
  bangun: 41.76, sembunyi: 42.61, bantal: 43.96, pagi: 44.9, lari: 45.6, nek: 46.88, umurku: 47.3, kanEnd: 48.38, tertawa: 48.92, tawa2: 50.09, masih: 50.71, mimpiE: 53.19,
  tapi2: 54.37, bawah: 55.24, kuku2: 55.52, kuman: 56.04, kalau: 56.85, kumannya: 57.79, mulut: 58.49, sakit: 59.49, kukunya2: 60.36, rusak: 61.15, pagiEnd: 61.59,
  siang: 62.3, nama: 63.25, dipanggil: 63.75, juara: 64.72, dua2: 65.23, mengangkat: 66.1, jari: 67.33, rapi: 67.84, mungkin: 68.95, mitos: 69.7, tapi3: 70.45, kebersihan: 71.06,
  itu3: 72.48, penting: 72.86, sejak: 74.5, kalau3: 75.4, gugup3: 75.76, dewi4: 76.41, menggigit: 76.82, lagi: 77.5, meremas: 78.3, ujung: 78.75, end: 80.6};
/** candle i vanishes at this time (satu per satu) */
export const LILIN_T = Array.from({length: N_LILIN}, (_, i) => 36.45 + i * 0.36);

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
/** a seated kid's head centre (hips ~0.5 x scale, head ~1.2 x scale above the seat line) */
export const kidHead = (p: V3, sc: number): V3 => [p[0], p[1] + 1.19 * sc, p[2]];
const DEWI_F = kidHead(DEWI_DUDUK_B, 0.64), NENEK_F: V3 = [NENEK_DUDUK_B[0], NENEK_DUDUK_B[1] + 1.05, NENEK_DUDUK_B[2]];
const PAKRT_F: V3 = [PAKRT[0], 1.45, PAKRT[2]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: KukuFx = {angka: [], jam: null, lilin: [], puff: [], kuman: null, bubble: null, bantal: 0, selimut: 0, kilau: null, lamp: false, mimpi: 0, banner: 'mewarnai', sky: 'siang'};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path] (as 17_biji): the act list gets a 'walk' at each leg's start, and its own act at the leg's end */
  const mover = (who: string, legs: [number, number, [number, number, number][]][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr, y = 0) => {
    const path: [number, number, number][] = []; for (const [, , pts] of legs) for (const k of pts) path.push(k);
    const [x, z] = pathAt(path, f);
    const inLeg = (fr: number) => legs.some(([a, b]) => fr >= a && fr < b);
    const at = (fr: number) => { const c = list.filter(([g]) => g <= fr); return c.length ? c[c.length - 1] : [0, 'idle', 'neutral'] as Act[number]; };
    const L: Act = list.filter(([fr]) => !inLeg(fr));
    for (const [a, b] of legs) { const pre = at(a), post = at(b); L.push([a, 'walk', (wexpr ?? pre[2]) as Expr], [b, post[1] === 'walk' ? 'idle' : post[1], post[2]]); }
    L.sort((p, q) => p[0] - q[0]);
    const walking = legs.some(([a, b]) => f >= a && f <= b);
    add(who, [x, y, z], L, walking ? {...o, talk: false} : o);
  };
  const leg = (a: number, b: number, from: V3, to: V3, via?: V3): [number, number, [number, number, number][]] =>
    [F(a), F(b), via ? [[F(a), from[0], from[2]], [F((a + b) / 2), via[0], via[2]], [F(b), to[0], to[2]]] : [[F(a), from[0], from[2]], [F(b), to[0], to[2]]]];
  /** the other children and parents on the pendopo's edge (siang: they clap for Dewi) */
  const penonton = (clap: [number, number] | null, gz: V3) => PENONTON.forEach(([who, p], i) => {
    const kid = !/^ibu/.test(who), L: Act = [[0, 'idle', i % 2 ? 'happy' : 'neutral']];
    if (clap) L.push([F(clap[0] + 0.1 * i), 'cheer', 'happy'], [F(clap[1] + 0.12 * i), 'idle', 'happy']);
    else if (i === 2) L.push([F(16.0), 'talk', 'happy'], [F(18.2), 'idle', 'happy']);
    add(who, p, L, {sit: true, seed: 10 + i, gaze: clap && t > clap[0] ? gz : i % 3 === 0 ? 'cam' : gz, ...(kid ? {} : {})});
  });

  if (sh === 'thumb') {
    // the thumbnail: Dewi on the pendopo's edge biting her nails, shocked and sweating; an hourglass over her runs out ("umur pendek");
    // Nenek beside her points, shocked; the banner behind
    add('dewi', DEWI_DUDUK_B, [[-20, 'kuku', 'worried']], {sit: true, gaze: 'cam', sweat: true, seed: 2});
    add('nenekdewi', [DEWI_DUDUK_B[0] + 0.62, NENEK_DUDUK_B[1], NENEK_DUDUK_B[2]], [[-20, 'point', 'surprised']], {sit: true, aim: true, gaze: [DEWI_F[0], DEWI_F[1] - 0.1, DEWI_F[2]], seed: 6});
    fx.jam = {p: [DEWI_F[0] + 0.12, DEWI_F[1] + 0.46, DEWI_F[2] + 0.05], k: 0.82, pop: 1};
  } else if (sh === 'legenda') {
    // sepia: a girl on a teras edge bites her nails; an old woman comes up the yard and wags her finger; the hourglass runs out
    extra.push('sepia');
    add('lala', LEG_GADIS, [[0, 'kuku', 'neutral'], [F(T.nanti0 - 0.1), 'idle', 'surprised'], [F(T.nanti0 + 0.9), 'idle', 'shock']],
      {sit: true, gaze: t < T.jangan0 ? 'cam' : t < T.nanti0 ? face(LEG_NENEK, 1.35) : 'cam', sweat: t > T.nanti0 + 0.9, seed: 3});
    mover('nenek', [leg(0, 1.8, [LEG_NENEK[0] + 1.5, 0, LEG_NENEK[2] + 0.9], LEG_NENEK)], [[0, 'idle', 'neutral'], [F(T.jangan0), 'point', 'angry'], [F(T.nanti0 + 0.6), 'idle', 'smirk']],
      {gaze: kidHead(LEG_GADIS, 0.6), aim: true, pace: 1.2, view: 'front'}, 'neutral');
    const pop = cl((t - T.nanti0) / 0.35);
    fx.jam = pop > 0 ? {p: [LEG_GADIS[0] - 0.45, LEG_GADIS[1] + 1.15, LEG_GADIS[2] + 0.05], k: sm((t - T.nanti0 - 0.3) / 1.8), pop} : null;
  } else if (sh === 'balai' || sh === 'siang' || sh === 'akhir') {
    fx.banner = sh === 'akhir' ? 'puisi' : 'mewarnai'; fx.sky = sh === 'akhir' ? 'sore' : 'siang';
    if (sh === 'balai') {
      // ---- that morning: waiting for the results; Dewi nervous, bites her nails (1, 2, 3 fingers); Nenek warns; Dewi laughs it off ----
      const dActs: Act = [[0, 'idle', 'neutral'], [F(T.dewi2), 'squirm', 'worried'], [F(T.ia), 'kuku', 'worried'], [F(T.jangan), 'idle', 'surprised'], [F(T.tawa), 'laugh', 'grin'],
        [F(T.ah), 'talk', 'smug'], [F(T.masa), 'shrug', 'smug'], [F(T.ahEnd + 0.2), 'kuku', 'neutral']];
      add('dewi', DEWI_DUDUK_B, dActs, {sit: true, seed: 2, talk: says(t, T.ah, T.ahEnd),
        gaze: t < T.dewi2 ? PAKRT_F : t < T.ia ? PAKRT_F : t < T.jangan ? 'cam' : t < T.ahEnd ? NENEK_F : PAKRT_F});
      const nActs: Act = [[0, 'idle', 'happy'], [F(T.dewi2), 'idle', 'neutral'], [F(T.satu), 'idle', 'worried'], [F(T.jangan), 'talk', 'neutral'], [F(T.nduk), 'point', 'neutral'],
        [F(T.nanti), 'talk', 'worried'], [F(T.tawa), 'idle', 'surprised'], [F(T.masa + 0.3), 'geleng', 'sad'], [F(T.ahEnd + 0.4), 'idle', 'neutral']];
      add('nenekdewi', NENEK_DUDUK_B, nActs, {sit: true, seed: 6, aim: true, talk: says(t, T.jangan, T.tegurEnd), gaze: t < T.satu ? PAKRT_F : [DEWI_F[0], DEWI_F[1] - 0.05, DEWI_F[2]]});
      fx.angka = [T.satu, T.dua, T.tiga].map((s, i) => ({n: String(i + 1), k: (t - s) / 1.25}));
      penonton(null, PAKRT_F);
      add('pakrt', PAKRT, [[0, 'think', 'neutral'], [F(14.0), 'idle', 'neutral'], [F(18.5), 'think', 'smirk'], [F(25.0), 'idle', 'happy']], {seed: 8, gaze: [MEJA_JURI.x + 0.5, 0.8, MEJA_JURI.z]});
      add('guru', [EASEL[0] - 0.2, 0, EASEL[2] + 0.8], [[0, 'idle', 'neutral'], [F(10.5), 'think', 'neutral'], [F(20.5), 'idle', 'happy']], {seed: 9, gaze: [EASEL[0], 1.1, EASEL[2]]});
    } else if (sh === 'siang') {
      // ---- midday: Pak RT calls Dewi - second place! She walks to the table, takes the trophy, lifts it with neat fingers ----
      const dActs: Act = [[0, 'idle', 'worried'], [F(T.dipanggil), 'idle', 'surprised'], [F(T.juara), 'cheer', 'happy'], [F(T.dua2 + 0.2), 'idle', 'happy'],
        [F(T.mengangkat - 0.1), 'idle', 'happy'], [F(T.mengangkat + 0.25), 'angkat', 'proud'], [F(T.mungkin + 0.1), 'idle', 'happy'], [F(T.kebersihan), 'lookHand', 'happy'], [F(T.penting + 0.2), 'idle', 'happy']];
      const R0 = T.juara + 0.25, R1 = R0 + 0.35;
      if (t < R0) add('dewi', DEWI_DUDUK_B, dActs, {sit: true, seed: 2, gaze: t < T.dipanggil ? PAKRT_F : t < T.juara ? 'cam' : NENEK_F});
      else if (t < R1) { const k = sm((t - R0) / (R1 - R0)); add('dewi', lerp3(DEWI_DUDUK_B, DEWI_BERDIRI, k), dActs, {sit: k < 0.5, seed: 2, view: 'front', gaze: PAKRT_F}); }
      else {
        const PULANG: V3 = [BX - 0.2, 0, 1.25];
        mover('dewi', [leg(R1, T.mengangkat - 0.15, DEWI_BERDIRI, DEWI_JUARA), leg(T.mungkin + 0.15, T.tapi3 - 0.05, DEWI_JUARA, PULANG)], dActs,
          {seed: 2, pace: 2.2, view: t < T.mengangkat - 0.15 || (t > T.mungkin + 0.15 && t < T.tapi3) ? 'front' : undefined, held: t > T.mengangkat - 0.05 ? {R: 'piala'} : undefined,
            gaze: t < T.mengangkat ? PAKRT_F : t < T.mungkin ? 'cam' : t < T.tapi3 ? NENEK_F : t < T.penting ? 'cam' : NENEK_F}, 'happy');
        if (t > T.rapi - 0.3 && t < T.mungkin) fx.kilau = {p: [DEWI_JUARA[0] + 0.28, 1.25, DEWI_JUARA[2]], k: sm((t - T.rapi + 0.3) / 0.4)};
        if (t > T.kebersihan && t < T.penting + 0.4) fx.kilau = {p: [PULANG[0] + 0.3, 0.92, PULANG[2]], k: sm((t - T.kebersihan) / 0.4)};
      }
      const nActs: Act = [[0, 'idle', 'neutral'], [F(T.dipanggil), 'idle', 'surprised'], [F(T.juara + 0.1), 'cheer', 'happy'], [F(T.rapi), 'idle', 'proud'], [F(T.tapi3), 'idle', 'happy'],
        [F(T.itu3), 'elusKepala', 'happy'], [F(T.penting + 0.9), 'idle', 'happy']];
      add('nenekdewi', NENEK_DUDUK_B, nActs, {sit: true, seed: 6, gaze: t < T.juara ? PAKRT_F : t < T.mungkin ? [DEWI_JUARA[0], 1.0, DEWI_JUARA[2]] : [BX - 0.2, 0.9, 1.25]});
      penonton([T.juara, T.rapi], [DEWI_JUARA[0], 1.0, DEWI_JUARA[2]]);
      add('pakrt', PAKRT, [[0, 'idle', 'neutral'], [F(T.nama - 0.2), 'present', 'happy'], [F(T.dua2 + 0.4), 'idle', 'happy'], [F(T.mengangkat - 0.5), 'give', 'happy'], [F(T.mengangkat + 0.3), 'cheer', 'happy'], [F(T.mungkin), 'idle', 'happy']],
        {seed: 8, held: t < T.mengangkat - 0.05 && t > T.mengangkat - 0.6 ? {R: 'piala'} : undefined, gaze: t < T.juara ? 'cam' : [DEWI_JUARA[0], 1.0, DEWI_JUARA[2]]});
      add('guru', [EASEL[0] - 0.2, 0, EASEL[2] + 0.8], [[0, 'idle', 'happy'], [F(T.juara + 0.2), 'cheer', 'happy'], [F(T.rapi), 'idle', 'happy']], {seed: 9, gaze: [DEWI_JUARA[0], 1.0, DEWI_JUARA[2]]});
    } else {
      // ---- from then on (another contest, sore): nervous, Dewi squeezes the hem of her dress; her hand starts up, she stops it; Nenek thumbs up ----
      const dActs: Act = [[0, 'idle', 'worried'], [F(T.kalau3), 'remas', 'worried'], [F(T.menggigit - 0.2), 'kuku', 'surprised'], [F(T.menggigit + 0.1), 'idle', 'surprised'],
        [F(T.lagi), 'remas', 'happy'], [F(T.meremas + 0.6), 'remas', 'proud']];
      add('dewi', DEWI_ANTRE, dActs, {seed: 2, gaze: t < T.dewi4 ? [MEJA_JURI.x, 1.2, MEJA_JURI.z] : t < T.meremas ? 'cam' : NENEK_F});
      add('nenekdewi', NENEK_DUDUK_B, [[0, 'idle', 'happy'], [F(T.lagi), 'proud', 'proud'], [F(T.ujung), 'idle', 'happy']], {sit: true, seed: 6, gaze: [DEWI_ANTRE[0], 0.95, DEWI_ANTRE[2]]});
      ANTRE.forEach(([who, p], i) => add(who, p, [[0, 'idle', i ? 'neutral' : 'happy'], [F(76.0 + i), 'talk', 'happy'], [F(77.4 + i), 'idle', 'happy']], {seed: 20 + i, gaze: i ? [p[0] - 0.7, 0.95, p[2]] : [MEJA_JURI.x, 1.2, MEJA_JURI.z]}));
      add('bima', [MEJA_JURI.x - 0.9, 0, MEJA_JURI.z + 0.65], [[0, 'hold', 'happy'], [F(76.5), 'present', 'grin'], [F(78.2), 'hold', 'happy']], {seed: 24, held: t < 76.5 || t > 78.2 ? {R: 'kertas'} : undefined, gaze: 'cam'});
      add('pakrt', [MEJA_JURI.x + 0.2, 0, 1.45], [[0, 'idle', 'happy']], {seed: 8, gaze: [MEJA_JURI.x - 0.9, 1.0, MEJA_JURI.z + 0.65]});
      add('sari', PENONTON[0][1], [[0, 'idle', 'happy']], {sit: true, seed: 10, gaze: [MEJA_JURI.x - 0.9, 1.0, MEJA_JURI.z + 0.65]});
      add('ibu2', PENONTON[4][1], [[0, 'idle', 'happy']], {sit: true, seed: 14, gaze: [MEJA_JURI.x - 0.9, 1.0, MEJA_JURI.z + 0.65]});
    }
  } else if (sh === 'kamar' || sh === 'bangun') {
    // ---- that night: asleep, the dream glow; then she bolts up and hides her hands under the pillow ----
    fx.lamp = true;
    if (sh === 'kamar') {
      add('dewipj', DEWI_TIDUR, [[0, 'idle', 'closed']], {roll: Math.PI / 2, lift: 0.17, view: 'front', gaze: 'cam', seed: 2});
      fx.selimut = 1; fx.mimpi = sm((t - T.mimpi0) / 0.9);
    } else {
      const up = sm((t - T.bangun) / 0.45);
      const p = lerp3(DEWI_TIDUR, DEWI_DUDUK, up);
      if (up < 0.5) add('dewipj', p, [[0, 'idle', 'shock']], {roll: Math.PI / 2 * (1 - up * 2), lift: 0.17 * (1 - up * 2), view: 'front', gaze: 'cam', seed: 2});
      else add('dewipj', p, [[0, 'idle', 'shock'], [F(T.sembunyi - 0.15), 'remas', 'worried'], [F(T.bantal + 0.3), 'remas', 'fake']], {sit: true, view: 'front', gaze: 'cam', sweat: true, seed: 2});
      fx.selimut = 1 - up; fx.mimpi = 1 - sm((t - T.bangun + 0.2) / 0.4);
      fx.bantal = sm((t - T.sembunyi) / 0.35);
    }
  } else if (sh === 'mimpi') {
    // ---- the birthday dream: cheers -> gasp -> the candles vanish one by one -> "Tidak! Lilinku jangan diambil!" ----
    fx.mimpi = 1;
    fx.lilin = LILIN_T.map((s) => cl((t - s) / 0.4));
    fx.puff = LILIN.map((p, i) => ({p: [p[0], p[1] + 0.12, p[2]] as V3, k: (t - LILIN_T[i] - 0.12) / 0.55}));
    const dActs: Act = [[0, 'cheer', 'happy'], [F(T.ultah + 0.6), 'idle', 'happy'], [F(T.gasp), 'idle', 'shock'], [F(T.tapi), 'idle', 'surprised'], [F(T.hilang), 'idle', 'shock'],
      [F(T.tidak), 'talk', 'shock'], [F(T.lilinku), 'point', 'worried'], [F(T.mimpiEnd), 'cheer', 'shock']];
    add('dewi', DEWI_PESTA, dActs, {seed: 2, aim: true, talk: says(t, T.tidak, T.mimpiEnd), sweat: t > T.hilang, gaze: t < T.gasp ? 'cam' : t < T.tidak ? [CAKE[0], CAKE[1] + 0.3, CAKE[2]] : t < T.lilinku ? 'cam' : [CAKE[0], CAKE[1] + 0.3, CAKE[2]]});
    TAMU.forEach(([who, p], i) => add(who, p, [[0, 'cheer', 'happy'], [F(T.gasp + 0.1 * i), 'idle', 'surprised'], [F(T.hilang + 0.2), 'idle', 'shock'], [F(T.tidak + 0.3), 'ears', 'shock']],
      {seed: 30 + i, gaze: t < T.gasp ? [DEWI_PESTA[0], 0.95, DEWI_PESTA[2]] : [CAKE[0], CAKE[1] + 0.3, CAKE[2]]}));
    void DX;
  } else if (sh === 'pagi') {
    // ---- the next morning, the teras: Dewi runs out to Nenek; Nenek laughs, explains (germs, sore belly, broken nails) ----
    const nActs: Act = [[0, 'idle', 'happy'], [F(T.lari + 0.4), 'idle', 'surprised'], [F(T.tertawa), 'laugh', 'grin'], [F(T.masih), 'talk', 'happy'], [F(T.mimpiE + 0.2), 'idle', 'happy'],
      [F(T.tapi2), 'talk', 'neutral'], [F(T.kuku2), 'point', 'neutral'], [F(T.kalau), 'talk', 'worried'], [F(T.sakit), 'perut', 'worried'], [F(T.kukunya2), 'talk', 'neutral'], [F(T.pagiEnd + 0.2), 'idle', 'happy']];
    add('nenekdewi', NENEK_KURSI, nActs, {sit: true, seed: 6, aim: true, talk: says(t, T.masih, T.mimpiE) || says(t, T.tapi2, T.pagiEnd), gaze: [DEWI_NENEK[0], DEWI_NENEK[1] + 0.85, DEWI_NENEK[2]]});
    const dActs: Act = [[0, 'idle', 'shock'], [F(T.nek), 'talk', 'shock'], [F(T.kanEnd), 'idle', 'worried'], [F(T.tertawa + 0.3), 'idle', 'surprised'], [F(T.masih), 'idle', 'happy'], [F(T.mimpiE), 'laugh', 'grin'],
      [F(T.tapi2), 'idle', 'neutral'], [F(T.bawah), 'lookHand', 'surprised'], [F(T.kalau), 'idle', 'worried'], [F(T.sakit), 'perut', 'worried'], [F(T.kukunya2), 'lookHand', 'sad'], [F(T.pagiEnd + 0.1), 'idle', 'happy']];
    mover('dewi', [leg(T.pagi + 0.2, T.nek - 0.1, DEWI_PINTU, DEWI_NENEK)], dActs, {seed: 2, pace: 2.6, view: t < T.nek ? 'front' : undefined, talk: says(t, T.nek, T.kanEnd), sweat: t < T.masih,
      gaze: t < T.bawah || (t > T.kalau && t < T.kukunya2) ? [NENEK_KURSI[0], NENEK_KURSI[1] + 1.05, NENEK_KURSI[2]] : t < T.kalau || t > T.kukunya2 ? 'cam' : 'cam'}, 'shock', DEWI_PINTU[1]);
    const hand: V3 = [DEWI_NENEK[0] + 0.26, DEWI_NENEK[1] + 0.92, DEWI_NENEK[2] + 0.05];
    fx.kuman = t > T.bawah && t < T.mulut + 0.3 ? {p: hand, k: sm((t - T.bawah) / 0.6) * (1 - sm((t - T.mulut) / 0.3))} : null;
    fx.bubble = t > T.kumannya && t < T.kukunya2 ? {kind: 'perut', k: (t - T.kumannya) / (T.kukunya2 - T.kumannya)} : t > T.kukunya2 && t < T.pagiEnd + 0.6 ? {kind: 'rusak', k: (t - T.kukunya2) / (T.pagiEnd + 0.6 - T.kukunya2)} : null;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
export {DEWI_DUDUK_B, NENEK_DUDUK_B, DEWI_NENEK, NENEK_KURSI, BANTAL_PANGKU};
