// SOUND EFFECTS - "Jangan Foto Bertiga": only events the script names, each on the frame you see it; real CC0 recordings, 30 % of
// the voice (mix_sfx.py). New for this story (CC0, bigsoundbank.com; temporary picks until the user chooses from the sample video):
// r_cekrek = BSB 2394 "Trigger of Camera" (1A), r_jatuh = BSB 2452 "Body Fall" (2A), r_timer = BSB 1629 "Hourly Bips" (3A): one pip
// per blink of the self-timer lamp (stage.ts fx.blink: every 0.5 s from 32.5 s, every 0.25 s from 34.5 s), built as one file.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T, PILE_T, FALL_T} from './stage';
export const SFX: Sfx[] = [
  cue(T.hari - 0.12, 'r_whoosh', 'cut: from the sepia legend to graduation day', 0.25),
  cue(PILE_T, 'r_jatuh', '"jatuh bertumpuk di rumput" - the three friends hit the grass', 0.3),
  cue(32.5, 'r_timer', '"pengatur waktu" - the self-timer lamp blinks, faster and faster', 0.25),
  cue(FALL_T, 'r_jatuh', '"tersandung tali sepatunya" - Pak Darto hits the grass', 0.3),
  cue(T.cekrek, 'r_cekrek', '"Cekrek!" - the flash, the shot', 0.3),
  cue(FALL_T + 0.35, 'r_tawa_anak', '"tiga anak tertawa" - the friends burst out laughing at him', 0.25),
  cue(T.sejak - 0.12, 'r_whoosh', 'cut: to Dimas\'s room, the framed print', 0.25),
];
