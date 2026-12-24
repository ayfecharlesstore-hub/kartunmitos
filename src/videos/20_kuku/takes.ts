// CAMERA - "Jangan Menggigit Kuku". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, a teras) | balai (that
// morning, the balai desa, one take) | kamar (that night) | mimpi (the birthday dream) | bangun (the bedroom again) | pagi (the next
// morning, the teras) | siang (midday, the balai desa) | akhir (from then on, another contest, sore). Inside a take the framing changes
// every ~2-3 s and the camera never stops. Everyone faces +z (the field / the yard / the open side of the rooms), so cameras stay on
// the +z side (az -25..25); the judges' table and the easel stand east of the sitters, the banner hangs over them.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {KBED, CAKE, BANTAL_PANGKU, type V3} from './kukuData';
export const PROPS: Props = {
  kepala: [[KBED.x0 + 0.32, 0.66, -1.12] as V3, 0.35],
  tidur: [[KBED.x0 + 0.8, 0.7, -1.12] as V3, [0.75, 0.3, 0.4] as V3],
  kue: [[CAKE[0], CAKE[1] + 0.25, CAKE[2]] as V3, 0.32],
  bantal: [BANTAL_PANGKU, 0.22],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const JAM = 'pos:119.4,1.38,0.49,0.18', ANGKA = 'pos:119.8,1.22,0.5,0.14', BUBBLE = 'pos:1.7,2.05,1.25,0.3', HAND = 'pos:1.71,1.42,1.2,0.14';
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Dewi on the pendopo edge biting her nails, shocked and sweating, the hourglass over her running out; Nenek points, shocked; the contest banner behind', keys: [
    K(R.thumb, ['dewi', 'nenekdewi', JAM], 'MCU', -18, 6, 40, {sy: -0.34})]},
  {name: 'legenda', why: 'sepia, what old people say: a girl on a teras edge bites her nails -> an old woman wags her finger: "jangan menggigit kuku" -> the girl -> "nanti umurnya pendek": an hourglass pops over her and runs out', keys: [
    K(R.legenda, ['lala', 'nenek'], 'WS', 22, 14, 54, {push: 1.04}),
    K(2.23, 'nenek', 'MCU', -18, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(3.47, 'lala', 'MCU', 10, 8, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(4.63, ['lala', 'pos:-0.85,1.35,1.99,0.25'], 'MS', -12, 10, 50, {...d(0.12, 0.6, 1.04), blur: 6})]},
  {name: 'balai', why: 'cut (that morning, the balai desa): the children waiting on the pendopo -> Dewi -> the judges looking at the drawings -> the pendopo and its banner -> Dewi nervous -> she bites her nails -> Dewi and Nenek -> one finger, two, three -> Nenek warns -> both -> Nenek -> Dewi laughs -> both -> the pendopo', keys: [
    K(R.balai, ['dewi', 'nenekdewi', 'pakrt'], 'WS', 20, 16, 54, {push: 1.03}),
    K(8.62, 'dewi', 'MCU', 14, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(9.49, ['pakrt', 'guru'], 'MS', -10, 22, 50, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(10.93, ['dewi', 'nenekdewi', 'sari', 'rian'], 'WS', 6, 16, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(12.37, 'dewi', 'MCU', -12, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(14.43, 'dewi', 'CU', 8, 6, 40, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(16.1, ['dewi', 'nenekdewi'], 'MS', 18, 12, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(17.11, ['dewi', ANGKA], 'MCU', -8, 8, 44, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(18.44, ['dewi', ANGKA], 'MCU', 12, 8, 44, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(19.63, ['dewi', ANGKA], 'MCU', 0, 6, 40, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(21.22, 'nenekdewi', 'MCU', -10, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(22.74, ['nenekdewi', 'dewi'], 'MS', 16, 10, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(24.42, 'nenekdewi', 'MCU', 8, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(26.52, 'dewi', 'MCU', -12, 8, 44, {...wh(1.04)}),
    K(28.46, ['dewi', 'nenekdewi'], 'MS', -18, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(30.53, ['dewi', 'nenekdewi', 'pakrt'], 'WS', 24, 16, 54, {...pp(0.15, 0.9, 1.03), blur: 6})]},
  {name: 'kamar', why: 'cut (that night, Dewi\'s bedroom): asleep in bed -> her sleeping face, the dream glow grows', keys: [
    K(R.kamar, ['prop:tidur'], 'MS', 4, 18, 50, {push: 1.04}),
    K(33.0, 'prop:kepala', 'MCU', 6, 14, 44, {...d(0.15, 0.8, 1.06), blur: 6})]},
  {name: 'mimpi', why: 'cut (the birthday dream): the party -> Dewi and her cake -> her gasp -> the cake, candles going -> one by one -> "Tidak!" -> she points at the cake -> her face', keys: [
    K(R.mimpi, ['dewi', 'prop:kue', 'lala'], 'MS', 6, 12, 52, {push: 1.04}),
    K(35.0, ['dewi', 'prop:kue'], 'MS', 16, 12, 54, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(35.63, 'dewi', 'CU', -6, 6, 40, {...d(0.08, 0.3, 1.04), blur: 6}),
    K(36.18, ['dewi', 'prop:kue'], 'MS', 10, 18, 46, {...d(0.12, 0.5, 1.04), blur: 6}),
    K(37.5, 'prop:kue', 'MCU', 4, 22, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(38.88, 'dewi', 'MCU', -10, 8, 44, {...wh(1.05)}),
    K(39.81, ['dewi', 'prop:kue'], 'MS', 14, 12, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(40.85, 'dewi', 'CU', 0, 6, 40, {...d(0.12, 0.5, 1.06), blur: 6})]},
  {name: 'bangun', why: 'cut (the bedroom again): she bolts up -> sits on the bed\'s edge -> hides her hands under the pillow', keys: [
    K(R.bangun, ['prop:tidur'], 'MS', 8, 18, 50, {push: 1.03}),
    K(42.5, 'dewipj', 'MCU', -10, 8, 44, {...d(0.1, 0.4, 1.05), blur: 6}),
    K(43.7, ['dewipj', 'prop:bantal'], 'MS', 12, 12, 50, {...d(0.12, 0.5, 1.04), blur: 6})]},
  {name: 'pagi', why: 'cut (next morning, the teras): Dewi runs out to Nenek -> both -> "Nek, umurku masih panjang, kan?" -> Nenek laughs -> both -> Dewi relieved -> Nenek explains -> the germs on her fingers -> the bubble: a sore belly -> Dewi -> broken nails -> both', keys: [
    K(R.pagi, ['nenekdewi', 'dewi'], 'WS', 14, 14, 54, {push: 1.03}),
    K(46.4, ['dewi', 'nenekdewi'], 'MS', -10, 10, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(47.3, 'dewi', 'MCU', -18, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(48.92, 'nenekdewi', 'MCU', 14, 8, 44, {...wh(1.05)}),
    K(50.71, ['nenekdewi', 'dewi'], 'MS', 20, 10, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(52.24, 'dewi', 'MCU', -14, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(54.37, 'nenekdewi', 'MCU', 10, 8, 44, {...wh(1.04)}),
    K(55.24, ['dewi', HAND], 'MCU', -6, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(56.85, ['dewi', BUBBLE], 'MS', 16, 10, 48, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(58.49, ['dewi', BUBBLE], 'MS', -12, 10, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(59.49, 'dewi', 'MS', 6, 8, 48, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(60.36, ['dewi', BUBBLE], 'MCU', 12, 8, 46, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(61.6, ['nenekdewi', 'dewi'], 'WS', -6, 14, 54, {...pp(0.15, 0.8, 1.03), blur: 6})]},
  {name: 'siang', why: 'cut (midday, the balai desa): everyone waits -> Pak RT calls the name -> Dewi surprised -> "Juara dua!", Nenek cheers -> she walks to the table -> lifts the trophy -> her neat fingers -> the crowd -> back to Nenek -> her clean hands -> Nenek strokes her head -> the pendopo', keys: [
    K(R.siang, ['dewi', 'nenekdewi', 'pakrt'], 'WS', -18, 18, 54, {push: 1.03}),
    K(63.25, 'pakrt', 'MCU', -10, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(63.75, 'dewi', 'MCU', 10, 8, 44, {...wh(1.05)}),
    K(64.72, ['dewi', 'nenekdewi'], 'MS', -10, 10, 50, {...d(0.12, 0.5, 1.03), blur: 6}),
    K(65.6, ['dewi', 'pakrt'], 'MS', 14, 14, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(66.57, 'arms:dewi', 'MS', 8, 8, 50, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(67.33, 'arms:dewi', 'MCU', -10, 6, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(68.95, ['dewi', 'nenekdewi', 'pakrt'], 'WS', 20, 16, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(70.45, ['dewi', 'nenekdewi'], 'MS', -8, 10, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(71.06, 'arms:dewi', 'MCU', 10, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(72.48, ['nenekdewi', 'dewi'], 'MS', 14, 10, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(73.5, ['dewi', 'nenekdewi'], 'MS', -6, 12, 52, {...pp(0.15, 0.8, 1.03), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, another contest, sore): Dewi waits her turn -> nervous, squeezes her dress -> her hand starts up, she stops it -> Nenek proud -> squeezing the hem -> the pendopo', keys: [
    K(R.akhir, ['dewi', 'nenekdewi', 'bima'], 'MS', -16, 14, 52, {push: 1.03}),
    K(75.4, 'dewi', 'MS', 10, 10, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(76.41, 'dewi', 'MCU', -8, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(77.5, ['dewi', 'nenekdewi'], 'MS', 18, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(78.3, 'arms:dewi', 'MCU', 4, 6, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(79.6, ['dewi', 'nenekdewi'], 'MS', -10, 16, 52, {...pp(0.15, 0.9, 1.03), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 35.65, a: 0.12, z: 0.0}, {t: 38.9, a: 0.12, z: 0.0}, {t: 41.8, a: 0.16, z: 0.01}, {t: 64.75, a: 0.1, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
