// CAMERA - "Jangan Menyebut Buaya di Sungai". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | sungai (one take of 73 s) | akhir | rumah. az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {WY, LX, RX, IGO, IGO_P, KAKEK, LOG, TOKP, EMBER, BANGKU, L_BUAYA, type V3} from './data';
import {T, BANGUN, BAYANG, MUNCUL, LEMPAR} from './waktu';
export const PROPS: Props = {
  sampan: [[0, 0.3, 0] as V3, [1.9, 0.4, 0.4] as V3],
  punggung: [[LOG[0], WY + 0.12, LOG[2]] as V3, [1.05, 0.2, 0.2] as V3],
  kiri: [[LOG[0] - 0.62, WY + 0.1, LOG[2]] as V3, [0.42, 0.2, 0.2] as V3],
  kanan: [[LOG[0] + 0.75, WY + 0.2, LOG[2]] as V3, [0.62, 0.32, 0.2] as V3],
  buayal: [[L_BUAYA[0] - 0.05, 0.2, L_BUAYA[2]] as V3, [0.85, 0.42, 0.1] as V3],
  bangku: [[BANGKU[0], BANGKU[1] + 0.05, BANGKU[2] + 0.1] as V3, [1.4, 0.3, 0.2] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const BK = `pos:${KAKEK[0] - 0.36},1.86,-0.2,0.48`, BI = `pos:${IGO[0] + 0.42},1.62,-0.2,0.48`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Igo on the bench of the boat, a crocodile beside it', keys: [
    K(R.thumb, ['pos:0.02,0.5,0.6,0.66'], 'MCU', 4, 7, 46, {sy: -0.4, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy shouts on the river, the elder warns -> the crocodile comes', keys: [
    K(R.legenda, ['anaktaman', 'tetuataman'], 'FS', 10, 8, 50, {push: 1.05}),
    K(T.jangan - 0.05, ['anaktaman', 'tetuataman', `pos:${LX - 0.6},1.5,0.1,0.25`], 'MS', -6, 6, 50, d(0.15, 0.7, 1.05)),
    K(T.nanti + 0.05, ['anaktaman', 'tetuataman', 'prop:buayal'], 'FS', 6, 10, 50, {...d(0.15, 0.8, 1.06), sy: 0.1})]},
  {name: 'sungai', why: 'cut (that morning, one take): the wide river -> the whispered warning -> the shouts -> the bump -> the back -> the knocks -> the lesson', keys: [
    K(R.sungai, ['prop:sampan', 'igo', 'kakeklunsa'], 'FS', 14, 9, 52, {push: 1.05}),
    K(T.igo - 0.05, 'arms:igo', 'MS', -8, 5, 46, d(0.2, 0.9, 1.05)),
    K(T.kakek - 0.05, ['igo', 'kakeklunsa'], 'FS', 4, 6, 50, d(0.15, 0.8, 1.05)),
    K(T.sungainya - 0.05, ['prop:sampan', 'pos:0.4,1.9,0,1.5'], 'WS', -26, 14, 54, d(0.2, 1.1, 1.04)),
    K(T.airnya - 0.05, ['pos:-1.8,0.05,1.12,0.36', 'igo'], 'MS', -16, 12, 48, d(0.15, 0.9, 1.05)),
    K(T.kakek2 - 0.1, ['kakeklunsa', 'igo'], 'MS', 8, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.di - 0.05, 'arms:kakeklunsa', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.jangan2 - 0.05, ['kakeklunsa', 'igo'], 'MS', 6, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.merasa - 0.3, ['kakeklunsa', 'igo', BK], 'FS', -4, 5, 50, d(0.15, 0.7, 1.05)),
    K(T.tawa - 0.1, 'arms:igo', 'MCU', -8, 4, 44, d(0.12, 0.5, 1.05)),
    K(T.kusuruh - 0.15, ['igo', BI], 'MS', 6, 4, 50, d(0.15, 0.7, 1.05)),
    K(T.igo3 - 0.05, ['igo', 'kakeklunsa'], 'FS', -10, 5, 52, d(0.15, 0.7, 1.05)),
    K(T.bua1 - 0.1, ['igo', 'pos:-0.6,1.78,0.2,0.55'], 'MS', -4, 0, 50, d(0.12, 0.6, 1.07)),
    K(T.bua1E + 0.05, ['igo', 'kakeklunsa', 'pos:-0.36,1.8,0.2,0.62'], 'FS', 10, 6, 52, d(0.15, 0.7, 1.05)),
    K(BAYANG[0] + 0.42, ['igo', 'kakeklunsa', 'pos:-0.9,-0.1,1.4,0.7'], 'FS', -14, 20, 52, d(0.15, 0.8, 1.06)),
    K(T.duk - 0.08, ['igo', 'kakeklunsa', 'pos:0.02,1.6,0.5,0.4'], 'FS', 4, 8, 52, d(0.06, 0.3, 1.02)),
    K(T.gasp - 0.05, 'arms:igo', 'MCU', -8, 5, 44, d(0.12, 0.55, 1.06)),
    K(T.samping - 0.05, ['igo', 'kakeklunsa', 'prop:punggung'], 'FS', -16, 18, 50, d(0.15, 0.8, 1.05)),
    K(T.punggung - 0.05, ['prop:punggung', 'igo', 'kakeklunsa'], 'FS', 12, 16, 52, d(0.15, 0.8, 1.05)),
    K(T.gelap - 0.1, ['igo', 'prop:kiri'], 'MS', 16, 12, 46, d(0.12, 0.6, 1.04)),
    K(T.kasar - 0.1, ['igo', `pos:${LOG[0] - 0.42},${WY + 0.1},${LOG[2]},0.36`], 'MS', -8, 11, 46, d(0.12, 0.7, 1.05)),
    K(T.bergerigi - 0.1, ['prop:punggung', 'igo', 'kakeklunsa'], 'FS', -12, 14, 52, d(0.12, 0.7, 1.05)),
    K(T.kakek3 - 0.1, ['igo', 'kakeklunsa'], 'MS', 6, 5, 48, d(0.12, 0.5, 1.05)),
    K(T.buayanya - 0.05, ['igo', 'prop:punggung'], 'FS', -8, 12, 52, d(0.12, 0.6, 1.05)),
    K(T.ampun - 0.05, 'arms:igo', 'MCU', 8, 4, 44, d(0.12, 0.6, 1.05)),
    K(T.ini - 0.1, ['igo', `pos:${EMBER[0] - 0.04},0.4,0.1,0.14`, `pos:${IGO_P[0] - 0.36},1.1,0.3,0.08`], 'MS', -9, 6, 46, d(0.12, 0.6, 1.04)),
    K(LEMPAR[0] - 0.2, ['igo', 'prop:punggung', 'kakeklunsa'], 'FS', 10, 14, 54, d(0.15, 0.6, 1.05)),
    K(T.kakek4 - 0.05, ['kakeklunsa', 'igo', `pos:${TOKP[0]},0.1,${TOKP[2]},0.2`], 'FS', -10, 10, 50, d(0.15, 0.8, 1.05)),
    K(T.tok1 - 0.3, ['igo', 'kakeklunsa', 'pos:0.4,1.48,0.1,0.3', `pos:${TOKP[0] - 0.1},0.1,${TOKP[2]},0.3`], 'MS', 8, 9, 48, d(0.12, 0.6, 1.05)),
    K(T.tawa2 - 0.12, ['kakeklunsa', 'igo'], 'MS', 4, 5, 48, d(0.12, 0.5, 1.05)),
    K(T.bunyinya - 0.05, ['igo', 'kakeklunsa'], 'FS', -10, 6, 50, d(0.15, 0.7, 1.05)),
    K(T.ini2 - 0.1, ['prop:kanan', 'kakeklunsa'], 'FS', 14, 14, 52, d(0.12, 0.7, 1.06)),
    K(T.hanyutE - 0.15, ['igo', 'kakeklunsa'], 'MS', -8, 5, 46, d(0.12, 0.5, 1.05)),
    K(T.menyebut2 - 0.1, ['kakeklunsa', 'igo', BK], 'FS', 6, 5, 50, d(0.15, 0.7, 1.05)),
    K(T.tapi - 0.08, ['kakeklunsa', 'igo'], 'MS', -8, 5, 48, d(0.15, 0.7, 1.04)),
    K(T.kita + 0.05, ['kakeklunsa', 'igo', BK], 'FS', 4, 5, 50, d(0.15, 0.7, 1.05)),
    K(T.kalau2 - 0.08, ['kakeklunsa', 'igo', BK], 'FS', -10, 6, 52, d(0.15, 0.8, 1.05)),
    K(T.sampannya - 0.1, ['kakeklunsa', 'igo', BK], 'FS', 6, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.mungkin - 0.25, ['igo', 'kakeklunsa', 'pos:-0.1,0.05,0.92,0.4'], 'FS', -10, 12, 52, d(0.2, 0.8, 1.05)),
    K(T.tapi2 - 0.05, ['kakeklunsa', 'igo'], 'MS', 8, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.itu5 - 0.1, ['igo', 'kakeklunsa'], 'MCU', -4, 4, 48, d(0.15, 0.7, 1.06))]},
  {name: 'akhir', why: 'cut (another day, golden light): Igo sits still and fishes -> he looks for the log', keys: [
    K(R.akhir, ['prop:sampan', 'igo', 'kakeklunsa'], 'FS', 12, 9, 52, {push: 1.05}),
    K(T.igo6 - 0.05, 'arms:igo', 'MS', -8, 5, 46, d(0.15, 0.8, 1.05)),
    K(T.dan - 0.05, ['igo', 'kakeklunsa', 'pos:-0.3,-0.05,1.1,0.3'], 'FS', 4, 14, 50, d(0.15, 0.7, 1.05))]},
  {name: 'rumah', why: 'cut (their yard): the log is a bench with a painted face -> its name', keys: [
    K(R.rumah, ['igo', 'kakeklunsa', 'pos:-1.12,0.4,0.7,0.3'], 'FS', 10, 6, 48, {push: 1.05, sy: -0.08}),
    K(T.namanya - 0.05, ['igo', 'kakeklunsa', 'pos:-1.1,0.4,0.7,0.24'], 'MS', -36, 7, 46, {...d(0.15, 0.8, 1.07), sy: -0.06})]},
];
void BANGUN; void MUNCUL; void RX;
export const KICKS: Kick[] = [{t: T.duk, a: 0.6, z: 0.05}, {t: T.si, a: 0.25, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
