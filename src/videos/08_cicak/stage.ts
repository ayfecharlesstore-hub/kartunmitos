// STAGE - "Kejatuhan Cicak, Tanda Bakal Sial". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): kelas (one morning in kelas 4) -> semalam (flashback: last night in Doni's room) ->
// nilai (back in class: the test comes back, Doni scores 100; the cicak on the ceiling with its own little test).
// Myth framing: "kata orang tua dulu"; the gecko is just a gecko (it falls, sits on Doni's head, runs back up the wall).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {SEATS, DONI, DONI_HEAD, GURU_BOARD, GURU_DESK, C_START, C_STOP, C_FRONT, C_END, CEIL, X0, COLS, ROWS, DESK, BOARD, K_SEAT, TDESK} from './cicakData';
import type {CicakP} from './cicakKit';
export {TOTAL, shotAt};

export type CFx = {board: [number, number]; cicak: CicakP | null; plok: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: CFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const L3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
type Act = Parameters<typeof seq>[1];

const KIDS = ['murid1', 'murid2', 'murid3', 'murid4', 'murid5', 'murid6', 'murid7', 'murid8', 'murid9'] as const;
const BOARD_PT: V3 = [(BOARD.x0 + BOARD.x1) / 2, 1.35, BOARD.z];
const book = (w: string): V3 => { const s = SEATS[w]; return [s[0], 0.36, s[2] - 0.32]; };
const DONI_FACE: V3 = [DONI[0], 0.62, DONI[2]];
const PLOK = 12.8;   // the gecko lands on Doni's head ("Plok!")
// on his head it clings to the top of his forehead, just in front of the head card, belly down, facing the camera side (-z)
const HEAD_SPOT: V3 = [DONI_HEAD[0], DONI_HEAD[1] + 0.02, DONI_HEAD[2] - 0.1], HEAD_TILT: V3 = [-0.55, 0, 0];

// ---------------- the gecko ----------------
const HOP_DESK: V3 = [COLS[0] - 0.38, DESK.h, ROWS[0] - 0.05], DESK_EDGE: V3 = [COLS[0] - DESK.w / 2 - 0.02, DESK.h, ROWS[0] - 0.05];
const FLOOR_PT: V3 = [COLS[0] - DESK.w / 2 - 0.25, 0, ROWS[0] - 0.05], WALL_FOOT: V3 = [X0, 0.05, ROWS[0] - 0.05], WALL_TOP: V3 = [X0, CEIL - 0.04, ROWS[0] - 0.05];
const CEIL_IN: V3 = [X0 + 0.25, CEIL, ROWS[0] - 0.1];
export function cicakAt(t: number, sh: string): CicakP | null {
  const walk = t * 14, blink = (t * 10) % 37 < 1.2;
  if (sh === 'thumb') return {p: HEAD_SPOT, surf: 'floor', head: Math.PI + 0.35, spin: HEAD_TILT, look: -0.3, flail: 0.15, s: 1.15};
  if (sh === 'semalam') return null;
  if (sh === 'nilai') {   // on the ceiling over the class with its own tiny test sheet
    return {p: C_END, surf: 'ceil', head: Math.PI * 0.8, walk: 0, look: 0.3 * Math.sin(t * 1.3), blink, paper: true, s: 1.15};
  }
  // kelas
  if (t < 9.05) return {p: C_START, surf: 'ceil', head: -2.2, walk: 0, look: 0.35 * Math.sin(t * 0.9), blink, s: 1.15};
  if (t < 11.45) { const u = sm((t - 9.05) / 2.4); return {p: L3(C_START, C_STOP, u), surf: 'ceil', head: Math.atan2(C_STOP[0] - C_START[0], C_STOP[2] - C_START[2]), walk, s: 1.15}; }
  if (t < 11.85) return {p: C_STOP, surf: 'ceil', head: Math.atan2(C_STOP[0] - C_START[0], C_STOP[2] - C_START[2]), walk: 0, look: 0.4 * Math.sin((t - 11.45) * 12), s: 1.15};
  if (t < PLOK) { const u = cl((t - 11.85) / (PLOK - 11.85)), y = CEIL - (CEIL - HEAD_SPOT[1]) * u * u;   // falls (gravity), tumbling, legs out
    return {p: [C_STOP[0], y - 0.04 * Math.sin(u * Math.PI), C_STOP[2] + (HEAD_SPOT[2] - C_STOP[2]) * u], surf: 'free', head: 0.4, spin: [Math.PI * (1 - u) + u * u * 0.3, u * 2.4, Math.PI * (1 - u) * 0.6], flail: 1, s: 1.15}; }
  if (t < 18.05) { const k = t - PLOK; return {p: HEAD_SPOT, surf: 'floor', head: Math.PI + 0.3 * Math.sin(k * 1.4), spin: HEAD_TILT, look: -0.3 + 0.3 * Math.sin(k * 2), squash: k < 0.3 ? Math.sin(k / 0.3 * Math.PI) * 0.8 : 0, flail: k < 0.5 ? 0.6 * (1 - k / 0.5) : 0, blink, s: 1.15}; }
  if (t < 18.45) { const u = (t - 18.05) / 0.4, p = L3(HEAD_SPOT, HOP_DESK, u); return {p: [p[0], p[1] + 0.25 * Math.sin(u * Math.PI), p[2]], surf: 'floor', head: -1.2, flail: 0.5, s: 1.15}; }
  if (t < 19.0) return {p: L3(HOP_DESK, DESK_EDGE, sm((t - 18.45) / 0.55)), surf: 'floor', head: -Math.PI / 2, walk, s: 1.15};
  if (t < 19.3) { const u = (t - 19.0) / 0.3, p = L3(DESK_EDGE, FLOOR_PT, u); return {p: [p[0], p[1] + 0.1 * Math.sin(u * Math.PI), p[2]], surf: 'floor', head: -Math.PI / 2, flail: 0.4, s: 1.15}; }
  if (t < 20.6) return {p: L3(FLOOR_PT, WALL_FOOT, sm((t - 19.3) / 1.3)), surf: 'floor', head: -Math.PI / 2, walk: walk * 1.4, s: 1.15};
  if (t < 22.6) return {p: L3(WALL_FOOT, WALL_TOP, sm((t - 20.6) / 2.0)), surf: 'wall', wallNx: 1, head: -Math.PI / 2, walk, s: 1.15};
  if (t < 23.0) return {p: L3(WALL_TOP, CEIL_IN, (t - 22.6) / 0.4), surf: 'ceil', head: Math.PI / 2, walk, s: 1.15};
  if (t < 25.0) return {p: L3(CEIL_IN, C_FRONT, sm((t - 23.0) / 2.0)), surf: 'ceil', head: Math.atan2(C_FRONT[0] - CEIL_IN[0], C_FRONT[2] - CEIL_IN[2]), walk, s: 1.15};
  if (t < 37.0) return {p: C_FRONT, surf: 'ceil', head: 0.6, walk: 0, look: 0.4 * Math.sin(t * 0.8), blink, s: 1.15};
  if (t < 40.0) return {p: L3(C_FRONT, C_END, sm((t - 37.0) / 3.0)), surf: 'ceil', head: Math.atan2(C_END[0] - C_FRONT[0], C_END[2] - C_FRONT[2]), walk, s: 1.15};
  return {p: C_END, surf: 'ceil', head: Math.PI * 0.8, walk: 0, blink, s: 1.15};
}
let LAST = 0; export const lastF = () => LAST;
export function cicakPos(f: number): V3 { const t = f / 30, c = cicakAt(t, shotAt(f).name); return c ? c.p : C_END; }

/** whiteboard: [lines written, eighths of the line being written] */
function boardAt(t: number, sh: string): [number, number] {
  if (sh !== 'kelas') return [4, 0];
  if (t < 6.3) return [1, 8];
  const k = (t - 6.3) / 0.9;   // one line every 0.9 s while he writes (6.3 .. 9.0)
  if (k >= 3) return [4, 0];
  return [1 + Math.floor(k), Math.floor((k % 1) * 8)];
}

export function stage(f: number): Stage {
  LAST = f;
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: CFx = {board: boardAt(t, sh), cicak: cicakAt(t, sh), plok: sh === 'kelas' ? cl((t - PLOK) / 0.7, 0, 1) : 0};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const kid = (w: string, list: Act, o: Partial<PersonP> = {}) => add(w, SEATS[w], list, {sit: true, ...o});
  const pen = {R: 'pensil'};

  if (sh === 'thumb') {
    // the thumbnail: the gecko sits on Doni's head; Doni frozen in shock, his seatmate points and screams, the class stares
    add('guru', [-0.2, 0, -2.2], [[0, 'idle', 'surprised']], {gaze: DONI_HEAD, held: {R: 'spidol'}});
    kid('doni', [[0, 'idle', 'shock']], {gaze: [DONI_HEAD[0], 1.4, DONI_HEAD[2] + 0.2], sweat: true});
    const look = {gaze: DONI_HEAD};
    kid('murid1', [[0, 'point', 'shock']], look); kid('murid2', [[0, 'ears', 'shock']], look); kid('murid3', [[0, 'point', 'grin']], look);
    kid('murid4', [[0, 'point', 'shock']], look); kid('murid5', [[0, 'ears', 'surprised']], look); kid('murid6', [[0, 'bounce', 'grin']], look);
    kid('murid7', [[0, 'idle', 'surprised']], look); kid('murid8', [[0, 'point', 'grin']], look); kid('murid9', [[0, 'idle', 'shock']], look);
  } else if (sh === 'kelas' || sh === 'nilai') {
    const K = sh === 'kelas';
    // ---- Pak Guru: writes on the board -> turns at the fall -> back to the board -> caps his marker, fetches the test sheets, announces
    //      the surprise test -> (nilai) stands proudly next to Doni's desk
    if (K) {
      const gl: Act = [[0, 'point', 'neutral'], [F(12.8), 'idle', 'surprised'], [F(15.3), 'cross', 'angry'], [F(18.6), 'point', 'neutral'], [F(28.8), 'idle', 'smirk'],
        [F(30.2), 'hold', 'smirk'], [F(30.8), 'walk', 'smirk'], [F(32.2), 'present', 'happy'], [F(34.6), 'proud', 'smirk'], [F(36.5), 'idle', 'happy']];
      const toDesk = t >= 30.8;
      if (!toDesk) add('guru', GURU_BOARD, gl, {held: {R: 'spidol'}, gaze: t < 12.8 || (t >= 18.6 && t < 28.8) ? BOARD_PT : t < 18.6 ? DONI_HEAD : [0, 0.6, 0.5]});
      else go('guru', [[F(30.8), GURU_BOARD[0], GURU_BOARD[2]], [F(32.2), GURU_DESK[0], GURU_DESK[2]]], gl,
        {held: t >= 32.1 ? {R: 'kertas'} : undefined, talk: says(t, 31.55, 34.56), gaze: [0, 0.6, 0.4]}, 'smirk');
    } else {
      const g0: V3 = [2.6, 0, -1.6], g1: V3 = [0.25, 0, -1.5];   // he walks across the front (side view), not away from the camera
      go('guru', [[F(43.29), g0[0], g0[2]], [F(43.6), g0[0], g0[2]], [F(45.2), g1[0], g1[2]]], [[0, 'idle', 'happy'], [F(43.6), 'walk', 'happy'], [F(45.2), 'proud', 'happy'], [F(47.7), 'point', 'smirk'], [F(50.4), 'proud', 'happy']],
        {gaze: t < 45.2 ? DONI_FACE : t < 50.4 ? 'cam' : DONI_FACE}, 'happy');
    }
    // ---- Doni
    if (K) {
      const dl: Act = [[0, 'peel', 'neutral'], [F(PLOK), 'idle', 'shock'], [F(15.3), 'idle', 'shock'], [F(18.6), 'slump', 'worried'], [F(19.8), 'idle', 'worried'],
        [F(21.6), 'cross', 'worried'], [F(23.4), 'hold', 'worried'], [F(25.0), 'peel', 'worried'], [F(34.6), 'idle', 'surprised'], [F(36.5), 'idle', 'neutral'], [F(39.9), 'proud', 'grin']];
      kid('doni', dl, {held: t < PLOK || (t >= 23.4 && t < 34.6) ? (t >= 23.4 && t < 25.0 ? {L: 'pensil', R: 'pensil'} : pen) : undefined, sweat: t >= 18.6 && t < 34.6,
        gaze: t < PLOK ? book('doni') : t < 18.1 ? [DONI_HEAD[0], 1.5, DONI_HEAD[2] + 0.1] : t < 19.8 ? 'cam' : t < 21.6 ? book('doni') : t < 23.4 ? SEATS.murid1 : t < 25 ? [DONI[0], 0.45, DONI[2] - 0.15] : t < 30.2 ? book('doni') : t < 39.9 ? [-0.45, 1.1, -2.4] : 'cam'});
    } else {
      kid('doni', [[0, 'cheer', 'happy'], [F(44.0), 'present', 'proud'], [F(47.7), 'proud', 'grin'], [F(50.4), 'idle', 'happy']], {held: t < 44.0 ? {R: 'nilai100'} : {R: 'nilai100'}, gaze: t < 47.7 ? 'cam' : t < 50.4 ? 'cam' : [DONI_HEAD[0], 2.6, DONI_HEAD[2]]});
    }
    // ---- the class
    const writeL = (w: string, o = 0): Act => [[0, 'peel', 'neutral'], [F(PLOK + o * 0.03), 'idle', 'surprised']];
    for (const [i, w] of KIDS.entries()) {
      const near = w === 'murid1' || w === 'murid4' || w === 'murid5';
      let list: Act, held: PersonP['held'], gaze: PersonP['gaze'], talk = false;
      if (K) {
        // heboh: everyone reacts differently; whisper: murid5 to murid4; haaah / facepalm / slump at the surprise test
        const heboh: Act[number][] = [[F(15.3 + (i % 3) * 0.05), (['bounce', 'point', 'cheer', 'ears', 'point', 'bounce', 'cheer', 'point', 'bounce'] as const)[i], (['shock', 'grin', 'happy', 'shock', 'grin', 'happy', 'grin', 'shock', 'happy'] as const)[i]]];
        list = [...writeL(w, i), ...heboh, [F(18.6), 'idle', 'neutral'], [F(19.8 + (i % 4) * 0.1), 'peel', 'neutral'], [F(34.6), 'ears', 'shock'], [F(35.3 + (i % 3) * 0.06), 'facepalm', 'tired'], [F(36.5 + (i % 4) * 0.08), 'slump', 'sad']];
        if (w === 'murid1') list = [...writeL(w), [F(14.6), 'point', 'shock'], [F(15.3), 'point', 'grin'], [F(18.6), 'idle', 'neutral'], [F(21.0), 'give', 'happy'], [F(23.4), 'eat', 'happy'], [F(25.0), 'peel', 'neutral'], [F(34.6), 'ears', 'shock'], [F(35.3), 'facepalm', 'tired'], [F(36.5), 'slump', 'sad']];
        if (w === 'murid5') list = [...writeL(w, 4), [F(15.3), 'cheer', 'grin'], [F(16.45), 'talk', 'smirk'], [F(18.6), 'idle', 'neutral'], [F(19.8), 'peel', 'neutral'], [F(34.6), 'ears', 'shock'], [F(35.3), 'facepalm', 'tired'], [F(36.5), 'slump', 'sad']];
        if (w === 'murid4') list = [...writeL(w, 3), [F(15.3), 'ears', 'shock'], [F(16.45), 'idle', 'worried'], [F(18.6), 'idle', 'neutral'], [F(19.8), 'peel', 'neutral'], [F(34.6), 'ears', 'shock'], [F(35.3), 'facepalm', 'tired'], [F(36.5), 'slump', 'sad']];
        if (w === 'murid2') list = [...writeL(w, 1), [F(15.3), 'point', 'grin'], [F(18.6), 'idle', 'neutral'], [F(19.8), 'peel', 'neutral'], [F(34.6), 'ears', 'shock'], [F(35.3), 'facepalm', 'tired'], [F(36.5), 'slump', 'sad']];
        if (w === 'murid6' || w === 'murid9') list = [...writeL(w, i), ...heboh, [F(18.6), 'idle', 'neutral'], [F(20.5), 'bounce', 'grin'], [F(23.0), 'peel', 'neutral'], [F(34.6), 'ears', 'shock'], [F(35.3), 'facepalm', 'tired'], [F(36.5), 'slump', 'sad']];
        held = w === 'murid1' && t >= 21.0 && t < 25.0 ? {R: 'kerupuk'} : (t < PLOK || (t >= 19.8 && t < 34.6)) ? pen : undefined;
        talk = (w === 'murid1' && says(t, 14.6, 15.27)) || (w === 'murid5' && says(t, 16.45, 18.6));
        gaze = t < PLOK ? (i % 2 ? book(w) : BOARD_PT) : t < 18.6 ? (w === 'murid5' && t >= 16.45 ? SEATS.murid4 : DONI_HEAD) : t < 19.8 ? DONI_FACE
          : w === 'murid1' && t >= 21.0 && t < 23.4 ? DONI_FACE : t < 28.8 ? (i % 2 ? book(w) : BOARD_PT) : t < 34.6 ? [-0.2, 1.1, -2.2] : t < 36.5 ? 'cam' : book(w);
        if (w === 'murid1' && t >= 14.6 && t < 15.3) gaze = DONI_HEAD;
      } else {
        // nilai: the test sheets came back; Doni's 100 - some cheer for him, some look at their own sheet with a sigh
        const cheer = i % 3 === 0;
        list = cheer ? [[0, 'cheer', 'happy'], [F(46.0 + i * 0.1), 'idle', 'happy']] : [[0, 'hold', 'sad'], [F(45.4 + i * 0.07), 'idle', 'tired'], [F(49.5), 'idle', 'happy']];
        held = cheer ? undefined : {R: 'kertas'}; gaze = cheer || t > 49.5 ? DONI_FACE : book(w);
      }
      kid(w, list, {held, talk, gaze});
      void near;
    }
  } else {
    // semalam: Doni alone in his room at night, writing his times tables by the desk lamp, then grinning: hafal
    add('doni', K_SEAT, [[0, 'peel', 'neutral'], [F(42.6), 'cheer', 'grin']], {sit: true, held: t < 42.6 ? pen : undefined, gaze: t < 42.6 ? [K_SEAT[0], 0.36, K_SEAT[2] + 0.4] : 'cam'});
  }
  void TDESK;
  autoGaze(P, []);
  return {people: P, carts: [], extra: sh === 'semalam' ? ['sepia'] : [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
