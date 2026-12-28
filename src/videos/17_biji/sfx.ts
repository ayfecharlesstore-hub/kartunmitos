// SOUND EFFECTS - "Jangan Menelan Biji Buah": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks 1A 2A 3A; samples sent to the user 2026-12-21):
// r_gigit = BSB 1113 "Apple crunched #1" (a juicy bite: Tole gobbling the watermelon), r_perut = BSB 1280 "Stomach gurgling #1"
// (his full belly at night), r_biji = BSB 1038 "Tongue clicks", one click (a seed dropped into a saucer). Reused: r_lari (BSB 1319,
// running steps, from 12_nasi) when Tole runs to Mbah Uti's room, r_whoosh on cuts.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(T.siang - 0.12, 'r_whoosh', 'cut from the sepia legend to the teras that midday', 0.25),
  cue(9.62, 'r_gigit', '"makan semangka" - Tole bites into his slice', 0.25),
  cue(11.9, 'r_gigit', '"Tole makan cepat sekali" - a new slice, a big bite', 0.3),
  cue(12.6, 'r_gigit', 'another slice gobbled', 0.3),
  cue(13.3, 'r_gigit', 'and another, seeds and all', 0.3),
  cue(T.bijinya + 0.15, 'r_biji', '"Bijinya dibuang" - Rina drops a seed into the saucer', 0.25),
  cue(T.bijinya + 0.55, 'r_biji', 'a second seed into the saucer', 0.25),
  cue(T.malam - 0.12, 'r_whoosh', 'cut to that night', 0.25),
  cue(T.penuh, 'r_perut', '"perut Tole terasa penuh" - his full belly gurgles', 0.3),
  cue(30.9, 'r_perut', '"Ia memegang perutnya..." - it gurgles again under his hands (he gasps)', 0.3),
  cue(T.lari - 0.12, 'r_whoosh', 'cut to Mbah Uti\'s room', 0.25),
  cue(T.lari, 'r_lari', '"Tole lari ke kamar Mbah Uti" - he runs in', 0.3),
  cue(T.mungkin - 0.12, 'r_whoosh', 'cut to the afternoon, from then on', 0.25),
  cue(T.tenang - 0.6, 'r_gigit', '"makan dengan tenang" - one slow bite', 0.2),
  cue(T.membuang + 0.5, 'r_biji', '"membuang biji semangka" - the seed lands in his saucer', 0.3),
  cue(T.satu, 'r_biji', '"Satu" - one seed', 0.3),
  cue(T.per, 'r_biji', '"per" - two', 0.3),
  cue(T.satu2, 'r_biji', '"satu" - three', 0.3),
];
