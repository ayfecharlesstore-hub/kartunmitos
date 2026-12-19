// SOUND EFFECTS - "Jangan Duduk di Depan Pintu": only events the script names, each on the frame you see it, real CC0 recordings
// from BigSoundBank, 30 % of the voice (mix_sfx.py). New this story: r_boing (BSB 2278 "Boing Cartoon #2"), r_tepuk (BSB 0597 "Slaps"),
// r_tangga (BSB 0180 "Steps (slipper on wooden stairs)", sped up 1.7x) - picked by the user (1B, 2A, 3B, door 4B), 2026-12-17.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(7.95, 'r_kriuk', '"Kupas kacang di situ" - Sari cracks a peanut shell in the doorway', 0.3),
  cue(9.45, 'r_kriuk', '"makan rujak di situ" - Sari bites into the rujak', 0.3),
  cue(23.95, 'r_boing', '"pintunya tertutup badan kita... dia bisa balik lagi" - the winged heart bumps into Sari and bounces', 0.3),
  cue(40.55, 'r_whoosh', 'cut to "Besoknya"', 0.3),
  cue(43.17, 'r_whoosh', 'cut to "Lusanya"', 0.3),
  cue(46.30, 'r_tepuk', '"Ibunya sampai menepuk dahi" - Ibu claps her hand to her forehead', 0.3),
  cue(50.40, 'r_pintu_derit', '"Pintu terbuka lebar" - the wooden door swings wide open', 0.3),
  cue(52.55, 'r_tangga', '"Bayu akhirnya naik tangga" - Bayu climbs the wooden stairs', 0.3),
  cue(61.30, 'r_whoosh', 'cut to "Sekarang"', 0.3),
];
