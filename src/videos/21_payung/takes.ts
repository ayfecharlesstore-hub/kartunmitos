// CAMERA - "Jangan Membuka Payung di Dalam Rumah". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, a ruang tamu) |
// rumah (that rainy afternoon, Raka's ruang tamu, one take, 60 s) | akhir (from then on, rain again, the teras and Bu Sri's warung).
// Inside a take the framing changes every ~1.5-3 s and the camera never stops. The room's back wall (window, curtains, bufet, cot) is
// at -z, so cameras stay on the +z side (az -40..40); the door with the rain is in the east wall (az -60..-90 looks at it from inside).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {TOPLES, TOPLES_JATUH, KERUPUK_LANTAI, TIRAI, BAYI_COT, STAND, X1, DOOR, TX, type V3} from './payungData';
import {CUR_UMB} from './stage';
export const PROPS: Props = {
  pintu: [[X1 + 0.6, 1.1, (DOOR.z0 + DOOR.z1) / 2] as V3, 0.7],
  stand: [[STAND[0], 0.7, STAND[2]] as V3, 0.3],
  toples: [[TOPLES[0], TOPLES[1] + 0.12, TOPLES[2]] as V3, 0.22],
  jatuh: [[TOPLES_JATUH[0], 0.12, TOPLES_JATUH[2]] as V3, 0.25],
  kerupuk: [[KERUPUK_LANTAI[0], 0.1, KERUPUK_LANTAI[2]] as V3, [0.55, 0.15, 0.35] as V3],
  tirai: [[TIRAI.xr, 1.4, TIRAI.z + 0.12] as V3, [0.3, 0.7, 0.15] as V3],
  cot: [[BAYI_COT[0], BAYI_COT[1] + 0.12, BAYI_COT[2]] as V3, 0.32],
  rumahdepan: [[TX + 1.0, 1.4, 0.2] as V3, 1.2],
  get payung() { return [CUR_UMB, 0.42] as [V3, number]; },
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const AWAN_LEG = 'pos:-0.3,1.62,-1.55,0.3';
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Raka twirling the open red umbrella indoors, shocked and sweating; its edge knocks the kerupuk jar off the bufet (mid-air, kerupuk flying, BRAK!); a storm cloud rains over his head; Ibu holds the crying baby and points at him', keys: [
    K(R.thumb, ['raka', 'prop:toples', 'prop:payung'], 'MCU', -8, 4, 44, {sy: -0.42})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy in a ruang tamu -> Nenek wags her finger: "jangan membuka payung di dalam rumah" -> the boy opens the umbrella and twirls -> "nanti hidupnya susah": a storm cloud pops over him', keys: [
    K(R.legenda, ['tole', 'nenek'], 'WS', 16, 14, 54, {push: 1.04}),
    K(2.19, 'nenek', 'MCU', -16, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(3.3, ['tole', 'prop:payung'], 'MS', 12, 10, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(4.89, ['tole', 'prop:payung', AWAN_LEG], 'MS', -10, 8, 50, {...d(0.12, 0.6, 1.04), blur: 6})]},
  {name: 'rumah', why: 'cut (that afternoon, heavy rain, Raka\'s ruang tamu, one take): rain at the door, Raka watching -> the rain -> his bored face -> he takes the red umbrella -> into the room -> opens it -> twirls -> "Aku Pahlawan Payung!" -> Ibu by the cot -> Ibu warns -> Raka laughs -> both -> the room -> he twirls again -> the jar -> the hit -> the jar falls -> the kerupuk on the floor -> to the window -> the curtain hooks -> it tears off -> the baby asleep -> wakes crying -> Ibu -> "Tolong, Bu!" -> the storm cloud -> Ibu picks the baby up -> laughs -> he shakes the curtain off -> Ibu explains -> the big umbrella -> its pointed tip -> both -> the mess -> his eye -> "tempatnya di luar" -> both -> picking up the kerupuk -> Ibu -> Raka winks -> both', keys: [
    K(R.rumah, ['raka', 'prop:pintu'], 'WS', -62, 12, 54, {push: 1.03}),
    K(8.27, ['raka', 'prop:pintu'], 'MS', -55, 8, 50, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(9.4, 'raka', 'MCU', -24, 6, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(11.34, ['raka', 'prop:stand'], 'MS', -12, 12, 48, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(12.6, 'raka', 'MS', 12, 12, 50, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(13.5, ['raka', 'prop:payung'], 'MS', 0, 8, 50, {...d(0.12, 0.5, 1.04), blur: 6}),
    K(14.88, ['raka', 'prop:payung'], 'MS', 22, 14, 52, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(16.22, ['raka', 'prop:payung'], 'MCU', -10, 3, 46, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(18.91, 'iburaka', 'MCU', 10, 8, 44, {...wh(1.05)}),
    K(20.37, ['iburaka', 'prop:cot'], 'MS', -10, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(22.07, 'iburaka', 'MCU', 14, 6, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(24.0, ['raka', 'prop:payung'], 'MCU', -12, 6, 46, {...wh(1.04)}),
    K(25.9, ['raka', 'iburaka'], 'MS', 24, 14, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(27.9, ['raka', 'iburaka', 'prop:toples'], 'WS', -8, 14, 54, {...d(0.15, 0.9, 1.03), blur: 6}),
    K(29.2, ['raka', 'prop:payung'], 'MS', -20, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(30.5, ['raka', 'prop:toples'], 'MS', -30, 14, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(31.6, ['raka', 'prop:toples'], 'MCU', -16, 8, 44, {...d(0.08, 0.3, 1.05), blur: 6}),
    K(32.4, ['raka', 'prop:jatuh'], 'MS', -12, 20, 50, {...d(0.1, 0.4, 1.03), blur: 6}),
    K(33.6, 'prop:kerupuk', 'MCU', 12, 26, 46, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(34.94, ['raka', 'prop:tirai'], 'MS', 24, 12, 50, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(36.2, ['prop:tirai', 'prop:payung'], 'MCU', 14, 10, 46, {...d(0.12, 0.5, 1.04), blur: 6}),
    K(37.1, ['raka', 'prop:payung'], 'MS', -14, 12, 50, {...d(0.08, 0.3, 1.04), blur: 6}),
    K(38.33, 'prop:cot', 'MCU', -10, 22, 44, {...wh(1.05)}),
    K(39.6, 'prop:cot', 'CU', 6, 18, 40, {...d(0.1, 0.4, 1.05), blur: 6}),
    K(40.9, 'prop:cot', 'MCU', 18, 28, 46, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(41.92, ['raka', 'prop:payung'], 'MCU', -10, 6, 46, {...wh(1.04)}),
    K(43.3, ['raka', 'prop:payung', 'pos:-1.05,1.95,-2.87,0.3'], 'MS', 14, 8, 52, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(44.7, ['iburaka', 'prop:cot'], 'MS', -14, 12, 50, {...wh(1.04)}),
    K(46.2, ['raka', 'iburaka'], 'MS', 20, 12, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(48.08, 'iburaka', 'MCU', 16, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(49.8, ['raka', 'prop:payung'], 'MS', -14, 3, 50, {...wh(1.04)}),
    K(51.4, ['raka', 'prop:payung'], 'MCU', -4, 2, 42, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(53.0, ['iburaka', 'raka'], 'MS', 16, 12, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(54.6, ['raka', 'prop:kerupuk', 'prop:tirai'], 'WS', -6, 9, 56, {...d(0.15, 0.9, 1.03), blur: 6}),
    K(56.25, 'raka', 'MCU', 10, 6, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(58.2, 'iburaka', 'MS', -30, 10, 50, {...wh(1.03)}),
    K(59.6, ['raka', 'iburaka'], 'MS', 10, 10, 52, {...wh(1.03)}),
    K(60.9, ['raka', 'iburaka', 'prop:kerupuk'], 'FS', 0, 24, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(62.9, ['raka', 'prop:kerupuk'], 'MCU', -12, 14, 46, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(64.2, 'iburaka', 'MCU', 12, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(65.2, 'raka', 'MCU', -8, 6, 44, {...wh(1.05)}),
    K(66.3, ['raka', 'iburaka'], 'MS', 14, 14, 52, {...pp(0.15, 0.8, 1.03), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, rain again, the teras): Raka comes out with the umbrella -> opens it on the teras -> Ibu comes out -> he holds it up over her -> they walk down into the rain -> to Bu Sri\'s warung', keys: [
    K(R.akhir, ['raka', 'prop:rumahdepan'], 'FS', -6, 12, 56, {push: 1.03}),
    K(68.3, ['raka', 'prop:payung'], 'MS', 16, 8, 50, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(69.5, ['raka', 'prop:payung'], 'MCU', -10, 6, 46, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(70.6, ['raka', 'iburaka'], 'MS', 14, 10, 52, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(71.8, ['raka', 'iburaka', 'prop:payung'], 'MS', 8, 8, 52, {...d(0.15, 0.8, 1.03), blur: 6}),
    K(73.0, ['raka', 'iburaka', 'busri'], 'FS', -58, 12, 56, {...pp(0.15, 0.9, 1.03), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 31.7, a: 0.12, z: 0.0}, {t: 32.95, a: 0.14, z: 0.01}, {t: 37.1, a: 0.12, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
