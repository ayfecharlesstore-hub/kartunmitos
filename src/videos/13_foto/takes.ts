// CAMERA - "Jangan Foto Bertiga". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the old studio) | halaman
// (graduation day, ONE take from the arrival to "terlalu berharga") | kamar1 / kamar2 / kamar3 (later, three bedrooms). Inside a take the
// framing changes every ~2-3 s and the camera never stops. az 0 = camera on +z (the tripod's side) looking at the friends; az 180 =
// camera on the school side looking at Pak Darto behind his tripod. Lying people (the heap, Pak Darto's fall) are framed by prop boxes
// from the front (az within +-40), because the framing solver puts a head at standing height.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {SX, SZ, TRIPOD, LENS_Y, frameP} from './fotoData';
export const PROPS: Props = {
  halaman: [[0, 1.3, -2.0], [3.8, 1.3, 1.6]],
  spanduk: [[0, 2.0, -4.6], [2.8, 1.0, 0.3]],
  tumpuk: [[0, 0.3, -0.52], [0.85, 0.32, 0.35]],
  tengah: [[0.0, 0.32, 0.62], [0.95, 0.32, 0.3]],
  tripod: [[TRIPOD[0], LENS_Y, TRIPOD[2]], 0.3],
  foto: [[-0.2, 0.68, 0.3], [1.25, 0.6, 0.4]],
  bangun: [[0.1, 0.6, 0.5], [1.0, 0.6, 0.4]],
  studio: [[SX, 1.25, SZ - 0.5], [1.4, 1.25, 0.4]],
  awan: [[SX, 2.18, SZ - 0.45], 0.4],
  bingkai0: [frameP(0), [0.5, 0.38, 0.05]], bingkai1: [frameP(1), [0.5, 0.38, 0.05]], bingkai2: [frameP(2), [0.5, 0.38, 0.05]],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.1, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const KIDS = ['putri', 'bayusmp', 'dimas'];
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail: the print moment - three friends laughing, Pak Darto flat on the grass right in the middle', keys: [
    K(R.thumb, KIDS, 'MS', 40, 8, 46, {sy: -0.3})]},
  {name: 'legenda', why: 'sepia, an old photo studio: the wooden box camera and three stiff villagers -> "jangan foto bertiga" -> a rain cloud gathers over the middle one -> he gasps',
    keys: [
      K(R.legenda, 'prop:studio', 'WS', 335, 14, 56, {push: 1.05}),
      K(2.0, ['tetangga1', 'tetangga2', 'tetangga3'], 'MS', 340, 6, 52, d()),
      K(3.3, 'tetangga2', 'MCU', 352, 6, 44, d(0.15, 0.6)),
      K(4.33, ['tetangga2', 'prop:awan'], 'MS', 8, 6, 46, pp(0.15, 0.7)),
      K(5.5, ['tetangga1', 'tetangga2', 'tetangga3', 'prop:awan'], 'MS', 14, 8, 54, d(0.1, 0.6))]},
  {name: 'halaman', why: 'cut (graduation day): the yard and the banner -> the friends arrive -> Pak Darto at his tripod -> "rapat ya" -> Bayu backs out of the middle, Putri, Dimas -> the shoving -> the heap on the grass -> Pak Darto laughs, takes the middle -> sets the timer -> runs -> trips -> cekrek -> the print -> "Tuh kan" -> he gets up, his lesson -> side by side, crane up',
    keys: [
      K(R.halaman, 'prop:halaman', 'FS', 18, 12, 60, {push: 1.05}),
      K(7.5, KIDS, 'MS', 330, 20, 58, d(0.15, 0.9)),
      K(9.6, 'darto', 'MS', 148, 8, 50, wh()),
      K(11.2, ['darto', 'prop:tripod'], 'MS', 165, 8, 48, d()),
      K(12.72, KIDS, 'MS', 340, 30, 52, wh()),
      K(14.64, 'bayusmp', 'MS', 350, 30, 50, d()),
      K(16.14, 'bayusmp', 'MCU', 0, 24, 44, d()),
      K(17.9, 'bayusmp', 'MCU', 0, 32, 40, d()),
      K(19.36, 'putri', 'MS', 340, 6, 50, d()),
      K(20.6, 'putri', 'MCU', 18, 6, 44, d()),
      K(21.49, 'dimas', 'MCU', 340, 6, 44, wh()),
      K(22.6, ['dimas', 'bayusmp'], 'MS', 22, 8, 50, d()),
      K(23.63, KIDS, 'MS', 340, 18, 56, d()),
      K(25.2, KIDS, 'MS', 320, 14, 50, d()),
      K(26.5, 'prop:tumpuk', 'MS', 345, 22, 54, d(0.1, 0.45, 1.05)),
      K(27.94, 'darto', 'MCU', 165, 6, 44, wh()),
      K(29.15, 'darto', 'MS', 160, 8, 50, d()),
      K(30.98, ['darto', 'prop:tripod'], 'MCU', 120, 8, 46, d()),
      K(32.69, 'darto', 'MS', 115, 6, 56, d(0.1, 0.6)),
      K(33.85, KIDS, 'MS', 336, 24, 56, pp(0.15, 0.8)),
      K(35.38, 'darto', 'MS', 40, 26, 54, d(0.1, 0.35)),
      K(35.95, 'prop:tengah', 'MS', 40, 30, 54, d(0.1, 0.4)),
      K(37.4, [...KIDS, 'prop:tengah'], 'MS', 330, 4, 48, d(0.1, 0.4)),
      K(40.2, [...KIDS, 'prop:tengah'], 'MS', 336, 5, 44, d(0.15, 1.2, 1.03)),
      K(42.64, 'bayusmp', 'MCU', 22, 8, 44, wh()),
      K(43.7, ['bayusmp', 'putri', 'prop:tengah'], 'MS', 30, 34, 54, d()),
      K(44.79, 'prop:bangun', 'MS', 20, 10, 54, d()),
      K(46.5, 'darto', 'MCU', 30, 6, 44, d()),
      K(48.4, ['darto', 'dimas'], 'MS', 45, 8, 52, d()),
      K(50.0, 'darto', 'MCU', 14, 6, 42, d()),
      K(52.05, KIDS, 'MS', 40, 8, 54, d()),
      K(53.8, ['bayusmp', 'putri', 'darto', 'dimas'], 'MS', 28, 8, 58, d()),
      K(55.91, ['bayusmp', 'putri', 'darto', 'dimas'], 'WS', 32, 30, 58, pp(0.15, 1.2))]},
  {name: 'kamar1', why: 'cut (later): Dimas\'s room - he looks up at the framed print above his bed', keys: [
    K(R.kamar1, ['dimas', 'prop:bingkai0'], 'MS', 28, 6, 52, {push: 1.05}),
    K(58.8, 'prop:bingkai0', 'MS', 10, 4, 40, d(0.1, 0.5))]},
  {name: 'kamar2', why: 'cut: Putri\'s room, the same print', keys: [
    K(R.kamar2, ['putri', 'prop:bingkai1'], 'MS', 334, 6, 52, {push: 1.05})]},
  {name: 'kamar3', why: 'cut: Bayu\'s room - the print, Pak Darto still right in the middle', keys: [
    K(R.kamar3, ['bayusmp', 'prop:bingkai2'], 'MS', 22, 6, 52, {push: 1.04}),
    K(61.6, 'prop:bingkai2', 'MS', 0, 4, 40, d(0.1, 0.45))]},
];
export const KICKS: Kick[] = [{t: 26.62, a: 0.18, z: 0.01}, {t: 36.05, a: 0.22, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 37.63, a: 0.9}];
