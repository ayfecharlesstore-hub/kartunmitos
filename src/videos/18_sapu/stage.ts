// STAGE - "Kalau Menyapu Tidak Bersih, Nanti Suaminya Brewokan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a girl sweeps dust under the tikar, an old woman warns from the kitchen
// door, a bearded groom pops up beside the girl and laughs) -> ruang (that afternoon: Sinta sweeps the living room in a hurry and pushes
// the dust under the tikar; Ibu comes in from the kitchen and warns her gently; Sinta laughs it off) -> kamar (that night: Sinta asleep,
// humming) -> mimpi (her dream: a wedding; the groom turns round - his beard reaches his belly; "Tidak!") -> bangun (she jolts up and
// grabs the broom) -> pagi (next morning: she sweeps even under the lemari; Ibu is amazed; Bapak comes out of his room stroking his
// thick beard, praises her; Sinta looks at Ibu; Ibu, shy, admits she was a lazy sweeper too; dust makes you cough and sneeze - Bapak
// sneezes) -> akhir (from then on, a golden afternoon: Sinta sweeps, folds back the tikar and sweeps under it too). "Kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {PILE0, PILE1, BUMP, KOLONG, SINTA_R, IBU_IN, IBU_R, SINTA_L, IBU_P, BAPAK_IN, BAPAK_DOOR, BAPAK_P, SINTA_A, IBU_SEAT, BAPAK_SEAT,
  LEG_GADIS, LEG_NENEK, LEG_BREWOK, SINTA_TIDUR, SINTA_DUDUK, SAPU_K, BRIDE, GROOM, GUESTS} from './sapuData';
export {TOTAL, shotAt};

export type SapuFx = {pile: {p: V3; k: number} | null; bump: number; fold: number; puffs: {p: V3; k: number; s: number; dx: number}[]; hachim: {p: V3; k: number} | null;
  selimut: number; sapuK: boolean; lamp: boolean; dream: number; tod: 'sore' | 'pagi' | 'akhir'};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: SapuFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {kalau: 2.2, nanti0: 4.2, brewok0: 5.18, tawa0: 6.1, tawa0End: 7.35,
  ruang: 7.6, sore: 7.91, sinta: 8.67, disuruh: 9.16, tamu: 10.63, tapi: 11.62, buru: 12.61, debunya: 14.15, didorong: 14.88, tikar: 15.79, tikarEnd: 16.08,
  ibu: 16.8, pelan: 17.49, yang: 18.47, nduk: 19.61, nanti: 20.45, tegurEnd: 22.69, tawa: 23.2, ah: 23.99, mana: 25.2, jenggot: 26.88, ahEnd: 27.28,
  kamar: 27.6, hmm: 27.82, malam: 29.02, mimpiK: 30.77, mimpi: 31.95, ia: 32.07, menikah: 32.25, gasp: 33.23, dan: 33.76, berjenggot: 34.57, perut: 35.97, perutEnd: 36.35,
  tidak: 36.7, tidakEnd: 39.78, bangun: 40.1, terbangun: 40.63, langsung: 41.4, mengambil: 41.75, sapu: 42.22,
  pagi: 43.1, kolong: 45.55, lemari: 45.8, tawa2: 46.96, heran: 47.76, lalu: 49.84, keluar: 50.82, kamar2: 51.27, mengelus: 51.99, lebat: 52.99, tawa3: 53.74,
  wah: 54.63, wahEnd: 57.11, menatap: 58.08, tawa4: 60.02, malu: 61.09, dulu: 62.69, nduk2: 64.83, ndukEnd: 65.3, tapiI: 66.45, sehat: 68.55, debu: 69.48, batuk: 70.71,
  bersin: 71.34, apa: 72.25, kerjakan: 74.13, ibuEnd: 75.6,
  akhir: 76.3, mitos: 78.02, rajin: 79.29, penting: 81.51, sigh: 82.25, sejak: 83.21, menyapu: 84.8, bersih: 85.75, termasuk: 86.76, bawah: 87.47, tikar2: 88.06, end: 88.41};

/** head centres (standing adult ~1.48 x scale above the feet; seated ~1.05 x scale) */
export const head = (p: V3, sc: number, sit = false): V3 => [p[0], p[1] + (sit ? 1.05 : 1.48) * sc, p[2]];
export const SIN = 0.84, IBU = 0.95, BAP = 1.0;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: SapuFx = {pile: null, bump: 0, fold: 0, puffs: [], hachim: null, selimut: 0, sapuK: false, lamp: false, dream: 0, tod: 'sore'};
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
  const leg = (a: number, b: number, pts: V3[]): [number, number, [number, number, number][]] =>
    [F(a), F(b), pts.map((q, i) => [F(a + (b - a) * i / (pts.length - 1)), q[0], q[2]] as [number, number, number])];
  const puff = (t0: number, p: V3, dur = 1.1, s = 0.45, dx = 0) => { if (t >= t0 && t < t0 + dur) fx.puffs.push({p, k: (t - t0) / dur, s, dx}); };
  /** the dust pile pushed from PILE0 to the tikar's edge between a and b, then gone under it (the bump grows) */
  const push = (a: number, b: number) => {
    if (t < a) fx.pile = {p: PILE0, k: 1};
    else if (t < b) fx.pile = {p: lerp3(PILE0, PILE1, sm((t - a) / (b - a - 0.25))), k: 1 - sm((t - (b - 0.35)) / 0.35) * 0.9};
    fx.bump = sm((t - (b - 0.35)) / 0.45);
  };

  if (sh === 'thumb') {
    // the thumbnail: Sinta with the broom, shocked, the dust bump under the tikar; the bearded groom grins behind her
    fx.bump = 1;
    add('sinta', SINTA_R, [[-20, 'idle', 'shock']], {held: {L: 'sapuijuk'}, gaze: 'cam', sweat: true, seed: 2});
    add('pengantin', [1.75, 0, -1.95], [[-20, 'elus', 'grin']], {gaze: head(SINTA_R, SIN), seed: 6});
  } else if (sh === 'legenda') {
    extra.push('sepia');
    push(0.4, 2.3);
    add('gadis', LEG_GADIS, [[0, 'nyapuB', 'smirk'], [F(2.4), 'idle', 'fake'], [F(T.nanti0 + 0.25), 'idle', 'shock'], [F(T.tawa0), 'jingkrak', 'shock'], [F(7.0), 'idle', 'shock']],
      {held: {L: 'sapuijuk'}, gaze: t < 2.4 ? [PILE1[0], 0.2, PILE1[2]] : t < T.nanti0 + 0.25 ? head(LEG_NENEK, 0.9) : head(LEG_BREWOK, BAP), seed: 3});
    add('nenek', LEG_NENEK, [[0, 'idle', 'neutral'], [F(T.kalau), 'point', 'angry'], [F(T.nanti0 + 0.6), 'idle', 'smirk']], {aim: true, gaze: head(LEG_GADIS, 0.9), seed: 5});
    if (t >= T.nanti0 + 0.1) add('pengantin', LEG_BREWOK, [[F(T.nanti0 + 0.1), 'idle', 'grin'], [F(T.brewok0), 'elus', 'smug'], [F(T.tawa0), 'laugh', 'grin']], {gaze: head(LEG_GADIS, 0.9), seed: 6});
    puff(T.nanti0 - 0.05, [LEG_BREWOK[0] + 0.1, 0.7, LEG_BREWOK[2] - 0.3], 0.7, 0.85);
  } else if (sh === 'ruang' || sh === 'akhir') {
    const akhir = sh === 'akhir';
    if (!akhir) {
      // ---- that afternoon: Sinta sweeps in a hurry and pushes the dust under the tikar; Ibu warns; Sinta laughs it off ----
      push(T.debunya, T.tikarEnd);
      const sActs: Act = [[0, 'nyapu', 'tired'], [F(T.sinta), 'nyapu', 'fake'], [F(T.tapi), 'nyapuB', 'smirk'], [F(T.tikarEnd), 'idle', 'proud'], [F(T.ibu + 0.4), 'idle', 'surprised'],
        [F(T.yang), 'idle', 'fake'], [F(T.nanti + 0.6), 'idle', 'worried'], [F(T.tawa), 'laugh', 'grin'], [F(T.ah), 'talk', 'smug'], [F(T.mana), 'shrug', 'smug'], [F(T.ahEnd), 'nyapuB', 'happy']];
      add('sinta', SINTA_R, sActs, {held: {L: 'sapuijuk'}, seed: 2, talk: says(t, T.ah, T.ahEnd),
        gaze: t < T.sinta ? [PILE0[0], 0.2, PILE0[2]] : t < T.disuruh + 0.4 ? 'cam' : t < T.ibu + 0.4 ? [PILE0[0] - 0.3, 0.2, PILE0[2]] : head(IBU_R, IBU)});
      const iActs: Act = [[0, 'idle', 'neutral'], [F(T.pelan), 'point', 'worried'], [F(T.yang), 'talk', 'neutral'], [F(T.nanti), 'talk', 'worried'], [F(T.tegurEnd + 0.2), 'idle', 'neutral'],
        [F(T.tawa + 0.2), 'idle', 'surprised'], [F(T.mana), 'geleng', 'sad'], [F(T.ahEnd), 'idle', 'neutral']];
      if (t >= T.ibu - 0.9) mover('ibusinta', [leg(T.ibu - 0.9, T.ibu + 0.55, [IBU_IN, [IBU_R[0] + 0.8, 0, IBU_R[2] - 0.05], IBU_R])], iActs,
        {held: {R: 'sutil'}, seed: 4, aim: true, talk: says(t, T.yang, T.tegurEnd), gaze: t < T.yang ? [BUMP[0], 0.1, BUMP[2]] : head(SINTA_R, SIN)}, 'neutral');
    } else {
      // ---- from then on, a golden afternoon: Sinta sweeps; Ibu and Bapak sit and watch; she folds back the tikar and sweeps under it ----
      fx.tod = 'akhir';
      fx.fold = sm((t - (T.termasuk - 0.2)) / 0.5);
      if (t >= T.termasuk) fx.pile = {p: lerp3([BUMP[0] + 0.05, 0, BUMP[2]], [2.25, 0, BUMP[2] + 0.1], sm((t - T.bawah) / 0.8)), k: 1 - 0.6 * sm((t - T.tikar2) / 0.6)};
      const sActs: Act = [[0, 'nyapu', 'happy'], [F(T.sigh), 'idle', 'closed'], [F(T.sejak), 'nyapu', 'proud'], [F(T.termasuk - 0.2), 'raih', 'happy'], [F(T.bawah), 'nyapuB', 'proud'], [F(T.end + 0.2), 'idle', 'proud']];
      add('sinta', SINTA_A, sActs, {held: {L: 'sapuijuk'}, seed: 2, gaze: t < T.sigh ? [SINTA_A[0] - 0.4, 0.1, SINTA_A[2]] : t < T.sejak + 1 ? 'cam' : [BUMP[0], 0.05, BUMP[2]]});
      add('ibusinta', IBU_SEAT, [[0, 'idle', 'happy'], [F(T.penting), 'idle', 'proud'], [F(T.end), 'laugh', 'grin']], {sit: true, seed: 4, gaze: head(SINTA_A, SIN)});
      add('bapaksinta', BAPAK_SEAT, [[0, 'elus', 'happy'], [F(T.rajin), 'idle', 'proud'], [F(T.sejak), 'elus', 'smug'], [F(T.end), 'laugh', 'grin']], {sit: true, seed: 6, gaze: head(SINTA_A, SIN)});
    }
  } else if (sh === 'kamar' || sh === 'bangun') {
    // ---- that night: Sinta asleep (lying, humming) -> after the dream she jolts up, sits on the edge of the bed and grabs the broom ----
    fx.lamp = true;
    const up = sh === 'bangun' ? sm((t - (T.terbangun - 0.1)) / 0.3) : 0;
    fx.selimut = 1 - up;
    fx.sapuK = !(sh === 'bangun' && t >= T.mengambil);
    fx.dream = sh === 'kamar' ? sm((t - T.mimpiK) / 0.9) : 0;
    const p = lerp3(SINTA_TIDUR, SINTA_DUDUK, up);
    if (up < 0.5) add('sintapj', p, [[0, 'perut', 'closed']], {roll: Math.PI / 2 * (1 - up * 2), lift: 0.17 * (1 - up * 2), view: 'front', gaze: 'cam', seed: 2});
    else add('sintapj', p, [[0, 'perut', 'closed'], [F(T.terbangun), 'idle', 'shock'], [F(T.langsung), 'raih', 'angry'], [F(T.mengambil + 0.2), 'idle', 'angry'], [F(T.sapu + 0.3), 'nyapuB', 'angry']],
      {sit: true, sweat: true, gaze: t < T.langsung ? 'cam' : t < T.mengambil + 0.2 ? [SAPU_K[0], 0.5, SAPU_K[2]] : 'cam', held: t >= T.mengambil ? {L: 'sapuijuk'} : undefined, seed: 2});
  } else if (sh === 'mimpi') {
    // ---- the dream wedding: the bride smiles shyly; the groom turns round - a beard to his belly; "Tidak! Aku tidak mau suami brewokan!" ----
    fx.dream = 1;
    const turned = t >= T.gasp - 0.1;
    add('sintakebaya', BRIDE, [[0, 'idle', 'happy'], [F(T.gasp), 'idle', 'shock'], [F(T.berjenggot), 'idle', 'worried'], [F(T.tidak), 'jingkrak', 'rage'], [F(T.tidakEnd), 'idle', 'shock']],
      {seed: 2, talk: says(t, T.tidak, T.tidakEnd), sweat: t > T.gasp, gaze: t < T.gasp ? 'cam' : head(GROOM, BAP)});
    add('pengantin', GROOM, [[0, 'idle', 'happy'], [F(T.gasp), 'idle', 'grin'], [F(T.dan + 0.3), 'elus', 'smug'], [F(T.tidak + 0.3), 'idle', 'surprised'], [F(T.tidakEnd - 0.6), 'elus', 'grin']],
      {seed: 6, view: turned ? 'front' : 'back', gaze: turned ? head(BRIDE, SIN) : undefined});
    const cheer = t < T.tidak;
    for (const [i, [who, q]] of GUESTS.entries()) add(who, q, [[0, cheer ? 'wave' : 'idle', cheer ? 'happy' : 'shock']], {seed: 10 + i, gaze: head(GROOM, BAP), bg: true});
  } else if (sh === 'pagi') {
    // ---- next morning: Sinta sweeps under the lemari; Ibu amazed; Bapak out of his room, strokes his beard, praises; Ibu shy; Bapak sneezes ----
    fx.tod = 'pagi';
    for (const s of [44.4, 45.5, 46.5, 48.6]) puff(s, KOLONG, 1.0, 0.36, 0.25);
    puff(T.debu + 0.15, [KOLONG[0] + 0.45, 0.15, KOLONG[2] + 0.4], 2.2, 0.62, 1.3);
    if (t >= T.bersin && t < T.bersin + 1.2) fx.hachim = {p: [BAPAK_P[0] + 0.3, BAPAK_P[1] + 0.8, BAPAK_P[2] + 0.45], k: (t - T.bersin) / 1.2};
    const side = t < T.lalu + 0.6 || (t >= T.debu && t < T.batuk);
    const sActs: Act = [[0, 'nyapuB', 'proud'], [F(T.heran - 0.2), 'nyapu', 'happy'], [F(T.lalu + 0.6), 'idle', 'happy'], [F(T.wah), 'idle', 'proud'], [F(T.menatap), 'idle', 'smirk'],
      [F(T.dulu + 0.6), 'idle', 'shock'], [F(T.ndukEnd), 'laugh', 'grin'], [F(T.tapiI + 0.3), 'idle', 'happy'], [F(T.debu), 'nyapuB', 'happy'], [F(T.batuk), 'idle', 'worried'], [F(T.apa), 'idle', 'happy'], [F(T.kerjakan), 'idle', 'proud']];
    add('sinta', SINTA_L, sActs, {held: {L: 'sapuijuk'}, seed: 2, view: 'front', dir: -1,
      gaze: side ? [KOLONG[0], 0.1, KOLONG[2]] : t < T.menatap ? head(BAPAK_P, BAP) : t < T.dulu + 0.6 ? head(IBU_P, IBU) : t < T.ndukEnd ? head(BAPAK_P, BAP) : t < T.batuk ? head(IBU_P, IBU) : t < T.apa ? head(BAPAK_P, BAP) : head(IBU_P, IBU)});
    const iActs: Act = [[0, 'idle', 'neutral'], [F(T.tawa2), 'idle', 'surprised'], [F(T.heran), 'scratch', 'surprised'], [F(T.lalu), 'idle', 'happy'], [F(T.menatap + 0.4), 'idle', 'fake'],
      [F(T.tawa4), 'laugh', 'fake'], [F(T.malu), 'scratch', 'fake'], [F(T.dulu), 'talk', 'fake'], [F(T.ndukEnd), 'idle', 'happy'], [F(T.tapiI), 'talk', 'happy'], [F(T.debu), 'point', 'neutral'],
      [F(T.batuk + 0.2), 'talk', 'worried'], [F(T.apa), 'talk', 'proud'], [F(T.ibuEnd), 'idle', 'happy']];
    add('ibusinta', IBU_P, iActs, {seed: 4, aim: true, talk: says(t, T.dulu, T.ndukEnd) || says(t, T.tapiI, T.ibuEnd),
      gaze: t < T.lalu ? head(SINTA_L, SIN) : t < T.wahEnd ? head(BAPAK_P, BAP) : t < T.debu ? head(SINTA_L, SIN) : t < T.apa ? head(BAPAK_P, BAP) : head(SINTA_L, SIN)});
    const bActs: Act = [[F(T.mengelus), 'elus', 'smug'], [F(T.tawa3), 'laugh', 'grin'], [F(T.wah), 'talk', 'happy'], [F(T.wahEnd), 'idle', 'happy'], [F(T.dulu), 'elus', 'smug'],
      [F(T.ndukEnd), 'laugh', 'grin'], [F(T.tapiI + 0.4), 'idle', 'happy'], [F(T.debu + 0.8), 'idle', 'worried'], [F(T.batuk), 'batuk', 'tired'], [F(T.bersin - 0.55), 'bersin', 'shock'],
      [F(T.apa + 0.3), 'idle', 'fake'], [F(T.kerjakan), 'elus', 'proud']];
    if (t >= T.lalu - 0.4) mover('bapaksinta', [leg(T.lalu - 0.4, T.kamar2 + 0.45, [BAPAK_IN, BAPAK_DOOR, [0.4, 0, -3.25], BAPAK_P])], bActs,
      {seed: 6, talk: says(t, T.wah, T.wahEnd), gaze: t < T.dulu ? head(SINTA_L, SIN) : t < T.ndukEnd + 1 ? head(IBU_P, IBU) : t < T.debu + 0.8 ? head(SINTA_L, SIN) : 'cam', pace: 1.0}, 'happy');
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
