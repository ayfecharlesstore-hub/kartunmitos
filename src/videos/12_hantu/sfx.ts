// SOUND EFFECTS - "Kalau Ada Burung Hantu di Atap": only events the script names, each on the frame you see it; real recordings,
// 30 % of the voice (mix_sfx.py). New for this story (picked by Claude when the user went straight to "render", 2026-12-19):
// r_tikus = OpenGameArt "mouse imitation" (mouse-2.wav, CC0) layered 4x at slightly different pitches = dozens of rats squeaking
// (opengameart.org/content/mouse-imitation). The owl, the wings and the torch click are approved library recordings.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, LAND} from './stage';
export const SFX: Sfx[] = [
  cue(T.kuk, 'r_burung_hantu', '"Kuuuk... kuuuk..." - the owl calls as it flies in', 0.3),
  cue(LAND - 0.3, 'r_kepak', '"hinggap di atap" - wings as it lands on the roof', 0.25),
  cue(T.senter, 'r_klik', '"bawa senter" - the torch clicks on', 0.3),
  cue(T.tikus - 0.2, 'r_tikus', '"ada puluhan tikus!" - the rats burst out squeaking', 0.3),
];
