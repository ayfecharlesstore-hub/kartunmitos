// CAMERA - "Kepiting di laci uang": one take per location/time; inside a take the camera travels on the word
// (push-in default, pull-back as reveal, arcs between people). Cuts only where the place or the time changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {DRAWER, DRAWER_OPEN, CLOCK, COUNTER, STALL, RT_TABLE, BOARD, LOCKDOOR, PRICE, BUCKET, BALAI} from '../../engine/kits/kampung/kampungData';
const CZ = (COUNTER.z0 + COUNTER.z1) / 2;
export const PROPS: Props = {
  drawer: [[DRAWER[0], DRAWER[1] + 0.03, DRAWER[2] - DRAWER_OPEN * 0.8], [0.3, 0.1, 0.24]],
  clock: [[CLOCK[0], CLOCK[1], CLOCK[2] + 0.02], [0.25, 0.25, 0.04]],
  warung: [[2.6, 1.35, 1.3], [2.7, 1.4, 1.3]],
  shutter: [[2.6, 1.25, 2.4], [2.5, 1.25, 0.05]],
  counter: [[2.6, 0.72, CZ], [1.4, 0.2, 0.3]],
  countertop: [[2.6, 0.92, CZ], [0.9, 0.3, 0.25]],
  crabTop: [[1.9, 0.82, CZ], [0.32, 0.18, 0.2]],
  lane: [[-2.1, 1.15, 1.3], [0.5, 0.3, 0.6]],
  shutterMid: [[2.6, 1.3, 2.4], [1.1, 1.1, 0.05]],
  stall: [[STALL[0] - 0.2, 0.8, STALL[2]], [0.8, 0.3, 0.4]],
  celengan: [[RT_TABLE[0], 0.88, RT_TABLE[2]], [0.22, 0.17, 0.15]],
  board: [[BOARD[0], 1.5, BOARD[2] + 0.1], [0.72, 0.5, 0.05]],
  padlock: [[LOCKDOOR[0] + 0.36, 1.0, 0.1], [0.12, 0.12, 0.05]],
  price: [[PRICE[0], PRICE[1], PRICE[2] + 0.02], [0.34, 0.28, 0.04]],
  bucket: [[BUCKET[0], 0.35, BUCKET[2]], [0.28, 0.25, 0.28]],
  prints: [[0.6, 0.1, 4.4], [1.9, 0.1, 1.9]],
  runout: [[0.5, 0.6, 2.6], [0.6, 0.6, 1.0]],
  balai: [[BALAI[0], 0.6, BALAI[2]], [1.0, 0.5, 0.5]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'CU top-down on the open drawer full of money as a live crab is lowered in -> pull back to Darto winking', keys: [
    K(R.hook, 'prop:drawer', 'CU', 18, 58, 36, {push: 1.05}),
    K(t('hook', 'setiap') - 0.15, ['darto', 'prop:drawer'], 'MS', 10, 14, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8, push: 1.04})]},
  {name: 'warung', why: 'cut: golden hour, the little warung at the end of the kampung; a neighbour walks past, Darto waves', keys: [
    K(R.warung, ['prop:warung', 'darto'], 'WS', 16, 8, 40, {push: 1.03}),
    K(t('warung', 'kecil'), 'darto', 'MS', 6, 6, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.03})]},
  {name: 'jam', why: 'cut: night, the clock at nine -> pull out front as the shutter rolls down', keys: [
    K(R.jam, 'prop:clock', 'CU', 0, 2, 34, {push: 1.05}),
    K(t('jam', 'warung') - 0.1, 'prop:shutterMid', 'FS', 8, 7, 40, {move: 'pullpush', bump: 0.2, lead: 0.15, dur: 0.9, push: 1.03})]},
  {name: 'hitung', why: 'cut inside (from the open side): he counts, the money goes in, then the crab; top-down push on "tepat"', keys: [
    K(R.hitung, ['darto', 'prop:counter'], 'MS', 100, 12, 38, {push: 1.04}),
    K(t('hitung', 'seekor') - 0.15, 'prop:drawer', 'CU', 100, 42, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('hitung', 'tepat'), 'prop:drawer', 'CU', 85, 64, 32, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
  {name: 'tawa', why: 'cut: day, the neighbours laugh at the crab -> arc onto Darto shrugging', keys: [
    K(R.tawa, ['tetangga1', 'tetangga3'], 'MS', 8, 6, 38, {push: 1.04}),
    K(t('tawa', 'Kepiting') - 0.1, 'tetangga1', 'MCU', 16, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04}),
    K(t('tawa', 'Pak') - 0.1, 'darto', 'MS', 0, 6, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.03})]},
  {name: 'hilang', why: 'cut: night, a banknote floats out of a house by itself and drifts down the lane', keys: [
    K(R.hilang, 'prop:lane', 'MS', 10, 14, 40, {push: 1.03, track: 10})]},
  {name: 'narti', why: 'cut: Bu Narti opens her drawer - push in as "-Rp 20.000" pops', keys: [
    K(R.narti, ['narti', 'prop:stall'], 'MS', 12, 16, 38, {push: 1.04}),
    K(t('narti', 'kurang') - 0.1, 'narti', 'MCU', 6, 14, 34, {move: 'dolly', lead: 0.15, dur: 0.55, push: 1.04})]},
  {name: 'rt', why: 'cut: Pak RT and his clay rooster bank - it tips over, empty', keys: [
    K(R.rt, ['pakrt', 'prop:celengan'], 'MS', -12, 10, 38, {push: 1.04}),
    K(t('rt', 'celengan'), 'prop:celengan', 'CU', 6, 22, 34, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04}),
    K(t('rt', 'kosong') + 0.25, 'pakrt', 'MCU', -6, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.04})]},
  {name: 'tujuh', why: 'cut: the RT board tally runs to seven houses -> pull back to the worried neighbours', keys: [
    K(R.tujuh, 'prop:board', 'MCU', 0, 3, 36, {push: 1.05}),
    K(t('tujuh', 'kehilangan') - 0.1, ['narti', 'prop:board'], 'MS', 6, 8, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03})]},
  {name: 'jejak', why: 'cut: the padlock on a locked door -> pull back: no trace, they shrug', keys: [
    K(R.jejak, 'prop:padlock', 'CU', 6, 4, 34, {push: 1.05}),
    K(t('jejak', 'dan') - 0.1, ['pakrt', 'tetangga1'], 'FS', 10, 14, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03})]},
  {name: 'utuh', why: 'cut: back at the warung - the neighbours peek; push top-down into the whole drawer with the crab; Darto winks', keys: [
    K(R.utuh, ['tetangga1', 'tetangga2', 'darto'], 'MS', 6, 8, 38, {push: 1.04}),
    K(t('utuh', 'laci', 1) - 0.1, 'prop:drawer', 'CU', 90, 62, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
    K(t('utuh', 'laci', 2) - 0.1, 'darto', 'MCU', 8, 6, 34, {move: 'pullpush', bump: 0.12, lead: 0.15, dur: 0.75, push: 1.04})]},
  {name: 'nenek', why: 'cut: golden, the grandmother tells the legend on the balai; the children get scared at "tuyul"', keys: [
    K(R.nenek, ['nenek', 'bocah1', 'bocah2'], 'MS', 6, 8, 38, {push: 1.04}),
    K(t('nenek', 'tuyul') - 0.1, 'nenek', 'MCU', -8, 5, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(t('nenek', 'anak') - 0.05, ['bocah1', 'nenek'], 'MS', -16, 6, 38, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.03})]},
  {name: 'main', why: 'cut (legend, sepia): the tuyul tiptoes on the counter, the crab climbs out and walks sideways, they play till dawn', keys: [
    K(R.main, ['tuyul', 'prop:countertop'], 'MS', 98, 12, 38, {push: 1.04}),
    K(t('main', 'kepiting') - 0.1, ['tuyul', 'prop:drawer'], 'MS', 92, 22, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('main', 'lupa') - 0.1, ['tuyul', 'prop:countertop'], 'MS', 102, 10, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.03}),
    K(t('main', 'sampai') - 0.1, 'prop:clock', 'MCU', 30, 4, 34, {move: 'arc', lead: 0.15, dur: 0.6, push: 1.04})]},
  {name: 'jepit', why: 'legend: the pinch - the tuyul cries, jumps down and runs out of the open side', keys: [
    K(R.jepit, ['tuyul', 'prop:crabTop'], 'MS', 98, 10, 36, {push: 1.04}),
    K(t('jepit', 'dijepit') - 0.05, 'prop:crabTop', 'CU', 95, 14, 32, {move: 'dolly', lead: 0.12, dur: 0.4, push: 1.04}),
    K(t('jepit', 'ia') - 0.15, 'prop:runout', 'FS', 18, 10, 42, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8})]},
  {name: 'getar', why: 'cut: night, Darto at the back door hears the drawer rattle -> push onto the drawer', keys: [
    K(R.getar, 'darto', 'MS', 95, 8, 38, {push: 1.04}),
    K(t('getar', 'lacinya') - 0.1, 'prop:drawer', 'CU', 150, 22, 34, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'lari', why: 'the drawer shudders open, the crab snaps in triumph -> outside: tiny footprints run away from the shut warung', keys: [
    K(R.lari, 'prop:drawer', 'CU', 150, 30, 34, {push: 1.04}),
    K(t('lari', 'langkah') - 0.15, 'prop:prints', 'FS', 12, 40, 40, {move: 'pullpush', bump: 0.2, lead: 0.15, dur: 0.95, push: 1.03})]},
  {name: 'pagi', why: 'cut: morning, the neighbours who laughed queue at the warung', keys: [
    K(R.pagi, ['tetangga3', 'tetangga1', 'darto'], 'FS', 30, 10, 42, {push: 1.03}),
    K(t('pagi', 'antre'), ['tetangga1', 'darto'], 'MS', 16, 6, 38, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.03})]},
  {name: 'kepiting', why: 'not cigarettes - they want crabs: the bucket pops, everyone points', keys: [
    K(R.kepiting, ['darto', 'tetangga1'], 'MS', 14, 6, 38, {push: 1.04}),
    K(t('kepiting', 'Mereka', 2) - 0.1, ['prop:bucket', 'tetangga1'], 'MS', 24, 12, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.03})]},
  {name: 'harga', why: 'the price board pops; Darto winks; push into the price as it triples', keys: [
    K(R.harga, ['darto', 'prop:price'], 'MS', 20, 6, 38, {push: 1.04}),
    K(t('harga', 'Pak') - 0.1, 'darto', 'MCU', 24, 10, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(t('harga', 'tiga') - 0.05, 'prop:price', 'CU', 10, 3, 32, {move: 'arc', lead: 0.12, dur: 0.45, push: 1.05})]},
];
export const KICKS: Kick[] = [{t: T('rt', 'kosong'), a: 0.5, z: 0.01}, {t: T('jepit', 'dijepit'), a: 0.6, z: 0.012}, {t: T('getar', 'bergetar'), a: 0.4, z: 0.008}, {t: T('harga', 'tiga'), a: 0.6, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
