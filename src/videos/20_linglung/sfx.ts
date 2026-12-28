// SOUND EFFECTS - "Jangan Tidur Saat Matahari Terbenam": only events the script names, real CC0 recordings, 30 % of the voice.
// New: r_bola_pantul = BSB 2468 "Punch #13" pitched down, 5 decaying bounces (1C, picked by Claude 2026-12-22, CC0 bigsoundbank.com).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(T.capek - 0.05, 'r_bola_pantul', '"pulang main bola" - he drops the football, it bounces on the floor', 0.3),
  cue(T.azan, 'r_azan', '"Azan magrib berkumandang" - the azan from the mosque far away', 0.22),
  cue(T.lari, 'r_langkah', '"lari ke pintu" - quick footsteps to the door', 0.3),
  cue(T.ayah - 0.2, 'r_pintu_buka', '"Ayah baru pulang kerja" - the front gate / door as Ayah comes home', 0.25),
];
