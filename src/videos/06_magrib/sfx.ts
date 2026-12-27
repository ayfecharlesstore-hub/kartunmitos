// SOUND EFFECTS - "Pulang Sebelum Magrib": only events the script names, each on the frame you see it, real CC0 recordings
// (BigSoundBank; the azan is "The Adhan - Muslim Call to Prayer - Aaqib Azeez", CC0, Wikimedia Commons), approved by ear by the user,
// 30 % of the voice (mix_sfx.py).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(19.68, 'r_azan', '"Azan terdengar" - the azan from the mosque loudspeaker, the kids turn to the toa', 0.25),
  cue(27.30, 'r_benang_putus', '"benangnya putus!" - Udin\'s kite string snaps', 0.25),
  cue(27.85, 'r_whoosh', '"Layangannya melayang" - the loose kite is swept off toward the bamboo', 0.25),
  cue(30.45, 'r_langkah', '"Udin mengejarnya" - Udin runs after it along the dike', 0.25),
  cue(32.65, 'r_obor', '"satu kampung mencari dengan obor" - cut to the night search, torches burning', 0.25),
  cue(44.45, 'r_wewe_tawa', '"itu ulah wewe gombel" - Udin turns and sees the kind wewe gombel behind him', 0.25),
  cue(52.92, 'r_bambu', '"Pak RT menyibak rumpun bambu itu" - Pak RT pushes the bamboo apart, the leaves rustle', 0.25),
];
