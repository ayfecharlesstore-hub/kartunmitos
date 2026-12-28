// SOUND EFFECTS - "Jangan Mengambil Buah di Kebun Orang": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py), no bed.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-28): r_kentut = BSB 0111 "Flatulence #1" (1A), r_balon_tiup = BSB 1130 "Balloon inflation #2", one breath (2A).
// Already approved: r_whoosh, r_bambu, r_gigit, r_perut, r_lari_pendek.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, LOMPAT, PETIK, TERBANG, TUMBUH, LARI, NAIK} from './waktu';
export const SFX: Sfx[] = [
  cue(R.kebun - 0.12, 'r_whoosh', 'cut from the legend to the garden', 0.24),
  cue(LOMPAT[1] - 0.04, 'r_bambu', '"Ujang memanjat pagar" - he lands on the bamboo fence', 0.24),
  cue(PETIK[0] + TERBANG + 0.28, 'r_gigit', '"Satu mangga" - bitten', 0.28),
  cue(PETIK[1] + TERBANG + 0.28, 'r_gigit', '"Dua mangga"', 0.28),
  cue(PETIK[2] + TERBANG + 0.28, 'r_gigit', '"Lima mangga!" - the third', 0.26),
  cue(PETIK[3] + TERBANG + 0.28, 'r_gigit', 'the fourth', 0.26),
  cue(PETIK[4] + TERBANG + 0.28, 'r_gigit', 'the fifth', 0.26),
  cue(R.sore - 0.12, 'r_whoosh', 'cut, late afternoon', 0.24),
  cue(T.kru1 - 0.02, 'r_perut', '"Krucuk" - the tummy rumbles', 0.3),
  cue(T.kru2 - 0.02, 'r_perut', '"Krucuk" - again', 0.3),
  cue(TUMBUH[0][0], 'r_balon_tiup', '"Perut Ujang membesar!"', 0.24),
  cue(TUMBUH[1][0], 'r_balon_tiup', '"Makin besar"', 0.24),
  cue(TUMBUH[2][0], 'r_balon_tiup', '"makin bulat"', 0.25),
  cue(TUMBUH[3][0], 'r_balon_tiup', '"seperti balon!"', 0.26),
  cue(R.dadang - 0.12, 'r_whoosh', 'cut to Mang Dadang\'s house', 0.24),
  cue(LARI[0] + 0.15, 'r_lari_pendek', '"Ujang berlari"', 0.22),
  cue(NAIK[0] + 0.02, 'r_kentut', '"Duuuuut!"', 0.3),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut, some morning later', 0.24),
];
