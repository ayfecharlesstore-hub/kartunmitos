// CAMERA - "Jangan Pakai Baju Hijau di Pantai Selatan". Cut ONLY when time / place changes: thumb (frame 0) | legenda (dusk, the sea:
// Nyi Roro Kidul) | pantai (the school-trip day: bus -> beach -> the wave, ONE take; parking and beach are one place) | warung (later, the
// souvenir stall). Inside a take the framing changes every ~2-3 s and the camera never stops. az 180 = camera on the sea side (-z)
// looking up the beach; people at the water's edge are shot from the side (az 90 / 270) so we see them AND the sea.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {BUS, BUS_DOOR, NYI} from './pantaiData';
export const PROPS: Props = {
  laut: [[NYI[0], 1.0, NYI[2] + 2], [2.5, 1.0, 1]],
  bus: [[BUS.x, 1.3, BUS.z - BUS.w / 2 - 0.15], [3.6, 1.3, 0.1]],
  pintubus: [[BUS_DOOR[0], 1.0, BUS_DOOR[2]], 0.9],
  ombak: [[0.6, 1.0, -4.5], [1.5, 1.0, 1]],
  arus: [[0.6, 0.2, -4.5], [1.6, 0.2, 4]],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.1, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail: Joko in green grinning at the water\'s edge, a huge wave behind, his friends pointing in panic', keys: [
    K(R.thumb, ['joko', 'anak2'], 'MS', 15, 1, 58, {sy: -0.2})]},
  {name: 'legenda', why: 'dusk on the south sea: the waves -> a green glow on the water -> Nyi Roro Kidul in green and gold -> she beckons ("bisa diajak ke laut")', keys: [
    K(R.legenda, 'prop:laut', 'WS', 8, 6, 60, {push: 1.05}),
    K(2.7, 'prop:laut', 'MS', 352, 10, 56, d(0.15, 0.9, 1.04)),
    K(4.4, 'nyiroro', 'MS', 6, 8, 50, pp(0.15, 0.9)),
    K(6.08, 'nyiroro', 'MCU', 14, 6, 44, d(0.15, 0.7, 1.05)),
    K(7.6, 'nyiroro', 'MS', 348, 10, 52, d())]},
  {name: 'pantai', why: 'cut (a school-trip day): the bus -> kids getting off -> the door: Joko in a green kaos -> friends back off -> "Jok! Ganti bajumu!" -> Joko laughs, "cuma mitos" -> he runs to the water -> the wave rises -> the lifeguard whistles -> the wave from high -> the current dragging out -> Joko backs off, the wave soaks him -> the lifeguard\'s warning', keys: [
    K(R.pantai, 'prop:bus', 'WS', 200, 12, 62, {push: 1.04}),
    K(10.5, ['murid1', 'anak1'], 'MS', 188, 10, 56, d(0.15, 0.8, 1.03)),
    K(12.34, 'prop:pintubus', 'MS', 170, 10, 52, d(0.15, 0.6, 1.04)),
    K(13.16, 'joko', 'MCU', 165, 8, 44, d(0.15, 0.6, 1.05)),
    K(14.54, ['joko', 'anak2', 'anak3', 'bocah1'], 'MS', 180, 22, 64, d(0.15, 0.8, 1.03)),
    K(15.84, 'bocah1', 'MCU', 158, 8, 44, wh(1.05)),
    K(17.08, 'joko', 'MCU', 182, 14, 44, d(0.1, 0.5, 1.04)),
    K(18.18, 'joko', 'MS', 190, 8, 50, d()),
    K(19.5, 'joko', 'MS', 140, 30, 56, pp(0.15, 1.0)),
    K(20.68, 'joko', 'MS', 42, 2, 58, pp(0.15, 0.9)),
    K(22.18, 'penjaga', 'MCU', 196, 6, 44, wh(1.05)),
    K(23.4, 'penjaga', 'MS', 160, 10, 52, d()),
    K(24.82, 'joko', 'MS', 20, 1, 62, d(0.15, 0.8, 1.03)),
    K(27.66, 'prop:arus', 'WS', 18, 46, 60, d(0.15, 0.8, 1.03)),
    K(29.38, 'joko', 'MS', 62, 16, 54, d(0.15, 0.8, 1.03)),
    K(30.3, 'joko', 'MS', 150, 10, 56, d(0.15, 0.8, 1.04)),
    K(31.4, 'joko', 'MCU', 172, 6, 44, d(0.15, 0.6, 1.05)),
    K(32.6, 'penjaga', 'MS', 200, 8, 50, d()),
    K(34.0, 'penjaga', 'MCU', 182, 6, 44, d(0.15, 0.6, 1.05))]},
  {name: 'warung', why: 'cut (later, the warung oleh-oleh): Joko still dripping at the counter -> the seller hands over the only kaos that fits -> he holds it up: green -> with Nyi Roro Kidul\'s face; his friends crack up', keys: [
    K(R.warung, ['joko', 'ibu2'], 'MS', 160, 12, 56, {push: 1.04}),
    K(37.7, 'joko', 'MCU', 205, 6, 46, d(0.15, 0.6, 1.05)),
    K(39.04, 'joko', 'MS', 182, 8, 50, d(0.1, 0.5, 1.04)),
    K(39.74, ['joko', 'bocah1', 'anak2'], 'MS', 188, 10, 60, d(0.15, 0.8, 1.03))]},
];
export const KICKS: Kick[] = [{t: 22.18, a: 0.2, z: 0.01}, {t: 30.45, a: 0.18, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
