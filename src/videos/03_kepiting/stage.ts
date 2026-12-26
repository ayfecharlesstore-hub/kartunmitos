// STAGE - "Kepiting di laci uang" (Pak Darto's warung): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Myth framing: in the "real" beats the tuyul is never seen (a floating note, tiny footprints); only the grandmother's legend (main, jepit) shows it.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import {WORDS} from './timeline';
// the mouth moves only while that person's own spoken words sound (narration lines keep mouths still)
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {KampungFx, CrabP} from '../../engine/kits/kampung/kampung';
import {DARTO, DRAWER, DRAWER_OPEN, COUNTER, BACKDOOR, STALL, BOARD, LOCKDOOR, BALAI, CLOCK, PRICE, BUCKET} from '../../engine/kits/kampung/kampungData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: KampungFx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
type Act = Parameters<typeof seq>[1];

/** crab sitting in the (open) warung drawer */
const inDrawer = (open: number, o: Partial<CrabP> = {}): CrabP => { const c: CrabP = {p: [DRAWER[0] + 0.03, DRAWER[1] - 0.045, DRAWER[2] - DRAWER_OPEN * open - 0.1], yaw: 0.25, s: 1.0, ...o};
  return open < 0.6 ? {...c, claw: Math.min(c.claw ?? 0, 0.05), snap: 0, s: 0.9} : c; };   // a shut drawer leaves no room for raised claws
const TOP = COUNTER.h, CZ = (COUNTER.z0 + COUNTER.z1) / 2;
const DART_EYE: V3 = [DARTO[0], 1.55, DARTO[2]];
const toDrawer: V3 = [DRAWER[0], 0.85, DRAWER[2] - 0.3];

export function stage(f: number): Stage {
  const P: PersonP[] = [], fx: KampungFx = {clock: 9, money: 1}, t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const darto = (list: Act, o: Partial<PersonP> = {}, p: V3 = DARTO) => add('darto', p, list, o);
  switch (sh) {
    case 'hook': {   // night: the open drawer full of money; a live crab is lowered in; Darto winks at us
      const a = w('hook', 'kepiting'), b = w('hook', 'laci');
      fx.drawer = 1; const u = ease(k01(f, a, b)), base = inDrawer(1);
      fx.crabs = [{...base, p: [base.p[0], lerp(1.2, base.p[1], u), base.p[2]], walk: f * 0.3, claw: u < 1 ? 0.9 : 0.5 + 0.5 * Math.sin(f * 0.25), snap: Math.max(0, Math.sin(f * 0.5))}];
      darto([[0, 'present', 'smirk'], [w('hook', 'setiap') - 2, 'wink', 'wink']], {gaze: t > 2.6 ? 'cam' : toDrawer});
      break;
    }
    case 'warung': {   // golden: the little warung at the end of the kampung; Darto waves to a passing neighbour
      const [x, z] = pathAt([[F(4.7), -2.6, 5.3], [F(7.16), 4.2, 5.3]], f);
      add('tetangga3', [x, 0, z], [[0, 'walk', 'happy']]);
      darto([[0, 'idle', 'happy'], [w('warung', 'punya') - 2, 'wave', 'happy']], {gaze: [x, 1.4, z]});
      fx.clock = 17.2;
      break;
    }
    case 'jam': {   // nine at night: the clock, then the shutter rolls down
      fx.clock = 9; fx.shutter = ease(k01(f, w('jam', 'ditutup') - 4, w('jam', 'ditutup') + 20));
      darto([[0, 'tired', 'tired'], [w('jam', 'warung'), 'pull', 'neutral']], {gaze: [2.6, 2.4, 2.3]});
      break;
    }
    case 'hitung': {   // behind the closed shutter: he counts the money, puts it in the drawer, and a crab right on top
      fx.shutter = 1; fx.clock = 9.2;
      const op = w('hitung', 'lalu') - 6, put = w('hitung', 'seekor'), land = w('hitung', 'dimasukkan') + 10;
      fx.drawer = ease(k01(f, op, op + 9));
      fx.counterMoney = 1 - k01(f, op + 6, put - 2); fx.money = 0.25 + 0.75 * k01(f, op + 6, put - 2);
      if (f >= put - 4) { const u = ease(k01(f, put, land)), base = inDrawer(fx.drawer);
        fx.crabs = [{...base, p: [base.p[0], lerp(1.18, base.p[1], u), base.p[2]], walk: f * 0.3, claw: f >= w('hitung', 'tepat') ? 0.9 : 0.45, snap: f >= w('hitung', 'tepat') ? Math.max(0, Math.sin(f * 0.6)) : 0}]; }
      darto([[0, 'think', 'happy'], [op, 'present', 'smirk'], [put, 'push', 'smirk'], [w('hitung', 'tepat'), 'proud', 'smug']], {gaze: toDrawer});
      break;
    }
    case 'tawa': {   // day: two neighbours laugh at him - crabs are for cooking, not for guarding money
      const T1: V3 = [1.95, 0, 2.9], T3: V3 = [3.2, 0, 2.95];
      add('tetangga1', T1, [[0, 'cheer', 'grin'], [w('tawa', 'Kepiting') - 2, 'talk', 'grin'], [w('tawa', 'bukan') - 2, 'point', 'smirk']], {gaze: t < 17 ? T3 : DART_EYE, talk: says(t, 17.15, 20.56)});
      add('tetangga3', T3, [[0, 'bounce', 'happy'], [w('tawa', 'dimasak') - 2, 'cheer', 'grin'], [w('tawa', 'jaga') - 2, 'talk', 'smirk']], {gaze: DART_EYE});
      darto([[0, 'idle', 'neutral'], [w('tawa', 'Pak') - 2, 'shrug', 'smug'], [w('tawa', 'duit') - 2, 'cross', 'smug']], {gaze: [T1[0], 1.4, T1[2]]});
      break;
    }
    case 'hilang': {   // night: money starts disappearing - a lone banknote drifts out of a dark house by itself
      const u = k01(f, F(21.85), F(23.55)), x = lerp(-2.75, -1.3, u), y = 1.0 + 0.3 * Math.sin(u * Math.PI) + 0.08 * Math.sin(f * 0.4), z = lerp(0.45, 2.3, ease(u));
      fx.note = [x, y, z, f * 0.12];
      break;
    }
    case 'narti': {   // day: Bu Narti's drawer is twenty thousand short
      const o = w('narti', 'Laci') - 2; fx.nartiDrawer = ease(k01(f, o, o + 8)); fx.nartiMoney = 0.35; fx.minus = k01(f, w('narti', 'kurang'), w('narti', 'kurang') + 8);
      add('narti', [STALL[0] - 0.3, 0, STALL[2] - 0.72], [[0, 'think', 'neutral'], [o + 6, 'lookSide', 'worried'], [w('narti', 'kurang') - 2, 'slump', 'shock']],
        {gaze: f < w('narti', 'kurang') + 6 ? [STALL[0] - 0.35, 0.7, STALL[2] - 0.3] : 'cam'});
      break;
    }
    case 'rt': {   // next day: Pak RT's clay rooster bank is empty
      const k = w('rt', 'kosong') - 3; fx.celengan = ease(k01(f, k, k + 10));
      add('pakrt', [-15.35, 0, 1.95], [[0, 'idle', 'neutral'], [w('rt', 'celengan'), 'think', 'worried'], [k, 'shrug', 'shock']], {gaze: f < k + 12 ? [-14.6, 0.85, 1.3] : 'cam'});
      break;
    }
    case 'tujuh': {   // that week seven houses: the tally on the RT board
      fx.tally = Math.min(7, Math.max(1, 1 + Math.floor(6 * k01(f, F(29.0), F(30.6)))));
      const bd: V3 = [BOARD[0], 1.5, BOARD[2]];
      add('narti', [6.8, 0, 2.5], [[0, 'think', 'worried'], [w('tujuh', 'tujuh'), 'slump', 'sad']], {gaze: bd});
      add('pakrt', [8.95, 0, 2.4], [[0, 'point', 'worried'], [w('tujuh', 'kehilangan'), 'cross', 'sad']], {gaze: bd});
      add('tetangga2', [8.5, 0, 2.95], [[0, 'idle', 'worried'], [w('tujuh', 'tujuh') + 2, 'idle', 'shock']], {gaze: bd});
      break;
    }
    case 'jejak': {   // the doors were locked and nobody left a trace
      fx.padlock = 1;
      add('pakrt', [LOCKDOOR[0] - 0.55, 0, 1.15], [[0, 'think', 'worried'], [w('jejak', 'tidak') - 2, 'lookSide', 'worried'], [w('jejak', 'orang') - 2, 'shrug', 'surprised']], {gaze: f < w('jejak', 'tidak') ? [LOCKDOOR[0] + 0.32, 1.0, 0.1] : [LOCKDOOR[0] - 0.5, 0, 2.0]});
      add('tetangga1', [LOCKDOOR[0] + 1.05, 0, 1.3], [[0, 'idle', 'worried'], [w('jejak', 'jejak') - 2, 'shrug', 'shock']], {gaze: [LOCKDOOR[0], 0, 1.8]});
      break;
    }
    case 'utuh': {   // only one drawer stayed whole: Pak Darto's - with its crab
      const o = w('utuh', 'laci', 1) - 6; fx.drawer = ease(k01(f, o, o + 9));
      fx.crabs = [inDrawer(fx.drawer, {walk: f * 0.25, claw: 0.6 + 0.4 * Math.sin(f * 0.22), snap: Math.max(0, Math.sin(f * 0.45))})];
      add('tetangga1', [2.0, 0, 2.85], [[0, 'idle', 'neutral'], [o + 8, 'idle', 'surprised']], {gaze: toDrawer});
      add('tetangga2', [3.15, 0, 2.9], [[0, 'think', 'worried'], [o + 10, 'idle', 'shock']], {gaze: toDrawer});
      darto([[0, 'idle', 'neutral'], [o, 'present', 'proud'], [w('utuh', 'laci', 2) - 2, 'wink', 'wink']], {gaze: f > w('utuh', 'laci', 2) - 4 ? 'cam' : toDrawer});
      break;
    }
    case 'nenek': {   // golden: the old folks' story, told on the balai to two children
      const NE: V3 = [BALAI[0] - 0.35, 0, BALAI[2] - 0.05];
      add('nenek', NE, [[0, 'talk', 'neutral'], [w('nenek', 'tuyul') - 2, 'point', 'smirk'], [w('nenek', 'anak') - 2, 'talk', 'happy']], {sit: true, gaze: t < 40.2 ? [12.1, 1.0, 2.75] : 'cam', talk: says(t, 38.4, 41.23)});
      add('bocah1', [11.75, 0, 2.75], [[0, 'idle', 'happy'], [w('nenek', 'tuyul'), 'idle', 'shock']], {gaze: [NE[0], 1.0, NE[2]]});
      add('bocah2', [13.45, 0, 2.7], [[0, 'idle', 'neutral'], [w('nenek', 'tuyul') + 2, 'slump', 'worried']], {gaze: [NE[0], 1.0, NE[2]]});
      break;
    }
    case 'main': {   // LEGEND (sepia): the tuyul tiptoes over the counter, finds the crab walking sideways, plays until dawn
      extra.push('sepia'); fx.shutter = 0;
      const op = w('main', 'menemukan') - 4, out = w('main', 'kepiting'), top = w('main', 'jalannya'), end = F(47.2);
      fx.drawer = ease(k01(f, op, op + 9));
      fx.clock = 22 + 6.5 * ease(k01(f, w('main', 'sampai') - 6, w('main', 'subuh') + 18));
      // the crab: climbs out of the drawer onto the counter, then walks sideways (+x) along it
      let c: CrabP;
      if (f < out) c = inDrawer(fx.drawer, {walk: f * 0.2, claw: 0.3});
      else if (f < top) { const u = ease(k01(f, out, top)), b = inDrawer(1).p; c = {p: [lerp(b[0], 2.95, u), lerp(b[1], TOP, u) + 0.08 * Math.sin(u * Math.PI), lerp(b[2], CZ, u)], yaw: 0, walk: f * 0.5, claw: 0.4, s: 1.15}; }
      else { const u = k01(f, top, end), x = 2.95 + 0.9 * Math.sin(u * Math.PI * 2.2); c = {p: [x, TOP, CZ], yaw: 0, walk: f * 0.55, claw: 0.35 + 0.3 * Math.sin(f * 0.2), snap: 0, s: 1.15}; }
      fx.crabs = [c];
      // the tuyul on the counter top: tiptoes in from the left end, then plays beside the crab
      const [tx] = pathAt([[F(41.88), 1.05, CZ], [op, 1.75, CZ], [top, 2.25, CZ]], f);
      const px = f < top ? tx : c.p[0] - 0.42;
      add('tuyul', [px, TOP, CZ], [[0, 'walk', 'smirk'], [op, 'think', 'happy'], [out, 'idle', 'surprised'], [top, 'bounce', 'happy'], [w('main', 'lupa') - 2, 'point', 'grin'], [w('main', 'asyik') - 2, 'cheer', 'grin']],
        {gaze: f < out ? toDrawer : [c.p[0], TOP + 0.1, c.p[2]], dir: 1});
      break;
    }
    case 'jepit': {   // LEGEND: one pinch and he cries, jumps down and runs away for good
      extra.push('sepia'); fx.shutter = 0; fx.clock = 28.5; fx.drawer = 1;
      const pinch = w('jepit', 'dijepit'), jump = w('jepit', 'ia') - 2, land = jump + 12, gone = F(51.15);
      const crab: CrabP = {p: [2.1, TOP, CZ], yaw: -Math.PI / 2 + 0.4, walk: f < pinch ? f * 0.3 : 0, claw: f < pinch - 6 ? 0.4 : 1, snap: f >= pinch && f < pinch + 10 ? 1 : 0.2 * Math.max(0, Math.sin(f * 0.5)), s: 1.15, shake: f >= pinch && f < pinch + 8 ? 1 : 0};
      fx.crabs = [crab];
      let p: V3;
      if (f < jump) p = [1.62, TOP, CZ];
      else if (f < land) { const u = k01(f, jump, land), v = Math.min(1, u * 1.6); p = [lerp(1.62, 0.55, v), Math.max(0, TOP * (1 - u * u) + 0.3 * Math.sin(u * Math.PI)), lerp(CZ, 1.45, v)]; }
      else { const [x, z] = pathAt([[land, 0.55, 1.45], [land + 14, 0.62, 2.9], [gone, -0.6, 4.4]], f); p = [x, 0, z]; }
      add('tuyul', p, [[0, 'think', 'happy'], [pinch - 6, 'point', 'grin'], [pinch, 'slump', 'shock'], [pinch + 12, 'tired', 'sad'], [jump, 'bounce', 'shock'], [land, 'walk', 'sad']],
        {gaze: f < land ? [crab.p[0], TOP + 0.1, CZ] : undefined, dir: f >= land ? -1 : 1});
      break;
    }
    case 'getar': {   // night: Darto hears his drawer rattle
      fx.shutter = 1; fx.clock = 23.5; fx.drawerShake = k01(f, w('getar', 'lacinya') - 4, w('getar', 'bergetar'));
      fx.crabs = [inDrawer(0, {walk: f * 0.6, claw: 0.8})];
      add('darto', [BACKDOOR[0] - 0.55, 0, 0.95], [[0, 'idle', 'tired'], [w('getar', 'mendengar') - 2, 'lookSide', 'worried'], [w('getar', 'bergetar') - 2, 'idle', 'shock']], {gaze: toDrawer});
      break;
    }
    case 'lari': {   // a small cry, tiny running steps - footprints out of the warung; the crab snaps in triumph
      fx.shutter = 1; fx.clock = 23.6;
      fx.drawer = ease(k01(f, F(53.74), F(54.05))); fx.drawerShake = 1 - k01(f, F(53.74), F(54.2));
      fx.crabs = [inDrawer(fx.drawer, {walk: f * 0.3, claw: 1, snap: Math.max(0, Math.sin(f * 0.7))})];
      fx.prints = k01(f, w('lari', 'langkah') - 2, F(57.3));
      add('darto', [BACKDOOR[0] - 0.55, 0, 0.95], [[0, 'idle', 'shock'], [w('lari', 'tangis') - 2, 'lookSide', 'surprised']], {gaze: toDrawer});
      break;
    }
    case 'pagi': case 'kepiting': case 'harga': {   // morning: the neighbours who laughed queue at the warung - to buy crabs
      fx.prints = sh === 'pagi' ? 1 - k01(f, F(59.5), F(61.5)) : 0;
      const kep = w('kepiting', 'kepiting'), buck = w('kepiting', 'Mereka', 2) - 2;
      if (sh !== 'pagi') fx.bucket = sh === 'harga' ? 1 : ease(k01(f, buck, buck + 9));
      if (sh === 'harga') { fx.priceSign = k01(f, F(65.3), F(65.6)); fx.price = f >= w('harga', 'tiga') ? 30000 : 10000; }
      const q: [string, V3][] = [['tetangga1', [2.0, 0, 2.85]], ['tetangga3', [1.3, 0, 3.5]], ['tetangga2', [0.6, 0, 4.1]], ['pakrt', [-0.5, 0, 4.6]], ['narti', [-1.2, 0, 5.1]]];
      const tiga = sh === 'harga' ? w('harga', 'tiga') : 1e9, nk = sh === 'kepiting' ? w('kepiting', 'tidak') : 1e9;
      q.forEach(([who, p], i) => add(who, p, sh === 'pagi'
        ? [[0, 'idle', i === 0 ? 'fake' : 'neutral'], [w('pagi', 'antre') + i * 2, i === 0 ? 'shrug' : 'idle', i === 0 ? 'fake' : 'happy']]
        : sh === 'kepiting' ? [[0, 'idle', 'neutral'], [nk + i * 2, 'cross', 'smirk'], [kep - 2 + i, 'point', 'grin']]
          : [[0, 'idle', 'happy'], [tiga + i * 2, 'slump', 'shock']],
        {gaze: sh === 'kepiting' && f > buck ? [BUCKET[0], 0.4, BUCKET[2]] : sh === 'harga' && f > F(65.4) ? [PRICE[0], PRICE[1], PRICE[2]] : DART_EYE, bg: i > 2}));
      darto(sh === 'pagi' ? [[0, 'idle', 'neutral'], [w('pagi', 'warungnya') - 2, 'proud', 'smug']]
        : sh === 'kepiting' ? [[0, 'present', 'happy'], [nk, 'think', 'surprised'], [buck, 'present', 'grin']]
          : [[0, 'proud', 'smug'], [w('harga', 'menaikkan') - 2, 'point', 'smirk'], [w('harga', 'tiga') - 2, 'wink', 'wink']],
        {gaze: sh === 'harga' && f > w('harga', 'Pak') ? 'cam' : [2.0, 1.4, 2.85], pointUp: sh === 'harga'});
      break;
    }
  }
  void CLOCK;
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
