// SOUND EFFECTS - "Jangan Memakai Kukusan di Kepala": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py), no bed under the video. New for this story (temporary picks 1A 2A 3A 4B 5A; samples sent
// 2026-12-24): r_caplok = BSB 1234 "Trap" (a trap door snapping shut: the crocodile's jaws), r_didih = BSB 0149 "Boiling water" (the rice pot),
// r_anyaman = BSB 0865 "Creaking of wicker" (the woven steamer slipping down), r_lumpur = BSB 2452 body fall + BSB 0495 "Steps in the mud"
// pitched down (landing in the mud), r_cuci = BSB 1656 "Wash hands". Reused: r_whoosh, r_lari_rumput (cut to 3 s: r_lari_pendek), r_tok.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, SNAP_LEG, SNAP_U, JUMP0, PLOK} from './stage';
export const SFX: Sfx[] = [
  cue(SNAP_LEG, 'r_caplok', '"nanti dicaplok buaya" - the jaws snap shut in the legend', 0.3),
  cue(211 / 30 - 0.12, 'r_whoosh', 'cut from the sepia legend to the kitchen', 0.25),
  cue(T.menanak - 0.05, 'r_didih', '"menanak nasi" - the rice pot steams and boils on the stove', 0.28),
  cue(865 / 30 - 0.12, 'r_whoosh', 'cut from the kitchen to the door outside', 0.25),
  cue(T.ucup2 + 0.02, 'r_lari_pendek', '"Ucup berlari keluar, sampai ke tepi sungai" - he runs along the path', 0.28),
  cue(T.melorot0 + 0.15, 'r_anyaman', '"Kukusannya melorot" - the woven steamer slides down over his eyes', 0.3),
  cue(T.menginjak + 0.1, 'r_tok', '"Kakinya menginjak sesuatu yang keras" - his foot lands on the log', 0.28),
  cue(JUMP0, 'r_whoosh', '"Ucup melompat" - he jumps off', 0.22),
  cue(PLOK - 0.02, 'r_lumpur', '"jatuh ke lumpur" - he lands in the mud, the splash', 0.3),
  cue(SNAP_U, 'r_caplok', '"Aku mau dicaplok!" - the jaws snap beside him', 0.3),
  cue(2232 / 30 - 0.12, 'r_whoosh', 'cut to another day at the well', 0.25),
  cue(T.mencuci - 0.05, 'r_cuci', '"mencuci kukusan" - they scrub it in the soapy water', 0.3),
];
