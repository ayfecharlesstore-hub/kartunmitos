// CAMERA - "Jangan Membakar Terasi Malam Jumat". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | malam (the night kitchen) | tetangga (outside, next
// door) | dapur (the kitchen, one take of 46 s) | siang (noon). az 0 = the camera on the +z side, az -80 = on the west side looking at the east wall.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {DX, RZ0, JD, JDX, PDX, API, GX, ZF, WT, ANGLO, JADI, KAI_M, KAI_N, GALUH_M, KUCING_S, TIKAR, KUCING_L, LX, JCX, type V3} from './terasiData';
import {T, NYALA, NAIK, BUKA, MASUK, DATANG, LETAK} from './waktu';
import {kucingNow} from './stage';
export const PROPS: Props = {
  get kucing(): [V3, number | V3] { return [kucingNow(), [0.34, 0.3, 0.1]]; },
  tungku: [[API[0], API[1] + 0.14, API[2]] as V3, [0.42, 0.34, 0.2] as V3],
  jendela: [[DX + JDX, (JD.y0 + JD.y1) / 2, RZ0] as V3, [0.55, 0.56, 0.1] as V3],
  pintu: [[DX + PDX, 1.0, RZ0] as V3, [0.5, 1.0, 0.1] as V3],
  bayang: [[DX + 2.88, 1.12, 0.12] as V3, [0.1, 0.86, 1.05] as V3],
  jadi: [[JADI[0], 1.05, JADI[2]] as V3, [0.72, 1.05, 0.1] as V3],
  anglo: [[ANGLO[0], 0.42, ANGLO[2]] as V3, [0.3, 0.3, 0.1] as V3],
  rumahg: [[GX + 2.6, 1.35, ZF] as V3, [1.3, 1.1, 0.2] as V3],
};
void WT; void LX; void NAIK; void GALUH_M;
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const B1 = `pos:${GALUH_M[0] + 0.5},1.42,${GALUH_M[2] - 0.2},0.36`, B2 = `pos:${KAI_M[0] + 0.62},1.72,${KAI_M[2] - 0.35},0.37`, B3 = `pos:${KAI_N[0] + 0.62},1.74,${KAI_N[2] - 0.35},0.42`, B4 = `pos:${KAI_N[0] + 0.72},1.62,${KAI_N[2] - 0.3},0.38`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Galuh with a skewer of terasi, the huge tiger shadow with glowing eyes over her', keys: [
    K(R.thumb, ['galuh', `pos:${DX + 2.8},1.3,0.35,0.9`], 'MCU', -80, 1, 50, {sy: -0.42})]},
  {name: 'legenda', why: 'sepia, what old people say: Datu warns the youth at his clay stove -> the were-tiger rises out of the smoke', keys: [
    K(R.legenda, ['pemudabanjar', 'datubanjar'], 'MS', 10, 6, 50, {push: 1.05}),
    K(T.jangan - 0.06, 'arms:datubanjar', 'MCU', -10, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.membakar + 0.1, ['pemudabanjar', 'prop:anglo'], 'FS', 12, 7, 46, d(0.15, 0.6, 1.05)),
    K(T.nanti + 0.05, ['pemudabanjar', 'datubanjar', 'prop:jadi'], 'FS', -4, 6, 52, d(0.15, 0.7, 1.03)),
    K(T.harimau + 0.15, ['prop:jadi', 'pemudabanjar'], 'MS', 8, 3, 48, d(0.15, 0.6, 1.06))]},
  {name: 'malam', why: 'cut (that night, the kitchen, one take): Galuh -> the fire -> the terasi -> Kai -> the smoke', keys: [
    K(R.malam, ['galuh', 'prop:tungku', 'prop:pintu'], 'FS', 10, 7, 52, {push: 1.04}),
    K(T.ingin - 0.1, ['galuh', B1], 'MS', -6, 4, 46, d(0.15, 0.7, 1.04)),
    K(T.ia + 0.05, ['galuh', 'prop:tungku'], 'MS', 8, 8, 46, d(0.15, 0.6, 1.06)),
    K(T.membakar2 - 0.15, ['prop:tungku', 'galuh'], 'MS', -16, 12, 40, d(0.15, 0.7, 1.06)),
    K(T.kai - 0.1, ['kaisaman', 'galuh', `pos:${KAI_M[0]},1.0,${KAI_M[2]},0.48`], 'FS', 6, 6, 52, d(0.2, 0.8, 1.03)),
    K(T.ini - 0.1, 'arms:kaisaman', 'MCU', -10, 4, 46, d(0.15, 0.6, 1.04)),
    K(T.nanti2 + 0.02, ['kaisaman', B2], 'MS', 8, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.tawa - 0.12, 'arms:galuh', 'MCU', -8, 5, 44, d(0.12, 0.5, 1.05)),
    K(T.memang - 0.05, ['galuh', B1], 'MS', 6, 5, 47, d(0.15, 0.6, 1.04)),
    K(T.galuh3 - 0.05, ['galuh', 'prop:tungku'], 'MS', -8, 8, 46, d(0.15, 0.7, 1.05)),
    K(T.asapnya - 0.05, ['prop:tungku', 'galuh', `pos:${DX - 0.6},2.0,-1.6,0.4`], 'FS', 8, 4, 52, d(0.15, 0.7, 1.04)),
    ]},
  {name: 'tetangga', why: 'cut (outside, next door): the smoke leaves Galuh\'s house -> the neighbours hold their noses -> the cat on the deck wakes and follows the smell', keys: [
    K(R.tetangga, ['prop:rumahg'], 'MS', 20, 5, 50, {push: 1.02}),
    K(30.95, ['amangudin', `pos:${JCX},1.1,${ZF},0.62`], 'MS', 8, 5, 48, d(0.1, 0.65, 1.05)),
    K(T.rumah + 0.5, ['acilmina', 'prop:kucing'], 'FS', -4, 6, 50, d(0.15, 0.6, 1.04)),
    K(33.35, ['prop:kucing', `pos:${KUCING_L[0] - 0.4},0.75,${KUCING_L[2]},0.3`], 'MS', -8, 7, 44, d(0.15, 0.6, 1.04))]},
  {name: 'dapur', why: 'cut (the kitchen again, one take)', keys: [
    K(R.dapur, ['galuh', 'prop:tungku'], 'MS', 6, 5, 46, {push: 1.03}),
    K(T.terdengar - 0.1, 'galuh', 'MCU', -8, 4, 44, d(0.15, 0.6, 1.06)),
    K(T.grr1 - 0.1, ['galuh', 'prop:pintu'], 'FS', 8, 6, 52, d(0.15, 0.6, 1.03)),
    K(T.grr1 + 0.6, ['galuh', `pos:${DX + 1.5},0.6,0.6,0.5`], 'FS', -14, 6, 50, d(0.1, 0.6, 1.03)),
    K(T.grr2 - 0.1, ['prop:jendela', 'prop:pintu'], 'MS', -8, 4, 48, d(0.15, 0.7, 1.06)),
    K(T.gasp - 0.05, 'galuh', 'MCU', -58, 4, 44, d(0.2, 0.55, 1.04)),
    K(T.bayangan + 0.3, ['prop:bayang', 'galuh'], 'FS', -78, 3, 50, d(0.15, 0.7, 1.04)),
    K(T.tolong - 0.1, ['arms:galuh', `pos:${DX + 2.85},1.5,0.3,0.5`], 'MS', -70, 3, 46, d(0.12, 0.5, 1.05)),
    K(T.dia - 0.08, ['prop:bayang', 'galuh'], 'FS', -80, 4, 58, d(0.12, 0.55, 1.08)),
    K(T.kai4 - 0.12, ['kaisaman', 'prop:pintu'], 'FS', 4, 6, 54, {...d(0.25, 0.85, 1.03)}),
    K(BUKA[0] - 0.02, ['kaisaman', 'prop:pintu', 'prop:jendela'], 'FS', -10, 6, 54, d(0.15, 0.6, 1.03)),
    K(BUKA[1] + 0.12, ['prop:bayang', 'galuh'], 'FS', -78, 3, 50, d(0.1, 0.45, 1.03)),
    K(T.meong + 0.02, ['prop:jendela', `pos:${DX + JDX - 0.1},1.98,${RZ0},0.3`], 'MS', -10, 4, 46, d(0.05, 0.45, 1.05)),
    K(MASUK[0] - 0.1, ['prop:pintu', 'prop:kucing', 'kaisaman'], 'FS', 6, 8, 52, d(0.15, 0.6, 1.04)),
    K(T.tawa2 - 0.08, ['kaisaman', 'prop:kucing'], 'FS', -8, 7, 50, d(0.15, 0.6, 1.03)),
    K(T.itu - 0.62, ['kaisaman', 'galuh', 'prop:kucing'], 'FS', 6, 7, 54, d(0.25, 0.75, 1.03)),
    K(T.dia2 - 0.05, ['prop:kucing', 'prop:tungku'], 'MS', 26, 10, 42, d(0.15, 0.7, 1.06)),
    K(T.sebetulnya - 0.1, ['kaisaman', 'galuh'], 'MS', 8, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.memanggil - 0.15, ['kaisaman', 'galuh', B3], 'MS', -8, 4, 50, d(0.15, 0.6, 1.04)),
    K(T.tapi - 0.05, 'arms:kaisaman', 'MCU', 8, 4, 46, d(0.15, 0.6, 1.04)),
    K(T.mengganggu + 0.2, ['kaisaman', 'galuh', B3], 'MS', -6, 4, 48, d(0.15, 0.6, 1.06)),
    K(T.ibadahE + 0.35, 'galuh', 'MCU', -30, 5, 44, d(0.15, 0.5, 1.04)),
    K(T.api - 0.1, ['kaisaman', 'prop:tungku'], 'FS', -6, 7, 52, d(0.15, 0.6, 1.04)),
    K(T.anak - 0.1, ['kaisaman', 'galuh'], 'MS', 8, 5, 50, d(0.15, 0.7, 1.03)),
    K(T.mungkin - 0.1, 'arms:kaisaman', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.menjaga - 0.1, ['kaisaman', 'galuh', B4], 'MS', 6, 5, 50, d(0.15, 0.7, 1.05)),
    K(T.itu4 - 0.1, ['kaisaman', 'galuh', 'prop:kucing'], 'FS', -6, 7, 52, d(0.15, 0.7, 1.05))]},
  {name: 'siang', why: 'cut (noon): the two of them at the hearth -> the cat walks in with a plate -> it sits down first at the mat', keys: [
    K(R.siang, ['galuh', 'kaisaman', 'prop:tungku'], 'FS', 10, 7, 52, {push: 1.05}),
    K(T.membakar3 - 0.1, ['galuh', 'prop:tungku', 'kaisaman'], 'FS', 16, 12, 50, d(0.15, 0.7, 1.05)),
    K(T.ditemani - 0.1, ['kaisaman', 'galuh', 'prop:tungku'], 'FS', 8, 6, 50, d(0.15, 0.7, 1.04)),
    K(T.harimaunya3 - 0.05, ['prop:pintu', 'galuh'], 'FS', -6, 7, 52, d(0.15, 0.7, 1.03)),
    K(T.datang4 - 0.1, ['prop:kucing', `pos:${DX + 0.6},0.35,0,0.5`], 'MS', 8, 9, 46, d(0.2, 0.8, 1.04)),
    K(LETAK - 0.35, ['prop:kucing', `pos:${KUCING_S[0] + 0.55},0.2,${KUCING_S[2]},0.4`], 'MS', -10, 12, 42, d(0.15, 0.7, 1.05)),
    K(T.sendiriE - 0.2, ['prop:kucing', 'galuh'], 'MS', 27, 10, 44, d(0.15, 0.6, 1.04))]},
];
void NYALA; void DATANG; void TIKAR; void JCX;
export const KICKS: Kick[] = [{t: T.grr2, a: 0.22, z: 0.02}, {t: T.muncul, a: 0.3, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
