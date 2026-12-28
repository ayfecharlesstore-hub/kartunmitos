// SOUND EFFECTS - "Jangan Mengintip Orang Mandi": only events the script names, each on the frame you see it, real CC0 recordings,
// 30 % of the voice (mix_sfx.py). New for this story (user let Claude pick, 2026-12-20), all CC0 bigsoundbank.com:
// r_gedor = BSB 1488 knock pitched down, 3 hard knocks (1A); r_byur_gayung = BSB 1529 "Splash, Small #1" (2A);
// r_kelereng = BSB 2240 "Glass ball, bounce #1" (3A); r_air_padasan = BSB 0652 "Faucet #3" (4A).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, DOOR_OPEN} from './stage';
export const SFX: Sfx[] = [
  cue(T.gedor + 0.1, 'r_gedor', '"Tono menggedor pintu" - his fist pounds the bathroom door', 0.3),
  cue(T.byur1 - 0.05, 'r_byur_gayung', '"byur..." - a gayung of water poured inside the bathroom', 0.3),
  cue(T.byur2 - 0.05, 'r_byur_gayung', '"...byur" - a second gayung', 0.3),
  cue(T.buka, 'r_pintu_derit', '"Pintu terbuka" - the bathroom door swings open', 0.3),
  cue(T.uap, 'r_menguap', '"Mas Bayu keluar sambil menguap" - a big yawn', 0.3),
  cue(T.tanah - 0.1, 'r_kelereng', '"main kelereng di tanah" - Tono\'s marble clacks into the others', 0.3),
  cue(T.cuci - 0.2, 'r_air_padasan', '"rajin cuci tangan" - water runs from the padasan over his hands', 0.25),
  cue(T.sambil, 'r_air_padasan', '"sambil cuci tangan dulu" - the padasan again', 0.25),
];
void DOOR_OPEN;
