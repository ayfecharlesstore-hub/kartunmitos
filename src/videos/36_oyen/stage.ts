// STAGE - "Jangan Memandikan Kucing di Dalam Rumah, Nanti Turun Hujan Lebat". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a girl baths a cat indoors, the elder warns, a storm cloud under the ceiling) -> langit (a bright noon in the yard, Mira with the big basin,
// muddy Oyen behind her) -> ruang (one take: the basin, the warning, the suds, he trembles, the "rain", the basin on her head, the window, the reveal, the wet floor) -> halaman (the yard; the umbrella).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS, SHOT_REAL as R} from './timeline';
import {HX, RZ0, JX, PX, BAS, BS, OYB, OYL, KOS, M_B, A_AWAL, A_T, A_J, A_N, YB, YM, YA, YO, type V3} from './data';
import {T, TARUH, ANGKAT, GUNUNG, HUJAN, PECAH, PAKAI, LEPAS, KE_J, DARI_J, PEL, KELUAR, PAYUNG, KIBAS2} from './waktu';
import type {BalonK, OyenP} from './kit';
export {TOTAL, shotAt};

export type OyFx = {surya: V3 | null; jejak: {a: V3; b: V3; n: number; N?: number; o?: number} | null; basah: number; baskom: {p: V3; s?: number; c?: string; air?: boolean; rz?: number}[]; oyen: OyenP | null; gunung: {p: V3; k: number; goyang?: number; s?: number} | null;
  tumpuk: {p: V3; w: number; k?: number; v?: number; ro?: number}[]; lap: V3 | null; mendung: {p: V3; k: number; w?: number; hujan?: number} | null; percik: {o: V3; t0: number; t1: number; n?: number; tinggi?: number; lebar?: number; seed?: number}[]; tetes: {p: V3; s?: number; rz?: number}[]; pecik: {p: V3; k: number; s?: number}[];
  kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: OyFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.76, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.15, p[2]];
const jejak = (K: [number, number, number][], t: number): [number, number, boolean] => { if (t <= K[0][0]) return [K[0][1], K[0][2], false]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (t - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e, Math.hypot(x1 - x0, z1 - z0) > 0.05]; } const k = K[K.length - 1]; return [k[1], k[2], false]; };
let OYC: V3 = [...OYL]; export const oyenNow = (): V3 => OYC;
const KUNING = '#ffd02e';

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: OyFx = {surya: null, jejak: null, basah: 0, baskom: [], oyen: null, gunung: null, tumpuk: [], lap: null, mendung: null, percik: [], tetes: [], pecik: [], kata: [], hati: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.92, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  const besar = (p: V3, o: {air?: boolean; rz?: number} = {}) => fx.baskom.push({p, s: BS, ...o});

  if (sh === 'thumb') {
    fx.baskom.push({p: BAS, s: 1.55, air: true}); fx.oyen = {p: [OYB[0], 0.1, OYB[2]], mata: 'sipit', busa: 2, s: 0.94}; fx.tumpuk.push({p: [BAS[0], 0.23, BAS[2] + 0.14], w: 0.86, v: 1, ro: 5}); fx.mendung = {p: [BAS[0] - 0.05, 1.62, BAS[2] - 0.25], k: 1, w: 1.5, hujan: 1};
    add('mira', [-0.86, 0, 0.7], [[-20, 'ears', 'shock']], {view: 'front', dir: 1, gaze: 'cam', sweat: true, seed: 2}); add('atukjalil', [0.7, 0, 0.42], [[-20, 'point', 'shock']], {view: 'front', dir: -1, aim: true, gaze: [BAS[0], 0.6, BAS[2]], seed: 6}); fx.basah = 1;
    OYC = [BAS[0], 0.42, BAS[2]];
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const K0 = T.turun - 0.1, k = sm(k01(K0, K0 + 0.5)); besar(BAS, {air: true}); fx.tumpuk.push({p: [BAS[0], 0.19, BAS[2] + 0.1], w: 0.66, v: 1, ro: 5});
    const gs = t < T.nanti - 0.1, a = Math.sin(t * 9); fx.oyen = {p: OYB, mata: t < K0 + 0.2 ? 'datar' : 'bulat', busa: 1, rz: gs ? 0.03 * a : 0}; OYC = [BAS[0], 0.42, BAS[2]];
    const g = add('bocahjwi', [M_B[0] - 0.02, 0, M_B[2]], [[-20, 'idle', 'happy'], [F(T.rumahE), 'idle', 'surprised'], [F(K0 + 0.25), 'ears', 'shock'], [F(K0 + 0.95), 'gemetar', 'shock']], {seed: 3, view: 'front', dir: 1, gaze: t < T.jangan ? OYC : t < T.nanti - 0.1 ? adultF(A_T) : t < K0 ? adultF(A_T) : [BAS[0], 2.1, BAS[2]]});
    if (gs) { const q = 1 - sm(k01(T.nanti - 0.35, T.nanti - 0.1)); g.reach = {p: [BAS[0] - 0.2 + 0.05 * a, 0.62, BAS[2] + 0.16], k: q}; }
    add('tetuamelayu', [A_T[0] + 0.02, 0, A_T[2]], [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.rumahE - 0.5), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(K0 + 0.45), 'ears', 'shock']], {seed: 6, view: 'front', dir: di(T.jangan - 0.1, T.rumahE - 0.5) ? -1 : 1, aim: di(T.jangan - 0.1, T.rumahE - 0.5), gaze: t < T.jangan - 0.1 ? 'cam' : t < T.rumahE - 0.5 ? OYC : t < K0 ? kidF(M_B) : [BAS[0], 2.1, BAS[2]], talk: says(t, 0, T.nanti + 0.3)});
    if (k > 0) { fx.mendung = {p: [BAS[0] + 0.1, 2.12, BAS[2] - 0.1], k, w: 2.0, hujan: sm(k01(K0 + 0.35, K0 + 0.8))}; fx.basah = 0.8 * sm(k01(K0 + 0.6, K0 + 2)); }
  } else if (sh === 'langit') {
    // ================= a bright noon: from the well to the house =================
    fx.surya = [HX + 3.2, 5.3, -4.2]; const x = HX + 4.1 - 0.62 * (t - R.langit), z = 3.0, b = Math.abs(Math.sin(t * 6.2)) * 0.012;
    const g = add('mira', [x, 0, z], [[-20, 'walk', 'happy'], [F(T.langit + 0.1), 'walk', 'grin']], {view: 'side', dir: -1, seed: 2, pace: 1.7, gaze: undefined}); const BP: V3 = [x - 0.36, 0.4 + b, z + 0.06]; fx.baskom.push({p: BP, s: 0.98, air: false}); g.reach = {p: [x - 0.2, 0.47 + b, z + 0.12], k: 1}; g.reachL = {p: [x - 0.24, 0.5 + b, z], k: 1};
    const ox = x + 0.98; fx.oyen = {p: [ox, 0.05 * Math.abs(Math.sin(t * 7)), z + 0.1], mata: 'datar', lum: 1, s: 0.6, bayang: true, rz: 0.07 * Math.sin(t * 7)}; OYC = [ox, 0.34, z]; fx.jejak = {a: [HX + 6.4, 0.012, z + 0.12], b: [ox + 0.1, 0.012, z + 0.12], n: Math.max(1, Math.round((HX + 6.4 - ox) / 0.17))};
  } else if (sh === 'ruang') {
    // ================= the middle room, one take =================
    const goyangO = sm(k01(T.badannya - 0.1, T.bergetarE)), kibas = t > HUJAN[0] && t < HUJAN[1];
    // ---- the wet floor, the paw prints, the empty basin ----
    fx.basah = sm(k01(T.lalu, T.maaf + 2)) * (1 - sm(k01(PEL[0] + 0.5, PEL[1]))); fx.jejak = {a: [-2.05, 0, -1.75], b: [OYL[0] - 0.05, 0, OYL[2] - 0.2], n: t < 12.9 ? 0 : t > 14.15 ? 14 : Math.floor(14 * (t - 12.9) / 1.25), N: 14, o: 1 - sm(k01(PEL[0], PEL[1] - 0.6))};
    const rb = 0.32 * sm(k01(36.15, 36.8)) * (1 - sm(k01(41.75, 42.3))), rc = rb + 0.36 * sm(k01(T.mira6E - 0.15, T.mira6E + 0.2)) * (1 - sm(k01(T.tawa2 + 0.1, T.tawa2 + 0.6))), topi = t >= PAKAI[1] && t < LEPAS[0], kepala: V3 = [M_B[0], 0.98, M_B[2] + 0.1]; const KT: V3 = [-1.62, 0, 1.5];
    if (t < PAKAI[0]) fx.baskom.push({p: KOS, s: 0.86, c: KUNING}); else if (t < PAKAI[1]) { const u = k01(PAKAI[0], PAKAI[1]); fx.baskom.push({p: arc(KOS, [kepala[0], kepala[1] - 0.02, kepala[2]], sm(u), 0.16), s: 0.86, c: KUNING, rz: -Math.PI * sm(u * 1.15)}); } else if (t >= LEPAS[0]) { const u = k01(LEPAS[0], LEPAS[1]); fx.baskom.push({p: arc([kepala[0], kepala[1] - 0.02, kepala[2]], KT, sm(u), 0.12), s: 0.86, c: KUNING, rz: -Math.PI * (1 - sm(u))}); }
    // ---- the big basin: carried in, put down ----
    const JM: [number, number, number][] = [[10.2, PX, RZ0 - 0.75], [11.1, PX + 0.05, RZ0 + 0.5], [TARUH[0] - 0.1, M_B[0], M_B[2]]], [mx, mz, mj] = jejak(JM, t), tr = sm(k01(TARUH[0], TARUH[1]));
    { const c: V3 = [mx + 0.02, 0.3 + 0.012 * Math.abs(Math.sin(t * 9)), mz + 0.3]; besar(t < TARUH[0] ? c : arc([M_B[0] + 0.02, 0.3, M_B[2] + 0.3], BAS, tr, 0.05), {air: true}); if (di(TARUH[1] - 0.02, TARUH[1] + 0.6)) fx.pecik.push({p: [BAS[0], 0.2, BAS[2] + 0.1], k: k01(TARUH[1] - 0.02, TARUH[1] + 0.5), s: 0.5}); }
    // ---- Oyen ----
    const an = sm(k01(ANGKAT[0], ANGKAT[1])), diB = t >= ANGKAT[1], [ox, oz, oj] = jejak([[12.2, PX, RZ0 - 0.8], [12.9, PX + 0.08, RZ0 + 0.55], [14.15, OYL[0], OYL[2]]], t), OL: V3 = [ox, oj ? 0.045 * Math.abs(Math.sin(t * 8)) : 0, oz], op: V3 = diB ? OYB : arc(OL, OYB, an, 0.2), gs = sm(k01(T.menggosok - 0.15, T.menggosok + 0.15)) * (1 - sm(k01(T.oyen3 + 0.05, T.oyen3 + 0.3))), sc = Math.sin(t * 11);
    const mata: OyenP['mata'] = t < 13.6 ? 'datar' : di(ANGKAT[0] - 0.1, ANGKAT[1] + 0.35) ? 'bulat' : t < T.menyipit ? 'datar' : t < HUJAN[0] ? 'sipit' : t < HUJAN[1] + 0.1 ? 'tutup' : t < T.kamu ? 'senang' : di(T.terpeleset - 0.1, T.jadi2) ? 'bulat' : t > T.mungkin ? 'senang' : 'datar';
    const lm = t < T.menggosok + 0.55 ? 1 : 0, bs = t < T.menggosok + 0.05 ? 0 : t < T.menggosok + 0.6 ? 1 : 2, gm = sm(k01(GUNUNG[0], GUNUNG[1])), pc = k01(PECAH, PECAH + 0.28);
    if (t > 12.2) fx.oyen = {p: [op[0] + goyangO * 0.007 * Math.sin(t * 58), op[1], op[2]], pose: kibas ? 'kibas' : 'duduk', mata, lum: lm, busa: t > PECAH ? (t < HUJAN[1] - 0.6 ? 1 : 0) : t > HUJAN[0] ? 3 : bs, bulu: t > HUJAN[1] ? 1 : 0, bayang: t < ANGKAT[0], rz: (oj ? 0.08 * Math.sin(t * 8) : 0) + gs * 0.05 * sc + (di(ANGKAT[0], ANGKAT[1]) ? 0.08 * Math.sin(t * 16) : 0) + (kibas ? 0.05 * Math.sin(t * 40) : 0), sq: gs * 0.03 * sc + 0.09 * Math.sin(Math.PI * k01(ANGKAT[1] - 0.05, ANGKAT[1] + 0.25))};
    if (t > PECAH && pc >= 1 || gm < 0.9) OYC = [op[0], op[1] + 0.32, op[2]]; else OYC = [BAS[0], 0.42, BAS[2]];
    if (gm > 0 && pc < 1) fx.gunung = {p: [BAS[0], 0.12, BAS[2] + 0.1], k: gm * (1 + 0.35 * pc) * (1 - sm((pc - 0.3) / 0.7)), goyang: t < HUJAN[0] ? 0.35 : 1, s: 0.86};
    if (diB && (gm < 0.6 || pc > 0.4)) fx.tumpuk.push({p: [BAS[0], 0.19, BAS[2] + 0.12], w: 0.66, v: 1, k: t < PECAH ? sm(k01(T.menggosok, T.busaE)) : 0.8 * (1 - 0.6 * sm(k01(PEL[0], PEL[1]))), ro: 5});
    // suds that flew: on the floor
    { const k = sm(k01(T.maaf, T.mira5)) * (1 - sm(k01(PEL[0] + 0.2, PEL[1] - 0.2))); fx.tumpuk.push({p: [0.66, 0.012, 1.62], w: 0.36, v: 2, k, ro: 3}, {p: [-1.28, 0.012, 1.86], w: 0.3, v: 0, k: sm(k * 1.4 - 0.3), ro: 3}, {p: [1.45, 0.012, 0.9], w: 0.28, v: 1, k: sm(k * 1.5 - 0.5), ro: 3}); }
    if (t > HUJAN[0]) fx.percik.push({o: [BAS[0], 0.62, BAS[2]], t0: HUJAN[0], t1: HUJAN[1], n: 190, tinggi: 1.85, lebar: 1.75});
    if (di(ANGKAT[1] - 0.06, ANGKAT[1] + 0.6)) fx.pecik.push({p: [BAS[0], 0.24, BAS[2] + 0.2], k: k01(ANGKAT[1] - 0.06, ANGKAT[1] + 0.5), s: 0.75});
    // ---- Tes. Tes. A drop on her nose ----
    const MX = M_B[0] - rb, HD: V3 = [MX + 0.005, 0.655, M_B[2] + 0.16], jatuh = (a: number, q: V3, s = 0.085) => { const u = k01(a - 0.34, a); if (u > 0 && u < 1) fx.tetes.push({p: [q[0], q[1] + 0.95 * (1 - u * u), q[2]], s}); if (u >= 1 && t < a + 0.45) fx.pecik.push({p: q, k: k01(a, a + 0.42), s: 0.2}); };
    jatuh(T.tes1 + 0.05, [MX - 0.2, 0.96, M_B[2] + 0.12]); jatuh(T.tes2 + 0.05, [MX + 0.17, 0.98, M_B[2] + 0.12]); jatuh(T.hidung + 0.02, HD, 0.11);
    // ---- Mira ----
    { const SL = T.terpeleset - 0.05, sl = k01(SL, SL + 1.05), gel = Math.sin(Math.PI * sl), jk = sm(k01(PAKAI[1] - 0.05, PAKAI[1] + 0.3)) * (1 - sm(k01(T.hujan4E, T.mira6E))), pl = sm(k01(PEL[0] - 0.1, PEL[0] + 0.35)) * (1 - sm(k01(PEL[1], PEL[1] + 0.35)));
      const pos: V3 = [mx - rc + 0.12 * gel * Math.sin(sl * 14), 0.016 * Math.abs(gel * Math.sin(sl * 14)), mz + 0.02];
      const at = adultF(t < KE_J[0] ? A_T : t < DARI_J[1] ? A_J : A_N), ATAS: V3 = [MX + 0.3, 2.3, M_B[2] + 0.5];
      const g = add('mira', pos, [[0, 'walk', 'happy'], [F(TARUH[0] - 0.1), 'idle', 'happy'], [F(T.ia), 'proud', 'grin'], [F(T.oyen - 0.1), 'idle', 'happy'], [F(T.kucingnya + 0.2), 'geleng', 'fake'], [F(T.lumpurE + 0.1), 'idle', 'happy'], [F(T.menegur), 'idle', 'surprised'], [F(T.nanti2), 'idle', 'fake'], [F(T.tawa - 0.1), 'laugh', 'grin'], [F(T.mana - 0.06), 'talk', 'grin'], [F(T.awannya - 0.05), 'present', 'smirk'], [F(T.adaE + 0.05), 'idle', 'happy'], [F(T.menggosok), 'idle', 'grin'],
        [F(T.oyen3), 'idle', 'happy'], [F(T.matanya), 'idle', 'neutral'], [F(T.badannya + 0.2), 'idle', 'surprised'], [F(T.tes1 + 0.06), 'idle', 'surprised'], [F(T.tes2 + 0.1), 'lookSide', 'worried'], [F(T.gasp1 - 0.04), 'ears', 'shock'], [F(T.air - 0.1), 'idle', 'surprised'], [F(T.hidung + 0.05), 'idle', 'perih'], [F(T.lalu - 0.05), 'lihatTangan', 'surprised'], [F(T.hujan3 - 0.05), 'ears', 'shock'], [F(T.rumah3E), 'kepak', 'panik'], [F(T.atuk2 - 0.06), 'kepak', 'panik'], [F(T.hujannya), 'ears', 'panik'], [F(T.maaf - 0.06), 'doa', 'panik'], [F(T.oyen4E + 0.1), 'gemetar', 'panik'], [F(PAKAI[0]), 'idle', 'panik'], [F(PAKAI[1] + 0.2), 'gemetar', 'worried'],
        [F(T.diluar), 'gemetar', 'surprised'], [F(T.terangE + 0.2), 'idle', 'surprised'], [F(T.mira6E), 'idle', 'surprised'], [F(PECAH + 0.25), 'idle', 'shock'], [F(T.bulunyaE), 'idle', 'fake'], [F(LEPAS[1] + 0.2), 'garuk', 'fake'], [F(T.tidak2 + 0.5), 'idle', 'happy'], [F(T.tapi), 'idle', 'surprised'], [F(T.lantainya + 0.3), 'idle', 'worried'], [F(SL), 'trip', 'shock'], [F(SL + 1.0), 'idle', 'fake'], [F(T.jadi2 + 0.2), 'idle', 'happy'], [F(T.halamanE), 'proud', 'grin'], [F(T.mungkin + 0.2), 'garuk', 'fake'], [F(T.tapi2 - 0.05), 'idle', 'happy'], [F(T.pentingE + 0.1), 'proud', 'happy']],
        {seed: 2, view: 'front', dir: 1, pace: 2.3, sweat: di(T.hujan3, T.mira6E), roll: 0.3 * gel * Math.sin(sl * 13) || undefined, jongkok: Math.max(0.55 * jk, pl) || undefined, lift: undefined,
          gaze: mj ? undefined : t < T.ia ? BAS : t < T.oyen - 0.1 ? 'cam' : t < T.lumpurE + 0.1 ? OYC : t < T.menegur ? OYC : t < T.tawa - 0.1 ? at : t < T.awannya - 0.05 ? at : t < ANGKAT[0] - 0.1 ? 'cam' : t < T.tes1 ? OYC : t < T.tes1 + 0.5 ? ATAS : t < T.gasp1 ? [M_B[0] - 1, 1.9, 2.4] : t < T.air ? 'cam' : t < T.hidung + 0.05 ? ATAS : t < T.lalu ? HD : t < T.hujan3 ? ATAS : t < T.rumah3E ? 'cam' : t < T.maaf ? at : t < PAKAI[0] ? ATAS : t < T.atuk3 ? 'cam' : t < PECAH - 0.1 ? at : t < T.tawa2 ? OYC : t < LEPAS[1] + 0.2 ? at : t < T.tapi ? at : t < T.kamu ? [0.6, 0, 1.6] : t < SL + 1.0 ? undefined : t < T.mungkin ? at : t < T.tapi2 ? 'cam' : t < PEL[1] ? [M_B[0] + 0.2, 0.1, 1.8] : 'cam',
          talk: says(t, T.mana, T.adaE) || says(t, T.atuk2, T.oyen4E)});
      if (topi) g.kukusan = {slide: 0.42 - 0.5 * sm(k01(T.bukan, T.hujan4E)) * (t < LEPAS[0] ? 1 : 0), rot: 0.03 * Math.sin(t * 13) * (t < T.mira6E ? 1 : 0), baskom: true};
      // hands: on the rims of the big basin; under Oyen; in the suds; on the small basin; the cloth
      if (t < TARUH[1] + 0.25) { const k = 1 - sm(k01(TARUH[1], TARUH[1] + 0.25)), c = fx.baskom[fx.baskom.length - 1].p; g.reach = {p: [c[0] + 0.3, c[1] + 0.27, c[2] - 0.12], k}; g.reachL = {p: [c[0] - 0.3, c[1] + 0.27, c[2] - 0.12], k}; }
      if (di(ANGKAT[0] - 0.3, ANGKAT[1] + 0.25)) { const k = sm(k01(ANGKAT[0] - 0.3, ANGKAT[0] - 0.02)) * (1 - sm(k01(ANGKAT[1], ANGKAT[1] + 0.25))); g.reach = {p: [op[0] + 0.12, op[1] + 0.2, op[2] + 0.1], k}; g.reachL = {p: [op[0] - 0.12, op[1] + 0.18, op[2] + 0.1], k: k * (1 - sm(k01(ANGKAT[0] + 0.35, ANGKAT[1])))}; }
      if (gs > 0 && t > ANGKAT[1] + 0.1) { g.reach = {p: [BAS[0] - 0.14 + 0.07 * sc, 0.66 + 0.03 * Math.cos(t * 11), BAS[2] + 0.16], k: gs}; g.reachL = {p: [BAS[0] - 0.3 - 0.04 * sc, 0.46 + 0.04 * sc, BAS[2] + 0.16], k: gs}; }
      if (di(PAKAI[0] - 0.1, T.mira6E + 0.1)) { const k = sm(k01(PAKAI[0] - 0.1, PAKAI[0] + 0.05)) * (1 - sm(k01(T.mira6E - 0.1, T.mira6E + 0.1))), c = topi ? null : fx.baskom[0].p, y = 0.86 - 0.3 * 0.55 * jk; g.reach = {p: c ? [c[0] + 0.24, c[1] + 0.08, c[2] + 0.02] : [M_B[0] - rc + 0.31, y, M_B[2] + 0.1], k}; g.reachL = {p: c ? [c[0] - 0.24, c[1] + 0.08, c[2] + 0.02] : [M_B[0] - rc - 0.31, y, M_B[2] + 0.1], k}; }
      if (di(LEPAS[0] - 0.25, LEPAS[1] + 0.2)) { const k = sm(k01(LEPAS[0] - 0.25, LEPAS[0])) * (1 - sm(k01(LEPAS[1] - 0.05, LEPAS[1] + 0.2))), c: V3 = t < LEPAS[0] ? [M_B[0], 0.9, M_B[2]] : fx.baskom[0].p; g.reachL = {p: [c[0] - 0.22, c[1] + 0.06, c[2]], k}; }
      if (pl > 0.02) { const a = t * 6.5, L: V3 = [M_B[0] + 0.25 + 0.09 * Math.cos(a), 0.02, M_B[2] + 0.24 + 0.06 * Math.sin(a)]; fx.lap = L; g.reach = {p: [L[0], 0.1, L[2]], k: pl}; }
      if (di(SL, SL + 1.0)) kata(SL, SL + 0.95, [M_B[0] + 0.05, 1.5, 0.9], 'WUSSS!', '#7fe0ff', 0.95, 0.5, 0.08); }
    // ---- Atuk Jalil ----
    if (t > 16.4) { const K: [number, number, number][] = [[16.55, A_AWAL[0] - 0.7, A_AWAL[2]], [17.75, A_T[0], A_T[2]], [KE_J[0], A_T[0], A_T[2]], [KE_J[1], A_J[0], A_J[2]], [DARI_J[0], A_J[0], A_J[2]], [DARI_J[1], A_N[0], A_N[2]]], [x, z, jl] = jejak(K, t), pergi = di(KE_J[0], T.jendelaE + 0.35), SL = T.terpeleset - 0.05;
      const jd: V3 = [JX, 1.5, RZ0], km: V3 = kidF(M_B), hd: V3 = OYC;
      const g = add('atukjalil', [x, 0, z], [[0, 'walk', 'neutral'], [F(17.75), 'idle', 'worried'], [F(T.menegur - 0.05), 'geleng', 'worried'], [F(T.jangan2 - 0.08), 'talk', 'worried'], [F(T.mandikan), 'point', 'worried'], [F(T.rumah2E), 'talk', 'worried'], [F(T.nanti2 - 0.05), 'talk', 'worried'], [F(T.hujan2), 'geleng', 'worried'], [F(T.lebat2E + 0.1), 'idle', 'neutral'], [F(T.mana + 0.2), 'cross', 'surprised'], [F(T.adaE), 'cross', 'tired'], [F(T.oyen3), 'idle', 'neutral'], [F(T.badannya), 'idle', 'surprised'], [F(T.gasp1), 'idle', 'surprised'], [F(T.hujan3), 'ears', 'shock'], [F(T.atuk2 + 0.4), 'idle', 'surprised'], [F(T.maaf), 'elus', 'neutral'], [F(T.aku + 0.2), 'elus', 'smirk'], [F(KE_J[0]), 'walk', 'neutral'], [F(KE_J[1] - 0.05), 'cheer', 'neutral'], [F(T.jendelaE + 0.35), 'present', 'grin'], [F(DARI_J[0]), 'walk', 'happy'], [F(DARI_J[1]), 'talk', 'happy'], [F(T.bukan), 'geleng', 'happy'], [F(T.mira6E), 'idle', 'smirk'], [F(T.itu3 - 0.08), 'point', 'grin'], [F(T.sedang + 0.2), 'talk', 'grin'], [F(T.bulunya), 'point', 'grin'], [F(T.tawa2 - 0.1), 'laugh', 'grin'],
        [F(T.memandikan4 - 0.05), 'talk', 'happy'], [F(T.tidak2), 'geleng', 'happy'], [F(T.hujan5E + 0.1), 'idle', 'neutral'], [F(T.tapi - 0.05), 'talk', 'worried'], [F(T.lantainya - 0.05), 'point', 'worried'], [F(T.licinE - 0.1), 'talk', 'worried'], [F(SL + 0.05), 'ears', 'shock'], [F(T.jadi2 - 0.05), 'talk', 'happy'], [F(T.mandikan2 - 0.05), 'point', 'happy'], [F(T.halamanE + 0.1), 'idle', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.05), 'talk', 'happy'], [F(T.menjaga + 0.2), 'present', 'happy'], [F(T.itu5 - 0.05), 'talk', 'happy'], [F(T.pentingE), 'proud', 'happy']],
        {seed: 6, pace: 2.2, view: pergi ? 'back' : di(0, 17.75) ? 'side' : 'front', dir: di(0, 17.75) || di(T.mandikan - 0.1, T.rumah2E) || di(T.itu3 - 0.1, T.sedang + 0.2) || di(T.bulunya - 0.02, T.tawa2 - 0.1) || di(T.lantainya - 0.08, T.licinE - 0.1) ? -1 : 1, aim: di(T.mandikan - 0.1, T.rumah2E) || di(T.itu3 - 0.1, T.sedang + 0.2) || di(T.bulunya - 0.02, T.tawa2 - 0.1) || di(T.lantainya - 0.08, T.licinE - 0.1) || di(T.mandikan2 - 0.08, T.halamanE + 0.1),
          gaze: jl && !di(DARI_J[0], DARI_J[1]) ? undefined : t < T.mandikan - 0.1 ? km : t < T.rumah2E ? hd : t < T.mana + 0.2 ? km : t < T.oyen3 ? km : t < T.gasp1 ? hd : t < T.hujan3 ? km : t < T.atuk2 + 0.4 ? 'cam' : t < T.maaf ? km : t < KE_J[0] ? hd : t < T.jendelaE + 0.35 ? undefined : t < DARI_J[0] ? 'cam' : t < T.itu3 - 0.1 ? km : t < T.tawa2 - 0.1 ? hd : t < T.memandikan4 ? km : t < T.lantainya - 0.08 ? km : t < T.licinE - 0.1 ? [0.3, 0, 1.7] : t < T.mandikan2 - 0.08 ? km : t < T.halamanE + 0.1 ? jd : t < T.tapi2 ? 'cam' : km,
          talk: says(t, T.jangan2, T.lebat2E) || says(t, T.itu2, T.bulunyaE) || says(t, T.memandikan4, T.pentingE)});
      if (di(SL + 0.1, SL + 1.1)) g.reach = undefined; }
    // ---- words and thoughts ----
    const BM: V3 = [M_B[0] + 0.5, 1.66, 0.6], BA: V3 = [A_T[0] - 0.62, 2.02, 0.3];
    bal(T.nanti2 - 0.05, T.lebat2E + 0.35, BA, 'hujan', 0.86, true); bal(T.awannya - 0.12, T.adaE + 0.22, BM, 'cerah', 0.9); bal(T.memandikan4 + 0.35, T.hujan5E + 0.3, BA, 'coret', 0.95, true); bal(T.kamu - 0.12, T.terpeleset - 0.1, BA, 'jatuh', 0.95, true); bal(T.mandikan2 - 0.1, T.halamanE + 0.45, BA, 'halaman', 0.95, true);
    kata(T.tes1 - 0.02, T.tes1 + 0.62, [MX - 0.24, 1.36, M_B[2]], 'TES!', '#7fe0ff', 0.62, 0.2, 0.12); kata(T.tes2 - 0.02, T.tes2 + 0.66, [MX + 0.24, 1.38, M_B[2]], 'TES!', '#7fe0ff', 0.7, 0.2, -0.12); kata(T.mengibaskan + 0.5, T.bulunyaE + 0.35, [BAS[0], 1.42, BAS[2]], 'BRRRR!', '#ffb23a', 1.05, 1.2, 0.05);
    fx.kilau.push({p: [BAS[0] + 0.05, 0.62, BAS[2] + 0.12], k: k01(HUJAN[1] + 0.2, HUJAN[1] + 1.2)}, {p: [M_B[0] + 0.4, 0.2, M_B[2] + 0.6], k: k01(PEL[1] - 0.3, PEL[1] + 0.7)}); fx.hati.push({p: [BAS[0], 0.86, BAS[2] + 0.1], k: k01(T.itu5, T.itu5 + 1.2)});
  } else {
    // ================= from then on: in the yard; the umbrella =================
    fx.surya = [HX + 3.2, 5.3, -4.2]; const kl = k01(KELUAR[0], KELUAR[1]), diB = kl <= 0, OB: V3 = [YB[0], 0.075, YB[2]], op = diB ? OB : arc(OB, YO, sm(kl), 0.32), kb = di(KIBAS2[0], KIBAS2[1]), gt = sm(k01(T.mandiE - 0.1, KIBAS2[0])), gs = sm(k01(T.mira7, T.mira7 + 0.2)) * (1 - sm(k01(T.dan - 0.2, T.dan))), sc = Math.sin(t * 11);
    fx.baskom.push({p: YB, s: BS, air: true}); fx.tumpuk.push({p: [YB[0], 0.19, YB[2] + 0.12], w: 0.66, v: 1, ro: 5});
    fx.oyen = {p: [op[0] + (kb ? 0 : gt * 0.007 * Math.sin(t * 58)), op[1], op[2]], pose: kb ? 'kibas' : 'duduk', mata: t < T.dan ? 'senang' : t < KELUAR[0] - 0.1 ? 'datar' : t < T.mandiE - 0.1 ? 'datar' : 'sipit', busa: diB ? 2 : kl < 1 ? 1 : 0, bayang: kl >= 1, rz: gs * 0.05 * sc, sq: gs * 0.03 * sc + 0.08 * Math.sin(Math.PI * k01(KELUAR[1] - 0.05, KELUAR[1] + 0.22))}; OYC = [op[0], op[1] + 0.34, op[2]];
    fx.pecik.push({p: [YB[0] + 0.1, 0.24, YB[2] + 0.2], k: k01(KELUAR[0], KELUAR[0] + 0.5), s: 0.7}); fx.percik.push({o: [YO[0], 0.42, YO[2]], t0: KIBAS2[0], t1: KIBAS2[1], n: 120, tinggi: 1.0, lebar: 1.25, seed: 50});
    const g = add('mira', YM, [[0, 'idle', 'happy'], [F(T.mira7), 'idle', 'grin'], [F(T.dan), 'idle', 'surprised'], [F(KELUAR[0]), 'idle', 'surprised'], [F(T.selesai), 'idle', 'happy'], [F(KIBAS2[0] - 0.1), 'idle', 'surprised'], [F(KIBAS2[0] + 0.12), 'laugh', 'grin']], {seed: 2, view: 'front', dir: 1, gaze: t < T.mira7 ? 'cam' : t < T.dan ? OYC : t < T.setiap ? adultF(YA) : t < KIBAS2[0] + 0.12 ? OYC : 'cam'});
    if (gs > 0) { g.reach = {p: [YB[0] - 0.14 + 0.07 * sc, 0.66 + 0.03 * Math.cos(t * 11), YB[2] + 0.16], k: gs}; g.reachL = {p: [YB[0] - 0.3 - 0.04 * sc, 0.46 + 0.04 * sc, YB[2] + 0.16], k: gs}; }
    const bk = t - PAYUNG, pr = bk < 0 ? 'payungT' : bk < 0.1 ? 'payungB1' : bk < 0.2 ? 'payungB2' : 'payung0';
    add('atukjalil', YA, [[0, 'idle', 'happy'], [F(T.atuk4 - 0.05), 'idle', 'smirk'], [F(T.setiap), 'idle', 'smug'], [F(T.mandiE), 'idle', 'surprised'], [F(PAYUNG - 0.18), 'payung', 'surprised'], [F(KIBAS2[0] + 0.1), 'payung', 'grin'], [F(T.payungE + 0.3), 'payung', 'smug']], {seed: 6, view: 'front', dir: -1, held: {R: pr}, heldRot: bk > 0 ? -0.1 : -0.3, reach: {p: [YA[0] - 0.36, 0.74, YA[2] + 0.05], k: 1 - sm(k01(PAYUNG - 0.2, PAYUNG - 0.02))}, gaze: t < T.atuk4 - 0.05 ? kidF(YM) : t < T.setiap ? 'cam' : t < KIBAS2[0] + 0.2 ? OYC : 'cam'});
    kata(KIBAS2[0], 97.7, [YO[0] - 0.32, 1.5, YO[2] - 0.1], 'BRRRR!', '#ffb23a', 0.95, 1.1, 0.06); fx.hati.push({p: [YB[0] + 0.05, 0.9, YB[2] + 0.1], k: k01(T.memandikan5, T.memandikan5 + 1.2)});
  }
  fx.kilau = fx.kilau.filter((q) => q.k > 0 && q.k < 1); fx.hati = fx.hati.filter((q) => q.k > 0 && q.k < 1); fx.pecik = fx.pecik.filter((q) => q.k > 0 && q.k < 1); fx.tumpuk = fx.tumpuk.filter((q) => (q.k ?? 1) > 0.02);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
