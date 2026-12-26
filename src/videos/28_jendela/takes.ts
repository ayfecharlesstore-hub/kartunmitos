// CAMERA - "Jangan Keluar Masuk Lewat Jendela". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | sore (the deck, that afternoon) | dapur (the
// kitchen, one take of 58 s: afternoon -> night -> lamp) | pintu (from then on). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {LX, ZF, JCX, PCX, JL, DX, RZ0, JD, JDX, TOP, PIRING, MALING, UTUH_A, NINI_A, UTUH_N, NINI_N, PT, type V3} from './jendelaData';
import {T, NAIK, TURUN, KELUAR, MASUK, NYALA, ANGKAT, TUTUP, KUNCI, BUKA2} from './waktu';
import {monyetNow, tudungNow} from './stage';
const JY = (JD.y0 + JD.y1) / 2;
export const PROPS: Props = {
  get monyet(): [V3, number | V3] { return [monyetNow(), [0.32, 0.4, 0.1]]; },
  get tudung(): [V3, number | V3] { const p = tudungNow(); return [[p[0], p[1] + 0.28, p[2]], [0.46, 0.32, 0.1]]; },
  jendela: [[DX + JDX, JY, RZ0] as V3, [0.72, 0.72, 0.1] as V3],
  jendelal: [[JCX, JY, ZF] as V3, [0.72, 0.72, 0.1] as V3],
  jendelalama: [[LX + JCX, JY, ZF] as V3, [0.72, 0.72, 0.1] as V3],
  pintu: [[PCX, 1.0, ZF] as V3, [0.56, 1.0, 0.1] as V3],
  rumah: [[0.1, 1.7, ZF] as V3, [2.3, 1.7, 0.3] as V3],
  maling: [[MALING[0], 0.55, MALING[2]] as V3, [0.46, 0.52, 0.1] as V3],
  meja: [[PIRING[0], TOP + 0.12, PIRING[2]] as V3, [0.42, 0.3, 0.2] as V3],
  ambang: [[DX + (PT.x0 + PT.x1) / 2, 0.75, RZ0] as V3, [0.42, 0.7, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const B0 = `pos:${-0.32 + 0.46},1.4,-0.43,0.37`, B1 = `pos:${NINI_A[0] + 0.02},1.86,${NINI_A[2] - 0.25},0.34`, B2 = `pos:${UTUH_A[0] + 0.42},1.38,${UTUH_A[2] - 0.2},0.37`, B3 = `pos:${UTUH_N[0] - 0.36},1.42,${UTUH_N[2] - 0.35},0.35`;
void NINI_N; void JL; void KUNCI; void MASUK; void BUKA2;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Utuh leaps in through the window, a masked thief right behind him, Nini Ijah horrified', keys: [
    K(R.thumb, [`pos:${DX - 0.16},0.72,-0.8,0.72`], 'MCU', 2, 3, 46, {sy: -0.42})]},
  {name: 'legenda', why: 'sepia, what old people say: Kai speaks -> the boy hops out of the window and in again -> the thief climbs out with his sack', keys: [
    K(R.legenda, 'arms:kaibanjar', 'MCU', -10, 4, 44, {push: 1.06}),
    K(T.keluar - 0.3, ['prop:jendelalama', 'kaibanjar'], 'MS', 8, 7, 52, d(0.12, 0.5, 1.03)),
    K(T.nanti + 0.02, ['prop:jendelalama', `pos:${LX + JCX - 0.35},0.6,${ZF + 0.7},0.7`], 'MS', 14, 6, 48, d(0.15, 0.6, 1.03)),
    K(5.35, ['malinglama', 'kaibanjar'], 'FS', -4, 6, 54, d(0.12, 0.6, 1.03))]},
  {name: 'sore', why: 'cut (that afternoon): the house on the river, Utuh coming home -> the door is far -> the window is near: hup', keys: [
    K(R.sore, ['prop:rumah', 'utuh'], 'FS', 14, 5, 50, {push: 1.04}),
    K(7.0, ['utuh', `pos:${JCX + 0.7},0.9,${ZF},0.4`], 'FS', 4, 5, 50, d(0.2, 0.7, 1.03)),
    K(7.85, ['utuh', B0], 'MS', -6, 5, 48, {...d(0.2, 0.8, 1.04)}),
    K(9.3, ['utuh', 'prop:jendelal'], 'MS', 10, 6, 50, d(0.15, 0.5, 1.05))]},
  {name: 'dapur', why: 'cut (inside the kitchen, one take)', keys: [
    K(R.dapur, ['prop:jendela', 'utuh'], 'MS', 6, 4, 48, {push: 1.03}),
    K(TURUN[0] + 0.12, ['utuh', 'prop:jendela', 'niniijah'], 'FS', -6, 7, 54, d(0.12, 0.5, 1.03)),
    K(T.nini - 0.1, ['niniijah', 'utuh'], 'MS', 8, 6, 50, d(0.15, 0.7, 1.04)),
    K(T.lewat2 - 0.1, 'arms:niniijah', 'MCU', -10, 5, 46, d(0.15, 0.6, 1.04)),
    K(T.nanti2 + 0.05, ['niniijah', 'utuh', B1], 'MS', 8, 5, 52, d(0.15, 0.7, 1.03)),
    K(T.tawa - 0.1, 'arms:utuh', 'MCU', -8, 5, 44, d(0.12, 0.5, 1.05)),
    K(T.memang - 0.05, ['utuh', B2], 'MS', 6, 5, 48, d(0.15, 0.6, 1.04)),
    K(24.2, ['utuh', 'prop:jendela', 'niniijah'], 'FS', -6, 8, 52, d(0.15, 0.7, 1.02)),
    K(KELUAR[1] - 0.1, ['prop:jendela', 'utuh', 'niniijah'], 'MS', 6, 6, 50, d(0.12, 0.6, 1.03)),
    K(27.0, ['niniijah', 'prop:meja'], 'MS', -8, 9, 50, d(0.15, 0.7, 1.03)),
    K(T.jendelanya - 0.15, ['prop:jendela'], 'MS', 8, 3, 46, d(0.2, 0.9, 1.06)),
    K(T.tengah + 0.1, ['prop:jendela', 'prop:ambang', 'prop:meja'], 'FS', -4, 8, 54, d(0.2, 1.0, 1.03)),
    K(T.terdengar + 0.75, ['utuh', 'prop:meja'], 'MS', 8, 6, 48, d(0.15, 0.8, 1.04)),
    K(T.krek1 - 0.35, ['prop:jendela'], 'MS', -8, 4, 48, d(0.15, 0.6, 1.05)),
    K(T.krek2 - 0.25, ['prop:meja', 'prop:tudung'], 'MS', 8, 7, 46, {...d(0.1, 0.45, 1.05), sx: 0.14}),
    K(T.gasp - 0.02, 'utuh', 'MCU', -6, 4, 44, d(0.1, 0.4, 1.06)),
    K(T.ada - 0.05, ['prop:maling', 'prop:meja'], 'MS', 2, 5, 46, {...d(0.15, 0.6, 1.08), sx: 0.32}),
    K(T.tolong - 0.1, ['utuh', 'prop:maling'], 'FS', -8, 6, 50, d(0.12, 0.6, 1.03)),
    K(T.adaMaling - 0.1, 'arms:utuh', 'MCU', 8, 4, 46, d(0.12, 0.5, 1.05)),
    K(T.pisang - 0.05, ['prop:maling', 'prop:meja'], 'MS', -6, 7, 44, {...d(0.12, 0.5, 1.05), sx: 0.12}),
    K(T.nini4 - 0.1, ['niniijah', 'utuh', 'prop:maling'], 'FS', 6, 8, 54, d(0.15, 0.7, 1.02)),
    K(NYALA - 0.12, ['niniijah', 'utuh', 'prop:tudung'], 'FS', 12, 8, 54, d(0.12, 0.6, 1.02)),
    K(T.lihat - 0.25, ['niniijah', 'prop:tudung'], 'MS', -6, 7, 50, {...d(0.15, 0.7, 1.03), sx: 0.08}),
    K(T.utuh4 + 0.1, ['prop:tudung', 'niniijah'], 'MS', -6, 7, 48, d(0.12, 0.6, 1.05)),
    K(ANGKAT[0] - 0.05, [`pos:${MALING[0]},0.42,${MALING[2]},0.42`, `pos:${NINI_N[0]},1.1,${NINI_N[2]},0.25`], 'MS', -4, 4, 44, {...d(0.12, 0.35, 1.04), sx: 0.12}),
    K(T.monyetE + 0.35, ['prop:monyet', 'niniijah', 'utuh'], 'FS', -5, 7, 54, d(0.12, 0.5, 1.02)),
    K(T.lewat4 + 0.05, ['niniijah', 'utuh'], 'MS', 8, 5, 50, d(0.15, 0.6, 1.04)),
    K(T.tapi - 0.05, ['prop:monyet', 'niniijah', 'utuh'], 'FS', -9, 5, 50, d(0.15, 0.7, 1.06)),
    K(T.membuat - 0.05, ['prop:jendela', 'prop:monyet'], 'MS', 6, 4, 44, d(0.12, 0.6, 1.05)),
    K(T.lagi2 - 0.1, ['niniijah', 'utuh'], 'MS', -6, 5, 50, d(0.15, 0.6, 1.03)),
    K(T.melompat3 - 0.05, ['utuh', 'niniijah', B3], 'MS', 8, 5, 48, d(0.15, 0.6, 1.05)),
    K(T.mungkin - 0.1, 'arms:niniijah', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(62.62, ['niniijah', 'utuh', 'prop:jendela'], 'FS', 6, 7, 54, d(0.15, 0.7, 1.02)),
    K(TUTUP[0] + 0.02, ['prop:jendela', 'niniijah', 'utuh'], 'MS', -5, 6, 48, d(0.12, 0.6, 1.05)),
    K(T.itu4 - 0.15, ['niniijah', 'utuh', 'prop:jendela'], 'MS', 7, 5, 48, d(0.15, 0.6, 1.05))]},
  {name: 'pintu', why: 'cut (from then on): Utuh walks past the shut window to the door -> the barred window -> the monkey, with the empty plate, goes to the door and knocks', keys: [
    K(R.pintu, ['utuh', 'prop:rumah'], 'FS', -10, 5, 50, {push: 1.05}),
    K(70.1, ['utuh', 'prop:pintu'], 'FS', 10, 6, 50, d(0.2, 0.8, 1.05)),
    K(T.dan - 0.2, ['prop:jendelal'], 'MS', -10, 4, 48, d(0.15, 0.8, 1.04)),
    K(73.45, ['prop:monyet', 'prop:pintu'], 'FS', 8, 6, 52, d(0.12, 0.8, 1.04)),
    K(T.tapi3, ['prop:monyet', `pos:${PCX},0.75,${ZF},0.5`], 'MS', -8, 5, 46, d(0.12, 0.6, 1.05))]},
];
export const KICKS: Kick[] = [{t: T.monyet + 0.02, a: 0.24, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
void NAIK;
