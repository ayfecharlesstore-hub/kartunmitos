// CAMERA - "Kalau Ada Burung Hantu di Atap, Ada Kabar Buruk". Cut ONLY when time / place changes: thumb | malam1 (the lane, Friday
// night) | pagi (the lane next morning: warung -> pos ronda, one dolly) | malam2 | malam3 | loteng (the attic) | sawah | akhir (the lane
// by day). The houses face +z, so the lane cameras sit at az ~0-30 (camera on the lane side); the owl on the roof is shot from below
// (negative el). In the attic the camera stays under the roof (CAM_SOLIDS has the slopes).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {RONDA} from '../04_gerhana/gerhanaData';
import {OWL_ROOF, HATCH, VENT, RUBUHA_SAWAH, RUBUHA_ROOF} from './hantuData';
export const PROPS: Props = {
  atap: [[7.6, 3.9, -0.4], [1.6, 0.6, 0.6]],
  owl: [[OWL_ROOF[0], OWL_ROOF[1] + 0.3, OWL_ROOF[2]], 0.35],
  lorong: [[4, 1.2, 6], [5, 1.0, 1]],
  warung: [[2.6, 1.3, 2.8], [2.0, 1.1, 0.8]],
  ronda: [[RONDA.x, 1.0, RONDA.z + 0.7], [1.8, 1.0, 0.9]],
  hatch: [[HATCH[0], 0.5, HATCH[2]], 0.6],
  karung: [[61.7, 0.4, -1.0], [0.45, 0.3, 0.35]],
  vent: [[VENT[0] - 0.12, VENT[1] - 0.1, VENT[2]], 0.35],
  rubuha1: [[RUBUHA_SAWAH[0], 4.4, RUBUHA_SAWAH[2]], 0.5],
  rubuha2: [[RUBUHA_ROOF[0], RUBUHA_ROOF[1] + 0.4, RUBUHA_ROOF[2]], 0.5],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.1, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail: the white owl staring down from Pak Karyo\'s roof, the couple below aghast', keys: [
    K(R.thumb, 'prop:owl', 'MS', 12, -12, 50, {sy: -0.3})]},
  {name: 'malam1', why: 'Friday night on the lane: the roofs and the moon -> Nenek telling two kids on her balai -> the empty lane -> the owl flies in and lands -> its big eyes from below -> Bu Karyo pale, "itu pertanda" -> Pak Karyo pretends calm -> can\'t sleep', keys: [
    K(R.malam1, 'prop:atap', 'WS', 12, 6, 60, {push: 1.05}),
    K(2.6, 'prop:atap', 'MS', 22, -4, 54, d(0.15, 0.9, 1.04)),
    K(5.58, ['nenek', 'anak1', 'anak3'], 'MS', 20, 10, 60, pp(0.15, 1.0)),
    K(7.6, 'nenek', 'MCU', 12, 6, 44, d(0.15, 0.6, 1.05)),
    K(9.2, ['anak1', 'anak3'], 'MS', 352, 8, 54, d()),
    K(11.32, 'prop:lorong', 'MS', 62, 22, 60, d(0.15, 1.0, 1.02)),
    K(13.5, 'prop:atap', 'WS', 14, 10, 62, pp(0.15, 0.9)),
    K(15.6, 'prop:atap', 'MS', 6, -6, 52, d()),
    K(18.04, 'prop:owl', 'MCU', 12, -14, 40, d(0.15, 0.7, 1.05)),
    K(19.88, 'prop:owl', 'CU', 2, -18, 36, d(0.1, 0.5, 1.05)),
    K(21.68, 'bukaryo', 'MCU', 20, 6, 44, pp(0.15, 0.8)),
    K(22.94, ['bukaryo', 'karyo'], 'MS', 14, 8, 56, d()),
    K(24.66, 'karyo', 'MCU', 8, 6, 44, d(0.15, 0.6, 1.05)),
    K(26.08, ['karyo', 'prop:owl'], 'MS', 352, -8, 60, pp(0.15, 0.9))]},
  {name: 'pagi', why: 'cut (next morning, the lane): the warung -> the mothers whispering, glancing at the roof -> one dolly down the lane to the pos ronda -> Pak RT: "siapa yang kena, ya?" -> the men worried', keys: [
    K(R.pagi, 'prop:warung', 'MS', 15, 10, 60, {push: 1.04}),
    K(29.92, ['ibu1', 'ibu3', 'narti'], 'MS', 10, 8, 58, d()),
    K(31.6, 'prop:ronda', 'WS', 18, 10, 60, pp(0.15, 1.1)),
    K(33.36, 'pakrt', 'MCU', 30, 6, 44, d(0.15, 0.6, 1.05)),
    K(34.3, ['peronda1', 'peronda2', 'pakrt'], 'MS', 8, 10, 60, d())]},
  {name: 'malam2', why: 'cut (the second night): the owl on the roof again, Pak Karyo peeking out of his door', keys: [
    K(R.malam2, 'prop:owl', 'MS', 22, -10, 50, {push: 1.04}),
    K(36.0, 'prop:owl', 'MCU', 14, -12, 40, d(0.15, 0.6, 1.05))]},
  {name: 'malam3', why: 'cut (the third night): the owl hooting, close -> both of them in the doorway, aghast', keys: [
    K(R.malam3, 'prop:owl', 'CU', 352, -16, 36, {push: 1.05}),
    K(37.7, ['karyo', 'bukaryo'], 'MS', 10, 6, 56, d(0.15, 0.6, 1.03))]},
  {name: 'loteng', why: 'cut (the attic): Pak Karyo rises through the hatch -> the torch clicks on -> he creeps to the rice sacks -> dozens of rats -> the holed sacks -> the owl at the vent -> he gets it', keys: [
    K(R.loteng, 'prop:hatch', 'MS', 95, 14, 58, {push: 1.04}),
    K(41.48, 'karyo', 'MCU', 110, 6, 46, d(0.15, 0.6, 1.05)),
    K(42.18, 'karyo', 'MS', 150, 10, 58, pp(0.15, 0.9)),
    K(44.1, 'prop:karung', 'MCU', 330, 14, 50, d(0.15, 0.8, 1.03)),
    K(45.0, 'prop:karung', 'CU', 350, 20, 44, d(0.15, 0.6, 1.05)),
    K(46.52, 'prop:vent', 'MCU', 270, 2, 44, wh(1.05)),
    K(48.52, 'karyo', 'MS', 120, 8, 54, wh(1.03))]},
  {name: 'sawah', why: 'cut (the rice fields by day): a rumah burung hantu on a pole -> the farmer on the dike points to it -> the owl peeks out', keys: [
    K(R.sawah, 'prop:rubuha1', 'MS', 20, -4, 56, {push: 1.04}),
    K(51.8, ['bapak', 'prop:rubuha1'], 'MS', 40, 4, 62, d(0.15, 0.8, 1.03)),
    K(53.48, 'prop:rubuha1', 'MCU', 12, -8, 40, d(0.15, 0.6, 1.05))]},
  {name: 'akhir', why: 'cut (the lane by day): the little rumah burung hantu on Pak Karyo\'s roof -> the couple smiling below -> the owl peeks -> a rat runs off down the lane', keys: [
    K(R.akhir, 'prop:rubuha2', 'MS', 10, -12, 48, {push: 1.04}),
    K(56.9, ['karyo', 'bukaryo'], 'MS', 8, 4, 58, pp(0.15, 0.9)),
    K(58.28, 'prop:rubuha2', 'MCU', 6, -14, 40, d(0.15, 0.6, 1.05)),
    K(60.42, ['karyo', 'bukaryo'], 'MS', 12, 6, 56, d())]},
];
export const KICKS: Kick[] = [{t: 44.1, a: 0.2, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
