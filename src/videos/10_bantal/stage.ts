// STAGE - "Jangan Duduk di Atas Bantal, Nanti Bisulan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): sore (the ruang tamu one afternoon: Udin on the bantal watching cartoons, Nenek scolds)
// -> malam (Udin's bedroom that night: restless) -> pagi (the ruang tamu next morning: the bentol, panic, neighbours, Ibu shakes the
// pillow, the lost remote falls out) -> akhir (some evening later: Udin on the bare stool, Nenek on the bantal watching sinetron).
// Myth framing: "kata orang tua dulu"; the bump is just the remote.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {X1, DOOR, SCREEN, BANTAL_H, UDIN_SEAT, NENEK_SEAT, BANTAL_DINGKLIK, BANTAL_KURSI, IBU_P, UDIN_P, REMOTE_FLOOR, UDIN_BED} from './bantalData';
export {TOTAL, shotAt};

export type BFx = {tod: 'sore' | 'pagi' | 'akhir' | 'malam'; tv: 'kartun' | 'sinetron' | 'off'; lamp: boolean; bantal: {p: V3; ry: number; squash: number} | null;
  remote: {p: V3; ry: number; rx: number} | null; bentol: number; bentolP: V3; blanket: {over: number; chin: number}; burst: {p: V3; k: number; word: string} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: BFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {udinIn: 8.3, teriak: 11.62, teriakEnd: 13.5, mitos: 14.76, mitosEnd: 16.5, bentol: 20.74, bulat: 21.66, panikU: 23.4, panikI: 24.26, menang: 25.0,
  tetangga: 26.36, sirih: 28.04, bedak: 29.42, ibuAmbil: 29.95, kibas: 30.78, jatuh: 32.3, lantai: 33.16, remote: 33.8, hilang: 34.74, bukan: 36.32, bekas: 37.82,
  udinAkhir: 39.46, bantalLagi: 42.2, sekarang: 42.96, nenek: 45.32, sinetron: 45.7};
export const LAND = 32.62;   // the remote hits the floor ("jatuh")

const UDIN_FACE: V3 = [UDIN_P[0], 0.62, UDIN_P[2]], NENEK_FACE: V3 = [NENEK_SEAT[0], 0.95, NENEK_SEAT[2]], IBU_FACE: V3 = [IBU_P[0], 1.25, IBU_P[2]];
const TVP: V3 = [SCREEN[0], SCREEN[1], SCREEN[2]];
const DOOR_Z = (DOOR.z0 + DOOR.z1) / 2;
// neighbours: who, spot, entry time, held prop, act when they arrive
const TETANGGA: [string, V3, number, string | undefined][] = [
  ['anak1', [-1.3, 0, 1.95], 26.2, undefined], ['ibu1', [-0.45, 0, 2.45], 26.65, 'sirih'], ['ibu3', [0.35, 0, 2.65], 27.1, 'bedak'], ['bapak', [1.25, 0, 2.85], 27.6, undefined],
  ['tetangga1', [2.0, 0, 3.0], 28.1, undefined], ['gadis', [-2.3, 0, 1.2], 28.6, undefined], ['kakek', [2.35, 0, 1.25], 29.2, undefined]];
/** remote while falling out of the pillow (from Ibu's hands) and on the floor */
function remoteAt(t: number): BFx['remote'] {
  if (t < T.jatuh) return null;
  const top: V3 = [IBU_P[0] - 0.15, 0.72, IBU_P[2] - 0.05];
  if (t < LAND) { const u = (t - T.jatuh) / (LAND - T.jatuh); return {p: [top[0] + (REMOTE_FLOOR[0] - top[0]) * u, top[1] + (REMOTE_FLOOR[1] - top[1]) * u * u, top[2] + (REMOTE_FLOOR[2] - top[2]) * u], ry: 0.6 + 4 * u, rx: 2.5 * u}; }
  const b = t - LAND, hop = b < 0.25 ? 0.05 * Math.sin(b / 0.25 * Math.PI) : 0;
  return {p: [REMOTE_FLOOR[0], REMOTE_FLOOR[1] + hop, REMOTE_FLOOR[2]], ry: 0.6 + 4 + (b < 0.25 ? b * 2 : 0.5), rx: 0};
}

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: BFx = {tod: 'sore', tv: 'off', lamp: false, bantal: null, remote: null, bentol: 0, bentolP: [0, 0, 0], blanket: {over: 0, chin: 0.7}, burst: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const onBantal = (p: V3): V3 => [p[0], p[1] + BANTAL_H, p[2]];

  if (sh === 'thumb') {
    // the thumbnail: Udin grinning on the bantal with kerupuk, Nenek out of her chair pointing and shouting
    fx.tod = 'sore'; fx.tv = 'kartun'; fx.bantal = {p: BANTAL_DINGKLIK, ry: 0, squash: 1};
    add('udinkecil', onBantal(UDIN_SEAT), [[0, 'cheer', 'grin']], {sit: true, gaze: 'cam', held: {R: 'kerupuk'}});
    add('nenek', [-0.55, 0, 1.0], [[0, 'point', 'rage']], {gaze: UDIN_FACE, sweat: false});
  } else if (sh === 'sore') {
    fx.tod = 'sore'; fx.tv = 'kartun';
    const sat = t >= T.udinIn;
    fx.bantal = {p: BANTAL_DINGKLIK, ry: 0, squash: sat ? 1 : 0};
    // Nenek in her armchair: busy hands (peeling peanuts) -> looks out to us ("kata orang tua dulu") -> points at the bantal -> the scolding
    add('nenek', NENEK_SEAT, [[0, 'peel', 'neutral'], [F(3.52), 'idle', 'smug'], [F(4.88), 'present', 'smug'], [F(7.34), 'point', 'angry'], [F(8.44), 'peel', 'neutral'],
      [F(10.9), 'idle', 'surprised'], [F(T.teriak), 'point', 'rage'], [F(13.52), 'cross', 'angry'], [F(T.mitos + 0.4), 'facepalm', 'tired'], [F(16.2), 'cross', 'smug']],
      {sit: true, talk: says(t, T.teriak, T.teriakEnd), gaze: t < 3.52 ? [NENEK_SEAT[0] + 0.1, 0.4, NENEK_SEAT[2] - 0.25] : t < 7.34 ? 'cam' : t < 8.44 ? BANTAL_DINGKLIK : t < 10.9 ? TVP : [UDIN_SEAT[0], 0.75, UDIN_SEAT[2]]});
    // Udin: on the bantal (already sat down while the camera was on Nenek), munching kerupuk at the cartoon -> startled -> grin -> "cuma mitos"
    if (sat) add('udinkecil', onBantal(UDIN_SEAT), [[0, 'eat', 'happy'], [F(10.38), 'bounce', 'grin'], [F(11.0), 'eat', 'happy'], [F(T.teriak + 0.1), 'idle', 'shock'], [F(13.52), 'idle', 'grin'],
      [F(T.mitos), 'shrug', 'smirk'], [F(15.6), 'wave', 'grin']],
      {sit: true, held: t < T.teriak + 0.1 || t >= 15.6 ? {R: 'kerupuk'} : undefined, talk: says(t, T.mitos, T.mitosEnd),
        gaze: t < T.teriak + 0.1 ? TVP : t < 13.52 ? NENEK_FACE : t < T.mitos ? 'cam' : NENEK_FACE});
  } else if (sh === 'malam') {
    fx.tod = 'malam'; fx.tv = 'off';
    fx.blanket = {over: 0, chin: 0.25};
    add('udinkecil', UDIN_BED, [[0, 'squirm', 'worried'], [F(17.82), 'squirm', 'tired'], [F(18.42), 'squirm', 'sad']], {sit: true, gaze: t < 18.42 ? [UDIN_BED[0], 1.6, UDIN_BED[2] + 1.5] : 'cam', sweat: t > 18.0});
  } else if (sh === 'pagi') {
    fx.tod = 'pagi'; fx.tv = 'off';
    // the bantal still on the stool; Ibu takes it at ibuAmbil and shakes it out
    if (t < T.ibuAmbil) fx.bantal = {p: BANTAL_DINGKLIK, ry: 0, squash: 0};
    fx.remote = remoteAt(t);
    fx.bentolP = [UDIN_P[0] + 0.16, 0.3, UDIN_P[2] + 0.06];
    fx.bentol = t >= T.bentol && t < T.panikU ? cl((t - T.bentol) / 1.2, 0.01, 0.99) : t >= T.bukan && t < 39.3 ? cl((t - T.bukan) / 1.2, 0.01, 0.99) : 0;
    if (t >= T.remote && t < T.remote + 0.9) fx.burst = {p: [REMOTE_FLOOR[0] + 0.12, 0.3, REMOTE_FLOOR[2]], k: (t - T.remote) / 0.9, word: 'REMOTE!'};
    // Udin: holds his bottom, shocked -> panics -> neighbours fuss -> stares at the remote -> facepalm, embarrassed grin
    add('udinkecil', UDIN_P, [[0, 'rub', 'worried'], [F(T.bentol), 'rub', 'shock'], [F(T.panikU), 'bounce', 'shock'], [F(T.panikI), 'rub', 'worried'], [F(T.tetangga), 'idle', 'worried'],
      [F(T.jatuh), 'idle', 'surprised'], [F(T.remote), 'point', 'shock'], [F(T.bukan), 'facepalm', 'tired'], [F(T.bekas), 'scratch', 'grin']],
      {gaze: t < T.panikU ? 'cam' : t < T.tetangga ? IBU_FACE : t < T.jatuh ? [-0.45, 1.2, 2.45] : t < T.bukan ? REMOTE_FLOOR : t < T.bekas ? 'cam' : IBU_FACE});
    // Ibu: walks in from the kitchen side? no - she stands by Udin: panic -> takes the pillow -> shakes it -> stares at the remote -> laughs
    add('ibu2', IBU_P, [[0, 'idle', 'worried'], [F(T.panikI), 'ears', 'shock'], [F(25.4), 'idle', 'worried'], [F(T.ibuAmbil - 0.4), 'give', 'neutral'], [F(T.ibuAmbil), 'hold', 'angry'],
      [F(T.kibas), 'flap', 'angry'], [F(T.lantai), 'hold', 'surprised'], [F(T.remote), 'point', 'shock'], [F(T.bukan), 'cheer', 'grin']],
      {held: t >= T.ibuAmbil && t < T.remote ? {R: 'bantal'} : undefined, gaze: t < T.ibuAmbil - 0.4 ? UDIN_FACE : t < T.kibas ? BANTAL_DINGKLIK : t < T.jatuh ? [IBU_P[0] + 0.5, 1.0, IBU_P[2]] : t < T.bukan ? REMOTE_FLOOR : UDIN_FACE});
    // Nenek in her armchair: knew it -> tersenyum menang -> stares at the remote -> pretends nothing
    add('nenek', NENEK_SEAT, [[0, 'cross', 'smug'], [F(T.menang), 'proud', 'smug'], [F(T.tetangga), 'cross', 'smug'], [F(T.remote), 'idle', 'surprised'], [F(T.bukan), 'idle', 'fake'], [F(T.bekas), 'lookSide', 'fake']],
      {sit: true, gaze: t < T.menang ? UDIN_FACE : t < T.tetangga ? 'cam' : t < T.remote ? UDIN_FACE : t < T.bekas ? REMOTE_FLOOR : [NENEK_SEAT[0] - 1, 1.6, NENEK_SEAT[2] - 1]});
    // neighbours come in through the door (staggered), stop at their spots, fuss over Udin, then gape at the remote and laugh
    for (const [i, [w, spot, t0, held]] of TETANGGA.entries()) {
      if (t < t0 - 1.6) continue;
      const a: V3 = [X1 + 0.6, 0, DOOR_Z + 4.6], b: V3 = [X1 - 0.5, 0, DOOR_Z], back = spot[2] > 2.2 && spot[0] < 1.5;   // the back row walks in behind Ibu
      const m: V3 = back ? [1.6, 0, 2.8] : b, l1 = Math.hypot(m[0] - b[0], m[2] - b[2]) / 1.1, dur = 0.9 + l1 + Math.hypot(spot[0] - m[0], spot[2] - m[2]) / 1.1;
      const arrive = t0 + dur, giver = w === 'ibu1' ? T.sirih : w === 'ibu3' ? T.bedak : 0;
      const list: Act = [[0, 'walk', 'worried'], [F(arrive), giver ? 'hold' : (i % 2 ? 'scratch' : 'idle'), 'worried'], ...(giver ? [[F(Math.max(arrive, giver)), 'give', 'happy'] as Act[number], [F(Math.max(arrive, giver) + 1.4), 'hold', 'worried'] as Act[number]] : []),
        [F(T.remote + 0.05 * i), 'idle', 'surprised'], [F(T.bukan + 0.08 * i), i % 3 === 2 ? 'facepalm' : 'cheer', 'grin']];
      go(w, [[F(t0 - 1.6), a[0], a[2]], [F(t0 + 0.45), X1 + 0.55, DOOR_Z], [F(t0 + 0.9), b[0], b[2]], ...(back ? [[F(t0 + 0.9 + l1), m[0], m[2]] as [number, number, number]] : []), [F(arrive), spot[0], spot[2]]], list,
        {held: held && t < T.remote ? {R: held} : undefined, gaze: t < arrive ? [spot[0] - 2, 1.2, spot[2]] : t < T.jatuh ? UDIN_FACE : t < T.bukan ? REMOTE_FLOOR : UDIN_FACE}, 'worried');
    }
  } else {
    // akhir: some evening later - the lamp on, sinetron on the TV; Udin on the bare stool, the bantal on Nenek's armchair under Nenek
    fx.tod = 'akhir'; fx.tv = 'sinetron'; fx.lamp = true;
    fx.bantal = {p: BANTAL_KURSI, ry: 0, squash: 1};
    add('udinkecil', UDIN_SEAT, [[0, 'eat', 'happy'], [F(40.78), 'proud', 'smug'], [F(T.bantalLagi), 'cross', 'smug'], [F(T.sekarang + 0.6), 'point', 'grin']],
      {sit: true, held: t < 40.78 ? {R: 'kerupuk'} : undefined, gaze: t < 40.78 ? TVP : t < T.sekarang + 0.6 ? 'cam' : NENEK_FACE});
    add('nenek', onBantal(NENEK_SEAT), [[0, 'peel', 'sad'], [F(T.nenek), 'idle', 'shock'], [F(T.sinetron), 'peel', 'sad']],
      {sit: true, gaze: t >= T.nenek && t < T.sinetron ? 'cam' : TVP, sweat: t >= T.sinetron});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
