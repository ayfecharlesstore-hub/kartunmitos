// CAMERA - "Jangan Tidur Saat Matahari Terbenam". Cut ONLY when time changes: thumb | sore (late afternoon) | senja (the sky goes
// dark, a time-lapse) | malam (after magrib) | nanti (a little later, the explainer). All in Dimas' ruang tamu (10_bantal's room);
// the window + TV are in the back wall (camera on the +z side, az -30..30), the door to the teras is in the east wall (az -60..-90 looks at it).
// Lying Dimas is framed by 'prop:kepala' (the framer boxes an upright person).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {SOFA, WIN, Z0, DOOR_IN, TERAS, LIE_P, LIE_Y, BOARD, type V3} from './linglungData';
export const PROPS: Props = {
  pintu: [[DOOR_IN[0] + 0.4, 1.05, DOOR_IN[2]], [0.3, 1.0, 0.5]],
  jendela: [[(WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, Z0 + 0.05], [0.6, 0.55, 0.2]],
  sofa: [[SOFA.x, 0.6, SOFA.z], [0.9, 0.45, 0.35]],
  kepala: [[LIE_P[0] - 0.65, LIE_Y + 0.1, LIE_P[2]], 0.3],
  papan: [BOARD as V3, [0.6, 0.6, 0.1]],
  teras: [[TERAS[0] + 0.4, 1.0, TERAS[2]], [0.5, 1.0, 0.5]],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: the sun setting in the window behind; Dimas just woken on the sofa, dazed, rubbing his eye, stars round his head', keys: [
    K(R.thumb, 'dimaslg', 'MS', -90, 0, 36, {sy: -0.62})]},
  {name: 'sore', why: 'late afternoon in the ruang tamu: Nenek "kata orang tua dulu" by the orange window -> Dimas in from football with the ball, drops it, tired -> lies down on the long sofa -> heavy eyes -> Nenek wags her finger -> "sebentar saja, Nek" -> asleep', keys: [
    K(R.sore, 'nenek', 'MS', 165, 8, 52, {push: 1.04}),
    K(4.86, 'nenek', 'MCU', 190, 4, 44, d(0.15, 0.7, 1.05)),
    K(9.78, 'nenek', 'MS', 145, 8, 54, pp(0.15, 0.9)),
    K(12.3, 'prop:pintu', 'MS', -80, 6, 56, d(0.15, 0.7, 1.03)),
    K(13.7, 'dimaslg', 'MS', -70, 6, 52, d()),
    K(15.3, 'dimaslg', 'MCU', -20, 4, 44, d(0.15, 0.6, 1.05)),
    K(16.56, 'dimaslg', 'MS', 10, 14, 52, d()),
    K(18.06, ['dimaslg', 'prop:sofa'], 'MS', 20, 10, 58, pp(0.15, 0.9)),
    K(20.94, 'prop:kepala', 'MCU', 0, 10, 46, d(0.15, 0.7, 1.05)),
    K(22.94, 'nenek', 'MCU', 200, 4, 44, wh(1.04)),
    K(25.0, 'nenek', 'MS', 170, 6, 50, d(0.15, 1.2, 1.03)),
    K(27.18, 'prop:kepala', 'MCU', 5, 8, 44, d(0.15, 0.7, 1.05)),
    K(29.16, 'prop:sofa', 'MS', 25, 30, 54, pp(0.15, 0.9))]},
  {name: 'senja', why: 'cut (time-lapse): the window and the sleeping Dimas while the sky goes orange then dark -> Ibu switches on the lamp -> the azan, close on the sleeper', keys: [
    K(R.senja, ['prop:jendela', 'prop:kepala'], 'MS', 5, 10, 68, {push: 1.04}),
    K(33.96, 'ibu3', 'MCU', -20, 6, 50, d()),
    K(35.18, 'prop:kepala', 'MCU', 0, 10, 46, d(0.15, 0.8, 1.05))]},
  {name: 'malam', why: 'cut (after magrib): Dimas wakes -> sits up dizzy, stars -> "Waduh! Sudah pagi!" -> poof, uniform -> the bag -> runs to the door -> Ibu: "ini masih malam!" -> Ibu and Nenek laugh -> Dimas stares out into the dark -> Ayah home on the teras', keys: [
    K(R.malam, 'prop:kepala', 'MCU', 0, 6, 46, {push: 1.04}),
    K(37.8, 'dimaslg', 'MCU', 10, 4, 44, d(0.15, 0.6, 1.04)),
    K(39.92, 'dimaslg', 'MCU', -10, 2, 44, d(0.15, 0.6, 1.04)),
    K(41.7, 'dimaslg', 'MS', 15, 6, 54, wh(1.05)),
    K(43.24, 'dimaslg', 'MCU', 25, 4, 44, d()),
    K(46.2, 'dimaslgsd', 'MS', 0, 8, 54, pp(0.15, 0.9)),
    K(47.84, ['dimaslgsd', 'prop:pintu'], 'MS', -95, 8, 62, pp(0.15, 0.9)),
    K(49.06, 'ibu3', 'MS', 20, 6, 50, wh(1.04)),
    K(51.26, 'ibu3', 'MCU', 10, 4, 46, d()),
    K(53.2, 'dimaslgsd', 'MCU', -70, 4, 44, wh(1.04)),
    K(54.56, ['dimaslgsd', 'prop:teras'], 'MS', -90, 8, 58, pp(0.15, 0.9)),
    K(56.44, ['dimaslgsd', 'ayah'], 'MS', -72, 8, 64, d())]},
  {name: 'nanti', why: 'cut (a little later): the family round Dimas, still in uniform -> the board: inersia tidur -> deep sleep -> loading -> linglung -> can\'t sleep at night -> nap right -> Dimas grins', keys: [
    K(R.nanti, ['dimaslgsd', 'ibu3'], 'MS', 10, 10, 66, {push: 1.04}),
    K(60.6, 'prop:papan', 'MS', 0, 4, 52, d()),
    K(62.98, ['dimaslgsd', 'prop:papan'], 'MS', 10, 8, 58, pp(0.15, 0.9)),
    K(64.96, 'prop:papan', 'MS', -10, 4, 58, d()),
    K(67.16, 'prop:papan', 'MS', 10, 4, 58, d()),
    K(69.5, 'dimaslgsd', 'MCU', 15, 4, 44, d()),
    K(71.34, 'prop:papan', 'MS', -5, 4, 58, d()),
    K(73.2, ['ayah', 'prop:papan'], 'MS', 20, 6, 62, pp(0.15, 0.9)),
    K(76.06, 'prop:papan', 'MS', 0, 4, 58, d()),
    K(78.5, 'nenek', 'MCU', 190, 4, 44, d()),
    K(81.16, ['dimaslgsd', 'ibu3'], 'MS', 5, 12, 60, pp(0.15, 0.9))]},
];
export const KICKS: Kick[] = [{t: 41.7, a: 0.2, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
