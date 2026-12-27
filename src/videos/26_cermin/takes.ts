// CAMERA - "Jangan Bercermin Saat Hujan". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia, the old mirror) | luar (the stilt house in the rain) |
// kamar (Laila's room, one take, 54 s) | akhir (another rainy day) | pagi (a bright morning). az 0 = the camera on the +z side, looking at the mirror wall.
// Shots INTO the mirror frame the twin ('lailacermin'): az 18-30 puts Laila's back at one side and her reflected face beside it.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {HX, DX, MIR, JENDELA, KIPAS, COLOKAN, RZ0, L_RIAS, T_LEG, M_TEGUR, type V3} from './cerminData';
import {payungNow} from './stage';
import {T, PADAM, K_LEG, K_PETIR, K_PETIR2, K_JAUH, K_AKHIR, K_AKHIR2, NYALA, B3} from './waktu';
export const PROPS: Props = {
  get payung(): [V3, number | V3] { const p = payungNow(); return [[p[0], 1.62, p[2]], [0.62, 0.3, 0.1]]; },
  rumahw: [[HX, 2.4, 0.6] as V3, [2.7, 2.3, 0.6] as V3],
  cermin: [[DX + (MIR.x0 + MIR.x1) / 2, 1.05, RZ0] as V3, [0.75, 0.95, 0.05] as V3],
  kaca: [[DX - 0.1, 0.86, RZ0] as V3, [0.66, 0.5, 0.05] as V3],
  jendela: [[DX + (JENDELA.x0 + JENDELA.x1) / 2, 1.34, RZ0] as V3, [0.42, 0.55, 0.05] as V3],
  kipas: [[KIPAS[0] - 0.12, 0.62, KIPAS[2]] as V3, [0.42, 0.42, 0.1] as V3],
};
void COLOKAN;
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push, blur: 6});
const BD = `pos:${L_RIAS[0] + 0.02},1.5,${L_RIAS[2] + 0.12},0.38`, BC = `pos:${DX + 0.2},1.6,-0.8,0.38`, BJ = `pos:${DX + 0.34},1.6,0.5,0.38`;
const TEPI = `pos:${DX + MIR.x1 + 0.04},0.9,${RZ0 + 0.05},0.05`;   // the right edge of the mirror frame, so the glass reads as a mirror
const MUKA = `pos:${L_RIAS[0]},0.8,${2 * (RZ0 + 0.02) - L_RIAS[2]},0.3`;   // the reflected face
const JARI_T = `pos:${T_LEG[0] + 0.5},0.85,${T_LEG[2]},0.05`, JARI_M = `pos:${M_TEGUR[0] + 0.56},0.72,${M_TEGUR[2]},0.05`;   // the pointing fingertip stays in the frame
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Laila leaping in shock, her hair on end, the bolt shooting through the window into the mirror behind her', keys: [
    K(R.thumb, ['laila', `pos:${DX + 0.62},0.6,-1.3,0.05`], 'MCU', -5, 2, 46, {sy: -0.44})]},
  {name: 'legenda', why: 'sepia, what old people say: the woman combing at the big mirror, the elder -> he warns -> her face in the mirror -> the finger -> the bolt hits the mirror, her hair stands on end', keys: [
    K(R.legenda, ['melurlama', 'tetuamelayu'], 'MS', 14, 6, 52, {push: 1.05, sy: -0.1}),
    K(1.5, ['arms:tetuamelayu', JARI_T], 'MCU', 12, 4, 44, d(0.15, 0.7, 1.05)),
    K(3.05, ['melurlama', 'arms:melurlamacermin', 'prop:kaca'], 'MS', 18, 3, 36, d(0.15, 0.7, 1.05)),
    K(4.75, ['tetuamelayu', 'melurlama'], 'MS', -8, 6, 52, {...d(0.15, 0.7, 1.03), sy: -0.1}),
    K(K_LEG - 0.05, ['melurlama', 'prop:cermin'], 'MS', 6, 4, 54, {...d(0.12, 0.35, 1.04), sy: -0.08})]},
  {name: 'luar', why: 'cut (that afternoon): the heavy rain on the stilt house, Mak Long hurrying home under her umbrella', keys: [
    K(R.luar, 'prop:rumahw', 'FS', 16, 7, 52, {push: 1.05, sy: -0.02}),
    K(8.4, ['maklong', 'prop:payung'], 'MS', -8, 5, 50, {...d(0.15, 0.8, 1.05), sy: -0.04})]},
  {name: 'kamar', why: 'cut (Laila\'s room, one take)', keys: [
    K(R.kamar, ['laila', 'prop:kaca', 'prop:jendela'], 'MS', -26, 4, 52, {push: 1.05, sy: -0.02}),
    K(11.45, ['arms:lailacermin', 'prop:kaca'], 'MS', 22, 3, 36, d(0.15, 0.7, 1.05)),
    K(12.55, ['laila', 'lailacermin', 'prop:jendela'], 'MS', -18, 4, 50, d(0.15, 0.6, 1.04)),
    K(13.9, ['maklong', 'laila'], 'MS', -10, 7, 52, {...d(0.15, 0.8, 1.03), sy: -0.08}),
    K(15.35, ['arms:maklong', JARI_M], 'MCU', 10, 4, 44, d(0.15, 0.6, 1.04)),
    K(16.9, ['laila', 'maklong'], 'MS', 14, 6, 50, {...d(0.15, 0.6, 1.04), sy: -0.08}),
    K(18.95, 'arms:laila', 'MCU', -14, 4, 46, d(0.12, 0.6, 1.04)),
    K(20.7, ['laila', BD], 'MS', 8, 4, 50, {...d(0.15, 0.6, 1.05), sy: 0.06}),
    K(23.55, ['laila', 'lailacermin'], 'MS', 24, 4, 44, d(0.15, 0.7, 1.04)),
    K(24.7, [MUKA, TEPI], 'MCU', 24, 3, 34, d(0.15, 0.7, 1.06)),
    K(B3 - 0.15, ['laila', 'lailacermin'], 'MCU', 30, 5, 38, d(0.15, 0.6, 1.04)),
    K(T.wajah - 0.1, 'laila', 'MCU', -6, 4, 44, d(0.12, 0.5, 1.06)),
    K(29.75, ['laila', 'lailacermin'], 'MS', 22, 5, 46, d(0.15, 0.8, 1.05)),
    K(31.4, [MUKA, TEPI], 'MCU', 24, 3, 36, d(0.15, 0.9, 1.05)),
    K(K_PETIR - 0.1, ['laila', 'prop:kaca', 'prop:jendela'], 'MS', -26, 4, 52, {...d(0.12, 0.4, 1.03), sy: -0.04}),
    K(34.75, ['arms:lailacermin', 'prop:kaca'], 'MS', 22, 2, 38, d(0.12, 0.5, 1.04)),
    K(35.95, ['laila', 'prop:kaca'], 'MS', 20, 2, 42, d(0.15, 0.6, 1.05)),
    K(37.0, [MUKA, TEPI], 'MCU', 23, 1, 34, d(0.15, 0.7, 1.08)),
    K(38.55, 'arms:laila', 'MS', 10, 6, 50, d(0.12, 0.5, 1.02)),
    K(39.75, 'arms:laila', 'MS', -8, 5, 50, d(0.15, 0.5, 1.04)),
    K(41.75, 'arms:laila', 'MS', 6, 6, 52, d(0.15, 0.6, 1.02)),
    K(43.25, ['maklong', 'laila'], 'MS', -8, 5, 50, {...d(0.15, 0.6, 1.04), sy: -0.08}),
    K(44.75, ['maklong', 'laila', 'lailacermin'], 'MS', 17, 5, 50, {...d(0.15, 0.7, 1.05), sy: -0.04}),
    K(47.2, 'laila', 'MCU', -14, 4, 44, d(0.12, 0.5, 1.05)),
    K(NYALA - 0.05, ['maklong', 'laila'], 'MS', 8, 7, 52, {...d(0.15, 0.6, 1.03), sy: -0.08}),
    K(50.15, ['laila', 'maklong', BC], 'MS', -6, 4, 54, d(0.15, 0.6, 1.04)),
    K(T.tapi - 0.05, ['maklong', 'laila', `pos:${DX + 1.45},1.35,${RZ0},0.2`], 'MS', -10, 5, 54, {...d(0.15, 0.6, 1.03), sy: -0.06}),
    K(53.75, ['laila', 'maklong', BJ], 'MS', -6, 4, 52, d(0.12, 0.6, 1.04)),
    K(54.95, 'maklong', 'MCU', 10, 4, 44, d(0.12, 0.5, 1.04)),
    K(55.95, ['laila', 'maklong', BJ], 'MS', 6, 5, 54, d(0.15, 0.6, 1.04)),
    K(57.95, 'arms:maklong', 'MCU', -10, 4, 46, d(0.15, 0.7, 1.04)),
    K(60.2, ['maklong', 'laila'], 'MS', 8, 7, 50, {...d(0.15, 0.7, 1.05), sy: -0.08}),
    K(62.75, 'arms:laila', 'MCU', -12, 5, 46, d(0.15, 0.6, 1.05))]},
  {name: 'akhir', why: 'cut (another rainy day): Laila looks out of the window -> the flash -> she runs to Mak Long, far from the window -> both watch the flash from there', keys: [
    K(R.akhir, ['laila', 'prop:jendela'], 'MS', -12, 4, 50, {push: 1.04}),
    K(K_AKHIR - 0.02, 'arms:laila', 'MCU', -8, 4, 46, d(0.1, 0.4, 1.03)),
    K(66.55, ['laila', 'maklong'], 'FS', -16, 8, 54, pp(0.15, 0.8, 1.02)),
    K(67.75, ['laila', 'maklong'], 'MS', -30, 5, 50, {...d(0.15, 0.6, 1.04), sy: -0.08})]},
  {name: 'pagi', why: 'cut (a bright morning): Laila at the mirror, the puff -> her face in the mirror, a little powder -> she turns round and winks, Mak Long cheers', keys: [
    K(R.pagi, ['laila', 'prop:cermin', 'maklong'], 'MS', 12, 10, 48, {push: 1.05, sy: -0.04}),
    K(70.6, [MUKA, TEPI], 'MCU', 24, 3, 34, d(0.15, 0.7, 1.05)),
    K(72.3, ['laila', 'maklong'], 'MS', -8, 6, 48, {...d(0.15, 0.6, 1.06), sy: -0.1})]},
];
export const KICKS: Kick[] = [{t: K_LEG, a: 0.3, z: 0.02}, {t: K_PETIR, a: 0.3, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
void PADAM; void K_PETIR2; void K_JAUH; void K_AKHIR2;
