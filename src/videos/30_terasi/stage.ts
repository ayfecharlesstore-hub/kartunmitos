// STAGE - "Jangan Membakar Terasi Malam Jumat, Nanti Didatangi Harimau Jadi-jadian". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: Datu warns, a tiger in a sarung rises out of the smoke) -> malam (the night kitchen: Galuh wants sambal,
// lights the hearth, grills terasi; Kai Saman warns; she fans, the smoke drifts out) -> tetangga (the smoke reaches the neighbours; the striped cat on their deck wakes
// and follows it) -> dapur (one take: a growl; a tiger's shadow in the lantern light on the wall; "Tolong, Kai!"; he opens the door: on the sill, in front of the lantern,
// sits the cat; it walks in; he explains) -> siang (noon: they grill together; the cat is the first guest, with its own plate).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {LX, GX, ZF, WT, JCX, PCX, DX, DP, RZ0, JDX, PDX, API, AMBANG, JALUR, KUCING_L, DATU, PEMUDA, ANGLO, JADI, GALUH_M, KAI_M, GALUH_T, KAI_P, GALUH_N, KAI_N, KUCING_N, GALUH_S, KAI_S, KUCING_S} from './terasiData';
import {T, NYALA, TARUH, NAIK, BUKA, TURUN, MASUK, DATANG, LETAK} from './waktu';
import type {BalonK, PoseB} from './terasiKit';
export {TOTAL, shotAt};

type Kuc = {p: V3; pose: PoseB | 'geram'; dir?: number; s?: number; v?: number; bayang?: boolean; rz?: number; sq?: number};
type Asp = {P: V3[]; k: number; n?: number; T?: number; s0?: number; s1?: number; o?: number; sampai?: number};
export type TerasiFx = {api: number; bara: boolean; terasi: boolean; pintu: number; cahaya: number; bayang: {k: number; s: number; z: number; y: number; v: number; dir?: number; goyang?: number; mata?: boolean}; kucing: Kuc | null; asap: Asp[]; bau: {p: V3; k: number; rz?: number}[];
  balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null; kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; jadi: {p: V3; s: number; k: number; rz?: number} | null; santap: boolean; piring: V3 | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: TerasiFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.75, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.1, p[2]];
const loncat = (t: number, [t0, t1]: [number, number], a: V3, b: V3, h: number): V3 => { const u = cl((t - t0) / (t1 - t0)), p = mix(a, b, u); p[1] += 4 * h * u * (1 - u); return p; };
const jejak = (K: [number, number, number][], f: number): [number, number] => { if (f <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (f - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * sm(u)]; } const k = K[K.length - 1]; return [k[1], k[2]]; };
let KUC: V3 = [...KUCING_L]; export const kucingNow = () => KUC;
/** the smoke's way inside the kitchen: up from the hearth, along the wall, out over the door */
const ASAP_D: V3[] = [[API[0], API[1] + 0.22, API[2] + 0.1], [API[0] + 0.12, 1.25, API[2] + 0.12], [API[0] + 0.55, 1.95, API[2] - 0.1], [DX + 0.35, 2.05, -1.75], [DX + JDX - 0.1, 1.5, RZ0 - 0.1], [DX + JDX + 0.4, 1.7, RZ0 - 1.4]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: TerasiFx = {api: 0, bara: false, terasi: false, pintu: 0, cahaya: 0, bayang: {k: 0, s: 1.9, z: 0.3, y: 0.3, v: 0}, kucing: null, asap: [], bau: [], balon: null, kata: [], hati: [], jadi: null, santap: false, piring: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys; a long step across = side view in the walking direction, a long step away = back view, short steps keep facing the camera */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = jejak(keys.map(([s, a, b]) => [F(s), a, b]), f); let w: Partial<PersonP> = o; for (let i = 1; i < keys.length; i++) if (f >= F(keys[i - 1][0]) && f < F(keys[i][0])) { const dx = keys[i][1] - keys[i - 1][1], dz = keys[i][2] - keys[i - 1][2]; if (Math.abs(dx) >= 0.6 && Math.abs(dx) >= Math.abs(dz) * 0.8) w = {...o, view: 'side', dir: Math.sign(dx) as 1 | -1, gaze: undefined}; else if (dz <= -0.6) w = {...o, view: 'back', dir: 1, gaze: undefined}; } return add(who, [x, 0, z], list, w); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.76, right = true) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  /** the fan: the right hand sweeps over the hearth; w = how hard */
  /** a hand on its way (k 0..1) passes over and in front of the hearth's corner, never through it */
  const lewat = (p: V3, k: number): V3 => [p[0], p[1] + 1.3 * (1 - k), p[2] + 0.9 * (1 - k)];
  const kipas = (g: PersonP, w: number, k: number) => { const a = Math.sin(t * (7 + 6 * w)); g.reach = {p: lewat([API[0] + 0.36 + 0.13 * a * (0.5 + 0.5 * w), API[1] + 0.3 + 0.05 * Math.abs(a), API[2] + 0.28], k), k}; };

  if (sh === 'thumb') {
    fx.cahaya = 1; fx.bayang = {k: 0.95, s: 2.6, z: 0.4, y: 0.42, v: 2, mata: true}; fx.pintu = 0;
    add('galuh', DP(0.75, 0, 0.92), [[-20, 'ears', 'shock']], {gaze: 'cam', sweat: true, seed: 2, view: 'front', dir: 1, held: {R: 'terasi'}, reach: {p: DP(0.6, 0.8, 1.3), k: 1}});
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const J: [number, number] = [T.didatangi - 0.05, T.didatangi + 0.6]; fx.bara = true;
    const g = add('pemudabanjar', PEMUDA, [[-20, 'idle', 'happy'], [F(T.jangan + 0.15), 'idle', 'smirk'], [F(J[1]), 'lompat', 'shock'], [F(J[1] + 0.5), 'gemetar', 'shock']], {seed: 3, view: 'front', dir: 1, gaze: t < J[0] ? ANGLO : t < J[1] + 0.1 ? adultF(JADI) : 'cam', sweat: t > J[1], held: {R: 'kipas'}});
    if (t < J[1]) { const a = Math.sin(t * 9); g.reach = {p: [ANGLO[0] - 0.24 + 0.1 * a, 0.6 + 0.04 * Math.abs(a), ANGLO[2] + 0.02], k: 1 - sm((t - J[1] + 0.15) / 0.15)}; }
    add('datubanjar', DATU, [[-20, 'idle', 'neutral'], [F(0.25), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.malam), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(J[1] + 0.05), 'ears', 'shock']], {seed: 6, view: 'front', aim: true, gaze: t < T.jangan - 0.1 ? 'cam' : t < T.malam ? ANGLO : t < J[0] ? adultF(PEMUDA) : adultF(JADI), talk: says(t, 0, T.jadiE)});
    const k = sm(k01(J[0], J[1])); if (k > 0) fx.jadi = {p: [JADI[0], 0, JADI[2]], s: 2.05, k: k + 0.06 * Math.sin(Math.PI * k01(J[1], J[1] + 0.3)), rz: 0.02 * Math.sin(t * 4)};
    fx.asap.push({P: [[ANGLO[0], 0.5, ANGLO[2]], [ANGLO[0] - 0.18, 1.0, 0.35], [ANGLO[0] - 0.75, 1.5, -0.3], [JADI[0] - 0.3, 2.1, -0.6]], k: 1, n: 9, T: 90, s0: 0.12, s1: 0.5, o: 0.55});
    if (t > J[0] - 0.4) fx.asap.push({P: [[JADI[0] - 0.75, 0.1, JADI[2] + 0.2], [JADI[0] - 0.2, 0.32, JADI[2] + 0.25], [JADI[0] + 0.5, 0.12, JADI[2] + 0.2]], k: sm((t - J[0] + 0.4) / 0.4), n: 6, T: 70, s0: 0.4, s1: 0.75, o: 0.75});
  } else if (sh === 'malam') {
    // ================= that night, the kitchen =================
    fx.cahaya = 0.55; fx.bara = t > NYALA - 0.05; fx.terasi = t > TARUH; const W = T.mengipas - 0.1;
    fx.api = sm(k01(NYALA - 0.04, NYALA + 0.3)) * (t < W ? 0.8 : 1);
    const g = add('galuh', GALUH_M, [[0, 'think', 'happy'], [F(T.ingin - 0.05), 'perut', 'happy'], [F(T.ia - 0.02), 'idle', 'happy'], [F(NYALA + 0.05), 'idle', 'grin'], [F(T.lalu), 'idle', 'happy'], [F(TARUH + 0.1), 'idle', 'grin'], [F(T.menegur), 'idle', 'surprised'], [F(T.harimau2 + 0.35), 'idle', 'fake'], [F(T.tawa - 0.06), 'laugh', 'grin'], [F(T.ah - 0.04), 'shrug', 'smug'], [F(T.memang - 0.05), 'talk', 'smirk'], [F(T.suka), 'shrug', 'grin'], [F(W - 0.12), 'idle', 'happy'], [F(T.asapnya), 'idle', 'grin']],
      {seed: 2, view: 'front', dir: -1, gaze: t < T.ia ? 'cam' : t < T.menegur - 0.1 ? API : t < T.tawa ? adultF(KAI_M) : t < T.ah ? 'cam' : t < T.memang ? adultF(KAI_M) : t < W - 0.1 ? 'cam' : t < T.asapnya + 0.1 ? API : [DX + 0.2, 1.9, -1.8], held: di(T.lalu + 0.02, TARUH + 0.02) ? {R: 'terasi'} : t >= TARUH + 0.33 ? {R: 'kipas'} : undefined, talk: says(t, T.ah, T.sambal2E)});
    // light the fire, lay the skewer down, fan
    if (di(T.ia - 0.02, T.lalu - 0.1)) g.reach = {p: [API[0] + 0.2 + 0.03 * Math.sin(t * 24) * (t < NYALA ? 1 : 0), API[1] + 0.2, API[2] + 0.2], k: sm((t - T.ia) / 0.3) * (1 - sm((t - T.lalu + 0.35) / 0.2))};
    else if (di(T.lalu - 0.1, TARUH + 0.18)) { const q = sm((t - T.membakar2 + 0.1) / 0.6); const k = sm((t - T.lalu + 0.1) / 0.18) * (1 - sm((t - TARUH) / 0.16)); g.reach = {p: lewat(mix([API[0] + 0.62, 1.05, API[2] + 0.35], [API[0] + 0.3, API[1] + 0.24, API[2] + 0.22], q) as V3, k), k}; }
    else if (di(TARUH + 0.18, T.menegur + 0.1)) kipas(g, 0.2, sm((t - TARUH - 0.2) / 0.2) * (1 - sm((t - T.menegur + 0.1) / 0.18)));
    else if (t > W - 0.2) kipas(g, 0.9, sm((t - W + 0.2) / 0.2));
    // Kai Saman comes in through the curtain, warns, gives up, goes back to bed
    const M: [number, number] = [15.85, 16.85], Q = T.sambal2E + 0.3;
    if (t > M[0] - 0.4 && t < Q + 1.0) jalan('kaisaman', [[M[0] - 0.4, DX - 3.6, 1.15], [M[0], DX - 2.75, 1.05], [M[0] + 0.52, DX - 1.05, -0.02], [M[1], KAI_M[0], KAI_M[2]], [22.35, KAI_M[0], KAI_M[2]], [23.05, DX + 0.98, -0.95], [Q, DX + 0.98, -0.95], [Q + 1.0, DX + 1.9, 1.7]], [[0, 'walk', 'neutral'], [F(M[1]), 'idle', 'worried'], [F(17.15), 'geleng', 'worried'], [F(T.ini - 0.04), 'talk', 'worried'], [F(T.galuh2E + 0.1), 'idle', 'worried'], [F(T.nanti2 - 0.04), 'point', 'worried'], [F(T.harimau2 + 0.6), 'talk', 'worried'], [F(T.datangE + 0.1), 'cross', 'angry'], [F(22.35), 'walk', 'angry'], [F(23.05), 'cross', 'angry'], [F(T.kai2E + 0.35), 'facepalm', 'tired'], [F(T.sambal2E - 0.6), 'geleng', 'tired'], [F(Q), 'walk', 'tired']],
      {seed: 6, view: 'front', pace: 2.1, aim: di(T.nanti2 - 0.1, T.harimau2 + 0.6), gaze: di(T.nanti2 - 0.04, T.harimau2 + 0.6) ? [DX + JDX, 1.1, RZ0] : t < Q ? kidF(GALUH_M) : undefined, talk: says(t, T.ini, T.datangE)});
    if (t > TARUH) fx.asap.push({P: ASAP_D, k: 0.35 + 0.65 * sm((t - W) / 1.2), n: t < W ? 9 : 9, T: 120, s0: 0.1, s1: 0.62, o: 0.62, sampai: 1});
    if (t > W + 0.4) fx.asap.push({P: ASAP_D.map(([x, y, z], i) => [x + 0.08 * (i % 2 ? 1 : -1), y + 0.12, z + 0.14] as V3), k: sm((t - W - 0.4) / 1.0), n: 8, T: 105, s0: 0.12, s1: 0.7, o: 0.55});
    bal(T.ingin - 0.02, T.sambalE + 0.3, [GALUH_M[0] + 0.5, 1.42, GALUH_M[2] - 0.2], 'sambal', 0.72, false); bal(T.harimau2 - 0.05, T.datangE + 0.32, [KAI_M[0] + 0.62, 1.72, KAI_M[2] - 0.35], 'harimau', 0.78, false); bal(T.memang + 0.35, T.sambal2E + 0.5, [GALUH_M[0] + 0.5, 1.42, GALUH_M[2] - 0.2], 'pedas', 0.78, false);
  } else if (sh === 'tetangga') {
    // ================= next door: the smoke arrives =================
    fx.pintu = 1; const E = T.rumah - 0.15, L: V3 = KUCING_L;
    fx.asap.push({P: JALUR, k: 1, n: 16, T: 130, s0: 0.3, s1: 0.62, o: 0.6, sampai: cl(0.35 + (t - 30.5) * 0.5)}, {P: JALUR.map(([x, y, z], i) => [x + 0.3, y + 0.28 * (i % 2 ? 1 : -1), z + 0.2] as V3), k: 0.8, n: 12, T: 150, s0: 0.26, s1: 0.5, o: 0.5, sampai: cl(0.3 + (t - 30.5) * 0.5)});
    for (let i = 0; i < 3; i++) { const k = k01(31.1 + i * 0.35, 32.9 + i * 0.35), q = mix(JALUR[2], JALUR[4], k); fx.bau.push({p: [q[0] - 0.3 * i, q[1] + 0.46 + 0.14 * (i - 1) + 0.06 * Math.sin(t * 5 + i), q[2] + 0.3], k: sm(k / 0.15) * (1 - sm((k - 0.8) / 0.2)), rz: 0.08 * Math.sin(t * 4 + i * 2)}); }
    add('amangudin', [JCX + 0.02, 0, ZF - WT - 0.3], [[0, 'yawn', 'yawn'], [F(E - 0.45), 'idle', 'surprised'], [F(E - 0.12), 'tahanTawa', 'perih']], {seed: 4, view: 'front', dir: 1, gaze: t < E - 0.45 ? undefined : 'cam'});
    add('acilmina', [PCX, 0, ZF - 0.36], [[0, 'idle', 'closed'], [F(E - 0.3), 'idle', 'surprised'], [F(E + 0.1), 'tahanTawa', 'worried'], [F(E + 1.5), 'geleng', 'worried']], {seed: 7, view: 'front', dir: 1, gaze: t < E ? 'cam' : [-3, 1.4, 0.4]});
    const S0 = E + 0.55, S1 = E + 1.45; if (t < S0) fx.kucing = {p: L, pose: 'tidur', dir: 1, s: 0.66}; else if (t < S1) fx.kucing = {p: L, pose: 'endus', dir: -1, s: 0.66, sq: 0.1 * Math.exp(-(t - S0) * 9)}; else fx.kucing = {p: [L[0] - 1.35 * (t - S1), 0, L[2] + 0.1 * sm(t - S1)], pose: 'jalan', dir: -1, s: 0.66};
    fx.hati.push({p: [L[0] - 0.32, 0.55, L[2] + 0.05], k: k01(S0 + 0.2, S0 + 1.1)}, {p: [L[0] - 0.1, 0.62, L[2] + 0.05], k: k01(S0 + 0.45, S0 + 1.35)}); KUC = [L[0], 0.24, L[2]]; if (t > S1) KUC = [fx.kucing.p[0], 0.24, L[2]];
  } else if (sh === 'dapur') {
    // ================= the kitchen again, one take =================
    fx.cahaya = 0.55 + 0.45 * sm(k01(T.terdengar, T.luarE + 0.4)); fx.bara = true; fx.terasi = true; const PADAM = T.sendirianE - 0.1; fx.api = (0.8 + 0.25 * Math.sin(Math.PI * k01(T.api - 0.1, T.api + 0.9))) * (1 - sm(k01(PADAM, PADAM + 0.5)));
    fx.asap.push({P: ASAP_D, k: 0.55 * (1 - 0.6 * sm(k01(T.tiba, T.grr1))) * (1 - 0.6 * sm(k01(PADAM, PADAM + 1))), n: 9, T: 120, s0: 0.1, s1: 0.55, o: 0.55});
    // ---- Galuh ----
    const L0 = T.grr1 + 0.55, L1 = L0 + 0.95, N0 = 56.1, N1 = 56.9, D0 = T.tapi2 + 0.05, D1 = D0 + 0.6, G2: V3 = [KAI_N[0] + 0.52, 0, KAI_N[2] + 0.14];
    const g = jalan('galuh', [[0, GALUH_M[0], GALUH_M[2]], [L0, GALUH_M[0], GALUH_M[2]], [L0 + 0.5, DX + 0.5, 0.35], [L1, GALUH_T[0], GALUH_T[2]], [N0, GALUH_T[0], GALUH_T[2]], [N1, GALUH_N[0], GALUH_N[2]], [D0, GALUH_N[0], GALUH_N[2]], [D1, G2[0], G2[2]]],
      [[0, 'idle', 'happy'], [F(T.tiba + 0.05), 'idle', 'surprised'], [F(T.terdengar - 0.05), 'lookSide', 'worried'], [F(T.grr1 + 0.05), 'lompat', 'shock'], [F(L0), 'lariPanik', 'panik'], [F(L1), 'gemetar', 'shock'], [F(T.gasp - 0.02), 'ears', 'shock'], [F(T.besar), 'lompat', 'shock'], [F(T.muncul + 0.1), 'gemetar', 'shock'], [F(T.tolong - 0.08), 'kepak', 'panik'], [F(T.harimaunya), 'point', 'panik'], [F(T.dia - 0.04), 'kepak', 'panik'], [F(T.akuE + 0.1), 'gemetarPeluk', 'panik'], [F(BUKA[1] + 0.1), 'gemetarPeluk', 'worried'], [F(T.meong + 0.3), 'idle', 'surprised'], [F(T.dapurE - 0.1), 'idle', 'fake'], [F(N0), 'walk', 'surprised'], [F(N1), 'idle', 'surprised'], [F(T.itu + 0.6), 'garuk', 'fake'], [F(T.dia2 + 0.35), 'laugh', 'grin'], [F(T.sebetulnya - 0.05), 'idle', 'happy'], [F(T.tapi - 0.02), 'idle', 'surprised'], [F(T.sedang), 'idle', 'worried'], [F(T.ibadahE - 0.3), 'slump', 'sad'], [F(T.api), 'idle', 'surprised'], [F(T.anak - 0.05), 'garuk', 'fake'], [F(T.sendirianE + 0.15), 'idle', 'happy'], [F(D0), 'walk', 'happy'], [F(D1), 'idle', 'happy'], [F(T.itu4 - 0.05), 'proud', 'grin']],
      {seed: 2, view: 'front', dir: di(0, L0) ? -1 : 1, pace: 2.7, sweat: di(T.grr1, T.dapurE), aim: di(T.harimaunya - 0.05, T.dia - 0.04), held: t < L0 + 0.02 ? {R: 'kipas'} : undefined, jongkok: 0.75 * sm(k01(T.akuE + 0.1, T.akuE + 0.35)) * (1 - sm(k01(T.meong + 0.2, T.meong + 0.5))) || undefined,
        gaze: t < T.tiba + 0.05 ? API : t < L0 ? [DX + PDX + 0.6, 1.1, RZ0] : t < L1 ? undefined : t < T.gasp ? [DX + PDX, 1, RZ0] : t < T.bayangan ? 'cam' : t < T.muncul ? [DX + 2.9, 1.7, 0.2] : t < T.harimaunya ? 'cam' : t < T.dia ? [DX + 2.9, 1.3, 0.2] : t < T.akuE + 0.2 ? 'cam' : t < T.dapurE ? [DX + PDX, 0.6, RZ0] : t < N0 ? KUC : t < T.itu + 0.5 ? KUC : t < T.dia2 ? 'cam' : t < T.sebetulnya ? KUC : t < T.api ? adultF(KAI_N) : t < T.tidak2 ? API : t < T.mungkin ? adultF(KAI_N) : 'cam', talk: says(t, T.tolong, T.akuE)});
    if (t < T.tiba + 0.2) kipas(g, 0.5, 1 - sm((t - T.tiba + 0.02) / 0.16));
    // ---- Kai Saman ----
    if (t > 48.25) {
      const A0 = 48.3, A1 = 50.25, R0 = T.meongE + 0.15;
      const q = jalan('kaisaman', [[A0, DX - 3.6, 1.2], [A0 + 0.4, DX - 2.7, 1.12], [A0 + 1.25, DX - 1.3, -0.15], [A1, KAI_P[0], KAI_P[2]], [56.2, KAI_P[0], KAI_P[2]], [56.8, KAI_N[0], KAI_N[2]]],
        [[0, 'walk', 'surprised'], [F(A1), 'idle', 'surprised'], [F(BUKA[1] + 0.05), 'idle', 'surprised'], [F(T.meong + 0.1), 'idle', 'grin'], [F(R0), 'idle', 'happy'], [F(T.tawa2 - 0.06), 'laugh', 'grin'], [F(56.2), 'walk', 'grin'], [F(56.8), 'idle', 'grin'], [F(T.itu - 0.05), 'point', 'grin'], [F(T.dia2 - 0.05), 'talk', 'happy'], [F(T.terasimuE - 0.35), 'laugh', 'grin'], [F(T.sebetulnya - 0.04), 'talk', 'happy'], [F(T.tidak), 'geleng', 'happy'], [F(T.jadi3E - 0.4), 'shrug', 'smirk'], [F(T.tapi - 0.03), 'talk', 'worried'], [F(T.sedang), 'give', 'worried'], [F(T.atau), 'talk', 'neutral'], [F(T.dan2), 'idle', 'neutral'], [F(T.api - 0.1), 'point', 'worried'], [F(T.tidak2), 'geleng', 'worried'], [F(T.anak + 0.2), 'talk', 'worried'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi2 - 0.03), 'talk', 'happy'], [F(T.tetangga3E + 0.1), 'elusKepala', 'happy']],
        {seed: 6, view: di(A1, R0) ? 'back' : 'front', dir: di(A1, R0) ? 1 : undefined, pace: 2.3, aim: di(T.itu - 0.05, T.dia2) || di(T.api - 0.1, T.tidak2), gaze: t < T.tawa2 ? KUC : t < T.itu - 0.05 ? 'cam' : t < T.dia2 ? KUC : t < T.sebetulnya ? kidF(GALUH_N) : t < T.tapi ? kidF(GALUH_N) : t < T.api - 0.1 ? kidF(GALUH_N) : t < T.tidak2 ? API : t < T.mungkin ? kidF(GALUH_N) : t < T.menjaga ? 'cam' : kidF(G2), talk: says(t, T.itu, T.sendirianE)});
      if (di(A1, R0)) q.reach = undefined;
    }
    // ---- the door, the cat, the shadow ----
    fx.pintu = sm(k01(BUKA[0], BUKA[1])); const S0: V3 = [AMBANG[0], AMBANG[1], AMBANG[2]], LUAR: V3 = [S0[0] + 0.1, -0.35, RZ0 - 0.75];
    if (t > NAIK[0] - 0.3) { const naik = sm(k01(NAIK[0] - 0.25, NAIK[0] + 0.05)), meong = t >= T.meong - 0.3;
      const aum = meong ? 3 : di(T.muncul, T.muncul + 0.22) || di(T.dia, T.tolong) ? 1 : di(T.muncul + 0.22, T.dindingE + 0.1) ? 2 : t > T.dia ? Math.floor((t - T.dia) * 5.5) % 2 + 1 : t > T.dindingE ? Math.floor(t * 1.7) % 2 : 0;
      if (t < TURUN[0]) fx.kucing = {p: mix([S0[0] + 0.05, S0[1] - 0.5, S0[2] - 0.15], S0, naik), pose: meong ? 'meong' : 'geram', dir: meong ? 1 : -1, s: meong ? 0.52 : 0.6, v: meong ? 0 : aum, bayang: false, sq: meong ? 0.14 * Math.exp(-(t - T.meong + 0.3) * 9) : 0};
      else if (t < TURUN[1]) fx.kucing = {p: loncat(t, TURUN, S0, LUAR, 0.22), pose: 'jalan', dir: -1, s: 0.56, bayang: false};
      // the shadow: grows up the wall as the cat walks into the lantern light, shrinks to the cat's own shape when it turns round, slides off with it
      const k = sm(k01(NAIK[0], NAIK[1])), off = sm(k01(TURUN[0] - 0.02, TURUN[1] - 0.06)), jalanB = 0.05 * Math.sin(t * 1.9);
      fx.bayang = {k: 0.92 * sm(k * 2) * (1 - off), s: meong ? 1.45 : 1.55 + 0.75 * k + 0.12 * sm(k01(T.dia, T.akuE)), z: 0.12 + jalanB * (meong ? 0.2 : 1), y: 0.3 - 0.9 * (1 - k) - 0.7 * off, v: aum, goyang: meong ? 0 : 0.016 * Math.sin(t * 5.2)}; }
    const W: V3[] = [[DX + PDX + 0.25, 0, RZ0 - 0.85], [DX + PDX + 0.02, 0, RZ0 + 0.1], [DX + PDX - 0.12, 0, -1.45], KUCING_N], wk = [MASUK[0], MASUK[0] + 0.5, MASUK[0] + 1.0, MASUK[1]];
    if (di(MASUK[0], MASUK[1])) { let i = 0; while (i < 2 && t > wk[i + 1]) i++; const u = (t - wk[i]) / (wk[i + 1] - wk[i]); fx.kucing = {p: mix(W[i], W[i + 1], u), pose: 'jalan', dir: -1, s: 0.62}; }
    else if (t >= MASUK[1]) { const lihat = di(T.itu + 0.1, T.dia2 + 0.1) || t > T.mungkin; fx.kucing = {p: KUCING_N, pose: di(T.dia2 + 0.1, T.terasimuE + 0.3) || di(T.bau, T.memanggil) ? 'endus' : 'duduk', dir: lihat ? 1 : -1, s: 0.62}; }
    KUC = fx.kucing ? [fx.kucing.p[0], fx.kucing.p[1] + 0.24, fx.kucing.p[2]] : [S0[0], S0[1] + 0.24, S0[2]]; if (di(TURUN[0], MASUK[0])) KUC = mix([S0[0], S0[1] + 0.24, S0[2]], [W[0][0], 0.24, W[0][2]], k01(TURUN[0], MASUK[0]));
    fx.hati.push({p: [KUCING_N[0] - 0.3, 0.5, KUCING_N[2] + 0.04], k: k01(T.dia2 + 0.3, T.dia2 + 1.3)}, {p: [KUCING_N[0] - 0.08, 0.56, KUCING_N[2] + 0.04], k: k01(T.dia2 + 0.7, T.dia2 + 1.7)});
    // ---- words, thoughts ----
    kata(T.grr1 - 0.02, T.grr1 + 1.5, DP(PDX + 0.1, 1.38, RZ0 + 0.2), 'GRRRR!', '#ff8a2e', 1.0, 1, 0.06); kata(T.grr2 - 0.02, T.gasp - 0.1, DP(JDX - 0.15, 1.22, RZ0 + 0.2), 'GRRRR!', '#ff5a2e', 1.25, 1.6, -0.05); kata(T.meong + 0.12, T.meong + 1.15, [S0[0] - 0.1, 1.98, RZ0 + 0.14], 'MEONG!', '#ffe23a', 0.86, 0, 0.08);
    const BK: V3 = [KAI_N[0] + 0.62, 1.74, KAI_N[2] - 0.35]; bal(T.memanggil - 0.02, T.jadi3E + 0.35, BK, 'coret', 0.76, false); bal(T.mengganggu + 0.2, T.istirahatE + 0.24, BK, 'istirahat', 0.86, false); bal(T.istirahatE + 0.26, T.ibadahE + 0.45, BK, 'ibadah', 0.86, false); bal(T.menjaga, T.pentingE + 0.3, [KAI_N[0] + 0.72, 1.62, KAI_N[2] - 0.3], 'tetangga', 0.8, false);
  } else if (sh === 'siang') {
    // ================= from then on: at noon, together =================
    fx.pintu = 1; fx.santap = true; fx.bara = true; fx.terasi = true; fx.api = 0.8; fx.asap.push({P: ASAP_D, k: 0.6, n: 8, T: 120, s0: 0.09, s1: 0.42, o: 0.5});
    const TK = T.harimaunya3 - 0.1, g = add('galuh', GALUH_S, [[0, 'idle', 'happy'], [F(T.siang), 'idle', 'grin'], [F(T.ditemani), 'idle', 'happy'], [F(TK), 'idle', 'surprised'], [F(DATANG[0] + 0.7), 'idle', 'grin'], [F(LETAK + 0.15), 'laugh', 'grin']], {seed: 2, view: 'front', dir: -1, held: {R: 'kipas'}, gaze: t < T.siang ? API : t < T.ditemani ? 'cam' : t < TK ? adultF(KAI_S) : t < LETAK + 0.3 ? KUC : 'cam'}); if (t < TK) kipas(g, 0.4, 1 - sm((t - TK + 0.2) / 0.2));
    add('kaisaman', KAI_S, [[0, 'idle', 'happy'], [F(T.ditemani - 0.1), 'idle', 'grin'], [F(T.dan3 - 0.1), 'idle', 'happy'], [F(TK + 0.1), 'idle', 'surprised'], [F(DATANG[0] + 0.8), 'point', 'grin'], [F(LETAK + 0.2), 'idle', 'grin']], {seed: 6, view: 'front', aim: t > DATANG[0] + 0.7 && t < LETAK + 0.2, reach: t < TK ? {p: [API[0] - 0.2 + 0.02 * Math.sin(t * 5), API[1] + 0.3, API[2] + 0.2], k: 1 - sm((t - TK + 0.25) / 0.2)} : undefined, gaze: t < T.ditemani - 0.1 ? API : t < T.dan3 ? kidF(GALUH_S) : t < LETAK + 0.4 ? KUC : 'cam'});
    const W: V3[] = [[DX + PDX + 0.2, 0, RZ0 - 0.7], [DX + PDX + 0.15, 0, RZ0 + 0.15], [DX + 0.22, 0, -1.1], [DX + 0.14, 0, -0.2], KUCING_S], N = W.length - 1;
    if (di(DATANG[0], DATANG[1])) { const u = k01(DATANG[0], DATANG[1]) * N, i = Math.min(N - 1, Math.floor(u)); fx.kucing = {p: mix(W[i], W[i + 1], u - i), pose: 'bawa', dir: i === N - 1 ? 1 : 1, s: 0.66}; }
    else if (t >= DATANG[1]) fx.kucing = {p: KUCING_S, pose: t < LETAK ? 'bawa' : 'duduk', dir: 1, s: 0.66}; if (t >= LETAK) { fx.piring = [KUCING_S[0] + 0.33, KUCING_S[1], KUCING_S[2] + 0.12]; fx.hati.push({p: [KUCING_S[0] + 0.05, 0.6, KUCING_S[2] + 0.05], k: k01(LETAK + 0.4, LETAK + 1.5)}); }
    KUC = fx.kucing ? [fx.kucing.p[0], fx.kucing.p[1] + 0.24, fx.kucing.p[2]] : [W[0][0], 0.24, W[0][2]];
  }
  void LX; void GX; return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
