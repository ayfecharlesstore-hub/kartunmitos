// SOUND EFFECTS - "Jangan Duduk di Atas Bantal": only events the script names, each on the frame you see it, real CC0 recordings
// from BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (user let Claude pick, 2026-12-19):
// r_kibas = BigSoundBank 1787 "Flag #1" (cloth snapped hard: the pillow shaken out), r_remote_jatuh = 2895 "Plastic cover #1"
// (a plastic object hitting the floor). The cartoon on the TV uses r_boing (07_pintu). All CC0, bigsoundbank.com.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, LAND} from './stage';
export const SFX: Sfx[] = [
  cue(10.5, 'r_boing', '"sambil nonton kartun" - the yellow hero bounces on the TV screen', 0.25),
  cue(T.tetangga + 0.1, 'r_langkah', '"Tetangga berdatangan" - neighbours walk in through the door', 0.25),
  cue(T.kibas, 'r_kibas', '"Ibu mengibaskan bantal" - Ibu snaps the pillow hard', 0.3),
  cue(LAND, 'r_remote_jatuh', '"Sesuatu jatuh ke lantai" - the remote hits the floor', 0.3),
];
