// CAMERA - "Jangan Bangun Kesiangan, Rezeki Dipatok Ayam". Cut ONLY when time / place changes: thumb (frame 0) | subuh (the yard at
// dawn) | pasar (pasar subuh) | kamar (that dawn in Rina's room) | telat (the same room, broad day) | pasarsiang (the empty market) |
// teras (back home, the balai) | alarm (next dawn, the room) | pasar2 (pasar subuh, sold out at sunrise) | akhir (dawn, the yard).
// Inside a take the framing changes every ~2-3 s and the camera never stops. Rina faces +z everywhere (az 0 = her front).
// In the yard the camera stays inside the fence (z < 2.7) or above it; in the market it travels the aisle (z 0.4..3.5) between the rows.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {type V3, TRAY_BALAI, KANDANG_TOP, LEDGE, CLOCKS, RINA_BED, BALAI} from './rezekiData';
import {jaluAt, shotAt, lastF, PLATE_P} from './stage';
const jaluP = (): V3 => { const f = lastF(), j = jaluAt(f / 30, shotAt(f).name); return j ? [j.p[0], j.p[1] + 0.25, j.p[2]] : [KANDANG_TOP[0], KANDANG_TOP[1] + 0.25, KANDANG_TOP[2]]; };
export const PROPS: Props = {
  get jalu(): [V3, number] { return [jaluP(), 0.32]; },
  tray: [[TRAY_BALAI[0], TRAY_BALAI[1] + 0.06, TRAY_BALAI[2]], 0.3],
  plate: [[PLATE_P[0], PLATE_P[1] + 0.05, PLATE_P[2]], 0.2],
  rumah: [[31.2, 2.0, 0.6], [3.6, 2.2, 1.6]],
  balai: [[(BALAI.x0 + BALAI.x1) / 2, 0.6, 0.9], [1.0, 0.5, 0.5]],
  lapak: [[-80, 0.95, 0.1], [1.5, 0.9, 1.0]],
  klepon: [[-80.5, 0.8, 0], 0.22], lapis: [[-80.0, 0.8, 0], 0.22], cucur: [[-79.5, 0.8, 0], 0.22],
  kue3: [[-80, 0.82, 0], [0.75, 0.12, 0.25]],
  pasar: [[-80, 1.1, 1.6], [3.4, 1.1, 2.6]],
  window: [[81.1, 1.45, -1.75], [0.65, 0.55, 0.25]],
  bed: [[RINA_BED[0], 0.85, -0.7], [0.75, 0.6, 1.0]],
  lump: [[RINA_BED[0], 0.85, RINA_BED[2] + 0.05], 0.45],
  clocks: [[CLOCKS[1][0], CLOCKS[1][1] + 0.08, CLOCKS[1][2]], 0.22],
  ledge: [[LEDGE[0], LEDGE[1] + 0.25, LEDGE[2]], 0.32],
};
const d = (lead = 0.15, dur = 0.7, push = 1.04) => ({move: 'dolly' as const, lead, dur, push});
const pp = (lead = 0.15, dur = 0.9, push = 1.03) => ({move: 'pullpush' as const, bump: 0.08, lead, dur, push});
const wh = (push = 1.04) => ({move: 'whip' as const, lead: 0.1, dur: 0.3, smooth: 2, push});
export const TAKES: Take[] = [
  {name: 'thumb', why: 'the still thumbnail on frame 0: Si Jalu on the balai with a klepon in his beak, the tray beside him, Rina pointing in shock', keys: [
    K(R.thumb, ['prop:jalu', 'rina'], 'MCU', 80, 8, 46, {sy: -0.25})]},
  {name: 'subuh', why: 'the yard at dawn: Si Jalu on the neighbour\'s coop -> Rina\'s dark house, a neighbour already off to the market -> Jalu -> his sly look on "dipatok"', keys: [
    K(R.subuh, 'prop:jalu', 'MCU', 75, 6, 44, {push: 1.04}),
    K(1.66, 'prop:rumah', 'WS', 28, 14, 62, pp(0.15, 1.0)),
    K(3.06, 'prop:jalu', 'MS', -20, 10, 50, d(0.15, 0.9, 1.03)),
    K(4.33, 'prop:jalu', 'CU', 10, 4, 40, d(0.1, 0.5, 1.05))]},
  {name: 'pasar', why: 'the pasar subuh under its bulbs: Rina at her lapak -> klepon, lapis, kue cucur -> Rina proud: all made by her every night', keys: [
    K(R.pasar, ['rina', 'prop:lapak'], 'FS', 0, 6, 60, {push: 1.03}),
    K(6.85, 'prop:klepon', 'CU', 20, 48, 42, d(0.1, 0.4, 1.04)),
    K(7.36, 'prop:lapis', 'CU', 0, 48, 42, d(0.1, 0.35, 1.03)),
    K(8.02, 'prop:cucur', 'CU', -20, 46, 42, d(0.1, 0.35, 1.04)),
    K(8.6, 'rina', 'MCU', 0, 14, 44, d(0.1, 0.5, 1.04)),
    K(9.8, ['rina', 'prop:kue3'], 'MS', 0, 8, 54, d())]},
  {name: 'kamar', why: 'that dawn in Rina\'s room: asleep in bed -> Si Jalu lands on the window ledge -> crows, she covers her ears -> pulls the blanket over her head -> peeks: "Lima menit lagi..." -> Jalu proud at the window, the sky brightening -> neighbours pass outside with their baskets -> the lump under the blanket', keys: [
    K(R.kamar, 'rina', 'MS', 10, 28, 52, {push: 1.04}),
    K(12.53, 'prop:bed', 'FS', -25, 20, 62, d(0.15, 0.9, 1.03)),
    K(13.5, 'prop:ledge', 'MCU', 5, 4, 44, d(0.15, 0.6, 1.04)),
    K(15.69, 'prop:jalu', 'MCU', 10, 4, 44, wh()),
    K(16.35, 'rina', 'MCU', -10, 12, 44, d(0.1, 0.4, 1.04)),
    K(17.19, 'rina', 'MS', 10, 26, 50, d(0.15, 0.6, 1.04)),
    K(18.55, 'rina', 'MCU', 0, 18, 42, d(0.1, 0.5, 1.05)),
    K(19.97, 'prop:ledge', 'MCU', -15, 6, 44, pp(0.15, 0.8)),
    K(22.46, 'prop:window', 'MCU', -10, 6, 48, d()),
    K(23.57, ['prop:window', 'prop:lump'], 'MS', -20, 10, 58, d(0.15, 0.8, 1.03)),
    K(24.95, 'prop:lump', 'MCU', 5, 18, 46, d(0.15, 0.7, 1.05))]},
  {name: 'telat', why: 'cut (broad day, same room): the lump -> Rina pops out, shocked -> the bright window: the sun is high -> Rina bouncing in panic', keys: [
    K(R.telat, ['prop:lump', 'prop:clocks'], 'MS', -10, 16, 56, {push: 1.04}),
    K(26.91, 'rina', 'MCU', 8, 6, 44, wh(1.05)),
    K(27.75, 'prop:window', 'MS', -20, -2, 50, d(0.1, 0.4, 1.04)),
    K(28.53, 'rina', 'MS', 10, 10, 52, d(0.1, 0.35, 1.03))]},
  {name: 'pasarsiang', why: 'cut (the market, late): Rina runs in with her tray -> the market empty -> the last buyers leave -> the stall next door packs up -> Rina slumps', keys: [
    K(R.pasarsiang, 'rina', 'MS', -70, 8, 54, {push: 1.03}),
    K(31.0, 'prop:pasar', 'WS', -90, 40, 64, d(0.2, 1.2, 1.03)),
    K(32.0, ['ibu3', 'kakek'], 'MS', -20, 12, 56, d(0.15, 0.8, 1.03)),
    K(33.4, 'ibu2', 'MS', 15, 22, 54, d(0.1, 0.5, 1.03)),
    K(34.44, 'rina', 'MCU', -10, 6, 44, d(0.15, 0.6, 1.05))]},
  {name: 'teras', why: 'cut (home): Rina trudges in through the gate -> sets the tray on the balai -> Si Jalu comes running -> hops up, pecks twice -> a klepon in his beak -> Rina sees it -> "Jalu! Itu daganganku!" -> facepalm', keys: [
    K(R.teras, 'rina', 'MS', 100, 10, 54, {push: 1.03}),
    K(36.2, ['rina', 'prop:balai'], 'MS', 62, 14, 54, d(0.15, 0.6, 1.03)),
    K(36.95, 'prop:tray', 'MCU', 10, 30, 44, wh(1.04)),   // whip hides her sitting down
    K(37.64, 'prop:jalu', 'MS', 72, 10, 50, pp(0.15, 0.8)),
    K(39.3, ['prop:tray', 'prop:jalu'], 'MCU', 20, 22, 46, d(0.1, 0.4, 1.04)),
    K(40.36, 'prop:jalu', 'CU', 30, 6, 40, d(0.1, 0.5, 1.05)),
    K(41.46, 'rina', 'MCU', 0, 6, 44, wh()),
    K(43.62, 'rina', 'MS', 70, 10, 52, wh(1.03)),   // whip hides her standing up,
    K(44.91, 'rina', 'MCU', 45, 6, 44, d(0.1, 0.5, 1.05))]},
  {name: 'alarm', why: 'cut (next dawn): three alarm clocks on the nightstand -> KRING! Rina pops up awake, grinning', keys: [
    K(R.alarm, 'prop:clocks', 'CU', 10, 25, 42, {push: 1.05}),
    K(47.55, ['prop:clocks', 'rina'], 'MS', -30, 16, 58, wh(1.03))]},
  {name: 'pasar2', why: 'cut (pasar subuh): a crowd at Rina\'s lapak -> the trays empty -> sold out, she cheers -> the sun rises behind her -> the buyers happy -> Rina: rezeki tidak menunggu, kita yang menjemputnya', keys: [
    K(R.pasar2, ['rina', 'prop:lapak'], 'FS', 0, 6, 60, {push: 1.03}),
    K(50.08, ['rina', 'prop:kue3'], 'MS', -4, 8, 62, d(0.15, 0.6, 1.03)),
    K(51.01, 'rina', 'MCU', 0, 16, 44, wh()),
    K(52.45, 'rina', 'MS', -5, 14, 60, pp(0.15, 0.9)),
    K(54.28, ['ibu1', 'anak1'], 'MS', -15, 20, 54, d()),
    K(56.6, 'rina', 'MCU', -5, 16, 44, pp(0.15, 0.8)),
    K(58.29, 'rina', 'CU', -5, 14, 40, d(0.1, 0.5, 1.05))]},
  {name: 'akhir', why: 'cut (dawn, the yard): Si Jalu with his own klepon on a plate -> Rina, tray in hand, waves: a regular customer -> he pays with a crow', keys: [
    K(R.akhir, ['prop:jalu', 'prop:plate'], 'MCU', 50, 18, 44, {push: 1.04}),
    K(61.07, ['rina', 'prop:jalu'], 'MS', 70, 14, 56, pp(0.15, 0.8)),
    K(62.41, 'prop:jalu', 'MCU', 55, 6, 44, d(0.1, 0.5, 1.05))]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
