// SOUND EFFECTS - "Jangan Main Api Malam Hari": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py), no bed.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-28): r_wusss = BSB 1796 "Whoosh #4" (1A), r_api_tikar = BSB 3322 "Fire, Foley" (2A), r_ember_siram = BSB 1521 "Splash, Big #3" (3A).
// Already approved: r_whoosh, r_lampu_padam, r_tetes.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, PADAM, KENA, NYALA} from './waktu';
export const SFX: Sfx[] = [
  cue(R.teras - 0.12, 'r_whoosh', 'cut from the legend to the terrace', 0.24),
  cue(PADAM, 'r_lampu_padam', '"listrik padam"', 0.28),
  cue(T.wus1, 'r_wusss', '"Wusss!" - the twig, first', 0.3),
  cue(T.wus2, 'r_wusss', '"Wusss!" - the twig, second', 0.3),
  cue(T.basah2, 'r_tetes', '"Celananya basah kuyup!" - drops from the shorts', 0.28),
  cue(R.kilas - 0.12, 'r_whoosh', 'cut to what had happened', 0.24),
  cue(NYALA[0] + 0.1, 'r_api_tikar', '"ujung tikarmu mulai terbakar"', 0.28),
  cue(KENA, 'r_ember_siram', '"Jadi Nenek siram!" - the water lands', 0.3),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut, from then on', 0.24),
];
