// SOUND EFFECTS - "Jangan Makan Ceker Ayam": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video. New for this story (temporary picks 1A 2A 3A 4A; samples sent 2026-12-24):
// r_lahap = BSB 0352 "Mouth Noises #1" (Udin eating greedily), r_tulang = BSB 1194 "Teaspoon, placed on a plate" (a bone dropped on the plate),
// r_ayam_kaget = BSB 1040 "Hen scared" (he turns into a chicken), r_halaman = BSB 0164 "Turned Page" (he flips the book round).
// Reused: r_whoosh, r_didih (BSB 0149 boiling), r_pensil (BSB 0221 a pencil on paper), r_puf (BSB 1602 a puff).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, JATUH, BALIK, UBAH_L, NORMAL} from './stage';
export const SFX: Sfx[] = [
  cue(207 / 30 - 0.12, 'r_whoosh', 'cut from the sepia legend to the dining room', 0.25),
  cue(T.sop - 0.75, 'r_didih', '"Emak memasak sop ceker" - the pot steams and bubbles', 0.26),
  cue(T.makan2 + 0.3, 'r_lahap', '"Udin makan lahap sekali" - he chews the chicken foot', 0.28),
  cue(JATUH[0], 'r_tulang', '"Satu ceker" - the first bone lands on the plate', 0.28),
  cue(JATUH[1], 'r_tulang', '"dua ceker" - the second bone lands', 0.28),
  cue(JATUH[2], 'r_tulang', '"lima ceker!" - three more bones land, the pile', 0.28),
  cue(JATUH[4], 'r_tulang', '"lima ceker!" - the last bone on the pile', 0.28),
  cue(948 / 30 - 0.12, 'r_whoosh', 'cut to the classroom', 0.25),
  cue(T.menulis - 0.3, 'r_pensil', '"menulis cepat-cepat" - the pencil races over the page', 0.28),
  cue(BALIK - 0.12, 'r_halaman', '"Ia melihat bukunya... Tulisannya" - the open book turned round', 0.28),
  cue(UBAH_L - 0.04, 'r_puf', '"jarinya berubah jadi ceker" - puff, the hands change', 0.28),
  cue(T.tanganku - 0.05, 'r_ayam_kaget', '"Tanganku jadi ayam!" - he flaps, feathers fly, a startled hen', 0.28),
  cue(NORMAL - 0.02, 'r_puf', '"Tanganmu baik-baik saja" - puff, the hands are normal again', 0.26),
  cue(2140 / 30 - 0.12, 'r_whoosh', 'cut to the teras in the afternoon', 0.25),
  cue(T.udin4 + 0.35, 'r_pensil', '"berlatih menulis setiap sore" - the pencil, calm now', 0.25),
];
