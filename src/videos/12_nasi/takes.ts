// CAMERA - "Makan Harus Habis". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the dapur) | siang (lunch) |
// kamar (that night, Raka's bed) | dapur (the dark kitchen, the lamp, Kak Sari) | sawah (Pak Tani under sun and rain) | dapur2 (the
// lesson) | akhir (the next lunch, the clean plate). Inside a take the framing changes every ~2-3 s and the camera never stops.
// The family sits on the back side of the table facing +z, so faces are shot from the front (az -30..45, the camera in the open half
// of the room between the table and the front wall); Nenek at the west end is shot from az 30-45. At night Raka stands in the east
// doorway: he is shot from inside the kitchen (az -60..-110, the camera west of him, the table behind the camera).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {PLATE_RAKA, PLATE_SARI, PLATE_LEG, SAYUR, TEMPE, SAMBAL, SWITCH, X1, DOOR, TOP, type V3} from './nasiData';
export const PROPS: Props = {
  prak: [[PLATE_RAKA[0], TOP + 0.04, PLATE_RAKA[2]], 0.15],
  sisa: [[PLATE_SARI[0], TOP + 0.04, PLATE_SARI[2]], 0.15],
  leg: [[PLATE_LEG[0], TOP + 0.06, PLATE_LEG[2]], 0.16],
  food: [[(SAYUR[0] + TEMPE[0] + SAMBAL[0]) / 3, TOP + 0.05, (SAYUR[2] + TEMPE[2] + SAMBAL[2]) / 3], 0.35],
  tempe: [[TEMPE[0], TOP + 0.03, TEMPE[2]], 0.13],
  sambal: [[SAMBAL[0], TOP + 0.04, SAMBAL[2]], 0.12],
  saklar: [SWITCH as V3, 0.12],
  pintu: [[X1 - 0.3, 1.0, (DOOR.z0 + DOOR.z1) / 2], [0.7, 1.0, 0.8]],
  tisu: [[0.62, TOP + 0.4, -1.0], 0.4],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Raka covering his ears in shock, his rice crying big tears on the plate, Nenek pointing', keys: [
    K(R.thumb, ['prop:prak', 'raka'], 'MS', 0, 26, 42, {sy: -0.22})]},
  {name: 'legenda', why: 'sepia, what old people say: Nenek behind the table, "kata orang tua dulu" -> she points at the rice left on the plate, "makan harus habis" -> the rice cries', keys: [
    K(R.legenda, 'ijah', 'MS', 8, 10, 50, {push: 1.05}),
    K(1.91, ['prop:leg', 'ijah'], 'MS', -12, 24, 58, d(0.15, 0.8, 1.03)),
    K(3.54, 'prop:leg', 'CU', 6, 24, 40, d(0.15, 0.8, 1.06))]},
  {name: 'siang', why: 'lunch in the dapur: the three at the table -> Raka eats -> Nenek -> Kak Sari -> crane over the food (sayur asem, tempe, sambal) -> Raka eats only tempe -> stirs the rice -> pushes it to the rim -> Nenek shakes her head -> "Habiskan, Raka" -> Raka laughs: "Mana ada nasi bisa nangis"', keys: [
    K(R.siang, ['raka', 'kaksari', 'ijah'], 'MS', 22, 16, 64, {push: 1.03}),
    K(6.56, 'raka', 'MCU', 8, 10, 44, d(0.15, 0.7, 1.05)),
    K(7.16, 'ijah', 'MCU', 42, 8, 44, d()),
    K(8.06, 'kaksari', 'MCU', -10, 10, 44, d()),
    K(8.61, 'prop:food', 'MS', 4, 44, 48, pp(0.15, 0.9)),
    K(9.72, 'prop:tempe', 'MCU', -12, 40, 42, d(0.1, 0.6, 1.03)),
    K(10.64, 'prop:sambal', 'MCU', 14, 38, 42, d(0.1, 0.6, 1.03)),
    K(11.46, 'raka', 'MCU', 2, 8, 44, pp(0.15, 0.8, 1.05)),
    K(13.11, ['raka', 'prop:prak'], 'MS', 16, 24, 50, d()),
    K(14.17, 'prop:prak', 'CU', 8, 42, 38, d(0.15, 0.6, 1.05)),
    K(15.79, 'ijah', 'MCU', 40, 8, 44, pp(0.15, 0.8, 1.04)),
    K(17.04, 'ijah', 'MCU', 30, 6, 42, d(0.15, 0.6, 1.05)),
    K(18.22, ['ijah', 'raka'], 'MS', 32, 12, 58, d()),
    K(19.96, 'raka', 'MCU', -8, 6, 42, wh(1.05)),
    K(20.73, ['raka', 'kaksari'], 'MS', -14, 10, 56, d()),
    K(21.69, 'raka', 'MCU', 4, 6, 42, d(0.1, 0.5, 1.05))]},
  {name: 'kamar', why: 'cut (that night, Raka\'s bed): asleep under the blanket -> wakes up, sits up, thirsty', keys: [
    K(R.kamar, 'raka', 'MCU', 12, 26, 46, {push: 1.04}),
    K(23.25, 'raka', 'MS', -18, 24, 50, d(0.15, 0.7, 1.04))]},
  {name: 'dapur', why: 'cut (night, the dark kitchen): Raka in the doorway hears "hiks... hiks..." -> trembles -> "Nasi... kamu nangis, ya?" -> runs out for Nenek -> Nenek at the switch, the lamp comes on -> Kak Sari crying at a drama on her phone -> the leftover rice -> "Raka! Ngagetin aja!" -> Raka scratches his head -> Kak Sari laughs, tissues fly -> Nenek strokes Raka\'s head -> "Nasi itu tidak menangis, Nak."', keys: [
    K(R.dapur, 'raka', 'MS', -82, 8, 52, {push: 1.04}),
    K(25.46, 'raka', 'MCU', -68, 6, 44, d(0.15, 0.7, 1.05)),
    K(26.54, 'raka', 'CU', -95, 4, 40, d(0.15, 0.7, 1.05)),
    K(28.26, 'prop:pintu', 'MS', -95, 8, 62, d(0.1, 0.5, 1.02)),
    K(29.6, 'prop:pintu', 'MS', -78, 10, 64, d(0.15, 0.7, 1.02)),
    K(30.27, ['ijah', 'prop:saklar'], 'MS', -112, 12, 62, d(0.15, 0.6, 1.03)),
    K(31.52, 'kaksari', 'MCU', 6, 8, 44, wh(1.05)),
    K(33.05, ['kaksari', 'prop:sisa'], 'MS', -18, 16, 52, d()),
    K(34.77, 'prop:sisa', 'CU', -18, 36, 40, d(0.15, 0.6, 1.05)),
    K(36.4, 'kaksari', 'MCU', -24, 6, 44, d(0.1, 0.4, 1.06)),
    K(38.22, 'raka', 'MCU', 20, 8, 44, pp(0.15, 0.8)),
    K(39.39, ['kaksari', 'raka'], 'MS', 14, 14, 60, d()),
    K(40.73, ['kaksari', 'prop:tisu'], 'MS', 0, 18, 58, d()),
    K(41.92, ['ijah', 'raka'], 'MS', 8, 10, 54, pp(0.15, 0.8)),
    K(43.44, 'ijah', 'MCU', 22, 6, 44, d(0.15, 0.6, 1.05))]},
  {name: 'sawah', why: 'cut (Nenek\'s words: the rice field): Pak Tani bent over planting seedlings under the hot sun, months of work -> a wide look: the rain comes down on him', keys: [
    K(R.sawah, 'paktani', 'MS', 182, 24, 52, {push: 1.04}),
    K(46.86, 'paktani', 'MCU', 160, 24, 44, d(0.15, 0.7, 1.05)),
    K(47.79, ['paktani', 'kakek'], 'WS', 200, 22, 60, pp(0.15, 0.8))]},
  {name: 'dapur2', why: 'cut back (the lit kitchen): Nenek points at the leftover rice, "sayang kalau dibuang" -> Raka thinks: maybe just a myth -> Nenek: there is truth in it -> the three -> Raka proud', keys: [
    K(R.dapur2, ['ijah', 'prop:sisa'], 'MS', 22, 14, 58, {push: 1.04}),
    K(50.26, 'raka', 'MCU', 16, 6, 44, d(0.15, 0.6, 1.05)),
    K(51.74, ['ijah', 'raka'], 'MS', 12, 10, 56, pp(0.15, 0.8)),
    K(53.96, ['raka', 'kaksari', 'ijah'], 'MS', 18, 14, 62, d()),
    K(55.28, 'raka', 'MCU', 24, 6, 44, d(0.15, 0.6, 1.05))]},
  {name: 'akhir', why: 'cut (another lunch): the three at the table -> Raka\'s plate empties -> Raka eating slowly -> the last grain -> Raka proud of the clean plate', keys: [
    K(R.akhir, ['raka', 'ijah', 'kaksari'], 'MS', 16, 16, 62, {push: 1.03}),
    K(57.15, 'prop:prak', 'CU', 4, 42, 38, d(0.15, 0.6, 1.05)),
    K(58.81, 'raka', 'MCU', 0, 8, 44, pp(0.15, 0.7, 1.05)),
    K(59.45, 'prop:prak', 'CU', 0, 46, 36, d(0.1, 0.4, 1.06)),
    K(60.14, 'raka', 'MCU', 10, 6, 44, d(0.1, 0.4, 1.05))]},
];
export const KICKS: Kick[] = [{t: 30.5, a: 0.15, z: 0.0}, {t: 36.4, a: 0.2, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
