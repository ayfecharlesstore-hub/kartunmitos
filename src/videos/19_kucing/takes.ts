// CAMERA - "Jangan Menabrak Kucing". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the west end of the lane) |
// jalan (that afternoon, one take along the lane) | sandal (next morning) | layang (the mango tree) | esteh (Pak Darto's warung) |
// akhir (from then on, an afternoon in the lane) | ikan (every afternoon, at the balai). Inside a take the framing changes every ~2-3 s and
// the camera never stops. The lane runs along x (house fronts at z 0, the opposite row at z 12): cameras stay in the lane (z < 11), wide
// shots look along it (az +-45..70); the cat's bush on the far side is shot from the lane (az 180).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {SEMAK, LAYANG, type V3} from './kucingData';
import {CUR_CAT} from './stage';
export const PROPS: Props = {
  get kucing(): [V3, number] { return [CUR_CAT, 0.22]; },
  semak: [[SEMAK[0], 0.45, SEMAK[2]] as V3, 0.7],
  layang: [LAYANG, 0.3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const CAT = 'prop:kucing';
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Bimo speeding past on his bike, the striped cat leaping from his front tyre with a "MEONG!"', keys: [
    K(R.thumb, ['bimo', CAT, 'pos:14.8,1.42,5.75,0.25'], 'MCU', 14, 4, 40, {sy: -0.42})]},
  {name: 'legenda', why: 'sepia, what old people say: an old man pedals his ontel down the lane -> an old woman wags her finger: "jangan menabrak kucing" -> the tyre brushes a cat, it leaps -> "nanti celaka": a storm cloud over his head', keys: [
    K(R.legenda, ['karyo'], 'WS', 48, 14, 54, {push: 1.04}),
    K(2.09, ['nenek', 'karyo'], 'MS', 25, 22, 52, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(3.1, ['karyo', CAT], 'WS', 12, 18, 54, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(4.4, ['karyo', 'pos:-17.6,2.15,6.15,0.45'], 'MS', 4, 12, 50, {...d(0.12, 0.6, 1.03), blur: 6})]},
  {name: 'jalan', why: 'cut (that afternoon, the lane): Bimo speeds in past the kids -> tracking him -> past Bu Narti -> "ngebut sekali" -> Kakek on the balai -> Kakek warns -> both (Bimo circling) -> Kakek points -> Bimo grins -> laughs -> both -> Kakek shakes his head -> the cat by the notice board -> it crosses, Bimo coming fast behind -> the tyre at its tail -> the cat leaps -> Bimo wobbles -> it runs into the bushes -> peeks out unhurt', keys: [
    K(R.jalan, 'bimo', 'WS', 38, 14, 54, {push: 1.03}),
    K(7.54, 'bimo', 'MS', 12, 8, 50, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(8.6, 'bimo', 'MS', 42, 10, 50, {...d(0.12, 0.6, 1.03), blur: 6}),
    K(9.86, 'bimo', 'MCU', -14, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(10.9, 'kakek', 'MS', 8, 12, 50, {...wh(1.04)}),
    K(11.24, 'kakek', 'MCU', -10, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(12.63, 'kakek', 'MS', 10, 28, 50, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(14.74, 'kakek', 'MCU', -14, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(16.6, 'bimo', 'MCU', 20, 10, 44, {...wh(1.04)}),
    K(18.78, 'bimo', 'MCU', -12, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(20.44, ['bimo', 'kakek'], 'MS', 24, 22, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(22.1, 'kakek', 'MS', 6, 10, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(23.38, CAT, 'MCU', 6, 10, 44, {...wh(1.04)}),
    K(24.53, CAT, 'MS', -65, 6, 50, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(26.77, [CAT, 'bimo'], 'MS', -24, 12, 50, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(27.8, CAT, 'MCU', 8, 8, 44, {...wh(1.05)}),
    K(28.6, 'bimo', 'MCU', 24, 10, 44, {...wh(1.04)}),
    K(29.14, CAT, 'MS', 6, 10, 50, {...wh(1.03)}),
    K(30.08, CAT, 'MS', 182, 10, 50, {...pp(0.12, 0.6, 1.03), blur: 6}),
    K(31.56, CAT, 'MS', 180, 12, 50, {...d(0.12, 0.6, 1.06), blur: 6}),
    K(32.5, 'bimo', 'MS', 30, 12, 50, {...d(0.12, 0.6, 1.03), blur: 6})]},
  {name: 'sandal', why: 'cut (next morning, the lane): Bimo walks along -> the cat watching from the fence gap -> the cat -> snap, the strap breaks -> he hops on one foot', keys: [
    K(R.sandal, 'bimo', 'MS', 44, 10, 50, {push: 1.04}),
    K(34.55, 'bimo', 'MS', 40, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(35.5, CAT, 'MCU', 4, 8, 44, {...wh(1.05)}),
    K(36.5, 'bimo', 'MS', 8, 10, 50, {...wh(1.03)}),
    K(37.3, 'bimo', 'MCU', -10, 8, 44, {...d(0.1, 0.5, 1.05), blur: 6})]},
  {name: 'layang', why: 'cut (that afternoon, by the mango tree): the kite stuck high in the tree, Bimo tugging below -> the cat watching', keys: [
    K(R.layang, 'prop:layang', 'MS', 24, 4, 50, {push: 1.05}),
    K(38.75, ['bimo', 'prop:layang'], 'WS', 30, 6, 54, {...d(0.12, 0.5, 1.03), blur: 6}),
    K(39.5, CAT, 'MCU', -8, 8, 44, {...wh(1.05)})]},
  {name: 'esteh', why: 'cut (Pak Darto\'s warung): Bimo hurries up sucking his es teh -> it spills on his shorts -> Darto laughs -> "Tolong, Kek!" -> Bimo -> Kakek laughs -> both -> Bimo sheepish -> Kakek explains -> both -> Bimo -> Kakek points at the cat -> the cat licking its paw -> Bimo -> all', keys: [
    K(R.esteh, 'bimo', 'MS', 32, 10, 50, {push: 1.04}),
    K(40.62, 'bimo', 'MS', 6, 12, 50, {...d(0.1, 0.45, 1.04), blur: 6}),
    K(41.4, ['bimo', 'darto'], 'MS', -14, 12, 54, {...d(0.12, 0.6, 1.03), blur: 6}),
    K(42.15, ['bimo', 'kakek'], 'MS', 18, 12, 54, {...wh(1.03)}),
    K(43.3, 'bimo', 'MCU', -14, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(45.46, 'kakek', 'MCU', 12, 8, 44, {...wh(1.05)}),
    K(47.67, ['kakek', 'bimo'], 'MS', -22, 14, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(50.06, 'bimo', 'MCU', 14, 8, 44, {...wh(1.04)}),
    K(51.5, 'kakek', 'MCU', -10, 8, 44, {...wh(1.05)}),
    K(53.35, 'kakek', 'MCU', 14, 10, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(54.69, ['kakek', 'bimo'], 'MS', 28, 14, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(56.3, 'bimo', 'MCU', -14, 8, 44, {...wh(1.04)}),
    K(58.06, ['kakek', CAT], 'MS', 26, 12, 54, {...wh(1.03)}),
    K(59.08, CAT, 'MCU', 8, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(59.93, 'bimo', 'MCU', -10, 8, 44, {...wh(1.04)}),
    K(61.0, ['bimo', 'kakek', CAT], 'WS', 14, 18, 54, {...pp(0.15, 0.8, 1.03), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, an afternoon in the lane): Bimo rides slowly -> waves to Kakek -> the cat about to cross -> he stops, lets it pass -> Bimo smiles -> Kakek proud -> he rides on slowly -> the lane', keys: [
    K(R.akhir, 'bimo', 'WS', -55, 16, 54, {push: 1.03}),
    K(63.76, ['bimo', 'kakek'], 'MS', 14, 20, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(64.73, CAT, 'MCU', -16, 10, 44, {...wh(1.04)}),
    K(65.71, ['bimo', CAT], 'MS', 2, 12, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(66.9, 'bimo', 'MCU', -14, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(67.86, 'kakek', 'MCU', 10, 8, 44, {...wh(1.04)}),
    K(69.24, 'bimo', 'MS', 18, 12, 50, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(70.6, 'bimo', 'MS', -48, 14, 52, {...d(0.15, 0.8, 1.03), blur: 6}),
    K(71.95, 'bimo', 'WS', 8, 18, 54, {...pp(0.15, 0.9, 1.02), blur: 6})]},
  {name: 'ikan', why: 'cut (every afternoon, the balai): Bimo holds out the ikan asin to the cat -> the cat eating, hearts -> Kakek laughs -> all', keys: [
    K(R.ikan, ['bimo', CAT], 'MS', 4, 14, 52, {push: 1.04}),
    K(74.25, ['bimo', CAT], 'MCU', 22, 22, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(75.34, [CAT, 'bimo'], 'MS', 70, 14, 50, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(76.2, ['bimo', 'kakek', CAT], 'WS', 10, 16, 54, {...pp(0.15, 0.8, 1.02), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 27.82, a: 0.12, z: 0.0}, {t: 28.6, a: 0.08, z: 0.0}, {t: 36.56, a: 0.1, z: 0.0}, {t: 40.64, a: 0.1, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
