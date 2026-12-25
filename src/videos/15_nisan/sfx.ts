// SOUND EFFECTS - "Jangan Menduduki Batu Nisan": only events the script names, each on the frame you see it, real CC0 recordings
// from BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks; samples sent to the user 2026-12-20):
// r_jerit = BSB 1664 "Howling of a Boy" (Udin screams as he jumps up), r_garuk = BSB 1104 "Synthetic Coat Rubbed" (Udin scratches his
// shorts). Reused: r_kelereng (BSB 2240, the striker hits the marbles), r_lari_rumput (BSB 1843, Sari and Bima run off), r_whoosh on cuts.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(T.sore - 0.12, 'r_whoosh', 'cut from the sepia legend to the cemetery that afternoon', 0.25),
  cue(10.0, 'r_kelereng', '"main kelereng" - the striker marble knocks into the ring (Kelereng shot 0.5)', 0.3),
  cue(T.menjerit, 'r_jerit', '"sambil menjerit!" - Udin hops and screams (the AAAA! burst appears)', 0.3),
  cue(T.lari, 'r_lari_rumput', '"Sari dan Bima lari ketakutan" - they run off across the yard', 0.3),
  cue(T.garuk, 'r_garuk', '"Udin garuk-garuk" - he scratches his shorts', 0.3),
  cue(T.mungkin - 0.12, 'r_whoosh', 'cut to the nyekar morning', 0.25),
  cue(T.sejak - 0.12, 'r_whoosh', 'cut to the last afternoon', 0.25),
];
