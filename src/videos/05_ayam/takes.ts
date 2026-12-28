// CAMERA - "Ayam Berkokok Tengah Malam". Rule under test: cut ONLY when time or place changes (night lane -> next morning),
// but inside the take the framing changes every ~2-3 s (CU / MS / WS alternating) and the camera never stops:
// push-ins, pull-backs, sideways dollies down the lane, crane up to the floodlight, crane down to the rooster.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {AYAM, LAMP, SWITCH, JEMURAN, KOMPOR, DOOR_LOCKED} from './ayamData';
export const PROPS: Props = {
  ayam: [[AYAM[0], AYAM[1] + 0.24, AYAM[2]], [0.26, 0.26, 0.1]],
  lampu: [[LAMP[0], LAMP[1], LAMP[2]], [0.22, 0.18, 0.12]],
  lampAyam: [[LAMP[0], (LAMP[1] + AYAM[1]) / 2 + 0.1, LAMP[2]], [0.45, 0.95, 0.2]],
  pintu: [[DOOR_LOCKED[0], DOOR_LOCKED[1], DOOR_LOCKED[2] + 0.2], [0.5, 0.65, 0.1]],
  kompor: [[KOMPOR[0], KOMPOR[1] + 0.12, KOMPOR[2]], [0.3, 0.15, 0.2]],
  jemuran: [[(JEMURAN.x0 + JEMURAN.x1) / 2, JEMURAN.h - 0.35, JEMURAN.z], [0.6, 0.4, 0.1]],
  saklar: [[SWITCH[0], SWITCH[1], SWITCH[2]], [0.1, 0.1, 0.05]],
};
const t = T, m = (w: string, n = 1) => t('malam', w, n);
export const TAKES: Take[] = [
  {name: 'malam', why: 'one take on one lane: the rooster crowing in white light -> crane up over the waking lane -> along the worried neighbours -> Nenek -> Pak RT on the kentongan -> the men with torches -> door, stove, clothesline -> back to the rooster -> Narti, the hiding kids -> Dimas points -> crane up to the floodlight -> down to the rooster -> the switch -> the laughing lane', keys: [
    K(R.malam, 'prop:ayam', 'MCU', 14, 4, 36, {push: 1.05}),
    K(m('ayam') - 0.2, 'prop:ayam', 'CU', -16, 2, 34, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Satu') - 0.15, 'pos:-8,0.8,5,1.5', 'MS', 70, 34, 46, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 1.0, push: 1.03}),
    K(m('Kata') - 0.15, ['ibu1', 'gadis'], 'MS', 50, 8, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(m('pertanda') - 0.2, 'kakek', 'MCU', -12, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(m('Ada') - 0.1, ['narti', 'bocah2'], 'MS', 0, 8, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.03}),
    K(m('Nenek') - 0.15, 'nenek', 'FS', -30, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('memeluk') - 0.1, 'nenek', 'MS', 6, 2, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(m('Pasti') - 0.15, 'nenek', 'MCU', -8, 0, 34, {move: 'arc', lead: 0.15, dur: 0.6, push: 1.05}),
    K(m('Pak') - 0.15, 'pakrt', 'MS', -24, -2, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Para') - 0.15, 'peronda1', 'MS', -60, 30, 40, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.03}),
    K(m('Mereka') - 0.1, ['bapak', 'peronda2'], 'MS', -14, 28, 40, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.03}),
    K(m('Pintu') - 0.15, ['bapak', 'prop:pintu'], 'MS', 14, 4, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Aman.') - 0.1, 'bapak', 'MCU', -10, 2, 36, {move: 'arc', lead: 0.15, dur: 0.5, push: 1.04}),
    K(m('Kompor?') - 0.15, ['peronda2', 'prop:kompor'], 'MS', 10, 24, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Jemuran?') - 0.15, ['tetangga1', 'prop:jemuran'], 'MS', -8, 16, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Masih') - 0.1, 'tetangga1', 'MS', 8, 2, 38, {move: 'arc', lead: 0.15, dur: 0.5, push: 1.04}),
    K(m('Kukuruyuuuk!') - 0.25, 'prop:ayam', 'CU', 10, 2, 34, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.05}),
    K(m('Ayam', 3) - 0.1, ['peronda1', 'pakrt'], 'FS', 20, 30, 44, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.6, push: 1.03}),
    K(m('Lebih') - 0.1, 'prop:ayam', 'CU', -14, -4, 34, {move: 'pullpush', bump: 0.08, lead: 0.12, dur: 0.5, push: 1.06}),
    K(m('Bu') - 0.15, ['narti', 'bocah2'], 'MS', 0, 8, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Anak-anak') - 0.1, ['tetangga3', 'anak2'], 'MS', -8, 4, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.03}),
    K(m('Lalu') - 0.15, 'pemuda', 'MS', 24, 0, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('pos') - 0.15, 'prop:lampAyam', 'MS', 8, -14, 40, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 0.9, push: 1.03}),
    K(m('ada', 3) - 0.1, 'prop:lampu', 'CU', -6, -10, 34, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(m('Terang.') - 0.1, 'prop:lampu', 'MCU', 18, -18, 36, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.04}),
    K(m('Persis') - 0.15, ['prop:lampAyam', 'pakrt'], 'MS', 4, 12, 42, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.03}),
    K(m('Ayam', 4) - 0.15, 'prop:lampAyam', 'MS', -10, 2, 38, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.04}),
    K(m('Ayam', 5) - 0.15, 'prop:ayam', 'CU', 10, 0, 34, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    K(m('mengira') - 0.3, 'prop:ayam', 'MCU', -14, -10, 36, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.04}),
    K(m('Pak', 3) - 0.15, ['pakrt', 'prop:saklar'], 'MS', 14, 4, 38, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.04}),
    K(m('Ayam', 7) - 0.15, 'prop:ayam', 'CU', 0, 2, 34, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9, push: 1.05}),
    K(m('Semua') - 0.15, ['pakrt', 'pemuda', 'peronda1'], 'FS', 15, 28, 44, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.03}),
    K(m('lalu', 2) - 0.1, 'pos:-9,0.8,4.6,2.6', 'WS', 0, 50, 46, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.0, push: 1.02})]},
  {name: 'pagi', why: 'cut (next morning): the sun high over the quiet lane -> down to the rooster still asleep -> pull back as everyone bursts out late', keys: [
    K(R.pagi, 'pos:-9,0.9,4.5,1.6', 'MS', -50, 12, 44, {push: 1.03}),
    K(t('pagi', 'Tidak') - 0.7, 'prop:ayam', 'MCU', 10, 4, 36, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.0, push: 1.04}),
    K(t('pagi', 'Satu', 2) - 0.1, ['pakrt', 'prop:ayam'], 'WS', -30, 14, 46, {move: 'pullpush', bump: 0.1, lead: 0.12, dur: 0.6, push: 1.0})]},
];
export const KICKS: Kick[] = [{t: T('malam', 'Kukuruyuuuk!'), a: 0.5, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
