// SOUND EFFECTS - "Jangan Tidur di Bawah Pohon Beringin": only events the script names, each on the frame you see it, real CC0
// recordings from BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks 1A 2A 3A 4A; samples sent to the
// user 2026-12-21): r_mbeek = BSB 0279 "Bleating Goat #1" (Si Belang's "Mbeeek!"), r_angin = BSB 1450 "Strong wind and trees #1"
// (a 3 s gust: "Angin berembus", the roots swing), r_sarung = BSB 0013 "Cloth" (the goat tugs the sarung), r_napas = BSB 0285
// "Breath of a horse #1" (the warm breath in Jaka's ear). Reused: r_lari_rumput (BSB 1843, Jaka runs off), r_whoosh on cuts.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(T.siang - 0.12, 'r_whoosh', 'cut from the sepia legend to the alun-alun that midday', 0.25),
  cue(T.angin, 'r_angin', '"Angin berembus. Akar beringin bergoyang" - the gust; the hanging roots start to swing on this frame', 0.3),
  cue(T.ada - 0.15, 'r_sarung', '"ada yang menarik-narik sarung Jaka" - the sarung strip appears, the goat tugs', 0.3),
  cue(T.napas + 0.3, 'r_napas', '"Ada napas hangat di telinganya" - the first breath puff at his ear', 0.3),
  cue(T.napas + 1.6, 'r_napas', 'the second breath puff', 0.3),
  cue(T.mbeek, 'r_mbeek', '"Mbeeek!" - the goat bleats (mouth open, MBEEEK burst)', 0.3),
  cue(T.lari, 'r_lari_rumput', '"lari terbirit-birit" - Jaka runs off across the grass', 0.3),
  cue(T.mungkin - 0.12, 'r_whoosh', 'cut to another midday', 0.25),
  cue(T.sejak - 0.12, 'r_whoosh', 'cut to the afternoon', 0.25),
];
