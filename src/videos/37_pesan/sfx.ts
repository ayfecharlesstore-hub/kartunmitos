// SOUND EFFECTS - "Jangan Lupa Menyampaikan Pesan Orang": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py), no bed.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-28): r_lebah = BSB 1001 + 1000 "Bumblebee" in three layers (1A), r_petik = BSB 1300 "Broken twigs #2" (2A), r_peras = BSB 0778 "Sponge and foam" (3A), r_helm = BSB 2895 "Plastic cover #1" (4A).
// Already approved: r_whoosh, r_lari_pendek (cut to 1.75 s: r_lari_pulang), r_benang_putus, r_lari_rumput (cut to 2.75 s: r_lari_kejar), r_boing.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, LARI, KEJAR, PETIKT, KELUARL, KACA, KOMPRES} from './waktu';
export const SFX: Sfx[] = [
  cue(R.jalan - 0.12, 'r_whoosh', 'cut from the legend to the lane', 0.24),
  cue(LARI[0] + 0.05, 'r_lari_pulang', '"Rizal berlari pulang"', 0.26),
  cue(T.putus + 0.02, 'r_benang_putus', '"ada layang-layang putus" - the loose string', 0.28),
  cue(KEJAR[0] + 0.1, 'r_lari_kejar', '"Ia mengejarnya sampai magrib"', 0.26),
  cue(R.halaman - 0.12, 'r_whoosh', 'cut to the next morning', 0.24),
  cue(PETIKT - 0.02, 'r_petik', '"Rizal memetik jambu"', 0.28),
  cue(KELUARL, 'r_lebah', '"Nguuung!" - the bees come out and circle him', 0.28),
  cue(T.bengkak4, 'r_boing', '"Kedua matanya bengkak sebesar jambu!"', 0.22),
  cue(R.teras - 0.12, 'r_whoosh', 'cut to the bale-bale', 0.24),
  cue(KOMPRES[0] + 0.3, 'r_peras', '"Amak mengompres mata Rizal dengan air dingin"', 0.28),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut, from then on', 0.24),
  cue(KACA, 'r_helm', '"Sambil memakai helm." - the visor snaps shut', 0.3),
];
