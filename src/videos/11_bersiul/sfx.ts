// SOUND EFFECTS - "Jangan Bersiul Malam-Malam": only events the script names, each on the frame you see it, real CC0 recordings
// (BigSoundBank, bigsoundbank.com, all CC0), 30 % of the voice (mix_sfx.py). New for this story (sent to Asd as samples; the pick
// replaces these files): r_siul = 1B, BSB 2193 "Happy birthday whistling" 7.5-8.75 s (one rising-falling note pair, no tune);
// (1A = BSB 1162 "Man whistling a melody" 22.05 s, 1C = 1162 at 16.2 s); r_kacang = 2A, BSB 0201 "Raw rice poured into a saucepan"
// (2B/2C = BSB 2071/2072 "Cereal in bowl"); r_seruput = 3A, BSB 0508 "Straw end of glass" (3B/3C = BSB 1244/1245 "Straw suction");
// r_gaple = 4B, BSB 0087 "Key placed on wooden table" (4A = BSB 0581 "Two dice on wooden table", 4C = BSB 0582 "Four dice on wooden table").
// Existing approved recordings: r_bambu (leaves pushed aside) for "kresek", r_tok (one kentongan knock) on every stick hit (rig rhythm:
// Bayu f % 9 == 0, Doni (f + 4) % 9 == 0), r_klik (the dead torch clicked), r_whoosh on the one cut.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(17.59, 'r_siul', '"fiuuuit..." - Bayu whistles (burst FIUUUIT~)', 0.3),
  cue(18.77, 'r_siul', '"fiuuuit..." - Bayu whistles again', 0.3),
  cue(30.21, 'r_bambu', '"Kresek..." - the banana leaves shake (burst KRESEK!)', 0.3),
  cue(31.05, 'r_bambu', '"kresek..." - the banana leaves shake again', 0.3),
  cue(37.200, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1116)', 0.3),
  cue(37.367, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1121)', 0.3),
  cue(37.500, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1125)', 0.3),
  cue(37.667, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1130)', 0.3),
  cue(37.800, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1134)', 0.3),
  cue(37.967, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1139)', 0.3),
  cue(38.100, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1143)', 0.3),
  cue(38.267, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1148)', 0.3),
  cue(38.400, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1152)', 0.3),
  cue(38.567, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1157)', 0.3),
  cue(38.700, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1161)', 0.3),
  cue(38.867, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1166)', 0.3),
  cue(39.000, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1170)', 0.3),
  cue(39.167, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1175)', 0.3),
  cue(39.300, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1179)', 0.3),
  cue(39.467, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Doni\'s stick hits his kentongan (frame 1184)', 0.3),
  cue(39.600, 'r_tok', '"memukul kentongan sekeras-kerasnya" - Bayu\'s stick hits his kentongan (frame 1188)', 0.3),
  cue(44.34, 'r_klik', '"senter mati" - Pak RT clicks his dead torch', 0.3),
  cue(44.62, 'r_klik', '"senter mati" - and again, nothing', 0.3),
  cue(53.74, 'r_kacang', '"sampai kacangnya tumpah" - the kacang rebus pour onto the ground', 0.3),
  cue(55.35, 'r_seruput', '"menyeruput kopi" - Pak RT slurps (burst SRUPUT~)', 0.3),
  cue(71.69, 'r_whoosh', 'cut to another night: "Sejak itu"', 0.3),
  cue(75.35, 'r_gaple', '"main gaple saja, pelan-pelan" - Bayu lays a tile softly', 0.3),
];
