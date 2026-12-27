// SOUND EFFECTS - "Kejatuhan Cicak": only events the script names, each on the frame you see it, real CC0 recordings
// from BigSoundBank, 30 % of the voice (mix_sfx.py). New for this story (user let Claude pick, 2026-12-18):
// r_plok = BigSoundBank 1074 "Bubbles Burst" (mouth pop, pitched down), r_spidol = 0807 "Whiteboard marker",
// r_pensil = 0221 "Pencil #1" (pencil writing on paper). All CC0, bigsoundbank.com.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(6.30, 'r_spidol', '"Pak Guru menulis di papan tulis" - the marker squeaks on the board', 0.3),
  cue(8.32, 'r_pensil', '"murid-murid menyalin di buku" - pencils on paper', 0.3),
  cue(12.80, 'r_plok', '"Plok!" - the gecko lands on Doni\'s head', 0.3),
  cue(15.30, 'r_tawa_anak', '"Sekelas langsung heboh" - the whole class jumps up, points and laughs', 0.3),
  cue(30.75, 'r_klik', '"Pak Guru menutup spidolnya" - he snaps the cap on his marker', 0.3),
  cue(35.55, 'r_tepuk', '"Sekelas menepuk dahi" - the kids slap their foreheads', 0.3),
  cue(41.06, 'r_whoosh', 'cut to "Semalam"', 0.3),
  cue(43.17, 'r_whoosh', 'cut back to class: "Nilainya seratus"', 0.3),
];
