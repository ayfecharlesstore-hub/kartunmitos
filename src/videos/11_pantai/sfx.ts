// SOUND EFFECTS - "Jangan Pakai Baju Hijau di Pantai Selatan": only events the script names, each on the frame you see it; real CC0
// recordings from BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (the user let Claude pick, 2026-12-19):
// r_peluit = BSB 1017 "Plastic Whistle #1" (its long blast: "meniup peluit keras-keras"), r_ombak = BSB 2570 "Cliff #1" (the biggest
// wave crash in it: "ombak datang makin tinggi"), r_byur = BSB 1519 "Splash, Big #1" (the wave soaking Joko). All CC0, bigsoundbank.com.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, HIT} from './stage';
export const SFX: Sfx[] = [
  cue(T.ombak, 'r_ombak', '"Ombak datang makin tinggi" - the wave rises into a wall', 0.3),
  cue(T.priit, 'r_peluit', '"Penjaga pantai meniup peluit keras-keras" - the lifeguard blows', 0.3),
  cue(HIT, 'r_byur', '"basah kuyup" - the wave crashes over Joko', 0.3),
];
