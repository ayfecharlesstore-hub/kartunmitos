// SOUND EFFECTS - "Jangan Membakar Terasi Malam Jumat": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-26): r_geram = BSB 1886 "Growling cat #2" pitched down (1A), r_nyala = BSB 1271 "Match #2" (2A),
// r_desis = BSB 0314 "Rissole in a pan" (3A), r_kipas = BSB 1788 "Flag #2" (4A).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, NYALA, TARUH, BUKA, LETAK} from './waktu';
export const SFX: Sfx[] = [
  cue(R.malam - 0.12, 'r_whoosh', 'cut from the legend to the kitchen', 0.24),
  cue(NYALA - 0.12, 'r_nyala', '"menyalakan tungku" - the fire catches', 0.28),
  cue(TARUH - 0.02, 'r_desis', '"membakar terasi" - the skewer is laid on the fire', 0.28),
  cue(T.mengipas - 0.04, 'r_kipas', '"mengipas terasinya" - the fan sweeps', 0.26),
  cue(T.mengipas + 0.72, 'r_kipas', '"mengipas terasinya" - the fan sweeps again', 0.26),
  cue(R.tetangga - 0.12, 'r_whoosh', 'cut to the neighbours', 0.24),
  cue(T.grr1 - 0.02, 'r_geram', '"Grrr..." - a growl outside, the letters shake', 0.3),
  cue(T.grr2 - 0.02, 'r_geram', '"grrr..." - the growl again, closer', 0.3),
  cue(BUKA[0], 'r_pintu_buka', '"membuka pintu" - the door swings open', 0.28),
  cue(T.meong - 0.02, 'r_meong', '"Meong!" - the cat in the lantern light', 0.28),
  cue(R.siang - 0.12, 'r_whoosh', 'cut to another day', 0.24),
  cue(T.membakar3 + 0.1, 'r_desis', '"membakar terasi siang hari" - the skewer on the fire', 0.26),
  cue(LETAK, 'r_piring', '"membawa piring sendiri" - the cat puts its plate down', 0.28),
];
