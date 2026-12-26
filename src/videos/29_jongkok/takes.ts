// CAMERA - "Jangan Makan Sambil Jongkok". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | pulang (the deck by the sea, one take, 67 s) |
// sejak (another day) | laut (under water). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {EMBER, UDI, UDI_B, KAKEK_M, LEG_B, GUR, UDI_S, type V3} from './jongkokData';
import {T, JONGKOK, JULUR, BERDIRI, PLOP, JATUH, SILA} from './waktu';
export const PROPS: Props = {
  ember: [[EMBER[0], 0.32, EMBER[2]] as V3, [0.27, 0.36, 0.1] as V3],
  lengan: [[UDI_B[0] + 0.15, 0.2, UDI_B[2]] as V3, [0.2, 0.22, 0.05] as V3],
  pinggang: [[UDI_B[0], 0.36, UDI_B[2]] as V3, [0.26, 0.24, 0.05] as V3],
  gurita: [[GUR[0], GUR[1], GUR[2]] as V3, [0.44, 0.46, 0.05] as V3],
  rumah: [[0.3, 1.3, -2.1] as V3, [2.4, 1.35, 0.3] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push, blur: 6});
const BL = `pos:${LEG_B[0] - 0.06},1.36,${LEG_B[2] - 0.2},0.38`, B1 = `pos:${KAKEK_M[0] - 0.52},1.5,${KAKEK_M[2] - 0.35},0.36`, B2 = `pos:${UDI[0] - 0.4},1.2,${UDI[2] - 0.25},0.38`, B3 = `pos:${KAKEK_M[0] + 0.64},1.5,${KAKEK_M[2] - 0.35},0.36`, AG = `pos:${UDI[0] + 0.44},0.86,${UDI[2]},0.15`;
const KAKI = `pos:${UDI[0]},0.1,${UDI[2] + 0.1},0.34`; void BERDIRI; void UDI_S;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: La Udi squats on a bench with his plate, a long pink thing hangs from under his shirt, Kakek Amir points at it in horror', keys: [
    K(R.thumb, ['laudi', 'pos:0.36,0.34,0.25,0.46'], 'MCU', -4, 4, 44, {sy: -0.4})]},
  {name: 'legenda', why: 'sepia, what old people say: the elder and the boy who eats squatting -> he warns -> the bubble: usus slides down', keys: [
    K(R.legenda, ['bocahbuton', 'tetuabuton'], 'MS', 10, 6, 52, {push: 1.05, sy: -0.04}),
    K(T.jangan - 0.06, 'arms:tetuabuton', 'MCU', -10, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.jangan + 0.95, ['bocahbuton'], 'MS', 12, 6, 44, d(0.15, 0.6, 1.05)),
    K(T.nanti + 0.02, ['bocahbuton', BL], 'MS', -6, 5, 48, d(0.15, 0.6, 1.04))]},
  {name: 'pulang', why: 'cut (that noon, the deck by the sea, one take)', keys: [
    K(R.pulang, ['kakekamir', 'prop:rumah'], 'FS', 16, 6, 50, {push: 1.03}),
    K(7.2, ['kakekamir', 'pos:0.8,0.4,0,0.4'], 'FS', -6, 7, 52, d(0.2, 0.9, 1.04)),
    K(8.45, ['kakekamir', 'prop:ember'], 'MS', 8, 7, 48, d(0.15, 0.6, 1.04)),
    K(T.udi1 + 0.12, ['laudi', 'pos:-0.7,0.6,0.05,0.42', 'prop:ember'], 'FS', -8, 8, 54, d(0.15, 0.7, 1.04)),
    K(JONGKOK[0] - 0.05, ['laudi', 'prop:ember'], 'FS', 6, 8, 46, d(0.15, 0.6, 1.05)),
    K(T.tepat - 0.1, ['prop:ember', 'laudi'], 'MS', -10, 7, 44, d(0.15, 0.7, 1.05)),
    K(T.kakek2 - 0.6, ['kakekamir', 'laudi'], 'MS', 8, 7, 52, {...d(0.15, 0.7, 1.03), sy: -0.03}),
    K(T.duduk1 - 0.1, 'arms:kakekamir', 'MCU', -10, 5, 46, d(0.15, 0.6, 1.04)),
    K(T.nanti2 - 0.02, ['kakekamir', 'laudi', B1], 'MS', 8, 6, 52, d(0.15, 0.7, 1.03)),
    K(T.tawa - 0.12, 'laudi', 'MS', -8, 6, 44, d(0.12, 0.5, 1.06)),
    K(T.memang - 0.08, ['laudi', B2], 'MS', 6, 5, 48, d(0.15, 0.6, 1.04)),
    K(24.1, ['laudi', 'prop:ember'], 'FS', -8, 9, 48, d(0.15, 0.7, 1.05)),
    K(T.satu - 0.2, ['laudi', AG], 'MCU', 6, 6, 44, d(0.15, 0.5, 1.05)),
    K(T.tiga - 0.3, ['laudi', 'prop:ember', AG], 'FS', -6, 8, 46, d(0.15, 0.6, 1.04)),
    K(T.tiba - 0.05, 'laudi', 'MCU', 8, 4, 42, d(0.1, 0.4, 1.06)),
    K(T.dingin - 0.1, ['laudi', `pos:${UDI[0]},0.3,${UDI[2]},0.42`], 'MS', -6, 5, 44, d(0.15, 0.5, 1.05)),
    K(T.menunduk, 'laudi', 'MCU', 6, 4, 44, d(0.12, 0.4, 1.05)),
    K(T.sesuatu - 0.05, ['prop:lengan'], 'CU', -8, 5, 40, {...d(0.12, 0.5, 1.08)}),
    K(T.menjuntai - 0.05, ['laudi', 'prop:lengan'], 'FS', 6, 5, 44, {...d(0.15, 0.6, 1.05), sy: 0.1}),
    K(T.tolong - 0.08, ['arms:laudi', 'prop:lengan'], 'MS', -6, 5, 48, {...d(0.1, 0.4, 1.05), sy: 0.08}),
    K(T.ususku3 - 0.05, ['laudi', 'prop:lengan'], 'MS', 8, 5, 42, {...d(0.12, 0.5, 1.06), sy: 0.12}),
    K(T.kakek5 - 0.1, ['laudi', 'kakekamir'], 'FS', -6, 7, 54, {...d(0.15, 0.7, 1.02), sy: 0.06}),
    K(T.angkat - 0.02, ['prop:pinggang', 'laudi', 'kakekamir'], 'MS', 8, 5, 48, {...d(0.15, 0.6, 1.04), sy: 0.1}),
    K(PLOP - 0.12, ['laudi', 'kakekamir'], 'MS', -4, 4, 48, {...d(0.1, 0.32, 1.05), sy: 0.04}),
    K(T.menempel - 0.15, 'laudi', 'MS', 6, 4, 42, {...d(0.15, 0.6, 1.05), sy: 0.08}),
    K(T.tawaK - 0.15, ['kakekamir', 'laudi'], 'MS', -8, 5, 50, {...d(0.12, 0.5, 1.04), sy: 0.04}),
    K(T.itu - 0.1, ['kakekamir', 'laudi', 'prop:pinggang'], 'MS', 6, 5, 48, {...d(0.15, 0.6, 1.04), sy: 0.06}),
    K(T.dari2 - 0.1, ['laudi', 'kakekamir', 'prop:ember'], 'FS', -6, 9, 52, d(0.12, 0.5, 1.03)),
    K(T.makan4 - 0.05, 'arms:kakekamir', 'MCU', 8, 4, 46, d(0.15, 0.6, 1.03)),
    K(T.tidak - 0.05, ['kakekamir', B3], 'MCU', -24, 4, 44, d(0.15, 0.6, 1.05)),
    K(T.kakimu - 0.3, ['laudi', KAKI], 'FS', -8, 7, 44, d(0.15, 0.6, 1.05)),
    K(T.mudah - 0.1, ['laudi', KAKI, 'kakekamir'], 'FS', 6, 8, 50, d(0.12, 0.5, 1.03)),
    K(T.jadi - 0.08, 'arms:kakekamir', 'MCU', -8, 4, 48, d(0.15, 0.6, 1.04)),
    K(SILA + 0.1, ['laudi', 'kakekamir', 'prop:ember'], 'FS', 8, 8, 50, d(0.15, 0.6, 1.05)),
    K(T.mungkin - 0.1, 'arms:kakekamir', 'MCU', -8, 4, 46, d(0.15, 0.6, 1.05)),
    K(T.tapi2 - 0.02, ['laudi'], 'MS', -10, 6, 40, d(0.15, 0.7, 1.05)),
    K(T.itu5 - 0.1, ['laudi', 'kakekamir', 'prop:ember'], 'FS', -6, 8, 52, d(0.15, 0.7, 1.05))]},
  {name: 'sejak', why: 'cut (another day): both sit cross-legged on the mat, eating', keys: [
    K(R.sejak, ['laudi', 'kakekamir', 'pos:0,0.1,0.45,0.5'], 'FS', 10, 9, 50, {push: 1.05}),
    K(T.selalu - 0.1, ['laudi', `pos:${UDI_S[0]},0.12,${UDI_S[2]},0.3`], 'FS', -6, 7, 44, d(0.15, 0.6, 1.05))]},
  {name: 'laut', why: 'cut (under water): the octopus hugging the stilt -> the bubble with La Udi and hearts', keys: [
    K(R.laut, ['prop:gurita', 'pos:80,1.3,0,1.1'], 'MS', 14, 4, 52, {push: 1.05}),
    K(T.sudah + 0.1, ['prop:gurita'], 'MS', -8, 4, 46, d(0.15, 0.9, 1.05)),
    K(T.masih - 0.15, ['prop:gurita', `pos:${GUR[0] + 0.52},${GUR[1] + 0.78},${GUR[2]},0.42`], 'MS', 5, 3, 48, d(0.15, 0.7, 1.05))]},
];
void JULUR;
export const KICKS: Kick[] = [{t: PLOP, a: 0.3, z: 0.02}, {t: JATUH[1], a: 0.35, z: 0.02}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
