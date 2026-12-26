// SOUND EFFECTS - "Jangan Makan Sambil Jongkok": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-26): r_plop = BSB 1262 "Suction cup on window" (1A), r_lengan = BSB 0495 "Steps in the Mud" (2A),
// r_gelembung = BSB 0150 "Water bubbles" (3A).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, PLOP, JATUH} from './waktu';
export const SFX: Sfx[] = [
  cue(R.pulang - 0.12, 'r_whoosh', 'cut from the legend to the noon', 0.24),
  cue(T.la3 + 0.35, 'r_lahap', '"La Udi makan lagi dengan lahap" - he chews', 0.28),
  cue(T.menjuntai - 0.05, 'r_lengan', '"menjuntai dari bawah bajunya" - the arm hangs and sways', 0.28),
  cue(T.bergerak - 0.05, 'r_lengan', '"Ususku bisa bergerak!" - the arm wriggles', 0.28),
  cue(PLOP - 0.02, 'r_plop', '"Plop!" - the sucker lets go', 0.3),
  cue(JATUH[1] - 0.02, 'r_lompat', '"mudah terjatuh" - he lands on the planks', 0.28),
  cue(R.sejak - 0.12, 'r_whoosh', 'cut to another day', 0.24),
  cue(T.sudah - 0.1, 'r_gelembung', '"Sudah kembali ke laut" - bubbles under water', 0.28),
];
