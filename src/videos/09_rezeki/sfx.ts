// SOUND EFFECTS - "Jangan Bangun Kesiangan, Rezeki Dipatok Ayam": only events the script names, each on the frame you see it, real CC0
// recordings from BigSoundBank (bigsoundbank.com, all CC0), 30 % of the voice (mix_sfx.py). New for this story (sent to Asd as samples,
// the pick replaces these files): r_patok = candidate C, r_tok (BigSoundBank 1488) pitched up, a beak on the woven tray
// (A = 1427 "Impatient finger tapping 1", B = 0374 "Knock on a light door"); r_alarm = candidate A, 2657 "Mechanical alarm clock ring 1"
// (B = 2659 "ring 3", C = 1374 "long ring 1").
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(5.13, 'r_whoosh', 'cut to the pasar subuh: "Rina jualan kue di pasar subuh"', 0.3),
  cue(10.63, 'r_whoosh', 'cut to Rina\'s room: "Tapi Rina paling susah bangun pagi"', 0.3),
  cue(15.69, 'r_kokok', '"Si Jalu ... sudah berkokok keras-keras" - Jalu crows on the window ledge', 0.3),
  cue(25.98, 'r_whoosh', 'cut to broad day: "Pagi itu Rina terbangun"', 0.3),
  cue(28.86, 'r_whoosh', 'cut to the market, late: "Ia lari ke pasar"', 0.3),
  cue(29.14, 'r_langkah', '"Ia lari ke pasar" - Rina runs in with the tray', 0.3),
  cue(35.08, 'r_whoosh', 'cut home: "Rina pulang lesu"', 0.3),
  cue(36.72, 'r_tok', '"menaruh nampan di teras" - the tray touches the balai', 0.3),
  cue(39.54, 'r_patok', '"Patok!" - Jalu\'s first peck at the tray', 0.3),
  cue(39.86, 'r_patok', '"Patok!" - the second peck takes a klepon', 0.3),
  cue(45.26, 'r_tepuk', '"Rina menepuk dahi" - her hand slaps her forehead', 0.3),
  cue(46.29, 'r_whoosh', 'cut to the next dawn: "Besoknya"', 0.3),
  cue(47.55, 'r_alarm', '"pasang alarm tiga kali" - the clocks ring, KRING!', 0.3),
  cue(48.74, 'r_whoosh', 'cut to the pasar subuh: "Subuh-subuh ia sudah di pasar"', 0.3),
  cue(59.97, 'r_whoosh', 'cut to the yard at dawn: "Dan Si Jalu?"', 0.3),
  cue(63.2, 'r_kokok', '"Bayarnya pakai kokok" - Jalu crows on the balai', 0.3),
];
