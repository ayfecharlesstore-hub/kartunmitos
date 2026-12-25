// CAMERA - "Jangan Makan Ceker Ayam". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the teras) | malam (the dining table, one
// take, 25 s) | kelas (the classroom, one take, 40 s) | sore (the teras, from then on). az 0 = the camera on the +z side; the class faces -z, so its
// faces are shot from az ~180. Inside a take the framing changes every ~1.5-3 s and always drifts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {PANCI, PH, TOP, TULANG, MANGKUK, DP, TP, UDIN_K, GURU_UDIN, UDIN_T, LEG_BOCAH, HALAMAN_K, type V3} from './cekerData';
export const PROPS: Props = {
  thumbbox: [DP(0.02, 0.8, -1.1), [0.42, 0.38, 0.05] as V3],
  tangan: [[UDIN_K[0], 0.7, UDIN_K[2] + 0.02] as V3, [0.42, 0.26, 0.02] as V3],
  panci: [[PANCI[0], TOP + PH + 0.04, PANCI[2]] as V3, [0.22, 0.17, 0.12] as V3],
  piring: [[TULANG[0] - 0.12, TOP + 0.08, TULANG[2]] as V3, [0.26, 0.1, 0.08] as V3],
  mangkuk: [[MANGKUK[0], TOP + 0.08, MANGKUK[2]] as V3, 0.16],
  bukuk: [[UDIN_K[0], 0.495, UDIN_K[2] - 0.04] as V3, [0.17, 0.11, 0.02] as V3],                                 // the book he holds up in class
  bukug: [[GURU_UDIN[0], 0.63, GURU_UDIN[2] - 0.04] as V3, [0.26, 0.17, 0.02] as V3],                            // the book in Bu Guru's hands
  halaman: [[HALAMAN_K[0], HALAMAN_K[1] + 0.05, HALAMAN_K[2]] as V3, [0.2, 0.08, 0.1] as V3],
  bukut: [[UDIN_T[0], 0.495, UDIN_T[2] + 0.04] as V3, [0.17, 0.11, 0.02] as V3],
  bukul: [[LEG_BOCAH[0], 0.49, LEG_BOCAH[2] + 0.04] as V3, [0.17, 0.11, 0.02] as V3],
};
void TP;
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push, blur: 6});
const B1 = `pos:${UDIN_K[0] - 0.5},1.3,${UDIN_K[2] + 0.1},0.3`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Udin with a chicken foot in his mouth, shocked, his page full of chicken scratches, the soup pot, Emak screaming', keys: [
    K(R.thumb, 'prop:thumbbox', 'CU', 0, 7, 44, {sy: -0.42})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy chews a chicken foot over his book -> Mbah wags his finger -> the boy -> his page: chicken scratches, a hen scratching beside him', keys: [
    K(R.legenda, ['bocahceker', 'mbahceker'], 'MS', -12, 9, 54, {push: 1.05, sy: -0.1}),
    K(1.05, 'arms:bocahceker', 'MCU', 8, 5, 46, d(0.15, 0.7, 1.04)),
    K(2.3, 'mbahceker', 'MCU', -14, 6, 44, d(0.15, 0.6, 1.05)),
    K(3.35, ['bocahceker', 'mbahceker'], 'MS', 8, 8, 50, d(0.15, 0.6, 1.04)),
    K(4.5, ['bocahceker', 'pos:-32.74,0.24,0.12,0.27'], 'MCU', -12, 9, 50, {...d(0.12, 0.5, 1.04), sy: -0.06}),
    K(5.55, ['bocahceker', 'prop:bukul', 'pos:-32.1,0.16,0.3,0.02'], 'MCU', 6, 5, 46, d(0.12, 0.5, 1.03))]},
  {name: 'malam', why: 'cut (that night, the dining table, one take): the table, Emak at the pot -> Emak -> the soup -> Udin eats -> both -> one -> two -> five! the bones -> Emak -> she warns -> the scratches -> Udin laughs -> belly -> his hands -> he bites again', keys: [
    K(R.malam, ['emak', 'udincs'], 'MS', 12, 10, 54, {push: 1.05, sy: -0.1}),
    K(8.33, ['emak', 'prop:panci'], 'MCU', -12, 9, 46, d(0.15, 0.7, 1.05)),
    K(9.45, ['emak', 'prop:panci'], 'MCU', 10, 13, 42, {...d(0.12, 0.6, 1.06), sy: -0.05}),
    K(10.5, 'arms:udincs', 'MCU', 10, 5, 46, d(0.12, 0.6, 1.04)),
    K(12.1, ['udincs', 'emak'], 'MS', -8, 8, 52, {...d(0.15, 0.7, 1.03), sy: -0.1}),
    K(13.3, ['udincs', 'pos:34.76,1.12,-1.55,0.15'], 'MCU', 12, 6, 48, d(0.15, 0.5, 1.03)),
    K(14.95, ['udincs', 'pos:34.76,1.12,-1.55,0.15', 'prop:piring'], 'MS', -6, 9, 50, d(0.15, 0.6, 1.03)),
    K(16.4, ['udincs', 'pos:34.76,1.12,-1.55,0.15'], 'MCU', 8, 5, 46, d(0.12, 0.5, 1.03)),
    K(17.35, ['udincs', 'prop:piring', 'pos:34.76,1.12,-1.55,0.15'], 'MCU', 6, 14, 46, {...d(0.1, 0.5, 1.05), sy: 0.05}),
    K(18.5, 'emak', 'MCU', -10, 6, 44, d(0.15, 0.7, 1.05)),
    K(20.0, ['emak', 'udincs'], 'MS', 8, 7, 52, {...d(0.15, 0.7, 1.04), sy: -0.12}),
    K(21.7, 'emak', 'MCU', -14, 5, 44, d(0.15, 0.6, 1.04)),
    K(23.1, ['emak', 'udincs', 'pos:33.98,1.62,-1.75,0.36'], 'MS', 4, 6, 54, d(0.15, 0.6, 1.03)),
    K(24.95, 'arms:udincs', 'MCU', 12, 4, 46, d(0.15, 0.6, 1.03)),
    K(26.4, ['udincs', 'emak'], 'MS', -10, 8, 52, {...d(0.15, 0.7, 1.04), sy: -0.12}),
    K(27.65, 'arms:udincs', 'MCU', 6, 7, 46, d(0.15, 0.6, 1.04)),
    K(29.0, 'arms:udincs', 'CU', -8, 4, 46, d(0.15, 0.6, 1.04)),
    K(30.5, ['udincs', 'emak'], 'MS', 10, 7, 50, {...d(0.15, 0.6, 1.05), sy: -0.12})]},
  {name: 'kelas', why: 'cut (the next day, the classroom, one take): the class writing -> Udin scribbling -> his hand -> the ball in his head -> he lifts the book -> gasps -> the scratches -> his hands -> they change -> "Tolong, Bu Guru!" -> "Tanganku jadi ayam!" -> Bu Guru comes -> the book -> she laughs -> his hands are fine -> he hurried -> the tummy -> neat letters -> practising -> only a myth -> writing patiently -> both', keys: [
    K(R.kelas, ['udincssd', 'murid1'], 'MS', 172, 11, 62, {push: 1.05}),
    K(33.05, 'udincssd', 'MS', 184, 12, 50, d(0.15, 0.7, 1.04)),
    K(34.0, ['udincssd', 'prop:halaman'], 'CU', 172, 14, 46, d(0.12, 0.5, 1.03)),
    K(34.85, ['udincssd', B1], 'MS', 182, 9, 50, d(0.12, 0.6, 1.03)),
    K(36.5, ['udincssd', 'prop:bukuk', 'pos:-0.96,0.33,-1.0,0.02'], 'MCU', 176, 5, 46, d(0.15, 0.6, 1.05)),
    K(38.45, ['udincssd', 'prop:bukuk', 'pos:-0.96,0.33,-1.0,0.02'], 'MCU', 184, 4, 46, d(0.1, 0.4, 1.02)),
    K(39.3, ['udincssd', 'prop:bukuk', 'pos:-0.96,0.33,-1.0,0.02'], 'MCU', 180, 3, 42, {...d(0.12, 0.5, 1.05), sy: 0.08}),
    K(41.0, 'arms:udincssd', 'MCU', 174, 6, 46, d(0.15, 0.6, 1.04)),
    K(42.9, ['udincssd', 'prop:tangan'], 'MCU', 186, 4, 46, d(0.15, 0.6, 1.04)),
    K(45.35, ['udincssd', 'murid1', 'prop:tangan'], 'MS', 178, 10, 62, d(0.12, 0.6, 1.03)),
    K(46.75, ['udincssd', 'prop:tangan'], 'MCU', 170, 5, 46, d(0.12, 0.5, 1.04)),
    K(48.4, ['udincssd', 'buguru'], 'MS', 184, 9, 52, pp(0.15, 0.7, 1.03)),
    K(49.95, ['buguru', 'prop:bukug', 'pos:-0.36,0.22,-0.66,0.02'], 'MCU', 176, 6, 46, d(0.15, 0.6, 1.05)),
    K(51.95, ['buguru', 'udincssd'], 'MS', 188, 8, 50, d(0.15, 0.6, 1.03)),
    K(52.95, 'arms:udincssd', 'MCU', 176, 5, 46, d(0.15, 0.5, 1.03)),
    K(54.05, 'buguru', 'MCU', 186, 5, 44, d(0.15, 0.6, 1.05)),
    K(55.2, ['udincssd', 'buguru'], 'MS', 176, 8, 50, d(0.15, 0.6, 1.03)),
    K(56.8, ['udincssd', B1], 'MS', 184, 7, 50, d(0.15, 0.6, 1.04)),
    K(59.2, ['udincssd', 'buguru', B1], 'MS', 178, 6, 66, {...d(0.15, 0.7, 1.04), sy: -0.12}),
    K(61.0, ['udincssd', 'prop:halaman'], 'MCU', 186, 14, 46, d(0.15, 0.7, 1.05)),
    K(62.7, 'arms:buguru', 'MCU', 174, 6, 44, d(0.15, 0.7, 1.04)),
    K(64.1, ['udincssd', 'buguru'], 'MS', 184, 7, 50, d(0.15, 0.7, 1.05)),
    K(66.85, ['udincssd', 'prop:halaman'], 'CU', 174, 13, 46, d(0.15, 0.7, 1.04)),
    K(69.1, ['udincssd', 'buguru'], 'MS', 180, 8, 58, {...pp(0.15, 0.8, 1.05), sy: -0.1})]},
  {name: 'sore', why: 'cut (from then on, the teras in the afternoon, one take): Udin writing -> Emak comes with a bowl -> his careful hand -> the book goes up -> the neat sentence -> both laugh', keys: [
    K(R.sore, 'udincs', 'MS', 14, 12, 50, {push: 1.06}),
    K(73.2, ['udincs', 'emak'], 'MS', -6, 9, 52, d(0.15, 0.8, 1.04)),
    K(75.3, 'udincs', 'MCU', 10, 10, 46, d(0.15, 0.7, 1.05)),
    K(77.1, ['udincs', 'prop:bukut', 'pos:-32.1,0.33,0.0,0.02'], 'MCU', 0, 3, 42, {...d(0.12, 0.5, 1.05), sy: 0.08}),
    K(78.55, ['udincs', 'emak'], 'MS', -8, 6, 50, {...d(0.12, 0.7, 1.05), sy: -0.1})]},
];
export const KICKS: Kick[] = [{t: 17.48, a: 0.08, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
