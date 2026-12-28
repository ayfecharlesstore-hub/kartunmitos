// SOUND EFFECTS - "Jangan Bertengkar, Nanti Jadi Monyet": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-26, chosen without hearing them): r_tarik_pisang = BSB 1104 "Synthetic Coat Rubbed" (1A), r_lempar_topi = BSB 1787 "Flag #1" (2A),
// r_nyam = BSB 0352 "Mouth Noises #1" (3A), r_mendarat = BSB 1841 "Jumping on wooden pontoon #1" (4A). r_lari_tini = r_lari_pendek cut to 1.35 s.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, PUFF, LEPAS1, MENDARAT, LOMPAT} from './waktu';
export const SFX: Sfx[] = [
  cue(PUFF - 0.02, 'r_puf', '"jadi monyet" - the puff, two monkeys', 0.22),
  cue(R.meja - 0.12, 'r_whoosh', 'cut from the legend to the dining room', 0.24),
  cue(T.menarik + 0.1, 'r_tarik_pisang', '"menarik ke kiri" - Tono tugs', 0.28),
  cue(T.menarik2 + 0.1, 'r_tarik_pisang', '"menarik ke kanan" - Tini tugs', 0.28),
  cue(MENDARAT - 0.5, 'r_lempar_topi', '"melempar topinya ke kursi" - the hat flies and lands', 0.3),
  cue(T.pergi + 0.02, 'r_lari_tini', '"pergi ke belakang" - her angry steps', 0.2),
  cue(T.mengunyah - 0.02, 'r_nyam', '"suara mengunyah. Nyam... nyam..." - the monkey eats', 0.3),
  cue(R.siang - 0.12, 'r_whoosh', 'cut to another noon', 0.24),
  cue(LOMPAT + 0.56, 'r_mendarat', '"masih datang" - the monkey lands behind the table', 0.28),
];
void LEPAS1;
