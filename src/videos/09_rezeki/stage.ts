// STAGE - "Jangan Bangun Kesiangan, Rezeki Dipatok Ayam". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): subuh (the yard at dawn, Si Jalu on the coop) | pasar (the pasar subuh, Rina's lapak) |
// kamar (one dawn in Rina's bedroom: Jalu crows at the window, she pulls the blanket over her head) | telat (the same room, broad day) |
// pasarsiang (the empty market) | teras (back home: the tray on the balai, Jalu pecks a klepon) | alarm (next dawn, three clocks) |
// pasar2 (the pasar subuh again: sold out before sunrise) | akhir (dawn, the yard: Jalu's own klepon, he pays with a crow).
// Myth framing: "kata orang tua dulu"; Jalu is just a rooster (he struts, pecks, crows).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {RINA_BALAI, TRAY_BALAI, JALU_BALAI, KANDANG_TOP, KANDANG_DOOR, RINA_BED, LEDGE, OUT_Z, RINA_LAPAK, STALLS, CLOCKS, BALAI} from './rezekiData';
import type {JaluP} from './rezekiKit';
export {TOTAL, shotAt};

export type RFx = {jalu: JaluP | null; tray: {p: V3; n: number} | null; plate: number; blanket: {over: number; chin: number}; ring: number; stock: number;
  lamp: number; mood: number; burst: {p: V3; k: number; word: string} | null; sun: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: RFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
type Act = Parameters<typeof seq>[1];

// ---- key moments (word starts) ----
export const T = {crow1: 15.69, pull: 17.73, lima: 18.55, limaEnd: 19.86, bangun: 26.91, tinggi: 28.53, lari: 29.14, taruh: 36.2, datang: 38.95,
  patok1: 39.54, patok2: 39.86, hilang: 40.99, rezeki: 41.46, jalu: 43.62, jaluEnd: 44.91, tepuk: 45.26, alarm: 47.55, habis: 51.01, terbit: 52.45, kokok: 63.2};
export const PECK_SPOT: V3 = [TRAY_BALAI[0] + 0.05, TRAY_BALAI[1] + 0.06, TRAY_BALAI[2] + 0.12];
export const PLATE_P: V3 = [33.35, BALAI.h + 0.01, 0.82];

// ---------------- Si Jalu ----------------
const hopTo = (a: V3, b: V3, u: number, hgt = 0.35): V3 => { const p = L3(a, b, sm(u)); return [p[0], p[1] + hgt * Math.sin(Math.PI * cl(u)), p[2]]; };
export function jaluAt(t: number, sh: string): JaluP | null {
  if (sh === 'thumb') return {p: JALU_BALAI, dir: [-1, 0.2], pose: 'sly', klepon: true, s: 0.6};
  if (sh === 'subuh') return {p: KANDANG_TOP, dir: [-1, 0.25], pose: t < 1.66 ? 'idle' : t < 3.0 ? 'proud' : t < 4.33 ? 'idle' : 'sly'};
  if (sh === 'kamar') {
    const below: V3 = [LEDGE[0] - 0.1, 0, LEDGE[2] - 0.5];
    if (t < 13.5) return null;
    if (t < 13.95) return {p: hopTo(below, LEDGE, (t - 13.5) / 0.45, 0.25), dir: [-1, 0], pose: 'flap'};
    if (t < T.crow1) return {p: LEDGE, dir: [-1, 0.3], pose: t < 14.6 ? 'idle' : 'proud'};
    if (t < 16.95) return {p: LEDGE, dir: [-1, 0.3], pose: 'crow'};
    if (t < 19.97) return {p: LEDGE, dir: [-1, 0.3], pose: t > 17.7 && t < 19.0 ? 'sly' : 'idle'};
    if (t < 23.4) return {p: LEDGE, dir: [1, 0.2], pose: 'proud'};
    return {p: LEDGE, dir: [1, 0], pose: 'idle'};
  }
  if (sh === 'teras') {
    const run0 = 37.75, run1 = 38.95, hop1 = 39.3, foot: V3 = [JALU_BALAI[0] + 0.45, 0, JALU_BALAI[2] + 0.3];
    if (t < run0) return null;
    if (t < run1) { const u = (t - run0) / (run1 - run0), p = L3(KANDANG_DOOR, foot, u); return {p, dir: [-1, -0.05], pose: 'walk'}; }
    if (t < hop1) return {p: hopTo(foot, JALU_BALAI, (t - run1) / (hop1 - run1), 0.3), dir: [-1, 0], pose: 'flap'};
    const pk = (t >= T.patok1 && t < T.patok1 + 0.2) || (t >= T.patok2 && t < T.patok2 + 0.22);
    const has = t >= T.patok2 + 0.1;
    if (t < T.jalu + 0.2) return {p: JALU_BALAI, dir: [-1, 0.1], pose: pk ? 'peck' : has ? (t < T.rezeki ? 'sly' : 'proud') : 'idle', klepon: has && !pk};
    const off: V3 = [JALU_BALAI[0] + 0.5, 0, JALU_BALAI[2] + 0.45], away: V3 = [38.6, 0, 1.7];
    if (t < T.jalu + 0.5) return {p: hopTo(JALU_BALAI, off, (t - T.jalu - 0.2) / 0.3, 0.2), dir: [1, 0.3], pose: 'flap', klepon: true};
    return {p: L3(off, away, cl((t - T.jalu - 0.5) / 1.3)), dir: [1, 0.1], pose: 'walk', klepon: true};
  }
  if (sh === 'akhir') {
    const pk = t < 62.3 && ((t - 60.2) % 0.55) < 0.2 && t > 60.2;
    return {p: JALU_BALAI, dir: [-1, 0.15], pose: t >= T.kokok - 0.05 ? 'crow' : pk ? 'peck' : t > 61.07 ? 'proud' : 'idle'};
  }
  return null;
}

let LAST = 0; export const lastF = () => LAST;
export function stage(f: number): Stage {
  LAST = f;
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: RFx = {jalu: jaluAt(t, sh), tray: null, plate: 0, blanket: {over: 0, chin: 0.55}, ring: 0, stock: 1, lamp: 0, mood: 0, burst: null, sun: 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const tray = {R: 'nampan'}, basket = {R: 'rambutan'};
  const jp = fx.jalu ? [fx.jalu.p[0], fx.jalu.p[1] + 0.3, fx.jalu.p[2]] as V3 : undefined;

  if (sh === 'thumb') {
    // the thumbnail: Jalu on the balai with a klepon in his beak, the tray beside him; Rina points, shocked
    fx.tray = {p: TRAY_BALAI, n: 4};
    add('rina', [32.6, 0, 1.5], [[0, 'point', 'shock']], {gaze: jp});
  } else if (sh === 'subuh') {
    // the yard at dawn: the house still dark, Jalu on the neighbour's coop roof; the first neighbour already off to the market
    fx.mood = 0.62;
    go('ibu1', [[F(0.4), 23.8, 5.7], [F(5.25), 31.6, 5.7]], [[0, 'walk', 'happy']], {held: basket, gaze: [40, 1.2, 5.7]}, 'happy');
  } else if (sh === 'pasar' || sh === 'pasar2') {
    const P2 = sh === 'pasar2';
    fx.mood = P2 ? 0.62 - 0.5 * sm((t - 51.2) / 2.6) : 0.62; fx.lamp = P2 ? 1 - sm((t - 52.2) / 1.5) : 1;
    fx.stock = P2 ? 1 - sm((t - 49.0) / (T.habis - 49.0)) : 1; fx.sun = P2 ? sm((t - 51.6) / 4.0) : 0;
    // the sellers around her (same row: sayur, buah; opposite row: ikan, bumbu)
    const sellers: [string, Act][] = [['ibu2', [[0, 'idle', 'happy'], [F(P2 ? 50.2 : 7.4), 'give', 'happy'], [F(P2 ? 51.0 : 8.4), 'idle', 'happy']]],
      ['darto', [[0, 'talk', 'happy'], [F(P2 ? 50.6 : 7.8), 'idle', 'happy'], [F(P2 ? 55.0 : 9.6), 'cross', 'smirk']]],
      ['tetangga1', [[0, 'idle', 'neutral'], [F(P2 ? 49.8 : 6.2), 'shake', 'happy'], [F(P2 ? 50.9 : 7.3), 'idle', 'happy']]],
      ['nenek', [[0, 'idle', 'happy'], [F(P2 ? 53.0 : 9.0), 'pat', 'happy']]]];
    STALLS.forEach((s, i) => add(sellers[i][0], s.seller, sellers[i][1], {gaze: [s.seller[0], 1.0, s.seller[2] + s.face * 1.5]}));
    if (!P2) {
      // Rina shows her kue to the first buyers of the morning
      add('rina', RINA_LAPAK, [[0, 'idle', 'happy'], [F(6.85), 'present', 'happy'], [F(8.6), 'proud', 'proud'], [F(9.8), 'idle', 'happy']],
        {gaze: t < 6.85 ? [-80.7, 1.3, 0.85] : t < 8.6 ? [-80, 0.8, 0] : 'cam'});
      add('ibu3', [-81.35, 0, 0.65], [[0, 'point', 'happy'], [F(7.4), 'idle', 'happy'], [F(8.3), 'give', 'happy'], [F(9.2), 'idle', 'happy']], {gaze: [-80, 1.3, -0.85]});
      add('kakek', [-78.65, 0, 0.65], [[0, 'idle', 'happy'], [F(7.36), 'point', 'happy'], [F(8.4), 'idle', 'happy']], {gaze: [-79.5, 0.8, 0]});
      add('gadis', [-77.55, 0, 0.55], [[0, 'idle', 'happy'], [F(7.9), 'point', 'happy'], [F(8.9), 'idle', 'happy']], {held: basket, gaze: [-77.9, 1.0, -0.6]});
    } else {
      // pasar2: a crowd at Rina's lapak; she sells out before sunrise, then speaks the moral
      add('rina', RINA_LAPAK, [[0, 'give', 'happy'], [F(49.7), 'idle', 'happy'], [F(49.95), 'give', 'grin'], [F(50.6), 'idle', 'happy'], [F(T.habis), 'cheer', 'grin'],
        [F(T.terbit), 'proud', 'proud'], [F(54.28), 'idle', 'happy'], [F(56.6), 'present', 'happy'], [F(58.29), 'point', 'smirk'], [F(59.25), 'proud', 'happy']],
        {gaze: t < T.habis ? [-80.4, 1.2, 0.9] : t < 54.28 ? 'cam' : t < 56.6 ? [-79.0, 1.2, 1.0] : 'cam'});
      const buy: [string, V3, number][] = [['ibu1', [-81.35, 0, 0.65], 0], ['pemuda', [-79.0, 0, 0.5], 1], ['bapak', [-81.9, 0, 1.4], 2], ['anak1', [-81.2, 0, 1.35], 3], ['ibu3', [-78.95, 0, 1.3], 4], ['tetangga3', [-78.25, 0, 1.15], 5]];
      for (const [w, p, i] of buy) add(w, p, [[0, i % 2 ? 'point' : 'idle', 'happy'], [F(49.3 + i * 0.25), 'give', 'happy'], [F(50.2 + i * 0.25), 'idle', 'happy'], [F(T.habis + 0.1 * i), i % 3 === 0 ? 'cheer' : 'idle', 'grin'],
        [F(53.5 + i * 0.3), i < 3 ? 'eat' : 'idle', 'happy']], {gaze: [-80, 1.3, -0.85]});
    }
  } else if (sh === 'kamar' || sh === 'telat' || sh === 'alarm') {
    // Rina's bedroom: asleep sitting up against the pillow (head on the headboard), the blanket over her lap
    const K = sh === 'kamar', A = sh === 'alarm';
    fx.mood = K ? 0.7 - 0.25 * sm((t - 19.9) / 6) : A ? 0.72 : 0; fx.lamp = K || A ? 1 : 0;
    let over = 0, chin = 0.55;
    if (K) {
      over = t < T.pull ? 0 : t < 18.1 ? sm((t - T.pull) / 0.37) : t < 18.48 ? 1 : t < 18.72 ? 1 - sm((t - 18.48) / 0.24) : t < 19.9 ? 0 : sm((t - 19.9) / 0.4);
      chin = t < T.pull ? 0.55 : 0.55 + 0.45 * sm((t - T.pull) / 0.37);
      add('rina', RINA_BED, [[0, 'slump', 'closed'], [F(T.crow1 + 0.1), 'ears', 'tired'], [F(16.95), 'slump', 'closed'], [F(17.19), 'pull', 'tired'], [F(18.5), 'idle', 'tired'], [F(19.9), 'slump', 'closed']],
        {sit: true, gaze: t > 15.7 && t < 17 ? [LEDGE[0], LEDGE[1] + 0.3, LEDGE[2]] : t > 18.5 && t < 19.9 ? 'cam' : [RINA_BED[0], 0.5, 0.4], talk: says(t, T.lima, T.limaEnd)});
      // neighbours on the path behind the house, off to the market with their baskets (seen through the window)
      const walkers: [string, number, PersonP['held']][] = [['ibu3', 22.0, basket], ['tetangga2', 23.0, {R: 'ember'}], ['bapak', 23.9, basket]];
      for (const [w, t0, held] of walkers) if (t >= t0) go(w, [[F(t0), 84.5, OUT_Z], [F(t0 + 6.5), 76.0, OUT_Z]], [[0, 'walk', 'happy']], {held, gaze: [70, 1.2, OUT_Z]}, 'happy');
    } else if (sh === 'telat') {
      over = t < T.bangun ? 1 : 1 - sm((t - T.bangun) / 0.2); chin = 0.55;
      add('rina', RINA_BED, [[0, 'slump', 'closed'], [F(T.bangun), 'idle', 'shock'], [F(27.85), 'ears', 'shock'], [F(T.tinggi), 'bounce', 'shock']],
        {sit: true, gaze: t < 27.75 ? 'cam' : [81.1, 2.2, -4]});
    } else {
      chin = 0.6;
      add('rina', RINA_BED, [[0, 'slump', 'closed'], [F(T.alarm + 0.15), 'idle', 'surprised'], [F(48.15), 'cheer', 'grin']],
        {sit: true, gaze: t < T.alarm + 0.15 ? [RINA_BED[0], 0.5, 0.4] : t < 48.15 ? CLOCKS[1] : 'cam'});
      fx.ring = t >= T.alarm && t < 48.45 ? 1 : 0;
      fx.burst = t >= T.alarm && t < T.alarm + 0.9 ? {p: [CLOCKS[1][0] + 0.05, CLOCKS[1][1] + 0.42, CLOCKS[1][2] + 0.15], k: (t - T.alarm) / 0.9, word: 'KRING!'} : null;
    }
    fx.blanket = {over, chin};
  } else if (sh === 'pasarsiang') {
    // the empty market: Rina runs in with her tray, the last buyers leave, the stall next door packs up
    fx.stock = 0;
    go('rina', [[F(28.98), -74.6, 1.95], [F(30.95), -79.7, 1.5]], [[0, 'walk', 'worried'], [F(31.0), 'idle', 'worried'], [F(32.0), 'idle', 'sad'], [F(34.44), 'slump', 'sad']],
      {held: tray, gaze: t < 31.0 ? [-86, 1.2, 1.6] : t < 32.0 ? [-80, 0.9, 0] : t < 33.4 ? [-84, 1.2, 2.6] : t < 34.44 ? STALLS[0].seller : 'cam'}, 'worried');
    go('ibu3', [[F(28.98), -82.2, 2.35], [F(34.4), -87.5, 2.45]], [[0, 'walk', 'happy']], {held: basket, gaze: [-90, 1.2, 2.9]}, 'happy');
    go('kakek', [[F(28.98), -82.9, 2.75], [F(34.4), -87.0, 2.8]], [[0, 'walk', 'neutral']], {gaze: [-90, 1.2, 3.1]}, 'neutral');
    add('ibu2', STALLS[0].seller, [[0, 'idle', 'neutral'], [F(33.4), 'pull', 'tired'], [F(34.6), 'pat', 'tired']], {gaze: [STALLS[0].seller[0], 0.8, 0]});
    add('darto', STALLS[1].seller, [[0, 'shake', 'neutral'], [F(33.6), 'pull', 'neutral'], [F(34.8), 'idle', 'tired']], {gaze: [STALLS[1].seller[0], 0.8, 0]});
    add('nenek', STALLS[3].seller, [[0, 'pat', 'tired'], [F(32.6), 'idle', 'sad']], {gaze: [-79.7, 1.2, 1.5]});
  } else if (sh === 'teras') {
    // back home: Rina walks in from the gate, sets the tray on the balai, sits; Jalu comes and pecks; "Jalu! Itu daganganku!"
    const sat = t >= 36.95;
    fx.tray = t >= 36.72 ? {p: TRAY_BALAI, n: t >= T.patok2 + 0.1 ? 4 : 5} : null;
    const rl: Act = [[0, 'tiredWalk', 'sad'], [F(36.3), 'give', 'sad'], [F(36.95), 'slump', 'sad'], [F(T.rezeki), 'idle', 'shock'], [F(42.6), 'idle', 'angry'],
      [F(T.jalu), 'point', 'angry'], [F(T.jaluEnd), 'idle', 'tired'], [F(T.tepuk - 0.12), 'facepalm', 'tired']];
    const rg: PersonP['gaze'] = t < 36.3 ? [33.5, 0.7, 0.8] : t < 36.95 ? TRAY_BALAI : t < T.rezeki ? [32.4, 0.1, 2.4] : t < T.jaluEnd ? jp : 'cam';
    if (!sat) go('rina', [[F(35.2), 30.45, 2.7], [F(36.3), 32.5, 1.32]], rl, {held: t < 36.72 ? tray : undefined, gaze: rg}, 'sad');
    else { const stand = t >= T.jalu; /* stands up mid-whip (camera key 43.62), stays up to the cut */ add('rina', stand ? [32.55, 0, 1.32] : RINA_BALAI, rl, {sit: !stand, gaze: rg, talk: says(t, T.jalu, T.jaluEnd)}); }
    // peck bursts
    const b1 = (t - T.patok1) / 0.3, b2 = (t - T.patok2) / 0.4;
    fx.burst = b2 >= 0 && b2 < 1 ? {p: [PECK_SPOT[0] + 0.1, PECK_SPOT[1] + 0.28, PECK_SPOT[2] + 0.1], k: b2, word: 'PATOK!'} : b1 >= 0 && b1 < 1 ? {p: [PECK_SPOT[0] - 0.05, PECK_SPOT[1] + 0.24, PECK_SPOT[2] + 0.1], k: b1, word: 'PATOK!'} : null;
  } else if (sh === 'akhir') {
    // dawn again: Rina leaves for the market with a full tray; Jalu has his own klepon on a plate, and pays with a crow
    fx.mood = 0.58; fx.tray = null; fx.plate = t < 60.75 ? 1 : 0;
    add('rina', [32.5, 0, 1.6], [[0, 'idle', 'happy'], [F(61.07), 'wave', 'grin'], [F(62.2), 'idle', 'happy'], [F(T.kokok + 0.1), 'cheer', 'grin']], {held: tray, gaze: jp});
    go('tetangga2', [[F(60.09), 26.4, 5.7], [F(63.87), 32.0, 5.7]], [[0, 'walk', 'happy']], {held: {R: 'ember'}, gaze: [40, 1.2, 5.7]}, 'happy');
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
void PECK_SPOT;
