// SOUND EFFECTS - "Jangan Menunjuk Pelangi": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (temporary picks, samples sent to the user 2026-12-20):
// r_lari_rumput = BSB 1843 "Running in the Tall Grass" (the kids run up the pematang), r_cangkul = BSB 1305 "Dig With a Shovel" (Pak
// Karso's hoe bites the dike), r_petir = BSB 3115 "Thunder #4" (the lightning strikes the far field). All CC0, bigsoundbank.com.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
// Pak Karso's hoe (act 'cangkul', seed 0) hits the dike when sin(f * 0.17) = -1: f = 27.7 + 36.96 k
const HIT = (k: number) => (27.72 + 36.96 * k) / 30;
export const SFX: Sfx[] = [
  cue(T.lari, 'r_lari_rumput', '"berlari ke pematang sawah" - Joko, Lala and Rian run up the dike', 0.3),
  cue(HIT(17), 'r_cangkul', '"yang sedang membetulkan pematang" - Pak Karso\'s hoe bites the dike', 0.3),
  cue(HIT(18), 'r_cangkul', '"membetulkan pematang" - the next chop of the hoe', 0.3),
  cue(T.petir + 0.02, 'r_petir', '"Petir kadang masih menyambar" - the lightning strikes the far edge of the field', 0.3),
];
