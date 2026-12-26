// SOUND EFFECTS - "Jangan Memakai Baju Merah Saat Hujan": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video. New for this story (temporary picks 1A 2A 3A; samples sent 2026-12-24):
// r_duar = BSB 3180 "Thunder #7" (the big strike), r_kilat = BSB 3113 "Thunder #2" (the strikes left and right), r_tendang = BSB 1044 "Ball Kicked".
// Reused: r_whoosh, r_petir (BSB 3115), r_hujan (BSB 0124 rain), r_lari_rumput (BSB 1843 running on grass), r_tangga (BSB 0180 wooden stairs), r_bola_pantul.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, K_LEG, K_DUAR, K_KIRI, K_KANAN, K_JENDELA, HUJAN0, TENDANG, TENDANG_T, TEMBOK} from './stage';
export const SFX: Sfx[] = [
  cue(K_LEG, 'r_petir', '"Nanti disambar petir" - the bolt strikes beside the boy of the legend', 0.27),
  cue(R.rumah - 0.12, 'r_whoosh', 'cut from the legend to the rumah panggung', 0.24),
  cue(T.berlari - 0.3, 'r_lari_pendek', '"Baso berlari ke lapangan" - he runs over the grass', 0.26),
  cue(HUJAN0 + 0.12, 'r_hujan', '"Hujan turun deras" - the rain comes down', 0.26),
  cue(TENDANG, 'r_tendang', '"Ia menendang bola" - the foot meets the ball', 0.3),
  cue(K_DUAR, 'r_duar', '"Duar!" - the bolt strikes behind him', 0.3),
  cue(K_KIRI, 'r_kilat', '"petir menyala di kiri" - the bolt on the left', 0.28),
  cue(K_KANAN, 'r_kilat', '"petir menyala di kanan!" - the bolt on the right', 0.28),
  cue(R.dalam - 0.12, 'r_whoosh', 'cut into the house', 0.24),
  cue(K_JENDELA, 'r_petir', '"Kalau ada petir" - the flash in the window, Baso covers his ears', 0.22),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut to another cloudy afternoon', 0.24),
  cue(73.55, 'r_tangga', '"Baso masuk rumah" - he runs up the wooden stairs', 0.26),
  cue(TENDANG_T, 'r_tendang', '"main bola di ruang tamu" - he kicks the ball', 0.28),
  cue(TEMBOK + 0.02, 'r_bola_pantul', '"main bola di ruang tamu" - the ball bounces off the wall and the vase', 0.27),
];
