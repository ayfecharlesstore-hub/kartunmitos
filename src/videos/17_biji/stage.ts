// STAGE - "Jangan Menelan Biji Buah, Nanti Tumbuh di Perut". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a boy eats watermelon on a teras, an old man wags his finger - "jangan
// menelan biji buah" - and a vine sprouts from the boy's belly) -> teras (that midday: Tole and his big sister Rina sit on the teras
// edge eating watermelon, Mbah Uti in her chair; Tole gobbles slice after slice, seeds and all; Mbah Uti warns him gently, Rina drops
// her seeds in a saucer; Tole laughs it off) -> kamar (that night: Tole sits up in bed holding his full belly - "Mbak! Ada yang
// bergerak!" - Rina whispers that it's the roots and leaves will come out of his ears; he imagines leaves sprouting from his ears and
// yells) -> kamaruti (he runs to Mbah Uti's room; she laughs, explains: he's only stuffed - he ate half a watermelon; seeds don't grow
// in the belly, but gobbling can make you choke, so chew slowly; Rina comes in too) -> akhir (from then on, a golden afternoon on the
// teras: Tole eats slowly and drops each seed into his own saucer, counting). Myth framing: "kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {TERAS, PLATE, SAUCER, TOLE_DUDUK, RINA_DUDUK, UTI_KURSI, LEG_BOCAH, LEG_KAKEK, TOLE_BED, RINA_BED, UTI_BED, TOLE_UTI, TOLE_MASUK, RINA_PINTU} from './bijiData';
export {TOTAL, shotAt};

export type BijiFx = {plate: {n: number; r: number; half: boolean}; saucer: number; saucerT: number; tunas: {base: V3; k: number} | null;
  daun: {head: V3; w: number; k: number} | null; bubble: number; angka: {n: string; k: number}[]; jatuh: number; lamp: boolean; khayal: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: BijiFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {jangan: 2.01, nanti0: 3.91, perut0: 4.9, siang: 6.17, tole: 7.28, rina: 8.51, makan: 9.3, teras: 10.13, tole2: 11.44, cepat: 12.07, biji: 13.21, tertelan: 14.11,
  mbah: 15.23, menegur: 15.67, pelan: 17.14, le: 18.13, bijinya: 18.78, dibuang: 19.3, nanti: 20.31, tegurEnd: 21.36, tawa: 21.95, ah: 23.05, mana: 24.72, ahEnd: 26.28,
  malam: 27.66, perut: 28.54, penuh: 29.31, ia: 30.15, gasp: 31.55, mbak: 32.2, ada: 32.84, bergerak: 33.85, adaEnd: 34.78, rinaB: 35.52, itu: 37.25, akarnya: 37.68, besok: 39.0,
  daunnya: 39.84, telinga: 40.73, bisikEnd: 41.13, tolong: 41.87, aku: 43.04, pohon: 43.65, tolongEnd: 44.27,
  lari: 44.67, mbahT: 46.59, tertawa: 47.23, itu2: 48.94, le2: 50.16, kamu: 51.28, kenyang: 51.83, tadi: 52.99, setengah: 53.91, tadiEnd: 54.88,
  bijiT: 56.02, tapi: 58.07, buru: 59.07, tersedak: 60.29, makanya: 62.36, kunyah: 63.23, utiEnd: 64.53,
  mungkin: 65.27, mitos: 66.48, tapi2: 67.42, tenang: 68.74, itu3: 69.87, penting: 70.46, sejak: 72.31, tole3: 73.43, membuang: 74.16, biji3: 74.5,
  satu: 75.68, per: 75.86, satu2: 76.18, sambil: 76.68, hitung: 77.03, end: 77.73};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
/** a seated kid's head centre (hips ~0.5 x scale, head ~1.2 x scale above the seat line) and belly */
const kidHead = (p: V3, sc: number): V3 => [p[0], p[1] + 1.19 * sc, p[2]];
const kidBelly = (p: V3, sc: number): V3 => [p[0], p[1] + 0.68 * sc, p[2]];
const TOLE_F = kidHead(TOLE_DUDUK, 0.62), RINA_F = kidHead(RINA_DUDUK, 0.68), UTI_F: V3 = [UTI_KURSI[0], UTI_KURSI[1] + 1.05, UTI_KURSI[2]];
const PLATE_G: V3 = [PLATE[0], PLATE[1] + 0.1, PLATE[2]];
/** the times Tole picks up a new slice on the teras (each leaves a rind behind) */
const TOLE_SLICES = [6.17, 7.9, 9.6, 11.0, 11.9, 12.6, 13.3, 14.2, 15.0, 26.4];
const RINA_SLICES = [6.17, 14.6];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: BijiFx = {plate: {n: 0, r: 0, half: true}, saucer: 0, saucerT: 0, tunas: null, daun: null, bubble: 0, angka: [], jatuh: 0, lamp: false, khayal: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path] (as 16_beringin): the act list gets a 'walk' at each leg's start, and its own act at the leg's end */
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

  if (sh === 'thumb') {
    // the thumbnail: Tole on the teras edge, both hands on his belly, a watermelon vine sprouting out of it; Rina gasps; Mbah Uti points
    add('tole', TOLE_DUDUK, [[-20, 'perut', 'shock']], {sit: true, gaze: 'cam', sweat: true, seed: 2});
    add('rinakk', RINA_DUDUK, [[-20, 'idle', 'shock']], {sit: true, gaze: kidBelly(TOLE_DUDUK, 0.62), held: {R: 'semangka'}, seed: 4});
    add('mbahuti', UTI_KURSI, [[-20, 'point', 'surprised']], {sit: true, aim: true, gaze: kidBelly(TOLE_DUDUK, 0.62), seed: 6});
    fx.plate = {n: 2, r: 7, half: true}; fx.tunas = {base: kidBelly(TOLE_DUDUK, 0.62), k: 1};
  } else if (sh === 'legenda') {
    // sepia: what old people say - a boy eats watermelon on a teras, swallowing the seeds; an old man in the yard wags his finger;
    // "nanti tumbuh di perut": a vine sprouts from the boy's belly, he grabs it, shocked
    extra.push('sepia');
    const grow = sm((t - T.nanti0) / 1.1);
    add('bocah1', LEG_BOCAH, [[0, 'gigit', 'happy'], [F(T.nanti0 - 0.1), 'idle', 'surprised'], [F(T.nanti0 + 0.6), 'perut', 'shock']],
      {sit: true, held: t < T.nanti0 - 0.1 ? {R: 'semangka'} : undefined, gaze: t < T.jangan ? 'cam' : t < T.nanti0 ? face(LEG_KAKEK, 1.35) : 'cam', seed: 3});
    mover('kakek', [leg(0, 1.7, [LEG_KAKEK[0] + 1.4, 0, LEG_KAKEK[2] + 0.8], LEG_KAKEK)], [[0, 'idle', 'neutral'], [F(T.jangan), 'point', 'angry'], [F(T.nanti0 + 0.5), 'idle', 'smirk']],
      {gaze: kidHead(LEG_BOCAH, 0.62), aim: true, pace: 1.2, view: 'front'}, 'neutral');
    fx.plate = {n: 4, r: 3, half: true};
    fx.tunas = grow > 0 ? {base: kidBelly(LEG_BOCAH, 0.62), k: grow} : null;
  } else if (sh === 'teras' || sh === 'akhir') {
    const akhir = sh === 'akhir';
    if (!akhir) {
      // ---- that midday: Tole gobbles, Rina eats nicely and drops her seeds in the saucer, Mbah Uti warns ----
      const took = TOLE_SLICES.filter((s) => t >= s).length, rtook = RINA_SLICES.filter((s) => t >= s).length;
      fx.plate = {n: Math.max(0, 11 - took - rtook), r: Math.max(0, took - 1), half: true};
      fx.saucer = t < T.bijinya ? 2 : 2 + Math.min(4, Math.floor((t - T.bijinya) / 0.4));
      const tActs: Act = [[0, 'gigit', 'happy'], [F(T.biji + 0.3), 'gigit', 'surprised'], [F(T.tertelan + 0.4), 'gigit', 'happy'], [F(T.menegur), 'idle', 'neutral'],
        [F(T.pelan), 'idle', 'fake'], [F(T.tawa), 'laugh', 'grin'], [F(T.ah), 'talk', 'smug'], [F(T.mana), 'shrug', 'smug'], [F(T.ahEnd + 0.1), 'gigit', 'happy']];
      add('tole', TOLE_DUDUK, tActs, {sit: true, seed: 2, held: t < T.menegur || t > T.ahEnd + 0.1 ? {R: 'semangka'} : undefined, talk: says(t, T.ah, T.ahEnd),
        gaze: t < T.menegur ? 'cam' : t < T.ah ? UTI_F : t < T.ahEnd ? UTI_F : PLATE_G});
      const rActs: Act = [[0, 'gigit', 'happy'], [F(T.rina), 'idle', 'happy'], [F(T.makan), 'gigit', 'happy'], [F(T.biji), 'idle', 'smirk'], [F(T.mbah), 'gigit', 'neutral'],
        [F(T.bijinya), 'buang', 'smug'], [F(T.nanti), 'idle', 'smirk'], [F(T.tawa), 'idle', 'worried'], [F(T.mana + 0.3), 'geleng', 'smirk'], [F(T.ahEnd + 0.2), 'gigit', 'happy']];
      add('rinakk', RINA_DUDUK, rActs, {sit: true, seed: 4, held: t >= T.bijinya && t < T.nanti ? undefined : {R: 'semangka'},
        gaze: t < T.rina ? TOLE_F : t < T.makan ? 'cam' : t < T.mbah ? TOLE_F : t < T.bijinya ? UTI_F : t < T.nanti ? face(SAUCER, 0.4) : TOLE_F});
      const uActs: Act = [[0, 'idle', 'happy'], [F(T.biji), 'idle', 'surprised'], [F(T.mbah), 'idle', 'worried'], [F(T.pelan), 'talk', 'neutral'], [F(T.bijinya), 'point', 'neutral'],
        [F(T.nanti), 'talk', 'worried'], [F(T.tawa + 0.2), 'idle', 'surprised'], [F(T.mana), 'geleng', 'sad'], [F(T.ahEnd + 0.3), 'idle', 'neutral']];
      add('mbahuti', UTI_KURSI, uActs, {sit: true, seed: 6, aim: true, talk: says(t, T.pelan, T.tegurEnd), gaze: t < T.bijinya ? TOLE_F : t < T.nanti ? face(SAUCER, 0.4) : TOLE_F});
    } else {
      // ---- from then on, a golden afternoon: Tole eats slowly and drops each seed in his saucer, counting; Rina, Mbah Uti watch ----
      fx.plate = {n: 6, r: 2, half: true}; fx.saucer = 5;
      const cnt = [T.satu, T.per, T.satu2, T.sambil, T.hitung, 77.6, 78.2];
      const nT = cnt.filter((s) => t >= s).length;
      fx.saucerT = (t < T.membuang ? 1 : t < T.satu ? 2 : 2) + nT;
      fx.jatuh = t >= T.membuang && t < T.membuang + 0.5 ? (t - T.membuang) / 0.5 : 0;
      fx.angka = cnt.map((s, i) => ({n: String(i + 1), k: (t - s) / Math.min(0.9, i + 1 < cnt.length ? cnt[i + 1] - s + 0.15 : 0.9)}));
      const tActs: Act = [[0, 'gigit', 'happy'], [F(T.tapi2), 'gigit', 'closed'], [F(T.itu3), 'idle', 'happy'], [F(T.sejak), 'gigit', 'happy'], [F(T.membuang - 0.2), 'buang', 'proud'],
        [F(T.sambil), 'hitung', 'proud'], [F(78.3), 'hitung', 'grin']];
      add('tole', TOLE_DUDUK, tActs, {sit: true, seed: 2, held: t < T.membuang - 0.2 ? {R: 'semangka'} : undefined,
        gaze: t < T.itu3 ? PLATE_G : t < T.sejak ? 'cam' : t < T.sambil ? [SAUCER_T[0], 0.35, SAUCER_T[2]] : 'cam'});
      const rActs: Act = [[0, 'gigit', 'happy'], [F(T.itu3), 'idle', 'happy'], [F(T.sejak), 'gigit', 'happy'], [F(T.satu), 'idle', 'smirk'], [F(T.sambil), 'geleng', 'smirk'], [F(77.9), 'laugh', 'grin']];
      add('rinakk', RINA_DUDUK, rActs, {sit: true, seed: 4, held: {R: 'semangka'}, gaze: t < T.satu ? PLATE_G : TOLE_F});
      const uActs: Act = [[0, 'idle', 'happy'], [F(T.itu3), 'idle', 'proud'], [F(T.satu), 'idle', 'happy'], [F(T.hitung), 'laugh', 'grin']];
      add('mbahuti', UTI_KURSI, uActs, {sit: true, seed: 6, gaze: TOLE_F});
      // a neighbour boy walks past the fence (background)
      { const x = -9 + ((t - T.mungkin) * 0.7) % 18; add('udinkecil', [x, 0, 8.3], [[0, 'walk', 'happy']], {bg: true, gaze: [x + 3, 0.8, 8.3], pace: 1.0}); }
    }
  } else if (sh === 'kamar') {
    // ---- that night: Tole sits up in bed, belly full; Rina in her bed, whispering mischief; leaves from his ears in his fright ----
    fx.lamp = true;
    const tActs: Act = [[0, 'squirm', 'worried'], [F(T.perut), 'perut', 'tired'], [F(T.ia), 'perut', 'worried'], [F(T.gasp), 'perut', 'shock'], [F(T.mbak), 'talk', 'shock'],
      [F(T.ada + 0.4), 'perut', 'shock'], [F(T.rinaB), 'idle', 'worried'], [F(T.akarnya), 'perut', 'worried'], [F(T.daunnya), 'idle', 'shock'], [F(T.tolong - 0.15), 'ears', 'shock']];
    add('tolepj', TOLE_BED, tActs, {sit: true, seed: 2, talk: says(t, T.mbak, T.adaEnd) || says(t, T.tolong, T.tolongEnd), sweat: t > T.gasp,
      gaze: t < T.mbak ? 'cam' : t < T.ada + 0.4 ? face(RINA_BED, 0.95) : t < T.rinaB ? 'cam' : t < T.tolong ? face(RINA_BED, 0.95) : 'cam'});
    const rActs: Act = [[0, 'idle', 'closed'], [F(T.mbak + 0.2), 'idle', 'surprised'], [F(T.ada + 0.6), 'idle', 'neutral'], [F(T.rinaB), 'idle', 'smirk'], [F(T.itu), 'talk', 'smirk'],
      [F(T.daunnya), 'point', 'smirk'], [F(T.bisikEnd), 'idle', 'smirk'], [F(T.tolong + 0.3), 'laugh', 'grin']];
    add('rinapj', RINA_BED, rActs, {sit: true, seed: 4, aim: true, talk: says(t, T.itu, T.bisikEnd), gaze: t < T.mbak + 0.2 ? 'cam' : face(TOLE_BED, 0.95)});
    const head = kidHead(TOLE_BED, 0.62);
    fx.daun = {head, w: 0.2, k: t < T.daunnya + 0.2 ? 0 : sm((t - T.daunnya - 0.2) / 0.9) * (t < T.tolongEnd + 0.3 ? 1 : 1 - sm((t - T.tolongEnd - 0.3) / 0.3))};
    fx.khayal = t < T.daunnya ? 0 : t < T.tolongEnd + 0.4 ? sm((t - T.daunnya) / 0.6) : 1 - sm((t - T.tolongEnd - 0.4) / 0.3);
  } else if (sh === 'kamaruti') {
    // ---- Mbah Uti's room: Tole runs in, she laughs, explains; the "half a watermelon" thought bubble; Rina comes in later ----
    fx.lamp = true;
    const uActs: Act = [[0, 'idle', 'neutral'], [F(T.lari + 0.6), 'idle', 'surprised'], [F(T.mbahT), 'laugh', 'grin'], [F(T.itu2), 'talk', 'happy'], [F(T.kenyang), 'point', 'happy'],
      [F(T.tadi), 'talk', 'smirk'], [F(T.setengah), 'laugh', 'grin'], [F(T.tadiEnd + 0.2), 'idle', 'happy'], [F(T.bijiT), 'geleng', 'neutral'], [F(T.tapi), 'talk', 'worried'],
      [F(T.tersedak), 'point', 'worried'], [F(T.makanya), 'talk', 'neutral'], [F(T.kunyah), 'eat', 'happy'], [F(T.utiEnd + 0.1), 'idle', 'happy']];
    add('mbahuti', UTI_BED, uActs, {sit: true, seed: 6, aim: true, talk: says(t, T.itu2, T.tadiEnd) || says(t, T.bijiT, T.utiEnd),
      gaze: t < T.tadi + 1.2 || t >= T.bijiT ? face(TOLE_UTI, 0.7) : t < T.tadiEnd ? 'cam' : face(TOLE_UTI, 0.7)});
    const tActs: Act = [[0, 'idle', 'shock'], [F(45.9), 'perut', 'shock'], [F(T.mbahT + 0.4), 'idle', 'surprised'], [F(T.kenyang), 'perut', 'fake'], [F(T.tadi), 'scratch', 'fake'],
      [F(T.tadiEnd + 0.2), 'idle', 'happy'], [F(T.tersedak), 'idle', 'worried'], [F(T.kunyah), 'eat', 'happy'], [F(T.utiEnd + 0.1), 'idle', 'happy']];
    mover('tolepj', [leg(T.lari, 45.9, TOLE_MASUK, TOLE_UTI)], tActs, {seed: 2, pace: 3.0, view: t < 45.9 ? 'front' : undefined, sweat: t < T.tadi,
      gaze: t < T.tersedak ? face(UTI_BED, 0.95) : t < T.kunyah ? face(UTI_BED, 0.95) : 'cam'}, 'shock');
    // Rina comes in behind him (sheepish), laughs at "setengah semangka"
    const rActs: Act = [[0, 'idle', 'fake'], [F(T.setengah), 'laugh', 'grin'], [F(T.tadiEnd + 0.4), 'idle', 'fake'], [F(T.kunyah), 'idle', 'happy']];
    if (t >= 51.0) mover('rinapj', [leg(51.0, 52.6, [RINA_PINTU[0] + 0.3, 0, 3.2], RINA_PINTU)], rActs, {seed: 4, pace: 1.3, gaze: face(TOLE_UTI, 0.7)}, 'fake');
    fx.bubble = t < T.tadi + 0.3 ? 0 : t < T.tadiEnd + 0.9 ? cl((t - T.tadi - 0.3) / 2.2) : 0;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
export const SAUCER_T: V3 = [TOLE_DUDUK[0] - 0.45, TERAS.h, TERAS.z1 - 0.18];
export {TOLE_DUDUK, RINA_DUDUK, UTI_KURSI, kidHead, kidBelly};
