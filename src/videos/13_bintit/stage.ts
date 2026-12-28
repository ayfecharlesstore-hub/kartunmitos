// STAGE - "Jangan Mengintip Orang Mandi, Nanti Bintitan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): pagi (Tono's house one school morning: the bathroom door steaming, Nenek at the table
// "kata orang tua dulu", Tono ready for school, bangs on the door, listens, bends to the keyhole -> Ibu right behind him -> the door
// opens: Mas Bayu yawning, he had fallen asleep) -> besok (next morning: Tono's eyelid swollen, the red bintil, Ibu "tuh kan!") ->
// puskesmas (Bu Bidan: not from peeking - germs from dirty hands rubbing the eye) -> kelereng (the afternoon before, flashback: marbles
// in the dirt, then Tono rubs his eye with a dirty hand) -> akhir (a later morning: Tono waits his turn without peeking and washes his
// hands at the padasan; the door opens: Mas Bayu again, yawning).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {Z0, KM, KM_X, KEYHOLE, CLOCK, NENEK_SEAT, TONO_DOOR, TONO_KNOCK, IBU_BEHIND, TONO_WASH, DAPUR_IN, PADASAN,
  TONO_STOOL, BIDAN_P, IBU_PUSK, RING, KIDS} from './bintitData';
export {TOTAL, shotAt};

export type BFx = {tod: 'pagi' | 'sore'; door: number; steam: number; stream: number; shot: number;
  kuman: {p: V3; k: number; r: number} | null; burst: {p: V3; k: number; word: string} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: BFx};

const F = (s: number) => Math.round(s * 30);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
type Act = Parameters<typeof seq>[1];

// key times (voice clock)
export const T = {kata: 5.56, bintil: 9.02, nama: 10.58, pagi: 11.68, tapi: 13.94, bayu: 15.36, jam: 16.6, gedor: 17.9, teriak: 18.92, teriakEnd: 20.3, sepi: 20.38,
  air: 22.36, byur1: 23.5, byur2: 23.88, penasaran: 24.36, pelan: 25.42, intip: 26.4, tonooo: 27.9, tonoooEnd: 28.62, belakang: 28.88, jangan: 30.56, janganEnd: 32.6,
  nyengir: 32.86, cuma: 33.92, cumaEnd: 36.2, buka: 36.42, keluar: 37.38, uap: 38.58, tidur: 39.12,
  besok: 40.7, bengkak: 41.86, merah: 43.48, bintil2: 43.96, tuh: 44.98, tuhEnd: 45.9,
  bidan: 46.84, bukan: 48.7, kuman: 51.26, tangan: 52.7, kucekB: 53.46,
  kemarin: 54.76, main: 56.06, tanah: 56.84, kucek: 57.6, dicuci: 59.44,
  jadi: 60.5, janganI: 62.54, hargai: 63.26, rajin: 64.52, cuci: 65.32, sekarang: 66.22, sambil: 68.02, cuci2: 68.58};
export const DOOR_OPEN = T.buka + 0.45, END_OPEN = 68.9;

const TONO_LINE: V3 = [0.0, 0, Z0 + 0.95], TONO_BACK: V3 = [0.1, 0, Z0 + 1.1];
const BAYU_IN: V3 = [KM_X, 0, Z0 - 0.6], BAYU_OUT: V3 = [KM_X - 0.1, 0, Z0 + 0.95];
const IBU_MEJA: V3 = [1.55, 0, -1.25];
const face = (p: V3, h: number): V3 => [p[0], h, p[2]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: BFx = {tod: 'pagi', door: 0, steam: 0, stream: 0, shot: 0, kuman: null, burst: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  /** walk along a path ([frame, x, z] keys) while playing the given act list unchanged (the list holds its own 'walk' entries) */
  const mv = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = pathAt(path, f); add(who, [x, 0, z], list, o); };
  const nenek = (list: Act, gaze?: V3 | 'cam') => add('nenek', NENEK_SEAT, list, {sit: true, gaze});

  if (sh === 'thumb') {
    // the thumbnail: Tono by the bathroom door, the swollen red eye, shocked; Ibu behind him pointing and shouting
    fx.steam = 1;
    add('tono', [KM.x1 + 0.3, 0, Z0 + 1.35], [[0, 'idle', 'shock']], {gaze: 'cam', stye: 1});
    add('ibu2', [0.2, 0, Z0 + 0.9], [[0, 'point', 'rage']], {gaze: face([KM.x1 + 0.3, 0, Z0 + 1.35], 0.95)});
  } else if (sh === 'pagi') {
    fx.steam = t < T.buka ? 1 : t < T.buka + 1.2 ? 1 - (t - T.buka) / 1.2 : 0;
    fx.door = cl((t - T.buka) / 0.5);
    const tonoF = (p: V3) => face(p, 0.92);
    // Tono: in from the dapur, school-ready -> to the door, points -> the clock -> bangs on the door, shouting -> listens -> curious ->
    // tiptoes to the keyhole, bends -> jumps (Ibu) -> embarrassed grin -> excuse -> steps back as the door opens -> facepalm
    if (t >= T.pagi - 0.6) {
      const at = TONO_KNOCK, P1: V3 = [1.45, 0, Z0 + 1.05];
      const tl: Act = [[0, 'walk', 'happy'], [F(13.3), 'proud', 'happy'], [F(T.tapi), 'walk', 'worried'], [F(14.9), 'idle', 'worried'], [F(T.bayu), 'point', 'angry'], [F(T.jam), 'idle', 'tired'],
        [F(T.gedor), 'knock', 'angry'], [F(T.teriakEnd), 'idle', 'worried'], [F(21.54), 'lookSide', 'surprised'], [F(T.penasaran), 'think', 'smirk'], [F(T.pelan), 'walk', 'smirk'],
        [F(T.intip), 'peek', 'smirk'], [F(T.tonooo), 'idle', 'shock'], [F(T.belakang), 'idle', 'worried'], [F(T.nyengir), 'scratch', 'grin'], [F(T.cuma), 'shrug', 'fake'],
        [F(T.buka), 'walk', 'surprised'], [F(37.2), 'idle', 'surprised'], [F(T.tidur), 'facepalm', 'tired']];
      mv('tono', [[F(T.pagi - 0.6), DAPUR_IN[0], DAPUR_IN[2]], [F(12.5), DAPUR_IN[0], Z0 + 0.5], [F(13.3), P1[0], P1[2]], [F(T.tapi), P1[0], P1[2]], [F(14.9), at[0], at[2]],
        [F(T.pelan), at[0], at[2]], [F(T.intip), TONO_DOOR[0], TONO_DOOR[2]], [F(T.buka), TONO_DOOR[0], TONO_DOOR[2]], [F(37.2), TONO_BACK[0], TONO_BACK[2]]], tl,
        {talk: (t >= T.teriak && t < T.teriakEnd) || (t >= T.cuma && t < T.cumaEnd), view: t >= T.intip - 0.3 && t < T.tonooo ? 'side' : undefined, dir: t >= T.intip - 0.3 && t < T.tonooo ? -1 : undefined,
          gaze: t < 13.3 ? 'cam' : t < T.tapi ? 'cam' : t < T.jam ? face(KEYHOLE, 1.2) : t < T.gedor ? CLOCK : t < T.penasaran ? face(KEYHOLE, 1.1) : t < T.pelan ? 'cam'
            : t < T.tonooo ? KEYHOLE : t < T.buka ? face(IBU_BEHIND, 1.3) : t < T.tidur ? face(BAYU_OUT, 1.5) : 'cam'});
    }
    // Ibu: tiptoes in from the dapur behind Tono -> "Tonooo!" -> arms crossed -> "Jangan ngintip! Nanti bintitan!" -> waits -> sees Bayu
    if (t >= T.pelan - 0.4) {
      const il: Act = [[0, 'walk', 'angry'], [F(27.5), 'cross', 'angry'], [F(T.tonooo), 'point', 'rage'], [F(T.belakang), 'cross', 'angry'], [F(T.jangan), 'point', 'angry'],
        [F(T.nyengir), 'cross', 'angry'], [F(T.buka), 'idle', 'surprised'], [F(T.tidur), 'cross', 'tired']];
      mv('ibu2', [[F(T.pelan - 0.4), DAPUR_IN[0], DAPUR_IN[2]], [F(26.4), DAPUR_IN[0], Z0 + 0.5], [F(27.5), IBU_BEHIND[0], IBU_BEHIND[2]]], il,
        {talk: (t >= T.tonooo && t < T.tonoooEnd) || (t >= T.jangan && t < T.janganEnd), gaze: t < T.buka ? tonoF(TONO_DOOR) : face(BAYU_OUT, 1.5)});
    }
    // Mas Bayu: out of the bathroom as the door swings open, towel in hand, a huge yawn, scratches his head - he had dozed off
    if (t >= DOOR_OPEN - 0.1) {
      mv('bayu', [[F(DOOR_OPEN - 0.1), BAYU_IN[0], BAYU_IN[2]], [F(T.keluar + 0.5), BAYU_OUT[0], BAYU_OUT[2]]], [[0, 'walk', 'tired'], [F(T.keluar + 0.5), 'idle', 'tired'], [F(T.uap), 'yawn', 'yawn'], [F(T.tidur + 0.4), 'scratch', 'tired']],
        {gaze: t < T.tidur ? 'cam' : face(TONO_BACK, 0.9)});
    }
    // Nenek at the table: peanuts -> "kata orang tua dulu" to us -> taps her eyelid -> back to her plate -> reacts to the banging, the shout, the yawn
    nenek([[0, 'peel', 'neutral'], [F(T.kata), 'present', 'smug'], [F(T.bintil), 'scratch', 'smug'], [F(T.nama + 0.6), 'peel', 'neutral'], [F(T.gedor + 0.3), 'lookSide', 'surprised'],
      [F(T.sepi), 'peel', 'neutral'], [F(T.tonooo), 'idle', 'surprised'], [F(T.jangan), 'cross', 'smug'], [F(T.cuma), 'peel', 'smirk'], [F(T.buka), 'idle', 'surprised'], [F(T.tidur), 'cheer', 'grin']],
      t < T.kata ? face(PADASAN, 0.6) : t < T.pagi ? 'cam' : t < T.buka ? [TONO_KNOCK[0], 1.0, TONO_KNOCK[2]] : face(BAYU_OUT, 1.5));
  } else if (sh === 'besok') {
    // next morning: Tono rubbing his eye -> the swollen lid, the red bintil -> Ibu: "Tuh kan! Bintitan!"
    const TP: V3 = [0.15, 0, -1.0], IP: V3 = [1.05, 0, -0.75];
    const k = t < T.bengkak ? 0.35 : cl(0.35 + (t - T.bengkak) / (T.bintil2 - T.bengkak) * 0.65, 0, 1);
    add('tono', TP, [[0, 'kucek', 'tired'], [F(T.bengkak), 'idle', 'worried'], [F(T.merah), 'point', 'sad'], [F(T.tuh), 'idle', 'shock']],
      {stye: k, gaze: t < T.tuh ? 'cam' : face(IP, 1.35), pointUp: true});
    add('ibu2', IP, [[0, 'idle', 'neutral'], [F(T.bengkak), 'idle', 'surprised'], [F(T.tuh), 'point', 'rage'], [F(T.tuhEnd), 'cross', 'smug']],
      {talk: t >= T.tuh && t < T.tuhEnd, gaze: face(TP, 0.92)});
    nenek([[0, 'peel', 'neutral'], [F(T.merah), 'idle', 'surprised'], [F(T.tuh), 'proud', 'smug']], t < T.merah ? face(TP, 0.9) : t < T.tuh ? face(TP, 0.9) : 'cam');
    if (t >= T.bintil2 && t < T.bintil2 + 1.0) fx.burst = {p: [TP[0] - 0.35, 1.15, TP[2] + 0.1], k: (t - T.bintil2) / 1.0, word: 'BINTIL!'};
  } else if (sh === 'puskesmas') {
    // Bu Bidan explains: not from peeking -> germs -> from dirty hands -> rubbing the eye (she mimes it); the germs pop up on Tono's hands
    add('tono', TONO_STOOL, [[0, 'idle', 'worried'], [F(T.bukan), 'idle', 'surprised'], [F(T.kuman), 'hold', 'worried'], [F(T.tangan), 'hold', 'shock']],
      {sit: true, stye: 1, gaze: t < T.kuman ? face(BIDAN_P, 1.45) : [TONO_STOOL[0], 0.35, TONO_STOOL[2] + 0.3]});
    add('bidan', BIDAN_P, [[0, 'idle', 'happy'], [F(T.bukan), 'shrug', 'smirk'], [F(50.4), 'present', 'happy'], [F(T.tangan - 0.6), 'point', 'neutral'], [F(T.kucekB), 'kucek', 'smirk']],
      {gaze: t < T.bukan ? face(TONO_STOOL, 0.75) : t < 50.4 ? face(IBU_PUSK, 1.4) : t < T.tangan - 0.6 ? 'cam' : [TONO_STOOL[0], 0.4, TONO_STOOL[2] + 0.2]});
    add('ibu2', IBU_PUSK, [[0, 'cross', 'smug'], [F(T.bukan), 'idle', 'surprised'], [F(50.4), 'think', 'worried'], [F(T.tangan), 'idle', 'shock']],
      {gaze: t < 50.4 ? face(BIDAN_P, 1.45) : face(TONO_STOOL, 0.75)});
    if (t >= T.kuman) fx.kuman = {p: [TONO_STOOL[0], 0.48, TONO_STOOL[2] + 0.2], k: cl((t - T.kuman) / 1.5, 0.01, 1), r: 0.14};
  } else if (sh === 'kelereng') {
    // the afternoon before: four kids squatting round the ring -> Tono shoots, a marble flies out -> cheers -> Tono stands, rubs his eye with the dirty hand -> germs at his eye
    fx.tod = 'sore'; fx.shot = cl((t - T.main) / 1.0);
    if (t >= T.tanah && t < T.tanah + 0.8) fx.burst = {p: [RING[0] + 0.55, 0.35, RING[2] + 0.1], k: (t - T.tanah) / 0.8, word: 'TEK!'};
    for (const [i, [w, p]] of KIDS.entries()) {
      const tono = w === 'tono', ringF: V3 = [RING[0], 0.05, RING[2]];
      const list: Act = tono ? [[0, 'squat', 'happy'], [F(T.main), 'squat', 'smirk'], [F(T.tanah), 'cheer', 'grin'], [F(T.kucek), 'kucek', 'tired'], [F(T.dicuci), 'kucek', 'worried']]
        : [[0, 'squat', i % 2 ? 'happy' : 'smirk'], [F(T.tanah + 0.1 * i), i === 1 ? 'shrug' : 'squat', i === 1 ? 'sad' : 'grin'], [F(T.kucek + 0.2 * i), 'squat', 'happy']];
      add(w, p, list, {gaze: tono && t >= T.kucek ? 'cam' : ringF});
    }
    if (t >= T.kucek + 0.3) fx.kuman = {p: [KIDS[0][1][0] - 0.08, 0.74, KIDS[0][1][2] + 0.2], k: cl((t - T.kucek - 0.3) / 1.4, 0.01, 1), r: 0.16};
  } else {
    // akhir: a later morning, Bayu in the bathroom again (steam). Tono waits his turn - no peeking; washes his hands at the padasan with soap
    fx.steam = t < END_OPEN ? 1 : 0; fx.door = cl((t - END_OPEN) / 0.45) * 0.75;
    fx.stream = (t >= T.cuci - 0.2 && t < T.sekarang) || t >= T.sambil ? 1 : 0;
    const tl: Act = [[0, 'idle', 'happy'], [F(T.janganI), 'lookSide', 'smirk'], [F(T.hargai), 'wave', 'happy'], [F(T.rajin), 'walk', 'happy'], [F(T.cuci), 'wash', 'happy'],
      [F(T.sekarang), 'proud', 'grin'], [F(T.sambil), 'wash', 'happy'], [F(END_OPEN + 0.3), 'idle', 'surprised']];
    mv('tono', [[F(T.rajin), TONO_LINE[0], TONO_LINE[2]], [F(T.cuci - 0.1), TONO_WASH[0], TONO_WASH[2]]], tl,
      {gaze: t < T.janganI ? 'cam' : t < T.hargai ? face(KEYHOLE, 1.0) : t < T.rajin ? 'cam' : t < T.sekarang ? [PADASAN[0], 0.55, PADASAN[2] + 0.4] : t < T.sambil ? 'cam'
        : t < END_OPEN + 0.3 ? [PADASAN[0], 0.55, PADASAN[2] + 0.4] : face(BAYU_IN, 1.5)});
    add('ibu2', IBU_MEJA, [[0, 'cross', 'happy'], [F(T.hargai), 'proud', 'smug'], [F(T.sekarang), 'cross', 'happy']], {gaze: face(t < T.rajin ? TONO_LINE : TONO_WASH, 0.92)});
    nenek([[0, 'peel', 'neutral'], [F(T.janganI), 'idle', 'happy'], [F(T.hargai + 0.4), 'proud', 'smug'], [F(T.rajin + 0.6), 'peel', 'happy']], t < T.janganI ? face(TONO_LINE, 0.9) : t < T.rajin ? 'cam' : face(TONO_WASH, 0.9));
    if (t >= END_OPEN + 0.1) add('bayu', [KM_X + 0.05, 0, Z0 - 0.25], [[0, 'yawn', 'yawn']], {gaze: 'cam'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
