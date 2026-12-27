// STAGE - "Jangan Duduk di Tangga Rumah, Nanti Malaikat Tidak Bisa Lewat". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia: a boy on the stairs, the elder warns, a soft light stops at the foot of the stairs) -> sore (one take: Becce eats corn on the
// stairs; Nenek Sitti warns and leaves; the breeze; she falls asleep; dusk, the lamp comes on; a bright winged shape at the foot of the stairs; "Kwaaak!"; Nenek's goose; the lesson)
// -> akhir (a bright morning: Becce on the landing's edge, the goose on the stairs, nobody dares to pass).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {HX, F0, TREAD, DUDUK, MINGGIR, N_TEGUR, N_LAMPU, N_CERITA, B_CERITA, LAMPU, LAMPU_H, G0, G1, G2, G_MAKAN, G_DUDUK, TERAS, N_AKHIR, D_AKHIR, L_ANAK, L_TETUA, L_CAHAYA, stairY, type V3} from './tanggaData';
import {T, GELAP, MUNCUL, BUKA, NAIK, TERANG, SAMBAR} from './waktu';
import type {AngsaP, BalonK} from './tanggaKit';
export {TOTAL, shotAt};

export type TanggaFx = {lampu: number; halo: {dt?: boolean; id: string; p: V3; k: number; s?: number; rays?: number; ro?: number; back?: number}[]; angsa: AngsaP | null; jagung: {p: V3; rz?: number; s?: number} | null; biji: {p: V3; T?: number; n?: number; h?: number} | null; angin: {p: V3; k: number} | null; bulu: {p: V3; k: number; n?: number}[];
  kata: {p: V3; t: string; c: string; k: number; s: number; getar?: number; rz?: number}[]; hati: {p: V3; k: number}[]; kilau: {p: V3; k: number}[]; balon: {p: V3; kind: BalonK; k: number; s?: number; right?: boolean} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: TanggaFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const arc = (a: V3, b: V3, k: number, h: number): V3 => { const q = mix(a, b, k); q[1] += h * 4 * k * (1 - k); return q; };
type Act = Parameters<typeof seq>[1];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.8, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.2, p[2]];
const jejak = (K: [number, number, number][], f: number): [number, number] => { if (f <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [a, x0, z0] = K[i - 1], [b, x1, z1] = K[i], u = (f - a) / (b - a), e = 0.55 * u + 0.45 * sm(u); return [x0 + (x1 - x0) * e, z0 + (z1 - z0) * e]; } const k = K[K.length - 1]; return [k[1], k[2]]; };
let ANG: V3 = [...G0]; export const angsaNow = () => ANG;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: TanggaFx = {lampu: 0, halo: [], angsa: null, jagung: null, biji: null, angin: null, bulu: [], kata: [], hati: [], kilau: [], balon: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => { P.push({who: who as any, p, ...seq(f, list), ...o}); return P[P.length - 1]; };
  /** on a path of [seconds, x, z] keys on the ground; a long step across = side view in the walking direction, a long step away = back view, short steps keep facing the camera */
  const jalan = (who: string, keys: [number, number, number][], list: Act, o: Partial<PersonP> = {}) => { const [x, z] = jejak(keys.map(([s, a, b]) => [F(s), a, b]), f); let w: Partial<PersonP> = o; for (let i = 1; i < keys.length; i++) if (f >= F(keys[i - 1][0]) && f < F(keys[i][0])) { const dx = keys[i][1] - keys[i - 1][1], dz = keys[i][2] - keys[i - 1][2]; if (Math.abs(dx) >= 0.55 && Math.abs(dx) >= Math.abs(dz) * 0.8) w = {...o, view: 'side', dir: Math.sign(dx) as 1 | -1, gaze: undefined}; else if (dz <= -0.6) w = {...o, view: 'back', dir: 1, gaze: undefined}; } return add(who, [x, 0, z], list, w); };
  const k01 = (a: number, b: number) => cl((t - a) / (b - a)), di = (a: number, b: number) => t >= a && t < b;
  const bal = (a: number, b: number, p: V3, kind: BalonK, s = 0.92, right = false) => { const k = k01(a, b); if (k > 0 && k < 1) fx.balon = {p, kind, k, s, right}; };
  const kata = (a: number, b: number, p: V3, tx: string, c: string, s: number, getar = 0, rz = 0) => { const k = k01(a, b); if (k > 0 && k < 1) fx.kata.push({p, t: tx, c, k, s, getar, rz}); };
  const v2 = (n: number) => Math.floor(f / n) % 2;

  if (sh === 'thumb') {
    // the pantangan at its peak: Becce sits in the middle of the stairs, and a bright winged shape has come to the foot of them
    add('becce', [DUDUK[0] + 0.16, DUDUK[1], DUDUK[2]], [[-20, 'gemetar', 'shock']], {sit: true, view: 'front', dir: 1, gaze: 'cam', sweat: true, seed: 2, held: {R: 'jagungG'}});
    const g: V3 = [HX - 0.7, 0.0, 2.98]; fx.angsa = {p: g, pose: 'depan', buka: 1, sinar: true, s: 1.02, ro: 2}; fx.halo.push({dt: true, id: 't', p: [g[0], 0.68, g[2]], k: 1, s: 2.7, rays: 1.5, back: 1.15}); fx.lampu = 0;
  } else if (sh === 'legenda') {
    // ================= long ago (sepia): what the old people say =================
    extra.push('sepia'); const M0 = T.malaikat - 0.5, M1 = T.tidak;
    add('anakbugis', L_ANAK, [[-20, 'idle', 'happy'], [F(T.jangan + 0.1), 'idle', 'surprised'], [F(T.rumahE + 0.1), 'shrug', 'fake'], [F(M0 + 0.35), 'idle', 'surprised'], [F(T.tidak + 0.3), 'garuk', 'worried']], {sit: true, seed: 3, view: 'front', dir: 1, gaze: t < T.jangan ? 'cam' : t < M0 + 0.2 ? adultF(L_TETUA) : [L_CAHAYA[0], 0.9, L_CAHAYA[2]]});
    add('datukbugis', L_TETUA, [[-20, 'idle', 'neutral'], [F(0.2), 'talk', 'neutral'], [F(T.jangan - 0.08), 'point', 'angry'], [F(T.rumahE - 0.1), 'geleng', 'worried'], [F(T.nanti - 0.05), 'talk', 'worried'], [F(T.malaikat), 'present', 'worried'], [F(T.tidak - 0.05), 'geleng', 'worried']], {seed: 6, view: 'front', aim: di(T.jangan - 0.1, T.rumahE - 0.1) || di(T.malaikat - 0.05, T.tidak - 0.05), gaze: t < T.jangan - 0.1 ? 'cam' : t < M0 + 0.3 ? kidF(L_ANAK) : [L_CAHAYA[0], 0.9, L_CAHAYA[2]], talk: says(t, 0, T.lewatE)});
    const u = sm(k01(M0, M1)), back = 0.16 * Math.sin(Math.PI * 2 * k01(M1, T.lewatE)) * (t > M1 ? 1 : 0), p: V3 = [L_CAHAYA[0] - 1.5 * (1 - u) - Math.abs(back), L_CAHAYA[1] + 0.5 * (1 - u) + 0.03 * Math.sin(t * 4), L_CAHAYA[2] + 0.5 * (1 - u)]; if (u > 0) fx.halo.push({id: 'c', p, k: sm(k01(M0, M0 + 0.4)) * (1 - 0.25 * sm(k01(T.lewatE - 0.3, T.lewatE + 0.2))), s: 1.55, rays: 1.5});
  } else if (sh === 'sore') {
    // ================= that afternoon, one take =================
    const lampu = sm(k01(T.hari + 0.3, T.hari + 0.55)); fx.lampu = lampu;
    // ---- Nenek Sitti: comes along the house, warns, gives up, goes; laughs by the lamp; tells ----
    const N0 = 13.5, N1 = 14.95, N2 = T.becce3 - 0.1, L0 = TERANG + 0.05, L1 = L0 + 1.1, S0 = T.jagungmuE + 0.15, S1 = S0 + 1.5;
    if (di(N0, N2 + 2.6) || t >= L0) { const awal = t < L0, tj = di(T.jangan2 + 0.1, T.becce2E) || di(T.itu4 - 0.08, T.dia - 0.05) || di(T.duduklah - 0.05, T.terasE + 0.25);
      const keys: [number, number, number][] = awal ? [[N0, HX - 3.6, 4.1], [N1, N_TEGUR[0], N_TEGUR[2]], [N2, N_TEGUR[0], N_TEGUR[2]], [N2 + 2.4, HX - 4.4, 4.2]] : [[L0, HX - 3.9, 4.95], [L0 + 0.62, HX - 2.3, 4.85], [L1, N_LAMPU[0], N_LAMPU[2]], [S0, N_LAMPU[0], N_LAMPU[2]], [S0 + 0.6, HX - 1.75, 3.95], [S1, N_CERITA[0], N_CERITA[2]], [99, N_CERITA[0], N_CERITA[2]]];
      const g: V3 = [HX - 0.2, 0.75, 3.1]; jalan('neneksitti', keys,
        [[0, 'walk', 'neutral'], [F(N1), 'idle', 'surprised'], [F(T.menegur + 0.1), 'geleng', 'worried'], [F(T.jangan2 - 0.05), 'talk', 'worried'], [F(T.jangan2 + 0.12), 'point', 'worried'], [F(T.becce2E), 'talk', 'worried'], [F(T.malaikat2 - 0.05), 'present', 'worried'], [F(T.tidak2 - 0.05), 'geleng', 'worried'], [F(T.lewat2E + 0.1), 'cross', 'worried'], [F(T.malaikat3), 'cross', 'surprised'], [F(T.lewat3 + 0.2), 'facepalm', 'tired'], [F(T.sajaE + 0.15), 'geleng', 'tired'], [F(N2), 'walk', 'tired'],
          [F(L0), 'walk', 'grin'], [F(L1), 'laugh', 'grin'], [F(T.itu3 - 0.05), 'geleng', 'grin'], [F(T.becce5E), 'talk', 'grin'], [F(T.itu4 - 0.08), 'point', 'grin'], [F(T.dia - 0.05), 'laugh', 'grin'], [F(S0), 'walk', 'happy'], [F(S1), 'idle', 'happy'], [F(T.tangga6 - 0.05), 'talk', 'happy'], [F(T.tempat), 'present', 'happy'], [F(T.kalau - 0.05), 'talk', 'worried'], [F(T.tersandung - 0.1), 'shrug', 'worried'], [F(T.dan - 0.05), 'talk', 'worried'], [F(T.jatuh), 'geleng', 'worried'], [F(T.jadi - 0.05), 'talk', 'happy'], [F(T.duduklah - 0.05), 'point', 'happy'], [F(T.terasE + 0.25), 'idle', 'happy'], [F(T.mungkin - 0.05), 'shrug', 'smirk'], [F(T.tapi - 0.05), 'talk', 'happy'], [F(T.menghalangi), 'present', 'happy'], [F(T.itu7 - 0.05), 'elusKepala', 'happy']],
        {seed: 6, view: 'front', dir: 1, pace: 1.9, aim: tj || di(T.tempat, T.kalau) || di(T.malaikat2, T.tidak2), pointUp: di(T.duduklah - 0.05, T.terasE + 0.25), gaze: t < T.malaikat3 ? kidF(DUDUK) : t < T.lewat3 ? kidF(DUDUK) : t < N2 ? 'cam' : t < T.tertawa ? g : t < T.itu3 ? 'cam' : t < T.itu4 - 0.08 ? kidF(MINGGIR) : t < T.dia ? g : t < S0 ? 'cam' : t < T.tempat ? kidF(B_CERITA) : t < T.kalau ? [HX, 0.9, 2.2] : t < T.duduklah - 0.05 ? kidF(B_CERITA) : t < T.terasE + 0.25 ? [HX + 0.8, 1.5, 1.2] : t < T.tapi ? 'cam' : kidF(B_CERITA),
          talk: says(t, T.jangan2, T.lewat2E) || says(t, T.itu3, T.pentingE)});
      const q = P[P.length - 1]; if (t > T.itu7 - 0.05) q.reach = {p: [B_CERITA[0] - 0.14, 0.86, B_CERITA[2] + 0.1], k: sm(k01(T.itu7 - 0.05, T.itu7 + 0.3))}; }
    // ---- Becce ----
    const J0 = T.pindah - 0.05, J1 = J0 + 0.5, TR0 = SAMBAR[1] + 1.25, TR1 = TR0 + 1.0, punya = t < SAMBAR[0] + 0.12, tidur = di(T.tertidur, T.terbangun), makanJ = t < T.nenek - 0.1 || di(T.tetap + 0.35, T.angin - 0.1);
    let p: V3 = [...DUDUK], sit = true; if (t >= J0) { p = arc(DUDUK, MINGGIR, sm(k01(J0, J1)), 0.12); sit = t < J0 + 0.14; } if (t >= TR0) { const u = k01(TR0, TR1), a = MINGGIR, z = a[2] + (B_CERITA[2] - a[2]) * u; p = [a[0] + (B_CERITA[0] - a[0]) * sm(u), stairY(HX, z) + 0.035 * Math.abs(Math.sin(u * Math.PI * 4)), z]; }
    const GF: V3 = [ANG[0], ANG[1], ANG[2]];
    const g = add('becce', p, [[0, 'gigitJ', 'happy'], [F(T.nenek - 0.1), 'idle', 'surprised'], [F(T.nanti2), 'idle', 'fake'], [F(T.tawa), 'laugh', 'grin'], [F(T.malaikat3 - 0.04), 'talk', 'smirk'], [F(T.lewat3 - 0.05), 'point', 'grin'], [F(T.sajaE + 0.1), 'proud', 'smug'], [F(T.tetap + 0.35), 'gigitJ', 'happy'], [F(T.angin - 0.1), 'idle', 'happy'], [F(T.sejuk), 'idle', 'closed'], [F(T.lama - 0.05), 'yawn', 'yawn'], [F(T.ia2), 'idle', 'tired'], [F(T.tertidur), 'dekap', 'closed'], [F(T.terbangun), 'dekap', 'tired'], [F(T.terbangunE), 'kucek', 'tired'], [F(T.gasp - 0.05), 'ears', 'shock'], [F(T.bawah), 'gemetar', 'shock'], [F(T.sayapnya + 0.1), 'gemetar', 'panik'], [F(T.ma - 0.05), 'gemetarPeluk', 'worried'], [F(T.malaikat4E - 0.2), 'gemetarPeluk', 'shock'], [F(T.maaf - 0.04), 'doa', 'panik'], [F(T.aku - 0.05), 'talk', 'panik'], [F(J0), 'lompat', 'panik'], [F(T.silakan - 0.05), 'present', 'fake'], [F(T.lewat4E + 0.25), 'gemetarPeluk', 'worried'], [F(T.naik), 'gemetarPeluk', 'shock'], [F(T.lalu), 'gemetarPeluk', 'perih'], [F(TERANG), 'ears', 'shock'], [F(TERANG + 0.6), 'idle', 'surprised'], [F(T.itu3), 'idle', 'fake'], [F(T.itu4), 'idle', 'surprised'], [F(T.dia - 0.4), 'gemetarPeluk', 'surprised'], [F(SAMBAR[0]), 'lookHand', 'shock'], [F(TR0), 'walk', 'fake'], [F(TR1), 'idle', 'fake'], [F(T.tempat), 'idle', 'surprised'], [F(T.kalau), 'idle', 'neutral'], [F(T.tersandung), 'idle', 'worried'], [F(T.jatuh - 0.1), 'rub', 'perih'], [F(T.jadi), 'idle', 'surprised'], [F(T.duduklah + 0.1), 'cheer', 'grin'], [F(T.terasE + 0.3), 'idle', 'happy'], [F(T.mungkin), 'garuk', 'fake'], [F(T.tapi), 'idle', 'happy'], [F(T.menghalangi), 'present', 'grin'], [F(T.itu7), 'idle', 'happy']],
      {sit, view: 'front', dir: 1, seed: 2, pace: 2.2, sweat: di(T.gasp, T.itu4), held: punya ? {R: t < T.tetap ? 'jagung' : tidur || di(T.terbangun, T.terbangunE) || di(T.ma - 0.05, T.maaf) || di(T.lewat4E + 0.25, TERANG) || t > T.dia - 0.4 ? 'jagungD' : 'jagungG'} : undefined, aim: di(T.menghalangi, T.itu7), pointUp: di(T.lewat3 - 0.1, T.sajaE + 0.15),
        gaze: t < T.nenek - 0.1 ? (t < T.ia ? 'cam' : undefined) : t < T.tawa ? adultF(N_TEGUR) : t < T.punya ? 'cam' : t < T.lewat3 ? adultF(N_TEGUR) : t < T.sajaE ? [HX + 0.6, 3.2, 3.2] : t < T.tetap ? adultF(N_TEGUR) : t < T.angin ? undefined : t < T.lama ? [HX - 2, 1.6, 4] : t < T.terbangun ? undefined : t < T.gasp - 0.05 ? 'cam' : t < T.ma ? [GF[0], 0.7, GF[2]] : t < T.malaikat4E ? [GF[0], 0.8, GF[2]] : t < T.aku ? [GF[0], 0.8, GF[2]] : t < T.silakan ? 'cam' : t < T.naik ? [GF[0], 0.7, GF[2]] : t < T.lalu ? 'cam' : t < TERANG + 0.6 ? 'cam' : t < T.nenek2 ? [GF[0], 0.9, GF[2]] : t < T.itu4 ? adultF(N_LAMPU) : t < SAMBAR[1] + 0.4 ? [GF[0], 0.9, GF[2]] : t < T.tangga6 ? 'cam' : t < T.tempat ? adultF(N_CERITA) : t < T.kalau ? [HX, 0.9, 2.2] : t < T.jatuh - 0.1 ? adultF(N_CERITA) : t < T.jadi ? 'cam' : t < T.duduklah ? adultF(N_CERITA) : t < T.terasE + 0.3 ? [HX + 0.8, 1.6, 1.2] : t < T.tapi ? 'cam' : adultF(N_CERITA),
        talk: says(t, T.malaikat3, T.sajaE) || says(t, T.ma, T.lewat4E)});
    if (makanJ && t < T.nenek - 0.4) fx.biji = {p: [g.p[0] + 0.02, g.p[1] + 0.62, g.p[2] + 0.14], T: 21, n: 2, h: 0.12};
    // ---- the corn: on her lap when both hands are busy ----
    // ---- the breeze, sleep, dusk ----
    fx.angin = {p: [DUDUK[0], 0.45, DUDUK[2] + 0.45], k: k01(T.angin - 0.1, T.lama + 0.25)};
    kata(T.memeluk, T.memeluk + 1.3, [DUDUK[0] + 0.42, 1.5, 2.5], 'Zzz', '#bfe4ff', 0.42, 0, 0.12); kata(T.memeluk + 1.25, T.hari + 0.1, [DUDUK[0] + 0.5, 1.62, 2.5], 'Zzz', '#bfe4ff', 0.52, 0, -0.08); kata(T.hari + 0.05, T.becce4 - 0.15, [DUDUK[0] + 0.42, 1.52, 2.5], 'Zzz', '#bfe4ff', 0.44, 0, 0.1);
    // ---- the winged shape: comes into the light, opens its wings, steps up one tread; then the glow is gone ----
    if (t >= MUNCUL[0]) { const u = sm(k01(MUNCUL[0], MUNCUL[1])), glow = t < TERANG ? 1 : 1 - sm(k01(TERANG, TERANG + 0.22)), sinar = t < TERANG, S = 1.06; let q: V3 = mix([G0[0] - 0.95, 0, G0[2] + 0.75], G0, u), pose: PoseAx = 'depan', v = 0, buka = sm(k01(BUKA[0], BUKA[1])) * (t < T.lewat4E + 0.25 ? 1 : 1 - sm(k01(T.lewat4E + 0.25, T.lewat4E + 0.6))), dir: 1 | -1 = 1, sq = 0, rz = 0, bob = u < 1 ? 0.03 * Math.abs(Math.sin(t * 9)) : 0;
      if (di(BUKA[1], T.lewat4E)) sq = 0.02 * Math.sin(t * 3.2);
      buka *= 1 - 0.8 * sm(k01(T.maaf - 0.5, T.maaf - 0.2)) * (1 - sm(k01(T.aku + 0.2, T.aku + 0.9)));   // folded while only Becce is in the picture: no wing tip at the left edge
      const M0 = T.sosok2 - 0.1, M1 = T.naik - 0.35; if (t > M0) { q = mix(G0, G1, sm(k01(M0, M1))); if (t < M1) bob = 0.035 * Math.abs(Math.sin(t * 10)); }
      if (t > NAIK[0]) { q = arc(G1, G2, sm(k01(NAIK[0], NAIK[1])), 0.14); const j = k01(NAIK[1], NAIK[1] + 0.2); sq = 0.1 * Math.sin(Math.PI * j); buka = Math.max(buka, 0.55 * Math.sin(Math.PI * k01(NAIK[0] - 0.1, NAIK[1] + 0.35))); }
      if (t > TERANG) { pose = di(TERANG, T.kwaakE + 0.35) ? 'kwak' : 'diri'; v = v2(3); if (pose === 'kwak') sq = -0.06 * Math.abs(Math.sin(t * 16)); }
      if (di(T.itu4 - 0.05, T.nenek3E + 0.4)) { pose = 'depan'; buka = sm(k01(T.itu4 - 0.05, T.itu4 + 0.3)) * (1 - sm(k01(T.nenek3E + 0.15, T.nenek3E + 0.4))); v = di(T.angsa, T.nenek3E) ? v2(4) : 0; }
      // snatches the corn, hops down, pecks at it beside the stairs
      if (t > T.dia - 0.05 && t < SAMBAR[0]) { pose = 'diri'; } const H0 = SAMBAR[1] + 0.45, H1 = H0 + 0.45, H2 = H1 + 0.7; if (t >= SAMBAR[0]) { const k = Math.sin(Math.PI * k01(SAMBAR[0], SAMBAR[1])); pose = k01(SAMBAR[0], SAMBAR[1]) < 0.45 ? 'kwak' : 'bawa'; q = [G2[0] + 0.12 * k, G2[1] + 0.05 * k, G2[2]]; }
      if (t >= H0) { q = arc(G2, [HX + 0.42, 0, 3.4], sm(k01(H0, H1)), 0.1); pose = 'bawa'; } if (t >= H1) { q = mix([HX + 0.42, 0, 3.4], G_MAKAN, k01(H1, H2)); bob = t < H2 ? 0.03 * Math.abs(Math.sin(t * 11)) : 0; } if (t >= H2) { q = [...G_MAKAN]; bob = 0; dir = -1; pose = 'patuk'; v = v2(5); fx.jagung = {p: [G_MAKAN[0] - 0.42, 0.012, G_MAKAN[2] + 0.05], rz: 0.05, s: 0.4}; if (!di(T.mungkin, T.menghalangi)) fx.biji = {p: [G_MAKAN[0] - 0.4, 0.08, G_MAKAN[2] + 0.06], T: 16, n: 3, h: 0.16}; if (di(T.terasE + 0.1, T.mungkin + 0.9) || t > T.itu7) { pose = 'diri'; } }
      ANG = [q[0], q[1] + 0.5, q[2]]; fx.angsa = {p: [q[0], q[1] + bob, q[2]], pose, v, buka, sinar, s: S, dir, sq, rz, ro: 5};
      if (glow > 0) { fx.halo.push({id: 'a', p: [q[0], q[1] + 0.62, q[2]], k: glow * sm(k01(MUNCUL[0], T.ada)), s: 1.9 + 0.6 * sm(k01(BUKA[0], BUKA[1])) - 0.4 * sm(k01(T.lewat4E + 0.25, T.lewat4E + 0.6)), rays: 0.4 + 0.6 * sm(k01(BUKA[0], BUKA[1]))}); } }
    fx.bulu.push({p: [G2[0], G2[1] + 0.7, G2[2] + 0.1], k: k01(TERANG, TERANG + 1.7), n: 6});
    kata(T.maaf - 0.04, T.maafE + 0.25, [DUDUK[0] + 0.3, 1.68, 2.5], 'MAAF!', '#ffe23a', 0.72, 0.8, 0.08); kata(T.kwaak - 0.02, T.tawa2 + 0.02, [HX + 0.12, 1.8, 3.0], 'KWAAAK!', '#ffb23a', 1.12, 1.2, 0.07); kata(T.angsa - 0.02, T.nenek3E + 0.4, [G2[0], 1.72, 3.0], 'ANGSA!', '#ffe23a', 0.95, 0.3, -0.05);
    fx.hati.push({p: [G2[0] + 0.3, 1.34, 3.0], k: k01(T.dia + 0.05, T.jagungmu + 0.1)}, {p: [B_CERITA[0] - 0.02, 1.16, 3.6], k: k01(T.itu7 + 0.1, T.itu7 + 1.3)}, {p: [N_CERITA[0] + 0.1, 1.74, 3.55], k: k01(T.itu7 + 0.4, T.itu7 + 1.6)});
    fx.kilau.push({p: [DUDUK[0] - 0.16, 1.04, 2.7], k: k01(T.ia, T.ia + 1.0)}); if (t < J0 && t > T.dia) fx.kilau = [];
    // ---- thoughts ----
    const BT: V3 = [N_TEGUR[0] - 0.2, 2.12, N_TEGUR[2] - 0.2], BB: V3 = [DUDUK[0] + 0.5, 1.98, 2.3], BC: V3 = [N_CERITA[0] - 0.16, 2.16, N_CERITA[2] - 0.2];
    bal(T.malaikat2 - 0.08, T.lewat2E + 0.35, BT, 'hadang', 0.96, true); bal(T.punya - 0.05, T.sajaE + 0.5, BB, 'atas', 0.9);
    bal(T.bukan - 0.05, T.becce5E + 0.05, [N_LAMPU[0] + 0.42, 2.1, N_LAMPU[2] - 0.2], 'coret', 0.86); bal(T.tangga6 + 0.1, T.lewat5E + 0.35, BC, 'lewat', 1.0, true); bal(T.situE - 0.45, T.tersandungE + 0.12, BC, 'sandung', 1.0, true); bal(T.dan + 0.05, T.jatuhE + 0.38, BC, 'jatuh', 1.0, true); bal(T.duduklah - 0.1, T.terasE + 0.75, BC, 'teras', 1.0, true);
    void GELAP;
  } else if (sh === 'akhir') {
    // ================= from then on =================
    const dud: V3 = G_DUDUK, HS = di(T.dan3 + 0.05, T.lewat6E + 0.7), N0 = T.sekarang2 + 0.1, N1 = T.tangga7E - 0.1, MD = T.berani + 0.05;
    add('becce', TERAS, [[0, 'gigitJ', 'happy'], [F(T.teras2E - 0.2), 'idle', 'grin'], [F(T.dan2 - 0.05), 'idle', 'surprised'], [F(T.sekarang2), 'gigitJ', 'happy'], [F(T.dan3), 'laugh', 'grin']], {sit: true, view: 'front', dir: 1, seed: 2, held: {R: 'jagungG'}, gaze: t < T.teras2E - 0.3 ? undefined : t < T.dan2 ? 'cam' : t < T.dan3 ? [dud[0], 1.2, dud[2] + 0.4] : 'cam'});
    const mundur = 0.22 * sm(k01(MD, MD + 0.25)); jalan('neneksitti', [[N0 - 0.4, HX - 3.4, 4.2], [N1, N_AKHIR[0], N_AKHIR[2]], [99, N_AKHIR[0], N_AKHIR[2]]], [[0, 'walk', 'happy'], [F(N1), 'idle', 'surprised'], [F(T.dan3 + 0.1), 'geleng', 'worried'], [F(MD), 'ears', 'shock']], {seed: 6, view: 'front', dir: 1, pace: 2.0, gaze: [dud[0], 1.0, dud[2]]});
    jalan('pakdaeng', [[N1 + 0.05, HX + 3.4, 4.3], [N1 + 1.05, D_AKHIR[0], D_AKHIR[2]], [99, D_AKHIR[0], D_AKHIR[2]]], [[0, 'walk', 'happy'], [F(N1 + 1.05), 'idle', 'surprised'], [F(MD + 0.05), 'lompat', 'shock'], [F(MD + 0.6), 'gemetar', 'shock']], {seed: 9, view: 'front', dir: -1, pace: 2.0, gaze: [dud[0], 1.0, dud[2]]});
    P.forEach((q) => { if (q.who !== 'becce') q.p = [q.p[0] + (q.who === 'neneksitti' ? -mundur : mundur), q.p[1], q.p[2] + mundur * 0.6]; });
    ANG = [dud[0], dud[1] + 0.45, dud[2]]; fx.angsa = {p: dud, pose: HS ? 'desis' : 'duduk', v: HS ? v2(3) : v2(20), s: 1.0, dir: 1, ro: 5, sq: HS ? -0.03 * Math.abs(Math.sin(t * 14)) : 0};
    kata(T.berani - 0.05, T.lewat6E + 0.95, [HX - 0.02, 2.08, 2.7], 'KWAAAK!', '#ffb23a', 1.6, 1.2, -0.06);
  }
  fx.kilau = fx.kilau.filter((q) => q.k > 0 && q.k < 1); fx.hati = fx.hati.filter((q) => q.k > 0 && q.k < 1);
  P.forEach((q) => { if (Math.abs(q.p[0] - HX) < 1.1 || sh === 'legenda' && q.sit) (q as any).halo = Math.max(0, Math.min(1, (q.p[2] - 3.2) / 0.7)); });   // no glow plane cutting through the stairs
  void F0; void TREAD; void LAMPU; void LAMPU_H; return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
type PoseAx = AngsaP['pose'];
