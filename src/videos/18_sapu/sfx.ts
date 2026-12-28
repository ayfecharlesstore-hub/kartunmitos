// SOUND EFFECTS - "Kalau Menyapu Tidak Bersih, Nanti Suaminya Brewokan": only events the script names, each on the frame you see it,
// real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks 1A 2A 3A; sample sent
// to the user 2026-12-21): r_sapu = BSB 0024 "Broom" (sweeping a concrete floor: Sinta sweeping), r_batuk = BSB 0488 "Man cough"
// (Bapak coughs in the dust), r_bersin = BSB 0609 "A man sneezing" (Bapak sneezes). Reused: r_sarung (cloth: the tikar folded back),
// r_whoosh on cuts.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(0.4, 'r_sapu', 'legend: "kalau menyapu" - the girl sweeps the dust toward the tikar', 0.22),
  cue(T.ruang - 0.12, 'r_whoosh', 'cut from the sepia legend to the living room that afternoon', 0.25),
  cue(8.0, 'r_sapu', '"Sinta disuruh menyapu ruang tamu" - she sweeps, lazily', 0.2),
  cue(T.tapi + 0.1, 'r_sapu', '"Tapi Sinta buru-buru" - fast strokes', 0.28),
  cue(T.debunya + 0.3, 'r_sapu', '"Debunya hanya didorong ke bawah tikar" - the pile pushed under the tikar', 0.28),
  cue(T.kamar - 0.12, 'r_whoosh', 'cut to that night', 0.22),
  cue(T.mimpi - 0.12, 'r_whoosh', 'cut into the dream', 0.25),
  cue(T.bangun - 0.12, 'r_whoosh', 'cut back to the bedroom, she wakes', 0.25),
  cue(T.pagi - 0.12, 'r_whoosh', 'cut to the next morning', 0.25),
  cue(44.3, 'r_sapu', '"ia menyapu sampai ke kolong lemari" - sweeping hard', 0.3),
  cue(T.debu + 0.1, 'r_sapu', '"Debu..." - one more sweep, a big dust cloud', 0.25),
  cue(T.batuk + 0.12, 'r_batuk', '"batuk" - Bapak coughs in the dust', 0.3),
  cue(T.bersin - 0.18, 'r_bersin', '"bersin" - Bapak sneezes (HACHIM!)', 0.3),
  cue(T.akhir - 0.12, 'r_whoosh', 'cut to the afternoon, from then on', 0.25),
  cue(T.menyapu, 'r_sapu', '"Sinta selalu menyapu sampai bersih"', 0.22),
  cue(T.termasuk - 0.15, 'r_sarung', '"Termasuk di bawah tikar" - she folds back the tikar', 0.25),
  cue(T.bawah + 0.05, 'r_sapu', 'sweeping the old dust out from under the tikar', 0.25),
];
