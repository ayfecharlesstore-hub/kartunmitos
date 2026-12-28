// CAMERA - "Jangan Duduk di Tangga Rumah". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | sore (one take of 83 s) | akhir. az 0 = the camera on the +z side, az 40 = from the right.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {HX, DUDUK, LAMPU, LAMPU_H, L_CAHAYA, G0, G2, N_TEGUR, N_CERITA, N_LAMPU, TERAS, type V3} from './tanggaData';
import {T, MUNCUL, NAIK, TERANG, SAMBAR} from './waktu';
import {angsaNow} from './stage';
export const PROPS: Props = {
  get angsa(): [V3, number | V3] { return [angsaNow(), [0.42, 0.5, 0.2]]; },
  get sayap(): [V3, number | V3] { return [angsaNow(), [1.02, 0.58, 0.2]]; },
  tangga: [[HX, 0.7, 2.3] as V3, [0.6, 0.6, 0.6] as V3],
  rumah: [[HX, 1.75, 1.2] as V3, [1.5, 1.45, 0.3] as V3],
  bola: [[LAMPU[0], LAMPU_H, LAMPU[2]] as V3, [0.22, 0.24, 0.1] as V3],
  cahaya: [[L_CAHAYA[0], 0.86, L_CAHAYA[2]] as V3, [0.45, 0.5, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const BT = `pos:${N_TEGUR[0] - 0.2},2.12,${N_TEGUR[2] - 0.2},0.46`, BB = `pos:${DUDUK[0] + 0.5},1.98,2.3,0.44`, BC = `pos:${N_CERITA[0] - 0.16},2.16,${N_CERITA[2] - 0.2},0.48`, BL = `pos:${N_LAMPU[0] + 0.42},2.1,${N_LAMPU[2] - 0.2},0.42`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Becce on the stairs, a bright winged shape at their foot', keys: [
    K(R.thumb, ['pos:' + (HX - 0.3) + ',0.84,2.4,0.66'], 'MCU', 8, 4, 46, {sy: -0.34, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy on the stairs, the elder warns -> a soft light comes and cannot pass', keys: [
    K(R.legenda, ['anakbugis', 'datukbugis'], 'FS', 12, 6, 50, {push: 1.05}),
    K(T.duduk - 0.1, ['anakbugis', 'datukbugis'], 'MS', -6, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.nanti + 0.25, ['anakbugis', 'prop:cahaya'], 'FS', 8, 6, 52, d(0.15, 0.8, 1.05))]},
  {name: 'sore', why: 'cut (that afternoon, one take): the stilt house, Becce on its stairs -> ...', keys: [
    K(R.sore, ['prop:rumah', 'becce'], 'FS', 16, 6, 54, {push: 1.05}),
    K(T.becce + 0.3, ['becce', 'prop:tangga'], 'FS', -4, 6, 50, d(0.2, 0.9, 1.05)),
    K(T.ia - 0.05, 'arms:becce', 'MCU', 8, 4, 44, d(0.15, 0.7, 1.06)),
    K(T.nenek - 0.3, ['neneksitti', 'becce'], 'FS', -4, 6, 52, d(0.2, 0.8, 1.04)),
    K(T.jangan2 - 0.05, ['neneksitti', 'becce'], 'MS', 10, 5, 50, d(0.15, 0.6, 1.04)),
    K(T.malaikat2 - 0.2, ['neneksitti', BT, 'becce'], 'FS', 14, 5, 52, d(0.15, 0.6, 1.04)),
    K(T.tawa - 0.12, 'arms:becce', 'MCU', -6, 4, 44, d(0.12, 0.5, 1.05)),
    K(T.punya - 0.15, ['becce', BB], 'MS', 8, 4, 50, d(0.15, 0.6, 1.04)),
    K(T.sajaE + 0.1, ['neneksitti', 'becce'], 'FS', -2, 6, 52, d(0.15, 0.7, 1.04)),
    K(T.tetap + 0.1, 'becce', 'MS', 12, 5, 46, d(0.15, 0.7, 1.05)),
    K(T.angin + 0.05, ['becce', 'prop:tangga'], 'FS', 0, 6, 52, d(0.2, 0.9, 1.05)),
    K(T.lama - 0.1, 'arms:becce', 'MCU', 10, 4, 44, d(0.15, 0.7, 1.05)),
    K(T.memeluk - 0.1, ['becce', `pos:${DUDUK[0] + 0.42},1.5,2.5,0.24`], 'MS', -4, 5, 46, d(0.15, 0.8, 1.05)),
    K(T.jagung2E + 0.35, ['becce', 'prop:bola', 'prop:tangga'], 'FS', 26, 8, 54, d(0.2, 1.3, 1.04)),
    K(T.becce4 - 0.05, 'arms:becce', 'MCU', 14, 4, 44, d(0.15, 0.7, 1.06)),
    K(T.bawah - 0.05, ['becce', 'prop:sayap'], 'FS', 36, 10, 52, d(0.15, 0.8, 1.04)),
    K(T.putih - 0.1, ['prop:sayap'], 'MS', 50, 4, 46, d(0.15, 0.7, 1.06)),
    K(T.sayapnya + 0.05, ['prop:sayap', 'becce'], 'FS', 38, 9, 54, d(0.12, 0.6, 1.05)),
    K(T.ma - 0.12, 'arms:becce', 'MCU', 26, 4, 44, d(0.12, 0.6, 1.07)),
    K(T.maaf - 0.1, ['becce', `pos:${DUDUK[0] + 0.3},1.68,2.5,0.3`], 'MS', 20, 5, 48, d(0.12, 0.5, 1.03)),
    K(T.silakan - 0.15, ['becce', 'prop:sayap'], 'FS', 36, 8, 54, d(0.15, 0.7, 1.04)),
    K(T.naik - 0.35, ['prop:sayap', 'becce'], 'FS', 44, 6, 48, d(0.15, 0.6, 1.05)),
    K(T.lalu - 0.05, ['prop:angsa', 'becce'], 'MS', 34, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.kwaak - 0.12, ['prop:sayap', 'becce', `pos:${HX + 0.12},1.8,3.0,0.52`], 'FS', 28, 4, 46, d(0.08, 0.35, 1.05)),
    K(T.tawa2 - 0.1, ['becce', 'prop:angsa'], 'FS', 32, 7, 52, d(0.12, 0.6, 1.03)),
    K(T.nenek2 - 0.05, ['neneksitti', 'prop:bola'], 'MS', 14, 4, 50, d(0.15, 0.7, 1.04)),
    K(T.bukan - 0.05, ['neneksitti', BL], 'MS', 4, 4, 50, d(0.15, 0.6, 1.04)),
    K(T.itu4 - 0.1, ['prop:sayap', `pos:${G2[0]},1.7,3,0.3`], 'MS', 26, 4, 48, d(0.12, 0.6, 1.05)),
    K(T.dia - 0.05, ['prop:angsa', 'becce'], 'MS', 36, 5, 46, d(0.12, 0.6, 1.05)),
    K(SAMBAR[1] + 0.3, ['becce', 'prop:angsa'], 'FS', 22, 7, 52, d(0.15, 0.7, 1.03)),
    K(T.tangga6 - 0.05, ['neneksitti', BC, 'becce'], 'FS', 4, 5, 52, d(0.2, 0.8, 1.04)),
    K(T.kalau - 0.05, ['neneksitti', 'becce'], 'MS', 6, 5, 48, d(0.15, 0.7, 1.04)),
    K(T.orang3 - 0.1, ['neneksitti', BC, 'becce'], 'FS', -8, 4, 50, d(0.15, 0.6, 1.04)),
    K(T.dan - 0.05, ['neneksitti', 'becce', BC], 'FS', 6, 5, 52, d(0.15, 0.7, 1.04)),
    K(T.jadi - 0.08, ['neneksitti', 'becce'], 'MS', -4, 5, 48, d(0.15, 0.6, 1.03)),
    K(T.duduklah + 0.05, ['neneksitti', BC, 'becce'], 'FS', 8, 5, 52, d(0.15, 0.7, 1.05)),
    K(T.mungkin - 0.35, ['becce', 'prop:angsa', 'neneksitti'], 'FS', -4, 6, 52, d(0.2, 0.8, 1.04)),
    K(T.tapi - 0.05, ['neneksitti', 'becce'], 'MS', 8, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.itu7 - 0.1, ['becce', 'neneksitti'], 'MCU', -4, 4, 48, d(0.15, 0.7, 1.06))]},
  {name: 'akhir', why: 'cut (a bright morning): Becce on the landing -> the goose on the stairs -> nobody dares to pass', keys: [
    K(R.akhir, ['becce', 'prop:rumah'], 'FS', 14, 5, 52, {push: 1.05}),
    K(T.becce6 + 0.2, 'becce', 'MS', -4, 4, 46, d(0.15, 0.8, 1.05)),
    K(T.dan2 + 0.05, ['prop:angsa', 'becce'], 'FS', 8, 5, 50, d(0.2, 0.8, 1.04)),
    K(T.dia2 - 0.3, 'prop:angsa', 'MS', 32, 4, 46, d(0.15, 0.7, 1.06)),
    K(T.dan3 - 0.25, ['prop:angsa', 'neneksitti', 'pakdaeng', `pos:${HX},2.0,2.7,0.3`], 'FS', 4, 9, 54, d(0.15, 0.7, 1.04))]},
];
void MUNCUL; void NAIK; void TERANG; void G0; void TERAS;
export const KICKS: Kick[] = [{t: T.kwaak, a: 0.4, z: 0.04}, {t: T.berani, a: 0.3, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
