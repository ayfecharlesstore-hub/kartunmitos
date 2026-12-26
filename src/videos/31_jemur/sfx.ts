// SOUND EFFECTS - "Jangan Menjemur Baju Malam Hari": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-26): r_melambai = BSB 1633 "Flag in the Wind #2" (1A), r_slurp = BSB 0508 "Straw, end of glass" (2A),
// r_lari_jemur = r_lari_rumput (BSB 1843) cut to 1.45 s. r_lendir = BSB 0495 "Steps in the Mud" (3A), r_kunyah = BSB 0990 "Horse eating grass #2" (4A).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, GANTUNG} from './waktu';
export const SFX: Sfx[] = [
  cue(R.jemur - 0.12, 'r_whoosh', 'cut from the legend to the yard', 0.24),
  cue(GANTUNG - 0.02, 'r_sarung', '"menjemurnya" - the wet shirt goes on the line', 0.26),
  cue(R.tidur - 0.12, 'r_whoosh', 'cut to his room', 0.22),
  cue(T.melambai - 0.05, 'r_melambai', '"melambai-lambai" - the shirt flaps in the wind', 0.26),
  cue(T.slurp1 - 0.02, 'r_slurp', '"Slurp..." - the letters, the shirt is tugged', 0.3),
  cue(T.slurp2 - 0.02, 'r_slurp', '"slurp..." - again, closer', 0.3),
  cue(R.lendir - 0.1, 'r_lari_jemur', '"berlari ke jemuran" - his running feet', 0.26),
  cue(T.lengket + 0.02, 'r_lendir', '"lengket" - the slime stretches from his hand', 0.28),
  cue(T.senter - 0.05, 'r_senter', '"membawa senter" - the torch finds the shirt', 0.24),
  cue(T.mbeek - 0.02, 'r_mbeek', '"Mbeeek!" - the goat pops up', 0.3),
  cue(T.mengunyah - 0.02, 'r_kunyah', '"mengunyah lengan baju" - the goat chews', 0.28),
  cue(R.siang - 0.12, 'r_whoosh', 'cut to the bright day', 0.24),
];
