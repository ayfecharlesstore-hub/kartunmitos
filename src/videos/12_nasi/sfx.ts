// SOUND EFFECTS - "Makan Harus Habis": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks, samples sent to the user 2026-12-19):
// r_sendok = BSB 1196 "Teaspoon, handled on a plate" (stirring / scraping the plate), r_lari = BSB 1319 "Fast Steps on Concrete"
// (Raka runs out), r_tisu = BSB 2212 "Pages that Turn #5" (light paper: the tissues fly), r_hujan = BSB 0124 "Rain and Thunder #1"
// (the rain on Pak Tani). r_klik (the light switch) is from the kit. All CC0, bigsoundbank.com.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(T.aduk + 0.1, 'r_sendok', '"Nasinya diaduk-aduk" - Raka\'s spoon stirs the rice on his plate', 0.3),
  cue(T.lari + 0.17, 'r_lari', '"Dia lari" - Raka runs out through the doorway', 0.3),
  cue(T.klik, 'r_klik', '"Lampu dapur menyala" - Nenek presses the light switch', 0.3),
  cue(T.hambur - 0.38, 'r_tisu', '"tisunya berhamburan" - the tissues fly up from the table', 0.3),
  cue(T.hujan - 0.08, 'r_hujan', '"kena panas dan hujan" - the rain comes down on Pak Tani', 0.3),
  cue(T.butir - 0.2, 'r_sendok', '"Sampai butir terakhir" - Raka scrapes the last grains with his spoon', 0.3),
];
