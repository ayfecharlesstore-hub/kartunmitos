// SOUND EFFECTS - "Jangan Makan Sebelum Mandi": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-25): r_piring = BSB 1200 "Stack of plates, placed on table" (1A), r_duk = BSB 1045 "Ball Rebounds" pitched 0.72 (2A).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, PANTUL, TETES, PIRING_T, BUNCIT, MENDARAT, TUANG, CUCI} from './waktu';
export const SFX: Sfx[] = [
  cue(R.halaman - 0.12, 'r_whoosh', 'cut from the legend to the yard', 0.24),
  cue(PANTUL, 'r_bola_pantul', '"Jaya pulang bermain bola" - the football bounces beside him', 0.27),
  cue(TETES, 'r_lumpur', '"Badannya penuh lumpur" - mud drips off him', 0.26),
  cue(T.lapar + 0.05, 'r_perut', '"tapi perutnya lapar sekali" - his stomach growls', 0.3),
  cue(R.rumah - 0.12, 'r_whoosh', 'cut into the house', 0.24),
  cue(T.makan, 'r_lahap', '"Jaya makan dengan lahap" - he chews', 0.28),
  ...PIRING_T.map((t, i) => cue(t, 'r_piring', `"${['Satu', 'dua', 'tiga'][i]} piring" - the empty plate lands on the pile`, 0.28)),
  cue(BUNCIT, 'r_boing', '"Perutnya bulat sekali!" - the belly pops out', 0.28),
  cue(MENDARAT, 'r_duk', '"Duk!" - the football hits the floor', 0.3),
  cue(R.sumur - 0.12, 'r_whoosh', 'cut to the washing place', 0.24),
  cue(TUANG + 0.1, 'r_byur_gayung', '"bersihkan badan" - the dipper of water', 0.28),
  cue(CUCI + 0.05, 'r_air_padasan', '"cuci tangan pakai sabun" - the hands under the spout', 0.26),
  cue(R.sejak - 0.12, 'r_whoosh', 'cut to another day', 0.24),
];
