// CAMERA - "Jangan Bersiul Malam-Malam". Cut ONLY when time / place changes: thumb (frame 0) | ronda (that night at the pos ronda,
// one take, framings every ~2-3 s, the camera never stops) | akhir (another night, the gaple game).
// Everyone faces +z (the lane); az 0 = the camera in front (+z), az 90 = +x. The house wall is at z 0, so the camera stays in front
// (az -70..70) except the one look across the lane at the neighbours (az ~190, from the lane), and lifts over the fence (z 3.05).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {RONDA, KENT_R, PISANG, KOPI, PIRING, SPILL, GAPLE_FLOOR, type V3} from './bersiulData';
export const PROPS: Props = {
  pisang: [[PISANG[0], 1.5, PISANG[2]], 0.7],
  daun: [[PISANG[0], 1.8, PISANG[2] + 0.2], 0.75],
  pos: [[RONDA.x, 1.2, RONDA.z + 0.2], [1.1, 1.2, 0.8]],
  sign: [[RONDA.x, RONDA.h - 0.08, RONDA.z + RONDA.d / 2 + 0.15], [0.85, 0.12, 0.05]],
  kopi: [[(KOPI[0][0] + KOPI[1][0]) / 2, RONDA.floor + 0.06, (KOPI[0][2] + KOPI[1][2]) / 2], 0.2],
  piring: [[PIRING[0], PIRING[1] + 0.03, PIRING[2]], 0.18],
  kentR: [[KENT_R[0], KENT_R[1], KENT_R[2]] as V3, 0.32],
  lane: [[-9, 1.5, 6], [7, 1.5, 2.5]],
  kampung: [[-11, 2.4, 2.5], [6, 2.4, 2.5]],
  spill: [[SPILL[0], 0.05, SPILL[2]], 0.3],
  gaple: [[GAPLE_FLOOR[0], GAPLE_FLOOR[1] + 0.02, GAPLE_FLOOR[2]], 0.3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Bayu whistling on the pos ronda, Doni covering his ears, the banana clump shaking behind them', keys: [
    K(R.thumb, ['bayu', 'doni2'], 'MS', -25, 8, 48, {sy: -0.25})]},
  {name: 'ronda', why: 'that night at the pos ronda: the dark kampung -> the pos -> the banana clump ("makhluk halus") -> Bayu and Doni, the sign, coffee, kacang rebus, '
    + 'the kentongan -> the empty lane at eleven -> Bayu whistles, Doni worried -> the nudge, the whisper, Bayu laughs -> the banana leaves shake, kresek -> the hoarse voice -> '
    + 'they jump and beat the kentongan, neighbours open their doors -> Pak RT steps out of the banana clump, sarung, dead torch -> scolds -> Bayu scratches his head, '
    + 'Doni laughs, the kacang spill -> Pak RT sits, sips the coffee, explains -> the sleeping lane -> the mother with the baby -> all three -> the kampung at night', keys: [
    K(R.ronda, 'prop:kampung', 'WS', 25, 30, 64, {push: 1.03}),
    K(1.83, 'prop:pos', 'MS', -15, 14, 56, pp(0.15, 1.0)),
    K(3.58, 'prop:pisang', 'MS', 30, 6, 50, d(0.15, 0.8, 1.05)),
    K(5.65, ['bayu', 'doni2'], 'FS', 0, 10, 58, pp(0.15, 0.9)),
    K(7.21, 'prop:sign', 'MCU', 0, -6, 46, d(0.1, 0.6, 1.04)),
    K(8.66, ['doni2', 'prop:kopi'], 'MS', -15, 25, 50, d(0.1, 0.5, 1.04)),
    K(9.56, ['bayu', 'prop:piring'], 'MCU', 10, 22, 46, d(0.1, 0.5, 1.04)),
    K(10.55, 'prop:kentR', 'MCU', 25, 2, 44, d(0.1, 0.6, 1.04)),
    K(12.76, 'prop:lane', 'WS', 60, 32, 62, pp(0.15, 1.0)),
    K(13.93, ['bayu', 'doni2'], 'MS', 10, 14, 54, pp(0.15, 0.8)),
    K(14.76, 'bayu', 'MCU', 18, 6, 44, d(0.1, 0.6, 1.04)),
    K(16.39, 'bayu', 'CU', 22, 4, 40, d(0.1, 0.5, 1.05)),
    K(17.59, ['bayu', 'doni2'], 'MS', -8, 10, 54, d(0.1, 0.5, 1.03)),
    K(18.77, 'bayu', 'CU', 25, 4, 40, d(0.1, 0.5, 1.04)),
    K(19.84, ['bayu', 'doni2'], 'MS', 0, 10, 54, d(0.1, 0.4, 1.03)),
    K(21.25, 'doni2', 'MCU', -25, 6, 44, d(0.1, 0.4, 1.04)),
    K(22.92, 'doni2', 'CU', -15, 4, 40, d(0.1, 0.5, 1.05)),
    K(24.14, 'bayu', 'MCU', 25, 6, 44, wh()),
    K(25.55, ['bayu', 'doni2'], 'MS', 5, 12, 54, d(0.1, 0.5, 1.03)),
    K(26.54, 'prop:pisang', 'MS', 35, 8, 54, d(0.2, 1.0, 1.04)),
    K(28.69, 'prop:daun', 'MCU', 20, 6, 46, d(0.1, 0.6, 1.05)),
    K(30.21, 'prop:daun', 'MCU', 10, 10, 44, d(0.05, 0.3, 1.04)),
    K(31.05, ['bayu', 'doni2'], 'MS', -15, 10, 54, wh()),
    K(32.84, 'prop:pisang', 'MS', 40, 2, 54, d(0.15, 0.7, 1.05)),
    K(34.15, 'doni2', 'MCU', -10, 8, 44, wh()),
    K(35.29, 'bayu', 'MCU', 20, 8, 44, d(0.1, 0.4, 1.04)),
    K(36.4, ['bayu', 'doni2'], 'FS', 0, 14, 60, wh(1.03)),   // whip hides the jump off the floor (36.6)
    K(37.8, 'bayu', 'MS', 30, 10, 52, d(0.1, 0.5, 1.04)),
    K(38.42, 'bapak', 'MS', 180, 12, 52, wh()),
    K(39.82, 'prop:pisang', 'MS', 30, 8, 54, wh(1.03)),
    K(41.15, 'pakrt2', 'MS', 30, 8, 52, d(0.1, 0.5, 1.03)),
    K(42.12, 'pakrt2', 'MCU', 15, 6, 44, d(0.1, 0.5, 1.04)),
    K(43.33, 'pakrt2', 'FS', 10, 10, 58, d(0.1, 0.6, 1.03)),
    K(45.17, 'pakrt2', 'CU', 20, 4, 40, wh()),
    K(46.14, ['bayu', 'doni2'], 'MS', -20, 14, 56, wh(1.03)),
    K(47.99, 'pakrt2', 'MCU', 25, 6, 44, wh()),
    K(49.26, ['pakrt2', 'bayu'], 'MS', -30, 12, 54, d(0.1, 0.5, 1.03)),
    K(50.53, 'bayu', 'MCU', -35, 6, 44, wh()),   // whip hides Doni sitting back down (50.6)
    K(51.96, 'doni2', 'MS', -10, 14, 52, d(0.1, 0.5, 1.03)),
    K(53.23, ['doni2', 'prop:spill'], 'MS', -5, 40, 54, d(0.1, 0.5, 1.03)),
    K(54.22, 'pakrt2', 'MS', 20, 10, 54, d(0.1, 0.4, 1.03)),
    K(54.95, 'pakrt2', 'MCU', 10, 6, 44, wh()),   // whip hides him sitting down (55.0)
    K(56.15, ['pakrt2', 'doni2'], 'MS', -10, 12, 54, d(0.15, 0.6, 1.03)),
    K(58.2, 'pakrt2', 'MCU', 15, 6, 44, d(0.1, 0.5, 1.04)),
    K(59.34, 'prop:lane', 'WS', 60, 30, 62, pp(0.15, 1.0)),
    K(61.39, 'bayu', 'MS', 20, 8, 50, pp(0.15, 0.8)),
    K(62.99, 'ibu4', 'MCU', 180, 8, 44, wh()),
    K(64.81, ['bayu', 'doni2', 'pakrt2'], 'FS', 5, 14, 60, wh(1.03)),
    K(66.62, 'pakrt2', 'MCU', 0, 8, 44, d(0.1, 0.6, 1.04)),
    K(68.65, 'prop:kampung', 'WS', 30, 36, 64, pp(0.15, 1.0)),
    K(70.61, 'prop:pos', 'WS', -30, 26, 60, d(0.15, 0.8, 1.03))]},
  {name: 'akhir', why: 'cut (another night): Bayu purses his lips, Doni glares -> Bayu grins -> the gaple game -> Pak RT walks by with a working torch and waves', keys: [
    K(R.akhir, ['bayu', 'doni2'], 'MS', 0, 14, 54, {push: 1.04}),
    K(72.6, 'doni2', 'MCU', -15, 6, 44, d(0.1, 0.4, 1.04)),
    K(73.3, 'bayu', 'MCU', 15, 6, 44, d(0.1, 0.4, 1.04)),
    K(74.72, 'prop:gaple', 'CU', 0, 50, 42, d(0.1, 0.5, 1.04)),
    K(75.6, 'pakrt2', 'MS', 25, 10, 52, d(0.15, 0.6, 1.03))]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
