// SOUND EFFECTS - "Jangan Memanggil Nama di Hutan": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-27): r_semak = BSB 2889 "Feet in leaves #2" (1A), r_sayap = BSB 2892 "Flight bird #2" (2A), r_gigi = BSB 2190 "Chattering teeth #2" (3A).
// Already approved: r_whoosh, r_lari_kupu = r_lari_rumput (BSB 1843) cut to 1.95 s.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, LARI} from './waktu';
export const SFX: Sfx[] = [
  cue(R.hutan - 0.12, 'r_whoosh', 'cut from the legend to the forest', 0.24),
  cue(LARI[0] + 0.05, 'r_lari_kupu', '"mengejar kupu-kupu" - his running feet', 0.24),
  cue(T.gemetar - 0.02, 'r_gigi', '"gemetar" - his teeth chatter at the tree', 0.26),
  cue(T.semak + 0.04, 'r_semak', '"semak-semak bergoyang" - the bush shakes', 0.3),
  cue(T.burung - 0.02, 'r_sayap', '"itu burung beo!" - it spreads its wings', 0.28),
  cue(R.sore - 0.12, 'r_whoosh', 'cut to the golden afternoon', 0.24),
];
