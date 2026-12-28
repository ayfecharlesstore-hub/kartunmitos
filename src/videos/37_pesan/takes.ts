// CAMERA - "Jangan Lupa Menyampaikan Pesan Orang". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | jalan (the lane and the field, one take) | halaman (next morning) | teras (the compress) | akhir. az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {R_J, N_J, PJ, SARANG, R_P, R_B, A_B, R_A, A_A, L_ANAK, L_TETUA, type V3} from './data';
import {T, LARI, KEJAR, TANGKAP, KE_POHON, PETIKT, SENGAT, PULANGL, RABA, KOMPRES, BUKA, PANGGIL, HELM, KACA} from './waktu';
import {rizalNow, layangNow} from './stage';
export const PROPS: Props = {
  sarang: [[SARANG[0], SARANG[1], SARANG[2]] as V3, [0.42, 0.42, 0.1] as V3],
  /** the room above his head while he runs */
  get atas(): [V3, number | V3] { const q = rizalNow(); return [[q[0], 1.0, q[2]], [0.72, 0.66, 0.1]]; },
  /** the same, tighter: for the slow groping walk */
  get dekat(): [V3, number | V3] { const q = rizalNow(); return [[q[0], 0.72, q[2]], [0.5, 0.4, 0.1]]; },
  get layang(): [V3, number | V3] { return [layangNow(), [0.36, 0.4, 0.1]]; },
};
void rizalNow;
const d = (lead = 0.15, dur = 0.7, push = 1.05) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const p = (v: V3, y: number, r: number, dx = 0) => `pos:${v[0] + dx},${y},${v[2]},${r}`;
const BT = `pos:${(R_J[0] + N_J[0]) / 2 - 0.1},1.98,${R_J[2] - 0.25},0.46`, BR = `pos:${R_J[0] + 0.05},1.62,${R_J[2] - 0.2},0.46`, BA = `pos:${A_B[0] - 0.36},2.0,${A_B[2] - 0.25},0.46`, BK = `pos:${R_B[0] - 0.12},1.78,${R_B[2] - 0.2},0.42`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Rizal with both eyes hugely swollen, cross bees, the nest, Amak shocked', keys: [
    K(R.thumb, [`pos:${PJ[0] - 0.14},0.62,${PJ[2] + 1.95},0.325`], 'MS', 0, 3, 46, {sy: -0.36, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: an elder hands a boy a message -> his eyes swell', keys: [
    K(R.legenda, ['anakminang', 'tetuaminang', p(L_TETUA, 0.7, 0.2, 0.46)], 'FS', 8, 6, 50, {push: 1.05}),
    K(T.jangan - 0.05, ['anakminang', 'tetuaminang', `pos:${L_ANAK[0] + 0.42},1.78,${L_ANAK[2] - 0.2},0.44`], 'FS', -6, 4, 48, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.nanti - 0.05, ['anakminang', 'tetuaminang'], 'MS', 7, 3, 46, d(0.15, 0.8, 1.1))]},
  {name: 'jalan', why: 'cut (that afternoon, the lane; one take): Rizal meets Etek Nur -> the whisper -> the joke -> he runs home -> the kite -> the chase in the field, dusk -> the message flies off', keys: [
    K(R.jalan, ['rizal', 'eteknur'], 'FS', -10, 7, 50, {push: 1.04}),
    K(T.rizal + 0.25, ['rizal', 'eteknur'], 'MS', 6, 5, 48, d(0.2, 0.8, 1.05)),
    K(T.membisikkan - 0.15, ['rizal', 'eteknur', BT], 'FS', -5, 4, 48, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.sampaikan - 0.12, ['eteknur', 'rizal'], 'MS', 8, 4, 48, d(0.15, 0.7, 1.05)),
    K(T.jangan2 - 0.1, ['eteknur', 'rizal'], 'MS', -9, 2, 45, d(0.12, 0.6, 1.05)),
    K(T.nanti2 - 0.12, ['rizal', 'eteknur', BT], 'FS', 5, 4, 48, {...d(0.12, 0.6, 1.05), sy: 0.16}),
    K(T.tawa - 0.12, ['rizal', 'eteknur', p(R_J, 0.6, 0.12, -0.42)], 'MS', -9, 3, 46, d(0.12, 0.6, 1.08)),
    K(T.memangnya - 0.15, ['rizal', 'eteknur', BR], 'FS', 7, 4, 48, {...d(0.15, 0.6, 1.05), sy: 0.16}),
    K(LARI[0] - 0.15, ['rizal', 'eteknur'], 'FS', -4, 6, 50, d(0.12, 0.5, 1.0)),
    K(T.berlari + 0.1, ['rizal', 'prop:atas'], 'FS', 6, 7, 48, {...d(0.15, 0.7, 1.03), track: 7}),
    K(T.lapanganE - 0.1, ['rizal', 'prop:layang'], 'FS', -8, 5, 52, {...d(0.15, 0.8, 1.03), sy: 0.22}),
    K(KEJAR[0] + 0.15, ['rizal', 'prop:layang', 'prop:atas'], 'FS', 8, 6, 52, {...d(0.2, 0.9, 1.02), track: 9}),
    K(T.sampai, ['rizal', 'prop:layang'], 'FS', -8, 4, 50, {sy: 0.16, ...d(0.2, 0.9, 1.03), track: 8}),
    K(TANGKAP - 0.2, ['rizal', 'prop:layang', `pos:0.24,1.2,10.0,0.28`], 'MS', 6, 3, 48, d(0.2, 0.6, 1.04)),
    K(T.lupa3 + 0.12, ['rizal', 'prop:layang', `pos:0.0,2.1,9.8,0.4`], 'FS', -5, 1, 50, d(0.2, 1.1, 1.04))]},
  {name: 'halaman', why: 'cut (next morning, the yard; one take): to the guava tree -> he picks one -> the nest shakes -> the bees -> aduh, aduh -> eyes as big as guavas -> he gropes his way home', keys: [
    K(R.halaman, ['rizal', `pos:${PJ[0] - 0.3},1.9,${PJ[2] + 1.8},1.15`], 'FS', 8, 7, 52, {push: 1.04}),
    K(T.memetik - 0.3, ['rizal', `pos:${R_P[0] + 0.4},0.95,${R_P[2]},0.2`], 'MS', -6, 4, 47, d(0.15, 0.7, 1.05)),
    K(PETIKT + 0.55, ['arms:rizal', p(R_P, 0.9, 0.12, 0.5)], 'MCU', 6, 3, 45, d(0.15, 0.7, 1.05)),
    K(T.tiba - 0.1, ['prop:sarang', `pos:${SARANG[0] - 0.3},1.5,${SARANG[2]},0.4`], 'MS', -5, 1, 46, d(0.15, 0.6, 1.08)),
    K(T.nguung + 0.02, ['rizal', 'prop:sarang', `pos:${PJ[0] - 0.62},1.92,${SARANG[2]},0.5`], 'FS', 5, 5, 50, d(0.25, 0.45, 1.03)),
    K(T.gasp - 0.05, ['rizal', p(R_P, 1.02, 0.66)], 'FS', -6, 3, 46, d(0.12, 0.55, 1.05)),
    K(T.kedua - 0.12, p(R_P, 0.76, 0.42, 0.08), 'MCU', 5, 3, 44, d(0.15, 0.7, 1.05)),
    K(T.sebesar - 0.1, p(R_P, 0.94, 0.52, 0.06), 'MCU', -4, 2, 44, d(0.15, 0.7, 1.05)),
    K(T.amak2 - 0.12, ['rizal', `pos:${R_P[0] + 0.9},1.5,${R_P[2]},0.5`], 'FS', 6, 5, 50, d(0.12, 0.7, 1.05)),
    K(T.mataku + 0.1, ['rizal', 'prop:dekat'], 'MS', -7, 4, 46, {...d(0.15, 0.8, 1.04), track: 12}),
    K(T.aku - 0.05, ['rizal', 'prop:dekat', `pos:${HX_()},1.62,3.6,0.44`], 'MS', 6, 4, 48, {sy: 0.16, ...d(0.15, 0.8, 1.04), track: 12})]},
  {name: 'teras', why: 'cut (a little later, the bale-bale beside the stairs; one take): the cold cloth -> what was the message? -> he remembers -> the nest in the tree -> Amak laughs -> the lesson', keys: [
    K(R.teras, ['rizal', 'amak'], 'FS', 6, 6, 48, {push: 1.05}),
    K(T.amak3 + 0.3, ['rizal', 'amak'], 'MS', -7, 3, 46, d(0.15, 0.7, 1.08)),
    K(T.memangnya2 - 0.15, ['rizal', 'amak'], 'MS', 6, 4, 47, d(0.15, 0.7, 1.05)),
    K(T.apaE + 0.25, ['rizal', 'amak', BK], 'FS', -7, 3, 47, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.hati - 0.15, ['rizal', 'amak', BK], 'FS', 5, 4, 48, {...d(0.12, 0.6, 1.04), sy: 0.16}),
    K(T.sarang - 0.05, ['prop:sarang', `pos:${SARANG[0]},1.75,${SARANG[2]},0.62`], 'MS', -4, 3, 46, {move: 'dolly', lead: 0.45, dur: 1.0, push: 1.07, blur: 4}),
    K(T.tawa2 - 0.2, ['amak', 'rizal'], 'MS', 5, 4, 48, {move: 'dolly', lead: 0.3, dur: 0.85, push: 1.04, blur: 4}),
    K(T.itu2 - 0.1, ['amak', 'rizal'], 'FS', -7, 5, 47, d(0.15, 0.7, 1.05)),
    K(T.itu3 - 0.1, ['amak', 'rizal', p(A_B, 0.8, 0.16, 0.5)], 'MS', 6, 3, 47, d(0.12, 0.6, 1.05)),
    K(T.kalau - 0.1, ['amak', 'rizal', BA, p(A_B, 0.6, 0.14, 0.5)], 'FS', -4, 4, 49, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.kita + 0.2, ['amak', 'rizal', BA, p(A_B, 0.8, 0.16, 0.5)], 'FS', 7, 5, 47, {...d(0.2, 0.9, 1.04), sy: 0.16}),
    K(T.mungkin - 0.15, ['amak', 'rizal', BA, p(A_B, 0.75, 0.14, 0.52)], 'FS', -5, 3, 49, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.tapi2 - 0.1, ['amak', 'rizal'], 'MS', 6, 4, 48, d(0.15, 0.7, 1.05)),
    K(T.itu6 - 0.15, ['amak', 'rizal', BA, p(A_B, 0.65, 0.14, 0.48)], 'FS', -5, 4, 48, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.desah - 0.35, ['rizal', 'amak'], 'MS', 5, 3, 46, d(0.2, 0.8, 1.05))]},
  {name: 'akhir', why: 'cut (from then on, the yard): he delivers a message to Amak -> calls the bees through a paper megaphone -> how far away they stand -> the helmet, the visor', keys: [
    K(R.akhir, ['rizal', 'amak'], 'FS', 7, 6, 49, {push: 1.04}),
    K(T.rizal8 - 0.05, ['rizal', 'amak', `pos:${R_A[0] + 0.12},1.7,${R_A[2] - 0.2},0.44`, p(A_A, 0.75, 0.14, -0.46)], 'FS', -5, 4, 48, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(PANGGIL[0] - 0.05, ['rizal', 'amak', p(R_A, 1.25, 0.3, 0.5)], 'MS', 6, 3, 48, d(0.15, 0.5, 1.03)),
    K(T.lebah3 - 0.05, ['prop:sarang', `pos:${SARANG[0] - 0.2},1.7,${SARANG[2]},0.6`], 'MS', -4, 3, 47, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.05, blur: 4}),
    K(T.dari - 0.05, ['rizal', 'amak', 'prop:sarang'], 'WS', 3, 9, 52, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.03, blur: 4}),
    K(HELM[0] - 0.1, ['rizal', 'amak'], 'MS', -5, 3, 47, d(0.2, 0.6, 1.04)),
    K(KACA - 0.12, ['rizal', 'amak', p(A_A, 1.32, 0.12, 0)], 'MS', 5, 2, 44, d(0.1, 0.45, 1.03))]},
];
function HX_() { return -14.85; }
void KE_POHON; void PULANGL; void RABA; void KOMPRES; void BUKA; void A_A;
export const KICKS: Kick[] = [{t: SENGAT[0] + 0.02, a: 0.35, z: 0.03}, {t: SENGAT[1] + 0.02, a: 0.35, z: 0.03}, {t: KACA + 0.02, a: 0.2, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
