// CAMERA - "Jangan Menduduki Batu Nisan". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | makam (that afternoon,
// one long take at the cemetery and its yard) | nyekar (another morning at the old grave) | akhir (from then on, an afternoon). Inside
// a take the framing changes every ~2-3 s and the camera never stops. Udin sits facing the yard (+z): his face is shot from the south
// (az -40..40). The cemetery's graves stand north (-z) of the front stones; cameras that look at the kids in the yard from behind Udin
// (az ~200) stand on the path just inside the front row, clear of the gapura posts and Mbah Darmo.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {G_OLD, OLD_N, NEST, RING, BENCH, GATE, STONE, SNAKE} from './nisanData';
export const PROPS: Props = {
  ring: [[RING[0], 0.05, RING[2]], 0.45],
  gapura: [[GATE.x, 1.2, GATE.z], 1.3],
  nisan: [[OLD_N.x, OLD_N.h * 0.55, OLD_N.z + 0.05], 0.3],
  nest: [[NEST[0] - 0.05, 0.16, NEST[2]], 0.22],
  stone: [[STONE[0] + 0.05, 0.1, STONE[2] + 0.15], 0.26],
  snake: [[SNAKE.x, 0.12, (SNAKE.z0 + SNAKE.z1) / 2], 0.6],
  oldgrave: [[G_OLD.x, 0.25, G_OLD.z], 1.0],
  benchant: [[BENCH.x + 0.05, BENCH.h + 0.05, BENCH.z + 0.1], 0.3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
const KIDS = ['udinkecil', 'sari', 'bima'];
const ALL = ['udinkecil', 'sari', 'bima', 'darmo'];
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Udin hopping and screaming in front of the old grave, ants on his legs, "AAAA!"; Sari and Bima scared', keys: [
    K(R.thumb, ['udinkecil', 'sari', 'bima'], 'MS', 8, 8, 40, {sy: -0.34})]},
  {name: 'legenda', why: 'sepia, what old people say: a young man sits on a nisan -> an old man on the path wags his finger: "jangan menduduki batu nisan" -> a cold mist swirls and the young man shivers: "nanti kesurupan"', keys: [
    K(R.legenda, ['pemuda', 'kakek'], 'MS', 24, 14, 52, {push: 1.04}),
    K(2.0, 'kakek', 'MCU', -28, 10, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(3.93, 'pemuda', 'MCU', 18, 8, 44, {...pp(0.15, 0.8, 1.05), blur: 6}),
    K(5.0, 'pemuda', 'MS', -6, 18, 52, {...d(), blur: 6})]},
  {name: 'makam', why: 'cut (that afternoon, the cemetery and its yard): the kids at the marbles in front of the cemetery -> Udin, Sari, Bima -> the ring -> the cemetery behind them -> "Capek" -> Udin walks to the old grave and sits on the nisan -> Mbah Darmo sweeping the path -> he warns Udin -> Udin laughs -> goes still -> shivers -> jumps up screaming -> "Kesurupan!" -> Sari and Bima run off -> Mbah Darmo comes up and laughs -> the shorts full of ants -> the nest under the nisan -> Udin scratches -> the kids come back -> Mbah Darmo explains: the cracked nisan, the ants, a scorpion, a little snake -> all of them', keys: [
    K(R.makam, [...KIDS, 'prop:gapura'], 'WS', 14, 30, 54, {push: 1.03}),
    K(7.34, 'udinkecil', 'MCU', 18, 16, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(8.02, ['sari', 'bima'], 'MS', -12, 18, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(9.58, ['prop:ring', 'udinkecil', 'sari'], 'MS', 10, 46, 50, {...pp(0.15, 0.8, 1.04), blur: 6}),
    K(10.41, [...KIDS, 'prop:oldgrave'], 'WS', 12, 20, 54, {...pp(0.15, 0.9, 1.02), blur: 6}),
    K(12.03, 'udinkecil', 'MS', 24, 14, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(12.75, 'udinkecil', 'MS', -34, 14, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(13.72, ['udinkecil', 'prop:nisan'], 'MS', 14, 10, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(14.57, 'udinkecil', 'MCU', 32, 12, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(15.5, 'darmo', 'MS', -30, 14, 50, {...wh(1.03)}),
    K(16.89, 'darmo', 'MCU', -12, 10, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(18.0, ['darmo', 'udinkecil'], 'MS', 28, 14, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(19.94, 'darmo', 'MCU', 2, 8, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(21.28, 'udinkecil', 'MCU', 22, 8, 44, {...wh(1.05)}),
    K(22.39, 'udinkecil', 'MS', -14, 12, 50, {...d(0.1, 0.5, 1.04), blur: 6}),
    K(24.92, ['udinkecil', 'darmo'], 'MS', 36, 14, 54, {...d(), blur: 6}),
    K(27.8, 'udinkecil', 'CU', 6, 6, 40, {...d(0.15, 0.9, 1.08), blur: 6}),
    K(30.33, 'udinkecil', 'MCU', -26, 8, 44, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(31.51, 'udinkecil', 'CU', 4, 6, 40, {...d(0.1, 0.4, 1.06), blur: 6}),
    K(32.22, 'udinkecil', 'MS', 10, 12, 54, {...d(0.1, 0.4, 1.03), blur: 6}),
    K(33.47, 'udinkecil', 'MS', 14, 14, 50, {...d(0.12, 0.5, 1.04), blur: 6}),
    K(34.05, ['bima', 'sari'], 'MS', 12, 12, 52, {...pp(0.1, 0.5, 1.04), blur: 6}),
    K(36.86, ['sari', 'bima'], 'WS', 18, 26, 54, {...d(0.15, 0.8, 1.02), blur: 6}),
    K(38.54, ['udinkecil', 'darmo'], 'MS', 14, 12, 54, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(40.18, 'darmo', 'MCU', -22, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(41.21, ['darmo', 'udinkecil'], 'MS', 22, 12, 52, {...d(0.1, 0.5, 1.03), blur: 6}),
    K(41.94, 'pos:1.75,0.2,0.66,0.26', 'CU', 6, 8, 40, {...d(0.15, 0.7, 1.06), blur: 6, ecu: true}),
    K(44.37, 'prop:nest', 'CU', 22, 22, 40, {...pp(0.15, 0.9, 1.05), blur: 6}),
    K(46.16, ['udinkecil', 'darmo'], 'MS', -12, 12, 54, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(47.46, 'udinkecil', 'MCU', 18, 28, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(48.6, ['sari', 'bima', 'udinkecil'], 'MS', 30, 14, 56, {...d(), blur: 6}),
    K(50.09, 'darmo', 'MCU', 22, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(51.97, ['darmo', 'udinkecil'], 'MS', 8, 12, 54, {...d(), blur: 6}),
    K(53.92, 'darmo', 'MCU', -8, 8, 44, {...d(0.15, 0.6, 1.05), blur: 6}),
    K(55.68, ['prop:nisan', 'darmo'], 'MS', -20, 16, 52, {...pp(0.15, 0.8, 1.03), blur: 6}),
    K(57.04, 'prop:nisan', 'CU', -10, 40, 40, {...d(0.15, 0.7, 1.06), blur: 6}),
    K(58.5, ALL, 'MS', 14, 16, 54, {...pp(0.15, 0.9, 1.02), blur: 6}),
    K(60.3, 'prop:nest', 'CU', -20, 55, 40, {...pp(0.12, 0.45, 1.05), blur: 6}),
    K(61.4, 'prop:stone', 'CU', 35, 40, 40, {...d(0.15, 0.5, 1.05), blur: 6}),
    K(62.75, 'prop:snake', 'MCU', -95, 52, 46, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(63.86, ALL, 'WS', 10, 24, 54, {...d(0.15, 0.9, 1.02), blur: 6})]},
  {name: 'nyekar', why: 'cut (another morning, the old grave): the four at the grave -> Udin sweeping -> Bima pours water -> all pray -> Mbah Darmo smiles at Udin -> crane up', keys: [
    K(R.nyekar, ALL, 'WS', 120, 30, 54, {push: 1.03}),
    K(66.73, 'udinkecil', 'MCU', 100, 10, 44, {...d(0.15, 0.7, 1.05), blur: 6}),
    K(68.06, ['bima', 'prop:oldgrave'], 'MS', 330, 14, 52, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(69.41, ['udinkecil', 'sari'], 'MS', 70, 12, 52, {...pp(0.15, 0.9, 1.03), blur: 6}),
    K(70.56, ['darmo', 'udinkecil'], 'MS', 34, 14, 54, {...d(), blur: 6}),
    K(71.9, ALL, 'WS', -15, 34, 54, {...pp(0.15, 1.0, 1.02), blur: 6})]},
  {name: 'akhir', why: 'cut (from then on, an afternoon): Udin walks up tired -> stops at the old grave and shakes his head -> sits on the bamboo bench -> an ant walks along the seat -> the ant -> he leaps up', keys: [
    K(R.akhir, 'udinkecil', 'MS', 20, 14, 50, {push: 1.04}),
    K(74.72, ['udinkecil', 'prop:nisan'], 'MS', -36, 14, 52, {...d(0.15, 0.7, 1.04), blur: 6}),
    K(76.23, 'udinkecil', 'MS', 28, 12, 50, {...d(0.15, 0.6, 1.03), blur: 6}),
    K(77.21, ['udinkecil', 'prop:benchant'], 'MS', 10, 14, 50, {...d(0.15, 0.6, 1.04), blur: 6}),
    K(77.94, 'prop:benchant', 'CU', 6, 22, 40, {...d(0.1, 0.4, 1.06), blur: 6}),
    K(78.48, 'udinkecil', 'MS', 12, 12, 52, {...d(0.08, 0.3, 1.03), blur: 6})]},
];
export const KICKS: Kick[] = [{t: 31.52, a: 0.12, z: 0.0}, {t: 33.47, a: 0.2, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
