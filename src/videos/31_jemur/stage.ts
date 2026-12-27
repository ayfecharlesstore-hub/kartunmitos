// STAGE - "Jangan Menjemur Baju Malam Hari, Nanti Kena Ludah Setan". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: the elder warns, a silly imp licks the washing) -> jemur (the yard by night: Awang washes his favourite shirt,
// hangs it; a goat grazes at its stake; Nek Timah warns; he goes in) -> tidur (asleep, the shirt waves outside the window) -> sepi (the shirt alone; the rope at the stake is
// bitten off) -> tengah (midnight: "Slurp..." outside) -> lendir (one take: the slimy shirt; eyes in the bush; Nek's torch; the goat with the sleeve in its mouth; the lesson)
// -> siang (washing in the sun; the goat has a shirt of its own, one sleeve left).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {HX, TY, ZT, BAJU, BW, BH, SEMAK, KAMBING_J, KAMBING_M, KAMBING_S, A_CUCI, A_JEMUR, A_BICARA, N_TEGUR, A_LIHAT, A_PANIK, A_SEMBUNYI, N_SENTER, A_DENGAR, A_SIANG, N_SIANG, EMBER, L_BAJU, L_BUJANG, L_DATUK, L_SETAN, DP, TIDUR, DUDUK, LARI_K, BAJU_K, PORCH, stairY} from './jemurData';
import {T, GANTUNG, MATA, MUNCUL, SOBEK, DATANG} from './waktu';
import type {BajuP, KambingP, BalonK, PoseS} from './jemurKit';
export {TOTAL, shotAt};

export type JemurFx = {bulan: [number, number]; terikat: boolean; ember: boolean; semak: number; selimut: number; baju: BajuP[]; kambing: KambingP | null; mata: {p: V3; k: number; s?: number} | null; setan: {p: V3; pose: PoseS; s: number; k: number; dir?: number; rz?: number; tint?: string; ro?: number} | null;
  cuh: {a: V3; b: V3; k: number; s?: number}[]; tetes: {p: V3; T?: number; off?: number; s?: number; bawah?: number; air?: boolean}[]; benang: {a: V3; b: V3; t?: number}[]; senter: {a: V3; b: V3; on: number} | null;
  kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: JemurFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.8, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.15, p[2]];
const jejak = (K: [number, number, number][], f: number): [number, number] => { if (f <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (f - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e]; } const k = K[K.length - 1]; return [k[1], k[2]]; };
let KBG: V3 = [...KAMBING_M]; export const kambingNow = () => KBG;
/** the goat at the line: its place, and its mouth (the sleeve goes there) */
const KS = 1.08, K_J: V3 = KAMBING_J, MULUT: V3 = [K_J[0] - 0.6 * KS + 0.02, 0.92, ZT - 0.06];
const KAIN_TIP: V3 = [BAJU[0] - 0.24, TY - 0.64, ZT + 0.14];                                 // where he touches the slimy shirt

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: JemurFx = {bulan: [1.5, 3.4], terikat: true, ember: true, semak: 0, selimut: 1, baju: [], kambing: null, mata: null, setan: null, cuh: [], tetes: [], benang: [], senter: null, kata: [], hati: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys (up and down the stairs); a long step across = side view in the walking direction, a long step away = back view, short steps keep facing the camera */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = jejak(keys.map(([s, a, b]) => [F(s), a, b]), f); let w: Partial<PersonP> = o; for (let i = 1; i < keys.length; i++) if (f >= F(keys[i - 1][0]) && f < F(keys[i][0])) { const dx = keys[i][1] - keys[i - 1][1], dz = keys[i][2] - keys[i - 1][2]; if (Math.abs(dx) >= 0.55 && Math.abs(dx) >= Math.abs(dz) * 0.8) w = {...o, view: 'side', dir: Math.sign(dx) as 1 | -1, gaze: undefined}; else if (dz <= -0.6) w = {...o, view: 'back', dir: 1, gaze: undefined}; } return add(who, [x, stairY(x, z), z], list, w); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.76, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };

  if (sh === 'thumb') {
    // the pantangan at its peak: the shirt on the night line, the imp licking it, Awang horrified
    fx.ember = false; fx.baju.push({p: [BAJU[0] - 0.02, TY + 0.13, ZT + 0.02], o: {muka: 'kaget', lendir: 2}, s: 1.16, amp: 0.25, hantu: 0.5, seed: 0.4, tint: '#ffffff'});
    fx.setan = {p: [BAJU[0] + 0.86, 0.62, ZT + 0.1], pose: 'jilat', s: 1.08, k: 1, dir: -1, tint: '#ffffff', ro: 6};
    add('awang', [HX + 3.88, 0, 4.35], [[-20, 'ears', 'shock']], {gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: 1});
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const J: [number, number] = [T.kena - 0.05, T.kena + 0.3], JL = T.ludah + 0.12;
    fx.baju.push({p: L_BAJU, kain: t > JL ? 'lamaKuyup' : 'lama', amp: 0.45, seed: 1.1, hantu: 0.12});
    const g = add('bujangmelayu', L_BUJANG, [[-20, 'idle', 'happy'], [F(T.jangan + 0.1), 'idle', 'smirk'], [F(T.hariE - 0.3), 'shrug', 'smug'], [F(J[1]), 'lompat', 'shock'], [F(J[1] + 0.5), 'gemetar', 'shock']], {seed: 3, view: 'front', dir: 1, gaze: t < 0.9 ? L_BAJU : t < T.menjemur ? 'cam' : t < J[0] ? adultF(L_DATUK) : t < J[1] + 0.4 ? [L_SETAN[0], 1.4, L_SETAN[2]] : 'cam', sweat: t > J[1]});
    if (t < 1.5) g.reach = {p: [L_BAJU[0] - 0.44, 1.12, ZT + 0.12], k: 1 - sm((t - 1.1) / 0.35)};
    add('tetuamelayu', L_DATUK, [[-20, 'idle', 'neutral'], [F(0.25), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.hariE - 0.45), 'geleng', 'worried'], [F(T.nanti - 0.05), 'idle', 'worried'], [F(J[1] + 0.1), 'ears', 'shock']], {seed: 6, view: 'front', aim: true, gaze: t < T.jangan - 0.1 ? 'cam' : t < J[0] ? L_BAJU : [L_SETAN[0], 1.4, L_SETAN[2]], talk: says(t, 0, T.setanE)});
    const k = sm(k01(J[0], J[1])); if (k > 0) fx.setan = {p: [L_SETAN[0], L_SETAN[1] - 0.25 * (1 - k), L_SETAN[2] + 0.2], pose: t < J[1] + 0.02 ? 'diam' : t < JL ? 'cuh' : 'jilat', s: 0.98, k: k + 0.08 * Math.sin(Math.PI * k01(J[1], J[1] + 0.3)), dir: -1, rz: 0.03 * Math.sin(t * 5)};
    fx.cuh.push({a: [L_SETAN[0] - 0.3, 1.42, ZT + 0.25], b: [L_BAJU[0] + 0.12, 1.1, ZT + 0.2], k: k01(JL - 0.28, JL + 0.25), s: 0.12});
    if (t > JL + 0.2) fx.tetes.push({p: [L_BAJU[0] + 0.1, 0.72, ZT + 0.16], T: 26, s: 0.07}, {p: [L_BAJU[0] + 0.2, 0.86, ZT + 0.16], T: 31, off: 12, s: 0.055});
  } else if (sh === 'jemur') {
    // ================= that night, the yard =================
    const J0 = T.ia - 0.1, J1 = T.menjemurnya + 0.02, B0 = T.di1 + 0.1, B1 = B0 + 0.55, PG = 27.42;
    KBG = [...KAMBING_M]; fx.kambing = {p: KAMBING_M, pose: di(T.nek - 0.2, T.pelanE) || di(T.ah, T.memang) ? 'diri' : 'makan', dir: 1, s: 0.94, kunyah: true};
    const angkat = di(T.mencuci - 0.035, GANTUNG), SD = t < J0 ? -1 : 1;
    const g = jalan('awang', [[0, A_CUCI[0], A_CUCI[2]], [J0, A_CUCI[0], A_CUCI[2]], [J1, A_JEMUR[0], A_JEMUR[2]], [B0, A_JEMUR[0], A_JEMUR[2]], [B1, A_BICARA[0], A_BICARA[2]], [PG, A_BICARA[0], A_BICARA[2]], [PG + 0.35, HX + 2.0, 4.0], [PG + 1.0, HX + 0.35, 3.78], [PG + 1.3, HX, 3.05], [PG + 2.35, HX, 1.05], [PG + 2.9, HX, -0.5]],
      [[0, 'yawn', 'yawn'], [F(T.ingat - 0.1), 'lompat', 'surprised'], [F(T.mencuci - 0.1), 'idle', 'fake'], [F(T.kesayanganE - 0.55), 'idle', 'grin'], [F(T.besok), 'idle', 'happy'], [F(T.dipakaiE - 0.1), 'idle', 'grin'], [F(J0), 'walk', 'happy'], [F(J1), 'idle', 'happy'], [F(B0), 'idle', 'grin'], [F(B1), 'proud', 'grin'], [F(T.menegur + 0.1), 'idle', 'surprised'], [F(T.jemur), 'idle', 'neutral'], [F(T.nanti2 + 0.5), 'idle', 'fake'], [F(T.tawa - 0.06), 'laugh', 'grin'], [F(T.ah - 0.04), 'shrug', 'smug'], [F(T.memang - 0.05), 'talk', 'smirk'], [F(T.tisu - 0.3), 'shrug', 'grin'], [F(PG), 'walk', 'grin']],
      {seed: 2, view: 'front', dir: t < J0 ? -1 : 1, pace: 2.3, held: angkat ? {R: 'bajuB'} : undefined, gaze: t < T.ingat - 0.1 ? undefined : t < T.mencuci - 0.1 ? 'cam' : t < T.besok ? [A_CUCI[0] - 0.4, 0.9, A_CUCI[2] + 0.2] : t < J0 ? 'cam' : t < B0 ? [BAJU[0], TY - 0.2, ZT] : t < T.menegur ? 'cam' : t < T.tawa ? adultF(N_TEGUR) : t < T.ah ? 'cam' : t < T.memang ? adultF(N_TEGUR) : 'cam', talk: says(t, T.ah, T.tisuE)});
    if (di(T.mencuci - 0.12, J1 + 0.1)) g.reach = {p: [g.p[0] + 0.36 * SD, 0.42 + 0.68 * sm(k01(T.mencuci - 0.1, T.mencuci + 0.35)) + 0.012 * Math.sin(t * 6), g.p[2] + 0.12], k: sm(k01(T.mencuci - 0.12, T.mencuci + 0.02)) * (1 - sm(k01(J1 - 0.05, J1 + 0.1)))};
    if (di(J1 - 0.05, B0 + 0.1)) g.reach = {p: t < GANTUNG ? [g.p[0] + 0.36, 1.1 + 0.1 * sm(k01(J1, GANTUNG)), g.p[2] + 0.1] : [BAJU[0] - 0.36, 0.84 + 0.025 * Math.sin(t * 16), ZT + 0.14], k: 1 - sm(k01(B0 - 0.12, B0 + 0.06))};
    if (angkat) fx.tetes.push({p: [g.p[0] + 0.3 * SD, 0.55, g.p[2] + 0.14], T: 22, s: 0.045, air: true}, {p: [g.p[0] + 0.44 * SD, 0.6, g.p[2] + 0.14], T: 27, off: 9, s: 0.04, air: true});
    if (t >= GANTUNG) { const jt = Math.exp(-(t - GANTUNG) * 5); const nk = sm(k01(GANTUNG, GANTUNG + 0.2)); fx.baju.push({p: [BAJU[0] - 0.42 * (1 - nk), BAJU[1] - 0.05 * jt * nk - 0.1 * (1 - nk) + 0.16 * Math.sin(Math.PI * nk), BAJU[2] + 0.2 * (1 - nk)], o: {muka: 'senyum', basah: true}, amp: 0.28 + 0.5 * jt, hantu: 0.12, seed: 0.3}); fx.tetes.push({p: [BAJU[0] - 0.12, 0.62, ZT + 0.1], T: 47, s: 0.045, air: true}, {p: [BAJU[0] + 0.2, 0.62, ZT + 0.1], T: 59, off: 20, s: 0.04, air: true}); }
    fx.kilau.push({p: [BAJU[0] + 0.42, TY - 0.05, ZT + 0.2], k: k01(B1 - 0.1, B1 + 0.9)});
    // Nek Timah comes along the house, warns, gives up
    const M: [number, number] = [15.75, 16.75]; if (t > M[0] - 0.7) { const q = jalan('nektimah', [[M[0] - 0.7, HX - 1.4, 4.2], [M[0], HX - 0.35, 3.9], [M[1], N_TEGUR[0], N_TEGUR[2]], [28.75, N_TEGUR[0], N_TEGUR[2]], [30.2, HX + 0.4, 3.8]],
      [[0, 'walk', 'neutral'], [F(M[1]), 'idle', 'worried'], [F(T.menegur + 0.25), 'geleng', 'worried'], [F(T.jemur - 0.05), 'point', 'worried'], [F(T.awang2E - 0.5), 'talk', 'worried'], [F(T.nanti2 - 0.04), 'talk', 'worried'], [F(T.ludah2 - 0.05), 'point', 'worried'], [F(T.setan2E + 0.15), 'cross', 'angry'], [F(T.memang + 0.35), 'cross', 'surprised'], [F(T.tisuE + 0.05), 'facepalm', 'tired'], [F(28.3), 'geleng', 'tired'], [F(28.75), 'walk', 'tired']],
      {seed: 6, view: 'front', pace: 1.9, aim: di(T.jemur - 0.1, T.awang2E - 0.5) || di(T.ludah2 - 0.1, T.setan2E + 0.15), gaze: di(T.jemur - 0.1, T.awang2E - 0.5) || di(T.ludah2 - 0.1, T.setan2E + 0.15) ? [BAJU[0], 1.05, ZT] : t < T.tisuE ? kidF(A_BICARA) : undefined, talk: says(t, T.jemur, T.setan2E)}); void q; }
    bal(T.besok - 0.05, T.dipakaiE + 0.3, [A_CUCI[0] + 0.62, 1.62, A_CUCI[2] - 0.12], 'pamer', 0.82); bal(T.ludah2 - 0.15, T.setan2E + 0.32, [N_TEGUR[0] + 0.62, 1.98, N_TEGUR[2] - 0.12], 'ludah', 0.84); bal(T.setan3 - 0.05, T.tisuE + 0.35, [A_BICARA[0] + 0.5, 1.64, A_BICARA[2] - 0.1], 'tisu', 0.82);
  } else if (sh === 'tidur' || sh === 'tengah') {
    // ================= his room: asleep, then woken by a sound =================
    const tg = sh === 'tengah', B0 = T.anehE - 0.35, B1 = B0 + 0.5, L0 = T.gasp + 0.12; const tarik = tg ? sm(k01(T.slurp1 - 0.05, T.slurp1 + 0.15)) * (0.55 + 0.45 * Math.abs(Math.sin(t * 7))) * (1 - sm(k01(T.gasp - 0.1, T.gasp + 0.2))) : 0;
    fx.baju.push({p: BAJU_K, o: tg && t > T.slurp1 ? {muka: 'kaget', lendir: 1} : {muka: 'senyum'}, s: 1.02, amp: 0.85, hantu: 0.85, seed: 0.9, tarik: tarik > 0 ? {p: [BAJU_K[0] + 0.62, BAJU_K[1] - 0.42, BAJU_K[2] - 0.05], k: tarik} : null, tint: '#c2caf0'});
    const up = tg ? sm(k01(B0, B1)) : 0; fx.selimut = 1 - 0.95 * up;
    if (up < 0.5) add('awang', mix(TIDUR, DUDUK, up), [[0, 'idle', 'closed'], [F(tg ? T.terdengar + 0.1 : 999), 'idle', 'surprised']], {roll: Math.PI / 2 * (1 - up * 2), lift: 0.17 * (1 - up * 2), view: 'front', gaze: 'cam', seed: 2, dir: 1});
    else if (t < L0) add('awang', mix(TIDUR, DUDUK, up), [[0, 'idle', 'surprised'], [F(T.slurp1 - 0.05), 'lookSide', 'worried'], [F(T.slurp2 - 0.02), 'gemetar', 'shock'], [F(T.gasp - 0.03), 'ears', 'shock']], {sit: true, view: 'front', dir: 1, seed: 2, sweat: t > T.slurp1, gaze: t < T.slurp1 ? 'cam' : t < T.slurp1 + 0.75 ? [DUDUK[0] + 0.9, 1.3, -1.6] : t < T.gasp - 0.1 ? 'cam' : [DUDUK[0] + 0.9, 1.3, -1.6]});
    else jalan('awang', [[L0, DUDUK[0], DUDUK[2] + 0.1], [L0 + 0.75, LARI_K[0], LARI_K[2]]], [[0, 'ears', 'shock'], [F(L0), 'lariPanik', 'shock']], {view: 'side', dir: -1, seed: 2, pace: 2.8, sweat: true});
    if (tg) { kata(T.slurp1 - 0.02, T.slurp2 - 0.12, DP(0.5, 1.98, -1.4), 'SLURP...', '#b6f47a', 1.0, 1, 0.07); kata(T.slurp2 - 0.02, T.gasp + 0.2, DP(0.46, 2.0, -1.4), 'SLURP!', '#b6f47a', 1.3, 1.6, -0.06); }
    else { kata(T.tidur + 0.1, T.nyenyakE + 0.05, DP(-0.72, 1.12, -0.9), 'Zzz', '#bfe4ff', 0.46, 0, 0.1); }
  } else if (sh === 'sepi') {
    // ================= the shirt alone; the goat is no longer at its stake =================
    fx.terikat = false; fx.ember = true; const w = 0.75 + 0.25 * Math.sin((t - 31) * 1.3); fx.baju.push({p: BAJU, o: {muka: 'senyum'}, amp: 0.9 * w, hantu: 1.0, seed: 0.9}); fx.bulan = [1.1, 3.0]; fx.semak = sm(k01(34.35, 34.6)) * (1 - sm(k01(35.0, 35.3))); KBG = [SEMAK[0], 0.4, SEMAK[2]];
  } else if (sh === 'lendir') {
    // ================= midnight, the yard, one take =================
    fx.terikat = false; fx.bulan = [2.2, 3.8]; const S0 = T.awang4 - 0.25, SAMPAI = T.jemuranE - 0.1, U = T.basah + 0.05, TR = T.lengket - 0.1, LE = T.berlendir - 0.05, MU = T.setannya2 + 0.15, N0 = T.nek2 - 0.45, N1 = T.membawa + 0.35, KE = 58.9;
    // ---- the shirt: licked wet; tugged at from the bush; in the goat's mouth; its sleeve gone ----
    const sobek = t >= SOBEK, tr = !sobek && t > MATA ? (t < MUNCUL[0] ? 0.4 * sm(k01(MATA, MATA + 0.3)) * (0.6 + 0.4 * Math.sin(t * 9)) * (t > T.siniE + 0.2 ? 0.55 : 1) : 0.4 + 0.6 * sm(k01(MUNCUL[0], MUNCUL[1]))) : 0, kunyah = t > MUNCUL[1] ? 0.03 * Math.sin(t * 9) : 0, sen = sobek ? Math.exp(-(t - SOBEK) * 4) : 0;
    const TB: V3 = t < MUNCUL[0] ? [SEMAK[0] - 0.36, 0.72, ZT - 0.1] : [MULUT[0] + 0.08 * kunyah * 10 + (di(SOBEK - 0.45, SOBEK) ? 0.16 * sm(k01(SOBEK - 0.45, SOBEK)) : 0), MULUT[1] + kunyah, MULUT[2]];
    fx.baju.push({p: BAJU, o: {muka: t < T.matahariE ? 'kaget' : 'senyum', lendir: 2, sobek, basah: true}, amp: 0.2 + 0.9 * sen + (t < S0 + 1.2 ? 0.2 : 0), hantu: 0.1 + 0.7 * sen, seed: 0.9, tarik: tr > 0 ? {p: TB, k: tr} : null});
    fx.tetes.push({p: [BAJU[0] + 0.1, 0.7, ZT + 0.14], T: 38, s: 0.07}, {p: [BAJU[0] + 0.19, 0.84, ZT + 0.14], T: 46, off: 17, s: 0.06}, {p: [BAJU[0] - 0.12, 0.62, ZT + 0.12], T: 58, off: 31, s: 0.05});
    fx.semak = t < MATA ? 0 : t < MUNCUL[1] + 0.3 ? (di(MATA, MATA + 1.1) || t > MUNCUL[0] - 0.35 ? 1 : 0.25) : 0; if (di(MATA, MUNCUL[0] + 0.05)) fx.mata = {p: [SEMAK[0] - 0.02, 0.52, SEMAK[2] + 0.32], k: sm(k01(MATA, MATA + 0.12)) * (1 - sm(k01(MUNCUL[0] - 0.08, MUNCUL[0]))), s: 0.42};
    // ---- the goat (it steps back behind the bush for the lesson) ----
    const GS = 0.6 * sm(k01(T.janggut - 0.24, T.janggut + 0.2)); if (t > MUNCUL[0]) { const n = sm(k01(MUNCUL[0], MUNCUL[1])), over = 0.07 * Math.sin(Math.PI * k01(MUNCUL[1], MUNCUL[1] + 0.25)), mb = di(T.mbeek - 0.03, T.mbeekE + 0.12), diam = t > T.mungkin;
      fx.kambing = {p: K_J, pose: mb ? 'mbeek' : sobek ? 'diri' : 'atas', dir: -1, s: KS, kunyah: !mb && !diam || di(T.tapi2, T.itu4), lengan: sobek ? (t > T.dijemur ? 2 : 1) : 0, terang: t < T.mungkin ? 0.86 : 0.7, naik: n < 1 ? -0.86 * (1 - sm(n * 1.5)) : over, geser: 0.66 * (1 - sm((n - 0.25) / 0.75)) + GS, seed: 11}; }
    KBG = [K_J[0] + GS, 0.78, K_J[2]];
    // ---- Awang ----
    const g = jalan('awang', [[S0, HX, 1.9], [S0 + 0.42, HX, 3.15], [S0 + 0.75, HX + 0.7, 3.62], [SAMPAI, A_LIHAT[0], A_LIHAT[2]], [TR, A_LIHAT[0], A_LIHAT[2]], [TR + 0.5, HX + 2.66, A_LIHAT[2] + 0.06], [T.setannya - 0.05, HX + 2.66, A_LIHAT[2] + 0.06], [T.setannya + 0.25, A_PANIK[0], A_PANIK[2]], [T.siniE - 0.25, A_PANIK[0], A_PANIK[2]], [T.siniE + 0.4, HX + 1.75, 3.95], [T.siniE + 0.75, A_SEMBUNYI[0], A_SEMBUNYI[2]], [KE, A_SEMBUNYI[0], A_SEMBUNYI[2]], [KE + 0.4, A_DENGAR[0], A_DENGAR[2]]],
      [[0, 'lariPanik', 'worried'], [F(SAMPAI), 'idle', 'surprised'], [F(U + 0.15), 'idle', 'worried'], [F(TR), 'idle', 'perih'], [F(LE), 'lihatTangan', 'shock'], [F(T.tolong - 0.08), 'kepak', 'panik'], [F(T.meludah - 0.1), 'point', 'panik'], [F(MU), 'gemetar', 'shock'], [F(T.siniE - 0.25), 'lariPanik', 'panik'], [F(T.siniE + 0.75), 'gemetarPeluk', 'shock'], [F(T.senter), 'gemetarPeluk', 'worried'], [F(T.mbeek), 'lompat', 'shock'], [F(T.seekor), 'idle', 'surprised'], [F(T.mengunyah), 'idle', 'fake'], [F(T.tawa2b), 'garuk', 'fake'], [F(KE), 'idle', 'surprised'], [F(T.janggut - 0.1), 'laugh', 'grin'], [F(T.baju4 - 0.1), 'idle', 'happy'], [F(T.tapi - 0.02), 'idle', 'surprised'], [F(T.susah), 'idle', 'worried'], [F(T.bau - 0.05), 'tahanTawa', 'perih'], [F(T.berjamurE + 0.15), 'idle', 'surprised'], [F(T.siang), 'idle', 'happy'], [F(T.mungkin), 'garuk', 'fake'], [F(T.tapi2), 'idle', 'happy'], [F(T.itu4 - 0.05), 'proud', 'grin']],
      {seed: 2, view: 'front', dir: 1, pace: 2.8, sweat: di(U, T.mengunyah), aim: di(T.meludah - 0.12, MU), gaze: t < U ? [BAJU[0], 1.0, ZT] : t < TR ? KAIN_TIP : t < LE ? [A_LIHAT[0] + 0.3, 0.75, A_LIHAT[2]] : t < T.tolong ? undefined : t < T.meludah - 0.1 ? 'cam' : t < MU ? [BAJU[0], 1.0, ZT] : t < T.siniE - 0.25 ? 'cam' : t < T.mbeek - 0.2 ? [BAJU[0] + 0.4, 0.9, ZT] : t < T.tawa2b ? [K_J[0], 0.95, ZT] : t < KE ? 'cam' : t < T.janggut ? [K_J[0], 0.9, ZT] : t < T.baju4 ? 'cam' : t < T.mungkin ? adultF(N_SENTER) : t < T.memakai ? 'cam' : adultF(N_SENTER), talk: says(t, T.tolong, T.siniE)});
    // touches the slime, pulls away: a sticky strand between the hand and the shirt, longer and longer, then on both hands
    if (di(U - 0.15, LE)) { const tuju = mix(KAIN_TIP, [g.p[0] + 0.32, 0.86, g.p[2] + 0.12], sm(k01(TR, TR + 0.45))); g.reach = {p: tuju, k: sm(k01(U - 0.15, U + 0.05)) * (1 - sm(k01(LE - 0.12, LE)))}; if (t > U + 0.05) fx.benang.push({a: [tuju[0] - 0.13, tuju[1] - 0.08, tuju[2] + 0.02], b: [KAIN_TIP[0] + 0.03, KAIN_TIP[1] + 0.04, KAIN_TIP[2] + 0.02], t: 0.22}, {a: [tuju[0] - 0.12, tuju[1] - 0.11, tuju[2] + 0.03], b: [KAIN_TIP[0] - 0.05, KAIN_TIP[1] - 0.1, KAIN_TIP[2] + 0.02], t: 0.16}); }
    // ---- Nek Timah with the torch ----
    const SW = sm(k01(T.membawa, T.senter + 0.1)), S2 = sm(k01(T.senterE + 0.05, MUNCUL[0] - 0.05)), mati = 1 - sm(k01(T.baju4 - 0.35, T.baju4 - 0.1));
    if (t > N0) { const on = sm(k01(N0 + 0.05, N0 + 0.2)) * mati, pegang = t < T.baju4 - 0.1;
      const q = jalan('nektimah', [[N0, HX - 0.9, 4.0], [N0 + 0.55, HX + 0.9, 4.05], [N0 + 1.0, HX + 1.95, 4.05], [N1, N_SENTER[0], N_SENTER[2]], [99, N_SENTER[0], N_SENTER[2]]],
        [[0, 'sorot', 'worried'], [F(T.mbeek), 'sorot', 'surprised'], [F(T.seekor), 'sorot', 'surprised'], [F(T.kambing + 0.1), 'sorot', 'grin'], [F(T.tawa2 - 0.05), 'laugh', 'grin'], [F(T.itu - 0.05), 'sorot', 'grin'], [F(T.kakekE - 0.2), 'laugh', 'grin'], [F(T.baju4 - 0.08), 'talk', 'happy'], [F(T.tidak2), 'geleng', 'happy'], [F(T.setan4E - 0.2), 'shrug', 'smirk'], [F(T.tapi - 0.03), 'talk', 'worried'], [F(T.dijemur), 'point', 'worried'], [F(T.keringE), 'talk', 'worried'], [F(T.jadi), 'geleng', 'worried'], [F(T.jadi2 - 0.03), 'talk', 'happy'], [F(T.siang - 0.05), 'present', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.03), 'talk', 'happy'], [F(T.itu4 - 0.05), 'idle', 'happy']],
        {seed: 6, view: 'front', dir: 1, pace: 2.2, held: pegang ? {R: 'senterB'} : undefined, aim: di(T.dijemur - 0.02, T.keringE), gaze: t < MUNCUL[0] ? [BAJU[0] + 0.3, 0.9, ZT] : t < T.tawa2 ? [K_J[0], 0.95, ZT] : t < T.itu ? 'cam' : t < T.itu + 0.7 ? kidF(A_DENGAR) : t < T.janggut ? [K_J[0], 0.9, ZT] : t < T.baju4 ? 'cam' : t < T.dijemur - 0.02 ? kidF(A_DENGAR) : t < T.keringE ? [BAJU[0], 1.0, ZT] : t < T.siang ? kidF(A_DENGAR) : t < T.mungkin ? 'cam' : t < T.memakai ? 'cam' : kidF(A_DENGAR), talk: says(t, T.itu, T.matahariE)});
      const H: V3 = q.view === 'side' ? [q.p[0] + 0.42, 0.98, q.p[2] + 0.05] : [q.p[0] + 0.52, 0.98, q.p[2] + 0.06]; const B = mix(mix([q.p[0] + 1.5, 0.25, ZT + 0.35], [BAJU[0] + 0.05, 0.98, ZT + 0.1], SW), [K_J[0] - 0.12, 0.92, ZT + 0.05], S2); if (pegang) { q.reach = {p: H, k: di(T.tawa2 - 0.05, T.itu) ? 1 : 1}; fx.senter = {a: [H[0] + 0.24, H[1] + 0.02 + 0.1 * (B[1] - 0.95), H[2]], b: B, on}; } }
    // ---- words, thoughts ----
    kata(T.mbeek - 0.02, T.mbeekE + 0.45, [K_J[0] - 0.42, 1.72, ZT + 0.1], 'MBEEEK!', '#ffe23a', 1.15, 1, 0.08);
    const BN: V3 = [N_SENTER[0] + 0.74, 2.02, N_SENTER[2] - 0.2]; bal(T.janggut - 0.25, T.kakekE + 0.4, BN, 'kakek', 1.08); bal(T.tidak2 - 0.02, T.setan4E + 0.3, BN, 'coret', 1.04); bal(T.dijemur, T.lama - 0.06, BN, 'lembap', 1.04); bal(T.lama, T.berjamurE + 0.35, BN, 'jamur', 1.08); bal(T.jemurlah - 0.05, T.matahariE + 0.4, BN, 'jemur', 1.04); bal(T.memakai - 0.05, T.itu4 + 0.02, BN, 'bersih', 1.06);
  } else if (sh === 'siang') {
    // ================= from then on: in the sun =================
    fx.terikat = false; fx.ember = true; const A = T.siang2 + 0.1, TK = T.dan3 - 0.05, W: V3 = [HX + 7.4, 0, 3.75];
    fx.baju.push({p: [HX + 3.42, TY, ZT + 0.02], kain: 'singlet', s: 0.62, amp: 0.55, seed: 2.2}, {p: [HX + 4.24, TY, ZT + 0.02], kain: 'celana', s: 0.62, amp: 0.5, seed: 3.1}, {p: [HX + 5.2, TY, ZT + 0.02], kain: 'sarung', s: 1.0, amp: 0.5, seed: 4.4});
    const g = add('awang', A_SIANG, [[0, 'idle', 'happy'], [F(T.siang2), 'idle', 'grin'], [F(A), 'proud', 'grin'], [F(TK), 'idle', 'surprised'], [F(DATANG[1] - 0.4), 'idle', 'grin'], [F(T.lengannya + 0.25), 'laugh', 'grin']], {seed: 2, view: 'front', dir: 1, gaze: t < T.siang2 ? [HX + 3.3, TY, ZT] : t < TK ? 'cam' : t < T.satuE ? [KBG[0], 0.7, KBG[2]] : 'cam'});
    if (t < A + 0.1) g.reach = {p: [HX + 3.3 + 0.03 * Math.sin(t * 7), 0.86, ZT + 0.14], k: 1 - sm((t - A + 0.1) / 0.2)};
    add('nektimah', N_SIANG, [[0, 'idle', 'happy'], [F(T.menjemur2), 'talk', 'happy'], [F(TK), 'idle', 'surprised'], [F(T.sekarang), 'idle', 'grin'], [F(T.lengannya + 0.3), 'laugh', 'grin']], {seed: 6, view: 'front', dir: 1, aim: di(T.sekarang - 0.02, T.lengannya + 0.3), gaze: t < TK - 0.8 ? kidF(A_SIANG) : t < TK ? 'cam' : [KBG[0], 0.7, KBG[2]]});
    const u = k01(DATANG[0], DATANG[1]), mv = u < 1; const p = mix(W, KAMBING_S, 0.7 * u + 0.3 * sm(u)); fx.kambing = {p, pose: mv ? 'jalan' : 'diri', dir: -1, s: 1.08, baju: true, kunyah: !mv, angkat: !mv && di(T.lengannya + 0.05, T.satuE + 0.4), seed: 40}; KBG = [p[0], 0.62, p[2]];
    fx.kilau.push({p: [KAMBING_S[0] + 0.5, 1.15, KAMBING_S[2] + 0.1], k: k01(T.sekarang + 0.4, T.sekarang + 1.4)}); fx.hati.push({p: [KAMBING_S[0] - 0.1, 1.42, KAMBING_S[2]], k: k01(T.satuE - 0.1, T.satuE + 1.0)});
  }
  P.forEach((q) => { if (Math.abs(q.p[0] - HX) < 1.1) (q as any).halo = Math.max(0, Math.min(1, (q.p[2] - 3.2) / 0.7)); });   // no glow plane cutting through the stairs as he climbs
  void BW; void BH; void PORCH; void EMBER; return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
