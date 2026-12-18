// CAMERA - "Jangan Menunjuk Kuburan, Nanti Jarinya Bengkak". Cut ONLY when time / place changes: thumb (frame 0) | sore (that dusk,
// the makam path) | pagi (next morning, the yard) | kilas (yesterday, sepia) | pagi2 (the yard) | akhir (another dusk, the makam path).
// Inside a take the framing changes every ~2-3 s and the camera never stops. At the makam the path runs along x (z 1.75..3.05), the
// graves lie behind the fence (z < 0.9): az 0 = the camera on the path looking at the graves; shots of the kids' faces while they look
// at the graves come from above the fence (az 150-200, el >= 20, camera over 1.4 m).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {type V3, NISAN_A, KAMBOJA, MFENCE, NEST, AGUS_YARD, GX} from './kuburanData';
import {stage, lastF} from './stage';
const who = (w: string): V3 | null => { const p = stage(lastF()).people.find((q) => q.who === w); return p ? p.p : null; };
const feet = (): V3 => { const p = who('tika') ?? [-80, 0, 2.5]; return [p[0] + 0.3, 0.08, p[2] + 0.15]; };
export const PROPS: Props = {
  makam: [[GX, 0.9, -2.6], [4.5, 0.9, 3.0]],
  graves: [[-80.6, 0.6, -2.2], [2.5, 0.5, 1.6]],
  nisan: [[NISAN_A[0], NISAN_A[1] - 0.1, NISAN_A[2]], 0.3],
  kamboja: [[KAMBOJA[0][0], 2.5, KAMBOJA[0][2]], 0.7],
  gate: [[(MFENCE.gate[0] + MFENCE.gate[1]) / 2, 1.0, MFENCE.z + 0.2], [0.8, 0.8, 0.4]],
  get feet(): [V3, number] { return [feet(), 0.35]; },
  jari: [[AGUS_YARD[0] - 0.12, 1.02, AGUS_YARD[2] + 0.3], 0.22],
  nest: [[NEST[0], NEST[1], NEST[2]], 0.3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Agus on the makam path at dusk holds up his swollen red finger, shocked, the headstones behind him', keys: [
    K(R.thumb, 'agus', 'MCU', 15, 6, 46, {sy: -0.28})]},
  {name: 'sore', why: 'that dusk at the makam: the graveyard and kamboja -> an old headstone -> the kamboja flowers -> the three kids walk home from mengaji -> sarong round the neck -> sandals slapping -> over the heads to the graves -> kamboja, headstones -> Agus points: "Itu makamnya siapa?" -> Tika pulls his hand: "Jangan nunjuk kuburan!" -> Agus: "cuma omongan orang tua" -> Kakek Darmo steps into the gate with his sapu lidi -> "pakai jempol, dan ucapkan salam" -> the kids try the thumb -> high over the graves -> a headstone -> Agus, embarrassed', keys: [
    K(R.sore, 'prop:makam', 'WS', 20, 14, 60, {push: 1.03}),
    K(1.66, 'prop:nisan', 'MCU', 10, 30, 44, d(0.15, 0.8, 1.04)),
    K(3.31, 'prop:kamboja', 'MCU', -15, -4, 46, d(0.15, 0.8, 1.03)),
    K(4.6, ['agus', 'tika', 'ujang'], 'WS', -45, 24, 56, pp(0.15, 1.0)),
    K(6.3, 'agus', 'MS', -20, 14, 50, d()),
    K(7.87, ['agus', 'ujang'], 'MCU', -35, 10, 48, d(0.15, 0.6, 1.04)),
    K(9.42, 'tika', 'FS', -65, 12, 44, d(0.1, 0.5, 1.04)),   // "sarung dikalungkan, sandal jepit plak-plak": Tika head to sandals, walking
    K(10.48, 'prop:makam', 'WS', 10, 30, 60, pp(0.15, 1.0)),
    K(12.19, 'prop:kamboja', 'MCU', 5, 6, 46, d(0.15, 0.7, 1.03)),
    K(13.62, 'prop:graves', 'MS', 15, 22, 52, d(0.15, 0.7, 1.03)),
    K(14.38, 'agus', 'MCU', 200, 40, 44, pp(0.1, 0.6, 1.04)),
    K(15.61, ['agus', 'tika', 'ujang'], 'MS', 180, 24, 54, d(0.15, 0.6, 1.03)),
    K(17.0, ['agus', 'prop:nisan'], 'WS', 30, 40, 56, pp(0.15, 0.7)),
    K(18.0, ['tika', 'agus'], 'MS', -25, 12, 50, d(0.1, 0.5, 1.03)),
    K(19.47, 'tika', 'MCU', 40, 6, 44, d(0.1, 0.5, 1.04)),
    K(22.46, 'agus', 'MCU', -20, 6, 44, wh()),
    K(24.26, 'prop:gate', 'MS', 15, 10, 52, wh(1.03)),
    K(25.48, 'kakek', 'MS', 20, 8, 50, d(0.15, 0.6, 1.03)),
    K(27.75, 'kakek', 'MCU', 25, 6, 44, d(0.1, 0.5, 1.04)),
    K(28.9, ['kakek', 'prop:makam'], 'WS', 25, 28, 58, pp(0.15, 0.9)),
    K(31.07, 'kakek', 'MCU', 20, 6, 44, d(0.15, 0.6, 1.05)),
    K(33.4, ['agus', 'tika', 'ujang'], 'MS', -30, 20, 54, pp(0.15, 0.8)),
    K(34.12, 'prop:makam', 'WS', 0, 38, 62, wh(1.03)),
    K(36.88, 'prop:graves', 'MS', 0, 30, 52, d(0.15, 0.7, 1.03)),
    K(38.13, 'agus', 'MCU', 15, 12, 44, pp(0.15, 0.7, 1.05))]},
  {name: 'pagi', why: 'cut (next morning, the yard): Agus looks at his finger -> the swollen red finger, NYUT! -> "Aduh! Ternyata benar!" -> Ibu looks at it -> she laughs -> "Itu bukan karena kuburan"', keys: [
    K(R.pagi, 'agus', 'MCU', -70, 25, 46, {push: 1.04}),
    K(40.59, 'agus', 'CU', -60, 12, 42, d(0.1, 0.5, 1.05)),
    K(42.56, 'agus', 'MCU', -70, 20, 44, wh()),
    K(43.75, ['agus', 'ibu1'], 'MS', 20, 30, 52, d(0.15, 0.6, 1.03)),
    K(45.28, 'ibu1', 'MCU', 15, 20, 44, d(0.1, 0.5, 1.04)),
    K(46.4, ['ibu1', 'agus'], 'MS', -15, 30, 52, d(0.15, 0.6, 1.03))]},
  {name: 'kilas', why: 'cut (yesterday, sepia): Agus pokes a twig up into the rangrang nest in the jambu tree -> the nest, the ants pour out -> GIGIT! his finger', keys: [
    K(R.kilas, ['agus', 'prop:nest'], 'MS', 65, 8, 50, {push: 1.04}),
    K(48.59, 'prop:nest', 'CU', 20, -8, 44, d(0.1, 0.5, 1.04)),
    K(49.15, 'agus', 'MCU', -70, 20, 44, wh())]},
  {name: 'pagi2', why: 'cut (back to the yard): Agus scratches his head -> Tika and Ujang at the gate laugh -> the whole yard: maybe just a myth -> Ibu: kata orang tua dulu ada benarnya -> Agus: respect those who have gone -> the ant nest: don\'t poke it', keys: [
    K(R.pagi2, 'agus', 'MCU', -70, 20, 44, {push: 1.04}),
    K(51.79, ['tika', 'ujang'], 'MS', 80, 16, 52, wh(1.03)),
    K(53.95, ['agus', 'ibu1', 'tika', 'ujang'], 'WS', 10, 34, 60, pp(0.15, 0.9)),
    K(55.44, 'ibu1', 'MCU', 70, 20, 44, d(0.15, 0.6, 1.04)),
    K(57.7, 'agus', 'MCU', -70, 20, 44, wh(1.04)),
    K(59.22, 'prop:nest', 'CU', 10, -5, 44, wh(1.05))]},
  {name: 'akhir', why: 'cut (another dusk, the makam path): the three walk past the makam -> Agus points with his thumb -> all three, softly: permisi -> Kakek sweeping, smiles -> Agus smiles', keys: [
    K(R.akhir, ['agus', 'tika', 'ujang'], 'MS', -40, 22, 54, {push: 1.03}),
    K(62.68, 'agus', 'MCU', 175, 42, 44, pp(0.15, 0.8)),
    K(64.26, ['agus', 'tika', 'ujang'], 'MS', 175, 48, 54, pp(0.15, 0.8)),
    K(65.4, 'agus', 'MCU', 175, 42, 44, d(0.1, 0.5, 1.05))]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
