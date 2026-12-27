// CAMERA - "Jangan Menunjuk Pelangi". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the field) | sawah (that
// afternoon after the rain) | kamar (that night) | pagi (the next morning) | tidur (back to that night: what really happened) | pagi2
// (the morning again) | teras (Pak Karso at Joko's house) | sawah2 (the open field under grey clouds) | teras2 (from then on). Inside a
// take the framing changes every ~2-3 s and the camera never stops. In the field the kids face north (the rainbow): their faces are shot
// from the north (az -40..50), the rainbow from behind them (az ~180). In the bedroom Joko sits facing +z (camera in the open front of
// the room); lying in the flashback he is shot from the east wall (az ~90). At the teras the camera stands in the yard; the rainbow over
// the lane is shown by turning the camera up from Joko (pan).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {KARSO_S, GULING, JEPIT} from './pelangiData';
export const PROPS: Props = {
  cangkul: [[KARSO_S[0] - 0.35, 0.45, KARSO_S[2] + 0.1], 0.4],
  guling: [[GULING.x, GULING.y + 0.05, (GULING.z0 + GULING.z1) / 2], 0.42],
  jepit: [[JEPIT[0], JEPIT[1] + 0.03, JEPIT[2]], 0.14],
  tidur: [[79.45, 0.66, -0.38], 0.55],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const KIDS = ['joko', 'lala', 'rian'];
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Joko grinning, pointing at the rainbow with both hands; Pak Karso behind him wagging his finger', keys: [
    K(R.thumb, 'joko', 'MS', 196, 10, 50, {sy: -0.3})]},
  {name: 'legenda', why: 'sepia, what old people say: a child and an old man on a dike, a rainbow over the field -> the child points up -> the old man shakes his head -> wags his finger: "nanti jarinya bengkok"', keys: [
    K(R.legenda, ['bocah1', 'kakek', 'pos:-6,4,46,1'], 'MS', 196, 6, 54, {push: 1.04}),
    K(2.05, 'bocah1', 'MCU', 28, 24, 44, {...pp(0.15, 0.9, 1.04), blur: 6}),
    K(4.76, 'kakek', 'MCU', -34, 16, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(5.9, ['bocah1', 'kakek'], 'MS', 6, 22, 54, {...d(), blur: 6})]},
  {name: 'sawah', why: 'cut (that afternoon, the field): the drizzle stops, the kids at the foot of the pematang look up -> they run up the dike -> from behind: the rainbow fades in over the field -> Joko amazed -> "Lihat! Itu pelangi!" he points -> pointing high -> Pak Karso hoeing the dike -> the hoe -> he straightens -> "Jangan ditunjuk, Nak" -> Joko smirks -> laughs "Ah, Pak Karso" -> points with both hands -> Pak Karso shakes his head', keys: [
    K(R.sawah, KIDS, 'MS', 8, 14, 52, {push: 1.03}),
    K(9.21, 'joko', 'MCU', 22, 16, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(10.37, KIDS, 'WS', 14, 28, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(12.47, KIDS, 'WS', -20, 28, 54, {...d(0.15, 0.8, 1.03), blur: 6}),
    K(13.6, KIDS, 'WS', 182, 4, 56, {...pp(0.15, 1.0, 1.02), blur: 6}),
    K(16.17, 'joko', 'MCU', 168, 14, 44, {...d(0.15, 0.9, 1.05), blur: 6}),
    K(17.22, 'joko', 'MS', 196, 16, 52, {...d(0.1, 0.5, 1.04), blur: 6}),
    K(18.62, ['joko', 'lala', 'rian'], 'MS', 186, 14, 54, {...d(), blur: 6}),
    K(19.95, 'joko', 'MS', 204, 16, 50, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(21.46, 'karso', 'MS', 200, 18, 50, {...pp(0.15, 0.9, 1.04), blur: 6}),
    K(22.69, ['karso', 'prop:cangkul'], 'MS', -22, 20, 48, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(23.98, ['karso', 'joko'], 'MS', -8, 16, 54, {...d(0.15, 0.7, 1.03), blur: 6}),
    K(25.75, 'karso', 'MCU', -40, 14, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(27.35, 'joko', 'MCU', 46, 16, 44, {...wh(1.05), blur: 6}),
    K(29.2, 'joko', 'MCU', 20, 16, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(31.24, ['joko', 'karso'], 'MS', 2, 14, 54, {...d(), blur: 6}),
    K(33.9, 'joko', 'MS', 30, 18, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(35.37, ['joko', 'karso', 'lala'], 'WS', 14, 28, 54, {...pp(0.15, 1.0, 1.02), blur: 6})]},
  {name: 'kamar', why: 'cut (that night, Joko\'s bed): asleep sitting up -> wakes -> gasps -> stares at his stiff, crooked finger -> cannot straighten it -> "Mak! Jariku bengkok!" -> Mak runs in', keys: [
    K(R.kamar, 'joko', 'MS', 14, 22, 50, {push: 1.04}),
    K(39.03, 'joko', 'MCU', -10, 8, 44, d(0.15, 0.7, 1.05)),
    K(40.05, 'joko', 'CU', 18, 4, 40, d(0.1, 0.4, 1.05)),
    K(40.67, 'arms:joko', 'MCU', 26, 6, 44, d(0.15, 0.6, 1.04)),
    K(42.39, 'joko', 'CU', -14, 4, 40, d(0.15, 0.6, 1.05)),
    K(44.02, 'joko', 'MCU', 8, 6, 44, d(0.1, 0.4, 1.05)),
    K(45.4, ['joko', 'makjoko'], 'MS', -14, 14, 54, pp(0.15, 0.8, 1.03)),
    K(46.9, 'makjoko', 'MCU', -40, 6, 44, d(0.15, 0.6, 1.04))]},
  {name: 'pagi', why: 'cut (the next morning): Joko in bed staring at his finger, sad -> Lala and Rian come in -> they burst out laughing', keys: [
    K(R.pagi, 'joko', 'MS', 10, 14, 50, {push: 1.04}),
    K(49.08, 'joko', 'MS', -20, 18, 52, pp(0.15, 0.8, 1.03)),
    K(50.6, ['lala', 'rian'], 'MS', -24, 10, 52, d(0.15, 0.6, 1.04))]},
  {name: 'tidur', why: 'cut (back to that night): Joko asleep on his side -> hugging the guling tight -> his hand pinned under his hip, pins and needles -> pull back', keys: [
    K(R.tidur, 'prop:tidur', 'MS', 100, 36, 62, {push: 1.04}),
    K(53.73, 'prop:guling', 'MCU', 96, 20, 46, d(0.15, 0.7, 1.05)),
    K(55.67, 'prop:jepit', 'CU', 86, 22, 42, d(0.15, 0.7, 1.06)),
    K(57.43, 'prop:tidur', 'MS', 104, 28, 50, pp(0.15, 0.9, 1.03))]},
  {name: 'pagi2', why: 'cut (the morning again): Lala laughs "Itu kesemutan, Joko!" -> Rian laughing -> Joko scratches his head with the stiff finger -> the finger -> the three', keys: [
    K(R.pagi2, 'lala', 'MCU', -44, 6, 44, {push: 1.04}),
    K(60.53, ['lala', 'rian'], 'MS', -30, 12, 52, d()),
    K(61.84, 'joko', 'MCU', 6, 8, 44, pp(0.15, 0.8, 1.05)),
    K(63.33, 'arms:joko', 'MCU', 24, 10, 44, d(0.15, 0.6, 1.04)),
    K(64.27, ['joko', 'lala', 'rian'], 'MS', 8, 20, 56, d())]},
  {name: 'teras', why: 'cut (Joko\'s house): Pak Karso in the yard smiles -> "Dulu orang tua melarang..." -> Joko listening on the stairs -> the kids', keys: [
    K(R.teras, 'karso', 'MCU', 115, 8, 44, {push: 1.04}),
    K(67.25, ['karso', 'joko'], 'MS', 72, 14, 54, d(0.15, 0.8, 1.03)),
    K(68.8, 'joko', 'MCU', -8, 4, 44, pp(0.15, 0.8, 1.05)),
    K(69.62, ['lala', 'rian', 'karso'], 'MS', 18, 16, 56, d())]},
  {name: 'sawah2', why: 'cut (the open field under grey clouds): the kids small among the plots -> high over the open field -> from behind: lightning strikes the far edge -> Joko covers his ears -> "Mungkin itu cuma mitos" -> they hurry home along the dike -> down the pematang toward the houses -> pull back', keys: [
    K(R.sawah2, KIDS, 'WS', 200, 34, 52, {push: 1.03}),
    K(72.42, 'pos:-11,0.5,40,6', 'WS', 160, 44, 50, pp(0.15, 1.0, 1.02)),
    K(74.3, KIDS, 'WS', 186, 6, 54, pp(0.15, 0.9, 1.02)),
    K(75.63, 'joko', 'MS', 30, 18, 48, d(0.1, 0.4, 1.04)),
    K(77.76, KIDS, 'MS', 28, 16, 54, d()),
    K(79.8, KIDS, 'MS', 140, 20, 54, pp(0.15, 0.9, 1.03)),
    K(82.7, KIDS, 'MS', 130, 26, 54, pp(0.15, 1.0, 1.02)),
    K(84.68, KIDS, 'MS', 150, 24, 54, d()),
    K(86.4, KIDS, 'WS', 170, 34, 54, pp(0.15, 1.0, 1.02))]},
  {name: 'teras2', why: 'cut (from then on, the teras): Joko on the stairs, Mak in the doorway -> the camera turns up to the rainbow over the lane -> Joko waves at it, slowly -> Joko and Mak -> pull back', keys: [
    K(R.teras2, ['joko', 'makjoko'], 'MS', -14, 6, 52, {push: 1.03}),
    K(89.42, 'pos:30.6,3.2,4.5,0.6', 'CU', 180, -22, 62, pp(0.2, 1.1, 1.02)),
    K(91.02, 'joko', 'MCU', 10, 4, 44, pp(0.15, 1.0, 1.04)),
    K(92.54, ['joko', 'makjoko'], 'MS', -12, 10, 54, d()),
    K(93.99, ['joko', 'makjoko'], 'WS', 2, 16, 54, d(0.15, 0.8, 1.02))]},
];
export const KICKS: Kick[] = [{t: 40.05, a: 0.15, z: 0.0}, {t: 74.85, a: 0.25, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 74.83, a: 0.55}, {t: 75.79, a: 0.35}];
