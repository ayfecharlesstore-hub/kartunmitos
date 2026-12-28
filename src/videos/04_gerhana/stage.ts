// STAGE - "Warga Itu Memukul Panci Saat Gerhana Bulan": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Myth framing: the kampung beats show what people DO (pans, kentongan, a red moon); only the legend (kahyangan, langit; sepia)
// shows Batara Kala, told as "kata orang tua dulu". Mouths move only on quoted lines (Udin, Pak RT) via says().
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import {WORDS} from './timeline';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {KampungFx} from '../../engine/kits/kampung/kampung';
import {BALAI} from '../../engine/kits/kampung/kampungData';
import {RONDA, KENTONGAN, KALA, MOONCHAR, HEAD_Y, LEG} from './gerhanaData';
export {TOTAL, shotAt};

export type Legend = {
  place: 'kampung' | 'kahyangan' | 'langit';
  head?: {p: V3; s: number; expr: Expr; open: number; look: number; roll: number; talk?: boolean};
  moon?: {p: V3; s: number; expr: Expr; arm: boolean; spin: number};
  cakra?: {p: V3; s: number};
  puffs: {p: V3; k: number; r: number; n?: number; seed?: number}[];
  burst?: {p: V3; k: number; word: string; s: number};
  kendi: boolean;   // the kendi still on its pedestal
};
export type GFx = KampungFx & {moon: number; kent: number; ronda: boolean; leg: Legend};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: GFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerp3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
type Act = Parameters<typeof seq>[1];
type H = {L?: string; R?: string};
const PAN: H = {L: 'panci', R: 'sendok'}, WOK: H = {L: 'wajan', R: 'sutil'}, LID: H = {L: 'tutup', R: 'sendok'}, BUCKET: H = {L: 'ember', R: 'stick'}, POT2: H = {L: 'panci', R: 'stick'};

/** moon phase: 0 = eclipsed (copper) .. 1 = full; the light comes back on the narration in the field */
export function moonPhase(f: number) {
  const sh = shotAt(f).name; if (sh === 'kerupuk') return 1; if (sh !== 'lapangan') return 0.04;
  const a = w('lapangan', 'secuil'), b = w('lapangan', 'separuh'), c = w('lapangan', 'bulan', 3);
  if (f < a) return 0.04; if (f < b) return lerp(0.04, 0.5, ease(k01(f, a, b + 4)));
  return Math.min(1, lerp(0.5, 1, ease(k01(f, b + 4, c + 14))));
}

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const leg: Legend = {place: 'kampung', puffs: [], kendi: true};
  const fx: GFx = {moon: moonPhase(f), kent: 0, ronda: true, leg, shutter: 0, clock: 21};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** a banging neighbour: act bang / bangUp with the props in hand */
  const banger = (who: string, p: V3, held: H, up: boolean, expr: Expr = 'grin', o: Partial<PersonP> = {}, from = 0) => add(who, p, [[from, up ? 'bangUp' : 'bang', expr]], {held, ...o});
  switch (sh) {
    case 'gang': {   // night lane: the whole street beats pans at the sky; on "Bulannya yang hilang" everybody looks up at the copper moon
      const up = w('gang', 'Bulannya') - 4;
      banger('pemuda', [18.0, 0, 5.4], PAN, true, 'grin');
      banger('ibu2', [19.25, 0, 5.05], WOK, true, 'worried');
      add('tetangga1', [16.55, 0, 5.9], [[0, 'bang', 'grin'], [up + 2, 'bangUp', 'surprised']], {held: LID});
      add('bapak', [20.7, 0, 6.0], [[0, 'bang', 'angry'], [up + 5, 'bangUp', 'worried']], {held: BUCKET});
      add('anak1', [17.35, 0, 6.6], [[0, 'bang', 'happy'], [up, 'bangUp', 'shock']], {held: LID});
      banger('gadis', [21.65, 0, 5.45], PAN, true, 'worried');
      add('tetangga3', [15.6, 0, 5.15], [[0, 'bang', 'grin'], [up + 7, 'bangUp', 'grin']], {held: POT2});
      banger('tetangga2', [22.7, 0, 6.35], WOK, false, 'grin', {bg: true});
      banger('ibu3', [14.2, 0, 6.1], LID, false, 'worried', {bg: true});
      break;
    }
    case 'balai': {   // Nenek on the balai beating a lid slowly; Udin back from the city walks up laughing: "it's only an eclipse!"
      const NE: V3 = [BALAI[0] - 0.35, 0, BALAI[2] + 0.02], arrive = F(9.1), laugh = w('balai', 'tertawa') - 2, line = w('balai', 'Itu') - 3, nenek = w('balai', 'Nenek') - 3;
      const [ux, uz] = pathAt([[F(7.52), 16.5, 3.65], [arrive, 13.85, 2.95]], f);
      const U: V3 = [ux, 0, uz];
      add('udin', U, [[0, 'walk', 'happy'], [arrive, 'idle', 'happy'], [laugh, 'shrug', 'grin'], [line, 'point', 'smirk'], [w('balai', 'Bulan') - 2, 'talk', 'smug'], [nenek, 'shrug', 'surprised']],
        {gaze: f < arrive ? undefined : [NE[0], 1.0, NE[2]], pointUp: true, talk: says(t, 10.5, 13.72)});
      add('nenek', NE, [[0, 'bang', 'neutral'], [nenek, 'bang', 'closed']], {sit: true, held: LID, gaze: [NE[0] - 0.4, 2.5, NE[2] - 2], pace: 0.8});
      add('anak2', [BALAI[0] + 0.5, 0, BALAI[2] + 0.05], [[0, 'bang', 'happy'], [laugh + 6, 'bang', 'surprised']], {sit: true, held: LID});
      banger('anak3', [11.15, 0, 2.45], POT2, false, 'grin');
      banger('kakek', [10.1, 0, 2.7], PAN, true, 'neutral', {bg: true});
      banger('ibu1', [10.9, 0, 5.6], WOK, true, 'worried', {bg: true});
      banger('ibu3', [9.0, 0, 6.2], LID, false, 'grin', {bg: true});
      break;
    }
    case 'kahyangan': {   // LEGEND (sepia, day): the raksasa steals the water of immortality, the moon reports him, the cakra takes his head
      extra.push('sepia'); leg.place = 'kahyangan';
      const grab = w('kahyangan', 'mencuri') + 4, take = w('kahyangan', 'air'), drink = w('kahyangan', 'keabadian'), rep = w('kahyangan', 'dan'), cut = w('kahyangan', 'dipenggal') + 4;
      const fly0 = cut - 12, laugh = w('kahyangan', 'itu') - 2;
      leg.kendi = f < take;
      if (f < cut) add('kala', KALA, [[0, 'proud', 'smug'], [w('kahyangan', 'Batara') - 2, 'flex', 'grin'], [grab, 'give', 'smirk'], [take, 'hold', 'happy'], [drink, 'drink', 'closed'],
        [rep + 4, 'idle', 'surprised'], [w('kahyangan', 'melaporkannya'), 'shrug', 'angry'], [fly0, 'idle', 'shock']],
        {held: f >= take ? {R: 'kendi'} : undefined, heldRot: f >= drink && f < rep + 4 ? 1.3 * Math.min(1, (f - drink) / 8) : 0, gaze: f >= rep ? [MOONCHAR[0], 2.5, MOONCHAR[2]] : 'cam', view: 'front'});
      const mo: Expr = f < rep ? 'happy' : f < cut ? 'angry' : f < laugh ? 'shock' : 'worried';
      leg.moon = {p: [MOONCHAR[0], MOONCHAR[1] + 0.08 * Math.sin(f * 0.12), MOONCHAR[2]], s: 0.55, expr: mo, arm: f >= rep + 3 && f < cut + 20, spin: 0.05 * Math.sin(f * 0.07)};
      if (f >= fly0 && f < cut + 8) { const u = ease(k01(f, fly0, cut)); leg.cakra = {p: [lerp(MOONCHAR[0] - 0.3, KALA[0] + 0.3, u), lerp(3.6, HEAD_Y - 0.5, u) + 0.4 * Math.sin(u * Math.PI), KALA[2] + 0.4], s: 1.0}; }
      if (f >= cut) {
        const hp: V3 = [KALA[0], HEAD_Y + 0.25 * ease(k01(f, cut, cut + 30)) + 0.07 * Math.sin(f * 0.15), KALA[2]];
        leg.head = {p: hp, s: 2.3, expr: f < w('kahyangan', 'tapi') ? 'shock' : f < laugh ? 'smirk' : 'grin', open: 0, look: 0, roll: f >= laugh ? 0.06 * Math.sin(f * 0.5) : 0.04 * Math.sin(f * 0.2)};
        leg.puffs.push({p: [KALA[0], 1.1, KALA[2]], k: k01(f, cut, cut + 36), r: 1.2, n: 12, seed: 7});
      }
      break;
    }
    case 'langit': {   // LEGEND (sepia, night sky): the head swallows the moon whole - and it falls out of his neck; a "DUNG!" makes him spit it out
      extra.push('sepia'); leg.place = 'langit';
      const [lx, , lz] = LEG, S = 2.3;
      const lunge = w('langit', 'setiap'), op = w('langit', 'ditelannya') - 4, gulp = w('langit', 'bulat-bulat') + 6;
      const out0 = w('langit', 'keluar') - 4, out1 = w('langit', 'lehernya') + 10;
      const op2 = w('langit', 'Supaya'), gulp2 = w('langit', 'keluar', 2) + 2, bang = w('langit', 'kaget') - 2, spit = bang + 6;
      // head path: drifts toward the moon, gulps, then floats back
      const hx = lerp(lx - 1.6, lx + 0.4, ease(k01(f, lunge, op + 4))) + 0.06 * Math.sin(f * 0.1);
      const jump = f >= bang ? 0.5 * Math.sin(Math.PI * k01(f, bang, bang + 14)) : 0;
      const hp: V3 = [hx, 3.0 + 0.08 * Math.sin(f * 0.13) + jump, lz];
      const open = Math.max(Math.sin(Math.PI * k01(f, op, gulp - 4)), Math.sin(Math.PI * k01(f, op2, gulp2)));
      let hexpr: Expr = f < lunge ? 'smirk' : f < op ? 'grin' : f < gulp + 4 ? 'grin' : f < w('langit', 'badan') ? 'smug' : f < out0 ? 'smug' : f < out1 + 6 ? 'shock' : f < op2 ? 'angry' : f < bang ? 'smug' : 'shock';
      if (f >= bang + 30) hexpr = 'worried';
      leg.head = {p: hp, s: S, expr: hexpr, open, look: f >= out0 && f < out1 + 6 ? -0.6 : f >= lunge && f < gulp ? 0.6 : 0, roll: f >= bang && f < bang + 20 ? 0.12 * Math.sin(f * 1.3) : 0.03 * Math.sin(f * 0.17)};
      const mouth: V3 = [hp[0], hp[1] - 0.32, hp[2] + 0.05], neck: V3 = [hp[0], hp[1] - 0.85, hp[2] + 0.02];
      // the moon: hovers nervously, is sucked in, slides out of the neck, gulped again, shot out by the fright
      let mp: V3 = [lx + 2.4 - 0.4 * ease(k01(f, lunge, op)), 3.35 + 0.1 * Math.sin(f * 0.21), lz - 0.2], ms = 0.55, mexpr: Expr = f < lunge ? 'worried' : 'shock', spin = 0.08 * Math.sin(f * 0.3);
      const sw = k01(f, op + 6, gulp - 6);
      if (f >= op + 6 && f < gulp) { mp = lerp3(mp, mouth, ease(sw)); ms = 0.55 * (1 - 0.85 * ease(sw)); spin = 3 * sw; }
      const inside = (f >= gulp - 6 && f < out0) || (f >= gulp2 && f < spit);
      if (f >= out0 && f < op2 + 4) { const u = ease(k01(f, out0, out1)); mp = [neck[0] + 0.5 * u, neck[1] - 1.1 * u, neck[2] + 0.1]; ms = lerp(0.05, 0.5, u); mexpr = u < 1 ? 'surprised' : 'happy'; spin = 1.5 * (1 - u); }
      if (f >= op2 + 4 && f < gulp2) { const u = ease(k01(f, op2 + 4, gulp2 - 2)); const from: V3 = [neck[0] + 0.5, neck[1] - 1.1, neck[2] + 0.1]; mp = lerp3(from, mouth, u); ms = 0.5 * (1 - 0.85 * u); mexpr = 'shock'; spin = 2.5 * u; }
      if (f >= spit) { const u = ease(k01(f, spit, spit + 20)); mp = [neck[0] + 2.2 * u, neck[1] - 0.3 * u + 0.8 * Math.sin(u * Math.PI), neck[2] + 0.2]; ms = lerp(0.1, 0.55, u); mexpr = 'grin'; spin = 4 * (1 - u); }
      if (!inside) leg.moon = {p: mp, s: ms, expr: mexpr, arm: false, spin};
      leg.puffs.push({p: [hp[0], hp[1] - 1.12, hp[2] - 0.1], k: 0.3 + 0.08 * Math.sin(f * 0.1), r: 0.32, n: 6, seed: 11});   // the cloud where his neck ends
      if (f >= out0 - 2) leg.puffs.push({p: [neck[0], neck[1] - 0.2, neck[2] - 0.15], k: k01(f, out0 - 2, out0 + 26), r: 0.3, n: 6, seed: 21});
      if (f >= spit - 2) leg.puffs.push({p: [neck[0], neck[1] - 0.2, neck[2] - 0.15], k: k01(f, spit - 2, spit + 22), r: 0.4, n: 7, seed: 31});
      leg.burst = {p: [hp[0] - 1.25, hp[1] + 0.9, hp[2] + 0.4], k: k01(f, bang, bang + 34), word: 'DUNG!', s: 1.5};
      break;
    }
    case 'pukul': {   // the lane: Pak RT on the kentongan, Bu Narti on her wok, Pak Darto shakes his kerupuk tin; one pan - ten - the whole lane
      const rt = w('pukul', 'Pak'), bu = w('pukul', 'Bu'), dt = w('pukul', 'Pak', 2), satu = w('pukul', 'Satu'), sep = w('pukul', 'sepuluh') - 10, all = w('pukul', 'seluruh') - 6;
      add('pakrt', [-11.95, 0, 2.62], [[0, 'kentong', 'angry']], {held: {R: 'stick'}, gaze: [KENTONGAN[0], KENTONGAN[1], KENTONGAN[2]], dir: 1});
      { const per = 9, u = ((f + 1) % per) / per; fx.kent = u < 0.12 ? 1 - u / 0.12 : -0.4 * Math.sin(Math.PI * (u - 0.12) / 0.88); }
      add('peronda1', [RONDA.x - 0.45, 0, RONDA.z + 0.05], [[0, 'cheer', 'grin']], {sit: true, held: {L: 'senter'}});
      banger('peronda2', [-13.45, 0, 2.6], POT2, false, 'grin');
      add('narti', [-8.35, 0, 2.42], [[0, 'idle', 'neutral'], [bu - 6, 'bang', 'angry']], {held: WOK});
      banger('bocah1', [-7.35, 0, 2.65], LID, false, 'grin', {}, bu);
      banger('bocah2', [-9.25, 0, 2.7], LID, true, 'happy', {}, bu);
      add('darto', [2.6, 0, 3.0], [[0, 'hold', 'neutral'], [dt - 4, 'shake', 'grin']], {held: {R: 'kaleng'}});
      banger('anak2', [1.4, 0, 3.15], LID, false, 'happy', {}, dt);
      // "satu panci": one young man on the lane; "sepuluh": ten neighbours stream in from both sides; "seluruh": the whole lane
      add('pemuda', [5.6, 0, 5.4], [[0, 'idle', 'neutral'], [satu - 3, 'bangUp', 'rage']], {held: PAN});
      const crowd: [string, V3, H, boolean][] = [['tetangga1', [6.6, 0, 6.15], LID, true], ['ibu3', [3.4, 0, 6.2], WOK, false], ['bapak', [7.1, 0, 5.4], BUCKET, true], ['kakek', [2.2, 0, 6.5], PAN, false],
        ['ibu1', [8.2, 0, 6.3], LID, true], ['gadis', [0.9, 0, 5.6], POT2, true], ['tetangga2', [-0.4, 0, 6.4], PAN, false], ['ibu2', [9.4, 0, 5.7], WOK, true], ['anak1', [6.6, 0, 7.0], LID, false], ['tetangga3', [-1.6, 0, 5.5], POT2, true]];
      crowd.forEach(([who, p, held, up], i) => {
        const fromR = p[0] > 4.5, x0 = fromR ? p[0] + 5.5 : p[0] - 5.5, a = sep - 26 + (i % 4) * 3, b = sep - 2 + (i % 3) * 3;
        if (f < a) return;
        const [x, z] = pathAt([[a, x0, p[2]], [b, p[0], p[2]]], f);
        add(who, [x, 0, z], [[a, 'walk', 'grin'], [b, up ? 'bangUp' : 'bang', i % 2 ? 'grin' : 'angry']], {held, bg: f < all});
      });
      break;
    }
    case 'lapangan': {   // the field: Udin covers his ears and shouts; the moon comes back; they cheer; Pak RT pats his chest
      const ears = w('lapangan', 'Udin'), look = w('lapangan', 'Pelan-pelan'), cheer = w('lapangan', 'Warga') - 2, pat = w('lapangan', 'menepuk') - 4, slow = w('lapangan', 'secuil');
      const quiet = (f: number) => f >= slow + 30 && f < cheer;   // pans slow down to watching while the light returns
      add('udin', [40.5, 0, -0.8], [[0, 'ears', 'rage'], [w('lapangan', 'Bunyi') - 2, 'ears', 'angry'], [look + 4, 'idle', 'surprised'], [cheer, 'shrug', 'neutral'], [w('lapangan', 'Takut') - 2, 'cross', 'tired']],
        {talk: says(t, 52.9, 54.94), gaze: f >= cheer ? [39.7, 1.1, -2.6] : 'cam'});
      const ppl: [string, V3, H, boolean][] = [
        ['ibu1', [38.85, 0, -1.65], WOK, true], ['pemuda', [42.25, 0, -1.55], PAN, true], ['anak1', [39.3, 0, -1.0], LID, false], ['anak2', [41.85, 0, -0.7], LID, false],
        ['narti', [41.5, 0, -2.75], WOK, false], ['gadis', [37.75, 0, -2.95], POT2, true], ['bapak', [43.45, 0, -2.85], BUCKET, true], ['anak3', [36.9, 0, -1.6], POT2, false],
        ['darto', [40.6, 0, -4.05], {R: 'kaleng'}, false], ['tetangga1', [38.55, 0, -4.25], LID, true], ['tetangga2', [42.65, 0, -4.15], PAN, false], ['kakek', [36.8, 0, -4.4], PAN, false], ['ibu2', [44.35, 0, -4.35], WOK, true],
        ['tetangga3', [39.6, 0, -5.6], POT2, true], ['ibu3', [41.75, 0, -5.65], LID, false], ['peronda1', [37.85, 0, -5.85], POT2, true], ['peronda2', [43.6, 0, -5.75], PAN, false],
        ['bocah1', [44.7, 0, -1.7], LID, true], ['bocah2', [35.9, 0, -2.6], LID, false], ['nenek', [45.5, 0, -3.1], LID, false]];
      ppl.forEach(([who, p, held, up], i) => {
        const bangAct = who === 'darto' ? 'shake' : up ? 'bangUp' : 'bang';
        const list: Act = [[0, bangAct, i % 3 ? 'grin' : 'angry'], [slow + 30 + (i % 5) * 3, 'idle', 'surprised'], [cheer + (i % 4) * 2, 'cheer', i % 2 ? 'grin' : 'happy']];
        add(who, p, list, {held, bg: i >= 13, gaze: quiet(f) ? [p[0], 3, p[2] - 3] : undefined});
      });
      add('pakrt', [39.65, 0, -2.6], [[0, 'bangUp', 'angry'], [slow + 32, 'idle', 'surprised'], [cheer, 'cheer', 'grin'], [pat, 'pat', 'proud'], [w('lapangan', 'Tuh') - 2, 'talk', 'smug']],
        {held: f < pat ? PAN : undefined, talk: says(t, 65.84, 67.7), gaze: f >= w('lapangan', 'Tuh') - 2 ? [40.5, 1.0, -0.8] : undefined});
      break;
    }
    case 'kerupuk': {   // the warung: Darto opens the tin - all crushed - and hands a piece to everyone who beat a pan. Udin gets none.
      const open = w('kerupuk', 'membuka') + 6, crush = w('kerupuk', 'remuk'), give0 = w('kerupuk', 'dibagikan');
      const DT: V3 = [2.55, 0, 3.05];
      const q: [string, V3][] = [['pakrt', [3.55, 0, 3.55]], ['narti', [4.25, 0, 4.05]], ['pemuda', [4.95, 0, 4.55]], ['ibu1', [5.6, 0, 4.95]], ['tetangga1', [6.3, 0, 5.3]], ['anak1', [3.2, 0, 4.4]], ['kakek', [1.3, 0, 3.9]], ['gadis', [0.6, 0, 4.6]],
        ['ibu2', [-0.3, 0, 5.2]], ['bapak', [2.0, 0, 5.4]]];
      const gets = (i: number) => give0 + i * 9;
      const giving = f >= give0 && f < gets(q.length) + 6, gi = Math.min(q.length - 1, Math.max(0, Math.floor((f - give0) / 9)));
      add('darto', DT, giving ? [[0, 'hold', 'happy'], [gets(gi) - 2, 'give', 'grin']] : f < give0 ? [[0, 'hold', 'neutral'], [crush - 2, 'hold', 'shock'], [crush + 18, 'hold', 'smirk']] : [[0, 'proud', 'happy']],
        {held: {L: f < open ? 'kaleng' : 'kalengBuka', R: giving ? 'kerupuk' : undefined}, gaze: giving ? [q[gi][1][0], 1.0, q[gi][1][2]] : f < give0 ? 'cam' : undefined});
      q.forEach(([who, p], i) => { const g = gets(i);
        add(who, p, f < g ? [[0, 'idle', i % 2 ? 'happy' : 'neutral']] : [[g, 'idle', 'happy'], [g + 8, 'eat', 'closed']], {held: f >= g ? {R: 'kerupuk'} : undefined, gaze: f < g ? [DT[0], 1.0, DT[2]] : undefined, bg: i >= 6});
      });
      const U: V3 = [7.55, 0, 6.55], benar = w('kerupuk', 'benar') - 4, tapi = w('kerupuk', 'Tapi') - 2;
      add('udin', U, [[0, 'cross', 'neutral'], [benar, 'proud', 'smug'], [tapi, 'idle', 'neutral'], [w('kerupuk', 'kebagian') - 6, 'slump', 'sad']], {gaze: f < tapi ? [DT[0], 1.0, DT[2]] : f < w('kerupuk', 'kebagian') - 6 ? [4.95, 1.0, 4.55] : 'cam'});
      break;
    }
  }
  if (sh === 'pukul') fx.ronda = true;
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
