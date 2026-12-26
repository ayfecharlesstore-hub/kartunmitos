// STAGE - "Makan Harus Habis, Nanti Nasinya Menangis". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: what old people say, the rice on the plate cries) -> siang (lunch in the
// dapur: Raka eats only tempe, stirs the rice and pushes it to the rim; Nenek shakes her head and warns him; he laughs it off) ->
// kamar (that night, Raka wakes up thirsty) -> dapur (the dark kitchen: sobbing, Raka trembles at the doorway, runs for Nenek; Nenek
// switches the lamp on: Kak Sari crying at a drama on her phone beside the leftover rice; she laughs, tissues fly; Nenek strokes
// Raka's head) -> sawah (Nenek's words: Pak Tani planting for months under the sun and the rain) -> dapur2 (the lesson) -> akhir
// (from then on Raka's plate is clean, to the last grain). Myth framing: "kata orang tua dulu"; the crying was just Kak Sari.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {X1, DOOR, SWITCH, HALL_X, RAKA_SEAT, SARI_SEAT, NENEK_SEAT, PLATE_RAKA, PLATE_SARI, PLATE_NENEK, PLATE_LEG, TEMPE, TOP,
  RAKA_DOOR, NENEK_SWITCH, RAKA_TABLE, NENEK_TABLE, RAKA_BED, TANI} from './nasiData';
import type {RiceState} from './nasiKit';
export {TOTAL, shotAt};

export type NFx = {plates: {p: V3; rice: RiceState; dir?: number}[]; tempe: number | null; face: {p: V3; k: number; s: number} | null; tisBox: V3 | null;
  tissues: {p: V3; k: number} | null; phone: number; rain: number; blanket: {over: number; chin: number}; dayRoom: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: NFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {kata: 0.25, makan: 1.91, nanti: 3.54, menangis: 4.7, siang: 5.69, ada: 8.61, tapi: 11.46, aduk: 13.11, sisih: 14.17, geleng: 15.79,
  habis: 17.04, habisEnd: 19.71, ah: 19.96, ahEnd: 22.22, malam: 22.46, bangun: 23.25, hiks: 24.3, gemetar: 25.46, nasi: 26.54, nasiEnd: 28.14, lari: 28.26,
  lampu: 30.27, klik: 30.5, nyala: 30.82, ternyata: 31.52, sisa: 34.77, raka: 36.4, rakaEnd: 37.86, garuk: 38.22, tawa: 39.39, hambur: 40.73, elus: 41.92,
  nak: 43.44, nakEnd: 45.11, sawah: 45.23, panas: 48.04, hujan: 48.64, sayang: 49.18, sayangEnd: 50.12, mitos: 50.26, tapi2: 51.74, hargai: 53.96, tanam: 55.28,
  sejak: 56.61, bersih: 58.34, butir: 59.24, akhir: 59.45, pelan: 60.14};
/** the kitchen lamp: off until Nenek presses the switch, a short flicker, then on (dapur / dapur2) */
export const lampAt = (t: number) => {
  if (t < T.klik) return 0;
  const u = t - T.klik;
  if (u < 0.32) return [1, 0.15, 0.9, 0.3, 1, 0.6, 1, 1][Math.floor(u / 0.04)] ?? 1;
  return 1;
};

const RAKA_FACE: V3 = [RAKA_SEAT[0], 1.0, RAKA_SEAT[2]], SARI_FACE: V3 = [SARI_SEAT[0], 1.18, SARI_SEAT[2]], NENEK_FACE: V3 = [NENEK_SEAT[0], 1.1, NENEK_SEAT[2]];
const RAKA_PLATE: V3 = [PLATE_RAKA[0], TOP + 0.05, PLATE_RAKA[2]], SARI_PLATE: V3 = [PLATE_SARI[0], TOP + 0.05, PLATE_SARI[2]];
const RAKA_STAND_FACE: V3 = [RAKA_TABLE[0], 0.95, RAKA_TABLE[2]], NENEK_STAND_FACE: V3 = [NENEK_TABLE[0], 1.35, NENEK_TABLE[2]];
const DOOR_Z = (DOOR.z0 + DOOR.z1) / 2;
const FULL: RiceState = {mound: 1, edge: 0, grains: 3};

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: NFx = {plates: [], tempe: null, face: null, tisBox: null, tissues: null, phone: 0, rain: 0, blanket: {over: 0, chin: 0.7}, dayRoom: true};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };
  /** walk windows [from, to, path]; between and after them the person stands at the last arrival spot doing their acts */
  const mover = (who: string, legs: [number, number, [number, number, number][]][], list: Act, o: Partial<PersonP> = {}) => {
    const leg = legs.find(([a, b]) => f >= a && f <= b);
    if (leg) { const [, x, z] = [0, ...pathAt(leg[2], f)]; const cur = list.filter(([fr]) => fr <= leg[0]); const ex = (cur[cur.length - 1]?.[2] ?? 'neutral') as Expr;
      add(who, [x, 0, z], [[leg[0], 'walk', ex]], {...o, talk: false}); return; }
    const done = legs.filter(([, b]) => f > b), lp = done.length ? done[done.length - 1][2] : legs[0][2], e = lp[lp.length - 1];
    add(who, [e[1], 0, e[2]], list, o);
  };
  // the lunch table: three plates (Raka's rice state given), the food
  const lunch = (raka: RiceState, tempe: number) => {
    fx.plates.push({p: PLATE_RAKA, rice: raka}, {p: PLATE_SARI, rice: {mound: 0.7, edge: 0, grains: 2}}, {p: PLATE_NENEK, rice: {mound: 0.6, edge: 0, grains: 2}});
    fx.tempe = tempe;
  };

  if (sh === 'thumb') {
    // the thumbnail: Raka at the table, shocked, his rice crying with big tears; Nenek pointing at him
    lunch({mound: 1, edge: 0.6, grains: 4}, 4);
    fx.face = {p: [PLATE_RAKA[0] + 0.03, TOP + 0.14, PLATE_RAKA[2] + 0.06], k: 1, s: 0.38};
    add('raka', RAKA_SEAT, [[0, 'ears', 'shock']], {sit: true, gaze: RAKA_PLATE, sweat: true});
    add('ijah', NENEK_SEAT, [[0, 'point', 'angry']], {sit: true, gaze: RAKA_FACE});
    add('kaksari', SARI_SEAT, [[0, 'idle', 'surprised']], {sit: true, gaze: RAKA_PLATE});
  } else if (sh === 'legenda') {
    // sepia: what old people say - Nenek stands behind the table and wags her finger; the rice left on the plate starts to cry
    extra.push('sepia');
    fx.plates.push({p: PLATE_LEG, rice: {mound: 1, edge: 0.7, grains: 5}, dir: 1});
    fx.face = t >= T.nanti + 0.1 ? {p: [PLATE_LEG[0] + 0.04, TOP + 0.09, PLATE_LEG[2] + 0.02], k: cl((t - T.nanti - 0.1) / 1.4, 0.01, 0.99), s: 0.15} : null;
    add('ijah', [0.03, 0, -1.55], [[0, 'idle', 'neutral'], [F(T.kata), 'present', 'smug'], [F(T.makan), 'point', 'angry'], [F(T.nanti), 'idle', 'worried'], [F(T.menangis), 'geleng', 'sad']],
      {gaze: t < T.makan ? 'cam' : [PLATE_LEG[0], TOP, PLATE_LEG[2]]});
  } else if (sh === 'siang') {
    // lunch: tempe disappears from the plate as Raka eats; his rice is stirred, then pushed to the rim
    const edge = sm((t - 14.45) / 1.25);
    lunch({mound: 1, edge, grains: 3 + Math.round(3 * edge)}, t < 6.4 ? 6 : t < 11.7 ? 5 : t < 12.9 ? 4 : 3);
    add('raka', RAKA_SEAT, [[0, 'eat', 'happy'], [F(T.ada), 'idle', 'happy'], [F(T.tapi), 'eat', 'happy'], [F(T.aduk), 'aduk', 'tired'], [F(T.geleng), 'idle', 'smirk'],
      [F(T.habis), 'idle', 'worried'], [F(T.ah), 'laugh', 'grin'], [F(20.73), 'shrug', 'smirk']],
      {sit: true, held: t < T.aduk ? {R: 'tempe'} : t < T.geleng ? {R: 'sendokk'} : undefined, talk: says(t, T.ah, T.ahEnd),
        gaze: t < T.ada ? 'cam' : t < T.tapi ? [TEMPE[0], TOP, TEMPE[2]] : t < T.aduk ? 'cam' : t < T.geleng ? RAKA_PLATE : t < T.ah ? NENEK_FACE : t < 20.73 ? 'cam' : NENEK_FACE});
    add('kaksari', SARI_SEAT, [[0, 'eat', 'happy'], [F(9.6), 'idle', 'happy'], [F(T.tapi), 'eat', 'happy'], [F(T.geleng), 'idle', 'smirk'], [F(T.ah), 'facepalm', 'tired'], [F(21.3), 'cross', 'smirk']],
      {sit: true, held: t < T.geleng ? {R: 'sendokk'} : undefined, gaze: t < 7.9 ? SARI_PLATE : t < 9.6 ? 'cam' : t < T.geleng ? SARI_PLATE : RAKA_FACE});
    add('ijah', NENEK_SEAT, [[0, 'eat', 'happy'], [F(7.16), 'idle', 'happy'], [F(9.0), 'eat', 'happy'], [F(T.geleng), 'geleng', 'sad'], [F(T.habis), 'point', 'angry'],
      [F(18.2), 'talk', 'angry'], [F(T.ah), 'cross', 'tired'], [F(20.73), 'geleng', 'angry']],
      {sit: true, held: t < T.geleng ? {R: 'sendokk'} : undefined, talk: says(t, T.habis, T.habisEnd), gaze: t < 7.16 ? [PLATE_NENEK[0], TOP, PLATE_NENEK[2]] : t < 9.0 ? 'cam' : t < T.geleng ? [PLATE_NENEK[0], TOP, PLATE_NENEK[2]] : t < 16.6 ? RAKA_PLATE : RAKA_FACE});
  } else if (sh === 'kamar') {
    // that night: Raka asleep under the blanket -> wakes, sits up, rubs his eyes, looks to the door: thirsty
    fx.dayRoom = false;
    const up = sm((t - 23.0) / 0.8);
    fx.blanket = {over: 0, chin: 0.65 - 0.4 * up};
    add('raka', RAKA_BED, [[0, 'squirm', 'closed'], [F(23.0), 'idle', 'tired'], [F(T.bangun + 0.2), 'scratch', 'tired'], [F(23.75), 'idle', 'neutral']],
      {sit: true, gaze: t < 23.75 ? 'cam' : [RAKA_BED[0] + 1.5, 1.0, RAKA_BED[2] + 2.2]});
  } else if (sh === 'dapur' || sh === 'dapur2') {
    // night: the kitchen dark until the lamp comes on; Kak Sari at the table crying at a drama, the leftover rice beside her
    fx.dayRoom = false;
    const lk = lampAt(t);
    fx.plates.push({p: PLATE_SARI, rice: {mound: 1, edge: 1, grains: 6}});
    fx.tisBox = [0.72, TOP, -1.0];
    fx.phone = t < T.raka ? 1 : 0.6;
    if (t >= T.hambur + -0.4 && t < T.hambur + 1.8) fx.tissues = {p: [SARI_SEAT[0] + 0.2, TOP + 0.2, -1.0], k: (t - T.hambur + 0.4) / 2.2};
    void lk;
    const sari: Act = [[0, 'nangis', 'sad'], [F(T.raka), 'point', 'angry'], [F(T.garuk), 'cross', 'smirk'], [F(T.tawa), 'laugh', 'grin'], [F(41.6), 'idle', 'happy'],
      [F(T.mitos), 'idle', 'smirk'], [F(T.hargai), 'idle', 'happy']];
    add('kaksari', SARI_SEAT, sari, {sit: true, held: t < T.raka ? {L: 'hp', R: 'tisu'} : t < T.tawa ? {L: 'hp'} : undefined, sweat: t < T.raka, talk: says(t, T.raka, T.rakaEnd),
      gaze: t < T.raka ? [SARI_SEAT[0] + 0.05, 1.05, SARI_SEAT[2] + 0.35] : t < T.elus ? RAKA_STAND_FACE : t < T.mitos ? NENEK_STAND_FACE : RAKA_STAND_FACE});
    // Raka: in the doorway trembling -> runs out to the hallway for Nenek -> comes back behind her -> to the table's east end
    const rakaActs: Act = [[0, 'idle', 'worried'], [F(T.gemetar), 'gemetarPeluk', 'worried'], [F(T.nasi), 'gemetarPeluk', 'shock'], [F(T.ternyata), 'idle', 'surprised'],
      [F(T.sisa), 'idle', 'worried'], [F(T.raka), 'idle', 'shock'], [F(T.garuk), 'scratch', 'grin'], [F(T.tawa), 'idle', 'grin'], [F(T.elus), 'idle', 'happy'],
      [F(T.sayang), 'idle', 'worried'], [F(T.mitos), 'think', 'neutral'], [F(T.tapi2), 'idle', 'happy'], [F(T.tanam), 'proud', 'grin']];
    const rakaGaze: PersonP['gaze'] = t < T.ternyata ? [SARI_SEAT[0], 1.0, SARI_SEAT[2]] : t < T.sisa ? SARI_FACE : t < T.raka ? SARI_PLATE : t < T.elus ? SARI_FACE
      : t < T.sayang ? NENEK_STAND_FACE : t < T.mitos ? SARI_PLATE : t < T.tapi2 ? 'cam' : NENEK_STAND_FACE;
    const rakaO = {talk: says(t, T.nasi, T.nasiEnd), sweat: t >= T.gemetar && t < T.ternyata, gaze: rakaGaze};
    if (t < T.lari + 0.15) add('raka', RAKA_DOOR, rakaActs, rakaO);
    else if (t < 29.5) go('raka', [[F(T.lari + 0.15), RAKA_DOOR[0], RAKA_DOOR[2]], [F(28.75), X1 + 0.15, DOOR_Z], [F(29.05), HALL_X, DOOR_Z + 0.4], [F(29.5), HALL_X, 3.2]],
      [[0, 'walk', 'shock']], {pace: 2.6, gaze: [HALL_X, 1.0, 4]}, 'shock');
    else if (t >= 29.75) mover('raka', [[F(29.75), F(30.9), [[F(29.75), HALL_X, 3.0], [F(30.3), HALL_X - 0.1, DOOR_Z + 0.3], [F(30.6), X1 - 0.1, DOOR_Z - 0.15], [F(30.9), 2.42, 0.72]]],
      [F(32.7), F(34.4), [[F(32.7), 2.42, 0.72], [F(33.6), 1.95, 0.0], [F(34.4), RAKA_TABLE[0], RAKA_TABLE[2]]]]], [[F(29.75), 'gemetarPeluk', 'shock'], ...rakaActs.filter(([fr]) => fr > F(29.75))], rakaO);
    // Nenek: from the hallway to the switch, presses it, then to the table beside Raka; strokes his head; the lesson
    const nenekActs: Act = [[0, 'idle', 'worried'], [F(T.lampu), 'point', 'neutral'], [F(30.95), 'idle', 'surprised'], [F(T.raka), 'idle', 'smirk'], [F(T.tawa), 'cheer', 'grin'],
      [F(41.4), 'idle', 'happy'], [F(T.elus), 'elusKepala', 'happy'], [F(T.nak), 'talk', 'smug'], [F(T.sayang), 'point', 'smug'], [F(T.mitos), 'idle', 'happy'], [F(T.tapi2), 'present', 'smug'],
      [F(T.hargai), 'elusKepala', 'happy'], [F(T.tanam), 'proud', 'happy']];
    const nenekO = {talk: says(t, T.nak, T.nakEnd) || says(t, T.sayang, T.sayangEnd),
      gaze: (t < T.lampu ? [HALL_X, 1.2, 0] : t < 30.95 ? [SWITCH[0], SWITCH[1], SWITCH[2]] : t < T.raka ? SARI_FACE : t < T.elus ? RAKA_STAND_FACE : t < T.sayang ? RAKA_STAND_FACE
        : t < T.mitos ? SARI_PLATE : RAKA_STAND_FACE) as PersonP['gaze']};
    if (t >= 29.55) mover('ijah', [[F(29.55), F(30.4), [[F(29.55), HALL_X, 2.2], [F(29.95), HALL_X - 0.1, DOOR_Z + 0.45], [F(30.15), X1 - 0.05, DOOR_Z + 0.25], [F(30.4), NENEK_SWITCH[0], NENEK_SWITCH[2]]]],
      [F(33.0), F(34.9), [[F(33.0), NENEK_SWITCH[0], NENEK_SWITCH[2]], [F(34.2), 1.2, 0.2], [F(34.9), NENEK_TABLE[0], NENEK_TABLE[2]]]]], nenekActs, nenekO);
  } else if (sh === 'sawah') {
    // Nenek's words: Pak Tani bent over in the paddy planting seedlings under a hot sun ... then the rain comes
    fx.rain = sm((t - (T.hujan - 0.1)) / 0.35);
    add('paktani', [TANI[0], -0.12, TANI[2]], [[0, 'tanam', 'tired'], [F(T.hujan + 0.1), 'idle', 'surprised'], [F(T.hujan + 0.45), 'tanam', 'tired']],
      {held: {R: 'bibit'}, sweat: t < T.hujan, gaze: t >= T.hujan + 0.1 && t < T.hujan + 0.45 ? [TANI[0], 4, TANI[2] + 2] : [TANI[0] + 0.3, 0, TANI[2] + 0.6]});
    add('kakek', [TANI[0] + 3.2, -0.12, TANI[2] + 2.6], [[0, 'tanam', 'tired']], {held: {R: 'bibit'}, sweat: true, gaze: [TANI[0] + 3.4, 0, TANI[2] + 3.2]});
  } else {
    // akhir: the next lunch - Raka eats his rice to the last grain, slowly, and shows the clean plate
    const u = sm((t - 56.8) / 1.9);
    lunch({mound: 0.85 * (1 - u), edge: 0, grains: t < T.butir ? 6 : t < T.akhir ? 3 : t < T.pelan ? 1 : 0}, 3);
    add('raka', RAKA_SEAT, [[0, 'eat', 'happy'], [F(T.butir - 0.2), 'aduk', 'neutral'], [F(T.pelan), 'proud', 'grin']],
      {sit: true, held: t < T.pelan ? {R: 'sendokk'} : undefined, gaze: t < T.bersih ? 'cam' : t < T.pelan ? RAKA_PLATE : 'cam'});
    add('ijah', NENEK_SEAT, [[0, 'eat', 'happy'], [F(T.bersih), 'idle', 'happy'], [F(T.pelan), 'proud', 'happy']], {sit: true, held: t < T.bersih ? {R: 'sendokk'} : undefined, gaze: RAKA_FACE});
    add('kaksari', SARI_SEAT, [[0, 'eat', 'happy'], [F(T.bersih), 'idle', 'happy'], [F(T.pelan), 'cheer', 'grin']], {sit: true, held: t < T.bersih ? {R: 'sendokk'} : undefined, gaze: t < T.bersih ? SARI_PLATE : RAKA_FACE});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
void FULL; void NENEK_FACE;
