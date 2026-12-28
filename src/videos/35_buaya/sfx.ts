// SOUND EFFECTS - "Jangan Menyebut Buaya di Sungai": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank, 30 % of the voice (mix_sfx.py), no bed.
// New (CC0 bigsoundbank.com, temporary picks 2026-12-27): r_benturan = BSB 1841 "Jumping on wooden pontoon" (1A), r_ayun = BSB 1514 "Rowing slowly", one swash (2A), r_cebur = BSB 1533 "Splash, small #5" (3A).
// Already approved: r_whoosh, r_tok, r_gelembung.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {T, MUNCUL, LEMPAR, TERBANG, PANTUL, TOK} from './waktu';
export const SFX: Sfx[] = [
  cue(R.sungai - 0.12, 'r_whoosh', 'cut from the legend to the river', 0.24),
  cue(T.duk, 'r_benturan', '"Duk!" - something hits the hull', 0.3),
  cue(T.sampan3 + 0.05, 'r_ayun', '"Sampan bergoyang" - the water swashes round the rocking boat', 0.26),
  cue(MUNCUL[0] - 0.1, 'r_gelembung', '"muncul punggung panjang" - bubbles as the back comes up', 0.24),
  ...LEMPAR.map((l, i) => cue(l + TERBANG + PANTUL, 'r_cebur', `"melempar ikannya satu per satu" - fish ${i + 1} drops into the water`, 0.24)),
  ...TOK.map((k, i) => cue(k, 'r_tok', `"Tok, tok, tok" - the paddle hits the log (${i + 1})`, 0.3)),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut to another day', 0.24),
  cue(R.rumah - 0.12, 'r_whoosh', 'cut to the yard', 0.24),
];
