// STAGE - "Jangan Menunjuk Kuburan, Nanti Jarinya Bengkak". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): sore (that dusk, the footpath past the kampung graveyard) | pagi (next morning, Agus's yard) |
// kilas (sepia: yesterday, Agus pokes the rangrang nest in the jambu tree) | pagi2 (back to the yard) | akhir (another dusk, the makam path).
// Myth framing: "kata orang tua dulu"; the graves are shown with respect (nobody steps on them, Kakek Darmo sweeps the walk).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {STOP, DARMO_SWEEP, DARMO_GATE, NISAN_A, AGUS_YARD, IBU_YARD, TIKA_GATE, UJANG_GATE, AGUS_NEST, NEST} from './kuburanData';
export {TOTAL, shotAt};

export type KFx = {mood: number; ants: {p: V3; s: number} | null; burst: {p: V3; k: number; word: string} | null; petal: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: KFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
type Act = Parameters<typeof seq>[1];

// ---- key moments (word starts) ----
export const T = {walk0: 3.31, stop: 14.3, tunjuk: 14.96, itu: 15.61, ituEnd: 17.91, tarik: 18.0, gus: 19.47, gusEnd: 22.37, ah: 22.46, ahEnd: 24.2,
  darmo: 24.3, bukan: 27.75, situ: 28.9, kalau: 31.07, salam: 33.64, salamEnd: 34.12, malu: 38.13,
  besok: 39.61, jari: 40.59, bengkak: 41.67, aduh: 42.56, aduhEnd: 43.62, ibu: 43.75, tawa: 45.28, itu2: 45.77, kan: 50.27,
  colok: 48.11, sarang: 48.59, garuk: 50.43, tawa2: 51.79, mitos: 53.95, tapi: 55.44, hormati: 57.7, semut: 59.22,
  sejak: 61.07, jempol: 62.68, pelan: 64.26};
const DX = 9.9;   // the kids walk in from the east along the path (x - DX -> their stop)

let LAST = 0; export const lastF = () => LAST;
export function stage(f: number): Stage {
  LAST = f;
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: KFx = {mood: 0, ants: null, burst: null, petal: false};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  const graves: V3 = [-80.6, 0.6, -2.4], kakekHead: V3 = [DARMO_GATE[0], 1.45, DARMO_GATE[2]];
  const agusHead = (p: V3): V3 => [p[0], 1.0, p[2]];

  if (sh === 'thumb') {
    // the thumbnail: Agus on the path at dusk holds up his swollen red finger, shocked; the old headstones and a kamboja behind him
    fx.mood = 0.2;
    add('agus', STOP.agus, [[0, 'show', 'shock']], {held: {R: 'bengkak'}, gaze: 'cam'});
  } else if (sh === 'sore' || sh === 'akhir') {
    const A = sh === 'akhir';
    fx.mood = A ? 0.28 : 0.15 + 0.12 * Math.min(1, t / 39);
    if (!A) {
      // the three walk home from mengaji along the path, sarong round the neck, sandals slapping; they stop at the makam
      const w0 = T.walk0, w1 = T.stop;
      const path = (s: V3): [number, number, number][] => [[F(w0), s[0] + DX, s[2]], [F(w1), s[0], s[2]]];
      const agusL: Act = [[0, 'idle', 'happy'], [F(w0), 'walk', 'happy'], [F(T.tunjuk), 'point', 'grin'], [F(T.tarik + 0.3), 'idle', 'surprised'],
        [F(T.ah), 'cross', 'smirk'], [F(26.0), 'idle', 'surprised'], [F(T.salam), 'jempol', 'happy'], [F(35.6), 'idle', 'neutral'], [F(T.malu), 'scratch', 'sad']];
      const agusGaze = (): PersonP['gaze'] => t < T.tunjuk ? [-84, 1.1, 2.3] : t < T.tarik ? (Math.floor((t - T.tunjuk) / 0.9) % 2 ? graves : NISAN_A) :
        t < T.ah ? agusHead(STOP.tika) : t < T.ahEnd ? 'cam' : t < T.salam ? kakekHead : t < 36.9 ? graves : 'cam';
      go('agus', path(STOP.agus), agusL, {gaze: agusGaze(), talk: says(t, T.itu, T.ituEnd) || says(t, T.ah, T.ahEnd)}, 'happy');
      const tikaL: Act = [[0, 'idle', 'happy'], [F(w0), 'walk', 'happy'], [F(T.tunjuk + 0.3), 'idle', 'worried'], [F(T.tarik), 'pull', 'worried'],
        [F(T.gus), 'shake', 'angry'], [F(21.0), 'talk', 'worried'], [F(T.ah), 'idle', 'worried'], [F(T.salam), 'jempol', 'happy'], [F(35.6), 'idle', 'happy']];
      go('tika', path(STOP.tika), tikaL, {gaze: t < T.tunjuk ? [-84, 1.1, 2.6] : t < T.ahEnd ? agusHead(STOP.agus) : t < T.salamEnd ? kakekHead : graves, talk: says(t, T.gus, T.gusEnd)}, 'happy');
      const ujangL: Act = [[0, 'idle', 'happy'], [F(w0), 'walk', 'happy'], [F(T.tunjuk + 0.4), 'idle', 'surprised'], [F(T.gus), 'idle', 'worried'],
        [F(T.ah + 0.6), 'shrug', 'neutral'], [F(26.0), 'idle', 'surprised'], [F(T.salam + 0.25), 'jempol', 'happy'], [F(35.6), 'idle', 'happy']];
      go('ujang', path(STOP.ujang), ujangL, {gaze: t < T.tunjuk ? [-84, 1.1, 2.6] : t < T.gus ? graves : t < T.darmo ? agusHead(STOP.agus) : t < T.salamEnd ? kakekHead : graves}, 'happy');
      // Kakek Darmo steps out from behind the bamboo fence (he was sweeping the walk) into the gate, the sapu lidi in hand
      if (t >= T.darmo) go('kakek', [[F(T.darmo), -77.6, 0.4], [F(25.5), DARMO_GATE[0], DARMO_GATE[2]]],
        [[0, 'walk', 'neutral'], [F(25.6), 'idle', 'neutral'], [F(T.bukan), 'talk', 'happy'], [F(T.situ), 'present', 'happy'], [F(30.4), 'talk', 'happy'],
          [F(T.kalau), 'jempol', 'happy'], [F(T.salam), 'idle', 'happy'], [F(36.2), 'sweep', 'happy']],
        {held: t < T.kalau || t >= T.salam ? {L: 'sapu'} : undefined, gaze: t < T.situ ? agusHead(STOP.agus) : t < 30.4 ? graves : t < 36.2 ? agusHead(STOP.agus) : [DARMO_GATE[0], 0, DARMO_GATE[2] - 1],
          talk: says(t, T.bukan, T.salamEnd)}, 'neutral');
    } else {
      // another dusk: the three pass the makam again; Agus points with his thumb, all three nod "permisi"; Kakek sweeps and smiles
      const path = (s: V3): [number, number, number][] => [[F(T.sejak), s[0] + 2.7, s[2]], [F(62.6), s[0], s[2]]];
      go('agus', path(STOP.agus), [[0, 'walk', 'happy'], [F(T.jempol), 'jempol', 'happy'], [F(T.pelan + 0.8), 'idle', 'happy']],
        {gaze: t < T.pelan ? graves : 'cam', talk: says(t, 65.4, 66.04)}, 'happy');
      go('tika', path(STOP.tika), [[0, 'walk', 'happy'], [F(T.pelan), 'jempol', 'happy'], [F(65.6), 'idle', 'happy']], {gaze: graves}, 'happy');
      go('ujang', path(STOP.ujang), [[0, 'walk', 'happy'], [F(T.pelan + 0.15), 'jempol', 'happy'], [F(65.7), 'idle', 'happy']], {gaze: graves}, 'happy');
      add('kakek', DARMO_SWEEP, [[0, 'sweep', 'happy'], [F(64.9), 'idle', 'happy']], {held: {L: 'sapu'}, gaze: t < 64.9 ? [DARMO_SWEEP[0], 0, DARMO_SWEEP[2] + 1] : agusHead(STOP.agus)});
    }
    fx.petal = !A && t > 12.0 && t < 15.5;
  } else if (sh === 'pagi' || sh === 'pagi2') {
    // next morning in Agus's yard: the swollen finger; Ibu looks, laughs; (pagi2) Tika and Ujang at the gate laugh too
    const P2 = sh === 'pagi2';
    if (!P2) {
      add('agus', AGUS_YARD, [[0, 'show', 'surprised'], [F(T.bengkak), 'show', 'shock'], [F(T.aduh), 'bounce', 'shock'], [F(T.aduhEnd), 'show', 'worried'], [F(45.3), 'idle', 'worried']],
        {held: t < 45.3 ? {R: 'bengkak'} : undefined, gaze: t < T.aduh ? [AGUS_YARD[0] - 0.2, 1.05, AGUS_YARD[2] + 0.35] : t < T.ibu ? 'cam' : agusHead(IBU_YARD), talk: says(t, T.aduh, T.aduhEnd)});
      // Ibu comes out from beside the house only at "Ibunya memeriksa", so she is not a big blurred shape behind Agus in the finger close-ups
      go('ibu1', [[F(42.85), 32.75, 0.75], [F(43.7), IBU_YARD[0], IBU_YARD[2]]], [[0, 'idle', 'neutral'], [F(43.7), 'idle', 'worried'], [F(T.ibu), 'pat', 'worried'], [F(T.tawa), 'laugh', 'grin'], [F(T.itu2), 'talk', 'happy']],
        {gaze: t < T.ibu ? agusHead(AGUS_YARD) : t < T.tawa ? [AGUS_YARD[0] - 0.1, 0.85, AGUS_YARD[2] + 0.3] : agusHead(AGUS_YARD), talk: says(t, T.itu2, T.kan + 0.3)});
      const bk = (t - T.bengkak) / 0.9;
      fx.burst = bk >= 0 && bk < 1 ? {p: [AGUS_YARD[0] - 0.05, 1.45, AGUS_YARD[2] + 0.4], k: bk, word: 'NYUT!'} : null;
    } else {
      add('agus', AGUS_YARD, [[0, 'scratch', 'sad'], [F(52.6), 'idle', 'sad'], [F(T.mitos), 'shrug', 'smirk'], [F(55.2), 'idle', 'happy'], [F(T.hormati), 'jempol', 'happy'], [F(59.1), 'idle', 'happy']],
        {gaze: t < 51.6 ? agusHead(IBU_YARD) : t < T.mitos ? [TIKA_GATE[0], 1.0, TIKA_GATE[2]] : t < T.hormati ? 'cam' : t < T.semut ? 'cam' : [NEST[0], NEST[1], NEST[2]]});
      add('ibu1', IBU_YARD, [[0, 'laugh', 'grin'], [F(52.4), 'idle', 'happy'], [F(T.tapi), 'proud', 'happy'], [F(57.6), 'idle', 'happy'], [F(T.semut), 'point', 'smirk'], [F(60.4), 'idle', 'happy']],
        {gaze: t < T.tapi ? agusHead(AGUS_YARD) : t < T.semut ? 'cam' : [NEST[0], NEST[1], NEST[2]]});
      add('tika', TIKA_GATE, [[0, 'idle', 'happy'], [F(T.tawa2), 'laugh', 'grin'], [F(54.6), 'idle', 'happy']], {gaze: agusHead(AGUS_YARD)});
      add('ujang', UJANG_GATE, [[0, 'idle', 'happy'], [F(T.tawa2 + 0.1), 'laugh', 'grin'], [F(54.8), 'idle', 'happy']], {gaze: agusHead(AGUS_YARD)});
    }
  } else if (sh === 'kilas') {
    // yesterday (sepia): Agus pokes a twig up into the rangrang nest in the jambu tree; the ants pour down onto his finger
    add('agus', AGUS_NEST, [[0, 'colok', 'grin'], [F(49.15), 'show', 'shock'], [F(49.8), 'bounce', 'shock']],
      {held: t < 49.15 ? {R: 'ranting'} : {R: 'bengkak'}, gaze: t < 49.15 ? [NEST[0], NEST[1], NEST[2]] : [AGUS_NEST[0] - 0.15, 1.1, AGUS_NEST[2] + 0.35]});
    const a = Math.min(1, Math.max(0, (t - T.sarang) / 0.6));
    fx.ants = t >= T.sarang ? {p: [AGUS_NEST[0] + 0.32, 0.85 + 0.45 * (1 - a), AGUS_NEST[2] + 0.25], s: 0.12 + 0.07 * a} : null;   // beside his face, on the hand with the twig
    const gk = (t - 49.15) / 0.9;
    fx.burst = gk >= 0 && gk < 1 ? {p: [AGUS_NEST[0] - 0.15, 1.5, AGUS_NEST[2] + 0.4], k: gk, word: 'GIGIT!'} : null;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: sh === 'kilas' ? ['sepia2'] : []   /* engine v3.5: 'sepia2' = a stronger flashback tint */, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
