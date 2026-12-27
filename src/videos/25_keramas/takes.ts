// CAMERA - "Jangan Keramas Saat Jumat Kliwon". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, by the old jar in front of the gate) |
// halaman (the yard, one take, 60 s) | bale (the pavilion at the golden hour) | akhir (another morning).
// az 0 = the camera on the +z side. Inside a take the framing changes every ~1.5-3 s and always drifts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {GATE, KAL, IJUK, SAPU_B, LEG_G, K_PANIK, K_BICARA, type V3} from './keramasData';
import {T, TUANG, BILAS} from './stage';
export const PROPS: Props = {
  gapura: [[GATE.x, 1.35, -5] as V3, [1.5, 1.5, 0.4] as V3],
  kalender: [[KAL[0], KAL[1], KAL[2]] as V3, [0.3, 0.36, 0.05] as V3],
  ijuk: [[IJUK[0], 0.14, IJUK[2]] as V3, 0.2],
  sapu: [[SAPU_B[0], 0.82, SAPU_B[2]] as V3, [0.3, 0.52, 0.1] as V3],
  tempayan: [[LEG_G[0], 0.45, LEG_G[2]] as V3, 0.45],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push, blur: 6});
const MUKA = 'pos:-1.1,0.66,1.22,0.33';   // Kadek's face when crouching (the foam mountain above it runs out of the frame)
const BKAL = `pos:${K_BICARA[0] - 0.42},1.5,0.05,0.38`, BBOT = `pos:${K_PANIK[0] + 0.62},1.42,0.6,0.38`, BHEL = `pos:${K_PANIK[0] + 0.28},1.62,0.55,0.38`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Kadek with foam on the head, shocked, a fistful of hair in the hand, locks falling, Dadong shocked with the calendar JUMAT KLIWON', keys: [
    K(R.thumb, 'pos:-1.1,0.7,1.35,0.49', 'CU', 0, 3, 44, {sy: -0.42})]},
  {name: 'legenda', why: 'sepia, what old people say: the elder whispers -> the woman washing her long hair -> the warning -> her hair -> the locks fall -> bald', keys: [
    K(R.legenda, ['tetuabali', 'kadeklama'], 'MS', 14, 6, 52, {push: 1.06, sy: -0.06}),
    K(1.3, 'tetuabali', 'MCU', -8, 3, 44, d(0.15, 0.7, 1.05)),
    K(2.75, 'arms:kadeklama', 'MCU', 10, 4, 46, d(0.15, 0.6, 1.04)),
    K(4.35, ['kadeklama', 'tetuabali'], 'MS', -8, 6, 52, {...d(0.15, 0.6, 1.04), sy: -0.1}),
    K(6.1, 'arms:kadeklama', 'MS', 6, 5, 50, d(0.15, 0.6, 1.04)),
    K(7.3, 'kadeklama', 'MCU', -4, 3, 44, d(0.1, 0.35, 1.05))]},
  {name: 'halaman', why: 'cut (that afternoon, the yard, one take)', keys: [
    K(R.halaman, ['kadek', 'prop:gapura'], 'FS', 12, 9, 50, {push: 1.05, sy: 0.0}),
    K(9.9, 'arms:kadek', 'FS', 16, 17, 50, d(0.15, 0.9, 1.03)),
    K(11.75, 'arms:kadek', 'MS', 10, 5, 48, d(0.15, 0.7, 1.05)),
    K(13.1, 'arms:kadek', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.04)),
    K(15.35, 'arms:kadek', 'FS', 8, 10, 50, d(0.15, 0.7, 1.04)),
    K(16.55, 'arms:kadek', 'MS', -8, 5, 48, d(0.12, 0.5, 1.03)),
    K(17.75, ['kadek', 'dadongsari'], 'FS', 6, 8, 52, {...d(0.15, 0.8, 1.03), sy: -0.04}),
    K(19.75, 'dadongsari', 'MCU', -12, 4, 44, d(0.15, 0.7, 1.05)),
    K(21.7, ['dadongsari', 'prop:kalender'], 'MCU', 4, 3, 46, d(0.15, 0.6, 1.05)),
    K(23.5, ['dadongsari', 'kadek'], 'MS', -8, 6, 50, {...d(0.15, 0.7, 1.04), sy: -0.08}),
    K(25.6, 'arms:kadek', 'MCU', 10, 4, 46, d(0.15, 0.6, 1.04)),
    K(27.75, ['kadek', BKAL], 'MS', -6, 4, 50, {...d(0.15, 0.6, 1.05), sy: 0.04}),
    K(29.95, 'arms:kadek', 'WS', 6, 14, 50, pp(0.15, 0.9, 1.04)),
    K(31.5, 'arms:kadek', 'MS', -10, 6, 48, d(0.15, 0.7, 1.05)),
    K(33.35, 'arms:kadek', 'MCU', 8, 4, 46, d(0.15, 0.6, 1.02)),
    K(34.35, 'arms:kadek', 'FS', -6, 4, 50, {...d(0.12, 0.8, 1.04)}),
    K(36.75, MUKA, 'MCU', 6, 4, 42, d(0.15, 0.7, 1.05)),
    K(38.6, ['kadek', 'prop:ijuk'], 'MS', -4, 9, 48, d(0.15, 0.7, 1.04)),
    K(39.65, 'pos:-0.92,0.36,1.38,0.4', 'MCU', 30, 20, 42, {...d(0.15, 0.6, 1.05), sy: 0.1}),
    K(41.1, 'pos:-1.02,0.56,1.24,0.5', 'MCU', -6, 4, 44, d(0.12, 0.45, 1.04)),
    K(42.45, ['pos:-1.02,0.62,1.24,0.41'], 'MCU', 8, 4, 40, d(0.12, 0.5, 1.03)),
    K(43.55, 'arms:kadek', 'FS', -8, 8, 52, d(0.12, 0.5, 1.03)),
    K(45.0, 'arms:kadek', 'WS', 8, 12, 50, d(0.12, 0.5, 1.04)),
    K(46.8, ['kadek', BBOT], 'MS', -4, 5, 52, {...d(0.15, 0.5, 1.04), sy: 0.02}),
    K(48.75, ['kadek', 'dadongsari'], 'FS', 8, 8, 52, {...d(0.15, 0.7, 1.03), sy: -0.04}),
    K(TUANG - 0.1, ['kadek', 'dadongsari'], 'MS', -6, 5, 50, {...d(0.12, 0.45, 1.04), sy: -0.08}),
    K(51.25, 'dadongsari', 'MCU', -10, 4, 44, d(0.12, 0.6, 1.04)),
    K(52.45, ['dadongsari', 'kadek'], 'MS', 8, 6, 50, {...d(0.12, 0.6, 1.03), sy: -0.08}),
    K(53.6, 'arms:kadek', 'MCU', -8, 4, 46, d(0.12, 0.5, 1.04)),
    K(54.75, ['dadongsari', 'kadek'], 'FS', 6, 6, 52, {...d(0.12, 0.6, 1.03), sy: -0.04}),
    K(56.35, 'arms:kadek', 'MS', -8, 5, 48, d(0.12, 0.6, 1.05)),
    K(58.2, 'dadongsari', 'MS', -8, 4, 44, d(0.15, 0.7, 1.05)),
    K(59.75, ['kadek', 'dadongsari', BHEL], 'MS', 4, 4, 54, d(0.15, 0.7, 1.04)),
    K(62.6, 'dadongsari', 'MCU', 10, 4, 44, d(0.15, 0.6, 1.04)),
    K(64.1, ['kadek', `pos:${K_PANIK[0] - 0.02},1.5,0.62,0.34`], 'MS', -6, 4, 50, d(0.12, 0.6, 1.04)),
    K(BILAS - 0.95, ['kadek', 'dadongsari'], 'MS', 6, 6, 50, {...d(0.15, 0.55, 1.06), sy: -0.08})]},
  {name: 'bale', why: 'cut (the golden hour, the pavilion): both -> Dadong shrugs -> the comb runs through the hair -> both, still important', keys: [
    K(R.bale, ['kadek', 'dadongsari'], 'FS', 10, 7, 50, {push: 1.05, sy: -0.02}),
    K(70.3, ['dadongsari', 'kadek'], 'MCU', -8, 4, 46, {...d(0.15, 0.7, 1.05), sy: -0.04}),
    K(72.1, ['kadek', 'dadongsari'], 'MS', 8, 5, 48, {...d(0.15, 0.7, 1.05), sy: -0.08}),
    K(74.05, ['kadek', 'dadongsari'], 'MCU', -6, 4, 46, {...d(0.15, 0.6, 1.05), sy: -0.06})]},
  {name: 'akhir', why: 'cut (another morning): Kadek in foam, Dadong sighs -> Kadek sings -> the broom under its own foam -> both scrub -> all', keys: [
    K(R.akhir, ['kadek', 'dadongsari'], 'MS', -32, 6, 50, {push: 1.05, sy: -0.14}),
    K(76.7, 'arms:kadek', 'MS', -8, 5, 48, d(0.15, 0.7, 1.05)),
    K(78.6, 'arms:kadek', 'MS', 10, 4, 47, {...d(0.15, 0.6, 1.02), sy: -0.03}),
    K(79.7, 'prop:sapu', 'MS', 8, 4, 46, d(0.15, 0.7, 1.05)),
    K(81.0, ['kadek', 'prop:sapu'], 'MS', 6, 5, 50, d(0.15, 0.6, 1.04)),
    K(82.35, ['kadek', 'prop:sapu', 'dadongsari'], 'MS', -22, 7, 52, {...d(0.12, 0.6, 1.02), sy: -0.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
void T;
