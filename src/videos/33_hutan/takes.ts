// CAMERA - "Jangan Memanggil Nama di Hutan". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | hutan (one take of 76 s) | sore. az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {A_ROTAN, B_ROTAN, A_CERITA, BEO_LUAR, RIMBUN, SEMAK, POHON, L_SETAN, type V3} from './hutanData';
import {T, LARI, PELUK, NAIK, KELUAR} from './waktu';
import {kupuNow} from './stage';
export const PROPS: Props = {
  get kupu(): [V3, number | V3] { return [kupuNow(), 0.2]; },
  rimbun: [[RIMBUN[0], RIMBUN[1], RIMBUN[2]] as V3, [0.56, 0.46, 0.1] as V3],
  beo: [[BEO_LUAR[0], BEO_LUAR[1] + 0.26, BEO_LUAR[2]] as V3, [0.3, 0.32, 0.1] as V3],
  semak: [[SEMAK[0], 0.55, SEMAK[2]] as V3, [0.72, 0.55, 0.2] as V3],
  batangp: [[POHON.x - 0.1, 0.9, POHON.z + 0.5] as V3, [0.5, 0.8, 0.1] as V3],
  setanl: [[L_SETAN[0], 0.95, L_SETAN[2]] as V3, [0.55, 0.8, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const BN = `pos:${A_ROTAN[0] - 0.42},2.1,${A_ROTAN[2] - 0.25},0.44`, BK = `pos:${B_ROTAN[0] + 0.42},1.52,${B_ROTAN[2] - 0.2},0.42`, BC = `pos:${A_CERITA[0] - 0.42},2.16,${A_CERITA[2] - 0.2},0.45`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Buyung shouts a name, a silly spirit behind him shouts back', keys: [
    K(R.thumb, ['pos:1.42,0.92,0.4,0.66'], 'MCU', 2, 4, 46, {sy: -0.3, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: elder and youth under the trees -> the youth shouts -> the spirit behind the trunk answers', keys: [
    K(R.legenda, ['tetuamelayu', 'bujangmelayu'], 'MS', 6, 5, 50, {push: 1.05}),
    K(T.memanggil - 0.25, ['bujangmelayu', 'pos:1.95,1.95,0.3,0.32'], 'MS', -6, 4, 48, d(0.15, 0.6, 1.05)),
    K(T.nanti + 0.1, ['bujangmelayu', 'prop:setanl', 'pos:3.3,2.0,0.1,0.2'], 'MS', 5, 4, 50, d(0.15, 0.7, 1.05))]},
  {name: 'hutan', why: 'cut (that afternoon, the forest, one take)', keys: [
    K(R.hutan, ['buyung', 'atukleman'], 'FS', 12, 7, 52, {push: 1.04}),
    K(T.mencari - 0.1, ['atukleman', 'buyung'], 'MS', -6, 5, 48, d(0.15, 0.7, 1.04)),
    K(T.hutannya + 0.05, ['pos:-4.2,2.5,-1.2,1.7'], 'FS', 4, -9, 58, d(0.2, 0.9, 1.05)),
    K(T.pohonnya + 0.35, ['buyung', 'pos:-3.7,1.5,0.3,0.3'], 'MS', -8, 3, 48, d(0.15, 0.7, 1.05)),
    K(T.atuk2 + 0.05, ['atukleman', 'buyung'], 'MS', 6, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.jangan2 - 0.05, 'arms:atukleman', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.jangan3 - 0.15, ['atukleman', BN], 'MS', 6, 5, 50, d(0.15, 0.6, 1.04)),
    K(T.menyahut2E + 0.1, 'arms:buyung', 'MCU', -8, 4, 44, d(0.12, 0.5, 1.05)),
    K(T.nanti3 - 0.1, ['buyung', BK], 'MS', 6, 4, 48, d(0.15, 0.6, 1.04)),
    K(LARI[0] - 0.25, ['buyung', 'prop:kupu'], 'FS', -4, 6, 50, d(0.15, 0.6, 1.03)),
    K(T.menoleh - 0.25, ['buyung', 'prop:kupu'], 'MS', 6, 5, 46, d(0.15, 0.6, 1.03)),
    K(T.atuk3 - 0.1, ['buyung', 'pos:0.1,0.7,0.3,0.45', 'pos:1.85,0.9,0.5,0.25'], 'FS', -12, 8, 48, d(0.15, 0.8, 1.03)),
    K(T.berteriak - 0.35, ['arms:buyung'], 'MCU', 6, 4, 44, d(0.15, 0.6, 1.04)),
    K(T.atuuk1 - 0.12, ['buyung', 'pos:1.5,1.72,0.3,0.34'], 'MS', -4, 4, 50, d(0.08, 0.35, 1.03)),
    K(T.atuuk1E + 0.35, ['buyung', 'pos:1.5,2.1,0.2,0.3'], 'FS', 5, 5, 52, d(0.15, 0.8, 1.05)),
    K(T.dari + 0.1, ['prop:rimbun', 'pos:1.8,2.1,0,0.3'], 'FS', -6, -6, 50, d(0.15, 0.8, 1.06)),
    K(T.atuuk2 - 0.12, ['prop:rimbun', 'pos:1.62,2.1,0.35,0.5'], 'FS', 5, -4, 48, {...d(0.1, 0.4, 1.05), sy: -0.34}),
    K(T.gasp - 0.15, 'arms:buyung', 'MCU', -6, 4, 44, d(0.12, 0.4, 1.05)),
    K(T.siapa - 0.1, ['buyung', 'prop:rimbun'], 'FS', 5, 2, 54, d(0.15, 0.7, 1.03)),
    K(T.siapa2 - 0.05, ['buyung', 'prop:rimbun', 'pos:2.0,3.1,-0.9,0.9'], 'FS', -5, -2, 56, d(0.1, 0.45, 1.05)),
    K(PELUK[0] + 0.1, ['buyung', 'prop:batangp'], 'MS', 8, 4, 48, d(0.12, 0.5, 1.05)),
    K(T.ampun - 0.1, ['buyung', 'pos:2.95,0.62,0.2,0.2'], 'MS', -8, 3, 44, d(0.12, 0.5, 1.05)),
    K(T.aku - 0.05, ['buyung', 'pos:1.56,1.42,0.1,0.42'], 'MS', 4, 4, 48, d(0.12, 0.5, 1.04)),
    K(T.semak - 0.15, ['prop:semak', 'pos:0.24,1.35,-0.6,0.3'], 'MS', -8, 5, 46, d(0.15, 0.6, 1.05)),
    K(T.menunjuk - 0.1, ['atukleman', 'prop:rimbun', 'buyung'], 'FS', -4, 3, 56, d(0.15, 0.7, 1.03)),
    K(T.tawa - 0.12, 'arms:atukleman', 'MCU', 6, 4, 48, d(0.12, 0.5, 1.04)),
    K(T.itu3 + 0.1, ['buyung', 'prop:rimbun', 'prop:beo'], 'FS', -5, 0, 50, d(0.15, 0.7, 1.05)),
    K(T.hitam - 0.12, 'prop:beo', 'MCU', 6, -2, 42, d(0.12, 0.5, 1.05)),
    K(T.kecil - 0.12, ['prop:beo', `pos:${BEO_LUAR[0] - 0.3},${BEO_LUAR[1] + 0.2},${BEO_LUAR[2]},0.2`], 'MCU', -6, -2, 44, d(0.12, 0.5, 1.04)),
    K(T.paruhnya - 0.1, [`pos:${BEO_LUAR[0] + 0.04},${BEO_LUAR[1] + 0.3},${BEO_LUAR[2]},0.24`], 'MCU', 6, -2, 42, d(0.12, 0.5, 1.06)),
    K(T.itu4 - 0.1, ['atukleman', 'buyung', 'prop:beo'], 'FS', -4, 4, 56, d(0.15, 0.7, 1.05)),
    K(T.bukan - 0.1, ['atukleman', BC], 'MS', 6, 4, 50, d(0.15, 0.7, 1.04)),
    K(T.tapi - 0.1, ['atukleman', BC, 'buyung'], 'FS', -6, 5, 52, d(0.15, 0.6, 1.04)),
    K(T.kalau - 0.1, ['atukleman', 'buyung', 'prop:beo'], 'FS', 6, 3, 52, d(0.15, 0.7, 1.04)),
    K(T.kita2 - 0.1, ['atukleman', BC], 'MS', -6, 4, 50, d(0.15, 0.6, 1.04)),
    K(T.tetaplah - 0.15, ['atukleman', 'buyung', BC], 'FS', 5, 5, 52, d(0.15, 0.7, 1.05)),
    K(T.mungkin - 0.1, ['atukleman', 'buyung'], 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.tapi2 - 0.05, ['atukleman', 'buyung'], 'MS', 6, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.itu6 - 0.1, ['buyung', 'atukleman'], 'MS', -6, 4, 46, d(0.15, 0.7, 1.06))]},
  {name: 'sore', why: 'cut (another day, a golden afternoon): he walks close to Atuk -> the beo -> it shouts his own words', keys: [
    K(R.sore, ['atukleman', 'buyung'], 'FS', 12, 6, 50, {push: 1.04}),
    K(T.selalu + 0.3, ['atukleman', 'buyung'], 'MS', -6, 5, 48, d(0.15, 0.8, 1.04)),
    K(T.dan2 + 0.05, ['prop:beo', 'pos:1.2,1.9,0,0.3'], 'FS', 5, -3, 50, d(0.2, 0.8, 1.05)),
    K(T.setiap - 0.05, 'prop:beo', 'MCU', -6, -2, 44, d(0.15, 0.6, 1.05)),
    K(T.ampun2 - 0.12, ['prop:beo', 'pos:1.35,3.15,0,0.62'], 'FS', 5, -3, 48, d(0.12, 0.45, 1.04)),
    K(T.setan5E + 0.02, ['atukleman', 'buyung', 'prop:beo', 'pos:1.35,3.2,0,0.3'], 'FS', -3, 3, 56, d(0.12, 0.6, 1.04))]},
];
void KELUAR; void NAIK;
export const KICKS: Kick[] = [{t: T.atuuk1, a: 0.3, z: 0.03}, {t: T.atuuk2, a: 0.2, z: 0.015}, {t: T.siapa2, a: 0.25, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
