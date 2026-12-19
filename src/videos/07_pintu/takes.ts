// CAMERA - "Jangan Duduk di Depan Pintu". Cut ONLY when time changes: thumb (frame 0) | rumah (one afternoon) | besok | lusa | sekarang.
// Inside a take the framing changes every ~2-3 s and the camera never stops (push / dolly / pull-push). Bayu faces the house when he
// stops at the gate, so he is shot from the yard side (az 150-175) or from the side (az 60-80), never from behind.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {DOOR_X, FLOOR, type V3} from './pintuData';
import {heartAt, lastF} from './stage';
export const PROPS: Props = {
  rumah: [[DOOR_X + 0.8, 2.6, 0.5], [3.6, 2.6, 1.2]],
  pintu: [[DOOR_X, FLOOR + 1.05, 0.0], [0.75, 1.1, 0.3]],
  tangga: [[DOOR_X, 0.9, 0.9], [0.7, 0.9, 0.9]],
  dapur: [[34.4, 2.65, -1.2], [0.75, 0.55, 0.3]],
  get heart(): [V3, number] { return [heartAt(lastF()), 0.45]; },
};
const m = (a: number, b: number) => a;   // (readability: keys are placed on word times from words.json)
void m;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Sari blocking the doorway with her peanuts, Bayu below at the gate scratching his head, the heart bouncing off her', keys: [
    K(R.thumb, ['gadis', 'pemuda'], 'FS', 28, 6, 44, {sy: -0.4})]},
  {name: 'rumah', why: 'one afternoon at the rumah panggung: the house, Nenek wags a finger -> Sari on the sill (peanuts, rujak, daydream) -> Ibu scolds from the kitchen window -> Sari answers -> the heart flies to the door, bumps into her, bounces back -> Bayu walks in with rambutans -> Sari blocks the stairs -> Bayu stops, scratches his head, walks on', keys: [
    K(R.rumah, 'prop:rumah', 'FS', 18, 12, 44, {push: 1.04}),
    K(2.0, 'nenek', 'FS', -55, 8, 40, {move: 'pullpush', bump: 0.08, lead: 0.2, dur: 1.0, push: 1.03, blur: 8}),
    K(3.6, 'gadis', 'MS', -18, 6, 38, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 1.1, push: 1.04}),
    K(5.5, ['gadis', 'prop:pintu'], 'FS', 8, 16, 42, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.0, push: 1.03}),
    K(7.9, 'gadis', 'MCU', 25, 8, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(9.4, 'gadis', 'MCU', -25, 6, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(10.75, 'gadis', 'MCU', 8, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.06}),
    K(12.15, 'ibu1', 'MS', 12, 8, 38, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.9, push: 1.04}),
    K(14.35, 'ibu1', 'MCU', -8, 6, 36, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03}),
    K(16.95, 'gadis', 'MCU', -15, 6, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(18.6, 'gadis', 'MS', 20, 10, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(20.7, ['gadis', 'prop:pintu'], 'FS', 10, 6, 42, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.9, push: 1.03}),
    K(23.15, ['gadis', 'prop:heart'], 'MCU', 28, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(25.25, ['prop:pintu', 'gadis'], 'FS', 14, 10, 44, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.02}),
    K(26.95, 'pemuda', 'FS', -60, 8, 40, {move: 'pullpush', bump: 0.08, lead: 0.1, dur: 0.6, push: 1.03}),
    K(29.3, 'pemuda', 'MS', -35, 6, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(31.6, 'pemuda', 'MS', -80, 8, 38, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.03}),
    K(32.8, 'gadis', 'FS', 0, 3, 40, {move: 'pullpush', bump: 0.06, lead: 0.15, dur: 0.8, push: 1.04}),
    K(35.2, 'prop:tangga', 'MS', 22, 22, 40, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(37.05, 'pemuda', 'MS', 165, 6, 38, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.8, push: 1.04}),
    K(37.7, 'pemuda', 'MS', -172, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(38.45, ['anak2', 'bocah2'], 'MS', -130, 12, 38, {move: 'dolly', lead: 0.15, dur: 0.55, push: 1.04}),
    K(39.05, ['pemuda', 'gadis'], 'FS', -40, 25, 44, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.9, push: 1.03})]},
  {name: 'besok', why: 'cut (the next day): Bayu comes again and stops hopefully at the gate -> Sari still on the sill, eating rujak', keys: [
    K(R.besok, 'pemuda', 'FS', -65, 8, 40, {push: 1.03}),
    K(42.1, 'gadis', 'MS', -12, 6, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04})]},
  {name: 'lusa', why: 'cut (the day after): Bayu at the gate, Sari on the sill -> Ibu in the doorway slaps her forehead, points at Bayu -> Sari jumps up -> the door swings wide -> Bayu climbs the stairs with the rambutans -> the neighbours smile -> the open doorway -> wide over the house', keys: [
    K(R.lusa, 'pemuda', 'MS', -170, 8, 38, {push: 1.03}),
    K(44.2, 'gadis', 'MS', 0, 5, 38, {move: 'whip', lead: 0.1, dur: 0.35, push: 1.04}),
    K(45.4, ['ibu1', 'gadis'], 'MS', -14, 8, 40, {move: 'pullpush', bump: 0.06, lead: 0.15, dur: 0.6, push: 1.04}),
    K(46.2, 'ibu1', 'MCU', 6, 24, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.05}),
    K(47.0, ['ibu1', 'gadis'], 'MS', 18, 12, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03}),
    K(48.3, 'pemuda', 'MS', -170, 22, 38, {move: 'whip', lead: 0.1, dur: 0.35, push: 1.04}),
    K(49.65, 'gadis', 'FS', 2, 18, 40, {move: 'whip', lead: 0.1, dur: 0.35, push: 1.03}),
    K(50.8, 'prop:pintu', 'MS', 0, 4, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.06}),
    K(52.0, ['pemuda', 'prop:tangga'], 'FS', 60, 14, 42, {move: 'pullpush', bump: 0.06, lead: 0.15, dur: 0.8, push: 1.03}),
    K(53.5, ['pemuda', 'gadis'], 'FS', -35, 10, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(54.2, 'prop:rumah', 'FS', 22, 16, 46, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.0, push: 1.03}),
    K(56.0, ['nenek', 'ibu3'], 'MS', 12, 8, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(57.55, ['prop:pintu', 'pemuda'], 'MS', 0, 6, 40, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.05}),
    K(59.0, ['gadis', 'pemuda'], 'FS', -18, 10, 42, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03}),
    K(60.4, 'prop:rumah', 'FS', 4, 18, 46, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.9, push: 1.02})]},
  {name: 'sekarang', why: 'cut (now): Sari and Bayu on two chairs in the yard eating rambutan -> Sari close -> the wide-open door with Ibu smiling in it', keys: [
    K(R.sekarang, ['gadis', 'pemuda'], 'FS', 0, 14, 42, {push: 1.03}),
    K(62.1, 'gadis', 'MS', -20, 28, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(63.2, ['prop:pintu', 'ibu1'], 'MS', 0, 8, 40, {move: 'pullpush', bump: 0.06, lead: 0.15, dur: 0.8, push: 1.07})]},
];
export const KICKS: Kick[] = [{t: 23.95, a: 0.35, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
