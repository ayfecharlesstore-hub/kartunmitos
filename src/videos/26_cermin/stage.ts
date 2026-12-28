// STAGE - "Jangan Bercermin Saat Hujan, Nanti Disambar Petir". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, long ago: Melur combs her hair at the big mirror, an elder warns, a bolt shoots in through the window into
// the mirror, her hair stands on end) -> luar (that afternoon: heavy rain on the stilt house, Mak Long hurries home under her umbrella) -> kamar (one take, 54 s: Laila
// dresses up at the mirror by the window; Mak Long warns; does lightning want to dress up too?; she pats powder on, far too much; the power goes, lightning, a white face
// in the mirror; "Tolong!"; Mak Long comes with a torch: it is the powder; she explains) -> akhir (another rainy day: Laila moves away from the window at the flash) ->
// pagi (a bright morning: only a little powder now).
// The mirror: every person in the room gets a TWIN behind the glass (who + 'cermin'), same act, expression, powder and props, back <-> front view, z reflected.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq, TAP_PER, TAP_HIT} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {T, PADAM, NYALA, K_LEG, K_PETIR, K_PETIR2, K_JAUH, K_AKHIR, K_AKHIR2, SENTER, B1, B2, B3} from './waktu';
import {DX, HX, MZ, RZ0, stairY, cerminP, L_RIAS, M_TEGUR, L_LARI, M_SENTER, L_LIHAT, M_LIHAT, M_JELAS, L_AMAN, M_AMAN, L_JENDELA, L_LEG, T_LEG, M_HALAMAN, DP} from './cerminData';
import type {BalonK} from './cerminKit';
export {TOTAL, shotAt};

export type CerminFx = {rain: number; flash: number; jendela: {k: number; lean: boolean} | null; masuk: {to: V3; k: number; hold?: boolean; w?: number; bs?: number} | null; bubuk: {p: V3; k: number; s: number; seed: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number} | null;
  sinar: {a: V3; b: V3; on: number}[]; kilau: {p: V3; k: number}[]; kaleng: boolean; hujan: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: CerminFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
type Act = Parameters<typeof seq>[1];
type ViewKey = [number, 'front' | 'side' | 'back'];
const fade = (t: number, a: number, amp: number, d: number) => t < a ? 0 : amp * Math.exp(-(t - a) / d) * Math.min(1, (t - a) * 30 + 0.4);
const up = (p: V3, y: number): V3 => [p[0], p[1] + y, p[2]];
const KID = 0.8, DEW = 1.08;
/** Laila's cheek (screen right of her head) */
const PIPI: V3 = [L_RIAS[0] + 0.13, 0.76, L_RIAS[2]];
/** pats of the puff between a and b, on the frames the rig's tap touches the cheek */
export const tapTimes = (a: number, b: number) => { const o: number[] = []; for (let f = Math.ceil(a * 30); f <= b * 30; f++) if (f % TAP_PER === TAP_HIT) o.push(f / 30); return o; };
export const PATS = tapTimes(B1 + 0.12, B3 + 0.75), PATS_PAGI = tapTimes(T.dipakai - 0.1, T.dipakai + 0.95);

/** where Mak Long's umbrella is now (the camera frames it) */
let CUR: V3 = [HX, 0, 4]; export const payungNow = () => CUR;
export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: CerminFx = {rain: 0, flash: 0, jendela: null, masuk: null, bubuk: [], balon: null, sinar: [], kilau: [], kaleng: true, hujan: true};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; the view comes from the view list while standing, from the walk while moving */
  const jalan = (who: string, keys: [number, number, number][], list: Act, views: ViewKey[], o: Partial<PersonP> = {}) => { const [x, z] = pathAt(keys.map(([s, a, b]) => [F(s), a, b]), f), p: V3 = [x, sh === 'luar' ? stairY(x, z) : 0, z];
    let mv = false; for (let i = 1; i < keys.length; i++) if (f > F(keys[i - 1][0]) && f < F(keys[i][0]) && (keys[i][1] !== keys[i - 1][1] || keys[i][2] !== keys[i - 1][2])) mv = true; let v = views[0][1]; for (const [a, q] of views) if (t >= a) v = q; return add(who, p, list, mv ? {...o, view: undefined, dir: undefined} : {dir: 1, ...o, view: v}); };
  /** the mirror twin of a person: what the glass shows */
  const pantul = (q: PersonP) => { const g = q.gaze, v = q.view === 'back' ? 'front' : q.view === 'front' ? 'back' : q.view; P.push({...q, who: (q.who + 'cermin') as any, as: q.as ?? q.who, p: cerminP(q.p), view: v, gaze: Array.isArray(g) ? cerminP(g) : g, reach: undefined}); return P[P.length - 1]; };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a));
  const kilat = (a: number, amp = 1, lean = false) => { fx.flash = Math.max(fx.flash, fade(t, a, amp, 0.2), fade(t, a + 0.2, amp * 0.55, 0.16)); const k = (t - a) / 0.95; if (k > 0 && k < 1) fx.jendela = {k, lean}; };
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.8) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s}; };
  const tepuk = (list: number[], s: number) => list.forEach((a, i) => { const k = (t - a) / 0.62; if (k > 0 && k < 1) for (const m of [0, 1]) fx.bubuk.push({p: m ? cerminP(PIPI) : PIPI, k, s, seed: i}); });

  if (sh === 'thumb') {
    add('maklongcermin', DP(0.06, 0, -3.5), [[-20, 'ears', 'shock']], {seed: 6, view: 'front', gaze: 'cam'}); const l = DP(-0.27, 0, -0.2); fx.flash = 0.3; fx.jendela = null;
    pantul(add('laila', l, [[-20, 'lompat', 'shock']], {as: 'lailakaget', bedak: 0, sweat: true, seed: 2, view: 'front', dir: 1, gaze: 'cam'}));
    fx.masuk = {to: [DX + 0.42, 0.9, RZ0 + 0.3], k: 0.4, hold: true, w: 0.8, bs: 0.95};
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    const kena = t >= K_LEG + 0.05, balik = T.nanti + 0.12;
    const m = add('melurlama', L_LEG, [[-20, 'sisiran', 'happy'], [F(T.jangan + 0.35), 'sisiran', 'surprised'], [F(balik), 'idle', 'worried'], [F(K_LEG + 0.03), 'lompat', 'shock'], [F(K_LEG + 0.5), 'gemetar', 'shock']], {as: kena ? 'melurkaget' : undefined, seed: 3, view: t < balik ? 'back' : 'front', dir: 1, gaze: t < balik ? 'cam' : t < K_LEG ? up(T_LEG, 1.1) : 'cam', held: t < balik + 0.05 ? {R: 'sisirA'} : undefined, sweat: kena}); pantul(m);
    pantul(add('tetuamelayu', T_LEG, [[-20, 'idle', 'neutral'], [F(0.35), 'talk', 'neutral'], [F(T.jangan - 0.05), 'point', 'angry'], [F(T.nanti - 0.1), 'point', 'worried'], [F(K_LEG + 0.05), 'ears', 'shock']], {seed: 6, view: 'front', aim: true, pointUp: t > T.nanti - 0.1 && t < K_LEG, gaze: t < T.jangan ? 'cam' : up(L_LEG, 0.95)}));
    fx.kaleng = false; kilat(T.hujan + 0.05, 0.4); fx.flash = Math.max(fx.flash, fade(t, K_LEG, 1, 0.26)); { const k = (t - K_LEG) / 0.95; if (k > 0 && k < 1) fx.masuk = {to: [DX + 0.42, 1.12, RZ0 + 0.16], k, w: 1.5}; }
  } else if (sh === 'luar') {
    // ================= that afternoon: the rain on the stilt house =================
    fx.rain = 1; const m = jalan('maklong', [[6.4, HX + 5.3, 5.0], [9.0, HX + 1.9, 4.18], [9.95, HX + 0.12, 4.05], [10.6, HX, 3.2]], [[0, 'jalanPayung', 'worried']], [[0, 'front']], {seed: 6, pace: 2.2, held: {R: 'payung3'}, gaze: undefined}); CUR = m.p;
  } else if (sh === 'kamar') {
    // ================= Laila's room, one take =================
    const BALIK = T.nanti2 - 0.02, HADAP = T.dandanE + 0.2, AMBIL = HADAP + 0.2, PAMER = T.wajah - 0.12, HADAP2 = T.tepungE + 0.3, LARI = T.tolong - 0.06, KE = T.itu - 0.35, TOLEH = T.itu3 - 0.12, GESER = T.jauhi + 0.1;
    const pl: [number, number, number][] = [[9, L_RIAS[0], L_RIAS[2]], [LARI, L_RIAS[0], L_RIAS[2]], [LARI + 0.95, L_LARI[0], L_LARI[2]], [KE, L_LARI[0], L_LARI[2]], [KE + 0.6, L_LIHAT[0], L_LIHAT[2]], [GESER, L_LIHAT[0], L_LIHAT[2]], [GESER + 0.75, DX + 0.14, 0.62], [90, DX + 0.14, 0.62]];
    const ll: Act = [[0, 'sisiran', 'happy'], [F(T.pelanE - 0.3), 'sisiran', 'surprised'], [F(T.tutup + 0.7), 'idle', 'surprised'], [F(BALIK + 0.5), 'idle', 'smirk'], [F(T.tawa - 0.06), 'laugh', 'grin'], [F(T.ah - 0.04), 'shrug', 'smug'], [F(T.memang - 0.04), 'talk', 'smirk'], [F(T.petir3 + 0.4), 'talk', 'grin'], [F(HADAP), 'idle', 'happy'], [F(AMBIL + 0.05), 'bedakan', 'happy'], [F(T.tebal - 0.05), 'bedakan', 'grin'], [F(B3 + 0.75), 'pegangPipi', 'happy'],
      [F(PAMER), 'proud', 'grin'], [F(T.wajah + 0.9), 'pegangPipi', 'grin'], [F(HADAP2), 'idle', 'happy'], [F(T.tiba + 0.05), 'idle', 'surprised'], [F(PADAM), 'idle', 'surprised'], [F(K_PETIR + 0.03), 'lompat', 'shock'], [F(K_PETIR + 0.62), 'gemetar', 'shock'], [F(K_PETIR2 + 0.02), 'ears', 'shock'], [F(LARI), 'lariPanik', 'shock'], [F(LARI + 0.95), 'ronta', 'shock'], [F(T.hantu + 0.1), 'gemetarPeluk', 'shock'], [F(SENTER), 'gemetarPeluk', 'worried'],
      [F(KE), 'walk', 'worried'], [F(KE + 0.6), 'idle', 'worried'], [F(T.bukan + 0.4), 'pegangPipi', 'surprised'], [F(T.bedakmu + 0.1), 'pegangPipi', 'surprised'], [F(T.bedakmuE + 0.02), 'pegangPipi', 'fake'], [F(NYALA + 0.25), 'idle', 'happy'], [F(T.memanggil), 'idle', 'surprised'], [F(K_JAUH + 0.04), 'ears', 'shock'], [F(GESER), 'walk', 'worried'], [F(GESER + 0.75), 'idle', 'surprised'], [F(T.kabelE - 0.2), 'hormat', 'happy'], [F(T.mungkin), 'idle', 'happy'], [F(T.tapi2 - 0.05), 'idle', 'neutral'], [F(T.itu5 - 0.05), 'hormat', 'happy']];
    const bedak = t < B1 + 0.2 ? 0 : t < T.tebal + 0.1 ? 2 : 3, kaget = t > K_PETIR + 0.04 && t < NYALA + 0.1, pegang = t > AMBIL && t < B3 + 0.78;
    const muka = t < BALIK ? 'cam' : t < T.tawa ? up(M_TEGUR, DEW) : t < T.ah ? 'cam' : t < T.memang ? up(M_TEGUR, DEW) : t < KE + 0.6 ? 'cam' : t < TOLEH ? 'cam' : t < T.bedakmu + 0.3 ? up(M_SENTER, DEW) : t < NYALA + 0.2 ? 'cam' : t < K_JAUH ? up(M_SENTER, DEW) : t < T.jauhi ? 'cam' : t < T.mungkin ? up(M_SENTER, DEW) : 'cam';
    const l = jalan('laila', pl, ll, [[0, 'back'], [BALIK, 'front'], [HADAP, 'back'], [PAMER, 'front'], [HADAP2, 'back'], [LARI, 'front'], [KE + 0.5, 'back'], [TOLEH, 'front']], {seed: 2, pace: t > LARI ? 2.5 : 1.7, bedak: bedak as any, as: kaget ? 'lailakaget' : undefined, sweat: t > K_PETIR + 0.1 && t < T.itu3, gaze: t < T.tutup + 0.6 && t > T.pelanE ? up(M_TEGUR, DEW) : muka as any,
      held: t < BALIK - 0.03 ? {R: 'sisirA'} : pegang ? {R: 'spons', L: 'bedak'} : undefined, talk: says(t, T.ah, T.dandanE) || says(t, T.tolong, T.tolongE)});
    if (t > LARI && t < LARI + 0.95) l.view = 'front'; pantul(l);
    fx.kaleng = !pegang; tepuk(PATS, 0.12); if (t > B3 && t < B3 + 1.1) for (const m of [0, 1]) fx.bubuk.push({p: m ? cerminP(up(L_RIAS, 0.86)) : up(L_RIAS, 0.86), k: (t - B3) / 1.1, s: 0.3, seed: 7});
    bal(T.memang + 0.12, T.dandanE + 0.18, [L_RIAS[0] + 0.02, 1.5, L_RIAS[2] + 0.12], 'dandan', 0.84);
    // ---- Mak Long ----
    const LUAR: [number, number] = [DX - 2.5, 0.35], MASUK = T.jendelaE - 0.05, KELUAR = HADAP + 1.35, DATANG = T.datang - 0.45, ada = (t > MASUK && t < KELUAR + 0.8) || t > DATANG;
    const pm: [number, number, number][] = [[MASUK, LUAR[0], LUAR[1]], [T.maklong + 0.15, M_TEGUR[0], M_TEGUR[2]], [HADAP + 0.05, M_TEGUR[0], M_TEGUR[2]], [KELUAR, LUAR[0], LUAR[1]], [T.datang - 0.45, LUAR[0], LUAR[1]], [T.senter + 0.05, M_SENTER[0], M_SENTER[2]], [KE, M_SENTER[0], M_SENTER[2]], [KE + 0.6, M_LIHAT[0], M_LIHAT[2]], [GESER, M_LIHAT[0], M_LIHAT[2]], [GESER + 0.75, M_JELAS[0], M_JELAS[2]], [90, M_JELAS[0], M_JELAS[2]]];
    const ml: Act = [[0, 'walk', 'neutral'], [F(T.maklong + 0.15), 'geleng', 'worried'], [F(T.tutup - 0.08), 'tunjukCermin', 'worried'], [F(T.nanti2 - 0.08), 'point', 'worried'], [F(T.pesanE + 0.2), 'idle', 'surprised'], [F(T.ah + 0.35), 'cross', 'neutral'], [F(T.petir3 + 0.3), 'cross', 'surprised'], [F(HADAP - 0.3), 'geleng', 'tired'], [F(HADAP + 0.05), 'walk', 'tired'], [F(T.datang - 0.45), 'sorot', 'worried'],
      [F(T.senter + 0.05), 'sorot', 'surprised'], [F(T.tawaM - 0.1), 'sorot', 'grin'], [F(T.itu - 0.05), 'sorot', 'happy'], [F(T.bedakmuE + 0.1), 'sorot', 'grin'], [F(NYALA + 0.1), 'tunjukCermin', 'happy'], [F(T.petir5E + 0.25), 'idle', 'happy'], [F(T.tapi - 0.05), 'point', 'worried'], [F(T.jauhi - 0.06), 'talk', 'worried'], [F(T.menyentuh - 0.1), 'geleng', 'worried'], [F(T.kabelE + 0.2), 'idle', 'happy'], [F(T.mungkin + 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.08), 'talk', 'neutral'], [F(T.itu5 - 0.05), 'proud', 'happy']];
    const senter = t > T.datang - 0.45 && t < NYALA + 0.12, keCermin = t > T.itu - 0.1 && t < TOLEH;
    if (ada) { const m = jalan('maklong', pm, ml, [[0, 'front'], [T.itu + 0.1, 'back'], [TOLEH, 'front']], {seed: 6, aim: true, dir: undefined, pace: t > 30 ? 2.2 : 1.7, pointUp: (t > T.nanti2 - 0.1 && t < T.pesanE + 0.15) || (t > T.tapi - 0.1 && t < T.jauhi - 0.06), held: senter ? {R: 'senterB'} : undefined,
      gaze: t < T.maklong ? undefined : t < T.pesanE + 0.2 ? up(L_RIAS, KID) : t < HADAP ? up(L_RIAS, KID) : t < T.datang ? 'cam' : t < T.itu + 0.1 ? up(L_LARI, KID) : keCermin ? [DX + 0.5, 1, RZ0] : t < NYALA + 0.1 ? up(l.p, KID) : t < T.petir5E + 0.2 ? [DX + 0.3, 1.0, RZ0] : t < T.jauhi ? [DX + 1.8, 1.2, RZ0] : t < T.mungkin ? up(l.p, KID) : t < T.tapi2 - 0.1 ? 'cam' : t < T.itu5 ? up(l.p, KID) : 'cam', talk: says(t, T.tutup, T.pesanE) || says(t, T.itu, T.kabelE)});
    if (senter && t < T.senter + 0.05) { m.view = 'front'; m.dir = 1; } if (t > KE && t < KE + 0.6) m.view = 'back', m.dir = 1; pantul(m);
    if (senter) { const on = sm((t - T.datang + 0.45) / 0.15) * (1 - sm((t - NYALA) / 0.12)), a: V3 = [m.p[0] + 0.54, 0.665, m.p[2] + 0.06], b: V3 = t < T.itu - 0.35 ? up(l.p, 0.8) : keCermin ? [DX + 0.32, 0.95, RZ0 + 0.1] : up(l.p, 0.78); if (!keCermin) { const ux = b[0] - a[0], uz = b[2] - a[2], L = Math.hypot(ux, uz) || 1; b[0] += ux / L * 0.3; b[2] += uz / L * 0.3 + 0.16; a[2] += 0.12; } fx.sinar.push({a, b: [b[0] - 0.02, b[1], b[2] + 0.02], on}); if (keCermin) fx.sinar.push({a: cerminP(a), b: cerminP(b), on: on * 0.7}); } }
    // ---- light, bolts, bubbles ----
    kilat(K_PETIR, 1); kilat(K_PETIR2, 0.8, true); kilat(K_JAUH, 0.7); if (t > 16 && t < 20) kilat(T.nanti2 + 0.75, 0.3, true);
    bal(T.memanggil - 0.35, T.petir5E + 0.3, [DX + 0.2, 1.6, -0.8], 'cermin', 0.84); bal(T.jauhi + 0.1, T.jendela2E + 0.2, [DX + 0.34, 1.6, 0.5], 'jendela', 0.84); bal(T.menyentuh - 0.05, T.kabelE + 0.12, [DX + 0.34, 1.6, 0.5], 'kabel', 0.88);
  } else if (sh === 'akhir') {
    // ================= another rainy day: away from the window =================
    const LARI = K_AKHIR + 0.34; const l = jalan('laila', [[64, L_JENDELA[0], L_JENDELA[2]], [LARI, L_JENDELA[0], L_JENDELA[2]], [LARI + 1.35, L_AMAN[0], L_AMAN[2]], [90, L_AMAN[0], L_AMAN[2]]], [[0, 'idle', 'happy'], [F(T.sejak), 'idle', 'surprised'], [F(K_AKHIR + 0.03), 'ears', 'shock'], [F(LARI), 'lari', 'worried'], [F(LARI + 1.35), 'idle', 'happy'], [F(K_AKHIR2 + 0.05), 'tunjukCermin', 'smug']], [[0, 'back'], [K_AKHIR + 0.05, 'front']], {seed: 2, pace: 2.4, gaze: t < K_AKHIR ? 'cam' : t < LARI + 1.3 ? 'cam' : t < T.petir8E + 0.1 ? [DX + 1.8, 1.1, RZ0] : 'cam', aim: false}); pantul(l);
    pantul(add('maklong', M_AMAN, [[0, 'idle', 'neutral'], [F(T.sigh - 0.05), 'slump', 'tired'], [F(K_AKHIR + 0.1), 'wave', 'surprised'], [F(LARI + 1.1), 'idle', 'happy'], [F(K_AKHIR2 + 0.15), 'proud', 'happy']], {seed: 6, view: 'front', aim: true, gaze: t < T.sejak ? 'cam' : t < LARI + 1.4 ? up(l.p, KID) : 'cam'}));
    kilat(K_AKHIR, 0.75); kilat(K_AKHIR2, 0.65, true);
  } else if (sh === 'pagi') {
    // ================= a bright morning: only a little powder =================
    const PUT = T.dipakai + 1.05, TOL = T.tipis + 0.55; fx.hujan = false;
    const l = add('laila', L_RIAS, [[0, 'idle', 'happy'], [F(T.bedaknyaE - 0.15), 'bedakan', 'happy'], [F(PUT), 'pegangPipi', 'happy'], [F(TOL + 0.25), 'wink', 'wink'], [F(T.akhirE + 0.35), 'proud', 'grin']], {seed: 2, view: t < TOL ? 'back' : 'front', dir: 1, bedak: t < T.sekarang - 0.1 ? 0 : 1, gaze: 'cam', held: t > T.bedaknyaE - 0.15 && t < PUT ? {R: 'spons', L: 'bedak'} : undefined}); pantul(l);
    pantul(add('maklong', DP(-1.5, 0, -0.1), [[0, 'idle', 'surprised'], [F(T.dan2 + 0.3), 'cross', 'surprised'], [F(T.tipis - 0.1), 'idle', 'happy'], [F(T.tipis + 0.5), 'cheer', 'grin'], [F(T.akhirE + 0.2), 'proud', 'happy']], {seed: 6, view: 'front', aim: true, gaze: up(L_RIAS, KID)}));
    fx.kaleng = !l.held; tepuk(PATS_PAGI, 0.07); { const q = sm((t - TOL - 0.2) / 0.3); if (q > 0) fx.kilau.push({p: [L_RIAS[0] - 0.26, 0.98, L_RIAS[2] + 0.1], k: q}, {p: [L_RIAS[0] + 0.28, 0.72, L_RIAS[2] + 0.1], k: q * 0.8}); }
  }
  void MZ; void B2;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
