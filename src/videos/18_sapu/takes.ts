// CAMERA - "Kalau Menyapu Tidak Bersih". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | ruang (that afternoon,
// one take) | kamar (that night) | mimpi (the dream wedding) | bangun (the bedroom again, she wakes) | pagi (next morning, one take) |
// akhir (from then on, a golden afternoon). Inside a take the framing changes every ~2-3 s and the camera never stops. Everyone faces
// +z, so cameras stay on the +z side; in the ruang Sinta works by the east wall (afternoon) / the west wall (morning), so the cameras
// lean away from that wall.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {PILE0, PILE1, BUMP, KOLONG, KBED, BRIDE, GROOM, type V3} from './sapuData';
export const PROPS: Props = {
  pile: [[(PILE0[0] + PILE1[0]) / 2, 0.08, PILE0[2]] as V3, 0.45],
  bump: [[BUMP[0], 0.08, BUMP[2]] as V3, 0.3],
  kolong: [[KOLONG[0] + 0.15, 0.25, KOLONG[2]] as V3, 0.4],
  kepala: [[KBED.x0 + 0.32, 0.66, -1.12] as V3, 0.35],
  tidur: [[KBED.x0 + 0.8, 0.7, -1.12] as V3, [0.75, 0.3, 0.4] as V3],
  pelaminan: [[(BRIDE[0] + GROOM[0]) / 2, 1.2, -0.7] as V3, [1.4, 1.0, 0.6] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Sinta with the broom, shocked, the dust bump under the tikar; the bearded groom grinning behind her', keys: [
    K(R.thumb, ['sinta', 'pengantin'], 'MCU', -16, 10, 44, {sy: -0.3})]},
  {name: 'legenda', why: 'sepia, what old people say: a girl sweeps the dust under the tikar -> an old woman warns from the kitchen door: "kalau menyapu tidak bersih" -> the girl -> a bearded groom pops up beside her: "nanti suaminya brewokan" -> he laughs, she is horrified', keys: [
    K(R.legenda, ['gadis', 'prop:pile'], 'MS', -22, 18, 50, {push: 1.04}),
    K(2.2, ['nenek', 'gadis'], 'MS', -30, 12, 50, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(3.4, 'gadis', 'MCU', -12, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(4.5, ['pengantin', 'gadis'], 'MS', -10, 10, 50, {...wh(1.04)}),
    K(5.9, 'pengantin', 'MCU', -8, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6})]},
  {name: 'ruang', why: 'cut (that afternoon, the living room): Sinta sweeping lazily -> the room -> Sinta -> in a hurry -> the dust pushed under the tikar -> the bump -> Ibu comes in from the kitchen -> warns -> Sinta -> Ibu -> Sinta laughs it off -> both', keys: [
    K(R.ruang, 'sinta', 'MS', -20, 14, 50, {push: 1.03}),
    K(9.15, ['sinta', 'prop:pile'], 'MS', -30, 22, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(10.6, 'sinta', 'MCU', -12, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(11.62, ['sinta', 'prop:pile'], 'MS', -6, 16, 50, {...d(0.12, 0.5, 1.04), blur: 6}),
    K(14.1, ['prop:pile', 'prop:bump'], 'MCU', -18, 34, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(16.0, 'sinta', 'MCU', -8, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(16.8, ['sinta', 'ibusinta'], 'MS', -24, 14, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(18.47, 'ibusinta', 'MCU', -32, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(20.45, ['ibusinta', 'prop:bump'], 'MS', -30, 20, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(23.1, 'sinta', 'MCU', -10, 8, 44, {...wh(1.05)}),
    K(25.2, ['sinta', 'ibusinta'], 'MS', -18, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(26.6, 'ibusinta', 'MCU', -22, 8, 44, {...d(0.12, 0.5, 1.04), blur: 6})]},
  {name: 'kamar', why: 'cut (that night, Sinta\'s bedroom): asleep in bed, humming -> her sleeping face -> "Sinta bermimpi", the pink dream glow grows', keys: [
    K(R.kamar, ['prop:tidur'], 'MS', 4, 18, 50, {push: 1.03}),
    K(29.0, 'prop:tidur', 'MS', -12, 20, 50, {...d(0.15, 0.8, 1.04), blur: 6}),
    K(30.6, 'prop:kepala', 'MCU', 6, 14, 44, {...d(0.15, 0.8, 1.06), blur: 6})]},
  {name: 'mimpi', why: 'cut (the dream): the wedding -> the shy bride -> the groom (his back) -> he turns round: a beard to his belly -> the bride horrified -> the beard -> "Tidak!" -> both', keys: [
    K(R.mimpi, ['prop:pelaminan'], 'WS', 4, 14, 54, {push: 1.03}),
    K(32.2, 'sintakebaya', 'MCU', -10, 8, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(33.1, ['pengantin', 'sintakebaya'], 'MS', 14, 10, 50, {...wh(1.03)}),
    K(34.4, 'pengantin', 'MS', 10, 6, 50, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(35.9, 'sintakebaya', 'MCU', -12, 8, 44, {...wh(1.05)}),
    K(37.6, ['sintakebaya', 'pengantin'], 'MS', -4, 10, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(39.0, 'sintakebaya', 'MCU', -6, 6, 44, {...d(0.1, 0.4, 1.05), blur: 6})]},
  {name: 'bangun', why: 'cut (the bedroom again): she jolts up -> sits on the edge of the bed -> grabs the broom', keys: [
    K(R.bangun, ['prop:tidur'], 'MS', 8, 20, 50, {push: 1.03}),
    K(40.8, 'sintapj', 'MS', -6, 10, 50, {...d(0.1, 0.4, 1.04), blur: 6}),
    K(41.9, 'sintapj', 'MCU', 10, 8, 44, {...d(0.12, 0.5, 1.05), blur: 6})]},
  {name: 'pagi', why: 'cut (next morning, the living room): Sinta sweeping under the lemari -> the kolong, dust puffs -> Ibu amazed -> Bapak comes out of his room -> strokes his beard -> laughs, praises -> Sinta looks at Ibu -> Ibu shy -> "Dulu Ibu juga malas menyapu" -> Sinta -> Ibu explains -> the dust cloud -> Bapak coughs, sneezes -> Ibu -> Sinta -> the family', keys: [
    K(R.pagi, 'sinta', 'MS', 24, 14, 50, {push: 1.03}),
    K(44.4, ['sinta', 'prop:kolong'], 'MS', 30, 22, 50, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(45.6, 'prop:kolong', 'MCU', 50, 24, 44, {...d(0.12, 0.6, 1.05), blur: 6}),
    K(47.7, 'ibusinta', 'MCU', -10, 8, 44, {...wh(1.04)}),
    K(49.84, ['ibusinta', 'sinta'], 'MS', 16, 14, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(51.27, 'bapaksinta', 'MS', 10, 10, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(52.6, 'bapaksinta', 'MCU', 14, 6, 44, {...d(0.12, 0.5, 1.05), blur: 6}),
    K(54.63, ['bapaksinta', 'sinta'], 'MS', 24, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(56.2, 'bapaksinta', 'MCU', 6, 8, 44, {...d(0.12, 0.5, 1.04), blur: 6}),
    K(58.08, 'sinta', 'MCU', 26, 8, 44, {...wh(1.04)}),
    K(59.6, 'ibusinta', 'MCU', -8, 8, 44, {...wh(1.05)}),
    K(62.69, ['ibusinta', 'bapaksinta'], 'MS', 8, 12, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(64.4, 'sinta', 'MCU', 28, 8, 44, {...wh(1.04)}),
    K(66.45, 'ibusinta', 'MCU', 4, 8, 44, {...wh(1.04)}),
    K(69.4, ['sinta', 'bapaksinta'], 'MS', 30, 14, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(71.0, 'bapaksinta', 'MCU', 12, 8, 44, {...d(0.1, 0.4, 1.05), blur: 6}),
    K(72.25, 'ibusinta', 'MCU', -6, 8, 44, {...wh(1.04)}),
    K(74.13, ['sinta', 'ibusinta'], 'MS', 22, 16, 54, {...d(0.15, 0.8, 1.03), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, a golden afternoon): Sinta sweeping -> Ibu and Bapak watching -> Sinta -> she folds back the tikar -> sweeps under it -> the dust out -> the family laughs', keys: [
    K(R.akhir, 'sinta', 'MS', -20, 14, 50, {push: 1.03}),
    K(78.4, ['ibusinta', 'bapaksinta'], 'MS', 70, 12, 50, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(80.7, 'sinta', 'MCU', -12, 8, 44, {...pp(0.15, 0.9, 1.05), blur: 6}),
    K(83.2, 'sinta', 'MS', -26, 16, 50, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(86.4, ['sinta', 'prop:bump'], 'MS', -14, 24, 50, {...d(0.12, 0.6, 1.04), blur: 6}),
    K(88.1, ['bapaksinta', 'ibusinta'], 'MS', 70, 12, 50, {...pp(0.15, 0.8, 1.03), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 33.25, a: 0.12, z: 0.0}, {t: 40.55, a: 0.14, z: 0.0}, {t: 71.4, a: 0.16, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
