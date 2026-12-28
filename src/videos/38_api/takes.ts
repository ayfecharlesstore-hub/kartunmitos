// CAMERA - "Jangan Main Api Malam Hari". Cut ONLY when time / place changes: thumb (frame 0) | legenda (sepia) | teras (the power cut, one take) | sadar (midnight, one take) | kilas (what had happened) | nasihat | akhir (some nights later). az 0 = the camera on the +z side.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {ANG, RT, RTL, A0, N0, N_P, N_N, A_N, API, A_MDR, NL, A_A, BANTAL, PX, LAMP, L_A, type V3} from './data';
import {T, AMBIL, PUTAR2, NEK_MASUK, KE_UJUNG, TARUH, REBAH, BANGUN, BERDIRI, BTL, MUNDUR, KENA, PADAM} from './waktu';
export const PROPS: Props = {
  anglo: [[ANG[0], 0.36, ANG[2]] as V3, [0.3, 0.34, 0.1] as V3],
  ranting: [[RT[0] - RTL * 0.6, 0.12, RT[2]] as V3, [0.34, 0.16, 0.1] as V3],
  api: [[API[0], 0.16, API[2]] as V3, [0.34, 0.26, 0.1] as V3],
  bola: [[LAMP[0], LAMP[1] + 0.1, LAMP[2]] as V3, [0.3, 0.26, 0.1] as V3],
  pintu: [[PX, 1.0, N_P[2]] as V3, [0.5, 1.0, 0.1] as V3],
  baring: [[-0.24, 0.24, 1.2] as V3, [0.66, 0.3, 0.1] as V3],
  nekbaring: [[NL[0] - 0.66, 0.26, NL[2]] as V3, [0.86, 0.34, 0.1] as V3],
};
const d = (lead = 0.15, dur = 0.7, push = 1.05) => ({move: 'dolly' as const, lead, dur, push, blur: 4});
const TW = `pos:${A0[0] - 0.4},0.85,0.7,0.12`;
const BN0 = `pos:${N0[0] - 0.42},1.98,0.35,0.46`, BA = `pos:${A0[0] + 0.5},1.66,0.6,0.42`, RING = `pos:${A0[0] - 0.5},0.92,${A0[2]},0.4`, BNN = `pos:${N_N[0] - 0.44},1.98,0.5,0.48`;
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Amat, his shorts soaked, the burning twig drawing a ring; Nek Leha points', keys: [
    K(R.thumb, ['pos:-0.24,0.55,1.9,0.42', 'pos:0.3,0.86,0.95,0.22'], 'MS', 0, 4, 46, {sy: -0.36, dof: 1})]},
  {name: 'legenda', why: 'sepia, what old people say: a boy whirls a glowing twig, the elder warns -> a puddle under him', keys: [
    K(R.legenda, ['bocahjwi', 'tetuamelayu', `pos:${L_A[0] - 0.55},0.8,0.8,0.3`], 'FS', 7, 6, 50, {push: 1.05}),
    K(T.jangan - 0.05, ['tetuamelayu', 'bocahjwi', `pos:${L_A[0] - 0.5},0.9,0.8,0.3`], 'MS', -6, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.nanti - 0.05, ['bocahjwi', 'tetuamelayu', `pos:${L_A[0] - 0.4},0.6,0.8,0.3`], 'FS', 5, 5, 48, d(0.15, 0.7, 1.05)),
    K(T.kencing + 0.35, ['bocahjwi', 'tetuamelayu', `pos:${L_A[0] - 0.36},0.8,0.8,0.14`], 'MS', -4, 6, 46, d(0.15, 0.6, 1.05))]},
  {name: 'teras', why: 'cut (that night, the terrace, one take): the bulb goes out -> the twig out of the brazier -> the ring of light, Wusss -> the warning -> he laughs -> he goes on -> the twig on the boards -> asleep, the tip still glows', keys: [
    K(R.teras, ['amat', 'nekleha', 'prop:bola'], 'FS', 6, 4, 52, {push: 1.04}),
    K(PADAM + 0.45, ['amat', 'nekleha'], 'FS', -5, 5, 50, d(0.2, 0.7, 1.05)),
    K(T.amat - 0.05, ['prop:anglo', 'amat'], 'MS', 7, 7, 48, d(0.15, 0.7, 1.05)),
    K(AMBIL[1] - 0.1, ['arms:amat', RING], 'MS', -5, 4, 47, d(0.15, 0.7, 1.05)),
    K(T.lingkaran - 0.1, ['amat', RING], 'MS', 6, 4, 48, d(0.15, 0.7, 1.05)),
    K(T.wus1 - 0.3, ['amat', RING, `pos:${A0[0] + 0.12},1.42,0.75,0.42`], 'MS', -6, 3, 48, d(0.12, 0.6, 1.06)),
    K(T.wus2 - 0.22, ['amat', RING, `pos:${A0[0] - 0.12},1.5,0.75,0.48`], 'FS', 6, 3, 48, d(0.12, 0.6, 1.05)),
    K(T.nek - 0.1, ['nekleha', 'amat', TW], 'FS', -6, 4, 50, d(0.2, 0.8, 1.05)),
    K(T.jangan2 - 0.1, 'arms:nekleha', 'MS', 6, 4, 46, d(0.15, 0.7, 1.05)),
    K(T.nanti2 - 0.15, ['nekleha', 'amat', BN0, TW], 'FS', -4, 4, 50, d(0.15, 0.7, 1.05)),
    K(T.tawa - 0.15, ['arms:amat', `pos:${A0[0] - 0.55},0.85,0.7,0.22`], 'MCU', 6, 3, 46, d(0.12, 0.6, 1.05)),
    K(T.apa - 0.12, ['amat', 'nekleha', BA, TW], 'FS', -6, 3, 48, d(0.12, 0.6, 1.05)),
    K(T.aku - 0.1, ['amat', 'nekleha', TW], 'FS', 5, 4, 48, d(0.12, 0.6, 1.05)),
    K(NEK_MASUK[0] + 0.05, ['amat', 'nekleha', 'prop:pintu', RING], 'FS', -4, 6, 52, d(0.12, 0.8, 1.04)),
    K(T.sampai - 0.05, ['amat', RING], 'MS', 7, 4, 47, d(0.15, 0.7, 1.05)),
    K(KE_UJUNG[0] + 0.2, ['amat', 'prop:ranting', 'pos:1.2,0.6,0.98,0.34'], 'FS', -4, 7, 48, d(0.2, 0.9, 1.04)),
    K(TARUH[0] + 0.12, ['amat', 'prop:ranting'], 'MS', 5, 8, 46, d(0.15, 0.6, 1.05)),
    K(T.lalu - 0.1, ['amat', 'prop:baring'], 'FS', -5, 9, 48, d(0.15, 0.8, 1.05)),
    K(REBAH[1] - 0.12, ['prop:baring', 'prop:ranting'], 'MS', 5, 8, 46, d(0.2, 0.8, 1.06))]},
  {name: 'sadar', why: 'cut (midnight, the same terrace, one take): the moon is high -> he wakes up -> cold, wet -> the shorts -> panic -> the pillow -> backwards on tiptoe -> the door -> the bucket -> the laugh', keys: [
    K(R.sadar, ['prop:baring'], 'FS', 5, 9, 48, {push: 1.05}),
    K(T.tengah + 0.2, [`pos:${BANTAL[0] + 0.06},0.26,1.2,0.44`], 'MCU', -4, 7, 44, d(0.2, 0.8, 1.05)),
    K(BANGUN[0] + 0.05, ['amatbasah', `pos:-0.1,0.5,1.22,0.4`], 'MS', 5, 6, 47, d(0.15, 0.7, 1.04)),
    K(T.gasp - 0.12, `pos:-0.1,0.52,1.22,0.42`, 'MCU', -5, 4, 45, d(0.12, 0.6, 1.05)),
    K(T.dingin - 0.2, [`pos:-0.1,0.6,1.22,0.44`, 'pos:-0.1,1.12,1.1,0.24'], 'MS', 5, 4, 46, d(0.12, 0.6, 1.05)),
    K(T.basah - 0.2, `pos:-0.1,0.5,1.22,0.4`, 'MCU', -6, 4, 45, d(0.12, 0.6, 1.05)),
    K(BERDIRI[0] + 0.05, ['amatbasah'], 'MS', 5, 6, 47, d(0.12, 0.7, 1.05)),
    K(T.basah2 - 0.25, ['amatbasah', 'pos:0.0,0.02,1.36,0.1'], 'MS', -3, 10, 44, d(0.12, 0.6, 1.08)),
    K(T.aduh - 0.12, 'arms:amatbasah', 'MCU', 6, 3, 45, d(0.12, 0.6, 1.05)),
    K(T.nenek + 0.1, ['amatbasah'], 'MS', -6, 4, 46, d(0.12, 0.7, 1.05)),
    K(T.aku2 - 0.1, ['arms:amatbasah', 'pos:-0.1,0.3,1.25,0.2'], 'MS', 5, 3, 46, d(0.12, 0.6, 1.05)),
    K(BTL[0] - 0.12, ['amatbasah', 'pos:-0.55,0.2,1.2,0.26'], 'MS', -5, 6, 47, d(0.12, 0.7, 1.05)),
    K(T.bantal + 0.05, 'amatbasah', 'MS', 6, 4, 45, d(0.12, 0.6, 1.05)),
    K(MUNDUR[0] + 0.1, ['amatbasah'], 'FS', -5, 6, 48, d(0.15, 0.8, 1.03)),
    K(T.mundur - 0.1, ['amatbasah', `pos:${PX},0.8,${N_P[2]},0.36`], 'MS', 5, 5, 46, d(0.15, 0.8, 1.03)),
    K(T.tapi - 0.02, ['amatbasah', 'nekleha'], 'FS', -5, 5, 48, d(0.12, 0.8, 1.05)),
    K(T.nek3 + 0.2, ['nekleha', 'amatbasah'], 'MS', 5, 3, 46, d(0.12, 0.7, 1.05)),
    K(T.tangannya + 0.15, ['nekleha', 'amatbasah'], 'MS', -4, 4, 47, d(0.15, 0.7, 1.06)),
    K(T.tawa2 - 0.12, ['nekleha', 'amatbasah'], 'FS', 6, 4, 48, d(0.12, 0.7, 1.05)),
    K(T.itu2 - 0.12, ['arms:nekleha', 'amatbasah'], 'MS', -5, 4, 47, d(0.12, 0.7, 1.05))]},
  {name: 'kilas', why: 'cut (earlier that night): the tip glows at the end of the mat -> flames -> Nek at the door -> the bucket -> the water lands', keys: [
    K(R.kilas, ['pos:0.76,0.12,1.24,0.27'], 'CU', 5, 10, 42, {push: 1.08}),
    K(T.ujung - 0.05, ['prop:api', 'prop:baring'], 'MS', -5, 8, 47, d(0.15, 0.7, 1.05)),
    K(T.mulai0 + 0.25, ['nekleha', 'prop:api', 'prop:baring'], 'FS', 5, 6, 50, d(0.15, 0.7, 1.05)),
    K(T.jadi - 0.05, ['nekleha', 'prop:api', 'prop:baring'], 'FS', -4, 6, 50, d(0.15, 0.7, 1.03)),
    K(KENA - 0.02, ['nekleha', 'prop:api', 'prop:baring', 'pos:0.2,1.36,1.0,0.5'], 'FS', 4, 6, 49, d(0.12, 0.5, 1.04))]},
  {name: 'nasihat', why: 'cut back (the terrace, after the talk): the burnt end of the mat -> a small fire grows -> never play with it -> maybe a myth -> what matters', keys: [
    K(R.nasihat, ['nekleha', 'amatbasah', 'prop:api'], 'FS', 6, 6, 49, {push: 1.04}),
    K(T.kecil + 0.05, ['nekleha', 'amatbasah', BNN], 'FS', -4, 4, 50, d(0.15, 0.7, 1.04)),
    K(T.jadi3 - 0.1, ['nekleha', 'amatbasah', BNN], 'FS', 5, 4, 48, d(0.15, 0.7, 1.04)),
    K(T.mungkin - 0.2, ['nekleha', 'amatbasah'], 'MS', -5, 4, 48, d(0.2, 0.8, 1.05)),
    K(T.tapi2 - 0.1, ['nekleha', 'amatbasah', BNN], 'FS', 5, 4, 50, d(0.15, 0.7, 1.04)),
    K(T.itu4 - 0.15, ['nekleha', 'prop:api', 'amatbasah'], 'FS', -5, 8, 48, d(0.15, 0.7, 1.05)),
    K(T.desah - 0.15, ['amatbasah', 'nekleha'], 'MS', 5, 3, 46, d(0.15, 0.7, 1.05))]},
  {name: 'akhir', why: 'cut (some nights later, the bulb is on): he draws circles with a torch instead -> Nek asleep on the mat -> she hugs a bucket -> three more buckets', keys: [
    K(R.akhir, ['amat', 'pos:-0.42,1.62,-1.7,0.6'], 'FS', -6, 5, 50, {push: 1.04}),
    K(T.amat7 + 0.25, ['amat', 'pos:-0.42,1.62,-1.7,0.55'], 'MS', -1, 4, 48, d(0.15, 0.8, 1.05)),
    K(T.dan - 0.1, ['amat', 'prop:nekbaring'], 'FS', 5, 8, 50, d(0.2, 0.9, 1.04)),
    K(T.setiap + 0.05, ['prop:nekbaring'], 'MS', -4, 8, 47, d(0.15, 0.8, 1.04)),
    K(T.memeluk - 0.2, [`pos:${NL[0] - 0.84},0.28,${NL[2] + 0.1},0.62`], 'MCU', 4, 7, 45, d(0.15, 0.7, 1.05)),
    K(T.untuk - 0.1, ['prop:nekbaring', 'pos:2.12,0.36,0.62,0.4'], 'MCU', -4, 9, 48, d(0.2, 0.85, 1.03))]},
];
void N0; void A_N; void A_MDR; void A_A; void PUTAR2;
export const KICKS: Kick[] = [{t: KENA + 0.02, a: 0.35, z: 0.03}, {t: T.gasp, a: 0.12, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
