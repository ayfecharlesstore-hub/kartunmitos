// CAMERA - "Jangan Memakai Baju Merah Saat Hujan". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the field) | rumah (the yard of the
// rumah panggung, one take, 19 s) | lapangan (the field, one take, 23 s) | dalam (the living room, one take, 23 s) | akhir (the yard) | tamu (the living room).
// az 0 = the camera on the +z side (the houses face +z). Inside a take the framing changes every ~1.5-3 s and always drifts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {HX, F0, GAWANG, DX, HANGER, VAS, LEG_BOLT, LEG_B, BASO_R, type V3} from './merahData';
import {bolaNow, K_DUAR} from './stage';
export const PROPS: Props = {
  rumahw: [[HX, 2.5, 0.6] as V3, [2.9, 2.5, 0.6] as V3],
  teras: [[HX, F0 + 0.6, 0.7] as V3, [1.15, 0.8, 0.3] as V3],
  gawang: [[GAWANG.x, 0.8, GAWANG.z] as V3, [0.3, 0.9, 1.5] as V3],
  hanger: [[HANGER[0], HANGER[1], HANGER[2]] as V3, 0.22],
  vas: [[VAS[0], VAS[1] + 0.18, VAS[2]] as V3, 0.22],
  get bola(): [V3, number] { return [bolaNow(), 0.14]; },
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push, blur: 6});
const BR = `pos:${BASO_R[0] - 0.42},1.52,${BASO_R[2] - 0.1},0.34`, BD = `pos:${DX + 0.52},1.56,-0.1,0.35`, BD2 = `pos:${DX + 0.52},1.7,-0.1,0.46`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Baso in the red shirt leaping, his hair on end, the bolt striking right beside him, Paman pointing, the kampung in the rain', keys: [
    K(R.thumb, ['baso', 'pos:-6.24,0.5,8.3,0.2'], 'MCU', 2, 4, 44, {sy: -0.4})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy in a red shirt under dark clouds -> the elder wags his finger -> the red shirt, the first rain -> both -> the bolt strikes beside him, his hair stands on end', keys: [
    K(R.legenda, ['basolama', 'tetuabugis'], 'MS', -10, 7, 54, {push: 1.05, sy: -0.1}),
    K(1.55, 'tetuabugis', 'MCU', 10, 4, 44, d(0.15, 0.7, 1.05)),
    K(3.0, 'arms:basolama', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.04)),
    K(4.3, ['basolama', 'tetuabugis'], 'MS', 8, 6, 52, {...d(0.15, 0.6, 1.03), sy: -0.14}),
    K(5.2, ['basolama', `pos:${LEG_BOLT[0]},0.9,${LEG_BOLT[2]},0.55`], 'MS', -4, 4, 56, {...d(0.12, 0.35, 1.04), sy: -0.24})]},
  {name: 'rumah', why: 'cut (that afternoon, the yard, one take): the rumah panggung under the clouds -> Paman looks up -> Baso on the landing in red -> the shirt -> down the stairs -> Paman -> the warning -> both -> Baso laughs -> the bolt that looks at colours -> he runs off', keys: [
    K(R.rumah, 'prop:rumahw', 'FS', 16, 7, 52, {push: 1.06, sy: -0.05}),
    K(8.15, 'arms:pamandaeng', 'MS', -10, 2, 50, d(0.15, 0.8, 1.04)),
    K(9.45, ['baso', 'prop:teras'], 'MS', 8, 3, 50, pp(0.15, 0.8, 1.04)),
    K(10.75, 'arms:baso', 'MCU', -10, 2, 46, d(0.15, 0.6, 1.05)),
    K(11.85, 'baso', 'MCU', 8, 3, 42, d(0.15, 0.5, 1.05)),
    K(12.95, ['baso', 'pamandaeng'], 'FS', -8, 9, 52, pp(0.15, 0.9, 1.03)),
    K(14.55, 'pamandaeng', 'MCU', -16, 5, 44, d(0.15, 0.7, 1.05)),
    K(15.95, ['pamandaeng', 'baso'], 'MS', 8, 7, 52, {...d(0.15, 0.7, 1.04), sy: -0.1}),
    K(17.7, 'arms:pamandaeng', 'MCU', -8, 3, 46, d(0.15, 0.6, 1.04)),
    K(19.4, 'arms:baso', 'MCU', 10, 5, 46, d(0.15, 0.6, 1.04)),
    K(20.95, ['baso', 'pamandaeng'], 'MS', -8, 7, 52, {...d(0.15, 0.6, 1.03), sy: -0.1}),
    K(22.6, ['baso', BR], 'MS', 8, 5, 48, {...d(0.15, 0.6, 1.05), sy: 0.08}),
    K(24.8, ['baso', 'pamandaeng'], 'FS', -10, 10, 56, {...d(0.12, 0.5, 1.0), sx: -0.14, sy: -0.1})]},
  {name: 'lapangan', why: 'cut (the field, one take): Baso runs in -> the rain -> his face in the rain -> the kick at the goal -> alone -> he looks up -> the sky lights up -> gasp -> DUAR -> left, a bolt -> right, a bolt -> "Tolong, Paman!" -> the shirt -> Paman comes -> pulls him home', keys: [
    K(R.lapangan, 'arms:baso', 'WS', -14, 9, 50, {push: 1.03}),
    K(27.65, 'arms:baso', 'MS', 10, 6, 50, d(0.1, 0.7, 1.04)),
    K(29.0, ['baso', 'prop:bola'], 'MS', -14, 7, 50, d(0.15, 0.6, 1.03)),
    K(29.8, ['arms:baso', 'prop:gawang'], 'FS', -76, 7, 46, {...d(0.15, 0.6, 1.03), sy: -0.06}),
    K(30.95, 'arms:baso', 'WS', -40, 14, 48, d(0.15, 0.6, 1.04)),
    K(32.15, 'baso', 'MCU', 8, 3, 44, d(0.15, 0.7, 1.04)),
    K(33.05, ['baso', 'pos:0,2.9,10,1.2'], 'MS', -4, 1, 60, {...d(0.12, 0.5, 1.03), sy: 0.2}),
    K(34.25, 'baso', 'MCU', 6, 3, 44, d(0.12, 0.45, 1.04)),
    K(K_DUAR - 0.02, ['baso', 'pos:-1.3,1.2,9.6,0.3', 'pos:0.72,1.42,12.8,0.45'], 'MS', 4, 5, 56, {...d(0.1, 0.3, 1.03), sy: -0.16}),
    K(36.4, 'arms:baso', 'FS', 4, 7, 52, d(0.15, 0.5, 1.02)),
    K(37.7, ['baso', 'pos:-4.5,0.7,12.7,0.36'], 'MS', -6, 5, 56, {...d(0.12, 0.45, 1.03), sy: -0.22}),
    K(39.25, 'arms:baso', 'FS', -4, 7, 52, d(0.15, 0.5, 1.02)),
    K(40.7, ['baso', 'pos:4.5,0.7,12.7,0.36'], 'MS', 6, 5, 56, {...d(0.12, 0.45, 1.03), sy: -0.22}),
    K(42.3, 'arms:baso', 'MS', -8, 6, 50, d(0.15, 0.6, 1.04)),
    K(44.0, 'arms:baso', 'MCU', 8, 4, 46, d(0.15, 0.6, 1.05)),
    K(45.75, ['baso', 'pamandaeng'], 'FS', -8, 8, 52, {...d(0.12, 0.6, 1.03), sy: -0.08}),
    K(46.7, ['baso', 'pamandaeng'], 'MS', 8, 6, 50, d(0.15, 0.5, 1.03)),
    K(47.4, ['baso', 'pamandaeng'], 'FS', 14, 8, 56, {...d(0.12, 0.5, 1.0), sy: -0.08, sx: 0.12})]},
  {name: 'dalam', why: 'cut (inside, one take): Paman laughs at the shivering Baso -> Baso -> it does not chase your shirt -> the shirt -> all colours alike -> the open field -> under a tree -> the flash in the window -> into the house -> only a myth -> taking shelter -> still important -> a sigh', keys: [
    K(R.dalam, ['pamandaeng', 'baso'], 'MS', -8, 7, 52, {push: 1.04, sy: -0.1}),
    K(49.9, 'arms:pamandaeng', 'MCU', 10, 4, 46, d(0.15, 0.7, 1.04)),
    K(51.25, 'arms:baso', 'MCU', -10, 5, 46, d(0.15, 0.6, 1.04)),
    K(52.45, ['pamandaeng', 'baso'], 'MS', 8, 6, 50, {...d(0.15, 0.6, 1.04), sy: -0.1}),
    K(53.95, ['pamandaeng', 'baso', BD2], 'MS', -6, 5, 54, d(0.15, 0.6, 1.04)),
    K(55.45, 'pamandaeng', 'MCU', 12, 4, 44, d(0.15, 0.6, 1.04)),
    K(56.75, ['baso', BD], 'MS', -6, 5, 50, {...d(0.15, 0.6, 1.05), sx: -0.2, sy: 0.1}),
    K(58.65, ['baso', 'pamandaeng', BD2], 'MS', 6, 5, 54, d(0.15, 0.6, 1.04)),
    K(60.8, ['pamandaeng', 'baso'], 'MS', -10, 7, 52, {...d(0.12, 0.5, 1.03), sy: -0.12}),
    K(62.1, ['baso', BD], 'MS', 8, 5, 50, {...d(0.12, 0.55, 1.04), sx: -0.2, sy: 0.1}),
    K(63.85, 'pamandaeng', 'MCU', -10, 5, 44, d(0.15, 0.7, 1.05)),
    K(66.2, ['pamandaeng', 'baso'], 'MS', 10, 8, 52, {...d(0.15, 0.8, 1.05), sy: -0.1}),
    K(68.95, 'baso', 'MCU', -10, 5, 44, d(0.15, 0.7, 1.05)),
    K(70.6, ['pamandaeng', 'baso'], 'MS', 4, 7, 50, {...d(0.15, 0.7, 1.04), sy: -0.1})]},
  {name: 'akhir', why: 'cut (from then on, the yard, a cloudy afternoon): Baso in blue looks up at the clouds -> runs up the stairs, Paman waves -> into the house', keys: [
    K(R.akhir, 'baso', 'MCU', 14, 1, 46, {push: 1.04}),
    K(72.8, ['baso', 'pamandaeng'], 'FS', 10, 7, 54, pp(0.15, 0.8, 1.04)),
    K(74.3, ['pamandaeng', 'prop:teras'], 'MS', -8, 4, 48, d(0.15, 0.7, 1.05))]},
  {name: 'tamu', why: 'cut (the living room): Paman and the bare hanger -> Baso in red with the ball -> the ball hits the wall and the vase wobbles -> both', keys: [
    K(R.tamu, ['pamandaeng', 'prop:hanger'], 'MS', 8, 5, 48, {push: 1.05}),
    K(76.95, ['baso', 'pamandaeng'], 'FS', -6, 8, 54, d(0.15, 0.7, 1.02)),
    K(78.2, `pos:${VAS[0] - 0.3},${VAS[1] + 0.05},${VAS[2]},0.6`, 'MS', 6, 6, 50, d(0.1, 0.35, 1.03)),
    K(79.05, ['baso', 'pamandaeng'], 'MS', -6, 7, 50, {...d(0.1, 0.4, 1.02), sy: -0.08})]},
];
export const KICKS: Kick[] = [{t: K_DUAR, a: 0.3, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
