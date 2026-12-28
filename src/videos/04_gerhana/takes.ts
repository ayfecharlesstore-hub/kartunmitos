// CAMERA - "Warga Itu Memukul Panci Saat Gerhana Bulan": ONE continuous take per scene (place + time), never one per sentence.
// Inside a take the camera keeps travelling on the words (push-in, pull-back reveal, arcs between people, crane up to the moon,
// a dolly down the lane); cuts only where the place or the time changes (gang > balai > kahyangan > langit > pukul > lapangan > kerupuk).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {KENTONGAN, KALA, MOONCHAR, PEDESTAL, PED_H, HEAD_Y, LEG} from './gerhanaData';
const [LX, , LZ] = LEG;
export const PROPS: Props = {
  kentongan: [[KENTONGAN[0], KENTONGAN[1], KENTONGAN[2]], [0.14, 0.32, 0.12]],
  kendi: [[PEDESTAL[0], PED_H + 0.4, PEDESTAL[2]], [0.35, 0.45, 0.3]],
  kalahead: [[KALA[0], HEAD_Y + 0.15, KALA[2]], [0.85, 0.9, 0.3]],
  kalafull: [[KALA[0] + 0.6, 1.6, KALA[2]], [1.6, 1.7, 0.4]],
  moon: [[MOONCHAR[0], MOONCHAR[1], MOONCHAR[2]], [0.65, 0.65, 0.3]],
  head0: [[LX - 1.4, 3.05, LZ], [0.9, 0.95, 0.4]],
  headR: [[LX + 0.35, 3.0, LZ], [0.9, 0.95, 0.4]],
  moon0: [[LX + 2.2, 3.35, LZ - 0.2], [0.6, 0.6, 0.3]],
  under: [[LX + 0.55, 1.9, LZ], [1.0, 1.55, 0.4]],
  sky: [[LX + 0.4, 2.7, LZ], [2.4, 1.5, 0.5]],
  kaleng: [[2.62, 0.74, 3.1], [0.22, 0.22, 0.1]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'gang', why: 'night lane, close on two neighbours beating pans at the sky -> pull back: the whole lane -> crane up past the roofs to the copper moon', keys: [
    K(R.gang, ['pemuda', 'ibu2'], 'MS', 10, 5, 38, {push: 1.05}),
    K(t('gang', 'Bukan') - 0.15, ['pemuda', 'ibu2', 'bapak', 'gadis'], 'WS', -6, 9, 42, {move: 'pullpush', bump: 0.12, lead: 0.15, dur: 0.9, push: 1.03}),
    K(t('gang', 'Bulannya') - 0.3, ['pemuda', 'ibu2', 'gadis', 'pos:20.4,4.6,-3.0,1.0'], 'WS', 4, -5, 46, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 1.0, push: 1.03})]},
  {name: 'balai', why: 'cut (same night, the balai): Udin walks in with his backpack, laughs, lectures Nenek; she never turns; push in on her face', keys: [
    K(R.balai, 'udin', 'MS', 22, 6, 40, {push: 1.03}),
    K(t('balai', 'Ia') - 0.1, 'udin', 'MS', 12, 4, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(t('balai', 'Itu') - 0.1, ['udin', 'nenek'], 'MS', -8, 5, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.03}),
    K(t('balai', 'Nenek') - 0.1, 'nenek', 'MCU', -12, -4, 36, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    K(t('balai', 'Kata') - 0.05, 'nenek', 'CU', -18, -6, 34, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.05})]},
  {name: 'kahyangan', why: 'cut (legend, sepia): low angle on the raksasa; arc to him stealing the kendi; pan to the moon reporting; pull wide for the cakra; push into the laughing head', keys: [
    K(R.kahyangan, 'prop:kalafull', 'FS', 10, -8, 40, {push: 1.04}),
    K(t('kahyangan', 'Ia') - 0.1, ['kala', 'prop:kendi'], 'MS', 24, 2, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.03}),
    K(t('kahyangan', 'dan') - 0.1, 'prop:moon', 'MS', -12, 2, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('kahyangan', 'Kepalanya') - 0.35, ['prop:kalahead', 'prop:moon'], 'FS', 2, 2, 42, {move: 'pullpush', bump: 0.12, lead: 0.15, dur: 0.8, push: 1.02}),
    K(t('kahyangan', 'tapi') - 0.1, 'prop:kalahead', 'MCU', 32, -6, 36, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.06})]},
  {name: 'langit', why: 'cut (legend, night sky): the head eyes the moon; dolly in as he gulps it; arc low under him - no body; the moon slides out of the neck; pull wide; push on the DUNG', keys: [
    K(R.langit, ['prop:head0', 'prop:moon0'], 'MS', 6, 4, 42, {push: 1.04}),
    K(t('langit', 'bulan') - 0.2, 'prop:headR', 'MS', 10, 2, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(t('langit', 'Tapi') - 0.1, 'prop:under', 'MS', -14, -18, 40, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.03}),
    K(t('langit', 'Bulan') - 0.1, 'prop:under', 'MS', 10, -6, 40, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    K(t('langit', 'Supaya') - 0.1, 'prop:sky', 'WS', 0, 4, 42, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.03}),
    K(t('langit', 'kaget') - 0.2, ['prop:headR', 'prop:moon0'], 'MS', 4, 2, 40, {move: 'dolly', lead: 0.12, dur: 0.5, push: 1.05})]},
  {name: 'pukul', why: 'cut (the lane): Pak RT on the kentongan -> dolly to Bu Narti and the wok -> whip down the lane to Darto shaking his tin -> one pan -> ten -> crane high over the whole lane', keys: [
    K(R.pukul, ['pakrt', 'prop:kentongan'], 'MS', 10, 4, 38, {push: 1.04}),
    K(t('pukul', 'Bu') - 0.15, ['narti', 'bocah1'], 'MS', -6, 6, 38, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(t('pukul', 'Pak', 2) - 0.15, 'darto', 'MS', -6, 4, 38, {move: 'dolly', lead: 0.15, dur: 0.75, push: 1.04}),
    K(t('pukul', 'Satu') - 0.1, 'pemuda', 'MS', 16, 6, 38, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.7, push: 1.03}),
    K(t('pukul', 'sepuluh') - 0.2, ['pemuda', 'tetangga1', 'bapak'], 'WS', 8, 24, 46, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.02}),
    K(t('pukul', 'seluruh') - 0.3, 'pos:-1.5,0.8,4.8,5', 'WS', 2, 48, 46, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.1, push: 1.02})]},
  {name: 'lapangan', why: 'cut (the field): Udin covering his ears in the din -> crane up to the moon as the light returns -> down to the cheering crowd -> Pak RT pats his chest -> arc to Udin', keys: [
    K(R.lapangan, 'udin', 'MS', 6, 2, 38, {push: 1.04}),
    K(t('lapangan', 'Bunyi') - 0.1, 'udin', 'MS', -10, 3, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    K(t('lapangan', 'Pelan-pelan') - 0.2, 'pos:41.2,8.4,-16.5,2.4', 'MS', 2, -25, 42, {move: 'pullpush', bump: 0.08, lead: 0.15, dur: 1.2, push: 1.05}),
    K(t('lapangan', 'Warga') - 0.2, ['pakrt', 'narti', 'udin', 'ibu1', 'pemuda'], 'WS', 0, 10, 42, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 1.0, push: 1.03}),
    K(t('lapangan', 'Pak') - 0.1, 'pakrt', 'MS', 10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.04}),
    K(t('lapangan', 'Takut') - 0.1, ['pakrt', 'udin'], 'MS', -14, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.03})]},
  {name: 'kerupuk', why: 'cut (the warung): Darto opens the tin -> top-down into the crushed kerupuk -> pull back as he hands out pieces -> arc along the munching queue -> Udin, empty-handed', keys: [
    K(R.kerupuk, 'darto', 'MS', 8, 4, 38, {push: 1.04}),
    K(t('kerupuk', 'Kerupuknya') - 0.1, ['darto', 'prop:kaleng'], 'MCU', 6, 22, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
    K(t('kerupuk', 'dibagikan') - 0.15, ['darto', 'pakrt', 'narti', 'pemuda'], 'FS', 22, 8, 40, {move: 'pullpush', bump: 0.1, lead: 0.15, dur: 0.8, push: 1.03}),
    K(t('kerupuk', 'setiap') - 0.1, ['pemuda', 'ibu1', 'tetangga1'], 'MS', 18, 5, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.03}),
    K(t('kerupuk', 'Udin') - 0.15, 'udin', 'MS', -10, 2, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    K(t('kerupuk', 'Tapi') - 0.15, 'udin', 'MCU', 0, -8, 34, {move: 'dolly', lead: 0.15, dur: 0.9, push: 1.06})]},
];
export const KICKS: Kick[] = [{t: T('kahyangan', 'dipenggal'), a: 0.5, z: 0.01}, {t: T('langit', 'kaget'), a: 0.7, z: 0.014}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: T('kahyangan', 'dipenggal') + 0.13, a: 0.8}];
