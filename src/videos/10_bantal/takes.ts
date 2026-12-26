// CAMERA - "Jangan Duduk di Atas Bantal". Cut ONLY when time / place changes: thumb (frame 0) | sore (one afternoon in the ruang tamu) |
// malam (that night, Udin's bed) | pagi (next morning, the ruang tamu) | akhir (an evening later, the ruang tamu). Inside a take the
// framing changes every ~2-3 s and the camera never stops. The family watches the TV (they face -z), so faces are shot from the TV side
// (az 150-215, camera between the TV and the people, above the TV cabinet's height); the door to the teras is on the east wall (+x).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {BANTAL_DINGKLIK, BANTAL_KURSI, SCREEN, REMOTE_FLOOR, X1, DOOR, type V3} from './bantalData';
export const PROPS: Props = {
  bantal: [[BANTAL_DINGKLIK[0], BANTAL_DINGKLIK[1] + 0.08, BANTAL_DINGKLIK[2]], 0.35],
  bantal2: [[BANTAL_KURSI[0], BANTAL_KURSI[1] + 0.1, BANTAL_KURSI[2]], 0.5],
  tv: [SCREEN as V3, 0.5],
  remote: [[REMOTE_FLOOR[0], 0.06, REMOTE_FLOOR[2]], 0.18],
  pintu: [[X1 - 0.4, 1.0, (DOOR.z0 + DOOR.z1) / 2], [0.8, 0.9, 0.8]],
  ruang: [[0.4, 0.9, 1.7], [1.8, 0.7, 1.0]],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Udin grinning on the bantal with kerupuk, Nenek pointing and shouting at him', keys: [
    K(R.thumb, ['udinkecil', 'nenek'], 'MS', 192, 6, 50, {sy: -0.3})]},
  {name: 'sore', why: 'one afternoon in the ruang tamu: the bantal on the stool -> Nenek in her armchair, "kata orang tua dulu" -> points at the bantal -> Udin on the bantal munching kerupuk at the cartoon -> the TV -> Nenek: "Udin! Turun!" -> Udin startled, then grins -> "cuma mitos, Nek"', keys: [
    K(R.sore, 'prop:bantal', 'MCU', 205, 22, 44, {push: 1.05}),
    K(2.38, ['prop:bantal', 'nenek'], 'MS', 168, 14, 60, d(0.15, 0.9, 1.03)),
    K(3.52, 'nenek', 'MCU', 165, 8, 44, d(0.15, 0.7, 1.05)),
    K(5.3, 'nenek', 'MS', 195, 10, 52, d()),
    K(7.34, 'nenek', 'MCU', 205, 8, 44, d(0.15, 0.6, 1.04)),
    K(8.44, 'udinkecil', 'MS', 200, 12, 50, pp(0.15, 0.9)),
    K(9.3, 'udinkecil', 'MCU', 185, 8, 44, d(0.15, 0.5, 1.05)),
    K(10.38, 'prop:tv', 'MCU', 25, 4, 48, d(0.1, 0.55, 1.03)),
    K(11.62, 'nenek', 'MCU', 160, 6, 44, wh(1.05)),
    K(12.66, ['nenek', 'udinkecil'], 'MS', 175, 14, 64, d(0.15, 0.7, 1.03)),
    K(13.52, 'udinkecil', 'MCU', 190, 6, 42, d(0.15, 0.6, 1.05)),
    K(14.76, 'udinkecil', 'MS', 210, 10, 50, d()),
    K(15.6, ['udinkecil', 'nenek'], 'MS', 182, 16, 64, pp(0.15, 0.8))]},
  {name: 'malam', why: 'cut (that night, Udin\'s bed by the window): Udin restless under the blanket -> a close look: his bottom hurts', keys: [
    K(R.malam, 'udinkecil', 'MCU', 15, 10, 46, {push: 1.04}),
    K(18.42, 'udinkecil', 'CU', -12, 8, 42, d(0.15, 0.7, 1.05))]},
  {name: 'pagi', why: 'cut (next morning, the ruang tamu): Udin holding his bottom -> the red round bentol -> Udin panics, Ibu panics -> Nenek smug -> neighbours stream in through the door with daun sirih and bedak dingin -> Ibu takes the bantal and shakes it -> something falls -> the remote on the floor -> everyone stares -> Udin facepalms, the neighbours laugh', keys: [
    K(R.pagi, 'udinkecil', 'MS', 195, 10, 50, {push: 1.04}),
    K(20.74, 'udinkecil', 'MCU', 160, 6, 42, d(0.15, 0.6, 1.05)),
    K(22.34, ['udinkecil', 'ibu2'], 'MS', 182, 10, 58, d(0.15, 0.8, 1.03)),
    K(24.26, 'ibu2', 'MCU', 175, 8, 44, d(0.15, 0.6, 1.05)),
    K(25.0, 'nenek', 'MCU', 200, 10, 44, pp(0.15, 0.8, 1.05)),
    K(26.36, 'prop:pintu', 'MS', 232, 19, 60, pp(0.15, 0.9)),
    K(27.72, ['ibu1', 'ibu3', 'udinkecil'], 'MS', 188, 14, 62, d(0.15, 0.8, 1.03)),
    K(29.2, 'ibu3', 'MS', 190, 22, 52, d()),
    K(30.52, ['ibu2', 'prop:bantal'], 'MS', 160, 12, 56, d(0.15, 0.7, 1.03)),
    K(31.64, 'ibu2', 'MS', 190, 8, 52, d(0.15, 0.6, 1.04)),
    K(32.62, ['prop:remote', 'ibu2'], 'MS', 200, 22, 56, d(0.1, 0.4, 1.03)),
    K(33.8, 'prop:remote', 'MCU', 190, 30, 44, d(0.15, 0.5, 1.05)),
    K(34.74, 'prop:ruang', 'FS', 195, 12, 74, pp(0.15, 0.9)),
    K(36.32, 'udinkecil', 'MCU', 192, 6, 42, d(0.15, 0.6, 1.05)),
    K(37.82, ['udinkecil', 'ibu2'], 'MS', 195, 10, 58, d(0.15, 0.8, 1.03))]},
  {name: 'akhir', why: 'cut (an evening later, lamp on, sinetron on the TV): Udin on the bare stool, proud -> the bantal is on Nenek\'s armchair... -> under Nenek, crying at the sinetron', keys: [
    K(R.akhir, 'udinkecil', 'MS', 198, 10, 50, {push: 1.04}),
    K(40.78, 'udinkecil', 'MCU', 185, 6, 42, d(0.15, 0.6, 1.05)),
    K(42.96, ['prop:bantal2', 'nenek'], 'MS', 188, 14, 56, pp(0.15, 0.9)),
    K(45.32, 'nenek', 'MCU', 168, 6, 42, d(0.1, 0.4, 1.05)),
    K(45.9, 'nenek', 'MS', 205, 10, 52, d(0.15, 0.8, 1.03))]},
];
export const KICKS: Kick[] = [{t: 11.62, a: 0.25, z: 0.01}, {t: 32.62, a: 0.2, z: 0.0}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
