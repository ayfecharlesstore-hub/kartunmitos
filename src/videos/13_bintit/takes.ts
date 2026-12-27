// CAMERA - "Jangan Mengintip Orang Mandi". Cut ONLY when time / place changes: thumb (frame 0) | pagi (one school morning in Tono's
// house) | besok (next morning, same room) | puskesmas (Bu Bidan's room) | kelereng (the afternoon before, the kampung yard) | akhir
// (a later morning, the house). Inside a take the framing changes every ~2-3 s and the camera never stops. The bathroom door, the
// padasan and the dapur curtain are in the back wall (z = Z0), so the camera mostly stands on the +z side (az -30..40) looking at them.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {Z0, KM_X, KEYHOLE, CLOCK, DAPUR, PADASAN, POSTER, RING, TONO_STOOL, type V3} from './bintitData';
export const PROPS: Props = {
  pintu: [[KM_X, 1.05, Z0 + 0.05], [0.55, 1.0, 0.3]],
  lubang: [[KEYHOLE[0], KEYHOLE[1], KEYHOLE[2] + 0.02], 0.12],
  jam: [CLOCK as V3, 0.28],
  dapur: [[(DAPUR.x0 + DAPUR.x1) / 2, 1.0, Z0 + 0.05], [0.5, 1.0, 0.3]],
  padasan: [[PADASAN[0], 0.75, PADASAN[2] + 0.35], 0.4],
  poster: [POSTER as V3, [0.4, 0.5, 0.1]],
  tangan: [[TONO_STOOL[0], 0.48, TONO_STOOL[2] + 0.2], 0.25],
  ring: [[RING[0], 0.1, RING[2]], 0.5],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Tono by the steaming bathroom door, his eye swollen red, Ibu behind him pointing and shouting', keys: [
    K(R.thumb, 'tono', 'MCU', 18, 4, 46, {sy: -0.42})]},
  {name: 'pagi', why: 'one school morning in Tono\'s house: the steaming bathroom door + its keyhole -> Nenek at the table, "kata orang tua dulu", taps her eyelid -> Tono through the dapur curtain in his uniform -> to the door, points -> the clock -> bangs on the door, shouting -> listens -> curious -> tiptoes, bends to the keyhole -> Ibu right behind him, "Tonooo!" -> the scolding -> Tono grins, excuses -> the door opens: Mas Bayu with his towel, a huge yawn -> everyone', keys: [
    K(R.pagi, 'prop:pintu', 'MCU', 10, 8, 46, {push: 1.04}),
    K(2.0, 'prop:lubang', 'CU', 18, 6, 44, d(0.15, 0.9, 1.05)),
    K(5.56, 'nenek', 'MS', -22, 10, 52, pp(0.15, 0.9)),
    K(7.44, 'nenek', 'MCU', 8, 6, 44, d(0.15, 0.7, 1.05)),
    K(9.82, 'nenek', 'MCU', -18, 4, 42, d(0.15, 0.6, 1.04)),
    K(11.5, 'prop:dapur', 'MS', -40, 8, 56, d(0.15, 0.6, 1.03)),
    K(12.8, 'tono', 'MS', -45, 6, 50, d()),
    K(13.94, ['tono', 'prop:pintu'], 'MS', 12, 10, 60, pp(0.15, 0.9)),
    K(15.36, 'tono', 'MCU', 35, 6, 44, d(0.15, 0.6, 1.05)),
    K(16.6, ['prop:jam', 'tono'], 'MS', 10, 4, 58, pp(0.15, 0.9)),
    K(17.64, ['tono', 'prop:pintu'], 'MS', 24, 8, 58, wh(1.04)),
    K(18.92, 'tono', 'MCU', 40, 4, 44, d(0.15, 0.6, 1.05)),
    K(20.38, 'prop:pintu', 'MCU', -12, 6, 46, d()),
    K(22.36, 'prop:pintu', 'MS', 8, 14, 56, pp(0.15, 0.9)),
    K(24.36, 'tono', 'MCU', 25, 6, 44, d(0.15, 0.6, 1.05)),
    K(25.42, ['tono', 'prop:pintu'], 'MS', -50, 8, 58, d(0.15, 0.8, 1.03)),
    K(26.4, 'tono', 'MCU', -65, 3, 44, d(0.15, 0.7, 1.05)),
    K(27.9, ['tono', 'ibu2'], 'MS', 0, 8, 58, wh(1.05)),
    K(28.88, 'ibu2', 'MCU', -15, 4, 44, d(0.15, 0.6, 1.05)),
    K(30.56, 'ibu2', 'MCU', -15, 6, 44, d()),
    K(32.86, 'tono', 'MCU', -25, 4, 42, d(0.15, 0.6, 1.05)),
    K(33.92, ['tono', 'ibu2'], 'MS', 5, 8, 58, pp(0.15, 0.9)),
    K(36.42, ['prop:pintu', 'tono'], 'MS', -10, 8, 58, d(0.15, 0.6, 1.03)),
    K(37.38, 'bayu', 'MS', 10, 6, 50, d()),
    K(38.58, 'bayu', 'MCU', -15, 4, 44, d(0.15, 0.6, 1.05)),
    K(39.4, ['bayu', 'tono', 'ibu2'], 'MS', 10, 10, 64, pp(0.15, 0.9))]},
  {name: 'besok', why: 'cut (next morning, same room): Tono rubbing his eye -> close: the swollen lid -> the red bintil -> Ibu: "Tuh kan! Bintitan!"', keys: [
    K(R.besok, 'tono', 'MS', 10, 6, 50, {push: 1.04}),
    K(41.86, 'tono', 'CU', 5, 2, 42, d(0.15, 0.8, 1.05)),
    K(43.48, 'tono', 'MCU', -12, 0, 42, d(0.15, 0.6, 1.04)),
    K(44.98, ['ibu2', 'tono'], 'MS', 15, 8, 56, wh(1.04)),
    K(45.9, 'ibu2', 'MCU', 22, 4, 44, d(0.15, 0.6, 1.04))]},
  {name: 'puskesmas', why: 'cut (the puskesmas): Tono on the stool, Ibu, Bu Bidan -> "bukan karena mengintip" -> the hand-washing poster -> germs on Tono\'s hands -> Bu Bidan mimes rubbing the eye', keys: [
    K(R.puskesmas, ['tono', 'bidan', 'ibu2'], 'MS', 0, 10, 62, {push: 1.04}),
    K(48.7, 'bidan', 'MCU', -15, 4, 44, d(0.15, 0.6, 1.05)),
    K(50.4, ['bidan', 'prop:poster'], 'MS', 10, 6, 58, pp(0.15, 0.9)),
    K(51.26, 'prop:tangan', 'MCU', 10, 20, 46, d(0.15, 0.7, 1.05)),
    K(53.3, 'bidan', 'MCU', -20, 4, 44, d(0.15, 0.6, 1.04))]},
  {name: 'kelereng', why: 'cut (the afternoon before, the kampung yard): the ring of marbles from above -> Tono shoots -> the kids cheer -> Tono stands and rubs his eye with the dirty hand -> germs at his eye', keys: [
    K(R.kelereng, 'prop:ring', 'MS', -20, 50, 55, {push: 1.04}),
    K(56.06, 'prop:ring', 'MCU', -25, 35, 46, d(0.15, 0.6, 1.05)),
    K(56.84, ['tono', 'joko'], 'MS', 10, 10, 56, pp(0.15, 0.8)),
    K(57.6, 'tono', 'MCU', 5, 2, 44, d(0.15, 0.6, 1.05)),
    K(59.2, 'tono', 'CU', -10, 0, 40, d(0.15, 0.6, 1.04))]},
  {name: 'akhir', why: 'cut (a later morning, the house): Tono waits his turn by the steaming door - no peeking, waves "no" -> to the padasan, washes his hands with soap -> grins at us -> washes again -> the door opens: Mas Bayu, yawning', keys: [
    K(R.akhir, ['tono', 'prop:pintu'], 'MS', 15, 8, 56, {push: 1.04}),
    K(62.54, 'tono', 'MCU', 25, 4, 44, d(0.15, 0.6, 1.05)),
    K(64.52, ['tono', 'prop:padasan'], 'MS', 5, 10, 58, pp(0.15, 0.9)),
    K(65.32, 'prop:padasan', 'MCU', -10, 18, 46, d(0.15, 0.6, 1.05)),
    K(66.22, 'tono', 'MCU', -15, 4, 44, d()),
    K(68.02, ['tono', 'prop:pintu'], 'MS', -10, 8, 58, d(0.15, 0.7, 1.03))]},
];
export const KICKS: Kick[] = [{t: 17.9, a: 0.2, z: 0.0}, {t: 27.9, a: 0.25, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
