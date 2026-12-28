// SOUND EFFECTS - "Jangan Menabrak Kucing": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks 1A 2A 3B 4A; samples sent to the user 2026-12-22):
// r_kucing_kaget = BSB 1881 "Cat roar #1" (the cat's startled yowl when the tyre brushes its tail), r_rem = BSB 1087 "Bike brake #1"
// (Bimo brakes right after), r_tumpah = BSB 1531 "Splash small #3" (the es teh spilling on his shorts), r_meong = BSB 1472 "Little meow
// of a cat #2" (the cat gets its ikan asin). Reused: r_bambu (leaves pushed aside: the cat diving into the bushes, the kite rustling in
// the tree), r_benang_putus (a strap / string snapping: the sandal), r_whoosh on cuts.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  cue(3.42, 'r_kucing_kaget', 'the legend: the ontel brushes the cat, it yowls and leaps', 0.22),
  cue(R.jalan - 0.12, 'r_whoosh', 'cut from the sepia legend to the lane that afternoon', 0.25),
  cue(T.ekor, 'r_kucing_kaget', '"Ban sepeda menyenggol ekornya" - the tyre brushes the tail, the cat yowls', 0.3),
  cue(28.15, 'r_rem', 'Bimo brakes hard and wobbles to a stop', 0.25),
  cue(30.75, 'r_bambu', '"lari ke semak-semak" - the cat dives into the bushes, the leaves shake', 0.3),
  cue(R.sandal - 0.12, 'r_whoosh', 'cut to the next morning', 0.25),
  cue(T.sandalnya + 0.02, 'r_benang_putus', '"Sandalnya putus" - the strap snaps', 0.3),
  cue(R.layang - 0.12, 'r_whoosh', 'cut to the mango tree', 0.25),
  cue(38.5, 'r_bambu', '"Layangannya nyangkut di pohon" - he tugs, the leaves rustle', 0.2),
  cue(R.esteh - 0.12, 'r_whoosh', 'cut to Pak Darto\'s warung', 0.25),
  cue(T.tumpah, 'r_tumpah', '"Es tehnya tumpah ke celana" - the cup tips onto his shorts', 0.3),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut to an afternoon, from then on', 0.25),
  cue(R.ikan - 0.12, 'r_whoosh', 'cut to the balai, every afternoon', 0.25),
  cue(T.sepotong + 0.55, 'r_meong', '"dapat sepotong ikan asin" - the cat meows happily at its fish', 0.3),
];
