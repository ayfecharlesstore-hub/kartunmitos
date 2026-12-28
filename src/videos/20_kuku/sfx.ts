// SOUND EFFECTS - "Jangan Menggigit Kuku": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks 1C 2A 3A; samples sent to the user 2026-12-22):
// r_kuku = BSB 0810 "Clicks pen", two small clicks, high-passed (teeth on a nail: Dewi biting her nails), r_puf = BSB 1602 "Blow hard #1"
// (a short puff: a birthday candle vanishing), r_tepuk_tangan = BSB 0812 "Applause about 25-50 people #1" (the crowd claps for "Juara dua!").
// Reused: r_lari (BSB 1319, running steps, from 12_nasi) when Dewi runs to Nenek, r_kibas (BSB 1787, cloth snapped, 10_bantal) when she
// throws off the blanket and grabs the pillow, r_whoosh on cuts.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, LILIN_T} from './stage';
export const SFX: Sfx[] = [
  cue(T.pagiB - 0.12, 'r_whoosh', 'cut from the sepia legend to the balai desa that morning', 0.25),
  cue(T.ia + 0.25, 'r_kuku', '"ia menggigit kukunya" - teeth on her nail', 0.3),
  cue(T.satu + 0.1, 'r_kuku', '"Satu jari"', 0.28),
  cue(T.dua + 0.1, 'r_kuku', '"dua jari"', 0.28),
  cue(T.tiga + 0.1, 'r_kuku', '"tiga jari"', 0.28),
  cue(T.malam - 0.12, 'r_whoosh', 'cut to that night', 0.25),
  cue(34.03 - 0.12, 'r_whoosh', 'into the dream', 0.25),
  ...LILIN_T.map((s, i) => cue(s, 'r_puf', `"lilin di kuenya hilang satu per satu" - candle ${i + 1} vanishes in a puff`, 0.22)),
  cue(41.53 - 0.12, 'r_whoosh', 'out of the dream, back to the bedroom', 0.25),
  cue(T.bangun, 'r_kibas', '"Dewi terbangun" - she throws off the blanket', 0.22),
  cue(T.pagi - 0.12, 'r_whoosh', 'cut to the next morning, the teras', 0.25),
  cue(T.pagi + 0.2, 'r_lari', '"ia lari ke Nenek" - she runs out of the door', 0.3),
  cue(T.siang - 0.12, 'r_whoosh', 'cut to midday at the balai desa', 0.25),
  cue(T.juara, 'r_tepuk_tangan', '"Juara dua!" - everyone claps', 0.3),
  cue(T.sejak - 0.12, 'r_whoosh', 'cut to another day, another contest', 0.25),
];
