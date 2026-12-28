// CAMERA - "Jangan Menelan Biji Buah". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | teras (that midday,
// one take) | kamar (that night, Tole and Rina's room) | kamaruti (Mbah Uti's room, right after) | akhir (from then on, an afternoon
// on the teras). Inside a take the framing changes every ~2-3 s and the camera never stops. Everyone faces +z (the yard / the open
// side of the bedrooms), so cameras stay on the +z side (az -30..30); the plate sits behind the kids and is shot from above.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {PLATE, SAUCER, UTI_BED, type V3} from './bijiData';
import {SAUCER_T} from './stage';
export const PROPS: Props = {
  plate: [[PLATE[0], PLATE[1] + 0.12, PLATE[2]] as V3, 0.38],
  saucer: [[SAUCER[0], SAUCER[1] + 0.04, SAUCER[2]] as V3, 0.2],
  saucerT: [[SAUCER_T[0], SAUCER_T[1] + 0.04, SAUCER_T[2]] as V3, 0.2],
  bubble: [[UTI_BED[0] - 0.35, 1.75, UTI_BED[2] + 0.2] as V3, 0.4],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const KIDS = ['tole', 'rinakk'], ALL = ['tole', 'rinakk', 'mbahuti'];
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Tole on the teras edge holding his belly, a watermelon vine sprouting out of it; Rina and Mbah Uti shocked', keys: [
    K(R.thumb, KIDS, 'MS', 6, 10, 50, {sy: -0.3})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy eats watermelon on a teras -> an old man in the yard wags his finger: "jangan menelan biji buah" -> the boy -> a vine sprouts from his belly: "nanti tumbuh di perut"', keys: [
    K(R.legenda, ['bocah1', 'kakek'], 'WS', 22, 14, 54, {push: 1.04}),
    K(2.01, 'kakek', 'MCU', -20, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(3.38, 'bocah1', 'MCU', 10, 8, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(4.2, 'bocah1', 'MS', -14, 12, 50, {...d(0.12, 0.6, 1.04), blur: 6})]},
  {name: 'teras', why: 'cut (that midday, the teras): the family eating watermelon -> Tole -> Rina -> the kids -> the house front -> Tole gobbling -> the plate emptying -> Tole gulps the seeds -> Mbah Uti warns -> Rina drops her seeds in the saucer -> Mbah Uti -> Tole laughs it off -> both -> the family', keys: [
    K(R.teras, ALL, 'WS', 12, 14, 54, {push: 1.03}),
    K(7.28, 'tole', 'MCU', 18, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(8.51, 'rinakk', 'MCU', -16, 8, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(9.3, KIDS, 'MS', -8, 16, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(10.13, ALL, 'WS', 26, 18, 54, {...pp(0.15, 0.9, 1.02), blur: 6}),
    K(11.44, 'tole', 'MCU', 10, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(12.5, ['tole', 'prop:plate'], 'MS', -6, 34, 50, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(13.21, 'tole', 'CU', 6, 6, 40, {...d(0.12, 0.5, 1.06), blur: 6}),
    K(14.11, ['tole', 'rinakk'], 'MS', -20, 18, 52, {...d(0.12, 0.6, 1.03), blur: 6}),
    K(15.23, 'mbahuti', 'MCU', -12, 8, 44, {...wh(1.04)}),
    K(16.4, ['mbahuti', 'tole'], 'MS', 14, 14, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(17.14, 'mbahuti', 'MCU', 14, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(18.78, ['rinakk', 'prop:saucer'], 'MCU', -10, 28, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(20.31, 'mbahuti', 'MCU', -8, 8, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(21.95, 'tole', 'MCU', 14, 8, 44, {...wh(1.05)}),
    K(23.05, ['tole', 'mbahuti'], 'MS', 22, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(24.72, 'tole', 'MCU', -10, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(26.28, ALL, 'WS', 4, 16, 54, {...pp(0.15, 0.9, 1.03), blur: 6})]},
  {name: 'kamar', why: 'cut (that night, the kids\' room): both in bed -> Tole, belly full -> holds his belly -> gasp -> "Mbak!" -> "Ada yang bergerak!" -> Rina whispers -> both -> Tole -> leaves sprout from his ears -> "Tolong!" -> "Aku jadi pohon semangka!", Rina laughs', keys: [
    K(R.kamar, ['tolepj', 'rinapj'], 'MS', 6, 12, 54, {push: 1.03}),
    K(28.54, 'tolepj', 'MCU', 14, 10, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(30.15, 'tolepj', 'MCU', -10, 18, 44, {...d(0.15, 0.7, 1.08), blur: 6}),
    K(31.55, 'tolepj', 'CU', 4, 6, 40, {...d(0.08, 0.3, 1.04), blur: 6}),
    K(32.2, ['tolepj', 'rinapj'], 'MS', 10, 14, 54, {...wh(1.03)}),
    K(33.5, 'tolepj', 'MCU', -12, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(35.52, 'rinapj', 'MCU', 16, 8, 44, {...wh(1.04)}),
    K(37.25, ['rinapj', 'tolepj'], 'MS', -6, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(39.0, 'tolepj', 'MCU', -8, 8, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(40.4, 'tolepj', 'CU', 10, 6, 40, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(41.87, 'tolepj', 'MS', 4, 10, 50, {...d(0.08, 0.35, 1.04), blur: 6}),
    K(43.04, ['tolepj', 'rinapj'], 'MS', -4, 14, 54, {...d(0.12, 0.6, 1.03), blur: 6})]},
  {name: 'kamaruti', why: 'cut (Mbah Uti\'s room, right after): Tole runs in -> to her bed -> she laughs -> explains -> Tole -> Mbah Uti -> the "half a watermelon" thought bubble -> Tole and Rina -> Mbah Uti: seeds don\'t grow -> both -> Tole -> chew slowly -> both', keys: [
    K(R.kamaruti, ['mbahuti', 'tolepj'], 'WS', 6, 16, 54, {push: 1.03}),
    K(46.0, ['mbahuti', 'tolepj'], 'MS', 8, 12, 52, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(46.59, 'mbahuti', 'MCU', -10, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(48.94, ['mbahuti', 'tolepj'], 'MS', 18, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(50.16, 'tolepj', 'MCU', -20, 8, 44, {...wh(1.04)}),
    K(51.28, 'mbahuti', 'MCU', 10, 8, 44, {...wh(1.05)}),
    K(52.99, ['mbahuti', 'prop:bubble'], 'MS', 4, 10, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(54.9, ['tolepj', 'rinapj'], 'MS', -16, 12, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(56.02, 'mbahuti', 'MCU', -6, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(58.07, ['mbahuti', 'tolepj'], 'MS', 24, 12, 52, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(60.29, 'tolepj', 'MCU', -14, 8, 44, {...wh(1.04)}),
    K(61.6, 'mbahuti', 'MCU', 12, 8, 44, {...wh(1.05)}),
    K(63.23, ['mbahuti', 'tolepj'], 'MS', 2, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, a golden afternoon on the teras): the family eating slowly -> the kids -> Tole chewing calmly -> Mbah Uti -> the family -> Tole -> his seed saucer -> counting -> the kids -> the family', keys: [
    K(R.akhir, ALL, 'WS', -14, 18, 54, {push: 1.03}),
    K(66.48, KIDS, 'MS', 8, 12, 52, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(67.42, 'tole', 'MCU', 12, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(69.87, 'mbahuti', 'MCU', -10, 8, 44, {...wh(1.04)}),
    K(71.4, ALL, 'WS', 16, 14, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(72.31, 'tole', 'MCU', -14, 10, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(73.9, ['tole', 'prop:saucerT'], 'MCU', 20, 26, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(75.68, 'tole', 'MS', 6, 10, 50, {...d(0.12, 0.6, 1.03), blur: 6}),
    K(76.68, KIDS, 'MS', -10, 12, 52, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(77.6, ALL, 'WS', 10, 16, 54, {...pp(0.15, 0.9, 1.03), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 31.56, a: 0.12, z: 0.0}, {t: 32.85, a: 0.1, z: 0.0}, {t: 41.9, a: 0.16, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
