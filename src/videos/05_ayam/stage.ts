// STAGE - "Ayam Berkokok Tengah Malam, Satu Kampung Gelisah". Frame f = voice time f / 30.
// Night (beat 'malam', 0-63.8 s) happens on ONE lane = one moving take; the morning (beat 'pagi') is the only cut (time changes).
// Myth framing: the omen is what "orang tua dulu" say; the picture shows the real cause (a new floodlight over the rooster).
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import {WORDS} from './timeline';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {KampungFx} from '../../engine/kits/kampung/kampung';
import {AYAM, LAMP, SWITCH, CHAIR, KENT} from './ayamData';
import type {AyamPose} from './ayamKit';
export {TOTAL, shotAt};

export type AFx = KampungFx & {lamp: number; ayam: AyamPose; ayamBob: number; kent: number; swOff: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: AFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
type Act = Parameters<typeof seq>[1];
const ROOSTER: V3 = [AYAM[0], 0.75, AYAM[2]];
const LAMPG: V3 = [LAMP[0], LAMP[1], LAMP[2]];

/** rooster pose per frame (night) */
function ayamPose(f: number): AyamPose {
  const crowA = w('malam', 'Kukuruyuuuk!'), lagi = w('malam', 'berkokok', 3), keras = w('malam', 'Lebih');
  const tidur = w('malam', 'tidur'), tidak = w('malam', 'Ayam', 5), mengira = w('malam', 'mengira'), off = w('malam', 'lampunya');
  if (f < 12) return 'idle'; if (f < F(3.4)) return 'crow';
  if (f < crowA - 2) return Math.floor(f / 75) % 3 === 2 ? 'proud' : 'idle';
  if (f < lagi + 22) return 'crow'; if (f < keras - 2) return 'proud'; if (f < keras + 40) return 'crow';
  if (f < tidur - 2) return Math.floor(f / 75) % 3 === 2 ? 'proud' : 'idle';
  if (f < tidak) return 'doze'; if (f < mengira - 4) return 'proud'; if (f < mengira + 40) return 'crow';
  if (f < off + 3) return 'proud'; return 'sleep';
}

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: AFx = {lamp: 1, ayam: 'sleep', ayamBob: 0, kent: 0, swOff: false, shutter: 0, clock: 12, padlock: 1};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk a path (frame, x, z) then do `then` */
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => {
    if (f < path[0][0]) return; const [x, z] = pathAt(path, f), end = path[path.length - 1][0];
    // one seq list: walk while the path runs, then the acts (entries before the arrival collapse onto it) - cross-fades, no snaps
    const later = list.filter(([tt]) => tt > end), before = list.filter(([tt]) => tt <= end);
    const arrive = before.length ? [[end, before[before.length - 1][1], before[before.length - 1][2]]] : [];
    add(who, [x, 0, z], [[path[0][0], 'walk', (list[0]?.[2] ?? 'worried') as Expr], ...arrive, ...later] as Act, o);
  };
  if (sh === 'malam') {
    fx.ayam = ayamPose(f); fx.ayamBob = fx.ayam === 'crow' ? 0.02 * Math.sin(f * 0.6) : 0;
    const off = w('malam', 'lampunya'); fx.lamp = f < off ? 1 : f < off + 3 ? (f % 2 ? 0.3 : 0) : 0; fx.swOff = f >= off;
    const wake = w('malam', 'Satu'), kent = w('malam', 'memukul'), men = w('malam', 'Para'), check = w('malam', 'Mereka'), crow2 = w('malam', 'Kukuruyuuuk!');
    const cry = w('malam', 'Bu'), hide = w('malam', 'Anak-anak'), dimas = w('malam', 'Lalu'), lamp = w('malam', 'pos');
    const laugh = w('malam', 'Semua'), home = w('malam', 'lalu', 2);
    const look = (x: number) => f >= crow2 - 2 && f < crow2 + 90 ? ROOSTER : f >= lamp && f < laugh ? LAMPG : undefined;
    const scared = (base: Expr): Expr => f >= crow2 - 2 && f < cry ? 'shock' : f >= laugh ? 'grin' : base;
    const laughAct = (i: number): Act => [[laugh + (i % 4) * 2, i % 2 ? 'cheer' : 'shrug', 'grin']];
    // Nenek: already sitting on Pak RT's terrace, hugging her shawl; says her line; laughs at the end
    add('nenek', CHAIR, [[0, 'cross', 'worried'], [w('malam', 'Pasti') - 3, 'talk', 'worried'], [w('malam', 'Pak') - 4, 'cross', 'worried'], [crow2 - 2, 'cross', 'shock'], [laugh, 'shrug', 'grin']],
      {sit: true, talk: says(t, 15.0, 16.5), gaze: look(CHAIR[0]) ?? (f < w('malam', 'Pasti') ? [CHAIR[0] + 3, 1.4, CHAIR[2] + 3] : 'cam')});
    // the women, kids and elders come out of their doors on "Satu kampung langsung bangun"
    const crowd: [string, [number, number, number][], Expr][] = [
      ['narti', [[wake, -9.4, 0.4], [wake + 22, -9.2, 2.45], [wake + 34, -8.95, 2.45]], 'worried'],
      ['bocah2', [[wake + 22, -9.4, 0.4], [wake + 40, -10.3, 2.2]], 'worried'],
      ['bocah1', [[wake + 24, 0.6, 11.6], [wake + 70, -2.3, 7.7]], 'surprised'],
      ['kakek', [[wake + 2, -8.2, 11.6], [wake + 50, -7.9, 6.7]], 'worried'],
      ['ibu1', [[wake, -4.2, 11.6], [wake + 44, -4.6, 6.8]], 'worried'],
      ['gadis', [[wake + 8, -4.0, 11.6], [wake + 50, -3.6, 6.3]], 'surprised'],
      ['ibu2', [[wake + 3, 0.6, 11.6], [wake + 46, -1.2, 6.9]], 'worried'],
      ['tetangga2', [[wake + 9, 0.6, 11.6], [wake + 50, 0.4, 6.4]], 'shock'],
      ['ibu3', [[wake + 5, 9.2, 0.4], [wake + 24, 9.2, 3.6], [wake + 50, 10.8, 6.0]], 'worried'],
      ['darto', [[wake + 2, 2.6, 1.0], [wake + 16, 0.65, 1.2], [wake + 30, 0.65, 2.8], [wake + 42, 2.6, 3.4]], 'surprised'],
      ['anak3', [[wake + 10, 8.0, 11.6], [wake + 64, 1.8, 7.4]], 'surprised'],
    ];
    crowd.forEach(([who, path, e], i) => {
      let list: Act = [[0, 'idle', e], [w('malam', 'pertanda') - 4 + i, i % 3 ? 'lookSide' : 'think', 'worried'], [w('malam', 'Ada') + i * 2, 'idle', e]];
      if (who === 'narti') list = [[0, 'idle', 'worried'], [cry - 2, 'slump', 'sad']];
      list = [...list, ...laughAct(i)];
      go(who, path, list, {gaze: look(path[path.length - 1][1]), bg: i > 7});
      const last = P[P.length - 1]; if (last && last.who === (who as any)) last.expr = scared(who === 'narti' && f >= cry && f < laugh ? 'sad' : (last.expr as Expr));
    });
    // Dimas (the young man) - out with the others, walks closer and points up at the pos ronda
    go('pemuda', [[wake + 50, -13.3, 0.3], [wake + 62, -13.7, 1.0], [wake + 80, -13.4, 3.8], [wake + 96, -11.0, 5.0], [wake + 118, -10.8, 9.3], [dimas - 50, -10.8, 9.3], [dimas, -10.2, 4.6]],
      [[0, 'idle', 'worried'], [dimas + 2, 'point', 'surprised'], [lamp + 30, 'idle', 'smirk'], ...laughAct(1)], {pointUp: true, gaze: look(-10.2)});
    // Pak RT: out of his door, beats the kentongan, later reaches the switch box
    go('pakrt', [[wake + 4, -13.3, 0.3], [wake + 18, -13.9, 1.1], [wake + 100, -12.6, 9.0], [kent - 40, -12.6, 9.0], [kent - 4, -11.95, 2.62]],
      [[0, 'idle', 'worried'], [kent - 2, 'kentong', 'angry'], [men + 30, 'idle', 'worried'], [w('malam', 'Pak', 3) - 3, 'point', 'smirk'], ...laughAct(0)],
      {held: f >= kent - 4 && f < men + 30 ? {R: 'stick'} : undefined, gaze: f >= w('malam', 'Pak', 3) - 3 && f < laugh ? [SWITCH[0], SWITCH[1], SWITCH[2]] : f >= kent - 4 && f < men + 30 ? [KENT[0], KENT[1], KENT[2]] : look(-11.95), dir: f >= kent - 4 && f < men + 30 ? 1 : undefined});
    if (f >= kent - 2 && f < men + 30) { const u = ((f + 1) % 9) / 9; fx.kent = u < 0.12 ? 1 - u / 0.12 : -0.4 * Math.sin(Math.PI * (u - 0.12) / 0.88); }
    // the men: out with torches and sarung on "Para bapak keluar", then each checks something
    const SENTER = {L: 'senter'};
    go('bapak', [[men, -4.0, 11.6], [men + 40, -2.6, 5.4], [check + 4, -2.6, 5.4], [w('malam', 'Pintu') - 4, -3.0, 0.95]],
      [[0, 'idle', 'angry'], [w('malam', 'Pintu') - 2, 'lookSide', 'worried'], [w('malam', 'Aman.') - 2, 'proud', 'happy'], [crow2 - 2, 'idle', 'shock'], ...laughAct(2)], {held: SENTER, gaze: look(-3)});
    go('peronda2', [[men + 4, 8.0, 11.6], [men + 46, -1.0, 5.2], [w('malam', 'Aman.'), -1.0, 5.2], [w('malam', 'Aman.') + 30, -6.8, 5.6], [w('malam', 'Kompor?') - 6, -7.6, 2.45]],
      [[0, 'idle', 'angry'], [w('malam', 'Kompor?') - 2, 'think', 'worried'], [w('malam', 'Mati.') - 2, 'proud', 'happy'], [crow2 - 2, 'idle', 'shock'], ...laughAct(3)], {held: SENTER, gaze: f >= w('malam', 'Kompor?') - 6 && f < crow2 ? [-7.6, 0.8, 1.45] : look(-7.6)});
    go('tetangga1', [[men + 6, -9.4, 0.4], [men + 26, -9.6, 3.3], [men + 60, -6.3, 3.3], [men + 72, -6.1, 2.3]],
      [[0, 'idle', 'angry'], [w('malam', 'Jemuran?') - 2, 'lookSide', 'worried'], [w('malam', 'Masih') - 2, 'shrug', 'smirk'], [crow2 - 2, 'idle', 'shock'], ...laughAct(4)], {held: SENTER, gaze: look(-6.4)});
    go('peronda1', [[men + 2, -11.2, 11.6], [men + 44, -14.1, 6.9]], [[0, 'idle', 'angry'], [crow2 - 2, 'idle', 'shock'], [hide, 'idle', 'worried'], ...laughAct(5)], {held: SENTER, gaze: look(-12.4)});
    go('tetangga3', [[men + 10, -10.1, 11.6], [men + 54, -6.3, 7.5]], [[0, 'idle', 'angry'], [crow2 - 2, 'idle', 'shock'], [hide, 'idle', 'worried'], ...laughAct(6)], {held: SENTER, gaze: look(-6.6)});
    // the kids: out with the mothers, then hide behind their fathers' sarung
    go('anak1', [[wake + 8, -10.1, 11.6], [wake + 50, -15.4, 7.7], [hide - 6, -15.4, 7.7], [hide + 10, -14.45, 6.4], [dimas + 8, -14.45, 6.4], [dimas + 40, -15.4, 7.7]], [[0, 'idle', 'surprised'], [hide + 10, 'lookSide', 'worried'], ...laughAct(7)], {gaze: look(-14.45)});
    go('anak2', [[wake + 12, -4.2, 11.6], [wake + 54, -5.4, 7.2], [hide - 6, -5.4, 7.2], [hide + 12, -6.6, 7.0], [dimas + 8, -6.6, 7.0], [dimas + 40, -5.4, 7.2]], [[0, 'idle', 'surprised'], [hide + 12, 'lookSide', 'worried'], ...laughAct(8)], {gaze: look(-6.1)});
    // going home: they yawn and turn for their doors (camera cranes up on it)
    for (const P1 of P) if (f >= home + 6 && ['kakek', 'ibu1', 'gadis', 'tetangga2', 'ibu2', 'narti'].includes(P1.who as string)) P1.expr = 'tired';
  } else {   // morning: the sun is high, the lane is empty, the rooster sleeps on - then everyone bursts out, late
    fx.lamp = 0; fx.swOff = true; fx.ayam = 'sleep'; fx.clock = 9;
    const late = w('pagi', 'Satu', 2), sh0 = F(63.8);
    fx.shutter = f < late + 6 ? 1 : Math.max(0.35, 1 - (f - late - 6) / 20);
    go('pakrt', [[late - 4, -13.3, 0.3], [late + 10, -13.9, 1.1], [late + 30, -13.6, 4.6]], [[0, 'walk', 'shock']], {pace: 1.6});
    go('anak1', [[late, -9.4, 0.4], [late + 26, -9.0, 4.2]], [[0, 'walk', 'shock']], {pace: 1.7});
    go('bocah1', [[late + 6, -3.0 + 0.2, 11.6], [late + 40, -4.6, 7.0]], [[0, 'walk', 'shock']], {pace: 1.7});
    add('darto', [2.6, 0, 1.25], [[sh0, 'idle', 'tired'], [late + 6, 'shrug', 'shock']], {bg: f < late});
    void sh0;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
