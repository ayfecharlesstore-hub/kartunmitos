// CAMERA - "Jangan Makan Sebelum Mandi". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | halaman (the yard, that afternoon) | rumah (inside
// the bale, one take, 50 s) | sumur (the washing place) | sejak (another day, the berugaq) | akhir (the meal, the ball in its net). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {DX, TOP, PIRING, TUMPUK, JAYA_B, INAQ_B, JAYA_M, RUMAH_J, JARING, BX, JAYA_S, INAQ_S, JAYA_C, LEG_B, JAYA_Y, JAYA_A, type V3} from './mandiData';
import {T, BUNCIT, SINGKAP, MENDARAT, TUANG, CUCI, PIRING_T} from './waktu';
import {bolaNow} from './stage';
export const PROPS: Props = {
  get bola(): [V3, number | V3] { return [bolaNow(), 0.16]; },
  meja: [[DX - 0.05, TOP + 0.08, -0.3] as V3, [0.52, 0.14, 0.2] as V3],
  tumpuk: [[(PIRING[0] + TUMPUK[0]) / 2, TOP + 0.06, TUMPUK[2]] as V3, [0.3, 0.1, 0.1] as V3],
  jaring: [[JARING[0], JARING[1] + 0.06, JARING[2]] as V3, [0.24, 0.3, 0.05] as V3],
  berugaq: [[BX, 1.5, 0.2] as V3, [1.6, 1.3, 0.4] as V3],
  rumahj: [[0, 1.35, -2.4] as V3, [2.2, 1.3, 0.4] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push, blur: 6});
const BL = `pos:${RUMAH_J[0] + 0.42},1.36,${RUMAH_J[2] - 0.2},0.33`, B1 = `pos:${DX - 0.42},1.52,-0.86,0.36`, B2 = `pos:${DX + 0.5},1.36,-0.9,0.37`, B3 = `pos:${JAYA_B[0] - 0.42},1.34,${JAYA_B[2] - 0.15},0.35`, B4 = `pos:${JAYA_B[0] - 0.36},1.36,${JAYA_B[2] - 0.15},0.37`;
const PERUT = `pos:${JAYA_B[0]},0.36,${JAYA_B[2]},0.3`, AG = `pos:${DX + 0.5},1.02,-0.85,0.17`;
void INAQ_B; void JAYA_M;  void LEG_B; void JAYA_Y; void JAYA_A;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: muddy Jaya with a huge round belly, shocked, the pile of plates, Inaq Sari horrified behind', keys: [
    K(R.thumb, ['jaya', `pos:${JAYA_B[0] - 0.02},0.35,${JAYA_B[2]},0.36`, `pos:${DX + 1.05},0.95,-0.5,0.1`], 'MCU', -6, 4, 44, {sy: -0.4})]},
  {name: 'legenda', why: 'sepia, what old people say: the muddy boy eating, Papuq -> he warns -> the boy goes on eating -> the belly swells', keys: [
    K(R.legenda, ['bocahsasak', 'papuq'], 'MS', 12, 6, 52, {push: 1.05, sy: -0.08}),
    K(1.35, 'bocahsasak', 'MCU', -16, 4, 40, d(0.15, 0.6, 1.05)),
    K(T.jangan - 0.06, 'arms:papuq', 'MCU', 12, 4, 46, d(0.15, 0.6, 1.05)),
    K(3.75, ['bocahsasak', 'papuq'], 'MS', -10, 6, 50, {...d(0.15, 0.7, 1.03), sy: -0.08}),
    K(T.buncit - 0.35, ['bocahsasak', `pos:${LEG_B[0]},0.4,${LEG_B[2]},0.3`], 'MS', 6, 5, 40, {...d(0.15, 0.5, 1.05), sy: -0.04})]},
  {name: 'halaman', why: 'cut (that afternoon): the bale, Jaya running home behind his ball, through the puddle -> the ball bounces -> the mud -> the empty stomach -> into the house with the ball', keys: [
    K(R.halaman, ['jaya', 'prop:bola'], 'FS', 18, 7, 50, {push: 1.04}),
    K(8.3, ['jaya', 'prop:bola'], 'FS', -4, 6, 46, d(0.3, 0.9, 1.04)),
    K(T.badan - 0.1, 'arms:jaya', 'MS', -10, 5, 46, d(0.15, 0.6, 1.06)),
    K(T.tapi - 0.08, ['jaya', BL], 'MS', 8, 5, 48, {...d(0.15, 0.6, 1.04), sy: -0.02}),
    K(13.2, ['jaya', `pos:${RUMAH_J[0]},0.3,${RUMAH_J[2]},0.35`], 'FS', -6, 9, 50, d(0.12, 0.5, 1.02))]},
  {name: 'rumah', why: 'cut (inside the bale, one take)', keys: [
    K(R.rumah, ['inaqsari', 'jaya', 'prop:meja'], 'MS', 6, 8, 52, {push: 1.04, sy: -0.06}),
    K(T.mandi2 - 0.1, 'arms:inaqsari', 'MCU', 16, 5, 46, d(0.15, 0.6, 1.04)),
    K(T.nanti2 - 0.05, ['jaya', 'inaqsari', B1], 'MS', -6, 6, 52, d(0.15, 0.7, 1.03)),
    K(T.tawa - 0.1, ['jaya', 'inaqsari'], 'MS', 8, 7, 52, d(0.12, 0.5, 1.03)),
    K(T.memang - 0.1, ['jaya', B2], 'MS', -6, 5, 48, d(0.15, 0.6, 1.04)),
    K(T.badanE - 0.05, ['inaqsari', 'jaya'], 'MS', 8, 7, 50, {...d(0.15, 0.6, 1.03), sy: -0.04}),
    K(T.jaya3 + 0.1, ['jaya', 'prop:meja'], 'MS', -8, 9, 46, d(0.15, 0.6, 1.05)),
    K(T.satu - 0.12, ['jaya', AG, 'prop:tumpuk'], 'MS', 6, 11, 46, d(0.15, 0.5, 1.03)),
    K(PIRING_T[1] - 0.45, ['jaya', AG, 'prop:tumpuk'], 'MCU', -7, 9, 44, d(0.12, 0.5, 1.04)),
    K(PIRING_T[2] - 0.5, ['jaya', AG, 'prop:meja'], 'MS', 9, 13, 50, d(0.12, 0.5, 1.03)),
    K(30.7, ['jaya', 'prop:meja'], 'MS', -6, 8, 46, d(0.15, 0.6, 1.05)),
    K(T.tiba + 0.1, 'jaya', 'MCU', 10, 5, 42, d(0.15, 0.6, 1.05)),
    K(T.bajunya - 0.08, 'jaya', 'MCU', -8, 4, 42, d(0.12, 0.5, 1.05)),
    K(33.95, 'jaya', 'MCU', 6, 5, 44, d(0.1, 0.9, 1.02)),
    K(T.gasp - 0.1, 'jaya', 'CU', -6, 3, 40, d(0.12, 0.4, 1.08)),
    K(BUNCIT, ['jaya', PERUT], 'FS', 4, 4, 44, {...d(0.1, 0.34, 1.05), sy: 0.16}),
    K(T.bulatE - 0.1, ['jaya', PERUT], 'MS', -10, 4, 46, {...d(0.15, 0.5, 1.04), sy: 0.16}),
    K(T.tolong - 0.1, ['arms:jaya', PERUT], 'MS', 8, 5, 48, {...d(0.12, 0.4, 1.05), sy: 0.16}),
    K(T.sebentar - 0.1, ['jaya', PERUT, B3], 'MS', -6, 4, 52, {...d(0.12, 0.5, 1.03), sy: 0.1}),
    K(T.inaqD - 0.1, ['jaya', 'inaqsari'], 'FS', 8, 7, 54, {...d(0.15, 0.6, 1.02), sy: 0.1}),
    K(T.dan - 0.05, ['jaya', 'inaqsari', PERUT], 'MS', -8, 5, 50, {...d(0.15, 0.6, 1.04), sy: 0.1}),
    K(SINGKAP + 0.12, [PERUT, 'jaya', 'inaqsari'], 'MS', 4, 4, 42, {...d(0.12, 0.4, 1.06), sy: 0.14}),
    K(MENDARAT - 0.14, ['jaya', 'inaqsari', `pos:${JAYA_B[0] - 0.42},0.36,${JAYA_B[2] + 0.2},0.26`], 'FS', -6, 8, 52, d(0.1, 0.3, 1.02)),
    K(48.85, ['prop:bola', 'jaya', 'inaqsari'], 'FS', 6, 12, 50, d(0.15, 0.7, 1.05)),
    K(T.tawaI - 0.08, ['inaqsari', 'jaya'], 'MCU', -10, 4, 46, d(0.12, 0.5, 1.04)),
    K(T.itu - 0.1, ['inaqsari', 'jaya'], 'MS', 8, 5, 50, {...d(0.15, 0.5, 1.04), sy: -0.06}),
    K(T.itu2 - 0.08, ['jaya', B4, 'inaqsari', 'prop:bola'], 'FS', -8, 6, 54, d(0.12, 0.6, 1.03)),
    K(T.setelah - 0.1, ['inaqsari', 'jaya'], 'MCU', 12, 4, 46, d(0.15, 0.6, 1.04)),
    K(T.belum - 0.12, ['jaya', 'inaqsari'], 'MS', -8, 5, 48, {...d(0.15, 0.6, 1.04), sy: -0.04}),
    K(T.tapi2 + 0.1, ['jaya', `pos:${JAYA_B[0]},0.55,${JAYA_B[2]},0.5`, 'arms:inaqsari'], 'FS', 6, 5, 48, {...d(0.15, 0.6, 1.05), sy: 0.06})]},
  {name: 'sumur', why: 'cut (the washing place): foam -> the dipper pours -> hands under the spout with soap -> Inaq shrugs at the myth -> clean and proud', keys: [
    K(R.sumur, ['jaya', 'inaqsari'], 'FS', 10, 7, 50, {push: 1.04}),
    K(TUANG - 0.12, ['jaya', 'arms:inaqsari'], 'MS', -6, 5, 52, {...d(0.15, 0.6, 1.03)}),
    K(CUCI - 0.15, ['jaya', `pos:${JAYA_C[0] - 0.1},0.3,${JAYA_C[2] + 0.15},0.32`], 'MS', 8, 8, 44, d(0.15, 0.6, 1.06)),
    K(T.mungkin - 0.1, 'arms:inaqsari', 'MCU', -8, 4, 46, d(0.2, 0.45, 1.05)),
    K(T.tapi3 - 0.05, ['jaya', 'inaqsari'], 'MS', 10, 5, 50, {...d(0.15, 0.7, 1.04), sy: -0.05}),
    K(T.itu5 - 0.1, ['jaya', 'inaqsari'], 'MCU', -6, 5, 46, d(0.15, 0.6, 1.06))]},
  {name: 'sejak', why: 'cut (another day): clean Jaya runs to the berugaq, shows his washed hands', keys: [
    K(R.sejak, ['jaya', 'inaqsari', 'prop:berugaq'], 'FS', 8, 8, 54, {push: 1.04}),
    K(T.selalu - 0.12, ['arms:jaya', 'inaqsari'], 'MS', -6, 5, 50, d(0.15, 0.6, 1.05))]},
  {name: 'akhir', why: 'cut (the meal): the ball in its net -> Jaya lifts his shirt: nothing there', keys: [
    K(R.akhir, ['prop:jaring', 'jaya', 'inaqsari'], 'MS', 8, 3, 48, {push: 1.05}),
    K(T.tidak2 - 0.05, ['jaya', 'inaqsari', 'prop:jaring'], 'MS', -4, 4, 50, d(0.15, 0.6, 1.02)),
    K(T.disimpan - 0.3, ['jaya', 'inaqsari'], 'MS', 5, 4, 48, {...d(0.12, 0.5, 1.06), sy: -0.06})]},
];
void JAYA_S;
export const KICKS: Kick[] = [{t: BUNCIT + 0.06, a: 0.22, z: 0.02}, {t: MENDARAT, a: 0.3, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
