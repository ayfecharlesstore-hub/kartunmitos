// CAMERA - "Jangan Memakai Kukusan di Kepala". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the riverbank) |
// dapur (that morning, the kitchen, one take, 22 s) | sungai (out of the door, to the river, one take, 45 s) | akhir (from then on, the well).
// az 0 = the camera on the +z side; az -90 = the camera inland looking at the river. Inside a take the framing changes every ~1.5-3 s.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {KUKUSAN_MEJA, PANCI, LEG_BUAYA, LOG, TUB, type V3} from './kukusanData';
import {CUR_KAKI, CUR_BUAYA} from './stage';
export const PROPS: Props = {
  kukusan: [[KUKUSAN_MEJA[0], KUKUSAN_MEJA[1] + 0.2, KUKUSAN_MEJA[2]] as V3, [0.3, 0.24, 0.1] as V3],
  panci: [[PANCI[0], PANCI[1] + 0.3, PANCI[2]] as V3, 0.32],
  legbuaya: [[LEG_BUAYA[0], 0.5, LEG_BUAYA[2] - 0.3] as V3, [0.2, 0.5, 0.75] as V3],
  thumbbox: [[0.1, 0.66, 6.42] as V3, [0.05, 0.6, 0.76] as V3],
  batang: [[LOG.x, 0.2, LOG.z] as V3, [0.12, 0.16, 0.5] as V3],
  bak: [[TUB[0], TUB[1] + 0.25, TUB[2]] as V3, [0.4, 0.28, 0.25] as V3],
  get kaki() { return [[CUR_KAKI[0], CUR_KAKI[1] + 0.06, CUR_KAKI[2]], [0.2, 0.16, 0.26]] as [V3, V3]; },
  get buaya() { return [[CUR_BUAYA[0], 0.5, CUR_BUAYA[2] - 0.5], [0.1, 0.45, 0.5]] as [V3, V3]; },
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push, blur: 6});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Ucup under the kukusan, shocked, the crocodile\'s jaws wide open at his head, Bude points at him, the river behind', keys: [
    K(R.thumb, 'prop:thumbbox', 'CU', -78, 4, 44, {sy: -0.4})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy with a kukusan on his head at the river -> Mbah wags her finger -> the boy\'s kukusan -> a crocodile bursts out of the river', keys: [
    K(R.legenda, ['bocah1', 'mbahuti'], 'WS', -70, 12, 54, {push: 1.04}),
    K(1.1, 'bocah1', 'MCU', -84, 6, 44, d(0.15, 0.7, 1.05)),
    K(2.26, 'mbahuti', 'MCU', -58, 8, 44, d(0.15, 0.6, 1.05)),
    K(3.3, ['bocah1', 'mbahuti'], 'MS', -78, 10, 50, d(0.15, 0.6, 1.04)),
    K(4.67, ['bocah1', 'prop:legbuaya'], 'MS', -74, 8, 50, d(0.12, 0.5, 1.05))]},
  {name: 'dapur', why: 'cut (that morning, the kitchen, one take): the kitchen, Bude at the stove -> the pot -> Ucup comes in -> the kukusan on the table -> its point -> Ucup puts it on -> salutes -> "Aku Raja Kukusan!" -> Bude -> Bude warns -> both -> Ucup laughs -> "Mana ada buaya di dapur!"', keys: [
    K(R.dapur, ['buderatmi', 'prop:kukusan'], 'MS', 8, 7, 54, {push: 1.04}),
    K(8.13, ['buderatmi', 'prop:panci'], 'MCU', -16, 8, 46, d(0.15, 0.7, 1.05)),
    K(9.6, ['ucup', 'prop:kukusan'], 'MS', 14, 10, 50, pp(0.15, 0.8, 1.03)),
    K(11.26, 'prop:kukusan', 'MCU', 6, 10, 42, d(0.15, 0.6, 1.07)),
    K(12.9, ['ucup', 'prop:kukusan'], 'MCU', -14, 8, 46, d(0.15, 0.7, 1.04)),
    K(15.0, 'arms:ucup', 'MCU', 6, 5, 46, {...d(0.15, 0.6, 1.03), sy: 0.08}),
    K(16.8, 'arms:ucup', 'MCU', -10, 3, 46, {...d(0.12, 0.5, 1.04), sy: 0.1}),
    K(18.2, 'ucup', 'MCU', 12, 2, 44, d(0.15, 0.6, 1.06)),
    K(19.68, 'buderatmi', 'MCU', -20, 6, 44, wh(1.05)),
    K(21.4, ['buderatmi', 'ucup'], 'MS', -2, 10, 52, pp(0.15, 0.8, 1.04)),
    K(22.95, 'buderatmi', 'MCU', -24, 6, 44, d(0.15, 0.6, 1.05)),
    K(24.8, 'ucup', 'MCU', -8, 4, 44, wh(1.04)),
    K(26.6, ['ucup', 'buderatmi'], 'MS', 14, 10, 52, pp(0.15, 0.8, 1.04))]},
  {name: 'sungai', why: 'cut (out of the kitchen door, one take): the door, Ucup bursts out -> running to the river -> the bank -> the kukusan slips -> over his eyes -> groping -> his foot on something hard -> rough -> his gasp -> the crocodile! -> the jump -> the slip -> the mud -> "Tolong, Bude!" -> the jaws -> Bude comes, a log -> she lifts the kukusan -> laughs -> his eyes -> the log with a frog -> Bude explains -> hair in the rice -> eyes covered, the river -> both -> he salutes', keys: [
    K(R.sungai, 'ucup', 'WS', 12, 9, 54, {push: 1.03, track: 14}),
    K(30.1, 'ucup', 'MS', -22, 8, 50, {...d(0.15, 0.9, 1.03), track: 14}),
    K(31.5, 'ucup', 'FS', -48, 10, 52, {...d(0.15, 0.8, 1.03), track: 12}),
    K(32.4, 'ucup', 'MCU', -34, 4, 44, d(0.12, 0.5, 1.05)),
    K(34.2, 'arms:ucup', 'MS', -20, 6, 48, d(0.15, 0.7, 1.03)),
    K(36.0, 'prop:kaki', 'MCU', -58, 12, 44, d(0.12, 0.5, 1.04)),
    K(37.95, ['ucup', 'prop:batang'], 'MS', -66, 8, 50, d(0.15, 0.6, 1.04)),
    K(39.6, 'ucup', 'MCU', -76, 3, 44, d(0.15, 0.5, 1.06)),
    K(40.45, ['ucup', 'prop:buaya'], 'MS', -78, 6, 52, d(0.08, 0.35, 1.04)),
    K(41.75, ['ucup', 'prop:buaya'], 'MS', -66, 10, 54, d(0.15, 0.6, 1.03)),
    K(43.2, 'ucup', 'FS', -80, 10, 50, d(0.12, 0.5, 1.03)),
    K(45.34, 'arms:ucup', 'MCU', -72, 6, 46, d(0.12, 0.5, 1.04)),
    K(46.75, ['ucup', 'prop:buaya'], 'MS', -84, 8, 52, d(0.15, 0.6, 1.03)),
    K(48.45, ['ucup', 'buderatmi'], 'MS', -76, 10, 52, d(0.15, 0.6, 1.03)),
    K(49.5, ['ucup', 'buderatmi'], 'MS', -84, 6, 50, d(0.15, 0.6, 1.04)),
    K(50.95, 'buderatmi', 'MCU', -70, 4, 44, d(0.15, 0.6, 1.05)),
    K(52.4, 'ucup', 'MCU', -92, 6, 44, d(0.15, 0.4, 1.05)),
    K(54.0, 'prop:batang', 'MCU', -72, 10, 44, d(0.15, 0.6, 1.05)),
    K(55.5, 'buderatmi', 'MCU', -78, 5, 44, d(0.15, 0.7, 1.05)),
    K(57.7, ['buderatmi', 'ucup'], 'MS', -92, 8, 50, d(0.15, 0.7, 1.04)),
    K(60.8, ['ucup', 'buderatmi', 'pos:-0.1,1.62,-0.78,0.5'], 'MS', -80, 6, 52, d(0.15, 0.7, 1.04)),
    K(63.3, 'ucup', 'MCU', -70, 6, 44, d(0.15, 0.6, 1.05)),
    K(64.5, ['ucup', 'buderatmi', 'pos:-0.1,1.62,-0.78,0.5'], 'MS', -88, 5, 52, d(0.15, 0.6, 1.05)),
    K(67.2, ['ucup', 'buderatmi'], 'MS', -74, 8, 50, d(0.15, 0.7, 1.04)),
    K(69.75, 'buderatmi', 'MCU', -88, 4, 44, d(0.15, 0.7, 1.05)),
    K(72.55, ['ucup', 'buderatmi'], 'MS', -78, 6, 50, d(0.15, 0.7, 1.06))]},
  {name: 'akhir', why: 'cut (from then on, the well): Ucup and Bude washing the kukusan together -> the tub -> the clean kukusan -> his crown of nangka leaves -> both', keys: [
    K(R.akhir, ['ucup', 'buderatmi'], 'WS', 12, 12, 54, {push: 1.04}),
    K(76.28, ['ucup', 'buderatmi', 'prop:bak'], 'MS', -6, 10, 50, d(0.15, 0.7, 1.04)),
    K(78.0, 'arms:ucup', 'MCU', 6, 5, 46, d(0.15, 0.7, 1.04)),
    K(79.8, ['ucup', 'buderatmi', 'pos:-3.52,1.0,-0.6,0.3'], 'MCU', -8, 6, 50, d(0.15, 0.8, 1.05))]},
];
export const KICKS: Kick[] = [{t: 44.17, a: 0.13, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
