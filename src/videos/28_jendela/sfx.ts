// SOUND EFFECTS - "Jangan Keluar Masuk Lewat Jendela": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-25): r_lompat = BSB 1841 "Jumping on wooden pontoon #1" (1A), r_krek = BSB 3211 "Creaking Door #8" (2A),
// r_jendela = BSB 0039 "Window" (3A), r_palang = BSB 1540 "Barn lock, locking" (4A). r_ketuk3 = the approved r_tok three times. No CC0 recording of a monkey was found, so it has no sound.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, TURUN, KELUAR, MASUK, NYALA, TUTUP, KUNCI, BUKA, TOK} from './waktu';
export const SFX: Sfx[] = [
  cue(R.sore - 0.12, 'r_whoosh', 'cut from the legend to the afternoon', 0.24),
  cue(R.dapur - 0.12, 'r_whoosh', '"Hup!" - he leaps, cut into the kitchen', 0.24),
  cue(TURUN[1] - 0.02, 'r_lompat', '"Ia melompat lewat jendela dapur" - he lands on the planks', 0.28),
  cue(KELUAR[1] - 0.02, 'r_lompat', '"Utuh melompat keluar" - he lands on the deck', 0.26),
  cue(MASUK[1] - 0.02, 'r_lompat', '"lalu masuk lagi" - he lands inside', 0.28),
  cue(T.krek1 - 0.02, 'r_krek', '"Krek..." - the shutter creaks', 0.28),
  cue(T.krek2 - 0.02, 'r_krek', '"krek..." - the food cover lifts, the shutter creaks', 0.28),
  cue(NYALA, 'r_klik', '"menyalakan lampu" - the switch', 0.28),
  cue(TUTUP[1] - 0.08, 'r_jendela', '"menutup" - the shutters close', 0.28),
  cue(KUNCI[1] - 0.12, 'r_palang', '"mengunci jendela" - the bar drops across', 0.28),
  cue(R.pintu - 0.12, 'r_whoosh', 'cut to another day', 0.24),
  cue(BUKA[0] + 0.02, 'r_pintu_buka', '"selalu lewat pintu" - the door opens', 0.28),
  cue(TOK[0], 'r_ketuk3', '"mengetuk pintu dulu" - the monkey knocks three times', 0.3),
];
