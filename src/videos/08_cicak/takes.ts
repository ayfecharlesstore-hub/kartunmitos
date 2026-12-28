// CAMERA - "Kejatuhan Cicak". Cut ONLY when time / place changes: thumb (frame 0) | kelas (one morning in class) | semalam (last night,
// Doni's room) | nilai (back in class, the test comes back). Inside a take the framing changes every ~2-3 s and the camera never stops.
// The kids face the board (-z), so their faces are shot from the front of the room (az 150-210); Pak Guru at the board is shot from the
// class side (az -30..30). The gecko on the ceiling is shot from below (el -50..-60).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {type V3} from './cicakData';
import {cicakPos, lastF} from './stage';
export const PROPS: Props = {
  depan: [[-0.3, 1.0, -1.9], [1.5, 0.6, 1.1]],                 // the front half of the class: board, Pak Guru, the first two rows
  murid: [[0, 0.55, 0.6], [1.6, 0.35, 1.3]],                   // the kids' desks, all three rows
  jalur: [[-0.38, 2.66, -1.43], 0.55],                          // the gecko's crawl on the ceiling (static: no tracking blur)
  jatuh: [[-0.96, 1.75, -0.62], [0.2, 0.95, 0.2]],              // the column it falls down, ceiling -> Doni's head
  get cicak(): [V3, number] { return [cicakPos(lastF()), 0.2]; },
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: the gecko clinging to Doni\'s forehead, Doni frozen, his seatmate pointing and screaming', keys: [
    K(R.thumb, ['doni', 'murid1'], 'MS', 172, 10, 56, {sy: -0.3})]},
  {name: 'kelas', why: 'one morning in kelas 4: the gecko on the ceiling -> Doni copying -> the class -> Pak Guru writes -> the gecko crawls, stops, falls -> Plok on Doni\'s head -> screams, heboh, whispers -> Doni pale, careful, refuses kerupuk, grips his pencil -> the gecko back on the ceiling -> Pak Guru caps his marker: surprise test -> Haaah, facepalm, slump -> Doni smiles', keys: [
    K(R.kelas, 'prop:cicak', 'MCU', 160, -55, 44, {push: 1.04}),
    K(2.7, 'doni', 'MCU', 176, 6, 44, d(0.15, 0.8)),
    K(4.05, 'prop:depan', 'FS', 124, 20, 74, d(0.15, 1.0, 1.03)),
    K(6.22, 'guru', 'MS', 28, 8, 56, d(0.15, 0.8, 1.03)),
    K(7.79, ['murid1', 'doni'], 'MS', 172, 12, 56, d()),
    K(9.05, 'prop:jalur', 'MS', 165, -58, 56, d(0.15, 0.6, 1.03)),
    K(11.45, 'prop:cicak', 'CU', 185, -48, 44, d(0.1, 0.35, 1.05)),
    K(11.79, ['prop:jatuh', 'doni'], 'FS', 172, 4, 62, d(0.05, 0.3, 1.02)),
    K(13.05, 'doni', 'MCU', 178, 10, 44, d(0.15, 0.6, 1.05)),
    K(14.62, ['murid1', 'doni'], 'MS', 160, 8, 54, {move: 'whip', lead: 0.1, dur: 0.3, push: 1.04}),
    K(15.27, ['murid2', 'murid3', 'murid6', 'murid7'], 'MS', 192, 24, 68, pp(0.15, 0.8)),
    K(16.47, ['murid4', 'murid5'], 'MS', 166, 38, 54, d()),
    K(18.6, 'doni', 'CU', 178, 6, 42, d(0.15, 0.6, 1.05)),
    K(19.75, 'doni', 'MS', 150, 12, 50, d(0.15, 0.8)),
    K(21.0, ['doni', 'murid1'], 'MS', 182, 8, 54, d()),
    K(23.45, 'doni', 'MCU', 165, 20, 44, d(0.15, 0.6, 1.05)),
    K(25.0, 'prop:cicak', 'MCU', 145, -55, 44, pp(0.15, 0.9)),
    K(27.55, 'doni', 'MS', 192, 14, 50, d()),
    K(28.8, 'guru', 'MCU', 24, 6, 44, d(0.15, 0.6, 1.05)),
    K(30.2, 'guru', 'MS', 40, 8, 50, d(0.15, 0.7, 1.03)),
    K(31.57, 'guru', 'MS', 30, 6, 52, d(0.15, 0.9)),
    K(33.64, 'guru', 'MCU', -14, 6, 44, d(0.15, 0.6, 1.05)),
    K(34.58, ['murid2', 'murid3'], 'MS', 170, 12, 54, {move: 'whip', lead: 0.1, dur: 0.3, push: 1.04}),
    K(35.29, ['murid6', 'murid7'], 'MS', 176, 38, 54, d()),
    K(36.51, 'prop:murid', 'FS', 200, 20, 74, pp(0.15, 1.0)),
    K(38.85, ['murid4', 'murid5'], 'MS', 170, 38, 54, d()),
    K(39.92, 'doni', 'MCU', 178, 6, 44, d(0.15, 0.6, 1.06))]},
  {name: 'semalam', why: 'cut (last night): Doni at his little table by the desk lamp, writing his times tables, then grinning: hafal', keys: [
    K(R.semalam, 'doni', 'MS', 20, 14, 50, {push: 1.04}),
    K(42.4, 'doni', 'MCU', -12, 8, 44, d(0.15, 0.6, 1.05))]},
  {name: 'nilai', why: 'cut (back in class, the test comes back): Doni holds up his 100 -> Pak Guru walks over, proud -> the others with their sheets -> Pak Guru: "tergantung kita sudah siap" -> Doni -> the gecko on the ceiling with its own little test', keys: [
    K(R.nilai, 'doni', 'MCU', 176, 6, 44, {push: 1.05}),
    K(44.07, ['doni', 'guru'], 'MS', 158, 10, 58, pp(0.15, 0.9)),
    K(45.41, ['murid4', 'murid5'], 'MS', 182, 38, 54, d()),
    K(47.73, 'guru', 'MCU', 168, 6, 44, d(0.15, 0.6, 1.05)),
    K(49.32, ['doni', 'murid1'], 'MS', 174, 8, 54, d()),
    K(50.6, 'prop:cicak', 'MCU', 170, -55, 44, pp(0.15, 0.8)),
    K(51.92, 'prop:cicak', 'CU', 192, -50, 42, d(0.15, 0.6, 1.05))]},
];
export const KICKS: Kick[] = [{t: 12.8, a: 0.35, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
