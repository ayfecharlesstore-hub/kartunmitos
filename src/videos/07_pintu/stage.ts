// STAGE - "Jangan Duduk di Depan Pintu, Nanti Susah Jodoh". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time changes): rumah (one afternoon at Sari's rumah panggung) -> besok (the next day) -> lusa (the day after:
// Ibu, the open door, Bayu climbs the stairs) -> sekarang (now: Sari on a chair in the yard, the door left open).
// Myth framing: "kata orang tua dulu"; the jodoh is a little winged heart that bumps into Sari in the doorway and bounces back.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {SARI_SIT, IBU_WIN, IBU_DOOR, GATE_STOP, LANE_Z, DOOR_X, FLOOR, CHAIRS, STAIR, stairY} from './pintuData';
export {TOTAL, shotAt};

export type HeartS = {p: V3; s: number; sq: number; tilt: number};
export type PFx = {door: number; heart: HeartS | null; chairs: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: PFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
type Act = Parameters<typeof seq>[1];

// the heart's flight in 'rumah': from the lane to the doorway (21.7-23.9), bumps into Sari (23.9-25.3), bounces back out (26.15-26.95)
const H_LANE: V3 = [31.6, 2.6, 8.4], H_DOOR: V3 = [DOOR_X + 0.05, 2.05, 0.75], H_OUT: V3 = [33.5, 4.2, 9.5];
export function heartRumah(t: number): HeartS | null {
  if (t < 21.6 || t > 27.0) return null;
  const bob = 0.06 * Math.sin(t * 9);
  if (t < 23.9) { const u = sm((t - 21.6) / 2.3), p = L3(H_LANE, H_DOOR, u); return {p: [p[0] + 0.3 * Math.sin(u * 7), p[1] + bob + 0.25 * Math.sin(u * Math.PI), p[2]], s: 0.42, sq: 0, tilt: 0.15 * Math.sin(t * 5)}; }
  if (t < 26.15) { const k = t - 23.9, hit = Math.exp(-k * 5) * Math.sin(k * 30);   // bump, recoil a little, hover confused
    return {p: [H_DOOR[0] + 0.08 * Math.sin(t * 6), H_DOOR[1] + 0.05 * Math.sin(t * 4), H_DOOR[2] + 0.18 * cl(k * 3)], s: 0.42, sq: k < 0.25 ? 1 - k / 0.25 : 0, tilt: 0.4 * hit + 0.12 * Math.sin(t * 3)}; }
  const u = sm((t - 26.15) / 0.8), p = L3([H_DOOR[0], H_DOOR[1], H_DOOR[2] + 0.18], H_OUT, u);
  return {p: [p[0], p[1] + 0.6 * Math.sin(u * Math.PI), p[2]], s: 0.42 * (1 - 0.5 * u), sq: 0, tilt: -0.6 * u};
}
/** where the heart is (for the camera's 'prop:heart') */
let LAST = 0; export const lastF = () => LAST;
export function heartAt(f: number): V3 { const st = stage(f); return st.fx.heart?.p ?? [DOOR_X, 2.1, 0.8]; }

export function stage(f: number): Stage {
  LAST = f;
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: PFx = {door: 0.55, heart: null, chairs: false};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk a path (frame, x, z) on the ground or the stairs (y follows the treads) */
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, stairY(x, z), z], L, o);
  };
  const sari = (list: Act, o: Partial<PersonP> = {}) => add('gadis', SARI_SIT, list, {sit: true, ...o});
  const kacang = {L: 'kacang'}, rujak = {L: 'rujak'}, keranjang = {L: 'rambutan'};
  const sariFace: V3 = [DOOR_X, FLOOR + 1.25, 0.2];

  if (sh === 'thumb') {
    // the thumbnail: Sari blocks the doorway with her peanuts; Bayu below at the gate with his rambutans, scratching his head; the heart bounces off her
    sari([[0, 'peel', 'happy']], {held: kacang, gaze: [DOOR_X + 0.4, 1.0, 2.0]});
    add('pemuda', [31.1, 0, 3.6], [[0, 'scratch', 'worried']], {held: keranjang, gaze: 'cam'});
    fx.heart = {p: [DOOR_X + 0.6, 2.35, 1.05], s: 0.6, sq: 0.3, tilt: 0.4};
  } else if (sh === 'rumah') {
    // Sari on the sill: peanuts -> rujak -> daydreaming -> answers Ibu -> back to peeling (blind to the heart and to Bayu)
    const sl: Act = [[0, 'idle', 'happy'], [F(7.9), 'peel', 'happy'], [F(9.4), 'eat', 'happy'], [F(10.8), 'think', 'neutral'], [F(13.9), 'idle', 'surprised'],
      [F(17.0), 'shrug', 'grin'], [F(18.6), 'talk', 'grin'], [F(20.6), 'peel', 'happy'], [F(24.0), 'peel', 'surprised'], [F(24.6), 'peel', 'happy']];
    sari(sl, {held: t >= 9.4 && t < 10.8 ? rujak : t < 10.8 || t >= 20.6 ? kacang : undefined, talk: says(t, 17.0, 20.5),
      gaze: t >= 10.8 && t < 13.9 ? [DOOR_X + 3, 4.5, 8] : t >= 13.9 && t < 20.6 ? [IBU_WIN[0], IBU_WIN[1] + 1.3, IBU_WIN[2]] : [DOOR_X + 0.4, 1.0, 2.0]});
    // Ibu at the kitchen window, spatula in hand: scolds, then crosses her arms
    add('ibu1', IBU_WIN, [[0, 'idle', 'neutral'], [F(12.8), 'idle', 'angry'], [F(13.95), 'talk', 'angry'], [F(17.0), 'cross', 'angry'], [F(20.6), 'idle', 'neutral']],
      {held: t < 17.0 ? {R: 'sutil'} : undefined, talk: says(t, 13.95, 16.9), gaze: sariFace});
    // the hook: Nenek and Kakek pass along the lane; Nenek wags a finger at the girl in the doorway
    if (t < 12.6) go('nenek', [[0, 36.5, 6.6], [F(12.5), 18.5, 6.6]], [[0, 'walk', 'worried'], [F(2.0), 'point', 'worried'], [F(4.4), 'walk', 'worried']], {gaze: t < 6 ? sariFace : undefined, pace: 0.8}, 'worried');
    if (t < 12.6) go('kakek', [[0, 37.6, 7.3], [F(12.5), 19.8, 7.3]], [[0, 'walk', 'neutral']], {gaze: t > 2 && t < 6 ? sariFace : undefined, pace: 0.8}, 'neutral');
    // a neighbour with a bucket crosses the lane while Ibu scolds; two kids peek over the fence when Bayu stops
    if (t >= 12.6 && t < 21.1) go('ibu3', [[F(12.6), 22.5, 7.4], [F(21.0), 38.5, 7.4]], [[0, 'walk', 'grin']], {held: {R: 'ember'}, gaze: t > 14 && t < 17 ? [IBU_WIN[0], 2.6, IBU_WIN[2]] : undefined}, 'grin');
    // Bayu: walks in with his basket, stops at the gate, scratches his head, pretends to just walk on
    const bl: Act = [[0, 'walk', 'happy'], [F(31.7), 'walk', 'grin'], [F(37.15), 'idle', 'surprised'], [F(37.7), 'scratch', 'worried'], [F(39.0), 'walk', 'grin']];
    if (t < 26.6) { /* not on the lane yet */ } else if (t < 39.0) go('pemuda', [[F(26.6), 44.5, LANE_Z], [F(37.15), GATE_STOP[0], GATE_STOP[2]]], bl, {held: keranjang, gaze: t > 31.6 ? sariFace : undefined}, 'happy');
    else go('pemuda', [[F(39.0), GATE_STOP[0], GATE_STOP[2]], [F(39.6), 29.6, LANE_Z], [F(41.5), 26.0, LANE_Z]], [[0, 'walk', 'grin']], {held: keranjang, gaze: 'cam'}, 'grin');
    if (t > 34) { add('anak2', [35.6, 0, 3.75], [[0, 'idle', 'grin'], [F(37.7), 'bounce', 'grin']], {gaze: [GATE_STOP[0], 1.3, GATE_STOP[2]]}); add('bocah2', [36.4, 0, 3.8], [[0, 'idle', 'happy'], [F(37.8), 'bounce', 'grin']], {gaze: [GATE_STOP[0], 1.3, GATE_STOP[2]]}); }
    fx.heart = heartRumah(t);
  } else if (sh === 'besok') {
    // the next day: Bayu comes again, stops hopefully at the gate; Sari is still on the sill, eating rujak
    sari([[0, 'eat', 'happy']], {held: rujak, gaze: [DOOR_X + 2, 1.2, 3]});
    go('pemuda', [[F(40.5), 34.5, LANE_Z], [F(41.6), 31.0, GATE_STOP[2]]], [[0, 'walk', 'happy'], [F(41.6), 'idle', 'happy'], [F(42.6), 'shrug', 'sad']], {held: keranjang, gaze: t > 41.3 ? sariFace : undefined}, 'happy');
  } else if (sh === 'lusa') {
    // the day after: Bayu waits at the gate -> Ibu in the doorway behind Sari, slaps her forehead, points at Bayu ->
    // Sari jumps up and steps aside -> the door swings wide open -> Bayu climbs the stairs with his rambutans
    const up = 50.05, inside: V3 = [DOOR_X - 0.6, FLOOR, -1.0], go_in = 50.75;
    if (t < up) sari([[0, 'peel', 'neutral'], [F(47.0), 'peel', 'surprised'], [F(49.6), 'idle', 'shock']], {held: t < 49.6 ? kacang : undefined, gaze: t >= 47.0 ? [GATE_STOP[0], 1.3, GATE_STOP[2]] : [DOOR_X + 0.4, 1.0, 2.0]});
    else { const take: V3 = [DOOR_X - 0.15, FLOOR, -0.15], u = sm((t - go_in) / 0.75), stand: V3 = [DOOR_X, FLOOR, 0.1];
      // she gets up off the step (onto the tread below the sill, then up onto the sill) so nothing jumps, then steps inside
      const rz = 0.45 + (stand[2] - 0.45) * sm((t - up) / 0.3), rise: V3 = [DOOR_X, stairY(DOOR_X, rz), rz];
      const p = t < up + 0.3 ? rise : t < 53.2 ? L3(stand, inside, u) : L3(inside, take, sm((t - 53.2) / 0.6));
      add('gadis', p, [[0, 'idle', 'shock'], [F(go_in), 'walk', 'shock'], [F(go_in + 0.8), 'idle', 'surprised'], [F(53.2), 'walk', 'happy'], [F(53.85), 'idle', 'happy'], [F(55.2), 'idle', 'grin']],
        {held: t >= 54.6 ? keranjang : undefined, gaze: t < 52.0 ? [GATE_STOP[0], 1.3, GATE_STOP[2]] : t < 53.2 ? [DOOR_X, 1.3, 1.2] : t < 55.2 ? [DOOR_X + 0.3, FLOOR + 1.4, 0.3] : [27, 1.4, 4]}); }
    const ibuDoor: V3 = [DOOR_X, FLOOR, -0.15], ibuP: V3 = t < 49.75 ? ibuDoor : L3(ibuDoor, [DOOR_X + 0.5, FLOOR, -1.4], sm((t - 49.75) / 0.7));
    if (t > 45.3) add('ibu1', ibuP, [[0, 'idle', 'neutral'], [F(46.2), 'facepalm', 'tired'], [F(47.0), 'point', 'happy'], [F(49.6), 'idle', 'happy'], [F(49.75), 'walk', 'happy'], [F(50.45), 'present', 'happy'], [F(52.5), 'idle', 'happy']],
      {talk: says(t, 47.0, 49.6), gaze: t < 46.2 ? [GATE_STOP[0], 1.3, GATE_STOP[2]] : t < 47 ? 'cam' : [GATE_STOP[0], 1.3, GATE_STOP[2]]});
    // Bayu: waits, then walks through the gate and climbs (y follows the treads), and hands Sari the basket
    const climb: [number, number, number][] = [[F(52.0), GATE_STOP[0], GATE_STOP[2]], [F(52.55), DOOR_X + 0.15, 2.4], [F(53.75), DOOR_X + 0.25, 0.3]];
    const bl: Act = [[0, 'idle', 'sad'], [F(47.4), 'idle', 'surprised'], [F(50.9), 'idle', 'happy'], [F(52.0), 'walk', 'happy'], [F(54.2), 'give', 'happy'], [F(54.7), 'idle', 'happy']];
    go('pemuda', climb, bl, {held: t < 54.6 ? keranjang : undefined, gaze: t < 52 ? sariFace : t < 55.2 ? [DOOR_X - 0.3, FLOOR + 1.3, -0.3] : [27, 1.4, 4]}, 'happy');
    fx.door = 0.55 + 0.45 * sm((t - 50.4) / 0.6);
    // the heart comes back, rides above Bayu up the stairs and flies in through the open door, then flutters between them
    if (t >= 51.6) { const b = P.find((p) => p.who === 'pemuda')!, over: V3 = [b.p[0] + 0.35, b.p[1] + 2.05, b.p[2] + 0.2], hover: V3 = [DOOR_X - 0.02, FLOOR + 1.95, 0.0];
      const u = sm((t - 54.0) / 0.8), p = L3(over, hover, u), bob = 0.06 * Math.sin(t * 8);
      fx.heart = {p: [p[0], p[1] + bob, p[2]], s: 0.36 * Math.min(1, (t - 51.6) / 0.4), sq: 0, tilt: 0.15 * Math.sin(t * 4)}; }
    // neighbours at the fence, smiling (outside the gate path)
    const elderGaze: V3 | 'cam' = t > 55.9 && t < 57.6 ? 'cam' : [DOOR_X, 2.4, 0];   // the elders turn to us: "kata orang tua dulu ada benarnya"
    if (t > 53.5) { add('nenek', [28.5, 0, 3.85], [[0, 'idle', 'happy']], {gaze: elderGaze}); add('kakek', [26.9, 0, 4.0], [[0, 'idle', 'grin']], {gaze: elderGaze});
      add('ibu3', [27.7, 0, 3.85], [[0, 'idle', 'happy']], {gaze: elderGaze}); add('anak2', [35.0, 0, 3.75], [[0, 'bounce', 'grin']], {gaze: [DOOR_X, 2.4, 0]}); add('bocah2', [35.8, 0, 3.8], [[0, 'cheer', 'happy']], {gaze: [DOOR_X, 2.4, 0]}); }
  } else {
    // now: Sari on a chair in the yard eating rambutan, Bayu on the other chair, Ibu smiling in the wide-open door
    fx.door = 1; fx.chairs = true;
    add('gadis', [CHAIRS[0][0], 0, CHAIRS[0][2]], [[0, 'eat', 'happy']], {sit: true, held: keranjang, gaze: [CHAIRS[1][0], 1.0, CHAIRS[1][2]]});
    add('pemuda', [CHAIRS[1][0], 0, CHAIRS[1][2]], [[0, 'idle', 'grin'], [F(62.8), 'talk', 'happy']], {sit: true, gaze: [CHAIRS[0][0], 1.0, CHAIRS[0][2]]});
    add('ibu1', [DOOR_X + 0.2, FLOOR, -0.35], [[0, 'proud', 'happy']], {gaze: [CHAIRS[0][0], 1.0, CHAIRS[0][2]]});
  }
  void STAIR;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
