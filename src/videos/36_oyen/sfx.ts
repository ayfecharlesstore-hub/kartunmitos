// SOUND EFFECTS - "Jangan Memandikan Kucing di Dalam Rumah": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py), no bed.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-28): r_tetes = BSB 1384 "Drops of water #1" (1A), r_rintik = BSB 1019 "Summer Rain on Terrace", 1.9 s (2A), r_kibas_bulu = BSB 0476 "Flight of a pigeon", the fast flapping as the cat's ears and wet fur (3A).
// Already approved: r_whoosh, r_kucek_busa, r_jendela, r_payung_buka.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, PECAH, BUKA, PAYUNG} from './waktu';
export const SFX: Sfx[] = [
  cue(R.langit - 0.12, 'r_whoosh', 'cut from the legend to the yard', 0.24),
  cue(R.ruang - 0.12, 'r_whoosh', 'cut to the middle room', 0.24),
  cue(T.menggosok, 'r_kucek_busa', '"Mira menggosok Oyen sampai penuh busa"', 0.26),
  cue(T.tes1 + 0.05, 'r_tetes', '"Tes." - the first drop', 0.3),
  cue(T.tes2 + 0.05, 'r_tetes', '"Tes." - the second drop', 0.3),
  cue(T.hidung + 0.02, 'r_tetes', '"Air jatuh di hidung Mira"', 0.3),
  cue(T.hujan3 - 0.05, 'r_rintik', '"Hujan turun di dalam rumah!"', 0.28),
  cue(BUKA[0], 'r_jendela', '"Atuk Jalil membuka jendela"', 0.28),
  cue(PECAH + 0.05, 'r_kibas_bulu', '"Itu Oyen, sedang mengibaskan bulunya!" - the suds fly off', 0.28),
  cue(R.halaman - 0.12, 'r_whoosh', 'cut to the yard, from then on', 0.24),
  cue(PAYUNG, 'r_payung_buka', '"ia langsung membuka payung"', 0.3),
];
