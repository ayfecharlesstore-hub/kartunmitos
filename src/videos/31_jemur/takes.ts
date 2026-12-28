// CAMERA - "Jangan Menjemur Baju Malam Hari". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | jemur (the yard by night) | tidur (his room) | sepi (the
// shirt alone) | tengah (his room, midnight) | lendir (the yard, one take of 43 s) | siang (a bright day). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {HX, DX, TY, ZT, RZ0, JN, BAJU, SEMAK, PASAK, EMBER, LENGAN, KAMBING_J, KAMBING_S, L_BAJU, L_SETAN, A_CUCI, A_BICARA, N_TEGUR, N_SENTER, type V3} from './jemurData';
import {T, GANTUNG, MATA, MUNCUL, SOBEK, DATANG} from './waktu';
import {kambingNow} from './stage';
export const PROPS: Props = {
  get kambing(): [V3, number | V3] { return [kambingNow(), [0.62, 0.55, 0.1]]; },
  baju: [[BAJU[0], TY - 0.36, ZT] as V3, [0.52, 0.42, 0.1] as V3],
  bajul: [[L_BAJU[0], TY - 0.36, ZT] as V3, [0.5, 0.42, 0.1] as V3],
  setanl: [[L_SETAN[0], 1.35, ZT] as V3, [0.45, 0.46, 0.1] as V3],
  lengan: [[LENGAN[0] + 0.05, LENGAN[1] - 0.12, ZT] as V3, [0.3, 0.26, 0.1] as V3],
  semak: [[SEMAK[0], 0.42, SEMAK[2]] as V3, [0.52, 0.42, 0.2] as V3],
  kepalak: [[KAMBING_J[0] - 0.36, 0.92, ZT] as V3, [0.42, 0.46, 0.1] as V3],
  pasak: [[PASAK[0] - 0.1, 0.25, PASAK[2] + 0.1] as V3, [0.5, 0.32, 0.2] as V3],
  ember: [[EMBER[0], 0.16, EMBER[2]] as V3, [0.26, 0.2, 0.2] as V3],
  jendela: [[DX + (JN.x0 + JN.x1) / 2, (JN.y0 + JN.y1) / 2, RZ0] as V3, [0.56, 0.5, 0.1] as V3],
  kasur: [[DX - 0.05, 0.6, -1.1] as V3, [0.72, 0.36, 0.2] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const B1 = `pos:${A_CUCI[0] + 0.62},1.62,${A_CUCI[2] - 0.12},0.4`, B2 = `pos:${N_TEGUR[0] + 0.62},1.98,${N_TEGUR[2] - 0.12},0.41`, B3 = `pos:${A_BICARA[0] + 0.5},1.64,${A_BICARA[2] - 0.1},0.4`, BN = `pos:${N_SENTER[0] + 0.74},2.02,${N_SENTER[2] - 0.2},0.5`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: the shirt on the night line, the silly imp licking it, Awang horrified in front', keys: [
    K(R.thumb, [`pos:${BAJU[0] + 0.3},1.0,${ZT},0.72`], 'MCU', 2, 3, 48, {sy: -0.3, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: the youth at his washing, the elder warns -> the shirt -> the imp pops up and licks it', keys: [
    K(R.legenda, ['bujangmelayu', 'tetuamelayu', 'prop:bajul'], 'MS', 6, 6, 50, {push: 1.05}),
    K(T.jangan - 0.06, ['tetuamelayu', 'bujangmelayu'], 'MS', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.menjemur + 0.35, ['bujangmelayu', 'prop:bajul'], 'MS', 8, 5, 48, d(0.15, 0.6, 1.05)),
    K(T.nanti + 0.1, ['prop:setanl', 'prop:bajul', 'bujangmelayu'], 'MS', -4, 4, 50, d(0.15, 0.6, 1.06))]},
  {name: 'jemur', why: 'cut (that night, the yard, one take): Awang at the bucket -> the wet shirt -> on the line, the goat grazing beyond -> Nek warns -> "tisu?" -> he runs up the stairs', keys: [
    K(R.jemur, ['awang', 'prop:ember'], 'FS', 14, 7, 52, {push: 1.04}),
    K(T.mencuci - 0.2, ['awang', 'prop:ember'], 'MS', -6, 6, 46, d(0.15, 0.6, 1.06)),
    K(T.besok - 0.1, ['awang', B1], 'MS', 6, 4, 48, d(0.15, 0.6, 1.04)),
    K(T.ia + 0.15, ['awang', 'prop:baju'], 'MS', -8, 6, 50, d(0.15, 0.7, 1.04)),
    K(T.di1 + 0.15, ['prop:baju', 'prop:kambing', 'awang'], 'FS', 4, 5, 54, d(0.15, 0.7, 1.03)),
    K(T.nek + 0.1, ['nektimah', 'awang', 'prop:baju'], 'FS', -6, 6, 52, d(0.15, 0.8, 1.04)),
    K(T.jemur - 0.1, 'arms:nektimah', 'MCU', 8, 4, 46, d(0.15, 0.6, 1.04)),
    K(T.awang2E - 0.55, ['nektimah', 'awang'], 'MS', -8, 5, 48, d(0.15, 0.6, 1.03)),
    K(T.ludah2 - 0.3, ['nektimah', B2], 'MS', 6, 5, 50, d(0.15, 0.6, 1.04)),
    K(T.tawa - 0.1, 'arms:awang', 'MCU', -8, 4, 44, d(0.12, 0.5, 1.05)),
    K(T.memang + 0.15, ['awang', B3], 'MS', 6, 4, 47, d(0.15, 0.6, 1.04)),
    K(27.5, ['awang', 'nektimah'], 'FS', -4, 7, 54, d(0.12, 0.7, 1.03)),
    K(28.55, ['awang', `pos:${HX},1.9,0.6,0.9`], 'FS', 10, 5, 54, d(0.2, 0.8, 1.03))]},
  {name: 'tidur', why: 'cut (his room): asleep under the window, the shirt waves outside', keys: [
    K(R.tidur, ['prop:kasur', 'prop:jendela'], 'MS', -8, 6, 48, {push: 1.07})]},
  {name: 'sepi', why: 'cut (outside): the shirt waves alone like a ghost -> its smiling star -> the stake: the rope is bitten off, the bush rustles', keys: [
    K(R.sepi, ['prop:baju', `pos:${HX + 2.6},1.6,1,0.6`], 'FS', 14, 3, 50, {push: 1.05}),
    K(T.melambai + 0.35, 'prop:baju', 'MCU', -10, 2, 44, d(0.15, 0.8, 1.08)),
    K(34.15, ['prop:semak', 'prop:pasak'], 'FS', 4, 8, 48, d(0.2, 0.75, 1.04))]},
  {name: 'tengah', why: 'cut (his room, midnight): asleep -> his eyes open -> "Slurp..." at the window -> he gasps and runs', keys: [
    K(R.tengah, ['prop:kasur', 'prop:jendela'], 'MS', 8, 7, 48, {push: 1.04}),
    K(T.anehE - 0.4, ['awang', 'prop:kasur'], 'MS', -6, 4, 44, d(0.15, 0.6, 1.05)),
    K(T.slurp1 - 0.08, ['awang', 'prop:jendela'], 'MS', 8, 4, 48, d(0.1, 0.5, 1.05)),
    K(T.gasp - 0.12, ['awang', 'prop:jendela'], 'MS', -6, 5, 46, d(0.1, 0.45, 1.03))]},
  {name: 'lendir', why: 'cut (the yard, one take)', keys: [
    K(R.lendir, ['awang', `pos:${HX + 0.45},1.2,2.4,0.95`], 'FS', 10, 7, 56, {push: 1.02}),
    K(T.berlari + 0.35, ['awang', 'prop:baju'], 'FS', -8, 6, 52, d(0.2, 0.75, 1.03)),
    K(T.bajunya2 + 0.05, ['awang', 'prop:baju'], 'MS', 8, 4, 48, d(0.15, 0.6, 1.05)),
    K(T.lengket - 0.15, ['arms:awang', `pos:${BAJU[0] + 0.1},0.85,${ZT},0.2`], 'MCU', -8, 4, 44, d(0.15, 0.6, 1.05)),
    K(T.berlendir - 0.1, 'arms:awang', 'MCU', 6, 4, 44, d(0.12, 0.5, 1.05)),
    K(T.tolong - 0.1, ['awang', 'prop:baju'], 'MS', -6, 5, 50, d(0.12, 0.5, 1.04)),
    K(MATA + 0.05, ['prop:lengan', 'prop:semak', 'awang'], 'FS', 6, 5, 50, d(0.12, 0.6, 1.05)),
    K(T.masih + 0.2, ['prop:semak', 'prop:lengan'], 'MS', -6, 4, 44, d(0.12, 0.6, 1.08)),
    K(T.nek2 - 0.2, ['nektimah', 'awang', `pos:${N_SENTER[0] + 0.5},0.9,${ZT},0.5`], 'FS', -6, 6, 54, d(0.15, 0.7, 1.03)),
    K(T.senter - 0.1, ['nektimah', 'prop:baju'], 'FS', 8, 5, 52, d(0.15, 0.7, 1.04)),
    K(MUNCUL[0] - 0.3, ['prop:kepalak', 'prop:baju'], 'MS', -6, 4, 50, d(0.15, 0.6, 1.04)),
    K(T.seekor + 0.1, ['prop:kepalak', 'prop:lengan'], 'MCU', 10, 4, 46, d(0.15, 0.7, 1.08)),
    K(SOBEK - 0.55, ['prop:baju', 'prop:kepalak'], 'MS', -10, 5, 46, d(0.15, 0.6, 1.03)),
    K(T.tawa2b - 0.2, ['nektimah', 'awang'], 'MS', 8, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.janggutnya - 0.05, ['prop:kepalak'], 'MCU', -8, 3, 44, d(0.15, 0.7, 1.08)),
    K(T.janggut - 0.35, ['nektimah', 'awang', BN], 'MS', 6, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.baju4 - 0.1, ['nektimah', 'awang'], 'MS', -8, 5, 48, d(0.15, 0.7, 1.03)),
    K(T.tidak2 - 0.1, ['nektimah', BN], 'MS', 6, 5, 50, d(0.15, 0.6, 1.03)),
    K(T.tapi - 0.05, ['nektimah', BN, 'prop:baju'], 'MS', -6, 5, 52, d(0.15, 0.6, 1.05)),
    K(T.lama - 0.05, ['nektimah', BN], 'MS', 8, 5, 48, d(0.15, 0.6, 1.04)),
    K(T.bau + 0.1, 'awang', 'MCU', -10, 4, 44, d(0.15, 0.5, 1.05)),
    K(T.jadi2 - 0.1, ['nektimah', BN], 'MS', 6, 4, 50, d(0.15, 0.6, 1.05)),
    K(T.mungkin - 0.1, 'arms:nektimah', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.tapi2 + 0.05, ['nektimah', 'awang', BN], 'MS', 6, 5, 50, d(0.15, 0.7, 1.04)),
    K(T.itu4 - 0.05, ['nektimah', 'awang'], 'MS', -6, 5, 50, d(0.15, 0.7, 1.04))]},
  {name: 'siang', why: 'cut (a bright day): washing in the sun -> the goat walks in, in its own shirt -> the one sleeve -> all of them', keys: [
    K(R.siang, ['awang', 'nektimah', `pos:${HX + 3.9},1.1,${ZT},0.5`], 'FS', 12, 7, 52, {push: 1.05}),
    K(T.siang2 - 0.2, ['awang', 'nektimah'], 'MS', -6, 5, 48, d(0.15, 0.7, 1.04)),
    K(DATANG[0] + 0.35, ['prop:kambing', `pos:${KAMBING_S[0]},0.7,${KAMBING_S[2]},0.55`], 'FS', 6, 6, 50, d(0.25, 0.85, 1.03)),
    K(T.sekarang + 0.4, ['prop:kambing'], 'MCU', -8, 4, 46, d(0.15, 0.7, 1.05)),
    K(T.lengannya - 0.05, [`pos:${KAMBING_S[0] - 0.24},0.52,${KAMBING_S[2]},0.5`], 'MCU', 6, 5, 44, d(0.15, 0.6, 1.05)),
    K(T.satuE - 0.05, ['awang', 'nektimah', 'prop:kambing'], 'MS', -2, 5, 54, d(0.12, 0.6, 1.04))]},
];
void GANTUNG;
export const KICKS: Kick[] = [{t: T.slurp2, a: 0.2, z: 0.015}, {t: T.mbeek, a: 0.3, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
