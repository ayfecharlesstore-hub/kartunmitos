// CAMERA - "Jangan Bertengkar, Nanti Jadi Monyet". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | meja (the dining room, one take of 78 s) | siang (another
// noon). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {TX, RZ0, JX, JN, PX, TOP, KURSI, MBAH_B, MON_K, MON_S, L_A, L_I, L_R, type V3} from './monyetData';
import {T, LEPAS, MENDARAT, TARUH, HILANG, BELAH, BALIK, PUFF, LOMPAT} from './waktu';
import {monNow} from './stage';
export const PROPS: Props = {
  get kera(): [V3, number | V3] { return [monNow(), [0.36, 0.52, 0.1]]; },
  kerak: [[MON_K[0], MON_K[1] + 0.42, MON_K[2]] as V3, [0.36, 0.52, 0.1] as V3],
  kursi: [[KURSI.x, 0.5, KURSI.z] as V3, [0.32, 0.36, 0.1] as V3],
  pisang1: [[0, TOP + 0.08, -0.7] as V3, [0.3, 0.16, 0.1] as V3],
  piring: [[0, TOP + 0.08, -0.7] as V3, [0.5, 0.2, 0.1] as V3],
  rebut: [[0, 0.62, 0.0] as V3, [0.34, 0.2, 0.1] as V3],
  jendela: [[JX, (JN.y0 + JN.y1) / 2, RZ0] as V3, [0.6, 0.5, 0.1] as V3],
  pintu: [[PX, 0.95, RZ0] as V3, [0.42, 0.9, 0.1] as V3],
  monl: [[(L_A[0] + L_I[0]) / 2, 0.5, L_R[2]] as V3, [0.86, 0.5, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const BN = `pos:-0.64,1.84,${MBAH_B[2] - 0.12},0.46`, IP = `pos:${JX},1.3,${RZ0},0.28`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Tono tugs a banana against a monkey in his sister\'s hat, Mbah shocked behind', keys: [
    K(R.thumb, ['pos:0.02,0.7,0.1,0.58'], 'MS', 0, 3, 46, {sy: -0.4, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: two children tug at a banana, the elder warns -> puff, two monkeys', keys: [
    K(R.legenda, ['bocahjwa', 'bocahjwi', 'simbahjw'], 'FS', 6, 6, 50, {push: 1.05}),
    K(T.jangan - 0.06, ['simbahjw', 'bocahjwi', 'bocahjwa'], 'MS', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.nanti - 0.2, ['prop:monl', 'simbahjw'], 'MS', 5, 5, 50, d(0.15, 0.5, 1.07))]},
  {name: 'meja', why: 'cut (noon, the dining room, one take)', keys: [
    K(R.meja, ['tonokp', 'tinikp', `pos:${JX},1.6,${RZ0},0.3`], 'MS', 10, 7, 52, {push: 1.05}),
    K(T.tinggal - 0.1, ['prop:pisang1'], 'MCU', -6, 12, 44, d(0.15, 0.7, 1.05)),
    K(T.tono - 0.45, ['tonokp', 'tinikp'], 'MS', 4, 5, 50, d(0.15, 0.6, 1.05)),
    K(T.kiri - 0.05, ['tonokp', 'tinikp'], 'MCU', -12, 4, 47, d(0.12, 0.5, 1.04)),
    K(T.menarik2 + 0.15, ['tinikp', 'tonokp'], 'MCU', 12, 4, 47, d(0.12, 0.5, 1.04)),
    K(T.punyaku - 0.2, ['tonokp', 'tinikp', 'pos:0,1.35,0,0.5'], 'MS', 0, 4, 50, d(0.12, 0.5, 1.05)),
    K(T.mbah - 0.1, ['mbahkarso', 'tonokp', 'tinikp'], 'MS', -7, 6, 52, d(0.15, 0.7, 1.04)),
    K(T.sudah - 0.25, ['mbahkarso', 'tonokp', 'tinikp'], 'MS', 7, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.nanti2 - 0.3, ['mbahkarso', BN, IP, 'tonokp', 'tinikp'], 'MS', -6, 4, 50, d(0.15, 0.7, 1.04)),
    K(T.tawa - 0.15, ['tonokp', 'tinikp'], 'MS', 6, 4, 48, d(0.15, 0.6, 1.05)),
    K(T.monyet3 - 0.15, ['tonokp', 'tinikp', 'mbahkarso', IP], 'MS', -5, 5, 50, d(0.15, 0.7, 1.04)),
    K(T.tini2 - 0.15, ['tinikp', 'tonokp'], 'MS', 8, 4, 48, d(0.15, 0.6, 1.05)),
    K(LEPAS - 0.15, ['tinikp', 'prop:kursi', 'tonokp'], 'MS', -12, 6, 50, d(0.12, 0.5, 1.03)),
    K(T.lalu - 0.05, ['prop:kursi', 'prop:pintu'], 'FS', -8, 6, 50, d(0.15, 0.7, 1.03)),
    K(TARUH - 0.35, ['tonokp', 'prop:piring'], 'MS', 8, 6, 48, d(0.15, 0.7, 1.03)),
    K(33.1, ['tonokp', 'prop:piring', 'pos:0.55,0.8,-1.1,0.3'], 'MS', 2, 7, 50, d(0.15, 0.7, 1.05)),
    K(T.terdengar - 0.15, 'tonokp', 'MCU', -8, 4, 44, d(0.15, 0.7, 1.06)),
    K(T.nyam - 0.25, ['tonokp', 'pos:-0.1,1.15,-0.2,0.24'], 'MCU', 5, 4, 46, d(0.12, 0.5, 1.05)),
    K(T.gasp - 0.1, ['tonokp'], 'MS', -4, 4, 46, d(0.1, 0.4, 1.05)),
    K(T.di2 - 0.02, ['prop:kerak', 'tonokp'], 'MCU', 6, 5, 50, d(0.12, 0.55, 1.06)),
    K(T.monyet4 - 0.2, 'prop:kerak', 'MCU', -8, 4, 44, d(0.15, 0.7, 1.08)),
    K(T.tolong - 0.12, ['tonokp', 'prop:kerak'], 'MCU', 5, 5, 50, d(0.12, 0.5, 1.04)),
    K(T.tini6 - 0.05, ['tonokp', 'prop:kerak'], 'MS', -10, 4, 48, d(0.15, 0.6, 1.06)),
    K(T.semua - 0.3, ['tonokp', 'prop:kerak'], 'MS', 8, 5, 47, d(0.15, 0.7, 1.05)),
    K(T.tiba - 0.02, ['tonokp', 'prop:kerak', 'prop:pintu'], 'FS', -6, 6, 52, d(0.15, 0.75, 1.04)),
    K(T.kak - 0.15, ['tinikp', 'prop:kerak', 'tonokp'], 'MS', 8, 4, 48, d(0.15, 0.6, 1.05)),
        K(56.3, ['mbahkarso', 'tonokp'], 'MS', 7, 5, 50, d(0.15, 0.7, 1.05)),
    K(T.monyet6 - 0.2, ['mbahkarso', 'prop:kerak', 'tonokp'], 'MS', -6, 5, 52, d(0.15, 0.7, 1.04)),
    K(T.kalian2 - 0.1, ['mbahkarso', 'tonokp'], 'MS', 5, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.pisangnya2 - 0.1, ['prop:kerak', 'pos:1.08,0.8,-0.7,0.2'], 'MCU', -16, 4, 46, d(0.12, 0.55, 1.07)),
    K(T.tawa3 - 0.05, ['mbahkarso', 'tonokp', 'prop:kerak'], 'MS', 6, 6, 52, d(0.15, 0.7, 1.04)),
    K(T.bertengkar4 - 0.1, ['mbahkarso', BN, 'tonokp', 'tinikp'], 'MS', -6, 5, 50, d(0.15, 0.7, 1.04)),
    K(T.tapi - 0.1, ['mbahkarso', BN, 'tonokp', 'tinikp'], 'MS', 6, 5, 50, d(0.15, 0.6, 1.05)),
    K(T.pisang3 - 0.2, ['mbahkarso', 'tonokp', 'tinikp'], 'MS', -7, 4, 46, d(0.15, 0.6, 1.06)),
        K(T.duadua + 0.1, ['tonokp', 'tinikp', BN], 'MS', -6, 4, 48, d(0.15, 0.6, 1.06)),
    K(T.mungkin - 0.1, ['mbahkarso', 'tonokp', 'tinikp', 'prop:kerak'], 'MS', 6, 5, 50, d(0.15, 0.7, 1.04)),
    K(BALIK - 0.35, ['tinikp', 'prop:kerak', 'tonokp'], 'MS', -5, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.itu4 - 0.15, ['tonokp', 'tinikp', 'mbahkarso', 'prop:kerak'], 'MS', 3, 5, 48, d(0.15, 0.7, 1.05))]},
  {name: 'siang', why: 'cut (another noon): the two share -> the monkey at the window -> on the stool with a plate -> three fingers', keys: [
    K(R.siang, ['tonokp', 'tinikp'], 'MS', 8, 7, 50, {push: 1.06}),
    K(T.tono6 - 0.15, 'tonokp', 'MCU', 10, 4, 46, d(0.15, 0.6, 1.04)),
    K(T.selalu + 0.1, ['tinikp', 'tonokp'], 'MS', -5, 6, 48, d(0.15, 0.6, 1.05)),
    K(T.dan2 - 0.1, ['prop:jendela', 'tinikp'], 'MS', -6, 5, 50, d(0.15, 0.7, 1.04)),
    K(LOMPAT - 0.1, ['tonokp', 'tinikp', `pos:${MON_S[0]},0.95,${MON_S[2]},0.4`], 'MS', 4, 6, 50, d(0.15, 0.7, 1.04)),
    K(T.minta - 0.15, `pos:${MON_S[0]},0.95,${MON_S[2]},0.52`, 'MCU', -6, 5, 46, d(0.15, 0.6, 1.05)),
    K(T.tiga + 0.12, ['tonokp', 'tinikp', `pos:${MON_S[0]},1.05,${MON_S[2]},0.5`], 'MS', 2, 6, 50, d(0.12, 0.6, 1.03))]},
];
void MENDARAT; void HILANG; void PUFF; void TX;
export const KICKS: Kick[] = [{t: T.gasp, a: 0.3, z: 0.03}, {t: PUFF + 0.1, a: 0.2, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
