// STAGE - "Jangan Membuka Payung di Dalam Rumah, Nanti Hidupnya Susah". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, a ruang tamu: a boy opens an umbrella indoors and twirls, Nenek wags her
// finger - "jangan membuka payung di dalam rumah" - and a storm cloud pops over the boy: "nanti hidupnya susah") -> rumah (that
// afternoon, heavy rain, Raka's ruang tamu, one take: Raka at the door watching the rain; he takes the red umbrella from the stand,
// opens it in the room and twirls: "Aku Pahlawan Payung!"; Ibu, sitting by the baby's cot, warns him gently; he laughs it off; he twirls
// again: the umbrella's edge knocks the kerupuk jar off the bufet, the kerupuk spill on the floor; the umbrella hooks the curtain and
// tears it off its rod, the curtain hangs over the umbrella; the baby wakes and cries; "Tolong, Bu!"; Ibu picks the baby up, laughing;
// he shakes the curtain off; Ibu explains (big, pointed, can hit things, even an eye, its place is outside); he closes it; picks up the
// kerupuk) -> akhir (from then on, rain again, the teras: Raka opens the umbrella only on the teras and shelters Ibu to Bu Sri's warung).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {X1, DOOR, COT, BAYI_COT, IBU_DUDUK, IBU_COT, IBU_JELASKAN, RAKA_PINTU, RAKA_STAND, RAKA_TENGAH, RAKA_TOPLES, RAKA_TIRAI, RAKA_AKHIR,
  TOPLES, TOPLES_JATUH, KERUPUK_LANTAI, TIRAI, LEG_BOCAH, LEG_NENEK, TX, TERAS, RAKA_TERAS_PINTU, RAKA_TERAS, IBU_TERAS_PINTU, IBU_TERAS, IBU_WARUNG, RAKA_WARUNG, PENJUAL, stepY, STAND} from './payungData';
export {TOTAL, shotAt};

export type PayungFx = {lamp: number; tirai: {hook: number; gone: boolean; drop: number}; tumpuk: {p: V3; k: number} | null;
  toples: {tip: number; fall: number; up: number; full: number; lid: boolean}; tutup: number; kerupuk: {out: number; left: number}; terbang: V3 | null;
  stand: boolean; bayi: 'tidur' | 'bangun' | 'nangis' | null; jolt: number; zzz: number; tangis: {p: V3; k: number; s: number} | null;
  awan: {p: V3; k: number} | null; burst: {p: V3; k: number; word: string; s: number} | null; pusar: {p: V3; k: number} | null;
  kilau: {p: V3; k: number} | null; sandar: boolean; umbrella: V3 | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: PayungFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];

// key times (voice clock, from words.json)
export const T = {jangan0: 2.19, membuka0: 2.6, nanti0: 4.89, hidupnya0: 5.65,
  sore: 7.3, raka: 9.08, luar: 10.52, ia: 11.34, mengambil: 11.56, payung: 12.23, membukanya: 13.19, ruang: 14.07, lalu: 14.88, berputar: 15.19,
  aku: 16.22, pahlawan: 16.72, akuEnd: 18.16, ibu: 18.91, menegur: 19.26, tutup: 20.37, ka: 21.31, nanti: 22.07, tegurEnd: 23.48, tawaR: 24.03,
  ah: 24.63, mana: 25.02, ahEnd: 27.63, raka2: 29.01, lagi: 29.79, gasp: 30.58, ujung: 31.15, menyenggol: 31.67, toples: 32.11, kerupuk: 32.38,
  kerupuknya: 33.1, tumpah: 33.52, lantai: 34.07, lalu2: 34.94, payungnya: 35.54, menyangkut: 35.82, tirai: 36.33, tirainya: 37.05, copot: 37.39,
  adiknya: 38.33, tidur: 38.99, terbangun: 39.47, menangis: 40.27, keras: 40.87, tolong: 41.92, hidupku: 42.93, beneran: 43.95, tolongEnd: 44.38,
  ibu2: 45.13, menggendong: 45.4, adik: 45.78, tertawa: 46.4, tawaI: 47.06, itu: 48.08, kutukan: 48.77, ka2: 49.22, payung2: 49.89, besar: 50.61,
  dan: 51.38, ujungnya: 51.56, runcing: 52.08, runcingEnd: 52.31, kalau: 53.01, sempit: 54.37, bisa: 54.94, menyenggol2: 55.22, barang: 55.71,
  bahkan: 56.33, mata: 57.28, orang: 57.47, payung3: 58.24, tempatnya: 59.25, luar2: 60.04, luarEnd: 60.15, mungkin: 60.94, mitos: 62.22,
  tapi: 62.9, rumah3: 64.26, itu3: 65.01, penting: 65.59, sigh: 66.32, sejak: 67.1, raka3: 68.28, membuka3: 68.85, teras: 69.51, dan3: 70.24,
  hujan: 70.81, ia3: 71.43, memayungi: 71.53, ibu3: 72.05, sampai: 72.53, warung: 72.98, end: 74.35};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
/** a standing kid's / grown-up's head centre */
const kidF = (p: V3): V3 => [p[0], p[1] + 0.74, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.18, p[2]];
/** where the open umbrella's canopy sits over a kid holding it (act 'payung', scale 0.62) */
export const umbrellaAt = (p: V3, high = false): V3 => [p[0], p[1] + (high ? 1.55 : 1.12), p[2]];
/** the spin: front -> side -> back -> side, a 0.72 s cycle */
const spinView = (t: number): {view: 'front' | 'side' | 'back'; dir: 1 | -1} => {
  const u = ((t % 0.72) + 0.72) % 0.72; return u < 0.28 ? {view: 'front', dir: 1} : u < 0.4 ? {view: 'side', dir: 1} : u < 0.6 ? {view: 'back', dir: 1} : {view: 'side', dir: -1}; };
const spinProp = (f: number) => `payung${Math.floor(f / 2) % 4}`;
/** opening: closed -> half -> more -> open (a0 = start time) */
const openProp = (t: number, a0: number, open = 'payung0') => t < a0 ? 'payungT' : t < a0 + 0.12 ? 'payungB1' : t < a0 + 0.24 ? 'payungB2' : open;
const closeProp = (t: number, a0: number, open = 'payung0') => t < a0 ? open : t < a0 + 0.12 ? 'payungB2' : t < a0 + 0.24 ? 'payungB1' : 'payungT';

/** the open umbrella's canopy right now (the camera's 'prop:payung' follows it) */
export let CUR_UMB: V3 = [0, 1.1, -1];
export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: PayungFx = {lamp: 1, tirai: {hook: 0, gone: false, drop: 0}, tumpuk: null, toples: {tip: 0, fall: 0, up: 0, full: 1, lid: true}, tutup: 0, kerupuk: {out: 0, left: 1},
    terbang: null, stand: true, bayi: 'tidur', jolt: 0, zzz: 0, tangis: null, awan: null, burst: null, pusar: null, kilau: null, sandar: false, umbrella: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk windows [from, to, path]: the act list gets walkAct at each leg's start, and its own act at the leg's end; y(x, z) for steps */
  const mover = (who: string, legs: ([number, number, [number, number, number][]] | [number, number, [number, number, number][], string])[], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr, y: number | ((x: number, z: number) => number) = 0, walkAct = 'walk') => {
    const path: [number, number, number][] = []; for (const [, , pts] of legs) for (const k of pts) path.push(k);
    const [x, z] = pathAt(path, f);
    const inLeg = (fr: number) => legs.some(([a, b]) => fr >= a && fr < b);
    const at = (fr: number) => { const c = list.filter(([g]) => g <= fr); return c.length ? c[c.length - 1] : [0, 'idle', 'neutral'] as Act[number]; };
    const L: Act = list.filter(([fr]) => !inLeg(fr));
    for (const lg of legs) { const [a, b] = lg, wa = lg[3] ?? walkAct, pre = at(a), post = at(b); L.push([a, wa as any, (wexpr ?? pre[2]) as Expr], [b, post[1] === 'walk' ? 'idle' : post[1], post[2]]); }
    L.sort((p, q) => p[0] - q[0]);
    const walking = legs.some(([a, b]) => f >= a && f <= b);
    add(who, [x, typeof y === 'number' ? y : y(x, z), z], L, walking ? {...o, talk: false} : o);
  };
  const leg = (a: number, b: number, ...pts: V3[]): [number, number, [number, number, number][]] =>
    [F(a), F(b), pts.map((p, i) => [F(a + (b - a) * i / (pts.length - 1)), p[0], p[2]] as [number, number, number])];
  const legA = (act: string, a: number, b: number, ...pts: V3[]): [number, number, [number, number, number][], string] => [...leg(a, b, ...pts), act];

  const tumpukAt: V3 = [RAKA_TIRAI[0] - 0.5, 0, RAKA_TIRAI[2] - 0.25];
  if (sh === 'thumb') {
    // the thumbnail: Raka twirling the open umbrella in the ruang tamu, shocked and sweating, the umbrella's edge has just knocked the
    // kerupuk jar off the bufet (mid-air, kerupuk flying, "BRAK!"); a storm cloud rains over his head (hidupnya susah); Ibu holds the
    // crying baby and points at him, shocked
    const rp: V3 = [RAKA_TOPLES[0] + 0.5, 0, RAKA_TOPLES[2] + 0.12];
    add('raka', rp, [[-20, 'payung', 'shock']], {gaze: 'cam', sweat: true, held: {R: 'payung1'}, heldRot: 0.55, seed: 2});
    add('iburaka', [rp[0] + 0.62, 0, rp[2] - 0.45], [[-20, 'gendongTunjuk', 'surprised']], {aimL: true, gaze: kidF(rp), held: {R: 'bayiGN1'}, seed: 6});
    fx.toples = {tip: 1, fall: 0.3, up: 0, full: 0.6, lid: false}; fx.terbang = [TOPLES[0] + 0.05, 0.62, TOPLES[2] + 0.4];
    fx.awan = {p: [rp[0] - 0.05, 1.5, rp[2] - 0.1], k: 1}; fx.burst = {p: [TOPLES[0] - 0.22, 1.08, TOPLES[2] + 0.35], k: 0.5, word: 'BRAK!', s: 0.36};
    fx.tangis = {p: [rp[0] + 0.6, 1.3, rp[2] - 0.2], k: 1, s: 0.3}; fx.bayi = null;
  } else if (sh === 'legenda') {
    // sepia: a boy opens an umbrella in the middle of a ruang tamu and twirls; Nenek wags her finger; a storm cloud over the boy
    extra.push('sepia'); fx.lamp = 0.6; fx.bayi = null; fx.stand = false;
    const spin = t > T.membuka0 + 0.35 && t < T.nanti0 - 0.05, sv = spinView(t);
    add('tole', LEG_BOCAH, [[0, 'payungHold', 'smirk'], [F(T.membuka0), 'payung', 'grin'], [F(T.membuka0 + 0.35), 'putar', 'grin'], [F(T.nanti0 - 0.05), 'payung', 'surprised'], [F(T.hidupnya0), 'payung', 'shock']],
      {gaze: t < T.jangan0 ? 'cam' : t < T.nanti0 ? 'cam' : face(LEG_BOCAH, 1.7), sweat: t > T.hidupnya0, seed: 3,
        held: {R: spin ? spinProp(f) : openProp(t, T.membuka0)}, ...(spin ? {view: sv.view, dir: sv.dir} : {view: 'front'})});
    add('nenek', LEG_NENEK, [[0, 'idle', 'neutral'], [F(T.jangan0), 'point', 'angry'], [F(T.nanti0 + 0.7), 'idle', 'smirk']], {gaze: kidF(LEG_BOCAH), aim: true, seed: 6});
    fx.pusar = spin ? {p: [LEG_BOCAH[0], 0.45, LEG_BOCAH[2] + 0.05], k: sm((t - T.membuka0 - 0.35) / 0.3) * (1 - sm((t - T.nanti0 + 0.3) / 0.25))} : null;
    const pop = cl((t - T.nanti0) / 0.35);
    fx.awan = pop > 0 ? {p: [LEG_BOCAH[0] - 0.05, 1.62, LEG_BOCAH[2] + 0.05], k: pop} : null;
    fx.umbrella = t > T.membuka0 ? umbrellaAt(LEG_BOCAH) : null;
  } else if (sh === 'rumah') {
    // ================= one take, the ruang tamu in the rain =================
    // ---- the jar, the kerupuk, the curtain, the baby (world state over time) ----
    const tip = cl((t - T.menyenggol) / 0.55), fall = cl((t - (T.kerupuk + 0.2)) / 0.42), up = cl((t - (T.mungkin + 0.2)) / 0.4);
    fx.toples = {tip, fall, up, full: fall > 0.3 ? 0.25 : 1, lid: fall < 0.35};
    fx.tutup = cl((t - (T.kerupuk + 0.35)) / 0.8);
    fx.kerupuk = {out: cl((t - (T.kerupuk + 0.3)) / 0.6), left: 1 - 0.85 * cl((t - (T.mungkin + 0.6)) / 4.4)};
    if (t > T.menyenggol - 0.05 && t < T.menyenggol + 0.6) fx.burst = {p: [TOPLES[0] - 0.1, 1.15, TOPLES[2] + 0.3], k: (t - T.menyenggol + 0.05) / 0.65, word: 'TUK!', s: 0.3};
    if (t > T.kerupuk + 0.58 && t < T.kerupuk + 1.2) fx.burst = {p: [TOPLES_JATUH[0], 0.45, TOPLES_JATUH[2] + 0.1], k: (t - T.kerupuk - 0.58) / 0.62, word: 'BRAK!', s: 0.42};
    const hook = cl((t - T.menyangkut) / 0.7), torn = t > T.tirainya + 0.08;
    fx.tirai = {hook: torn ? 0 : hook, gone: torn, drop: cl((t - T.tirainya) / 0.3)};
    if (t > T.tirainya && t < T.tirainya + 0.65) fx.burst = {p: [TIRAI.xr + 0.25, 1.75, TIRAI.z + 0.6], k: (t - T.tirainya) / 0.65, word: 'SREET!', s: 0.38};
    const SHAKE = T.tawaI - 0.35;                     // Raka shakes the curtain off his umbrella
    fx.tumpuk = t > SHAKE + 0.3 ? {p: tumpukAt, k: sm((t - SHAKE - 0.3) / 0.25)} : null;
    const PICK = T.menggendong + 0.05;                // Ibu lifts the baby out of the cot
    fx.bayi = t < T.terbangun ? 'tidur' : t < T.terbangun + 0.55 ? 'bangun' : t < PICK ? 'nangis' : null;
    fx.jolt = t > T.terbangun && t < T.terbangun + 0.3 ? Math.sin((t - T.terbangun) / 0.3 * Math.PI) : 0;
    fx.zzz = t < T.terbangun - 0.1 ? 1 : 0;
    const cryCot = t > T.menangis - 0.15 && t < PICK, cryArm = t >= PICK && t < T.itu + 0.4;
    fx.tangis = cryCot ? {p: [BAYI_COT[0] - 0.05, BAYI_COT[1] + 0.62, BAYI_COT[2] + 0.1], k: sm((t - T.menangis + 0.15) / 0.3), s: 0.55}
      : cryArm ? {p: [IBU_JELASKAN[0] + 0.25, 1.55, IBU_JELASKAN[2] + 0.1], k: 1 - sm((t - T.itu) / 0.4), s: 0.36} : null;
    if (cryArm) { const ip = t < T.tawaI + 0.3 ? IBU_COT : lerp3(IBU_COT, IBU_JELASKAN, sm((t - T.tawaI - 0.3) / 0.9)); fx.tangis = {p: [ip[0] + 0.2, 1.52, ip[2] + 0.1], k: 1 - sm((t - T.itu) / 0.4), s: 0.36}; }
    // ---- Raka ----
    const GRAB = T.mengambil + 0.35, GO = GRAB + 0.3, OPEN = 13.62, SPIN1 = T.lalu, SPIN1E = T.aku - 0.05, SPIN2 = T.raka2 - 0.2, HIT = T.menyenggol;
    const CLOSE = T.barang + 0.1, LEAN = T.mungkin - 0.5;
    fx.stand = t < GRAB;
    let held: string | undefined, heldRot = 0, view: 'front' | 'side' | 'back' | undefined, dir: 1 | -1 | undefined;
    if (t >= GRAB) held = 'payungT';
    if (t >= OPEN) held = openProp(t, OPEN);
    const spinning = (t > SPIN1 && t < SPIN1E) || (t > SPIN2 && t < HIT - 0.05) || (t > SHAKE && t < SHAKE + 0.45);
    if (spinning) { const s = spinView(t); view = s.view; dir = s.dir; held = spinProp(f); heldRot = 0.25 * Math.sin(t * 7); }
    if (t > HIT - 0.05 && t < T.lalu2) heldRot = 0.55 * (1 - sm((t - HIT - 0.4) / 0.6));            // the umbrella tipped toward the jar at the hit
    if (t > T.lalu2 && t < T.tirainya + 0.1) heldRot = 0.45 * sm((t - T.payungnya) / 0.4);            // backing toward the window: it leans into the curtain
    if (t > T.tirainya + 0.08 && t < SHAKE) { held = `payungX${Math.floor(f / 3) % 2}`; heldRot = 0.12 * Math.sin(t * 5); }   // the curtain hangs over it
    if (t >= SHAKE + 0.45 && t < CLOSE) held = 'payung0';
    if (t >= CLOSE) held = closeProp(t, CLOSE);
    if (t >= LEAN) held = undefined;                                                                  // leans it against the bufet, picks up kerupuk
    fx.sandar = t >= LEAN;
    const rActs: Act = [[0, 'idle', 'sad'], [F(T.raka), 'slump', 'sad'], [F(T.ia - 0.1), 'idle', 'smirk'], [F(GRAB - 0.25), 'give', 'smirk'], [F(GRAB + 0.05), 'payungHold', 'grin'],
      [F(OPEN - 0.1), 'payung', 'grin'], [F(SPIN1), 'putar', 'grin'], [F(SPIN1E), 'payung', 'proud'], [F(T.akuEnd + 0.3), 'payung', 'happy'],
      [F(T.ibu), 'payung', 'neutral'], [F(T.tutup), 'payung', 'fake'], [F(T.tawaR - 0.05), 'payung', 'grin'], [F(T.ah), 'payung', 'smug'], [F(T.ahEnd + 0.2), 'payung', 'grin'],
      [F(SPIN2), 'putar', 'grin'], [F(HIT - 0.05), 'payung', 'surprised'], [F(T.toples), 'payung', 'shock'], [F(T.lalu2), 'payung', 'worried'], [F(T.menyangkut), 'payung', 'surprised'],
      [F(T.tirainya), 'payung', 'shock'], [F(T.adiknya + 0.3), 'payung', 'worried'], [F(T.tolong), 'payung', 'shock'], [F(T.tolongEnd + 0.2), 'payung', 'worried'],
      [F(SHAKE), 'putar', 'worried'], [F(SHAKE + 0.45), 'payung', 'fake'], [F(T.itu), 'payung', 'sad'], [F(T.payung2), 'payung', 'surprised'], [F(T.runcingEnd), 'payung', 'worried'],
      [F(CLOSE - 0.1), 'payungHold', 'worried'], [F(T.bahkan), 'tutupMata', 'shock'], [F(T.orang + 0.4), 'payungHold', 'sad'], [F(T.payung3), 'payungHold', 'neutral'],
      [F(T.tempatnya + 0.3), 'payungHold', 'happy'], [F(LEAN + 0.25), 'squat', 'neutral'], [F(T.itu3 - 0.25), 'idle', 'happy'], [F(T.penting), 'proud', 'happy'], [F(T.sigh), 'idle', 'happy']];
    const rLegs = [leg(GRAB - 0.75, GRAB - 0.25, RAKA_PINTU, RAKA_STAND), leg(GO, OPEN - 0.15, RAKA_STAND, [1.7, 0, -0.2], RAKA_TENGAH),
      legA('putar', SPIN2 + 0.2, HIT - 0.3, RAKA_TENGAH, [0.0, 0, -1.9], RAKA_TOPLES), legA('jalanPayungR', T.lalu2 + 0.05, T.menyangkut - 0.05, RAKA_TOPLES, RAKA_TIRAI),
      legA('jalanPayungR', SHAKE + 0.5, T.itu - 0.1, RAKA_TIRAI, RAKA_AKHIR), leg(LEAN - 0.45, LEAN + 0.15, RAKA_AKHIR, [KERUPUK_LANTAI[0] - 0.45, 0, KERUPUK_LANTAI[2] + 0.55])];
    const curtained = t > T.tirainya + 0.08 && t < SHAKE;
    const rg: V3 | 'cam' = t < T.ia - 0.1 ? [X1 + 3, 1.0, (DOOR.z0 + DOOR.z1) / 2] : t < GRAB ? [STAND[0], 0.9, STAND[2]] : t < T.ibu ? 'cam'
      : t < T.tegurEnd ? adultF(IBU_DUDUK) : t < T.ahEnd ? 'cam' : t < HIT ? 'cam' : t < T.lalu2 ? [TOPLES_JATUH[0], 0.2, TOPLES_JATUH[2]] : t < T.adiknya ? [TIRAI.xr, 1.6, TIRAI.z]
      : t < T.tolong ? [BAYI_COT[0], 0.7, BAYI_COT[2]] : t < T.itu ? 'cam' : t < T.payung2 ? adultF(IBU_JELASKAN) : t < T.runcingEnd ? [RAKA_AKHIR[0], 1.9, RAKA_AKHIR[2]] : t < T.bahkan ? adultF(IBU_JELASKAN)
      : t < T.payung3 ? 'cam' : t < LEAN ? adultF(IBU_JELASKAN) : t < T.itu3 ? [KERUPUK_LANTAI[0], 0, KERUPUK_LANTAI[2]] : 'cam';
    const rView = spinning ? {view, dir} : t < GRAB - 0.75 ? {view: 'front' as const} : (t > LEAN - 0.5 && t < T.itu3 - 0.25) || (t > T.lalu2 && t < T.menyangkut + 0.2) || (t > SHAKE + 0.45 && t < T.itu + 0.2) ? {view: 'front' as const} : {};
    mover('raka', rLegs, rActs, {seed: 2, pace: 2.3, gaze: rg, held: held ? {R: held} : undefined, heldRot, sweat: (t > HIT && t < T.itu + 1) || curtained,
      talk: says(t, T.aku, T.akuEnd) || says(t, T.ah, T.ahEnd) || says(t, T.tolong, T.tolongEnd), ...rView}, 'grin');
    const rp = P[P.length - 1].p;
    fx.umbrella = held && held !== 'payungT' ? umbrellaAt(rp) : null;
    fx.pusar = spinning ? {p: [rp[0], 0.45, rp[2] + 0.05], k: 1} : null;
    if (t > T.ujungnya - 0.1 && t < T.runcingEnd + 0.6) fx.kilau = {p: [rp[0] + 0.05, 1.24, rp[2] + 0.14], k: t < T.runcingEnd + 0.3 ? cl((t - T.ujungnya + 0.1) / 0.5) : 1 - sm((t - T.runcingEnd - 0.3) / 0.3)};
    if (t > T.hidupku - 0.1 && t < SHAKE + 0.2) fx.awan = {p: [rp[0], 1.95, rp[2] + 0.05], k: sm((t - T.hidupku + 0.1) / 0.35) * (1 - sm((t - SHAKE) / 0.2))};
    // ---- Ibu ----
    const STAND_UP = T.beneran, PICKUP = T.menggendong - 0.15;
    const iActs: Act = [[0, 'idle', 'happy'], [F(T.berputar), 'idle', 'smirk'], [F(T.ibu), 'idle', 'neutral'], [F(T.tutup), 'talk', 'neutral'], [F(T.tegurEnd + 0.15), 'idle', 'neutral'],
      [F(T.mana), 'geleng', 'sad'], [F(T.ahEnd + 0.4), 'idle', 'neutral'], [F(HIT), 'idle', 'surprised'], [F(T.kerupuknya), 'idle', 'shock'], [F(T.lalu2 + 0.3), 'idle', 'worried'],
      [F(T.tirainya), 'idle', 'shock'], [F(T.adiknya + 0.4), 'idle', 'worried'], [F(T.menangis), 'idle', 'sad'], [F(T.tolong + 0.3), 'idle', 'surprised'],
      [F(PICKUP), 'hold', 'neutral'], [F(PICK), 'gendong', 'happy'], [F(T.tertawa), 'gendongTawa', 'grin'], [F(T.tawaI + 0.95), 'gendong', 'happy'],
      [F(T.payung2), 'gendongTunjuk', 'neutral'], [F(T.runcingEnd + 0.1), 'gendong', 'neutral'], [F(T.bahkan), 'gendong', 'worried'], [F(T.payung3), 'gendongTunjuk', 'happy'],
      [F(T.luarEnd + 0.2), 'gendong', 'happy'], [F(T.penting), 'gendong', 'proud']];
    const iTalk = says(t, T.tutup, T.tegurEnd) || says(t, T.itu, T.runcingEnd) || says(t, T.kalau, T.luarEnd);
    const ig: V3 | 'cam' = t < T.berputar ? [BAYI_COT[0], 0.65, BAYI_COT[2]] : t < T.adiknya ? kidF(t < HIT ? RAKA_TENGAH : RAKA_TOPLES) : t < T.tolong ? [BAYI_COT[0], 0.65, BAYI_COT[2]]
      : t < T.menggendong ? kidF(RAKA_TIRAI) : t < T.tawaI + 0.3 ? [BAYI_COT[0], 0.65, BAYI_COT[2]] : t < T.payung2 ? kidF(RAKA_AKHIR) : t < T.runcingEnd ? [RAKA_AKHIR[0], 1.25, RAKA_AKHIR[2]]
      : t < T.payung3 ? kidF(RAKA_AKHIR) : t < T.luarEnd ? [X1 + 1, 1.0, (DOOR.z0 + DOOR.z1) / 2] : t < T.penting ? kidF(RAKA_AKHIR) : 'cam';
    const baby = t < PICK ? undefined : t < T.itu + 0.5 ? (Math.floor(f / 4) % 2 ? 'bayiGN1' : 'bayiGN0') : t < T.tapi ? 'bayiG' : 'bayiGS';
    if (t < STAND_UP) add('iburaka', IBU_DUDUK, iActs, {sit: true, seed: 6, gaze: ig, talk: iTalk});
    else if (t < STAND_UP + 0.35) add('iburaka', lerp3(IBU_DUDUK, IBU_COT, sm((t - STAND_UP) / 0.35)), iActs, {seed: 6, gaze: ig, sit: t < STAND_UP + 0.15});
    else mover('iburaka', [leg(T.tawaI + 0.3, T.itu - 0.05, IBU_COT, IBU_JELASKAN)], iActs, {seed: 6, gaze: ig, talk: iTalk, aimL: (t > T.payung2 && t < T.runcingEnd + 0.1) || (t > T.payung3 && t < T.luarEnd + 0.2), held: baby ? {R: baby} : undefined, pace: 1.6}, 'happy');
  } else if (sh === 'akhir') {
    // ================= from then on, rain again: the teras, Bu Sri's warung =================
    fx.bayi = null; fx.stand = false;
    const OUT0 = T.sejak + 0.15, OUT1 = T.raka3 + 0.05, OPEN = T.membuka3 + 0.15, HIGH = T.ia3 - 0.2, W0 = T.ia3 + 0.05, W1 = T.warung + 0.55;
    const held = t < OPEN ? 'payungT' : t < HIGH ? openProp(t, OPEN) : 'payungL';
    const rActs: Act = [[0, 'payungHold', 'happy'], [F(OUT1), 'payungHold', 'happy'], [F(OPEN - 0.1), 'payung', 'grin'], [F(T.dan3), 'payung', 'happy'], [F(HIGH), 'payungTinggi', 'proud'], [F(W1), 'payungTinggi', 'happy']];
    const rTer2: V3 = [RAKA_TERAS[0] + 0.15, TERAS.h, 2.15], iTer2: V3 = [IBU_TERAS[0] + 0.05, TERAS.h, 2.55];
    mover('raka', [leg(OUT0, OUT1, RAKA_TERAS_PINTU, RAKA_TERAS), legA('jalanPayung', W0, W1, RAKA_TERAS, rTer2, [TX + 2.3, 0, 3.25], RAKA_WARUNG)], rActs,
      {seed: 2, pace: 2.0, held: {R: held}, heldRot: t > HIGH ? -0.75 + 0.9 * sm((t - W1 + 0.4) / 0.5) : 0, gaze: t < T.dan3 ? 'cam' : t < W0 ? adultF(IBU_TERAS) : t < W1 ? 'cam' : adultF(PENJUAL)}, 'happy', stepY);
    const rp = P[P.length - 1].p;
    fx.umbrella = held === 'payungL' ? umbrellaAt(rp, true) : held !== 'payungT' ? umbrellaAt(rp) : null;
    const I0 = T.dan3 - 0.35, I1 = T.hujan + 0.2;
    const iActs: Act = [[0, 'idle', 'happy'], [F(I1), 'idle', 'happy'], [F(T.ibu3), 'idle', 'proud'], [F(W1), 'wave', 'happy']];
    mover('iburaka', [leg(I0, I1, IBU_TERAS_PINTU, [TX + 1.0, TERAS.h, -0.5], [TX + 1.0, TERAS.h, 0.35], IBU_TERAS), leg(W0, W1, IBU_TERAS, iTer2, [TX + 2.6, 0, 2.85], IBU_WARUNG)], iActs,
      {seed: 6, pace: 1.7, basket: true, gaze: t < W0 ? kidF(RAKA_TERAS) : t < W1 ? 'cam' : adultF(PENJUAL)}, 'happy', stepY);
    add('busri', PENJUAL, [[0, 'idle', 'happy'], [F(T.sampai), 'wave', 'happy']], {seed: 9, gaze: t < T.sampai ? kidF(RAKA_TERAS) : kidF(RAKA_WARUNG)});
    fx.lamp = 0;
    void TX;
  }
  void COT; void TOPLES_JATUH;
  { const r = P.find((p) => p.who === 'raka' || p.who === 'tole'); if (r) CUR_UMB = fx.umbrella ?? umbrellaAt(r.p, sh === 'akhir'); }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
