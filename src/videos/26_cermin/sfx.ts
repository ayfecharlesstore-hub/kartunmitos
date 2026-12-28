// SOUND EFFECTS - "Jangan Bercermin Saat Hujan": only events the script names, each on the frame you see it, real CC0 recordings from BigSoundBank,
// 30 % of the voice (mix_sfx.py), no bed under the video. New for this story (temporary picks 1A 2A 3B; samples made 2026-12-25):
// r_tepuk_bedak = BSB 2016 "Microphone tapping" (one soft, low pat), r_lampu_padam = BSB 1092 "Electric circuit breaker", r_senter = BSB 0026 "Electric switch".
// Reused: r_whoosh, r_hujan (BSB 0124 rain), r_petir (BSB 3115), r_duar (BSB 3180), r_kilat (BSB 3113), r_langkah.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
import {PATS, PATS_PAGI} from './stage';
import {T, PADAM, K_LEG, K_PETIR, K_JAUH, K_AKHIR2, SENTER} from './waktu';
export const SFX: Sfx[] = [
  cue(K_LEG, 'r_petir', '"Nanti disambar petir" - the bolt hits the old mirror', 0.27),
  cue(R.luar - 0.12, 'r_whoosh', 'cut from the legend to the stilt house', 0.24),
  cue(T.hujan2, 'r_hujan', '"hujan turun deras" - the rain comes down on the house', 0.26),
  ...PATS.map((t, i) => cue(t, 'r_tepuk_bedak', `"Laila menepuk bedak ke pipinya" - pat ${i + 1} on the cheek`, 0.25)),
  cue(PADAM, 'r_lampu_padam', '"lampu padam" - the lamp goes out', 0.28),
  cue(K_PETIR, 'r_duar', '"Petir menyala!" - the bolt outside the window', 0.3),
  cue(SENTER, 'r_senter', '"membawa senter" - Mak Long and her torch', 0.26),
  cue(K_JAUH, 'r_kilat', '"Tapi saat ada petir" - the flash in the window', 0.22),
  cue(R.akhir - 0.12, 'r_whoosh', 'cut to another rainy day', 0.24),
  cue(K_AKHIR2, 'r_kilat', '"setiap ada petir" - the flash, Laila stays far from the window', 0.22),
  cue(R.pagi - 0.12, 'r_whoosh', 'cut to a bright morning', 0.24),
  ...PATS_PAGI.map((t, i) => cue(t, 'r_tepuk_bedak', `"dipakai tipis-tipis" - light pat ${i + 1}`, 0.22)),
];
