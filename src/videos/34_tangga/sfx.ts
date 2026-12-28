// SOUND EFFECTS - "Jangan Duduk di Tangga Rumah": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py), no bed.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-27): r_angsa = BSB 0276 "Ducks", one cry pitched down to a bigger bird (1A; no reachable CC0 goose), r_injak = BSB 0181 "Footsteps barefoot
// on wooden stairs", one step (2A). Already approved: r_whoosh, r_gigit, r_angin, r_sayap.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, BUKA, NAIK} from './waktu';
export const SFX: Sfx[] = [
  cue(R.sore - 0.12, 'r_whoosh', 'cut from the legend to the yard', 0.24),
  cue(T.makan + 0.02, 'r_gigit', '"asyik makan jagung rebus" - a bite into the cob', 0.26),
  cue(T.angin - 0.05, 'r_angin', '"angin sore sejuk sekali" - the breeze crosses the stairs', 0.22),
  cue(BUKA[0] + 0.02, 'r_sayap', '"sayapnya terbuka lebar!" - the wings open', 0.28),
  cue(NAIK[1] - 0.02, 'r_injak', '"naik satu anak tangga" - it lands on the first tread', 0.3),
  cue(T.kwaakE + 0.02, 'r_angsa', '"Kwaaak!" - the goose itself honks', 0.32),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut to the bright morning', 0.24),
  cue(T.berani + 0.02, 'r_angsa', '"tidak ada yang berani lewat" - it honks at whoever comes near', 0.28),
];
