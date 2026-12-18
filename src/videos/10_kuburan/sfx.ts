// SOUND EFFECTS - "Jangan Menunjuk Kuburan, Nanti Jarinya Bengkak": only events the script names, each on the frame you see it, real CC0
// recordings (BigSoundBank, all CC0), 30 % of the voice (mix_sfx.py). New for this story, sent to Asd as samples (contoh_efek_suara_sandal_sapu.mp4):
// r_sandal = 1A BSB 0373 "feet (slipper on floor)" (provisional pick; 1B BSB 0179 slipper on tiling, 1C BSB 1152 slaps), r_sapu = 2A BSB 0163
// "Straw broom" (provisional pick; 2B BSB 0024 "Broom"). Asd's pick replaces public/sfx/r_sandal.wav / r_sapu.wav (check md5 before the push).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(9.99, 'r_sandal', '"sandal jepit berbunyi plak-plak" - the kids\' sandals on the path, close-up of the feet', 0.3),
  cue(24.3, 'r_sapu', '"Kakek Darmo muncul membawa sapu lidi" - he steps into the gate, the broom brushes the ground', 0.3),
  cue(39.49, 'r_whoosh', 'cut to next morning: "Besok paginya"', 0.3),
  cue(41.67, 'r_boing', '"bengkak merah!" - the finger swells, NYUT!', 0.3),
  cue(45.28, 'r_tawa_ramai', '"lalu tertawa" - Ibu laughs', 0.3),
  cue(47.17, 'r_whoosh', 'cut to yesterday (sepia): "Kemarin kamu mencolok"', 0.3),
  cue(50.31, 'r_whoosh', 'cut back to the yard: "Agus garuk-garuk kepala"', 0.3),
  cue(51.79, 'r_tawa_anak', '"Tika dan Ujang tertawa terpingkal-pingkal"', 0.3),
  cue(60.95, 'r_whoosh', 'cut to another dusk at the makam: "Sejak itu"', 0.3),
];
