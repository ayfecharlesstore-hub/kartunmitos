// CAMERA - "Jangan Mengambil Buah di Kebun Orang". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | kebun (noon at the fence, one take) | sore (home) | dadang (Mang Dadang's yard, one take) | akhir (a morning later). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {DX0, FH, DUDUK, U0, A0, U_S, A_S, U_D, M_D, KRJ, U_A, M_A, L_A, L_T, type V3} from './data';
import {T, KE_PAGAR, LOMPAT, PETIK, TUMBUH, LARI, NAIK, TURUN, BERI, PUT, HIDUNG, PERGI, BUANG} from './waktu';
export const PROPS: Props = {
  dahan: [[DX0 + 0.08, 1.76, -0.42] as V3, [0.72, 0.42, 0.1] as V3],
  duduk: [[DX0, 0.98, DUDUK[2]] as V3, [0.42, 0.62, 0.1] as V3],
  bijian: [[7.6, 0.1, -0.2] as V3, [0.3, 0.12, 0.1] as V3],
  keranjang: [[KRJ[0], 0.24, KRJ[2]] as V3, [0.32, 0.28, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.05) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const BA = `pos:${A0[0] + 0.3},2.02,0.4,0.46`, BU = `pos:${U0[0] - 0.42},1.68,0.6,0.46`, BM = `pos:${M_D[0] - 0.44},2.02,0.95,0.48`, AK = `pos:${DX0 - 0.54},1.3,-0.2,0.24`, PJ = 'prop:duduk', DH = `pos:${DX0 - 0.12},1.76,-0.42,0.42`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Ujang with a belly like a balloon, green mangoes over him, Mang Dadang behind the fence', keys: [
    K(R.thumb, ['pos:7.04,0.6,1.0,0.5'], 'MS', 0, 4, 46, {sy: -0.4, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy with a picked mango, the elder warns -> his belly swells', keys: [
    K(R.legenda, ['bocahsunda', 'tetuasunda'], 'FS', 7, 6, 50, {push: 1.05}),
    K(T.jangan - 0.05, ['tetuasunda', 'bocahsunda'], 'MS', -6, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.nanti - 0.05, ['bocahsunda', 'tetuasunda'], 'FS', 5, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.bengkak - 0.05, ['bocahsunda', `pos:${L_T[0]},0.9,${L_T[2]},0.3`], 'MS', -4, 5, 46, d(0.15, 0.6, 1.06))]},
  {name: 'kebun', why: 'cut (that noon at the fence, one take): he looks up at the mangoes -> hanging, green, big -> Abah warns -> he laughs -> Abah goes -> up on the fence -> one, two, five -> all eaten', keys: [
    K(R.kebun, ['ujang', 'abahsarta', DH], 'FS', 6, 4, 50, {push: 1.04}),
    K(T.mangga - 0.05, ['ujang', 'abahsarta', DH], 'FS', -5, 2, 48, d(0.15, 0.7, 1.05)),
    K(T.gantung - 0.1, [DH, 'ujang', 'abahsarta'], 'MS', 6, 2, 47, d(0.15, 0.7, 1.07)),
    K(T.besar2 - 0.1, ['ujang', 'abahsarta', DH], 'FS', -5, 3, 50, d(0.15, 0.7, 1.05)),
    K(T.abah - 0.1, ['abahsarta', 'ujang'], 'FS', 6, 4, 50, d(0.2, 0.8, 1.05)),
    K(T.jangan2 - 0.1, ['abahsarta', 'ujang'], 'MS', -6, 4, 46, d(0.15, 0.7, 1.05)),
    K(T.nanti2 - 0.15, ['abahsarta', 'ujang', BA], 'FS', 5, 4, 50, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.tawa - 0.15, ['ujang', 'abahsarta'], 'MS', -6, 3, 46, d(0.12, 0.6, 1.05)),
    K(T.mangga2 - 0.12, ['ujang', 'abahsarta', BU], 'FS', 5, 3, 48, {...d(0.12, 0.6, 1.05), sy: 0.12}),
    K(T.begitu - 0.05, ['ujang', 'abahsarta'], 'FS', -4, 4, 52, {...d(0.15, 0.8, 1.03), sy: 0.12}),
    K(KE_PAGAR[0] + 0.15, ['ujang', 'prop:dahan'], 'FS', 5, 4, 50, {...d(0.15, 0.8, 1.04), sy: 0.22}),
    K(LOMPAT[0] - 0.1, [PJ, 'ujang', 'prop:dahan'], 'FS', -5, 4, 50, d(0.15, 0.7, 1.05)),
    K(T.satu - 0.1, [PJ, AK, 'prop:dahan'], 'MS', 5, 3, 48, d(0.12, 0.6, 1.05)),
    K(T.dua - 0.12, [PJ, AK], 'MS', -6, 3, 47, d(0.12, 0.6, 1.05)),
    K(T.lima - 0.12, [PJ, AK], 'MCU', 5, 2, 46, d(0.12, 0.6, 1.06)),
    K(T.semua - 0.05, [PJ, 'prop:bijian'], 'FS', -5, 6, 48, d(0.15, 0.7, 1.05))]},
  {name: 'sore', why: 'cut (late afternoon at home): the tummy rumbles twice -> it swells, bigger, rounder, a balloon -> he shouts for Abah -> the curse', keys: [
    K(R.sore, ['ujang', `pos:${A_S[0]},1.2,${A_S[2]},0.5`], 'FS', 3, 4, 50, {push: 1.05}),
    K(T.kru1 - 0.3, ['ujang', `pos:${U_S[0] - 0.05},1.34,1.05,0.36`], 'MS', 7, 4, 46, {...d(0.15, 0.6, 1.05), sy: 0.08}),
    K(T.kru2 - 0.2, ['ujang', `pos:${U_S[0] + 0.12},1.36,1.05,0.4`], 'MS', 12, 3, 46, {...d(0.12, 0.6, 1.05), sy: 0.08}),
    K(T.gasp - 0.12, ['arms:ujang'], 'MCU', 7, 3, 45, d(0.12, 0.6, 1.05)),
    K(TUMBUH[0][0] - 0.2, ['ujang'], 'MS', 12, 4, 46, d(0.12, 0.6, 1.05)),
    K(TUMBUH[1][0] - 0.2, ['ujang', `pos:${U_S[0]},0.45,1.2,0.4`], 'MS', 7, 3, 45, d(0.12, 0.6, 1.05)),
    K(TUMBUH[2][0] - 0.15, ['ujang', `pos:${U_S[0]},0.45,1.2,0.44`], 'MS', 12, 3, 45, d(0.12, 0.6, 1.05)),
    K(TUMBUH[3][0] - 0.1, ['arms:ujang', `pos:${U_S[0] + 0.62},1.72,0.7,0.36`], 'FS', 6, 3, 48, d(0.12, 0.6, 1.05)),
    K(T.abah3 - 0.1, ['ujang', `pos:${U_S[0] + 0.1},0.6,1.0,0.44`, `pos:${A_S[0]},1.2,${A_S[2]},0.5`], 'FS', 5, 3, 48, d(0.12, 0.6, 1.05)),
    K(T.perutku - 0.12, ['ujang', `pos:${A_S[0]},1.2,${A_S[2]},0.5`], 'FS', -3, 3, 48, d(0.12, 0.7, 1.05)),
    K(T.aku - 0.1, ['arms:ujang', `pos:${U_S[0] - 0.3},1.78,0.7,0.46`, `pos:${A_S[0]},1.2,${A_S[2]},0.4`], 'FS', 5, 3, 48, {...d(0.12, 0.7, 1.05), sy: 0.1})]},
  {name: 'dadang', why: 'cut (Mang Dadang\'s yard, one take): he runs in -> sorry -> it is coming -> DUUUT, up he goes -> flat again -> the laugh -> wind, unripe, five -> ask first -> a ripe one -> maybe a myth -> what matters', keys: [
    K(R.dadang, ['ujang', 'mangdadang'], 'FS', 5, 5, 50, {push: 1.03}),
    K(LARI[1] - 0.25, ['ujang', 'mangdadang'], 'FS', -5, 4, 49, d(0.15, 0.7, 1.05)),
    K(T.maaf - 0.1, ['ujang', `pos:${M_D[0] - 0.1},1.0,${M_D[2]},0.3`], 'MS', 5, 3, 47, d(0.12, 0.6, 1.05)),
    K(T.mengambil2, ['ujang', 'mangdadang'], 'FS', -5, 4, 49, d(0.15, 0.7, 1.05)),
    K(T.tiba - 0.15, ['ujang', 'mangdadang'], 'MS', 5, 3, 46, d(0.15, 0.7, 1.08)),
    K(NAIK[0] - 0.12, [`pos:${U_D[0] + 0.27},1.08,1.0,0.88`], 'MS', -4, 3, 48, d(0.1, 0.4, 1.03)),
    K(TURUN[1] - 0.1, ['ujang', 'mangdadang'], 'FS', 5, 4, 48, d(0.15, 0.7, 1.05)),
    K(T.kempes - 0.35, ['ujang', 'mangdadang'], 'MS', -6, 4, 46, d(0.15, 0.7, 1.06)),
    K(T.mang5 - 0.1, ['mangdadang', 'ujang'], 'FS', 5, 4, 48, d(0.15, 0.7, 1.05)),
    K(T.itu - 0.12, ['mangdadang', 'ujang'], 'MS', -5, 3, 47, d(0.15, 0.7, 1.05)),
    K(T.itu2 - 0.08, ['mangdadang', 'ujang', BM], 'FS', 5, 3, 48, {...d(0.12, 0.7, 1.05), sy: 0.16}),
    K(T.kamu - 0.1, ['mangdadang', 'ujang', BM], 'FS', -4, 3, 48, {...d(0.12, 0.7, 1.05), sy: 0.16}),
    K(T.lain - 0.15, ['mangdadang', 'ujang', BM], 'FS', 5, 4, 49, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.dan5 - 0.4, ['arms:mangdadang', 'ujang'], 'MS', -5, 3, 47, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.mungkin - 0.2, ['mangdadang', 'ujang'], 'MS', 5, 4, 48, d(0.2, 0.8, 1.05)),
    K(T.tapi - 0.1, ['mangdadang', 'ujang', BM], 'FS', -4, 4, 49, {...d(0.15, 0.7, 1.05), sy: 0.16}),
    K(T.itu5 - 0.1, ['mangdadang', 'ujang', BM], 'FS', 4, 3, 48, {...d(0.15, 0.7, 1.04), sy: 0.16})]},
  {name: 'akhir', why: 'cut (a morning later, at the fence): the sigh -> he asks -> Mang Dadang gives a ripe one -> put! -> the nose', keys: [
    K(R.akhir, ['ujang', 'mangdadang'], 'FS', -5, 4, 50, {push: 1.04}),
    K(T.selalu - 0.15, ['ujang', 'mangdadang', `pos:${U_A[0] - 0.2},1.72,0.6,0.4`], 'FS', 5, 4, 49, d(0.15, 0.8, 1.05)),
    K(T.dan6 - 0.35, ['mangdadang', 'ujang'], 'MS', -5, 3, 47, d(0.15, 0.7, 1.05)),
    K(T.setiap - 0.1, ['ujang', 'mangdadang'], 'FS', 5, 4, 48, d(0.15, 0.7, 1.04)),
    K(BERI[0] - 0.15, ['ujang', 'mangdadang'], 'MS', -4, 4, 47, d(0.15, 0.7, 1.05)),
    K(PUT - 0.2, ['ujang', 'mangdadang', `pos:${U_A[0] - 0.32},0.95,0.6,0.4`], 'FS', 5, 4, 48, d(0.15, 0.6, 1.04)),
    K(HIDUNG - 0.05, ['mangdadang', 'ujang'], 'MS', -4, 3, 47, d(0.15, 0.6, 1.05)),
    K(T.hidung - 0.3, ['mangdadang', 'ujang'], 'MS', 4, 3, 46, d(0.2, 0.8, 1.06))]},
];
void FH; void PETIK; void PERGI; void BUANG; void M_A; void L_A;
export const KICKS: Kick[] = [{t: T.gasp, a: 0.12, z: 0.012}, {t: NAIK[0] + 0.02, a: 0.35, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
