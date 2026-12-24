// SOUND EFFECTS - "Jangan Membuka Payung": only events the script names, each on the frame you see it, real CC0 recordings from
// BigSoundBank, 30 % of the voice (mix_sfx.py). Rain only on the two lines that name it ("Sore itu hujan deras", "Dan kalau hujan"),
// one short rain cue each, no bed under the video. New for this story (temporary picks 1A 2A 3B 4A; samples sent 2026-12-22):
// r_payung_buka = r_kibas (BSB 1787 "Flag #1", a cloth snapped open: the umbrella opening), r_toples_jatuh = BSB 0630 "Plastic cup
// falling" + BSB 2071 "Cereal in bowl #1" (the jar hits the floor, the kerupuk scatter), r_tirai = BSB 0399 "Tent or curtain shower"
// (curtain rings ripped along the rod), r_bayi_nangis = BSB 0233 "Crying baby". Reused: r_hujan (BSB 0124), r_tok, r_whoosh.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {T} from './stage';
export const SFX: Sfx[] = [
  cue(T.membuka0, 'r_payung_buka', '"jangan membuka payung" - the boy in the legend opens the umbrella', 0.25),
  cue(T.sore - 0.12, 'r_whoosh', 'cut from the sepia legend to the rainy afternoon', 0.25),
  cue(T.sore, 'r_hujan', '"Sore itu hujan deras" - heavy rain at the open door', 0.3),
  cue(13.62, 'r_payung_buka', '"membukanya di ruang tamu" - Raka opens the red umbrella', 0.3),
  cue(T.lalu + 0.02, 'r_whoosh', '"lalu berputar-putar" - he twirls', 0.2),
  cue(T.raka2 - 0.18, 'r_whoosh', '"Raka berputar lagi" - he twirls again', 0.2),
  cue(T.menyenggol, 'r_tok', '"ujung payungnya menyenggol toples kerupuk" - the umbrella hits the jar', 0.3),
  cue(T.kerupuk + 0.58, 'r_toples_jatuh', '"Kerupuknya tumpah ke lantai!" - the jar lands, kerupuk scatter', 0.3),
  cue(T.tirainya, 'r_tirai', '"Tirainya copot." - the curtain is ripped off its rod', 0.3),
  cue(T.menangis - 0.15, 'r_bayi_nangis', '"terbangun dan menangis keras" - the baby cries', 0.3),
  cue(T.sejak - 0.12, 'r_whoosh', 'cut to another rainy day, the teras', 0.25),
  cue(T.membuka3 + 0.15, 'r_payung_buka', '"membuka payung di teras" - he opens it on the teras', 0.3),
  cue(T.dan3, 'r_hujan', '"Dan kalau hujan" - the rain on the yard', 0.28),
];
