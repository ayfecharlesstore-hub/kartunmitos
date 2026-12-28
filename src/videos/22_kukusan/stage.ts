// STAGE - "Jangan Memakai Kukusan di Kepala, Nanti Dicaplok Buaya". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): legenda (sepia, the riverbank: a boy wears a kukusan, Mbah wags her finger - "jangan memakai
// kukusan di kepala" - and a crocodile bursts out of the river with its jaws wide open: "nanti dicaplok buaya") -> dapur (that morning, the
// kitchen, one take: Bude Ratmi stirs the rice on the clay stove, Ucup comes in, eyes the kukusan on the table, puts it on, salutes: "Aku
// Raja Kukusan!"; Bude warns him; he laughs it off) -> sungai (he runs out of the kitchen door, along the path to the river, one take: the
// kukusan slips over his eyes, he gropes his way onto something hard and rough - in his head it is a crocodile, and we see it too - he
// jumps, slips, lands in the mud, "Tolong, Bude!"; Bude comes, the crocodile is gone: a log with a frog on it; she lifts the kukusan off,
// laughs, explains; he gets up) -> akhir (from then on: washing the kukusan together at the well; his crown is made of nangka leaves).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS} from './timeline';
import {UCUP_PINTU, UCUP_LARI, UCUP_TEPI, UCUP_RABA, UCUP_LOG, UCUP_LANDING, UCUP_LUMPUR, UCUP_BERDIRI, BUDE_DATANG, BUDE_TEPI, BUAYA, LEG_BOCAH, LEG_MBAH, LEG_BUAYA, LOG, LOG_TOP, MUD,
  BUDE_MASAK, UCUP_MEJA, UCUP_TENGAH, KUKUSAN_MEJA, PANCI, K, UCUP_CUCI, BUDE_CUCI, TUB} from './kukusanData';
export {TOTAL, shotAt};

export type KukusanFx = {meja: boolean; buaya: {p: V3; jaw: number; k: number; s: number; rz: number} | null; batang: boolean; kepul: {p: V3; k: number; s: number}[]; kodok: number; ciprat: number; ring: number; duduk: boolean;
  burst: {p: V3; k: number; word: string; s: number} | null; balon: {p: V3; kind: 'rambut' | 'sungai'; k: number} | null; bak: number; diBak: number | null; kilau: {p: V3; k: number} | null; air: {p: V3; k: number} | null};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: KukusanFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
type Act = Parameters<typeof seq>[1];
/** start time of the n-th occurrence of a word (from the real voice) */
const w = (word: string, n = 1): number => { let k = 0; for (const [q, s] of WORDS) if (q.toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return s; throw new Error(`word ${word}#${n}`); };

// key times (voice clock)
export const T = {jangan: w('jangan'), memakai: w('memakai'), nanti: w('nanti'), dicaplok: w('dicaplok'), dicaplok2: w('dicaplok', 3), buaya0: w('buaya'), pagi: w('pagi'), bude: w('bude'), menanak: w('menanak'), di: w('di', 3), kukusan2: w('kukusan', 2), anyaman: w('anyaman'), lancip: w('lancip'),
  ucup: w('ucup'), memakainya: w('memakainya'), kepala2: w('kepala', 2), hormat: w('hormat'), aku: w('aku'), rajaEnd: 18.93, bude2: w('bude', 2), lepas: w('lepas'), nanti2: w('nanti', 2), tegurEnd: 24.27, tawa1: 24.87, ah: w('ah'), mana: w('mana'), dapurEnd: 28.12,
  ucup2: w('ucup', 2), keluar: w('keluar'), sungai1: w('sungai'), melorot0: w('kukusannya'), melorot: w('melorot'), menutupi: w('menutupi'), kakinya: w('kakinya'), menginjak: w('menginjak'), sesuatu: w('sesuatu'), yang: w('yang', 2), kasar: w('kasar'), gasp: 39.88, buaya: w('buaya', 4), buayaEnd: 40.89,
  ucup3: w('ucup', 3), melompat: w('melompat'), terpeleset: w('terpeleset'), jatuh: w('jatuh'), lumpur: w('lumpur'), tolong: w('tolong'), tolongEnd: 47.96, bude3: w('bude', 5), mengangkat: w('mengangkat'), tawa2: 50.86, buka: w('buka'), matamu: w('matamu'), cupEnd: 53.67,
  itu: w('itu', 3), kayuEnd: 54.97, kukusan5: w('kukusan', 5), nasi: w('nasi', 2), harus: w('harus'), kalau: w('kalau'), rambutmu: w('rambutmu'), termakanEnd: 63.04, dan: w('dan', 3), tertutup: w('tertutup'), kamu: w('kamu', 2), sungaiEnd: 66.85, mungkin: w('mungkin'), tapi: w('tapi'), gunanya: w('gunanya'), itu5: w('itu', 6), penting: w('penting'),
  sigh: 74.52, sejak: w('sejak'), ucup4: w('ucup', 4), mencuci: w('mencuci'), kukusan6: w('kukusan', 6), dan2: w('dan', 4), mahkotanya: w('mahkotanya'), sekarang: w('sekarang'), daun: w('daun'), nangka: w('nangka')};

const face = (p: V3, h: number): V3 => [p[0], h, p[2]];
const kidF = (p: V3): V3 => [p[0], p[1] + 0.74, p[2]], adultF = (p: V3): V3 => [p[0], p[1] + 1.05, p[2]];
/** the "crocodile" (the camera's prop:buaya follows it), and Ucup's feet (prop:kaki) */
export let CUR_KAKI: V3 = UCUP_LOG, CUR_BUAYA: V3 = BUAYA;
const LIFT = T.mengangkat + 0.02, OFF = LIFT + 0.34;            // Bude takes hold of the kukusan / it leaves his head
const POOF = 48.2;                                             // the imagined crocodile vanishes as Bude arrives
export const JUMP0 = T.ucup3 + 0.02, PLOK = T.jatuh + 0.1;
/** the frames on which the jaws meet (legend / beside Ucup): sfx.ts puts the snap there */
export const SNAP_LEG = T.dicaplok + 0.5, SNAP_U = T.dicaplok2 + 0.16;
const JUMP1 = JUMP0 + 0.86, SLIP = T.terpeleset, UP0 = T.sungaiEnd + 0.12, UP1 = UP0 + 0.5;

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name, extra: string[] = [];
  const fx: KukusanFx = {meja: true, buaya: null, batang: true, kepul: [], kodok: 0, ciprat: 0, ring: 0, duduk: false, burst: null, balon: null, bak: 0, diBak: null, kilau: null, air: null};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const mover = (who: string, legs: [number, number, [number, number, number][], string?][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr, y = 0) => {
    const path: [number, number, number][] = []; for (const [, , pts] of legs) for (const k of pts) path.push(k);
    const [x, z] = pathAt(path, f), inLeg = (fr: number) => legs.some(([a, b]) => fr >= a && fr < b);
    const at = (fr: number) => { const c = list.filter(([g]) => g <= fr); return c.length ? c[c.length - 1] : [0, 'idle', 'neutral'] as Act[number]; };
    const L: Act = list.filter(([fr]) => !inLeg(fr));
    for (const lg of legs) { const [a, b] = lg, wa = lg[3] ?? 'walk', pre = at(a), post = at(b); L.push([a, wa as any, (wexpr ?? pre[2]) as Expr], [b, post[1] === 'walk' ? 'idle' : post[1], post[2]]); }
    L.sort((p, q) => p[0] - q[0]); const walking = legs.some(([a, b]) => f >= a && f <= b);
    add(who, [x, y, z], L, walking ? {...o, talk: false} : o);
  };
  const leg = (a: number, b: number, pts: V3[], act?: string): [number, number, [number, number, number][], string?] => [F(a), F(b), pts.map((p, i) => [F(a + (b - a) * i / (pts.length - 1)), p[0], p[2]] as [number, number, number]), act];

  if (sh === 'thumb') {
    // the thumbnail: Ucup under the kukusan, shocked and sweating, the crocodile's jaws wide open right behind his head, Bude pointing, shocked
    const u: V3 = [-0.55, 0, 6.42];
    add('ucup', u, [[-20, 'pegangTopi', 'shock']], {gaze: 'cam', sweat: true, kukusan: {slide: 0, rot: 0.1}, seed: 2, view: 'front'});
    add('buderatmi', [0.25, 0, 5.68], [[-20, 'cheer', 'surprised']], {gaze: kidF(u), seed: 6});
    fx.buaya = {p: [0.95, -0.02, 7.32], jaw: 1, k: 1, s: 1.3, rz: 0};
  } else if (sh === 'legenda') {
    extra.push('sepia');
    const hit = T.nanti + 0.2, jaw = t < T.dicaplok ? 0.4 : 0.5 - 0.5 * Math.cos((t - SNAP_LEG) * 7);
    add('bocah1', LEG_BOCAH, [[0, 'idle', 'grin'], [F(0.7), 'tunjukTopi', 'grin'], [F(T.memakai - 0.1), 'pegangTopi', 'grin'], [F(T.nanti - 0.1), 'idle', 'surprised'], [F(T.dicaplok), 'gemetar', 'shock']],
      {gaze: t < T.nanti ? 'cam' : face(LEG_BUAYA, 0.7), kukusan: {slide: 0, rot: 0.04 * Math.sin(t * 3)}, sweat: t > T.dicaplok, seed: 3, view: 'front'});
    add('mbahuti', LEG_MBAH, [[0, 'idle', 'neutral'], [F(T.jangan), 'point', 'angry'], [F(T.nanti), 'point', 'worried'], [F(T.dicaplok + 0.1), 'idle', 'shock']], {gaze: t < T.dicaplok ? kidF(LEG_BOCAH) : face(LEG_BUAYA, 0.7), aim: true, seed: 6});
    const k = cl((t - hit) / 0.4); fx.buaya = k > 0 ? {p: [LEG_BUAYA[0], LEG_BUAYA[1] - 0.25 * (1 - sm(k)), LEG_BUAYA[2] + 0.25 * (1 - sm(k))], jaw, k: Math.max(0.05, k), s: 1.05, rz: 0} : null;
    if (t > hit) fx.air = {p: [LEG_BUAYA[0] + 0.1, -0.25, LEG_BUAYA[2] + 0.1], k: cl((t - hit) / 0.7)};
  } else if (sh === 'dapur') {
    // ================= that morning in the kitchen, one take =================
    const GRAB = T.ucup - 0.28, HEAD0 = T.memakainya + 0.18, HEAD1 = T.kepala2 - 0.02, STEP0 = T.kepala2 + 0.2, STEP1 = STEP0 + 0.4;
    fx.meja = t < GRAB;
    const bActs: Act = [[0, 'aduk', 'happy'], [F(T.kepala2 + 0.2), 'aduk', 'surprised'], [F(T.bude2), 'idle', 'neutral'], [F(T.lepas - 0.05), 'talk', 'neutral'], [F(T.nanti2 - 0.05), 'talk', 'worried'], [F(T.tegurEnd + 0.2), 'idle', 'neutral'], [F(T.ah + 0.2), 'geleng', 'sad'], [F(T.dapurEnd), 'idle', 'neutral']];
    add('buderatmi', BUDE_MASAK, bActs, {seed: 6, gaze: t < T.kepala2 + 0.2 ? PANCI : kidF(UCUP_TENGAH), held: {R: 'centong'}, talk: says(t, T.lepas, T.tegurEnd)});
    const uActs: Act = [[0, 'idle', 'happy'], [F(10.4), 'idle', 'surprised'], [F(T.anyaman), 'think', 'smirk'], [F(T.lancip), 'idle', 'smirk'], [F(GRAB - 0.35), 'give', 'grin'], [F(GRAB + 0.1), 'give', 'grin'], [F(HEAD0 - 0.1), 'pegangTopi', 'grin'], [F(STEP0), 'idle', 'grin'],
      [F(T.hormat - 0.1), 'hormat', 'proud'], [F(T.aku - 0.05), 'tunjukTopi', 'grin'], [F(T.rajaEnd + 0.25), 'proud', 'smug'], [F(T.bude2 + 0.3), 'idle', 'neutral'], [F(T.lepas), 'pegangTopi', 'fake'], [F(T.nanti2), 'idle', 'smirk'], [F(T.tawa1 - 0.08), 'laugh', 'grin'],
      [F(T.ah), 'shrug', 'smug'], [F(T.mana + 0.55), 'tunjukTopi', 'grin'], [F(T.dapurEnd + 0.1), 'laugh', 'grin']];
    const worn = t >= HEAD0, up = worn ? 0.2 * (1 - sm((t - HEAD0) / (HEAD1 - HEAD0))) : 0, laughing = (t > T.tawa1 - 0.08 && t < T.ah) || t > T.dapurEnd;
    mover('ucup', [leg(8.0, 10.3, [K(3.5, 0, 0.24), K(2.3, 0, 0.2), K(0.95, 0, -0.1), UCUP_MEJA]), leg(STEP0, STEP1, [UCUP_MEJA, UCUP_TENGAH])], uActs,
      {seed: 2, pace: 2.1, gaze: t < GRAB ? KUKUSAN_MEJA : t < T.bude2 ? 'cam' : t < T.tawa1 ? adultF(BUDE_MASAK) : t < T.ah ? 'cam' : t < T.mana ? adultF(BUDE_MASAK) : 'cam',
        held: t >= GRAB && !worn ? {R: 'kukusanK'} : undefined, kukusan: worn ? {slide: 0.12 * (t > T.tawa1 ? 1 : 0), up, rot: laughing ? 0.07 * Math.sin(t * 13) : 0.02 * Math.sin(t * 4)} : undefined,
        talk: says(t, T.hormat, T.rajaEnd) || says(t, T.ah, T.dapurEnd), view: t > 10.3 ? 'front' : undefined}, 'happy');
  } else if (sh === 'sungai') {
    // ================= out of the door, to the river, one take =================
    // ---- Ucup: position keys ----
    const RUN0 = 28.86, RUN1 = 31.95, WALK0 = T.menutupi + 0.55, WALK1 = T.kakinya + 0.45, ON0 = T.menginjak - 0.12, ON1 = T.menginjak + 0.32;
    let p: V3, y = 0;
    if (t < RUN1) { const [x, z] = pathAt([[F(RUN0) - 3, UCUP_PINTU[0], UCUP_PINTU[2]], [F(29.3), UCUP_LARI[0], UCUP_LARI[2]], [F(RUN1), UCUP_TEPI[0], UCUP_TEPI[2]]], f); p = [x, 0, z]; }
    else if (t < ON0) p = mix(UCUP_TEPI, UCUP_RABA, sm((t - WALK0) / (WALK1 - WALK0)));
    else if (t < JUMP0) { const k = sm((t - ON0) / (ON1 - ON0)); p = mix(UCUP_RABA, UCUP_LOG, k); p[1] = LOG_TOP * sm((t - ON0) / 0.26) + 0.07 * Math.sin(Math.PI * cl((t - ON0) / 0.3)) + (t > T.yang && t < T.gasp ? 0.012 * Math.max(0, Math.sin(t * 9)) : 0); }
    else if (t < JUMP1) { const k = cl((t - JUMP0) / (JUMP1 - JUMP0)); p = mix(UCUP_LOG, UCUP_LANDING, k); p[1] = LOG_TOP * (1 - k) + 4 * 0.5 * k * (1 - k); }
    else if (t < SLIP) p = [...UCUP_LANDING];
    else if (t < UP0) { const k = sm((t - SLIP) / (PLOK - SLIP)); p = mix(UCUP_LANDING, UCUP_LUMPUR, k); p[1] = UCUP_LUMPUR[1] * sm((t - PLOK + 0.22) / 0.22) + 0.16 * Math.sin(Math.PI * cl((t - SLIP) / (PLOK - SLIP))) - 0.02 * Math.sin(Math.PI * cl((t - PLOK) / 0.2)); }
    else p = mix(UCUP_LUMPUR, UCUP_BERDIRI, sm((t - UP0) / (UP1 - UP0)));
    void y;
    const sit = t > PLOK - 0.1 && t < UP0 + 0.22, slide = sm((t - T.melorot0 - 0.1) / 0.45) * 0.45 + sm((t - T.melorot - 0.05) / 0.4) * 0.55, worn = t < OFF;
    const uActs: Act = [[0, 'walk', 'grin'], [F(RUN1), 'idle', 'grin'], [F(T.melorot0), 'idle', 'surprised'], [F(T.menutupi), 'raba', 'surprised'], [F(T.menutupi + 1.2), 'raba', 'worried'], [F(T.sesuatu - 0.1), 'raba', 'surprised'], [F(T.yang + 0.1), 'raba', 'worried'], [F(T.gasp - 0.4), 'idle', 'worried'],
      [F(T.gasp), 'gemetar', 'shock'], [F(JUMP0), 'lompat', 'shock'], [F(JUMP1), 'gemetar', 'shock'], [F(SLIP), 'trip', 'shock'], [F(PLOK), 'ronta', 'shock'], [F(T.tolongEnd + 0.1), 'gemetar', 'worried'], [F(OFF - 0.05), 'gemetar', 'yawn'],
      [F(T.matamu + 0.25), 'idle', 'worried'], [F(T.itu + 0.15), 'idle', 'surprised'], [F(T.kayuEnd + 0.2), 'idle', 'fake'], [F(T.harus), 'idle', 'sad'], [F(T.rambutmu + 0.25), 'idle', 'surprised'], [F(T.termakanEnd), 'idle', 'worried'], [F(T.kamu + 0.2), 'idle', 'surprised'], [F(UP0), 'idle', 'fake'],
      [F(T.mungkin + 0.3), 'garuk', 'fake'], [F(T.tapi), 'idle', 'happy'], [F(T.itu5 - 0.1), 'hormat', 'proud'], [F(T.penting + 0.75), 'idle', 'happy']];
    const ug: V3 | 'cam' = t < T.matamu ? 'cam' : t < T.itu ? adultF(BUDE_TEPI) : t < T.kukusan5 ? [LOG.x, 0.25, LOG.z] : t < T.rambutmu ? adultF(BUDE_TEPI) : t < T.termakanEnd ? face([0, 0, -1.3], 1.5) : t < T.kamu ? adultF(BUDE_TEPI) : t < UP0 ? [3.2, 0, 0.4] : t < T.tapi ? 'cam' : t < T.itu5 - 0.1 ? adultF(BUDE_TEPI) : 'cam';
    const still = t > RUN1 && !(t > WALK0 && t < WALK1);
    add('ucup', p, uActs, {seed: 2, pace: t < RUN1 ? 3.0 : 1.5, gaze: ug, sit, mud: t > PLOK ? 1 : 0, sweat: t > T.gasp && t < T.mungkin, talk: says(t, T.buaya, T.buayaEnd) || says(t, T.tolong, T.tolongEnd),
      kukusan: worn ? {slide, up: 0.3 * sm((t - LIFT) / (OFF - LIFT)), rot: t < RUN1 ? 0.06 * Math.sin(t * 19) : t > JUMP0 && t < T.tolongEnd ? 0.08 * Math.sin(t * 8) : -0.05 * slide * (1 - slide) * 4 + 0.03 * slide} : undefined,
      ...(still || t > ON0 ? {view: 'front' as const} : {})});
    CUR_KAKI = [p[0], p[1] + 0.03, p[2]];
    fx.duduk = sit; if (t > PLOK - 0.02) { fx.ciprat = cl((t - PLOK + 0.02) / 0.75); fx.ring = cl((t - PLOK) / 1.1); }
    if (t > PLOK && t < PLOK + 0.85) fx.burst = {p: [MUD.x - 0.1, 0.91, MUD.z + 0.165], k: (t - PLOK) / 0.85, word: 'PLOK!', s: 0.21};
    // ---- the crocodile that is only in his head ----
    const c0 = T.gasp + 0.42, ck = cl((t - c0) / 0.34);
    if (ck > 0 && t < POOF + 0.06) {
      const near = sm((t - T.tolong + 0.3) / 1.6), snap = t < JUMP1 ? 0.75 + 0.25 * Math.sin(t * 9) : 0.5 - 0.5 * Math.cos((t - SNAP_U) * 9);
      const bp: V3 = [BUAYA[0], -0.02 - 0.2 * (1 - sm(ck)), BUAYA[2] + 0.1 - 0.34 * near + 0.05 * Math.sin(t * 5) * near]; CUR_BUAYA = bp;
      fx.buaya = {p: bp, jaw: snap, k: ck, s: 1.05, rz: 0.015 * Math.sin(t * 9)};
    } else CUR_BUAYA = BUAYA;
    fx.batang = !(t > c0 + 0.12 && t < POOF);
    for (const [a, x, z, s] of [[c0 - 0.02, 1.0, 0.1, 0.9], [c0 + 0.06, 1.0, 0.95, 0.75], [POOF - 0.1, 0.85, -0.2, 0.95], [POOF - 0.05, 0.85, 0.5, 1.05], [POOF, 0.85, 1.1, 0.85]] as [number, number, number, number][]) { const k = cl((t - a) / 0.62); if (k > 0 && k < 1) fx.kepul.push({p: [x, 0.4, z], k, s}); }
    fx.kodok = t > POOF + 0.4 ? cl((t - POOF - 0.4) / 0.35) : 0;
    // ---- Bude Ratmi ----
    if (t > 46.4) {
      const has = t >= OFF, left = t >= T.buka + 0.42;
      const bActs: Act = [[0, 'walk', 'worried'], [F(48.5), 'idle', 'surprised'], [F(LIFT - 0.3), 'angkatK', 'smirk'], [F(OFF), 'angkatK', 'smirk'], [F(T.tawa2 - 0.05), 'angkatK', 'grin'], [F(T.buka - 0.1), 'angkatK', 'happy'], [F(T.buka + 0.42), 'diamK', 'happy'], [F(T.itu + 0.12), 'tunjukK', 'happy'], [F(T.kayuEnd + 0.3), 'jelasK', 'happy'], [F(T.harus), 'jelasK', 'neutral'],
        [F(T.rambutmu), 'jelasK', 'worried'], [F(T.termakanEnd + 0.1), 'diamK', 'neutral'], [F(T.tertutup), 'jelasK', 'neutral'], [F(T.kamu), 'tunjukK', 'worried'], [F(T.sungaiEnd + 0.2), 'jelasK', 'happy'], [F(T.mungkin + 0.4), 'jelasK', 'smirk'], [F(T.tapi), 'jelasK', 'happy'], [F(T.itu5 - 0.1), 'jelasK', 'proud']];
      const river = t > T.kamu && t < T.sungaiEnd + 0.2;
      mover('buderatmi', [leg(46.5, 48.5, [BUDE_DATANG, [-1.0, 0, -3.0], BUDE_TEPI])], bActs, {seed: 6, pace: 2.5, held: has ? (left ? {L: 'kukusanI'} : {R: 'kukusanD'}) : undefined,
        gaze: t < T.itu - 0.22 ? face(UCUP_LUMPUR, 0.6) : t < T.kayuEnd + 0.3 ? [LOG.x, 0.3, LOG.z] : river ? [3.0, 0.1, 0.4] : t < UP0 ? face(UCUP_LUMPUR, 0.6) : t < T.mungkin + 0.3 ? kidF(UCUP_BERDIRI) : t < T.tapi ? 'cam' : t < T.itu5 - 0.1 ? kidF(UCUP_BERDIRI) : 'cam',
        talk: says(t, T.buka, T.cupEnd) || says(t, T.itu, T.kayuEnd) || says(t, T.kukusan5, T.sungaiEnd), ...(t > 48.5 ? {view: 'front' as const, dir: 1 as const} : {})}, 'worried');
    }
    const bub = (a: number, b: number) => cl((t - a) / (b - a));
    if (t > T.rambutmu - 0.35 && t < T.termakanEnd + 0.15) fx.balon = {p: [-0.1, 1.62, -0.78], kind: 'rambut', k: bub(T.rambutmu - 0.35, T.termakanEnd + 0.15)};
    if (t > T.tertutup - 0.1 && t < T.sungaiEnd + 0.1) fx.balon = {p: [-0.1, 1.62, -0.78], kind: 'sungai', k: bub(T.tertutup - 0.1, T.sungaiEnd + 0.1)};
  } else if (sh === 'akhir') {
    // ================= from then on: washing the kukusan by the well =================
    const LIFTB = T.kukusan6 + 0.35, CROWN = T.mahkotanya + 0.12;
    fx.bak = t < LIFTB ? 1 : 1 - sm((t - LIFTB) / 0.5); fx.diBak = t < LIFTB ? 0.22 + 0.1 * Math.sin(t * 9) : null;
    const uActs: Act = [[0, 'cuci', 'happy'], [F(T.ucup4), 'cuci', 'grin'], [F(LIFTB), 'idle', 'happy'], [F(CROWN - 0.32), 'pegangTopi', 'smirk'], [F(T.sekarang + 0.05), 'tunjukTopi', 'grin'], [F(T.nangka - 0.12), 'hormat', 'proud']];
    add('ucup', UCUP_CUCI, uActs, {seed: 2, gaze: t < T.sejak + 0.4 ? face(TUB, 0.4) : t < T.mencuci - 0.2 ? adultF(BUDE_CUCI) : t < LIFTB ? face(TUB, 0.4) : 'cam', daun: t > CROWN ? cl((t - CROWN) / 0.35) : 0, view: 'front', dir: 1});
    const bActs: Act = [[0, 'cuci', 'happy'], [F(LIFTB), 'angkatK', 'happy'], [F(T.sekarang), 'angkatK', 'grin']];
    add('buderatmi', BUDE_CUCI, bActs, {seed: 6, gaze: t < T.sejak + 0.4 ? face(TUB, 0.4) : t < T.mencuci - 0.2 ? kidF(UCUP_CUCI) : t < LIFTB ? face(TUB, 0.4) : t < CROWN ? 'cam' : kidF(UCUP_CUCI), held: t >= LIFTB ? {R: 'kukusanD'} : undefined, view: 'front', dir: t < LIFTB ? -1 : 1});
    if (t > LIFTB + 0.15) fx.kilau = {p: [BUDE_CUCI[0] + 0.62, 0.98, BUDE_CUCI[2] + 0.1], k: sm((t - LIFTB - 0.15) / 0.3) * (1 - sm((t - T.sekarang - 0.4) / 0.4))};
    fx.kodok = 0;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx};
}
