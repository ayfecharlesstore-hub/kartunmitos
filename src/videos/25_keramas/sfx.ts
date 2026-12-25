// SOUND EFFECTS - "Jangan Keramas Saat Jumat Kliwon": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video. New for this story (temporary picks 1A 2A 3A; samples made 2026-12-24):
// r_kucek_busa = BSB 1656 "Wash hands", r_sisir = BSB 0349 "Comb teeth #1", r_gosok_sapu = BSB 1107 "Brush on concrete".
// Reused: r_whoosh, r_byur_gayung (the scoop of water).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, TUANG, BILAS, TARUH} from './stage';
export const SFX: Sfx[] = [
  cue(R.halaman - 0.12, 'r_whoosh', 'cut from the legend to the yard', 0.24),
  cue(TARUH + 0.25, 'r_kucek_busa', '"Kadek keramas di halaman" - both hands rub the foam', 0.27),
  cue(TUANG, 'r_byur_gayung', '"menyiram busanya" - the water falls on the foam', 0.3),
  cue(BILAS, 'r_byur_gayung', '"dan dibilas sampai tuntas" - the second scoop', 0.27),
  cue(R.bale - 0.12, 'r_whoosh', 'cut to the pavilion at the golden hour', 0.24),
  cue(T.merawat, 'r_sisir', '"merawat rambut dengan baik" - the comb runs down the hair', 0.26),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut to another morning', 0.24),
  cue(T.kadek4, 'r_kucek_busa', '"rajin keramas" - she rubs the foam again', 0.25),
  cue(T.ikut + 0.02, 'r_gosok_sapu', '"Ikut dikeramasi juga" - she scrubs the broom', 0.28),
];
