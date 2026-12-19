// CAMERA - "Pulang Sebelum Magrib". Cut ONLY when time or place changes: thumb (frame 0) | sore (sunset on the sawah) |
// malam (night search at the bamboo) | legenda (the same bamboo as legend, sepia) | tengah (after midnight) | besok (another sunset).
// Inside a take the framing changes every ~2-3 s and the camera never stops (push / dolly / arc / pull-push).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TOA, TOA_H, MUSHOLLA, BAMBU, WEWE_P, WEWE_PEEK, WEWE_T, MOUTH, type V3} from './magribData';
import {kiteU, lastF} from './stage';
const mid = (a: number, b: number) => (a + b) / 2;
export const PROPS: Props = {
  toa: [[TOA[0], TOA_H - 0.3, TOA[2]], [0.7, 0.5, 0.4]],
  kubah: [[mid(MUSHOLLA.x0, MUSHOLLA.x1) + 1.2, 4.4, mid(MUSHOLLA.z0, MUSHOLLA.z1) + 1.2], [2.6, 2.0, 2.6]],
  bambu: [[BAMBU[0], 4.2, BAMBU[2]], [3.2, 4.0, 3.2]],
  gate: [[MOUTH[0], 1.4, MOUTH[2]], [0.9, 1.3, 0.5]],
  kites: [[-5.6, 11.5, 45], [3.6, 2.6, 2.5]],
  wewe: [[WEWE_P[0], 1.6, WEWE_P[2]], [0.9, 1.6, 0.4]],
  weweFace: [[WEWE_P[0], 2.67, WEWE_P[2]], [0.34, 0.34, 0.15]],
  peek: [[WEWE_PEEK[0], 9.6, WEWE_PEEK[2]], [1.6, 1.4, 0.6]],
  weweT: [[WEWE_T[0], 2.4, WEWE_T[2]], [0.8, 1.8, 0.3]],
  
  get kiteU(): [V3, number] { return [kiteU(lastF()), 0.7]; },
};
const s = (w: string, n = 1) => T('sore', w, n), m = (w: string, n = 1) => T('malam', w, n), l = (w: string, n = 1) => T('legenda', w, n);
const g = (w: string, n = 1) => T('tengah', w, n), b = (w: string, n = 1) => T('besok', w, n);
const KIDS = ['anak1', 'bocah1', 'anak3'];
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Udin at dusk with his kite, the bamboo behind him, wewe gombel peeking over it', keys: [
    K(R.thumb, 'anak1', 'MS', -150, -10, 60, {sy: -0.45, sx: -0.18})]},
  {name: 'sore', why: 'one sunset take on the sawah: the musholla loudspeaker -> the kids and their kites -> the bamboo (hilang) -> the kites -> Ibu calling -> Udin answers -> the azan -> friends go home one by one -> Udin alone -> the string snaps -> the kite drifts to the bamboo -> Udin runs after it', keys: [
    K(R.sore, ['prop:toa', 'prop:kubah'], 'MS', 28, -7, 40, {push: 1.05}),
    K(s('dan') - 0.15, KIDS, 'FS', -150, 16, 42, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 1.0, push: 1.04}),
    K(s('kata') - 0.12, 'anak1', 'MS', -170, 16, 36, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(s('kamu', 2) - 0.12, 'prop:bambu', 'MS', -150, 4, 38, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.9, push: 1.07}),
    K(s('Sore') - 0.12, KIDS, 'FS', -170, 8, 40, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 1.0, push: 1.04}),
    K(s('layangan') - 0.1, 'prop:kites', 'MS', 180, -18, 48, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03}),
    K(s('Langit') - 0.1, 'pos:-6,7,42,9', 'WS', -150, 12, 46, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.03}),
    K(s('layangan', 2) - 0.1, 'prop:kiteU', 'MCU', -150, -8, 36, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.05}),
    K(s('Dari') - 0.12, 'ibu2', 'MS', 15, 12, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 1.0, push: 1.04}),
    K(s('"Udin,', 3) - 0.1, 'ibu2', 'MCU', -8, 10, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(s('"Sebentar,') - 0.1, 'anak1', 'MCU', -150, 12, 34, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.05}),
    K(s('Azan', 2) - 0.12, 'prop:toa', 'MS', 32, -18, 40, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.9, push: 1.05}),
    K(s('Satu') - 0.1, 'bocah1', 'MS', 180, 16, 38, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.03}),
    K(s('Lalu') - 0.1, 'anak3', 'WS', 145, 6, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03}),
    K(s('Tinggal') - 0.12, 'anak1', 'WS', -165, 30, 46, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.0, push: 1.03}),
    K(s('Tiba-tiba...') - 0.1, 'anak1', 'MCU', -150, 14, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.06}),
    K(s('benangnya') - 0.1, 'prop:kiteU', 'MS', -150, -14, 38, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.7, push: 1.03}),
    K(s('Layangannya') - 0.1, ['prop:kiteU', 'prop:bambu'], 'WS', -170, 6, 44, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.02}),
    K(s('Udin', 5) - 0.1, 'anak1', 'WS', 170, 8, 40, {sx: -0.25, move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.7, push: 1.03}),
    K(s('dan', 4) - 0.1, 'prop:bambu', 'WS', 165, 14, 46, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.02})]},
  {name: 'malam', why: 'cut (night): torches across the dark field -> the parents shout his name -> the searchers -> Udin inside the bamboo, hearing everything -> his parents pass the opening -> a torch shines right in, nobody sees him', keys: [
    K(R.malam, 'pos:2,1,48,6', 'WS', -170, 16, 46, {push: 1.03}),
    K(m('"Udiiin!"') - 0.15, ['bapak', 'ibu2'], 'MS', -170, 4, 38, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.6, push: 1.05}),
    K(m('Mereka') - 0.1, 'pakrt', 'MS', 180, 12, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03}),
    K(m('sampai') - 0.1, 'tetangga1', 'MS', 50, 10, 36, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.04}),
    K(m('Udin') - 0.12, 'anak1', 'MCU', -141, 12, 36, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.9, push: 1.05}),
    K(m('Tapi') - 0.1, ['bapak', 'ibu2'], 'MS', -160, 6, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.03}),
    K(m('tidak') - 0.12, ['pemuda', 'anak1'], 'WS', -141, 16, 44, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.03})]},
  {name: 'legenda', why: 'cut (told as legend, sepia): the bamboo -> wewe gombel rises behind Udin -> finger to her lips -> the two of them -> her kind smile -> she looks out at the searching parents', keys: [
    K(R.legenda, 'prop:bambu', 'WS', -141, 10, 42, {push: 1.05}),
    K(l('itu') - 0.12, 'prop:weweFace', 'MCU', -141, -18, 36, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.9, push: 1.04}),
    K(l('Ia') - 0.1, 'prop:weweFace', 'CU', -128, -6, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(l('anak') - 0.1, ['anak1', 'prop:wewe'], 'FS', -152, 6, 42, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.8, push: 1.03}),
    K(l('bukan') - 0.1, 'prop:weweFace', 'MCU', -156, -8, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(l('tapi') - 0.1, ['prop:wewe', 'anak1'], 'MS', -141, 6, 42, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.03})]},
  {name: 'tengah', why: 'cut (after midnight): Pak RT on the bank -> he parts the bamboo -> Udin on the log -> asleep, hugging the kite -> he wakes and tells -> Pak RT listens -> pull back: over the bamboo, wewe gombel peeks, smiling', keys: [
    K(R.tengah, 'pakrt', 'WS', -170, 8, 40, {push: 1.03}),
    K(g('menyibak') - 0.15, ['pakrt', 'prop:gate'], 'MS', -118, 6, 40, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(g('Udin') - 0.12, 'anak1', 'MS', -141, 35, 38, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.9, push: 1.04}),
    K(g('memeluk') - 0.1, 'anak1', 'CU', -141, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(g('"Tadi') - 0.1, 'anak1', 'MCU', -141, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(g('katanya.') - 0.1, 'pakrt', 'MCU', -95, 2, 36, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(g('"Rambutnya') - 0.1, ['anak1', 'pakrt'], 'MS', -141, 4, 40, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.7, push: 1.03}),
    K(g('Dia') - 0.15, ['prop:peek', 'anak1'], 'WS', -141, -8, 46, {move: 'pullpush', bump: 0.08, lead: 0.1, dur: 0.5, push: 1.02})]},
  {name: 'besok', why: 'cut (another sunset): Udin walks home before the azan, kite under his arm -> turns to his friends still on the dike -> calls them home', keys: [
    K(R.besok, 'anak1', 'WS', 140, 10, 40, {push: 1.03}),
    K(b('Sekarang') - 0.12, 'anak1', 'MS', -157, 18, 40, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.9, push: 1.04}),
    K(b('"Pulang!', 2) - 0.12, 'anak1', 'MCU', -157, 14, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
];
export const KICKS: Kick[] = [{t: T('sore', 'putus!'), a: 0.4, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
