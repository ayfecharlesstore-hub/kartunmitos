// CAMERA - "Jangan Tidur di Bawah Pohon Beringin". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | alun (that
// midday, one long take on the alun-alun round the beringin and the balai desa) | waspada (another midday) | akhir (an afternoon, from
// then on). Inside a take the framing changes every ~2-3 s and the camera never stops. Jaka lies on his back south of the trunk with his
// head west: lying shots are framed on `pos:` points (the framing solver's head points assume a standing person) from the south
// (az -30..40), never from the north. The hanging-root curtain covers the tree's north / west / east sides: cameras stay south of it.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {TREE, BALAI, POT, BRANCH, ANTS_ROOT, SNAKE_HOLE} from './beringinData';
export const PROPS: Props = {
  canopy: [[TREE.x + 0.4, 4.6, TREE.z + 1.0], 2.6],
  trunk: [[TREE.x, 1.6, TREE.z + 1.15], 1.0],
  balai: [[BALAI.x, 1.5, BALAI.z + 0.6], 2.4],
  pot: [[POT[0], POT[1] + 0.25, POT[2]], 0.3],
  branch: [[BRANCH[0], 0.1, BRANCH[2]], 0.9],
  roots: [[ANTS_ROOT[0] - 0.3, 0.08, ANTS_ROOT[2] + 0.05], 0.42],
  snake: [[SNAKE_HOLE[0] - 0.15, 0.1, SNAKE_HOLE[2] + 0.3], 0.38],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
// Jaka lying (feet at x 1.25, head at x 0): body, face, feet; the goat at his ear; the goat chewing later
const BODY = 'pos:0.8,0.2,-0.5,0.6', FACE = 'pos:0.45,0.22,-0.5,0.3', FEET = 'pos:1.2,0.22,-0.45,0.5', EAR = 'pos:0.16,0.3,-0.45,0.36';
const GOATEAR = 'pos:0.02,0.42,-0.42,0.5', CHEW = 'pos:-0.6,0.36,0.35,0.36';
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Jaka lying under the beringin, eyes wide; Si Belang at his ear yelling MBEEEK', keys: [
    K(R.thumb, 'pos:0.3,0.36,-0.45,0.5', 'MCU', 10, 14, 40, {sy: -0.24})]},
  {name: 'legenda', why: 'sepia, what old people say: a farmer asleep under the beringin -> an old man wags his finger: "jangan tidur di bawah pohon beringin" -> a little white penunggu floats down from the canopy -> it settles on the sleeper, mist, he shivers: "nanti ditempeli"', keys: [
    K(R.legenda, [BODY, 'kakek'], 'WS', 22, 20, 54, {push: 1.04}),
    K(1.83, 'kakek', 'MCU', -24, 10, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(3.42, 'pos:0.85,1.5,-0.6,1.3', 'MS', 14, 8, 50, {...pp(0.15, 0.8, 1.04), blur: 6}),
    K(5.22, BODY, 'MS', 8, 22, 50, {...d(), blur: 6})]},
  {name: 'alun', why: 'cut (that midday, the alun-alun): the beringin and Jaka with his goats -> Jaka sweating -> his goats grazing -> the field and the tree -> Jaka yawns -> walks into the shade, lies down -> the big old canopy -> asleep -> Mbah Karto sweeping at the balai desa -> walks over -> warns -> Jaka laughs it off -> long pause -> wind in the hanging roots -> Si Belang tugs the sarung -> comes to his ear -> MBEEEK -> Jaka jumps up yelling and runs off -> Mbah Karto laughs -> the goat chewing the sarung -> Jaka back -> Mbah Karto explains: the old canopy, a fallen dry branch, ants on the roots, a little snake, and a goat up on the balai eating the potted plant', keys: [
    K(R.alun, ['jaka', 'prop:trunk'], 'WS', 16, 26, 54, {push: 1.03}),
    K(8.44, 'jaka', 'MCU', 14, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(10.11, ['jaka', 'pos:2.9,0.32,1.9,0.36'], 'MS', 34, 14, 52, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(11.91, ['jaka', 'prop:canopy'], 'WS', 6, 22, 54, {...pp(0.15, 0.9, 1.02), blur: 6}),
    K(13.59, 'jaka', 'MCU', -12, 6, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(14.75, 'jaka', 'MS', 32, 12, 50, {...d(0.12, 0.6, 1.03), blur: 6}),
    K(15.7, BODY, 'MS', 12, 20, 50, {...d(0.12, 0.5, 1.03), blur: 6}),
    K(16.44, 'prop:canopy', 'WS', 18, 4, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(17.53, FACE, 'CU', 4, 32, 40, {...d(0.15, 0.7, 1.06), blur: 6}),
    K(18.53, 'karto', 'MS', 18, 12, 50, {...wh(1.03)}),
    K(19.57, ['karto', 'prop:balai'], 'WS', 22, 16, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(20.8, ['karto', BODY], 'MS', 30, 20, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(22.03, 'karto', 'MCU', -22, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(24.27, ['karto', FACE], 'MS', 8, 24, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(26.28, FACE, 'CU', 6, 30, 40, {...d(0.1, 0.5, 1.06), blur: 6}),
    K(28.77, ['karto', FACE], 'MS', -12, 20, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(30.2, [BODY, 'prop:trunk'], 'WS', 22, 26, 54, {...pp(0.15, 1.0, 1.03), blur: 6}),
    K(31.34, 'pos:-2.5,2.6,-1.7,1.5', 'MS', -34, 6, 50, {...d(0.15, 0.8, 1.04), blur: 6}),
    K(33.1, 'pos:2.55,2.6,-2.2,1.4', 'MS', 36, 6, 50, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(35.1, [BODY, FEET], 'MS', 24, 18, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(36.21, FEET, 'CU', 30, 24, 40, {...d(0.12, 0.5, 1.06), blur: 6}),
    K(37.55, FACE, 'CU', 2, 30, 40, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(38.8, 'pos:-0.1,0.32,-0.45,0.55', 'MS', 12, 18, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(39.88, EAR, 'CU', 16, 12, 40, {...d(0.15, 0.9, 1.09), blur: 6}),
    K(41.3, FACE, 'CU', 0, 28, 40, {...d(0.1, 0.5, 1.05), blur: 6}),
    K(42.1, GOATEAR, 'MCU', 22, 8, 44, {...d(0.08, 0.3, 1.06), blur: 6}),
    K(43.1, 'jakasetengah', 'MS', 14, 10, 50, {...d(0.08, 0.35, 1.03), blur: 6}),
    K(44.3, 'jakasetengah', 'MCU', -14, 6, 44, {...d(0.1, 0.5, 1.05), blur: 6}),
    K(45.67, 'jakasetengah', 'MS', 22, 12, 52, {...d(0.1, 0.5, 1.03), blur: 6}),
    K(46.94, 'jakasetengah', 'WS', 62, 20, 54, {...pp(0.12, 0.8, 1.02), blur: 6}),
    K(49.5, 'karto', 'MCU', -28, 8, 44, {...wh(1.05)}),
    K(51.53, CHEW, 'MCU', 16, 14, 44, {...wh(1.05)}),
    K(53.4, ['karto', CHEW], 'MS', 24, 16, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(54.5, ['jakasetengah', CHEW], 'MS', 40, 14, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(55.69, CHEW, 'CU', 10, 10, 40, {...d(0.12, 0.5, 1.06), blur: 6}),
    K(57.23, ['karto', 'jakasetengah'], 'MS', 16, 14, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(58.09, 'prop:canopy', 'WS', 32, 4, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(59.34, 'prop:branch', 'MCU', 70, 35, 44, {...wh(1.04)}),
    K(61.1, ['karto', 'jakasetengah'], 'MS', -8, 14, 54, {...d(0.12, 0.5, 1.03), blur: 6}),
    K(61.85, 'prop:roots', 'CU', 12, 34, 40, {...d(0.12, 0.5, 1.06), blur: 6}),
    K(62.84, 'prop:snake', 'CU', -10, 40, 40, {...d(0.1, 0.5, 1.05), blur: 6}),
    K(63.95, ['karto', 'jakasetengah'], 'MS', 22, 14, 54, {...d(0.12, 0.6, 1.03), blur: 6}),
    K(65.47, ['prop:pot', 'pos:-6.0,0.8,-0.55,0.45'], 'MS', 16, 12, 50, {...wh(1.04)}),
    K(66.42, 'jakasetengah', 'MCU', 12, 8, 44, {...wh(1.05)})]},
  {name: 'waspada', why: 'cut (another midday): Jaka with a caping stands guard in the open sun -> his face -> a goat grazing -> he points at his goats, proud -> crane up over him and the beringin', keys: [
    K(R.waspada, ['jakacaping', 'pos:4.6,0.3,3.4,0.4'], 'WS', 18, 22, 54, {push: 1.03}),
    K(69.08, 'jakacaping', 'MCU', -14, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(69.96, 'pos:5.2,0.32,1.8,0.38', 'MCU', 20, 14, 44, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(70.93, 'jakacaping', 'MS', 26, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(72.79, ['jakacaping', 'prop:canopy'], 'WS', 14, 30, 54, {...pp(0.15, 1.0, 1.02), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, an afternoon): Jaka walks his goats past the beringin -> stops, shakes his head at the tree -> his face -> his half sarung, Si Belang behind him chewing the other half', keys: [
    K(R.akhir, 'jakasetengah', 'MS', 30, 12, 50, {push: 1.04}),
    K(76.4, ['jakasetengah', 'pos:-0.5,0.35,1.45,0.4'], 'MS', 30, 14, 52, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(77.63, ['jakasetengah', 'prop:canopy'], 'WS', 12, 8, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(78.76, 'jakasetengah', 'MCU', 16, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(79.75, ['jakasetengah', 'pos:-0.35,0.36,1.45,0.36'], 'MS', 8, 12, 52, {...d(0.12, 0.6, 1.04), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 42.12, a: 0.18, z: 0.01}, {t: 43.1, a: 0.12, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
