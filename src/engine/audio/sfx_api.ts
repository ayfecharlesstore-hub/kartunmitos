// ENGINE audio/sfx_api: the types + helpers a story uses to write its sound-effect cues (src/videos/<id>/sfx.ts).
// Rendered by engine/audio/SfxTrack.tsx, checked by engine/check/check_audio.ts (part of the gates).
//
// Rules (references/09_VOICEOVER_CAPTIONS_SFX.md):
//   - volume 0.20-0.30 of full scale (the voice plays at 1.0, so every SFX sits ~10-14 dB under it)
//   - one cue = one VISIBLE event on screen (a whip, a flash, a prop popping in, a coin landing) - never "for fun"
//   - ONLY on events the script names (no filler, no fixed density), >= 0.35 s apart; real r_* recordings first
//   - every cue has a `why` (what you see when you hear it)
import {WHIPS, FLASHES, KICKS, WHIP_EDITS} from '../camera/camera';
import {T, END_REAL} from '../core/clock';

/** names of the bundled library in public/sfx/<name>.wav (engine/tools/sfx_synth.py builds them) - your own files work too */
export type SfxName =
  | 'whoosh' | 'whoosh_soft' | 'swish' | 'riser' | 'pop' | 'pop_soft' | 'click' | 'tick' | 'ding' | 'chime_up' | 'chime_down'
  | 'thud' | 'impact' | 'coin' | 'coins' | 'cash' | 'shutter' | 'paper' | 'boing' | 'buzz_wrong' | 'shop_bell' | 'car_horn'
  | 'type' | 'stamp' | 'slide'
  // REAL recordings (CC0, BigSoundBank) - prefer these over the synthesized ones above
  | 'r_geram' | 'r_nyala' | 'r_desis' | 'r_kipas'   // terasi (engine v5.7)
  | 'r_lompat' | 'r_krek' | 'r_jendela' | 'r_palang' | 'r_ketuk3'   // jendela (engine v5.5)
  | 'r_kokok' | 'r_kokok_jauh' | 'r_kentongan' | 'r_tok' | 'r_klik' | 'r_lampu_kedip' | 'r_gembok' | 'r_pintu_buka'
  | 'r_pintu_derit' | 'r_langkah' | 'r_panci' | 'r_kompor' | 'r_kepak' | 'r_anjing' | 'r_burung_hantu' | 'r_menguap'
  | 'r_kriuk' | 'r_whoosh' | 'r_rolling' | 'r_tawa_anak' | 'r_tawa_ramai'
  | 'bed_malam' | 'bed_pagi' | 'bed_warga' | (string & {})
  | 'r_cangkul' | 'r_petir' | 'r_lari_rumput'   // pelangi (engine v3.8)
  | 'r_jerit' | 'r_garuk'   // nisan (engine v3.9)
  | 'r_mbeek' | 'r_angin' | 'r_sarung' | 'r_napas'   // beringin (engine v4.0)
  | 'r_gigit' | 'r_perut' | 'r_biji' | 'r_lari'   // biji (engine v4.1)
  | 'r_sapu' | 'r_batuk' | 'r_bersin'   // sapu (engine v4.2)
  | 'r_kucing_kaget' | 'r_rem' | 'r_tumpah' | 'r_meong'   // kucing (engine v4.5)
  | 'r_kuku' | 'r_puf' | 'r_tepuk_tangan'   // kuku (engine v4.7; the applause, renamed in v4.8 so 07_pintu's r_tepuk forehead slap stays)
  | 'r_bola_pantul'   // linglung (engine v4.7)
  | 'r_payung_buka' | 'r_toples_jatuh' | 'r_tirai' | 'r_bayi_nangis'
  | 'r_caplok' | 'r_didih' | 'r_anyaman' | 'r_lumpur' | 'r_cuci' | 'r_lari_pendek' | 'r_lahap' | 'r_tulang' | 'r_ayam_kaget' | 'r_halaman'
  | 'r_kucek_busa' | 'r_sisir' | 'r_gosok_sapu'
  | 'r_tepuk_bedak' | 'r_lampu_padam' | 'r_senter';   // cermin (engine v5.3)   // payung (engine v4.8)
export type Sfx = {
  t: number;        // real seconds (voice clock) at which the sound STARTS
  s: SfxName;       // file public/sfx/<s>.wav  (or a path with '/' relative to public/, e.g. 'mysfx/door.wav')
  v?: number;       // volume 0.20-0.30 (default 0.25)
  why: string;      // what the viewer SEES at that moment
};
export const SFX_MIN = 0.2, SFX_MAX = 0.3, SFX_DEFAULT = 0.25;
/**
 * Ambience bed: a quiet looped recording, ONLY for the seconds where the script names that ambience (never under the whole video).
 * Optional `export const BEDS: Bed[]` in sfx.ts; mixed only by tools/mix_sfx.py (v = fraction of the voice level, default 0.10),
 * looped with crossfades and faded in/out over 0.8 s. 
 */
export type Bed = {from: number; to: number; s: SfxName; v?: number; why: string};
export const BED_DEFAULT = 0.10;
export const bed = (from: number, to: number, s: SfxName, why: string, v = BED_DEFAULT): Bed => ({from: +from.toFixed(3), to: +to.toFixed(3), s, v, why});

/** cue at the n-th occurrence of `word` inside staging beat `shot`, shifted by `off` seconds (negative = earlier) */
export const at = (shot: string, word: string, n = 1, off = 0) => Math.max(0, T(shot, word, n) + off);
/** a cue (clamps nothing - the audio gate reports out-of-range volumes instead of silently fixing them) */
export const cue = (t: number, s: SfxName, why: string, v = SFX_DEFAULT): Sfx => ({t: +t.toFixed(3), s, v, why});

/** whooshes must START before the move they belong to: the swish peaks ~0.12 s into the file */
export const WHOOSH_LEAD = 0.12;
/**
 * Suggested cues from the camera that is already in takes.ts: whip pans -> whoosh, white flashes -> shutter,
 * impact kicks -> thud. Use it as a starting point and DELETE what does not help - it is not mandatory.
 */
export function cameraSfx(o: {whip?: SfxName | null; flash?: SfxName | null; kick?: SfxName | null; v?: number} = {}): Sfx[] {
  const v = o.v ?? SFX_DEFAULT, out: Sfx[] = [];
  if (o.whip !== null) for (const w of WHIPS) out.push(cue(w.t - WHOOSH_LEAD, o.whip ?? 'whoosh', 'whip pan', v));
  if (o.whip !== null) for (const t of WHIP_EDITS) out.push(cue(t - WHOOSH_LEAD, o.whip ?? 'whoosh', 'in-take whip move', v));
  if (o.flash !== null) for (const f of FLASHES) out.push(cue(f.t, o.flash ?? 'shutter', 'white flash', v));
  if (o.kick !== null) for (const k of KICKS) out.push(cue(k.t, o.kick ?? 'thud', 'camera kick on an impact', v));
  return out.filter((c) => c.t >= 0 && c.t < END_REAL).sort((a, b) => a.t - b.t);
}
/** file path under public/ */
export const sfxPath = (s: string) => (s.includes('/') ? s : `sfx/${s}.wav`);
