// CAMERA - "Jangan Memandikan Kucing di Dalam Rumah". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | langit (the yard) | ruang (the middle room, one take of 76 s) | halaman. az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {HX, RZ0, JX, JN, BAS, OYL, M_B, A_T, YB, YO, YA, type V3} from './data';
import {T, TARUH, ANGKAT, GUNUNG, PECAH, PAKAI, KE_J, DARI_J, PEL, KELUAR, PAYUNG} from './waktu';
import {oyenNow} from './stage';
export const PROPS: Props = {
  get oyen(): [V3, number | V3] { return [oyenNow(), [0.34, 0.34, 0.1]]; },
  bak: [[BAS[0], 0.42, BAS[2]] as V3, [0.42, 0.42, 0.1] as V3],
  jendela: [[JX, (JN.y0 + JN.y1) / 2, RZ0] as V3, [0.72, 0.74, 0.1] as V3],
  bakh: [[YB[0], 0.42, YB[2]] as V3, [0.42, 0.42, 0.1] as V3],
  payung: [[YA[0] - 0.4, 1.75, YA[2]] as V3, [0.6, 0.35, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.05) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const BA = `pos:${A_T[0] - 0.62},2.02,0.3,0.46`, BM = `pos:${M_B[0] + 0.5},1.66,0.6,0.44`, AH = `pos:${A_T[0]},1.2,${A_T[2]},0.4`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: soapy Oyen in the basin, a storm cloud over him indoors, Mira and Atuk shocked', keys: [
    K(R.thumb, [`pos:${BAS[0]},0.66,${BAS[2]},0.7`], 'MS', 0, 4, 46, {sy: -0.42, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: a girl baths a cat indoors, the elder warns -> a storm cloud under the ceiling', keys: [
    K(R.legenda, ['bocahjwi', 'tetuamelayu', 'prop:bak'], 'FS', 8, 7, 50, {push: 1.05}),
    K(T.jangan - 0.05, ['tetuamelayu', 'prop:bak'], 'MS', -7, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.memandikan + 0.3, ['prop:bak', 'bocahjwi', 'tetuamelayu'], 'MS', 8, 8, 46, d(0.15, 0.7, 1.05)),
    K(T.nanti - 0.05, ['bocahjwi', 'tetuamelayu', `pos:${BAS[0]},2.1,${BAS[2]},0.5`], 'FS', -4, 3, 52, d(0.15, 0.8, 1.05))]},
  {name: 'langit', why: 'cut (that noon, outside): the smiling sun -> Mira with the big basin, muddy Oyen behind her', keys: [
    K(R.langit, [`pos:${HX + 3.2},5.2,-4.2,2.0`], 'MS', 0, -6, 50, {push: 1.03}),
    K(T.langit - 0.1, ['mira', 'prop:oyen', `pos:${HX + 2.05},0.6,3.0,0.2`], 'FS', 6, 3, 48, d(0.25, 0.9, 1.04))]},
  {name: 'ruang', why: 'cut (the middle room, one take): the basin -> muddy Oyen -> the warning -> the suds -> he trembles -> tes, tes -> the rain -> the basin on her head -> the window -> the reveal -> the wet floor', keys: [
    K(R.ruang, ['mira', 'pos:-0.6,1.0,0.6,0.8'], 'FS', 14, 8, 50, {push: 1.05}),
    K(TARUH[0] - 0.35, ['mira', 'prop:bak'], 'FS', 6, 9, 48, d(0.2, 0.9, 1.04)),
    K(T.ia - 0.05, ['prop:oyen', 'mira'], 'MS', -8, 7, 46, d(0.2, 0.7, 1.04)),
    K(T.kucingnya + 0.1, 'prop:oyen', 'MCU', 4, 5, 44, {...d(0.15, 0.7, 1.05), sx: 0.24}),
    K(17.25, ['mira', 'atukjalil', 'prop:oyen'], 'FS', 4, 6, 50, d(0.2, 0.9, 1.04)),
    K(T.jangan2 - 0.1, ['atukjalil', 'mira', 'prop:oyen'], 'FS', -5, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.nanti2 - 0.2, ['atukjalil', 'mira', 'prop:oyen', BA], 'FS', 5, 4, 50, d(0.15, 0.7, 1.05)),
    K(T.tawa - 0.15, 'arms:mira', 'MCU', -8, 4, 45, d(0.12, 0.55, 1.05)),
    K(T.awannya - 0.2, ['mira', 'prop:oyen', BM], 'MS', 7, 4, 48, d(0.15, 0.6, 1.05)),
    K(ANGKAT[0] - 0.3, ['mira', 'prop:oyen', 'prop:bak'], 'FS', -5, 9, 48, d(0.15, 0.7, 1.04)),
    K(T.oyen2 + 0.1, ['prop:bak', 'mira'], 'MS', 8, 8, 46, d(0.15, 0.7, 1.05)),
    K(T.oyen3 - 0.1, 'prop:oyen', 'MCU', -4, 4, 42, {...d(0.15, 0.6, 1.06), sx: -0.22}),
    K(T.matanya - 0.05, `pos:${BAS[0]},0.54,${BAS[2]},0.2`, 'CU', 6, 3, 42, d(0.15, 0.7, 1.09)),
    K(T.badannya - 0.05, `pos:${BAS[0] + 0.05},0.46,${BAS[2]},0.36`, 'MS', -2, 6, 42, {...d(0.15, 0.7, 1.04), sx: -0.17}),
    K(T.tes1 - 0.28, ['arms:mira', `pos:${M_B[0] - 0.32},1.36,${M_B[2]},0.3`], 'MCU', 6, 3, 45, {...d(0.12, 0.6, 1.05), sx: 0.12}),
    K(T.gasp1 - 0.1, 'arms:mira', 'MCU', -4, 3, 45, {...d(0.12, 0.55, 1.05), sx: 0.1}),
    K(T.air - 0.1, `pos:${M_B[0] - 0.32},0.78,${M_B[2]},0.34`, 'MCU', 6, 3, 42, {...d(0.12, 0.6, 1.08), sx: 0.08}),
    K(T.lalu - 0.05, ['mira', 'prop:bak', 'pos:-0.5,1.5,1,0.3'], 'MS', -6, 5, 46, d(0.12, 0.6, 1.04)),
    K(T.hujan3 - 0.12, ['mira', 'atukjalil', 'pos:0,1.9,1,0.5'], 'FS', 5, 5, 52, d(0.12, 0.7, 1.04)),
    K(T.atuk2 - 0.05, ['mira', 'prop:bak'], 'MS', -8, 4, 46, d(0.12, 0.6, 1.04)),
    K(T.maaf - 0.08, 'arms:mira', 'MCU', 8, 3, 45, {...d(0.12, 0.6, 1.05), sx: 0.24}),
    K(T.awanE + 0.1, ['mira', 'atukjalil', 'prop:bak'], 'FS', -5, 6, 50, d(0.15, 0.7, 1.05)),
    K(PAKAI[0] - 0.25, ['mira', 'prop:bak', 'pos:-1.35,0.4,0.4,0.24'], 'MS', 6, 6, 47, d(0.12, 0.6, 1.04)),
    K(T.kepalanyaE + 0.1, ['mira', 'prop:bak'], 'MS', -8, 4, 45, d(0.12, 0.6, 1.05)),
    K(KE_J[0] - 0.05, ['mira', 'atukjalil', 'prop:jendela'], 'FS', 4, 6, 50, d(0.15, 0.9, 1.03)),
    K(T.membuka - 0.35, ['prop:jendela', 'atukjalil'], 'MS', -10, 5, 48, d(0.15, 0.8, 1.05)),
    K(T.matahari - 0.25, ['prop:jendela', 'arms:atukjalil'], 'MS', 8, 3, 44, d(0.15, 0.8, 1.06)),
    K(DARI_J[0] + 0.15, ['mira', 'atukjalil', 'prop:bak'], 'FS', -5, 6, 50, d(0.15, 0.9, 1.04)),
    K(T.hujan4E - 0.4, ['atukjalil', 'mira'], 'MS', 6, 5, 48, d(0.15, 0.7, 1.04)),
    K(PECAH - 0.12, ['prop:bak'], 'MCU', 6, 6, 46, d(0.12, 0.5, 1.07)),
    K(T.mengibaskan + 0.3, ['prop:bak', 'mira', 'atukjalil', 'pos:-0.12,1.42,1.0,0.4'], 'FS', 5, 6, 50, d(0.15, 0.7, 1.04)),
    K(T.tawa2 - 0.12, ['atukjalil', 'prop:bak', 'mira'], 'MS', -6, 5, 48, d(0.12, 0.6, 1.05)),
    K(T.memandikan4 + 0.1, ['atukjalil', 'mira', BA], 'FS', 5, 4, 50, d(0.15, 0.7, 1.05)),
    K(T.tapi - 0.1, ['atukjalil', 'mira'], 'MS', -7, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.lantainya - 0.1, ['pos:0.45,0.02,1.55,0.6', 'atukjalil', 'mira'], 'FS', 6, 16, 50, d(0.15, 0.8, 1.05)),
    K(T.kamu - 0.12, ['atukjalil', 'mira', BA], 'FS', -5, 4, 50, d(0.12, 0.6, 1.03)),
    K(T.terpeleset - 0.05, ['mira', `pos:${M_B[0]},1.45,0.9,0.3`, 'prop:bak'], 'MS', 7, 6, 48, d(0.12, 0.45, 1.04)),
    K(T.jadi2 - 0.1, ['atukjalil', 'mira', BA], 'FS', -5, 4, 50, d(0.15, 0.7, 1.05)),
    K(T.mungkin - 0.2, ['atukjalil', 'mira', 'prop:bak'], 'FS', 5, 6, 48, d(0.2, 0.8, 1.05)),
    K(T.tapi2 + 0.1, ['mira', 'prop:bak', 'atukjalil'], 'FS', -7, 10, 48, d(0.15, 0.8, 1.05)),
    K(T.itu5 - 0.1, ['mira', 'prop:bak'], 'MS', 6, 8, 48, d(0.15, 0.7, 1.05))]},
  {name: 'halaman', why: 'cut (from then on, the yard): the bath in the sun -> Atuk Jalil with an umbrella -> Oyen gets out -> the umbrella opens just in time', keys: [
    K(R.halaman, ['mira', 'prop:bakh', 'atukjalil'], 'FS', 6, 6, 50, {push: 1.05}),
    K(T.mira7 + 0.1, ['mira', 'prop:bakh'], 'MS', -7, 7, 47, d(0.15, 0.7, 1.05)),
    K(T.dan + 0.02, 'arms:atukjalil', 'MS', 7, 4, 46, d(0.15, 0.7, 1.05)),
    K(KELUAR[0] - 0.12, ['mira', 'atukjalil', 'prop:bakh'], 'FS', -4, 8, 50, d(0.15, 0.8, 1.04)),
    K(T.selesai - 0.1, 'prop:oyen', 'MS', 6, 5, 46, {...d(0.15, 0.6, 1.05), sx: 0.16}),
    K(PAYUNG - 0.4, ['atukjalil', 'prop:oyen', 'mira', 'prop:payung'], 'FS', -4, 6, 50, d(0.15, 0.55, 1.05))]},
];
void OYL; void GUNUNG; void AH; void PEL; void YO;
export const KICKS: Kick[] = [{t: PECAH + 0.1, a: 0.35, z: 0.03}, {t: T.hidung + 0.02, a: 0.15, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
