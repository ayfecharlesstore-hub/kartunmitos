// Cut-out character RIG + frame-driven animation library (deterministic: everything is a pure function of the frame).
// Hierarchy:  root(yaw to camera, flip, squash) > hips(ground-solved) > legs(thigh>shin>foot)
//                                               > torso(lean/tilt) > body, arms(upper>fore>hand>prop), neck>head>face/hat
// Limbs use an ink layer + fill layer per segment (all inks below all fills) so joints read as one continuous stroke.
import React from 'react';
import * as THREE from 'three';
import {MOUTH_FRONT, solveMouthArm, biteKey} from './mouth';
import {pedalLegs, type PedalP} from './pedal';
import {CART_K, SK, LOOKS, FACE, Who, View, Expr, Vis, HandK, EXPR, PartTex, InkFill, limbTex, handTex, footTex, bodyTex, headTex, hatTex, eyesTex, browsTex, mouthTex, accTex, beardTex, kukusanTex, baskomKepTex, daunTex, mudTex, lumpurTex, perutTex, singkapTex, guritaTex, GUR_N, PERUT_Y, cekerHandTex, jenggerTex, basketTex, sweatTex, styeTex, bengkakTex, helmTex, corongTex, propTex, UPRIGHT_PROPS, rambutTex, debuTex, busaTex, busaMataTex, benderaTex, BUSA_Y0, BUSA_H} from './charparts';

type V3 = [number, number, number];
export type ActName = 'idle' | 'walk' | 'talk' | 'push' | 'point' | 'cross' | 'flex' | 'shrug' | 'slump' | 'bounce' | 'cheer' | 'tired' | 'tiredWalk'
  | 'wink' | 'lookSide' | 'think' | 'present' | 'proud' | 'eureka' | 'pull' | 'wave'
  | 'bang' | 'bangUp' | 'ears' | 'pat' | 'drink' | 'shake' | 'give' | 'eat' | 'kentong' | 'hold'   // gerhana (engine v3.1)
  | 'scratch' | 'facepalm' | 'peel'   // pintu (engine v3.2)
  | 'flap' | 'rub' | 'squirm'   // bantal (engine v3.5)
  | 'knock' | 'peek' | 'kucek' | 'wash' | 'yawn' | 'squat'   // bintit (engine v3.6)
  | 'geleng' | 'laugh' | 'trip'   // nasi / foto (engine v3.7)
  | 'point2' | 'cangkul' | 'lookHand' | 'garuk'   // pelangi (engine v3.8)
  | 'gemetar' | 'jingkrak' | 'garukKaki' | 'doa' | 'nyapu' | 'tabur'   // nisan (engine v3.9)
  | 'perut' | 'hitung' | 'buang' | 'gigit'
  | 'elus' | 'bersin' | 'batuk' | 'nyapuB' | 'raih'
  | 'gowes' | 'angkatKaki' | 'tarikTali'   // kucing (engine v4.5)
  | 'kuku' | 'remas' | 'angkat'   // kuku (engine v4.7)
  | 'payung' | 'putar' | 'payungHold' | 'gendong' | 'gendongTawa' | 'gendongTunjuk' | 'payungTinggi' | 'jalanPayung' | 'jalanPayungR' | 'tutupMata'   // payung (engine v4.8)
  | 'hormat' | 'pegangTopi' | 'raba' | 'ronta' | 'lompat' | 'angkatK' | 'cuci' | 'tunjukTopi' | 'jelasK' | 'tunjukK' | 'diamK'   // kukusan (engine v4.9)
  | 'gigitB' | 'lihatTangan' | 'kepak' | 'tulis' | 'pegangBuku' | 'jelasB' | 'tawaB' | 'hidang' | 'bawaMangkuk' | 'adukPanci'   // ceker (engine v5.0)
  | 'lari' | 'lariPanik' | 'tendang' | 'pamer' | 'tarik'   // merah (engine v5.1)
  | 'keramas' | 'meraba' | 'angkatIjuk' | 'siram' | 'nyisir' | 'pegangRambut' | 'bisik' | 'bawaSampo' | 'gosokSapu' | 'tunjukSapu' | 'kepalaBusa' | 'jongkokPeluk'   // keramas (engine v5.2)
  | 'bedakan' | 'sisiran' | 'sorot' | 'pegangPipi' | 'tunjukCermin'   // cermin (engine v5.3)
  | 'menunduk' | 'gendut' | 'tahanTawa' | 'tarikKerah' | 'angkatBaju' | 'cuciTangan'   // mandi (engine v5.4)
  | 'jkDiam' | 'jkMakan' | 'jkSuap' | 'jkOmong' | 'jkTawa' | 'jkKaget' | 'jkPerut' | 'jkSyok' | 'bawaEmber'   // jongkok (engine v5.6): a plate in the LEFT hand (use dir 1): still, a handful at the mouth, taking one from the plate, talking, laughing, startled, a hungry belly rubbed; jkSyok = both hands flung away from one's own waist
  | 'teriak' | 'dengar' | 'peluk'   // hutan (engine v6.0): shouting through both hands, listening with a hand behind the ear, hugging a trunk (hands by reach / reachL)
  | 'gigitJ' | 'dekap'   // tangga (engine v6.1): nibbling a corn cob held level in both hands; asleep / dreamy with something hugged to the chest
  | 'tutupHidung' | 'gendutTinggi'   // mangga (engine v6.6): pinching the nose shut, the other hand fanning the smell away; arms flung up over a balloon belly
  | 'gemetarPeluk' | 'elusKepala' | 'aduk' | 'tanam' | 'nangis';   // nasi (engine v3.6, merged v4.3; nasi's gemetar / elus renamed)   // sapu (engine v4.2)   // biji (engine v4.1)   // nisan (engine v3.9)
export type PersonP = {
  who: Who; p: V3; act?: ActName; expr?: Expr;
  from?: {act: ActName; expr?: Expr}; k?: number;     // cross-fade from a previous action (k: 0 = from, 1 = act)
  lf?: number;                                         // frames since `act` started (pop-in gestures)
  pedal?: PedalP;   // v4.6: on a bike (chars/pedal.ts): bike scale k + crank angle a
  talk?: boolean; view?: View | 'auto'; dir?: 1 | -1; look?: number; turn?: number; pace?: number; seed?: number;
  basket?: boolean; sweat?: boolean; pointUp?: boolean;
  /** merah (engine v5.1): draw this person with another look (same body size): a change of clothes / hair while `who` (the camera's and checkers' name) stays */
  as?: Who;
  /** bintit: a swollen red bump on the upper lid of the right eye (0 = none .. 1 = big) */
  stye?: number;
  /** pesan (engine v6.4): the eyes swollen shut like guavas [image left, image right], each 0..1 (pop-in, may overshoot); helm = a motorbike helmet (up = lifted above the head, visor 1 = down); corong = a paper megaphone at the mouth, pointing toward dir */
  bengkak?: [number, number]; helm?: {up?: number; visor?: 0 | 1}; corong?: boolean;
  /** foto (engine v3.7): roll the whole figure in its card plane (rad, + = counter-clockwise; +-PI/2 = lying on the ground), pivot at the
   *  feet, then lift it (m, scaled) so the lying body rests on the ground */
  roll?: number; lift?: number;
  /** pelangi (engine v3.8): face the card so the act's right arm (point / wave / talk) reaches toward the gaze point on screen */
  aim?: boolean;
  /** payung (engine v4.8): like aim, for a LEFT-arm gesture (mirror the card so the left hand reaches toward the gaze) */
  aimL?: boolean;
  /** jongkok (engine v5.6): squatting on the heels, knees wide (0..1: how far down; works with every act) / sitting cross-legged on the floor / fallen on the bottom, legs out */
  jongkok?: number; sila?: boolean; terduduk?: boolean;
  /** jongkok: the octopus at the waist (see charparts guritaTex): k 0..1 = the arm grows out, pj = its length (m), liar = wild wriggling, laju = loop frames per frame */
  gurita?: {mode: 'benjol' | 'lengan' | 'peluk'; k?: number; pj?: number; liar?: boolean; mata?: 'buka' | 'kedip' | 'senang'};
  /** seated on a chair (front: thighs foreshortened; side: thighs forward), hip at ~0.5 m */
  sit?: boolean;
  /** background extra (culled far from camera) / sitting inside a car (checker: exempt from person-car overlap) */
  bg?: boolean; inCar?: boolean;
  /** kucing (engine v4.5): travel heading [x, z] for a rider in side view - the card faces this way on screen even when stopped */
  heading?: [number, number];
  /** cart held with both hands: world cart centre p, yaw ry (handle at local x=-0.3), scale sc, id = index in carts[], k = grip weight 0..1 */
  hold?: {p: V3; ry: number; sc?: number; id?: number; k?: number};
  /** FACES: gaze target - a world point (scene partner's position / prop) or 'cam' (addressing the viewer). Drives pupils, a 3/4 face
   *  turn (features slide 10-20 % HW toward it) and a head roll. Explicit `look` / `turn` still win. */
  gaze?: V3 | 'cam';
  /** kukusan (engine v4.9): the steamer worn as a hat, point up. slide 0 = on the brow, 1 = slipped over the eyes; up = lifted above the head (head units); rot = tilt */
  kukusan?: {slide: number; up?: number; rot?: number; baskom?: boolean};   // oyen (engine v6.3): baskom = an upside-down basin instead of the steamer
  /** kukusan: a crown of nangka leaves (0..1 pop-in) */
  daun?: number;
  /** kukusan: splashed with mud (0..1: shown above 0.5) */
  mud?: number;
  /** mandi (engine v5.4): a round belly under the shirt 0..1 (pop-in, may overshoot); buka = the hem pulled up over it, the football shows; singkap = the shirt lifted, a bare flat belly */
  buncit?: number; buka?: boolean; singkap?: boolean;
  /** mangga (engine v6.6): the height of the ground under a figure that is up in the air or sits on something (its shadow falls there) */
  tanah?: number;
  /** keramas (engine v5.2): shampoo foam on the head 0..1 (1 = a mountain), foam running over the brow (0..1), a pennant on the peak (0..1), dust and leaves in the hair */
  /** cermin (engine v5.3): powder on the face: 0 none, 1 thin, 2 patches, 3 thick (see charparts bedakDraw) */
  bedak?: 0 | 1 | 2 | 3;
  busa?: number; busaMata?: number; bendera?: number; debu?: boolean;
  /** ceker (engine v5.0): both hands are chicken feet (0..1 pop-in, one number or [left, right]); a red comb on the head (0..1) */
  ceker?: number | [number, number]; jengger?: number;
  /** ceker (engine v5.0): the RIGHT hand goes to this world point as the camera sees it (writing on a page in front of the card), weight k */
  reach?: {p: V3; k?: number};
  /** monyet (engine v5.9): the same for the LEFT hand */
  reachL?: {p: V3; k?: number};
  /** gerhana: props in the hands (engine/chars/charparts propTex names: panci, wajan, tutup, ember, kaleng, kendi, kerupuk, sendok, sutil, stick ...) */
  held?: {L?: string; R?: string};
  /** extra rotation of an upright held prop (rad), e.g. a jug tipped to the mouth */
  heldRot?: number;
};
/** pick the action for a local frame from a list of [startFrame, act, expr]; cross-fades over `fade` frames */
export function seq(lf: number, list: [number, ActName, Expr?][], fade = 6): Pick<PersonP, 'act' | 'expr' | 'from' | 'k' | 'lf'> {
  let i = 0; while (i + 1 < list.length && list[i + 1][0] <= lf) i++;
  const [a, act, expr] = list[i], prev = i > 0 ? list[i - 1] : null;
  return {act, expr, lf: lf - a, from: prev ? {act: prev[1], expr: prev[2]} : undefined, k: prev ? cl((lf - a) / fade) : 1};
}

// ---------- math ----------
const TAU = Math.PI * 2;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const backOut = (t: number) => { t = cl(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pos = (x: number) => Math.max(0, x);
/** 2-bone IK in the limb's "+x side" frame. Returns [upper rotation, elbow rotation]; bend +1 = elbow on the CCW side */
function ik(tx: number, ty: number, sx: number, sy: number, L1: number, L2: number, bend: 1 | -1): [number, number] {
  const dx = tx - sx, dy = ty - sy, d = cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const base = Math.atan2(dx, -dy);
  const A = Math.acos(cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const B = Math.acos(cl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  return [base + bend * A, -bend * (Math.PI - B)];
}

// ---------- pose ----------
type Arm = [number, number, number];          // shoulder, elbow, wrist. front/back: + = outward/upward (mirrored per side); side: + = forward
type Leg = [number, number, number, number];  // hip, knee, ankle, lift (front-view foreshortening 0..1)
export type Pose = {
  x: number; y: number; sq: number; lean: number; tilt: number; tsy: number; sh: number;
  hd: number; hy: number; turn: number; look: number; lookY: number; brow: number; hat: number;
  aL: Arm; aR: Arm; lL: Leg; lR: Leg; stL: number; stR: number; hL: HandK; hR: HandK;
  expr: Expr; vis: Vis; blink: boolean; sweat: number; swing: number;
  /** v4.4 mouth sync (chars/mouth.ts): 0..1 = how far the right hand is taken to the mouth; bite 1 = at the lips, 0 = pulled away */
  mouthK: number; bite: number;
};
const NUM: (keyof Pose)[] = ['x', 'y', 'sq', 'lean', 'tilt', 'tsy', 'sh', 'hd', 'hy', 'turn', 'look', 'lookY', 'brow', 'hat', 'stL', 'stR', 'sweat', 'swing', 'mouthK', 'bite'];
const base = (): Pose => ({x: 0, y: 0, sq: 1, lean: 0, tilt: 0, tsy: 1, sh: 0, hd: 0, hy: 0, turn: 0, look: 0, lookY: 0, brow: 0, hat: 0,
  aL: [0.08, 0.06, 0], aR: [0.08, 0.06, 0], lL: [0.03, 0, 0, 0], lR: [0.03, 0, 0, 0], stL: 1, stR: 1, hL: 'fist', hR: 'fist', expr: 'neutral', vis: 'M', blink: false, sweat: 0, swing: 0, mouthK: 0, bite: 1});
function blend(a: Pose, b: Pose, k: number): Pose {
  const o = {...(k < 0.5 ? a : b)} as Pose;
  for (const n of NUM) (o as any)[n] = lerp(a[n] as number, b[n] as number, k);
  const la = <T extends number[]>(x: T, y: T) => x.map((v, i) => lerp(v, y[i], k)) as T;
  o.aL = la(a.aL, b.aL); o.aR = la(a.aR, b.aR); o.lL = la(a.lL, b.lL); o.lR = la(a.lR, b.lR);
  return o;
}

type Ctx = {f: number; t: number; lf: number; s: number; view: View; pace: number; dir: number; pointUp: boolean; scale: number};
const blinkAt = (f: number, s: number) => {
  const per = 78 + Math.floor(hash(s * 3.1) * 64), ph = (f + Math.floor(hash(s + 9) * per)) % per, cyc = Math.floor((f + Math.floor(hash(s + 9) * per)) / per);
  return ph < 3 || (hash(cyc * 1.7 + s) > 0.65 && ph >= 6 && ph < 8);
};
// hands-to-target helpers (front view, torso frame relative to hips)
const armIK = (tx: number, ty: number, bend: 1 | -1, side: View = 'front'): Arm => {
  const sx = side === 'side' ? 0.02 : SK.SX; const [a, b] = ik(tx, ty, sx, SK.SY, SK.UA, SK.FA, bend); return [a, b, 0];
};
const HIP_HAND: Arm = armIK(0.2, 0.03, 1);

function legSide(ph: number, amp: number, knee = 0.9): Leg {
  const th = amp * Math.sin(ph), sw = pos(Math.cos(ph));
  return [th, -(0.05 + knee * sw * sw), -0.45 * pos(-Math.sin(ph)) * pos(Math.cos(ph) + 0.2), 0];
}
const legFront = (ph: number, lift = 0.3): Leg => [0.035, 0, 0, lift * Math.pow(pos(Math.cos(ph)), 2)];

function idle(c: Ctx): Pose {
  const p = base(), t = c.t, s = c.s;
  const br = Math.sin((TAU * t) / 3.3 + s), ws = Math.sin((TAU * t) / 6.4 + s * 2.3);
  p.tsy = 1 + 0.014 * br; p.sh = 0.005 * br; p.hy = 0.004 * br;
  p.x = 0.01 * ws; p.tilt = -0.02 * ws; p.hd = 0.03 * Math.sin((TAU * t) / 4.7 + s * 1.7) + 0.02 * ws;
  const la = Math.sin((TAU * t) / 3.3 + s - 0.7);           // arms follow the breath with a lag
  p.aL = [0.09 + 0.02 * la, 0.08 + 0.02 * la, 0]; p.aR = [0.09 + 0.02 * la, 0.08 + 0.02 * la, 0];
  p.lL = [0.035, 0, 0, 0.035 * pos(ws)]; p.lR = [0.035, 0, 0, 0.035 * pos(-ws)];
  if (c.view === 'side') { p.lL = [0.06, -0.06, 0, 0]; p.lR = [-0.05 + 0.02 * ws, -0.04, 0, 0]; p.aL = [-0.08, 0.15, 0]; p.aR = [0.06 + 0.02 * la, 0.18, 0]; }
  const g = Math.floor((c.f + s * 40) / 70); p.look = (hash(g + s) - 0.5) * 0.8 * (hash(g * 3 + s) > 0.5 ? 1 : 0);   // occasional glances
  p.blink = blinkAt(c.f, s);
  return p;
}
function walk(c: Ctx, amp = 1, pace = c.pace): Pose {
  const p = idle(c), ph = TAU * pace * c.t + c.s * 2;
  p.look = 0;
  if (c.view === 'side') {
    p.lR = legSide(ph, 0.44 * amp); p.lL = legSide(ph + Math.PI, 0.44 * amp);
    p.aR = [-0.55 * amp * Math.sin(ph - 0.3), 0.18 + 0.45 * pos(-Math.sin(ph - 0.7)), 0];
    p.aL = [0.55 * amp * Math.sin(ph - 0.3), 0.18 + 0.45 * pos(Math.sin(ph - 0.7)), 0];
    p.lean = 0.06 * amp; p.hd = -0.035 * Math.sin(2 * ph - 0.9);
  } else {
    p.lR = legFront(ph, 0.3 * amp); p.lL = legFront(ph + Math.PI, 0.3 * amp);
    p.x = 0.018 * Math.sin(ph); p.tilt = -0.035 * Math.sin(ph);
    p.aR = [0.12 + 0.07 * Math.sin(ph - 0.3), 0.22 + 0.18 * Math.sin(ph + 0.2), 0]; p.aL = [0.12 - 0.07 * Math.sin(ph - 0.3), 0.22 - 0.18 * Math.sin(ph + 0.2), 0];
    p.hd = 0.045 * Math.sin(ph - 0.6);
  }
  p.y = 0.014 * amp * pos(Math.cos(2 * ph));           // spring at the passing position
  p.hat = 0.012 * Math.sin(2 * ph - 1.5);             // hat lags the head bob (follow-through)
  p.hy = -0.006 * Math.cos(2 * ph - 0.8);
  p.tsy = 1 + 0.018 * Math.cos(2 * ph + 0.4);
  return p;
}
/** cermin (engine v5.3): the powder puff's taps, shared with the story (sounds, puffs of powder): 1 = the puff on the cheek; one tap every TAP_PER frames, touching at TAP_HIT */
export const TAP_PER = 13, TAP_HIT = 5;
export const tapAt = (f: number) => { const u = ((f % TAP_PER) + TAP_PER) % TAP_PER; return u < TAP_HIT ? sm(u / TAP_HIT) : 1 - sm((u - TAP_HIT - 1) / (TAP_PER - TAP_HIT - 1)); };
const ACTS: Record<ActName, (c: Ctx) => Pose> = {
  idle,
  walk: (c) => walk(c),
  lari: (c) => { const p = walk(c, 1.55, c.pace); p.y += 0.02 * Math.abs(Math.sin(TAU * c.pace * c.t + c.s * 2));   // merah: running, elbows bent, leaning in
    if (c.view === 'side') { p.lean = 0.16; p.aR = [p.aR[0] * 1.15, 1.25, 0]; p.aL = [p.aL[0] * 1.15, 1.25, 0]; } else { p.aR = [0.45, 1.1 + p.aR[1], 0]; p.aL = [0.45, 1.1 + p.aL[1], 0]; } return p; },
  lariPanik: (c) => { const p = walk(c, 1.7, c.pace), w = Math.sin(c.f * 0.9 + c.s); p.y += 0.03 * Math.abs(Math.sin(TAU * c.pace * c.t + c.s * 2));   // merah: running in panic, both arms waving overhead
    if (c.view === 'side') { p.lean = 0.12; p.aR = [1.75 + 0.3 * w, 0.3, 0]; p.aL = [1.4 - 0.3 * w, 0.3, 0]; } else { p.aR = [2.3 + 0.2 * w, 0.3, 0]; p.aL = [2.3 - 0.2 * w, 0.3, 0]; } p.hR = p.hL = 'open'; return p; },
  tarik: (c) => { const p = walk(c, 1.35, c.pace); if (c.view === 'side') { p.lean = 0.14; p.aL = [0.5 * Math.sin(TAU * c.pace * c.t + c.s * 2), 0.8, 0]; } p.hR = 'fist'; return p; },   // merah: hurrying along, the right hand holds another hand (PersonP.reach)
  tendang: (c) => {   // merah: a football kick in side view, the foot meets the ball at local frame 6, follow-through, back to a stand by 20
    const p = idle(c), l = c.lf, a = l < 4 ? -0.85 * sm(l / 4) : l < 7 ? lerp(-0.85, 1.25, sm((l - 4) / 3)) : 1.25 * (1 - sm((l - 9) / 10)), kn = l < 4 ? -1.0 * sm(l / 4) : l < 7 ? lerp(-1.0, -0.05, sm((l - 4) / 3)) : -0.05, u = sm(l / 4) * (1 - sm((l - 12) / 8));
    if (c.view === 'side') { p.lR = [a, kn, 0, 0]; p.lL = [-0.12 * u, -0.1 * u, 0, 0]; p.aR = [-a * 0.9, 0.4, 0]; p.aL = [a * 0.9 + 0.2, 0.4, 0]; p.lean = -0.1 * u; }
    else { p.lR = [0.05, 0, 0, 0.45 * pos(a) / 1.25]; p.aR = [1.1 * u + 0.1, 0.3, 0]; p.aL = [1.1 * u + 0.1, 0.3, 0]; }
    return p; },
  pamer: (c) => {   // merah: showing off a new shirt: both hands pull it out at the chest, chest forward, small proud bounce
    const p = idle(c), e = backOut(c.lf / 7), b = Math.abs(Math.sin(c.f * 0.2 + c.s));
    p.aR = blendArm(p.aR, armIK(0.17, 0.27 + 0.008 * b, 1), e); p.aL = blendArm(p.aL, armIK(0.17, 0.27 + 0.008 * b, 1), e); p.hR = p.hL = 'fist';
    p.tsy = 1.03 + 0.012 * b; p.y += 0.012 * b; p.hd = -0.05 * e; p.brow = 0.012 * e; return p; },
  pull: (c) => { const p = walk(c); if (c.view !== 'side') { p.aR = [0.42, -0.08, 0]; p.hR = 'fist'; } else p.aL = [-0.7, 0.1, 0]; return p; },
  talk: (c) => {
    const p = idle(c), B = 16, q = c.f + c.s * 7, bi = Math.floor(q / B), bt = (q % B) / B;
    const G: [number, number][] = [[0.35, 1.3], [0.65, 1.75], [0.25, 0.8], [0.5, 1.05], [0.8, 2.0], [0.4, 1.55]];
    const g0 = G[Math.floor(hash(bi - 1 + c.s) * G.length)], g1 = G[Math.floor(hash(bi + c.s) * G.length)], e = backOut(bt * 2.4);
    p.aR = [lerp(g0[0], g1[0], e), lerp(g0[1], g1[1], e), 0.25]; p.hR = 'open';
    const h2 = Math.sin(q * 0.11); p.aL = h2 > 0.3 ? HIP_HAND : [0.2 + 0.15 * pos(Math.sin(q * 0.17)), 0.6 + 0.6 * pos(Math.sin(q * 0.17)), 0]; p.hL = h2 > 0.3 ? 'fist' : 'open';
    p.lean = 0; p.tilt += 0.02 * Math.sin(q * 0.09);
    return p;
  },
  push: (c) => {
    const p = walk(c, 0.9), hy = (1.05 / c.scale) - (SK.T + SK.S + SK.FH);   // FACES: handle height relative to the (shorter) hip
    if (c.view === 'side') { p.aR = armIK(0.36, hy, -1, 'side'); p.aL = armIK(0.34, hy + 0.01, -1, 'side'); p.lean = 0.13; }
    else if (c.view === 'front') { p.aR = armIK(0.13, 0.27, 1); p.aL = armIK(0.13, 0.27, 1); p.tilt *= 0.5; }
    else { p.aR = armIK(0.16, 0.3, 1); p.aL = armIK(0.16, 0.3, 1); }
    p.hd *= 0.6; p.hR = p.hL = 'fist'; return p;
  },
  point: (c) => {
    const p = idle(c), e = backOut(c.lf / 9), jab = 0.07 * Math.pow(pos(Math.sin(c.f * 0.26 + c.s)), 6);
    p.aR = c.pointUp ? [2.3 * e + jab, 0.05, 0] : [1.52 * e + jab, 0.04 + 0.1 * (1 - e), 0]; p.hR = 'point';
    p.aL = HIP_HAND; p.turn = 0.25 * e; p.look = 0.8 * e; p.tilt -= 0.03 * e; p.brow = 0.008;
    return p;
  },
  cross: (c) => {
    const p = idle(c), e = sm(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(-0.11, 0.24, 1), e); p.aL = blendArm(p.aL, armIK(-0.08, 0.21, 1), e);
    p.hd = 0.07 + 0.02 * Math.sin(c.t * 2); p.tilt = 0.025;
    p.lR = [0.06, 0, 0, 0.07 * Math.pow(pos(Math.sin(c.f * 0.55)), 2)];   // impatient foot tap
    return p;
  },
  flex: (c) => {
    const p = idle(c), e = backOut(c.lf / 8), pumpL = Math.pow(pos(Math.sin(c.f * 0.2)), 2), pumpR = Math.pow(pos(Math.sin(c.f * 0.2 + Math.PI)), 2);
    p.aL = blendArm(p.aL, [1.4 + 0.08 * pumpL, 1.9 - 0.25 * pumpL, 0], e); p.aR = blendArm(p.aR, [1.4 + 0.08 * pumpR, 1.9 - 0.25 * pumpR, 0], e);
    p.tilt = 0.04 * (pumpL - pumpR); p.tsy = 1.03 + 0.015 * (pumpL + pumpR); p.hd = -0.05 * (pumpL - pumpR);
    p.lL = [0.12, 0, 0, 0]; p.lR = [0.12, 0, 0, 0]; p.y = 0.008 * (pumpL + pumpR);
    return p;
  },
  shrug: (c) => {
    const p = idle(c), u = (c.lf % 40) / 40, k = sm(u / 0.2) * (1 - sm((u - 0.7) / 0.25));
    p.sh = 0.045 * k; p.hy = -0.03 * k; p.hd = 0.13 * k; p.brow = 0.02 * k;
    p.aL = [0.35 + 0.3 * k, 0.4 + 1.0 * k, 0.3]; p.aR = [0.35 + 0.3 * k, 0.4 + 1.0 * k, 0.3]; p.hL = p.hR = 'open';
    return p;
  },
  slump: (c) => {
    const p = idle(c), sigh = Math.pow(pos(Math.sin((TAU * c.t) / 2.8 + c.s)), 4);
    p.tsy = 0.96 + 0.025 * sigh; p.sh = -0.025 + 0.02 * sigh; p.hy = -0.03; p.lookY = -0.025; p.hd = 0.05;
    p.aL = [0.02, 0.03, 0]; p.aR = [0.02, 0.03, 0]; p.stL = p.stR = 1.05;
    p.lL = [0.04, 0, 0, 0.05]; p.lR = [0.04, 0, 0, 0.05]; p.tilt = 0.02 * Math.sin(c.t);
    return p;
  },
  bounce: (c) => {
    const p = idle(c), P = 17, u = ((c.f + c.s * 5) % P) / P, air = u < 0.72 ? Math.sin((Math.PI * u) / 0.72) : 0, land = u >= 0.72 ? Math.sin((Math.PI * (u - 0.72)) / 0.28) : 0;
    p.y = 0.13 * air; p.sq = 1 + 0.07 * air - 0.12 * land;
    const arm = 2.35 + 0.25 * Math.sin(TAU * u - 0.8);           // arms lag the body (overlap)
    p.aL = [arm, 0.25 + 0.2 * land, 0]; p.aR = [arm, 0.25 + 0.2 * land, 0]; p.hL = p.hR = 'open';
    p.lL = [0.06, 0, 0, 0.18 * air]; p.lR = [0.06, 0, 0, 0.18 * air]; p.hat = 0.025 * land; p.brow = 0.012;
    return p;
  },
  cheer: (c) => {
    const p = idle(c), w = Math.sin(c.f * 0.4 + c.s), e = backOut(c.lf / 8);
    p.aL = blendArm(p.aL, [2.5 + 0.12 * w, 0.3, 0], e); p.aR = blendArm(p.aR, [2.5 - 0.12 * w, 0.3, 0], e); p.hL = p.hR = 'open';
    p.y = 0.02 * pos(Math.sin(c.f * 0.4)); p.hd = 0.05 * w; return p;
  },
  tired: (c) => {
    const p = idle(c), pant = Math.sin((TAU * c.t) / 1.05 + c.s);
    p.tsy = 0.98 + 0.026 * pant; p.sh = 0.012 * pant - 0.02; p.hy = -0.02 + 0.008 * pant;
    p.aR = [0.0, 0.0, 0]; p.stR = 1.16; p.aL = [0.05, 0.04, 0]; p.stL = 1.04;
    p.tilt = -0.1 + 0.01 * Math.sin(c.t * 1.7); p.hd = 0.13; p.lookY = -0.012; p.x = -0.02 + 0.008 * Math.sin((TAU * c.t) / 1.6);
    p.lL = [0.06, 0, 0, 0.06]; p.lR = [0.02, 0, 0, 0.02]; p.sweat = 1; p.swing = 0.04 * Math.sin((TAU * c.t) / 1.6 + 1);
    if (c.view === 'side') { p.lean = 0.12; p.tilt = 0; p.hd = -0.1; p.aR = [-0.04, 0, 0]; p.lL = [0.05, -0.12, 0, 0]; p.lR = [-0.05, -0.12, 0, 0]; }
    return p;
  },
  tiredWalk: (c) => {
    const pace = c.pace * 0.62, p = walk(c, 0.72, pace), ph = TAU * pace * c.t + c.s * 2;
    p.tsy = 0.98 + 0.02 * Math.cos(2 * ph); p.sweat = 1; p.stR = 1.16; p.lookY = -0.015;
    if (c.view === 'side') { p.lean = 0.17; p.hd = -0.12 - 0.03 * Math.sin(2 * ph); p.aR = [-0.12 + 0.05 * Math.sin(ph), 0.02, 0]; p.aL = [0.3 * Math.sin(ph - 0.3), 0.15, 0]; }
    else { p.tilt = -0.09 + 0.03 * Math.sin(ph); p.hd = 0.12; p.aR = [0.0, 0.0, 0]; }
    p.swing = 0.12 * Math.sin(ph - 0.8);                 // basket swings behind the step
    p.y *= 0.4; return p;
  },
  wink: (c) => {
    const p = idle(c), e = backOut(c.lf / 7);
    p.aR = blendArm(p.aR, [0.8, 1.55, 0], e); p.hR = e > 0.4 ? 'thumb' : 'fist'; p.aL = HIP_HAND;
    p.hd = 0.11 * sm(c.lf / 6) + 0.02 * Math.sin(c.t * 2); p.turn = 0.12; p.look = 0.25; p.tilt = 0.03;
    p.y = 0.03 * Math.sin(Math.PI * cl(c.lf / 7)) * (c.lf < 7 ? 1 : 0);
    return p;
  },
  lookSide: (c) => { const p = idle(c), d = c.dir; p.turn = 0.4 * d; p.look = 0.9 * d; p.hd = -0.05 * d + 0.02 * Math.sin(c.t * 1.3); return p; },
  think: (c) => {
    const p = idle(c), e = sm(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(0.04, SK.NECK + SK.HC - SK.RY * 0.92, 1), e); p.aL = blendArm(p.aL, armIK(-0.13, 0.17, 1), e);
    p.hd = 0.09 + 0.025 * Math.sin(c.f * 0.15); p.look = 0.7; p.lookY = 0.012; p.turn = 0.12;
    return p;
  },
  present: (c) => {
    const p = idle(c), e = backOut(c.lf / 9), w = Math.sin(c.f * 0.18 + c.s);
    p.aL = blendArm(p.aL, [1.05 + 0.08 * w, 0.5, 0.2], e); p.aR = blendArm(p.aR, [1.05 - 0.08 * w, 0.5, 0.2], e); p.hL = p.hR = 'open';
    p.tsy = 1.02; p.hd = 0.06 * w; p.y = 0.04 * Math.sin(Math.PI * cl(c.lf / 9)) * (c.lf < 9 ? 1 : 0);
    return p;
  },
  proud: (c) => {
    const p = idle(c), b = pos(Math.sin((TAU * c.t) / 1.3 + c.s));
    p.aL = HIP_HAND; p.aR = HIP_HAND; p.tsy = 1.03 + 0.01 * b; p.y = 0.012 * b; p.hd = 0.06; p.lL = [0.09, 0, 0, 0]; p.lR = [0.09, 0, 0, 0];
    return p;
  },
  eureka: (c) => {
    const p = idle(c), e = backOut(c.lf / 7);
    p.aR = blendArm(p.aR, [2.95, 0.05, 0], e); p.hR = 'point'; p.aL = HIP_HAND;
    p.y = 0.09 * Math.sin(Math.PI * cl(c.lf / 9)) * (c.lf < 9 ? 1 : 0); p.sq = 1 + 0.06 * Math.sin(Math.PI * cl(c.lf / 9));
    p.lookY = 0.015; p.look = 0.4; p.brow = 0.015; p.hat = 0.03 * Math.sin(Math.PI * cl((c.lf - 4) / 8));
    return p;
  },
  wave: (c) => { const p = idle(c), e = backOut(c.lf / 8); p.aR = blendArm(p.aR, [2.3, 0.35 + 0.4 * Math.sin(c.f * 0.55), 0], e); p.hR = 'open'; p.hd = 0.05; return p; },
  // ---- gerhana (engine v3.1): banging pans at the sky, ears covered, chest pat, drinking, tin shake, give, eat ----
  bang: (c) => {   // pan held at the chest in the left hand, the right hand beats it ~3x a second (sharp down-stroke, slow lift)
    const p = idle(c), e = sm(c.lf / 6), per = 10 + Math.floor(hash(c.s) * 3), u = ((c.f + Math.floor(c.s * 7)) % per) / per;
    const up = u < 0.72 ? sm(u / 0.72) : 1 - sm((u - 0.72) / 0.28), hit = u < 0.12 ? 1 - u / 0.12 : 0;
    p.aL = blendArm(p.aL, armIK(0.02, 0.27 + 0.01 * hit, 1), e); p.hL = 'fist';
    p.aR = blendArm(p.aR, up > 0 ? blendArm(armIK(0.05, 0.31, 1), armIK(0.24, 0.56, 1), up) : armIK(0.05, 0.31, 1), e); p.hR = 'fist';
    p.y += 0.008 * hit; p.hd += 0.03 * hit * (hash(c.s + 2) > 0.5 ? 1 : -1); p.tsy += 0.01 * hit; p.brow += 0.01 * hit;
    return p;
  },
  bangUp: (c) => {   // head up to the sky, pan lifted to the chin, the beater swings from high out at the side down onto the rim
    const p = idle(c), e = sm(c.lf / 7), per = 9 + Math.floor(hash(c.s * 2) * 3), u = ((c.f + Math.floor(c.s * 5)) % per) / per;
    const up = u < 0.7 ? sm(u / 0.7) : 1 - sm((u - 0.7) / 0.3), hit = u < 0.12 ? 1 - u / 0.12 : 0;
    p.aL = blendArm(p.aL, armIK(0.1, 0.4 + 0.01 * hit, 1), e); p.hL = 'fist';
    p.aR = blendArm(p.aR, blendArm(armIK(0.14, 0.45, 1), armIK(0.33, 0.66, 1), up), e); p.hR = 'fist';
    p.lookY = 0.03; p.hd += 0.04 * Math.sin(c.f * 0.2 + c.s) + 0.02 * hit; p.y += 0.01 * hit; p.tsy += 0.015;
    return p;
  },
  ears: (c) => {   // both hands clamped over the ears, head shaking
    const p = idle(c), e = backOut(c.lf / 7), hy = SK.NECK + SK.HC * 0.98;
    p.aL = blendArm(p.aL, armIK(0.34, hy - 0.07, -1), e); p.aR = blendArm(p.aR, armIK(0.34, hy - 0.07, -1), e); p.hL = p.hR = 'open';
    p.hd = 0.09 * Math.sin(c.f * 0.6 + c.s); p.sh = 0.02; p.tsy = 0.98; p.hy = -0.01; return p;
  },
  pat: (c) => {   // proud chest pat (menepuk dada)
    const p = idle(c), e = sm(c.lf / 5), tap = Math.pow(pos(Math.sin(c.f * 0.55)), 3);
    p.aR = blendArm(p.aR, blendArm(armIK(0.12, 0.25, 1), armIK(-0.03, 0.28, 1), tap), e); p.hR = 'open'; p.aL = HIP_HAND;
    p.tsy = 1.04 + 0.01 * tap; p.hd = 0.08; p.y = 0.004 * tap; p.lL = [0.09, 0, 0, 0]; p.lR = [0.09, 0, 0, 0]; return p;
  },
  drink: (c) => {   // lifts a jug to the mouth with both hands, head back
    const p = idle(c), e = sm(c.lf / 10), g = 0.5 + 0.5 * Math.sin(c.f * 0.3);
    p.aR = blendArm(p.aR, armIK(0.31, 0.56, 1), e); p.aL = blendArm(p.aL, armIK(0.06, 0.32, 1), e); p.hR = p.hL = 'fist';
    p.hd = -0.12 * e; p.lookY = 0.02 * e; p.tsy = 1.0 + 0.01 * g; p.mouthK = e; p.bite = 1; return p;   // v4.4: the jug / whistle reaches the mouth (chars/mouth.ts)
  },
  shake: (c) => {   // shakes a tin hard in front of the chest
    const p = idle(c), e = sm(c.lf / 5), j = Math.sin(c.f * 1.6 + c.s), x = 0.05 * j;
    p.aR = blendArm(p.aR, armIK(0.06 + x, 0.3 + 0.03 * Math.cos(c.f * 1.6), 1), e); p.aL = blendArm(p.aL, armIK(0.06 - x, 0.3 - 0.03 * Math.cos(c.f * 1.6), 1), e); p.hR = p.hL = 'fist';
    p.x += 0.012 * j; p.hd = 0.04 * j; p.y = 0.006 * Math.abs(j); return p;
  },
  give: (c) => {   // hands something out to the side
    const p = idle(c), e = backOut(c.lf / 8); p.aR = blendArm(p.aR, armIK(0.36, 0.3, 1), e); p.hR = 'open'; p.aL = blendArm(p.aL, armIK(0.04, 0.27, 1), e); p.hL = 'fist';
    p.turn = 0.2 * e; p.look = 0.6 * e; p.tilt -= 0.03 * e; return p;
  },
  kentong: (c) => {   // beats a hanging slit drum at his right side (stick in the right hand), steady ronda rhythm
    const p = idle(c), e = sm(c.lf / 6), per = 9, u = ((c.f + Math.floor(c.s * 3)) % per) / per, up = u < 0.7 ? sm(u / 0.7) : 1 - sm((u - 0.7) / 0.3), hit = u < 0.12 ? 1 - u / 0.12 : 0;
    p.aR = blendArm(p.aR, blendArm(armIK(0.4, 0.5, 1), armIK(0.3, 0.74, 1), up), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e);
    p.turn = 0.35 * e; p.look = 0.7 * e; p.y += 0.006 * hit; p.hd += 0.02 * hit; return p;
  },
  hold: (c) => {   // holds something with both hands in front of the chest
    const p = idle(c), e = sm(c.lf / 6); p.aR = blendArm(p.aR, armIK(0.08, 0.29, 1), e); p.aL = blendArm(p.aL, armIK(0.06, 0.3, 1), e); p.hR = p.hL = 'fist'; return p;
  },
  // ---- kukusan (engine v4.9): saluting, both hands on the hat's rim, groping blind, thrashing on the ground, jumping, lifting the steamer off, washing it ----
  hormat: (c) => {   // a crisp salute: the open right hand at the temple (drawn in front of the face), chest out
    const p = idle(c), e = backOut(c.lf / 6), hy = SK.NECK + SK.HC * 1.0;
    p.aR = blendArm(p.aR, [2.05, 1.15, 0.2], e); p.hR = 'open'; p.aL = blendArm(p.aL, [0.05, 0.02, 0], e); p.hL = 'fist'; void hy;
    p.tsy = 1.03; p.hd = 0.02; p.tilt *= 0.3; p.y += 0.02 * Math.sin(Math.PI * cl(c.lf / 7)) * (c.lf < 7 ? 1 : 0); return p;
  },
  pegangTopi: (c) => {   // both fists on the rim of the hat, wriggling it into place
    const p = idle(c), e = sm(c.lf / 5), w = Math.sin(c.f * 0.6 + c.s), hy = SK.NECK + SK.HC * 1.3;
    p.aR = blendArm(p.aR, armIK(0.33, hy + 0.015 * w, 1), e); p.aL = blendArm(p.aL, armIK(0.33, hy - 0.015 * w, 1), e); p.hR = p.hL = 'fist'; p.hd = 0.03 * w * e; return p;
  },
  tunjukTopi: (c) => {   // both hands on the hips, chin up: "Aku Raja Kukusan!", a proud little bounce
    const p = idle(c), e = backOut(c.lf / 7), b = Math.abs(Math.sin(c.f * 0.24 + c.s));
    p.aL = blendArm(p.aL, HIP_HAND, e); p.aR = blendArm(p.aR, [1.5 + 0.12 * b, 0.55, 0.1], e); p.hR = 'open'; p.y += 0.02 * b; p.tsy = 1.03; p.hd = 0.05 * Math.sin(c.f * 0.12 + c.s); p.lL = [0.1, 0, 0, 0]; p.lR = [0.1, 0, 0, 0]; return p;
  },
  raba: (c) => {   // blind: small careful steps, both arms out in front / to the sides, hands feeling the air
    const p = walk(c, 0.35, c.pace * 0.6), e = sm(c.lf / 7), w = Math.sin(c.f * 0.2 + c.s), v = Math.cos(c.f * 0.17 + c.s);
    if (c.view === 'side') { p.aR = blendArm(p.aR, [1.45 + 0.18 * w, 0.12, 0], e); p.aL = blendArm(p.aL, [1.25 - 0.18 * v, 0.15, 0], e); }
    else { p.aR = blendArm(p.aR, [1.25 + 0.22 * w, 0.35 + 0.2 * v, 0], e); p.aL = blendArm(p.aL, [1.25 - 0.22 * v, 0.35 + 0.2 * w, 0], e); }
    p.hR = p.hL = 'open'; p.hd = 0.05 * v * e; return p;
  },
  ronta: (c) => {   // sitting in the mud and thrashing: both arms beat up and down in turn, head shaking
    const p = idle(c), e = backOut(c.lf / 5), w = Math.sin(c.f * 0.62 + c.s);
    p.aR = blendArm(p.aR, [1.95 + 0.5 * w, 0.35, 0], e); p.aL = blendArm(p.aL, [1.95 - 0.5 * w, 0.35, 0], e); p.hR = p.hL = 'open';
    p.hd = 0.08 * Math.sin(c.f * 0.5 + c.s) * e; p.tilt += 0.05 * w * e; p.y += 0.012 * Math.abs(w); return p;
  },
  lompat: (c) => {   // startled jump: arms and legs flung out, body stretched
    const p = idle(c), e = backOut(c.lf / 4), w = Math.sin(c.f * 0.9 + c.s);
    p.aR = blendArm(p.aR, [2.25 + 0.15 * w, 0.25, 0], e); p.aL = blendArm(p.aL, [2.25 - 0.15 * w, 0.25, 0], e); p.hR = p.hL = 'open';
    p.lR = [0.55 * e, -0.75 * e, 0.2, 0.1]; p.lL = [0.5 * e, -0.7 * e, 0.2, 0.15]; p.hd = -0.05 * e; p.tsy = 1.04; return p;
  },
  angkatK: (c) => {   // lifts the steamer (held in the right fist) up and away beside her, the left hand on the hip
    const p = idle(c), e = sm(c.lf / 12), w = Math.sin(c.f * 0.15 + c.s);
    p.aR = blendArm(armIK(0.3, 0.06, 1), armIK(0.4, 0.42 + 0.01 * w, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, sm(c.lf / 7)); p.hd = 0.05 * e; p.turn = 0.15 * e; return p;
  },
  jelasK: (c) => {   // explaining with the right hand, the steamer kept still at her side in the left hand
    const p = ACTS.talk(c), e = sm(c.lf / 7); p.aL = blendArm(p.aL, armIK(0.33, 0.2, 1), e); p.hL = 'fist'; return p;
  },
  diamK: (c) => {   // standing still, the steamer in the left hand, the right arm down (nothing pokes into a neighbour's close-up)
    const p = idle(c), e = sm(c.lf / 7); p.aL = blendArm(p.aL, armIK(0.33, 0.2, 1), e); p.hL = 'fist'; return p;
  },
  tunjukK: (c) => {   // pointing with the right hand, the steamer in the left
    const p = ACTS.point(c), e = sm(c.lf / 7); p.aL = blendArm(p.aL, armIK(0.33, 0.2, 1), e); p.hL = 'fist'; return p;
  },
  cuci: (c) => {   // scrubbing over a tub: bent a little, both hands rubbing low in front, out to the right side
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.7 + c.s), v = Math.cos(c.f * 0.7 + c.s);
    p.aR = blendArm(p.aR, armIK(0.3 + 0.045 * w, 0.17 + 0.02 * v, 1), e); p.aL = blendArm(p.aL, armIK(-0.04 - 0.03 * w, 0.17 - 0.02 * v, 1), e); p.hR = p.hL = 'fist';
    p.tilt -= (0.07 + 0.015 * w) * e; p.hd = 0.05 * e; p.lookY = -0.02 * e; p.y -= 0.008 * Math.abs(w) * e; return p;
  },
  // ---- pintu (engine v3.2): head scratch (bingung), forehead slap (menepuk dahi), peeling peanuts in the lap ----
  scratch: (c) => {   // right hand up at the side of the head, fingers rubbing; head tilted, puzzled
    const p = idle(c), e = backOut(c.lf / 7), hy = SK.NECK + SK.HC * 1.05, r = Math.sin(c.f * 0.9 + c.s);
    p.aR = blendArm(p.aR, armIK(0.33 + 0.015 * r, hy + 0.02 * r, -1), e); p.hR = 'open'; p.aL = blendArm(p.aL, HIP_HAND, e);
    p.hd = 0.11 * e + 0.015 * r; p.tilt -= 0.02 * e; p.brow = 0.01; return p;
  },
  facepalm: (c) => {   // the open hand claps up beside the forehead, the head jolts back, then a slow shake
    const p = idle(c), e = sm(c.lf / 4), hy = SK.NECK + SK.HC * 1.05, jolt = c.lf < 10 ? Math.sin(Math.PI * cl((c.lf - 3) / 7)) : 0;
    p.aR = blendArm(p.aR, armIK(0.35, hy, -1), e); p.hR = 'open'; p.aL = blendArm(p.aL, HIP_HAND, e);   // hand outside the (hijab) head silhouette
    p.hd = -0.08 * jolt + (c.lf > 10 ? 0.05 * Math.sin(c.f * 0.35) : 0); p.lookY = -0.01 * jolt; p.y -= 0.01 * jolt; p.tsy = 0.99; return p;
  },
  // ---- bantal (engine v3.5): shaking a pillow out hard (mengibaskan), rubbing a sore bottom, squirming restlessly in bed ----
  flap: (c) => {   // both fists high at the right, swinging hard down and up again (~2.5 swings a second); the held prop follows the hands
    const p = idle(c), e = sm(c.lf / 5), u = 0.5 + 0.5 * Math.sin(c.f * 0.55 + c.s), hit = Math.pow(1 - u, 4);
    p.aR = blendArm(p.aR, blendArm(armIK(0.3, 0.22, 1), armIK(0.26, 0.58, 1), u), e); p.aL = blendArm(p.aL, blendArm(armIK(0.18, 0.24, 1), armIK(0.16, 0.55, 1), u), e); p.hR = p.hL = 'fist';
    p.turn = 0.15 * e; p.look = 0.4 * e; p.hd = 0.05 * (u - 0.5); p.y -= 0.012 * hit; p.tsy = 1.0 - 0.02 * hit; return p;
  },
  rub: (c) => {   // the right hand round at the back of the hip, rubbing; knees bent a little, wincing hop
    const p = idle(c), e = sm(c.lf / 5), r = Math.sin(c.f * 0.8 + c.s);
    p.aR = blendArm(p.aR, armIK(0.24 + 0.015 * r, 0.04 + 0.02 * r, 1), e); p.hR = 'open'; p.aL = blendArm(p.aL, armIK(0.2, 0.3, 1), e); p.hL = 'open';
    p.turn = -0.25 * e; p.hd = 0.06 * e + 0.02 * r; p.y += 0.008 * Math.abs(Math.sin(c.f * 0.4 + c.s)); p.tsy = 0.98; return p;
  },
  squirm: (c) => {   // restless in bed: the body rolls side to side, head lolls, a hand scratches now and then
    const p = idle(c), e = sm(c.lf / 8), w = Math.sin(c.f * 0.18 + c.s), v = Math.sin(c.f * 0.31 + c.s * 2);
    p.x += 0.02 * w * e; p.hd = 0.14 * w * e; p.tilt += 0.05 * w * e; p.tsy = 0.97 + 0.02 * v;
    p.aR = blendArm(p.aR, armIK(0.16 + 0.04 * v, 0.2 + 0.05 * Math.max(0, v), 1), e); p.hR = 'open'; return p;
  },
  // ---- bintit (engine v3.6): banging on a door, bending to peek through a keyhole, rubbing an eye, washing hands, a big yawn, squatting ----
  knock: (c) => {   // the right fist hammers at head height out at the side (~3 blows a second), the left hand on the hip
    const p = idle(c), e = backOut(c.lf / 6), u = 0.5 + 0.5 * Math.sin(c.f * 0.65 + c.s), hit = Math.pow(u, 6);
    p.aR = blendArm(p.aR, [2.0 + 0.3 * u, 1.0 - 0.5 * u, 0], e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e);
    p.turn = 0.25 * e; p.look = 0.6 * e; p.hd = 0.03 * hit; p.y += 0.004 * hit; if (c.view === 'side') p.lean = 0.05 * e; return p;
  },
  peek: (c) => {   // bent forward, knees bent, one hand flat on the door, head low and forward, very still (best in side view)
    const p = idle(c), e = sm(c.lf / 10);
    p.y -= 0.05 * e; p.lL = [0.12 * e, -0.2 * e, 0.08 * e, 0]; p.lR = [0.1 * e, -0.18 * e, 0.08 * e, 0];
    if (c.view === 'side') { p.lean = 0.32 * e; p.hd = -0.08 * e; p.aR = blendArm(p.aR, [1.3, 0.5, 0], e); p.aL = blendArm(p.aL, [0.5, 0.7, 0], e); }
    else { p.tilt += 0.05 * e; p.hd = 0.08 * e; p.lookY = -0.01 * e; p.aR = blendArm(p.aR, [1.7, 0.6, 0], e); p.aL = blendArm(p.aL, HIP_HAND, e); }
    p.hR = p.hL = 'open'; p.swing = 0; return p;
  },
  kucek: (c) => {   // a loose fist rubbing round and round at the right eye, head tilted into it, the other hand limp
    const p = idle(c), e = sm(c.lf / 5), hy = SK.NECK + SK.HC * 0.95, r = Math.sin(c.f * 1.1 + c.s), q = Math.cos(c.f * 1.1 + c.s);
    p.aR = blendArm(p.aR, armIK(0.27 + 0.02 * r, hy + 0.02 * q, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e);
    p.hd = 0.1 * e + 0.02 * r; p.tsy = 0.99; return p;
  },
  wash: (c) => {   // both open hands rubbing together quickly in front of the belly (washing with soap)
    const p = idle(c), e = sm(c.lf / 5), w = Math.sin(c.f * 1.3 + c.s), v = Math.cos(c.f * 1.3 + c.s);
    p.aR = blendArm(p.aR, armIK(0.06 + 0.025 * w, 0.24 + 0.02 * v, 1), e); p.aL = blendArm(p.aL, armIK(0.06 - 0.025 * w, 0.24 - 0.02 * v, 1), e); p.hR = p.hL = 'open';
    p.hd = 0.06 * e; p.lookY = -0.015 * e; return p;
  },
  yawn: (c) => {   // a huge stretch: both arms up high, chest out, head back, then sagging
    const p = idle(c), e = backOut(c.lf / 10), sag = c.lf > 40 ? sm((c.lf - 40) / 15) : 0, k = e * (1 - sag), w = 0.06 * Math.sin(c.f * 0.2 + c.s);
    p.aL = blendArm(p.aL, [2.55 + w, 0.35, 0], k); p.aR = blendArm(p.aR, [2.55 - w, 0.35, 0], k); p.hR = p.hL = 'fist';
    p.hd = -0.1 * k; p.tsy = 1.0 + 0.04 * k; p.lookY = 0.02 * k; return p;
  },
  squat: (c) => {   // squatting on the heels (playing marbles): hips low, knees wide, forearms on the knees; the right hand flicks now and then
    const p = idle(c), e = sm(c.lf / 8), fl = Math.pow(pos(Math.sin(c.f * 0.22 + c.s * 3)), 8);
    p.y -= 0.2 * e; p.lL = [0.5 * e, -0.9 * e, 0.4 * e, 0.3 * e]; p.lR = [0.5 * e, -0.9 * e, 0.4 * e, 0.3 * e];
    p.aR = blendArm(p.aR, armIK(0.2 + 0.06 * fl, 0.12 - 0.04 * fl, 1), e); p.aL = blendArm(p.aL, armIK(0.16, 0.14, 1), e); p.hR = 'fist'; p.hL = 'fist';
    p.hd = 0.08 * e; p.lookY = -0.02 * e; p.swing = 0; return p;
  },  // ---- pelangi (engine v3.8): pointing up with both hands, hoeing a dike, staring at a raised (stiff) hand ----
  point2: (c) => {   // both arms thrust up high, index fingers out, little jabs, chin up
    const p = idle(c), e = backOut(c.lf / 7), j = Math.sin(c.f * 0.45 + c.s), jr = Math.sin(c.f * 0.45 + c.s + 1.7);
    p.aR = blendArm(p.aR, [2.55 + 0.1 * j, 0.08, 0], e); p.aL = blendArm(p.aL, [2.4 + 0.1 * jr, 0.12, 0], e); p.hR = p.hL = 'point';
    p.hd = -0.06 * e; p.lookY = 0.02 * e; p.y += 0.01 * Math.abs(j); p.brow = 0.01; return p;
  },
  cangkul: (c) => {   // both fists on a hoe handle in front at the side, lifting it and chopping it down (~0.8 chops a second), bent over
    const p = idle(c), e = sm(c.lf / 6), u = 0.5 + 0.5 * Math.sin(c.f * 0.17 + c.s), hit = Math.pow(1 - u, 5);
    p.aR = blendArm(p.aR, blendArm(armIK(0.24, 0.16, 1), armIK(0.27, 0.42, 1), u), e); p.aL = blendArm(p.aL, blendArm(armIK(0.14, 0.2, 1), armIK(0.17, 0.46, 1), u), e);
    p.hR = p.hL = 'fist'; p.hd = 0.08 * e + 0.03 * hit; p.lookY = -0.02 * e; p.tsy = 0.98 - 0.015 * hit; p.y -= 0.01 * hit;
    if (c.view === 'side') p.lean = 0.12 * e; return p;
  },
  lookHand: (c) => {   // the right fist held up beside the face, the eyes on it, a small worried tremble; the left hand open at the chest
    const p = idle(c), e = backOut(c.lf / 6), w = 0.006 * Math.sin(c.f * 1.7 + c.s);
    p.aR = blendArm(p.aR, armIK(0.46 + w, SK.NECK + SK.HC * 0.45 + w, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e); p.hL = 'fist';   // the fist held up beside the cheek, outside the head
    p.look = 0.5 * e; p.turn = 0.15 * e; p.hd = 0.05 * e; p.lookY = -0.02 * e; p.brow = 0.012 * e; return p;
  },
  garuk: (c) => {   // scratching the head with the hand held out beside it (outside a big head's silhouette), elbow high
    const p = idle(c), e = backOut(c.lf / 7), hy = SK.NECK + SK.HC * 1.0, r = Math.sin(c.f * 0.9 + c.s);
    p.aR = blendArm(p.aR, armIK(0.47 + 0.015 * r, hy + 0.025 * r, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e);
    p.hd = 0.1 * e + 0.015 * r; p.tilt -= 0.02 * e; p.brow = 0.01; return p;
  },
  // ---- nisan (engine v3.9): trembling stiff, hopping and slapping the trousers, scratching the thighs, praying, sweeping, scattering flowers ----
  gemetar: (c) => {   // the whole body shivers fast, arms stiff a little out from the sides, fists, shoulders up
    const p = idle(c), e = sm(c.lf / 5), j = Math.sin(c.f * 2.9 + c.s), j2 = Math.sin(c.f * 3.7 + c.s * 2);
    p.x += 0.011 * j * e; p.tilt += 0.03 * j2 * e; p.hd = 0.04 * j * e; p.sh = 0.02 * e; p.tsy = 0.98;
    p.aR = blendArm(p.aR, [0.32 + 0.05 * j2, 0.05, 0], e); p.aL = blendArm(p.aL, [0.32 - 0.05 * j, 0.05, 0], e); p.hR = p.hL = 'fist'; p.brow = 0.015 * e; return p;
  },
  jingkrak: (c) => {   // hopping from foot to foot, knees high, both hands slapping the trousers and flung up in turn, screaming
    const p = idle(c), e = sm(c.lf / 4), u = c.f * 0.62 + c.s, a = Math.abs(Math.sin(u)), sL = Math.sin(u), up = pos(Math.sin(u * 0.5 + 0.6));
    p.y = 0.1 * a * e; p.sq = 1 + 0.05 * a - 0.06 * (1 - a);
    p.lL = [0.05, -0.5 * pos(sL) * e, 0, 0.5 * pos(sL) * e]; p.lR = [0.05, -0.5 * pos(-sL) * e, 0, 0.5 * pos(-sL) * e];
    const slap = armIK(0.16, -0.02 + 0.05 * pos(sL), 1), fling: Arm = [2.45, 0.4, 0];
    p.aR = blendArm(p.aR, blendArm(slap, fling, up), e); p.aL = blendArm(p.aL, blendArm(armIK(0.16, -0.02 + 0.05 * pos(-sL), 1), fling, pos(-Math.sin(u * 0.5 + 0.6))), e);
    p.hR = p.hL = 'open'; p.hd = 0.08 * Math.sin(u * 0.5) * e - 0.05 * e; p.tilt += 0.05 * Math.sin(u * 0.5) * e; p.brow = 0.02 * e; p.sweat = 1; return p;
  },
  garukKaki: (c) => {   // bent a little, both hands scratching the thighs fast, wincing
    const p = idle(c), e = sm(c.lf / 5), r = Math.sin(c.f * 1.4 + c.s), r2 = Math.sin(c.f * 1.4 + c.s + 1.6);
    p.aR = blendArm(p.aR, armIK(0.11 + 0.015 * r, -0.03 + 0.05 * r, 1), e); p.aL = blendArm(p.aL, armIK(0.11 + 0.015 * r2, -0.03 + 0.05 * r2, 1), e);
    p.hR = p.hL = 'fist'; p.hd = 0.1 * e + 0.02 * r; p.lookY = -0.015 * e; p.tsy = 0.97; p.y -= 0.01 * e;
    p.lL = [0.06, -0.12 * e, 0, 0.05]; p.lR = [0.06, -0.12 * e, 0, 0.05]; p.tilt += 0.02 * r2; p.brow = 0.015; return p;
  },
  doa: (c) => {   // both hands cupped open in front of the chest (berdoa), head bowed, still
    const p = idle(c), e = sm(c.lf / 10);
    p.aR = blendArm(p.aR, armIK(0.075, 0.2, 1), e); p.aL = blendArm(p.aL, armIK(0.075, 0.2, 1), e); p.hR = p.hL = 'open';
    p.hd = 0.11 * e; p.lookY = -0.025 * e; p.x *= 0.3; p.tilt *= 0.3; return p;
  },
  nyapu: (c) => {   // sweeping with a sapu lidi in the LEFT hand (so the right stays free to point): the hand low in front, swinging; the right hand on the hip
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.32 + c.s);
    p.aL = blendArm(p.aL, armIK(0.17 + 0.07 * w, 0.06 + 0.02 * Math.abs(w), 1), e); p.aR = blendArm(p.aR, HIP_HAND, e); p.hL = 'fist';
    p.hd = 0.08 * e; p.lookY = -0.02 * e; p.tilt += 0.02 * w * e; if (c.view === 'side') p.lean = 0.1 * e; return p;
  },
  tabur: (c) => {   // a bowl of flowers in the left hand at the chest, the right hand flicking petals out low in front
    const p = idle(c), e = sm(c.lf / 6), u = Math.pow(pos(Math.sin(c.f * 0.25 + c.s)), 2);
    p.aL = blendArm(p.aL, armIK(0.12, 0.16, 1), e); p.aR = blendArm(p.aR, armIK(0.18 + 0.12 * u, 0.15 - 0.08 * u, 1), e); p.hR = u > 0.4 ? 'open' : 'fist'; p.hL = 'fist';
    p.hd = 0.09 * e; p.lookY = -0.02 * e; return p;
  },
  geleng: (c) => {   // slow disapproving head shake, hands folded low
    const p = idle(c), e = sm(c.lf / 6); p.look = 0.55 * Math.sin(c.f * 0.32 + c.s) * e; p.hd = 0.03 * Math.sin(c.f * 0.32 + c.s) * e; p.lookY = -0.01 * e; return p;
  },
  laugh: (c) => {   // laughing hard: the head thrown back, both hands up and open at the sides, bouncing
    const p = idle(c), e = backOut(c.lf / 6), b = Math.abs(Math.sin(c.f * 0.55 + c.s));
    p.aR = blendArm(p.aR, armIK(0.36, 0.5 + 0.05 * b, 1), e); p.aL = blendArm(p.aL, armIK(0.36, 0.5 + 0.05 * b, 1), e); p.hR = p.hL = 'open';
    p.hd = -0.08 * e + 0.03 * b; p.y += 0.012 * b; p.tsy = 1.0 + 0.02 * b; return p;
  },
  trip: (c) => {   // tripping forward: arms flung up and out, one leg kicked back, mouth open
    const p = idle(c), e = backOut(c.lf / 4);
    p.aR = blendArm(p.aR, armIK(0.4, 0.62, 1), e); p.aL = blendArm(p.aL, armIK(0.42, 0.5, 1), e); p.hR = p.hL = 'open';
    p.lR = [0.35 * e, -0.5 * e, 0, 0]; p.lL = [-0.1 * e, 0, 0, 0]; p.hd = -0.1 * e; return p;
  },

  peel: (c) => {   // both hands busy in front of the belly (peeling peanuts from a plate in the lap)
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.7 + c.s), v = Math.cos(c.f * 0.55 + c.s);
    p.aR = blendArm(p.aR, armIK(0.1 + 0.03 * w, 0.18 + 0.03 * v, 1), e); p.aL = blendArm(p.aL, armIK(0.08 - 0.02 * w, 0.17 - 0.02 * v, 1), e); p.hR = p.hL = 'fist';
    p.hd = 0.05 + 0.01 * Math.sin(c.f * 0.2); p.lookY = -0.012; return p;
  },
  // ---- biji (engine v4.1): both hands on the full belly (slow rub), counting on the fingers, dropping a seed from the fingertips ----
  elus: (c) => {   // sapu: stroking the side of the beard with the right hand (beside the beard, so the hand stays in front of the body), smug
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.2 + c.s);
    p.aR = blendArm(p.aR, armIK(0.25, 0.36 - 0.06 * (0.5 + 0.5 * w), 1), e); p.hR = 'open'; p.aL = blendArm(p.aL, HIP_HAND, e); p.hL = 'fist';
    p.hd = -0.04 * e; p.lookY = 0.01 * e; return p;
  },
  bersin: (c) => {   // sapu: a sneeze - head back on the in-breath, then snapping forward, shoulders jerking
    const p = idle(c), k = c.lf / 30, inB = sm(k / 0.5) * (1 - sm((k - 0.5) / 0.08)), out = k > 0.5 ? Math.exp(-(k - 0.55) * 6) : 0;
    p.hd = -0.12 * inB + 0.16 * out; p.y -= 0.02 * out; p.tsy = 1.0 + 0.02 * inB - 0.03 * out; p.lookY = 0.02 * inB - 0.03 * out;
    p.aR = blendArm(p.aR, armIK(0.2, 0.12 + 0.05 * out, 1), sm(c.lf / 5)); p.aL = blendArm(p.aL, armIK(0.2, 0.12 + 0.05 * out, 1), sm(c.lf / 5)); return p;
  },
  batuk: (c) => {   // sapu: coughing - a fist in front of the chest, head bobbing down twice a second
    const p = idle(c), e = sm(c.lf / 4), b = Math.pow(Math.abs(Math.sin(c.f * 0.33 + c.s)), 3);
    p.aR = blendArm(p.aR, armIK(0.1, 0.3, 1), e); p.hR = 'fist'; p.hd = 0.08 * b; p.y -= 0.012 * b; p.tsy = 1.0 - 0.02 * b; return p;
  },
  nyapuB: (c) => {   // sapu: sweeping in a hurry with a long broom in the LEFT hand: bigger, faster strokes
    const p = idle(c), e = sm(c.lf / 5), w = Math.sin(c.f * 0.55 + c.s);
    p.aL = blendArm(p.aL, armIK(0.2 + 0.1 * w, 0.08 + 0.02 * Math.abs(w), 1), e); p.aR = blendArm(p.aR, armIK(0.12, 0.2, 1), e); p.hL = 'fist'; p.hR = 'fist';
    p.hd = 0.06 * e; p.lookY = -0.02 * e; p.tilt += 0.04 * w * e; p.x += 0.015 * w * e; return p;
  },
  // ---- nasi (engine v3.6, merged v4.3): trembling with fists at the chest, stroking a child's head, stirring a plate, planting rice, crying at a phone ----
  // ---- keramas (engine v5.2) ----
  keramas: (c) => {   // crouching behind a basin, both hands scrubbing the hair at the temples (drawn in front of the head), the head rocking along
    const p = idle(c), e = sm(c.lf / 7), w = Math.sin(c.f * 0.75 + c.s), v = Math.sin(c.f * 0.75 + c.s + 2.4), b = Math.sin(c.f * 0.21 + c.s);
    p.lL = [0.34 * e, -0.3 * e, 0, 0.72 * e]; p.lR = [0.34 * e, -0.3 * e, 0, 0.72 * e]; p.y -= 0.05 * e;
    p.aR = blendArm(p.aR, armIK(0.3 + 0.015 * v, 0.69 + 0.03 * w, 1), e); p.aL = blendArm(p.aL, armIK(0.3 - 0.015 * w, 0.69 + 0.03 * v, 1), e); p.hR = p.hL = 'open';
    p.hd = 0.09 * b * e + 0.02 * w * e; p.tilt += 0.025 * b * e; p.hy += 0.008 * Math.abs(w); return p;
  },
  kepalaBusa: (c) => {   // crouching, hands on the knees, the head turning proudly under its foam
    const p = idle(c), e = sm(c.lf / 7), b = Math.sin(c.f * 0.16 + c.s); p.lL = [0.34 * e, -0.3 * e, 0, 0.72 * e]; p.lR = [0.34 * e, -0.3 * e, 0, 0.72 * e]; p.y -= 0.05 * e;
    p.aR = blendArm(p.aR, [1.35 + 0.12 * b, 0.55, 0], e); p.aL = blendArm(p.aL, [1.35 - 0.12 * b, 0.55, 0], e); p.hR = p.hL = 'open'; p.hd = 0.07 * b * e; p.tsy = 1.02; return p;
  },
  jongkokPeluk: (c) => {   // crouching, shivering, the fists hugged to the chest (cold water over the head)
    const p = idle(c), e = sm(c.lf / 7), j = Math.sin(c.f * 1.9 + c.s); p.lL = [0.34 * e, -0.3 * e, 0, 0.72 * e]; p.lR = [0.34 * e, -0.3 * e, 0, 0.72 * e]; p.y -= 0.05 * e;
    p.aR = blendArm(p.aR, armIK(0.03 + 0.008 * j, 0.31, 1), e); p.aL = blendArm(p.aL, armIK(0.03 - 0.008 * j, 0.31, 1), e); p.hR = p.hL = 'fist'; p.x += 0.005 * j * e; p.hd = 0.018 * j * e; p.sh += 0.012 * e; return p;
  },
  meraba: (c) => {   // crouching low, eyes shut, leaning to the right: the right hand pats and sweeps over the floor, the left hand held out for balance
    const p = idle(c), e = sm(c.lf / 9), w = Math.sin(c.f * 0.24 + c.s), tap = Math.abs(Math.sin(c.f * 0.33 + c.s));
    p.lL = [0.42 * e, -0.36 * e, 0, 0.8 * e]; p.lR = [0.42 * e, -0.36 * e, 0, 0.8 * e]; p.y -= 0.17 * e; p.tilt -= 0.27 * e + 0.02 * w * e; p.hd = 0.17 * e + 0.03 * w * e;
    p.aR = blendArm(p.aR, armIK(0.24 + 0.08 * w, -0.02 + 0.035 * tap, 1), e); p.stR = 1 + 0.5 * e; p.hR = 'open'; p.aL = blendArm(p.aL, [1.15 + 0.12 * w, 0.4, 0], e); p.hL = 'open'; return p;
  },
  angkatIjuk: (c) => {   // crouching upright again, the right fist held up beside the face with what it found, trembling, the left hand at the temple
    const p = idle(c), e = backOut(c.lf / 7), q = sm(c.lf / 6), j = Math.sin(c.f * 2.1 + c.s);
    p.lL = [0.34 * q, -0.3 * q, 0, 0.72 * q]; p.lR = [0.34 * q, -0.3 * q, 0, 0.72 * q]; p.y -= 0.05 * q;
    p.aR = blendArm(p.aR, armIK(0.47 + 0.006 * j, 0.62 + 0.006 * j, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.31, 0.68, 1), e); p.hL = 'open'; p.x += 0.005 * j * e; p.hd = -0.04 * e; p.brow = 0.012 * e; return p;
  },
  siram: (c) => {   // pouring a dipper of water over someone lower beside her: the right arm raised out to the side, the left hand on the hip
    const p = idle(c), e = backOut(c.lf / 8), w = Math.sin(c.f * 0.2 + c.s); p.aR = blendArm(p.aR, armIK(0.32, 0.74 + 0.008 * w, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e); p.hL = 'fist'; p.turn = 0.2 * e; p.look = 0.4 * e; p.hd = 0.06 * e; p.lookY = -0.015 * e; return p;
  },
  // ---- cermin (engine v5.3): patting powder on the cheeks, combing one's own hair, a torch held out, a hand on the powdered cheek ----
  bedakan: (c) => {   // the puff in the right hand taps the cheek ~3x a second (drawn in front of the face), the tin in the left hand at the chest, the head bobs a little
    const p = idle(c), e = sm(c.lf / 7), tap = tapAt(c.f), hy = SK.NECK + SK.HC * 0.72;
    p.aR = blendArm(p.aR, blendArm(armIK(0.4, hy - 0.05, 1), armIK(0.255, hy - 0.02, 1), tap), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.1, 0.2, 1), e); p.hL = 'fist'; p.hd = (0.05 - 0.035 * tap) * e; p.tsy = 1 + 0.006 * tap; p.x *= 0.4; return p; },
  sisiran: (c) => {   // combing one's own hair beside the head, slow strokes down, a small sway
    const p = idle(c), e = sm(c.lf / 8), u = (c.f * 0.045 + c.s) % 1, d = u < 0.72 ? sm(u / 0.72) : 1 - sm((u - 0.72) / 0.28), hy = SK.NECK + SK.HC * 1.45;
    p.aR = blendArm(p.aR, armIK(0.42 + 0.015 * Math.sin(d * 3), hy - 0.36 * d, d > 0.5 ? 1 : -1), e); p.aR = blendArm(armIK(0.43, hy, -1), armIK(0.43, hy - 0.36, -1), d); if (e < 1) p.aR = blendArm(idle(c).aR, p.aR, e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e); p.hd = (0.07 + 0.03 * d) * e; p.y += 0.004 * d; return p; },
  sorot: (c) => {   // a torch held out at chest height toward the side it points at, steady, the left hand on the hip
    const p = idle(c), e = backOut(c.lf / 7), w = Math.sin(c.f * 0.13 + c.s); p.aR = blendArm(p.aR, armIK(0.33, 0.3 + 0.006 * w, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e); p.turn = 0.15 * e; return p; },
  pegangPipi: (c) => {   // both hands come up beside the cheeks, small dabs, amazed
    const p = idle(c), e = backOut(c.lf / 6), w = Math.sin(c.f * 0.35 + c.s), hy = SK.NECK + SK.HC * 0.62; p.aR = blendArm(p.aR, armIK(0.3 + 0.012 * w, hy, -1), e); p.aL = blendArm(p.aL, armIK(0.3 - 0.012 * w, hy, -1), e); p.hR = p.hL = 'open'; p.hd = 0.04 * w * e; p.brow = 0.01 * e; return p; },
  tunjukCermin: (c) => {   // a kind, relaxed point to the side at chest height, the other hand on the hip
    const p = idle(c), e = backOut(c.lf / 8), w = Math.sin(c.f * 0.2 + c.s); p.aR = blendArm(p.aR, [1.25 + 0.05 * w, 0.12, 0], e); p.hR = 'point'; p.aL = blendArm(p.aL, HIP_HAND, e); p.turn = 0.2 * e; p.hd = -0.03 * e; return p; },
  nyisir: (c) => {   // combing someone's long hair: slow strokes from the crown down (the hand's place comes from PersonP.reach)
    const p = idle(c), e = sm(c.lf / 8), w = Math.sin(c.f * 0.11 + c.s); p.aR = blendArm(p.aR, armIK(0.33, 0.3, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.16, 0.22, 1), e); p.hL = 'open'; p.hd = 0.05 * e + 0.015 * w; p.lookY = -0.015 * e; p.turn = 0.12 * e; return p;
  },
  pegangRambut: (c) => {   // both hands stroking down the long side locks, looking at them, relieved
    const p = idle(c), e = sm(c.lf / 7), u = 0.5 + 0.5 * Math.sin(c.f * 0.13 + c.s); p.aR = blendArm(p.aR, armIK(0.27, 0.46 - 0.17 * u, 1), e); p.aL = blendArm(p.aL, armIK(0.27, 0.46 - 0.17 * (1 - u), 1), e); p.hR = p.hL = 'open'; p.hd = 0.05 * Math.sin(c.f * 0.09 + c.s) * e; p.lookY = -0.012 * e; return p;
  },
  bisik: (c) => {   // whispering a secret: the right hand cupped beside the mouth, leaning in
    const p = idle(c), e = backOut(c.lf / 8), w = Math.sin(c.f * 0.18 + c.s); p.aR = blendArm(p.aR, armIK(0.3, 0.58, 1), e); p.hR = 'open'; p.aL = blendArm(p.aL, armIK(0.2, 0.14, 1), e); p.hL = 'fist'; p.tilt += 0.05 * e + 0.01 * w; p.hd = 0.07 * e; p.sh += 0.01 * e; return p;
  },
  bawaSampo: (c) => {   // the shampoo held up beside the cheek in the right hand, the basin on the left hip; a cheerful bounce (walking when it moves: the stage uses 'walk' + this blend)
    const p = idle(c), e = backOut(c.lf / 7), b = Math.abs(Math.sin(c.f * 0.2 + c.s)); p.aR = blendArm(p.aR, armIK(0.42, 0.45 + 0.02 * b, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.3, 0.1, 1), e); p.hL = 'fist'; p.y += 0.008 * b; p.hd = 0.04 * Math.sin(c.f * 0.1 + c.s); return p;
  },
  gosokSapu: (c) => {   // scrubbing the head of a broom that stands in a basin at his right: both hands rub it (the right one by PersonP.reach)
    const p = idle(c), e = sm(c.lf / 7), w = Math.sin(c.f * 0.7 + c.s); p.lL = [0.2 * e, -0.15 * e, 0, 0.4 * e]; p.lR = [0.2 * e, -0.15 * e, 0, 0.4 * e];
    p.aR = blendArm(p.aR, armIK(0.42, 0.5 + 0.04 * w, 1), e); p.aL = blendArm(p.aL, armIK(0.2, 0.36, 1), e); p.hR = p.hL = 'open'; p.tilt -= 0.05 * e; p.hd = 0.05 * w * e; return p;
  },
  tunjukSapu: (c) => {   // the broom standing in the left hand beside her, the right hand pointing at it / at the child
    const p = idle(c), e = backOut(c.lf / 7), w = Math.sin(c.f * 0.24 + c.s); p.aL = blendArm(p.aL, armIK(0.36, 0.33 + 0.012 * w, 1), e); p.hL = 'fist'; p.aR = blendArm(p.aR, [1.35 + 0.06 * w, 0.15, 0], e); p.hR = 'point'; p.hd = 0.03 * w; return p;
  },
  teriak: (c) => {   // hutan: both hands cupped at the sides of the mouth, the body thrown back a little, a push with every shout
    const p = idle(c), e = backOut(c.lf / 6), w = Math.abs(Math.sin(c.f * 0.32 + c.s)); p.aR = blendArm(p.aR, armIK(0.33, 0.52 + 0.008 * w, -1), e); p.aL = blendArm(p.aL, armIK(0.33, 0.52 + 0.008 * w, -1), e); p.hR = p.hL = 'open';
    p.hd = -0.05 * e + 0.02 * w; p.tsy = 1.02 + 0.025 * w; p.y += 0.008 * w; p.sh += 0.012 * e; p.brow = 0.015; return p; },
  dengar: (c) => {   // hutan: a hand cupped behind the ear, the head tipped toward it, still
    const p = idle(c), e = backOut(c.lf / 8), w = Math.sin(c.f * 0.12 + c.s), hy = SK.NECK + SK.HC * 0.98; p.aR = blendArm(p.aR, armIK(0.42, hy - 0.05, -1), e); p.hR = 'open'; p.aL = blendArm(p.aL, HIP_HAND, e); p.hd = -0.09 * e + 0.01 * w; p.look = 0.5 * e; return p; },
  peluk: (c) => {   // hutan: clinging to a trunk, the whole body shivering
    const p = idle(c), e = sm(c.lf / 4), j = Math.sin(c.f * 2.3 + c.s), k2 = Math.sin(c.f * 3.1 + c.s * 2); p.hR = p.hL = 'open'; p.x += 0.007 * j * e; p.hd = 0.02 * k2 * e; p.sh += 0.02 * e; p.tsy = 0.98; p.lL = [0.02, 0, 0, 0]; p.lR = [0.02, 0, 0, 0]; return p; },
  gigitJ: (c) => {   // tangga: a corn cob level at the lips, a hand at each end (the left arm mirrors the solved right one in computePose), quick nibbles sliding along it
    const p = idle(c), e = sm(c.lf / 6), b = pos(Math.sin(c.f * 0.62 + c.s)); p.aR = blendArm(p.aR, armIK(0.14, 0.46, 1), e); p.aL = p.aR; p.hR = p.hL = 'fist'; p.hd = 0.035 * Math.sin(c.f * 0.13 + c.s); p.y = 0.004 * b; p.mouthK = e; p.bite = 0.82 + 0.18 * b; return p; },
  dekap: (c) => {   // tangga: both fists on the chest around the thing held in the right one, slow sleepy breathing, the head sunk to one side
    const p = idle(c), e = sm(c.lf / 10), w = Math.sin(c.f * 0.075 + c.s); p.aR = blendArm(p.aR, armIK(0.035, 0.2 + 0.006 * w, 1), e); p.aL = blendArm(p.aL, armIK(0.0, 0.265 + 0.006 * w, 1), e); p.hR = p.hL = 'fist'; p.hd = (0.17 + 0.012 * w) * e; p.lookY = -0.015 * e; p.tsy = 1 + (0.012 * w - 0.012) * e; p.sh += 0.006 * w * e; return p; },
  gemetarPeluk: (c) => {   // trembling: fists hugged to the chest, fast small shake, knees together
    const p = idle(c), e = sm(c.lf / 5), j = Math.sin(c.f * 2.3 + c.s), k2 = Math.sin(c.f * 3.1 + c.s * 2);
    p.aR = blendArm(p.aR, armIK(0.03 + 0.01 * j, 0.33, 1), e); p.aL = blendArm(p.aL, armIK(0.03 - 0.01 * j, 0.33, 1), e); p.hR = p.hL = 'fist';
    p.x += 0.008 * j * e; p.hd = 0.025 * k2 * e; p.tsy = 0.97; p.y -= 0.01 * e; p.lL = [0.0, 0, 0, 0]; p.lR = [0.0, 0, 0, 0]; return p;
  },
  elusKepala: (c) => {   // the right hand out at the side at a child's head height, stroking gently; a warm tilt of the head
    const p = idle(c), e = sm(c.lf / 8), r = Math.sin(c.f * 0.28 + c.s);
    p.aR = blendArm(p.aR, armIK(0.4 + 0.02 * r, 0.3 + 0.015 * Math.abs(r), 1), e); p.hR = 'open'; p.turn = 0.25 * e; p.look = 0.5 * e; p.hd = 0.08 * e; p.tilt -= 0.03 * e; return p;
  },
  aduk: (c) => {   // the spoon in the right hand stirs round and round low in front (a plate on the table)
    const p = idle(c), e = sm(c.lf / 6), a = c.f * 0.45 + c.s;
    p.aR = blendArm(p.aR, armIK(0.16 + 0.05 * Math.cos(a), 0.36 + 0.025 * Math.sin(a), 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.12, 0.3, 1), e);
    p.hd = 0.05 + 0.02 * Math.sin(a); p.lookY = -0.015; return p;
  },
  tanam: (c) => {   // planting rice: crouched low (knees bent), the right hand dips to the mud and comes up again, the seedlings in the left
    const p = idle(c), e = sm(c.lf / 8), u = 0.5 + 0.5 * Math.sin(c.f * 0.22 + c.s);
    p.aR = blendArm(p.aR, blendArm(armIK(0.3, -0.12, 1), armIK(0.26, -0.4, 1), u), e); p.hR = 'open'; p.aL = blendArm(p.aL, armIK(0.12, 0.2, 1), e); p.hL = 'fist';
    p.lL = [0.14, 0, 0, 0.5 * e]; p.lR = [0.14, 0, 0, 0.5 * e]; p.tsy = 0.95 - 0.02 * u; p.hd = 0.08 * e; p.lookY = -0.025 * e; return p;
  },
  nangis: (c) => {   // crying at a phone: the left hand holds it up at the chest, the right hand dabs a tissue under the eye, the shoulders hitch
    const p = idle(c), e = sm(c.lf / 7), hy = SK.NECK + SK.HC * 0.9, d = Math.sin(c.f * 0.2 + c.s), sob = Math.pow(pos(Math.sin(c.f * 0.7 + c.s)), 3);
    p.aL = blendArm(p.aL, armIK(0.04, 0.34, 1), e); p.hL = 'fist';
    p.aR = blendArm(p.aR, armIK(0.34, hy - 0.06 + 0.02 * d, -1), e); p.hR = 'fist';
    p.sh = 0.012 * sob; p.hd = 0.06 + 0.02 * d; p.lookY = -0.01; p.y += 0.004 * sob; return p;
  },
  gowes: (c) => {   // kucing: riding a bicycle (side view, with sit: hips on the saddle): pedalling legs, both hands forward on the handlebar
    const p = idle(c), ph = TAU * c.pace * c.t + c.s;
    // v4.6: legs by IK on a crank circle (chars/pedal.ts). A rider with PersonP.pedal is re-solved on the bike's own crank in computePose;
    // without it, a stand-in bike sized to the rider keeps the feet going round properly (thighs forward, knees forward)
    const g = pedalLegs(c.scale, c.scale * 1.6, -ph, 0); p.lR = g.lR; p.lL = g.lL;
    p.aR = armIK(0.31, 0.13, -1, 'side'); p.aL = armIK(0.29, 0.14, -1, 'side'); p.hR = p.hL = 'fist';
    p.lean = 0.2; p.hd = -0.06 + 0.015 * Math.sin(2 * ph); p.hy += 0.004 * Math.abs(Math.sin(ph)); p.look = 0; return p;
  },
  angkatKaki: (c) => {   // kucing: hopping on one foot, the other (broken sandal) foot held up, arms out for balance
    const p = idle(c), e = backOut(c.lf / 5), b = Math.abs(Math.sin(c.f * 0.42 + c.s));
    p.lL = [0.06, 0, 0, 0.8 * e]; p.lR = [0.02, 0, 0, 0];
    p.aR = blendArm(p.aR, armIK(0.36, 0.3 + 0.04 * b, 1), e); p.aL = blendArm(p.aL, armIK(0.36, 0.26 - 0.04 * b, 1), e); p.hR = p.hL = 'open';
    p.y += 0.035 * b * e; p.tilt += 0.06 * Math.sin(c.f * 0.21 + c.s) * e; p.hd = 0.06 * e; p.lookY = -0.015 * e; return p;
  },
  tarikTali: (c) => {   // kucing: tugging a kite string that is stuck high up (right hand up beside the head, left hand lower on the string)
    const p = idle(c), e = backOut(c.lf / 6), j = Math.pow(Math.abs(Math.sin(c.f * 0.3 + c.s)), 3);
    p.aR = blendArm(p.aR, [2.25 - 0.25 * j, 0.12 + 0.2 * j, 0], e); p.aL = blendArm(p.aL, armIK(0.3, 0.34 - 0.06 * j, 1), e); p.hR = p.hL = 'fist';
    p.hd = -0.1 * e; p.lookY = 0.03 * e; p.tilt -= 0.05 * j * e; p.y += 0.01 * j; return p;
  },
  raih: (c) => {   // sapu: reaching down to the side with the left hand (grabbing the broom leaning by the bed)
    const p = idle(c), e = backOut(c.lf / 6);
    p.aL = blendArm(p.aL, armIK(0.3, 0.05, 1), e); p.hL = 'fist'; p.tilt -= 0.05 * e; p.hd = 0.05 * e; return p;
  },
  // ---- jongkok (engine v5.6): the plate stays in the left hand in front of the chest ----
  jkDiam: (c) => { const p = idle(c), e = sm(c.lf / 6); p.aL = blendArm(p.aL, armIK(0.17, 0.155, 1), e); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.23, 0.12, 1), e); return p; },
  jkMakan: (c) => { const p = idle(c), e = sm(c.lf / 5), b = pos(Math.sin(c.f * 0.55 + c.s)); p.aL = armIK(0.17, 0.155 + 0.006 * b, 1); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.04, 0.55, 1), e); p.hR = 'fist'; p.hd = 0.05 * Math.sin(c.f * 0.27); p.y = 0.004 * b; p.mouthK = e; p.bite = 0.55 + 0.45 * b; return p; },
  jkSuap: (c) => { const p = idle(c), e = sm(c.lf / 4), w = Math.sin(c.f * 0.9); p.aL = armIK(0.17, 0.155, 1); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.035 + 0.012 * w, 0.25, 1), e); p.hR = 'fist'; p.lookY = -0.02 * e; p.hd = 0.04 * e; return p; },
  jkOmong: (c) => { const p = ACTS.talk(c); p.aL = armIK(0.17, 0.155, 1); p.hL = 'fist'; return p; },
  jkTawa: (c) => { const p = idle(c), e = backOut(c.lf / 6), b = Math.abs(Math.sin(c.f * 0.55 + c.s)); p.aL = armIK(0.17, 0.155 + 0.012 * b, 1); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.37, 0.42 + 0.05 * b, 1), e); p.hR = 'open'; p.hd = -0.08 * e + 0.03 * b; p.y += 0.01 * b; p.tsy = 1 + 0.018 * b; return p; },
  jkKaget: (c) => { const p = idle(c), e = backOut(c.lf / 4), j = Math.sin(c.f * 2.3 + c.s); p.aL = armIK(0.17, 0.17 + 0.004 * j, 1); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.38, 0.33 + 0.006 * j, 1), e); p.hR = 'open'; p.x += 0.006 * j * e; p.sh += 0.02 * e; p.tsy = 1.02; p.brow = 0.018 * e; return p; },
  jkPerut: (c) => { const p = idle(c), e = sm(c.lf / 6), r = Math.sin(c.f * 0.3 + c.s); p.aL = blendArm(p.aL, armIK(0.21, 0.2, 1), e); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.09 + 0.03 * r, 0.06 + 0.02 * Math.cos(c.f * 0.3 + c.s), 1), e); p.hR = 'open'; p.hd = 0.06 * e; p.lookY = -0.012 * e; return p; },
  bawaEmber: (c) => { const p = walk(c, 0.85), ph = TAU * c.pace * c.t + c.s * 2; p.aR = c.view === 'side' ? armIK(0.27, 0.2 + 0.008 * Math.sin(2 * ph), -1, 'side') : armIK(0.3, 0.2 + 0.008 * Math.sin(2 * ph), 1); p.hR = 'fist'; p.lean *= 0.3; return p; },   // carrying a heavy bucket in the right hand
  jkSyok: (c) => { const p = idle(c), e = backOut(c.lf / 5), j = Math.sin(c.f * 1.9 + c.s); p.aR = blendArm(p.aR, [1.35 + 0.04 * j, 1.0, 0.2], e); p.aL = blendArm(p.aL, [1.35 - 0.04 * j, 1.0, 0.2], e); p.hR = p.hL = 'open'; p.x += 0.005 * j * e; p.lookY = -0.045 * e; p.hy = -0.012 * e; p.tilt += 0.04 * e; p.brow = 0.02 * e; return p; },
  // ---- mandi (engine v5.4) ----
  menunduk: (c) => {   // the head bows: the face slides down, looking at one's own belly, the arms lifted a little off the sides
    const p = idle(c), e = sm(c.lf / 7); p.lookY = -0.06 * e; p.hy = -0.018 * e; p.look = 0; p.aR = blendArm(p.aR, [0.42, 0.25, 0], e); p.aL = blendArm(p.aL, [0.42, 0.25, 0], e); p.hR = p.hL = 'open'; return p;
  },
  gendut: (c) => {   // both hands on the sides of a huge round belly, leaning back from its weight, rocking
    const p = idle(c), e = sm(c.lf / 5), r = Math.sin(c.f * 0.2 + c.s);
    if (c.view === 'side') { p.aR = blendArm(p.aR, armIK(0.24, 0.17 + 0.01 * r, 1, 'side'), e); p.lean = -0.09 * e; p.hR = 'open'; return p; }
    p.aR = blendArm(p.aR, armIK(0.215, 0.13 + 0.012 * r, 1), e); p.aL = blendArm(p.aL, armIK(0.215, 0.13 - 0.012 * r, 1), e); p.hR = p.hL = 'open'; p.tilt += 0.03 * r * e; p.lookY = -0.012 * e; return p;
  },
  tahanTawa: (c) => {   // holding back a laugh: the right hand over the mouth, the shoulders shaking
    const p = idle(c), e = sm(c.lf / 5), b = Math.abs(Math.sin(c.f * 0.62 + c.s));
    p.aR = blendArm(p.aR, armIK(0.0, 0.552, 1), e); p.hR = 'open'; p.aL = blendArm(p.aL, armIK(0.1, 0.16, 1), e); p.hL = 'open'; p.sh += 0.012 * b * e; p.y += 0.007 * b; p.hd = 0.05 * e + 0.02 * b; return p;
  },
  tutupHidung: (c) => {   // mangga: two fingers pinch the nose, the other hand fans the air away, leaning back
    const p = idle(c), e = backOut(c.lf / 6), w = Math.sin(c.f * 0.75 + c.s);
    p.aR = blendArm(p.aR, armIK(0.035, 0.6, 1), Math.min(1, e)); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.36 + 0.05 * w, 0.42 + 0.03 * Math.abs(w), 1), e); p.hL = 'open'; p.tilt += 0.05 * e; p.hd += 0.05 * e; p.hy += 0.006 * e; return p;
  },
  gendutTinggi: (c) => {   // mangga: both arms up in alarm over the huge belly, rocking from its weight
    const p = idle(c), e = backOut(c.lf / 6), w = Math.sin(c.f * 0.5 + c.s);
    p.aR = blendArm(p.aR, [1.9 + 0.12 * w, 0.9, 0.1], e); p.aL = blendArm(p.aL, [1.9 - 0.12 * w, 0.9, 0.1], e); p.hR = p.hL = 'open'; p.tilt += 0.03 * w * e; p.brow = 0.014 * e; return p;
  },
  tarikKerah: (c) => {   // the shirt is too tight: the right hand tugs at the collar, squirming
    const p = idle(c), e = sm(c.lf / 5), w = Math.sin(c.f * 0.5 + c.s);
    p.aR = blendArm(p.aR, armIK(0.09 + 0.012 * w, 0.42 + 0.008 * w, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.12, 0.2, 1), e); p.hL = 'open'; p.tilt += 0.025 * w * e; p.hd = 0.05 * w; p.sh += 0.01 * e; return p;
  },
  angkatBaju: (c) => {   // both own hands hold the hem of the shirt up at the chest (a flat, bare belly to show)
    const p = idle(c), e = sm(c.lf / 5), r = Math.sin(c.f * 0.2 + c.s);
    p.aR = blendArm(p.aR, armIK(0.15, 0.25 + 0.004 * r, 1), e); p.aL = blendArm(p.aL, armIK(0.15, 0.25 - 0.004 * r, 1), e); p.hR = p.hL = 'fist'; p.tsy = 1.01; return p;
  },
  cuciTangan: (c) => {   // both hands held forward and low under running water, rubbing
    const p = idle(c), e = sm(c.lf / 5), w = Math.sin(c.f * 1.1 + c.s), v = Math.cos(c.f * 1.1 + c.s);
    p.aR = blendArm(p.aR, armIK(0.045 + 0.02 * w, 0.14 + 0.014 * v, 1), e); p.aL = blendArm(p.aL, armIK(0.045 - 0.02 * w, 0.14 - 0.014 * v, 1), e); p.hR = p.hL = 'open'; p.hd = 0.05 * e; p.lookY = -0.014 * e; return p;
  },
  perut: (c) => {
    const p = idle(c), e = sm(c.lf / 6), r = Math.sin(c.f * 0.22 + c.s);
    p.aR = blendArm(p.aR, armIK(0.1 + 0.02 * r, 0.16, 1), e); p.aL = blendArm(p.aL, armIK(0.1 - 0.02 * r, 0.17, 1), e); p.hR = p.hL = 'open';
    p.hd = 0.06 * e; p.tsy = 0.99 + 0.01 * r; p.lookY = -0.015 * e; return p;
  },
  hitung: (c) => {
    const p = idle(c), e = sm(c.lf / 5), b = Math.floor(c.f / 14 + c.s) % 2;
    p.aR = blendArm(p.aR, armIK(0.3, 0.42 + 0.03 * b, 1), e); p.hR = b ? 'point' : 'open'; p.aL = blendArm(p.aL, armIK(0.22, 0.3, 1), e); p.hL = 'open';
    p.hd = 0.04 * Math.sin(c.f * 0.2 + c.s); return p;
  },
  buang: (c) => {
    const p = idle(c), e = sm(c.lf / 5), d = pos(Math.sin(c.f * 0.28 + c.s));
    p.aR = blendArm(p.aR, armIK(0.26, 0.36 - 0.08 * d, 1), e); p.hR = 'point'; p.lookY = -0.02 * e; p.hd = 0.05 * e; return p;
  },
  gigit: (c) => {   // biji: holds a watermelon slice to the mouth and bites, chewing (v4.4: the slice's tip meets the lips, chars/mouth.ts)
    const p = idle(c), e = sm(c.lf / 6), b = pos(Math.sin(c.f * 0.5 + c.s));
    p.aR = blendArm(p.aR, armIK(0.1, 0.45, 1), e); p.hR = 'fist'; p.hd = 0.04 * b - 0.02; p.y = 0.004 * b; p.mouthK = e; p.bite = b; return p;
  },
  // ---- payung (engine v4.8): the umbrella held up beside the head (hand outside the big head, prop 'payung*' leans in over it), twirling
  //      with it (bounce, the umbrella rocking; the stage flips the view front / side / back for the spin), the closed umbrella held in
  //      front of the chest, the baby cradled in Ibu's arms (right hand under the baby, left hand at its head), laughing / pointing with it ----
  payung: (c) => {
    const p = idle(c), e = backOut(c.lf / 7), w = Math.sin(c.f * 0.3 + c.s);
    p.aR = blendArm(p.aR, armIK(0.43, 0.62 + 0.01 * w, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.2, 0.16, 1), e); p.hL = 'fist';
    p.hd = 0.03 * w; return p;
  },
  putar: (c) => {
    const p = idle(c), e = backOut(c.lf / 5), b = Math.abs(Math.sin(c.f * 0.42 + c.s)), w = Math.sin(c.f * 0.42 + c.s);
    p.aR = blendArm(p.aR, armIK(0.43, 0.63 + 0.02 * b, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, [1.15 + 0.25 * w, 0.4, 0], e); p.hL = 'open';
    p.y += 0.03 * b * e; p.hd = 0.08 * w; p.tilt += 0.05 * w; p.lL = [0.12, 0, 0, 0.3 * b]; p.lR = [0.12, 0, 0, 0.3 * (1 - b)]; return p;
  },
  payungHold: (c) => {
    const p = idle(c), e = sm(c.lf / 6); p.aR = blendArm(p.aR, armIK(0.16, 0.24, 1), e); p.aL = blendArm(p.aL, armIK(0.08, 0.2, 1), e); p.hR = p.hL = 'fist'; return p;
  },
  payungTinggi: (c) => {   // the umbrella held as high as a kid can (over a grown-up beside him): right fist beside the top of the head
    const p = idle(c), e = backOut(c.lf / 7), w = Math.sin(c.f * 0.3 + c.s);
    p.aR = blendArm(p.aR, armIK(0.36, 0.76 + 0.01 * w, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.2, 0.18, 1), e); p.tsy = 1.02; p.lookY = 0.01; return p;
  },
  jalanPayung: (c) => {   // walking with the umbrella held high
    const p = walk(c, 0.8); p.aR = armIK(0.36, 0.76, -1); p.hR = 'fist'; p.tsy = 1.02; return p;
  },
  jalanPayungR: (c) => {   // walking with the umbrella held up beside the head
    const p = walk(c, 0.8); p.aR = armIK(0.43, 0.62, -1); p.hR = 'fist'; return p;
  },
  tutupMata: (c) => {   // the left hand claps over the left eye (shocked), the right hand keeps what it holds in front
    const p = idle(c), e = backOut(c.lf / 5), hy = SK.NECK + SK.HC * 0.98;
    p.aL = blendArm(p.aL, armIK(0.34, hy + 0.02, -1), e); p.hL = 'open'; p.aR = blendArm(p.aR, armIK(0.16, 0.24, 1), sm(c.lf / 5)); p.hR = 'fist';
    p.hd = -0.06 * e; p.y += 0.01 * Math.sin(Math.PI * cl(c.lf / 6)); return p;
  },
  gendong: (c) => {
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.12 + c.s);
    p.aR = blendArm(p.aR, armIK(0.1, 0.15, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(-0.1, 0.24, 1), e); p.hL = 'open';
    p.x += 0.012 * w; p.hd = 0.05 * w + 0.03; p.tilt += 0.015 * w; return p;
  },
  gendongTawa: (c) => {
    const p = idle(c), e = sm(c.lf / 5), b = pos(Math.sin(c.f * 0.6 + c.s));
    p.aR = blendArm(p.aR, armIK(0.1, 0.15, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(-0.1, 0.25, 1), e); p.hL = 'open';
    p.hd = -0.09 * e + 0.03 * b; p.lookY = 0.012 * e; p.y += 0.012 * b; p.tsy = 1 + 0.015 * b; return p;
  },
  gendongTunjuk: (c) => {
    const p = idle(c), e = backOut(c.lf / 8), jab = 0.06 * Math.pow(pos(Math.sin(c.f * 0.26 + c.s)), 6);
    p.aR = blendArm(p.aR, armIK(0.1, 0.15, 1), sm(c.lf / 5)); p.hR = 'fist'; p.aL = blendArm(p.aL, [1.45 + jab, 0.08, 0], e); p.hL = 'point';
    p.turn = -0.2 * e; p.look = -0.7 * e; p.brow = 0.008; return p;
  },
  // ---- ceker (engine v5.0) ----
  gigitB: (c) => {   // like gigit (the right hand's chicken foot at the lips), the left hand holding a book out beside the body
    const p = idle(c), e = sm(c.lf / 6), b = pos(Math.sin(c.f * 0.5 + c.s));
    p.aR = blendArm(p.aR, armIK(0.1, 0.45, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.42, 0.3, 1), e); p.hL = 'fist'; p.mouthK = e; p.bite = 0.7 + 0.3 * b; return p;
  },
  lihatTangan: (c) => {   // both hands held up in front beside the cheeks, fingers up, the eyes going from one to the other, a small tremble
    const p = idle(c), e = backOut(c.lf / 7), w = 0.008 * Math.sin(c.f * 1.6 + c.s), g = Math.sin(c.f * 0.13 + c.s);
    p.aR = blendArm(p.aR, armIK(0.4 + w, 0.4, -1), e); p.aL = blendArm(p.aL, armIK(0.4 - w, 0.4, -1), e); p.aR[2] = -0.35 * e; p.aL[2] = -0.35 * e; p.hR = p.hL = 'open';
    p.look = 0.8 * g * e; p.turn = 0.25 * g * e; p.lookY = -0.02 * e; p.hd = 0.05 * g * e; p.brow = 0.014 * e; return p;
  },
  kepak: (c) => {   // flapping both arms like a chicken: elbows out, hands up and down, a bounce
    const p = idle(c), e = backOut(c.lf / 5), w = Math.sin(c.f * 0.85 + c.s), b = Math.abs(Math.sin(c.f * 0.42 + c.s));
    p.aR = blendArm(p.aR, [1.5 + 0.55 * w, 0.75 + 0.25 * w, 0], e); p.aL = blendArm(p.aL, [1.5 + 0.55 * w, 0.75 + 0.25 * w, 0], e); p.hR = p.hL = 'open';
    p.y += 0.03 * b * e; p.hd = 0.05 * Math.sin(c.f * 0.4 + c.s); p.brow = 0.02 * e; return p;
  },
  tulis: (c) => {   // writing at a desk: head bowed over the page, the left hand resting on it (the right hand is sent to the pen point by PersonP.reach)
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.5 * c.pace + c.s);
    p.aR = blendArm(p.aR, armIK(0.08, 0.14, 1), e); p.aL = blendArm(p.aL, armIK(0.17, 0.13, 1), e); p.hR = p.hL = 'fist'; p.hd = 0.07 * e + 0.015 * w; p.lookY = -0.028 * e; p.tilt += 0.012 * w * e; p.x *= 0.3; return p;
  },
  pegangBuku: (c) => {   // both hands hold an open book up in front of the chest (the prop sits in the LEFT hand, use dir 1)
    const p = idle(c), e = backOut(c.lf / 7), w = Math.sin(c.f * 0.16 + c.s);
    p.aL = blendArm(p.aL, armIK(0.2, 0.235 + 0.004 * w, 1), e); p.aR = blendArm(p.aR, armIK(0.215, 0.235 + 0.004 * w, 1), e); p.hR = p.hL = 'fist'; p.lookY = -0.012 * e; return p;
  },
  jelasB: (c) => {   // the book in the left hand at the chest, the right hand explaining: open palm beating softly, now and then a pointed finger
    const p = idle(c), e = backOut(c.lf / 8), w = Math.sin(c.f * 0.2 + c.s), q = Math.pow(pos(Math.sin(c.f * 0.11 + c.s)), 2);
    p.aL = blendArm(p.aL, armIK(0.24, 0.2, 1), e); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.36 + 0.02 * w, 0.3 + 0.05 * q, 1), e); p.hR = q > 0.6 ? 'point' : 'open'; p.hd = 0.03 * w; p.turn = 0.12 * e; return p;
  },
  tawaB: (c) => {   // laughing kindly with the book in the left hand, the right hand near the chest, shoulders bobbing
    const p = idle(c), e = backOut(c.lf / 6), b = Math.abs(Math.sin(c.f * 0.5 + c.s));
    p.aL = blendArm(p.aL, armIK(0.24, 0.2, 1), e); p.hL = 'fist'; p.aR = blendArm(p.aR, armIK(0.12, 0.27 + 0.02 * b, 1), e); p.hR = 'open'; p.hd = -0.07 * e + 0.03 * b; p.y += 0.01 * b; p.tsy = 1 + 0.018 * b; p.sh += 0.01 * b; return p;
  },
  adukPanci: (c) => {   // stirring a big pot on the table with a ladle: the right fist high over the rim going round, the left hand on the hip
    const p = idle(c), e = sm(c.lf / 6), a = c.f * 0.2 + c.s;
    p.aR = blendArm(p.aR, armIK(0.24 + 0.055 * Math.cos(a), 0.47 + 0.02 * Math.sin(a), 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, HIP_HAND, e); p.hL = 'fist'; p.hd = 0.05 + 0.015 * Math.sin(a); p.lookY = -0.015 * e; return p;
  },
  bawaMangkuk: (c) => {   // walking toward the camera with the bowl steady in both hands (view 'front', dir 1; ends in 'hidang' without a jump)
    const p = walk(c, 0.8), w = Math.sin(c.f * 0.14 + c.s); p.aL = armIK(0.14, 0.2 + 0.004 * w, 1); p.aR = armIK(0.15, 0.17 + 0.004 * w, 1); p.hR = p.hL = 'fist'; p.tilt *= 0.5; return p;
  },
  hidang: (c) => {   // holding a bowl out in front with both hands (the prop in the LEFT hand, use dir 1)
    const p = idle(c), e = 1, w = Math.sin(c.f * 0.14 + c.s);
    p.aL = blendArm(p.aL, armIK(0.14, 0.2 + 0.004 * w, 1), e); p.aR = blendArm(p.aR, armIK(0.15, 0.17 + 0.004 * w, 1), e); p.hR = p.hL = 'fist'; p.hd = 0.02 * w; return p;
  },
  kuku: (c) => {   // v4.7 kuku: biting the nails - curled right hand, FINGERTIPS at the lips (chars/mouth.ts '#kuku'), tiny nibbles, shoulders up
    const p = idle(c), e = sm(c.lf / 6), b = 0.55 + 0.45 * pos(Math.sin(c.f * 0.9 + c.s)), n = Math.sin(c.f * 0.45 + c.s);
    p.aR = blendArm(p.aR, armIK(0.08, 0.46, 1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, armIK(0.1, 0.2, 1), e); p.hL = 'fist';
    p.sh += 0.012 * e; p.lookY = -0.01 * e; p.hd = 0.03 * n - 0.03; p.y = 0.002 * b; p.mouthK = e; p.bite = b; return p;
  },
  remas: (c) => {   // v4.7 kuku: nervous, both hands squeezing the hem of the shirt in front of the belly (twisting it)
    const p = idle(c), e = sm(c.lf / 6), w = Math.sin(c.f * 0.35 + c.s);
    p.aR = blendArm(p.aR, armIK(0.055 + 0.012 * w, 0.02 + 0.01 * w, 1), e); p.aL = blendArm(p.aL, armIK(0.05 - 0.012 * w, 0.025 - 0.01 * w, 1), e);
    p.hR = p.hL = 'fist'; p.sh += 0.008 * e; p.hd = 0.025 * w; p.lookY = -0.006 * e; return p;
  },
  angkat: (c) => {   // v4.7 kuku: lifts a trophy high in the right hand (held upright), left hand open and waving, a little bounce
    const p = idle(c), w = Math.sin(c.f * 0.35 + c.s), e = backOut(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(0.5 + 0.01 * w, SK.NECK + SK.HC * 1.05 + 0.015 * w, -1), e); p.hR = 'fist'; p.aL = blendArm(p.aL, [1.25 + 0.2 * w, 0.6, 0], e); p.hL = 'open';   // the trophy held up BESIDE the head (big-head kids hide a hand above the head)
    p.y = 0.012 * pos(Math.sin(c.f * 0.35)); p.hd = 0.04 * w; return p;
  },
  eat: (c) => {   // nibbles a piece held at the mouth (crunch)
    const p = idle(c), e = sm(c.lf / 6), b = pos(Math.sin(c.f * 0.5 + c.s));
    p.aR = blendArm(p.aR, armIK(0.04 + 0.03 * (1 - b), 0.58 - 0.04 * (1 - b), 1), e); p.hR = 'fist'; p.hd = 0.05 * Math.sin(c.f * 0.25); p.y = 0.004 * b; p.mouthK = e; p.bite = b; return p;
  },
};
function blendArm(a: Arm, b: Arm, k: number): Arm { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }


/** both hands on the cart handle bar (world), solved per view by 2-bone IK; weight c.hold.k blends from the action's own arms */
function applyGrip(p: Pose, c: PersonP, view: View, dir: number, cam: THREE.Vector3, S: number) {
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), h = c.hold!, sc = (h.sc ?? 1) * CART_K, k = h.k ?? 1; if (k <= 0) return;
  const side = view === 'side', sq = Math.sqrt(p.sq), sx = dir * S / sq, sy = S * p.sq;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y, tr = -p.lean + p.tilt;
  const right = [Math.cos(yaw), -Math.sin(yaw)], r = h.ry;
  const hx = h.p[0] - 0.3 * sc * Math.cos(r), hz = h.p[2] + 0.3 * sc * Math.sin(r), bz = [Math.sin(r), Math.cos(r)];
  const local = (t: number): [number, number] => {
    let wx = hx + bz[0] * t * sc, wz = hz + bz[1] * t * sc, wy = 1.0 * sc;
    // billboard parallax: slide the handle point along the camera ray onto the character's (vertical) plane -> hand and bar coincide on screen
    const nx = Math.sin(yaw), nz = Math.cos(yaw), den = (wx - cam.x) * nx + (wz - cam.z) * nz;
    if (Math.abs(den) > 1e-4) { const k2 = Math.min(3, Math.max(0.3, ((c.p[0] - cam.x) * nx + (c.p[2] - cam.z) * nz) / den)); wx = cam.x + (wx - cam.x) * k2; wz = cam.z + (wz - cam.z) * k2; wy = cam.y + (wy - cam.y) * k2; }
    wx -= c.p[0]; wz -= c.p[2];
    const x = (wx * right[0] + wz * right[1]) / sx - p.x, y = (wy + 0.03) / sy - hipY;
    return [x * Math.cos(-tr) - y * Math.sin(-tr), x * Math.sin(-tr) + y * Math.cos(-tr)];
  };
  let a = local(-0.12), b = local(0.12);
  if (a[0] > b[0]) [a, b] = [b, a];                       // a = left-most (screen), b = right-most
  if (side) { a = b = local(0); }
  const solve = (t: [number, number], s: number, shx: number, st: number): Arm => {
    const [u, e] = ik(s * t[0], t[1], s * shx, SK.SY * p.tsy + p.sh, SK.UA * st, SK.FA * st, side ? -1 : 1); return [u, e, 0];
  };
  const hL = solve(a, side ? 1 : -1, side ? -0.025 : -SK.SX, p.stL), hR = solve(b, 1, side ? 0.02 : SK.SX, p.stR);
  p.aL = blendArm(p.aL, hL, k); p.aR = blendArm(p.aR, hR, k); p.hL = p.hR = 'fist';
}

/** ceker (engine v5.0): right-arm angles that put the fist on a world point as seen by the camera (the point slides along the camera ray onto the card's plane) */
function reachArm(p: Pose, c: PersonP, view: View, dir: number, cam: THREE.Vector3, S: number, left = false): Arm {
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), side = view === 'side', sx = dir * S / Math.sqrt(p.sq), sy = S * p.sq, T = (left ? c.reachL : c.reach)!.p;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH, hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y, tr = -p.lean + p.tilt;
  const nx = Math.sin(yaw), nz = Math.cos(yaw), den = (T[0] - cam.x) * nx + (T[2] - cam.z) * nz, k = Math.abs(den) > 1e-4 ? Math.min(3, Math.max(0.3, ((c.p[0] - cam.x) * nx + (c.p[2] - cam.z) * nz) / den)) : 1;
  const wx = cam.x + (T[0] - cam.x) * k - c.p[0], wy = cam.y + (T[1] - cam.y) * k - c.p[1], wz = cam.z + (T[2] - cam.z) * k - c.p[2];
  const x = (wx * Math.cos(yaw) - wz * Math.sin(yaw)) / sx - p.x, y = wy / sy - hipY, q: [number, number] = [x * Math.cos(-tr) - y * Math.sin(-tr), x * Math.sin(-tr) + y * Math.cos(-tr)];
  if (left) { const [u, e] = ik(side ? q[0] : -q[0], q[1], side ? -0.025 : SK.SX, SK.SY * p.tsy + p.sh, SK.UA * p.stL, SK.FA * p.stL, side ? -1 : 1); return [u, e, 0]; }
  const [u, e] = ik(q[0], q[1], side ? 0.02 : SK.SX, SK.SY * p.tsy + p.sh, SK.UA * p.stR, SK.FA * p.stR, side ? -1 : 1); return [u, e, 0];
}

/** ENGINE v1.1 CARRY: a carried basket never goes into the floor. If the hanging hand would put the basket bottom (hand - 0.34,
 *  same point as camera.charPts basket) below 2 cm, the carrying arm bends (2-bone IK) to lift the hand just enough. */
function applyCarry(p: Pose, c: PersonP, view: View, S: number) {
  const side = view === 'side', sy = S * p.sq, tr = -p.lean + p.tilt;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;
  const rot = (x: number, y: number, a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const shx = side ? 0.02 : SK.SX, shY = SK.SY * p.tsy + p.sh, a = p.aR, st = p.stR;
  // FK of the right hand (hip-relative, same as camera.charPts)
  const sh = rot(shx, shY, tr); let ang = tr + a[0];
  const el = rot(0, -SK.UA * st, ang); ang += a[1];
  const wr = rot(0, -SK.FA * st, ang); ang += a[2];
  const hd = rot(0, -0.035, ang);
  const hx = sh[0] + el[0] + wr[0] + hd[0], hy = hipY + sh[1] + el[1] + wr[1] + hd[1];
  const need = 0.34 + (0.02 - c.p[1]) / sy;
  if (hy >= need) return;
  // target wrist point in the torso frame, relative to the hips
  const ty = need + 0.035 - hipY, t = rot(hx, ty, -tr);
  const [u, e] = ik(t[0], t[1], shx, shY, SK.UA * st, SK.FA * st, side ? -1 : 1);
  p.aR = [u, e, 0];
}

function viseme(f: number, s: number): Vis {
  const k = Math.floor((f + s * 5) / 3), h = hash(k * 7.13 + s);
  if (Math.floor((f + s * 11) / 3) % 6 === 5) return 'M';
  return h < 0.12 ? 'M' : h < 0.55 ? 'A' : h < 0.8 ? 'E' : 'O';
}
export function computePose(c: PersonP, f: number, view: View, dir: number, cam?: THREE.Vector3): Pose {
  const L = LOOKS[c.who], s = c.seed ?? (c.who.length * 1.37 + c.p[0] * 3.1 + c.p[2] * 1.7);
  const ctx: Ctx = {f, t: f / 30, lf: c.lf ?? f, s, view, pace: c.pace ?? 1.45, dir, pointUp: !!c.pointUp, scale: L.scale ?? 1};
  let p = ACTS[c.act ?? 'idle'](ctx); p.expr = c.expr ?? 'neutral';
  if (c.from && (c.k ?? 1) < 1) {
    const q = ACTS[c.from.act]({...ctx, lf: 999}); q.expr = c.from.expr ?? p.expr;
    p = blend(q, p, sm(c.k ?? 1));
  }
  if (c.act === 'eat' || c.act === 'gigit' || c.act === 'jkMakan') p.vis = Math.floor((f + s * 3) / 4) % 2 ? 'M' : 'E';
  if (c.act === 'kuku') p.vis = Math.floor((f + s * 3) / 5) % 3 ? 'E' : 'M';   // v4.7: teeth nibbling the nails
  if (c.talk) { p.vis = viseme(f, s); p.hd += 0.03 * Math.sin(f * 0.37 + s); p.hy += 0.005 * Math.abs(Math.sin(f * 0.5 + s)); p.brow += 0.012 * Math.pow(pos(Math.sin(f * 0.21 + s)), 3); }
  if (c.hold && cam) applyGrip(p, c, view, dir, cam, L.scale ?? 1);
  if (c.basket && !c.hold) applyCarry(p, c, view, L.scale ?? 1);
  // v4.6 PEDAL: a rider on a bike keeps both feet on its pedals in every act (pedalling, stopped, waving), solved on the bike's crank
  if (c.pedal && view === 'side') { const g = pedalLegs(L.scale ?? 1, c.pedal.k, c.pedal.a, p.y); p.lL = g.lL; p.lR = g.lR; }
  if (c.sit) { if (c.act === 'gowes' || (c.pedal && view === 'side')) { /* kucing: pedalling legs kept, hips on the saddle */ } else if (view === 'side') { p.lL = [1.45, -1.4, 0, 0]; p.lR = [1.4, -1.35, 0, 0]; }   /* v4.6: side-view sitting = thighs FORWARD (+), shins down (was mirrored: knees behind the hips) */ else { p.lL = [0.16, 0, 0, 0.82]; p.lR = [0.16, 0, 0, 0.82]; }
    // FACES: hips stay on the chair seat (0.5 m) with the short legs dangling, independent of leg length
    const dr = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH; p.y += SEAT_HIP - Math.max(dr(p.lL), dr(p.lR)); }
  // jongkok (engine v5.6): squat, cross-legged, fallen: the hips are solved from the legs, the feet stay on the floor
  if (c.jongkok || c.sila || c.terduduk) { const k = c.sila || c.terduduk ? 1 : sm(c.jongkok!), T: Leg = c.sila ? [1.42, -2.86, 0, 0] : c.terduduk ? [1.2, 0.12, 0.2, 0] : view === 'side' ? [2.05, -2.35, 0, 0] : [1.98, -2.14, 0, 0], B = (l: Leg): Leg => l.map((v, i) => lerp(v, T[i], k)) as Leg; p.lL = B(p.lL); p.lR = B(p.lR); p.y *= 1 - 0.6 * k; }
  // FACES: gaze -> pupils + 3/4 turn + head roll (RC: 7/10 faces look off-lens toward the partner/object, heads tilt 5-15 deg)
  if (view !== 'side') {
    let g: number | null = null;
    if (c.gaze === 'cam') g = 0;
    else if (c.gaze && cam) { const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), dx = (c.gaze[0] - c.p[0]) * Math.cos(yaw) - (c.gaze[2] - c.p[2]) * Math.sin(yaw);
      g = cl(dx / 0.9, -1, 1) * dir * (view === 'back' ? -1 : 1); }
    const a = c.from && (c.k ?? 1) < 1 ? sm(c.k ?? 1) : 1;
    if (g !== null) { p.look = lerp(p.look, g, a); p.turn = lerp(p.turn, 0.55 * g, a); p.hd += -0.13 * g + (c.gaze === 'cam' ? 0.05 * (hash(s) - 0.5) : 0); }
    else { const d0 = hash(s * 1.9) > 0.5 ? 1 : -1; p.turn += 0.22 * d0; p.look += 0.35 * d0; p.hd += -0.05 * d0; }   // never dead-front symmetric
  }
  if (c.look !== undefined) p.look = c.look;
  if (c.turn !== undefined) p.turn = c.turn;
  if (c.sweat) p.sweat = 1;
  if (c.reachL && cam && view !== 'back') p.aL = blendArm(p.aL, reachArm(p, c, view, dir, cam, L.scale ?? 1, true), cl(c.reachL.k ?? 1));
  if (c.reach && cam && view !== 'back') p.aR = blendArm(p.aR, reachArm(p, c, view, dir, cam, L.scale ?? 1), cl(c.reach.k ?? 1));
  // v4.4 mouth sync: the right hand's prop meets the mouth (after gaze / turn / head tilt are final; back view: the mouth is unseen)
  if (p.mouthK > 0.001 && view !== 'back') {
    const sol = solveMouthArm(p, view === 'side', L.headK ?? 1, p.stR, biteKey(c.act, c.held?.R), c.heldRot ?? 0);
    p.aR = blendArm(p.aR, sol, cl(p.mouthK, 0, 1)); if (c.act === 'gigitJ' && view !== 'side') { p.aL = p.aR; p.hL = 'fist'; } if (p.mouthK > 0.5) p.hR = 'fist';
  }
  return p;
}

const SEAT_HIP = 0.5;   // chair seat (street.tsx: top at 0.47) + cushion of the body sack

// ---------- rendering ----------
const NOINK = 3;
const unit = new THREE.PlaneGeometry(1, 1);
const blobGeo = new THREE.CircleGeometry(1, 28);
const blobMat = new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.26, depthWrite: false});
const mats = new Map<string, THREE.MeshBasicMaterial>();
const TINT = new THREE.Color('#ffffff');
const FAR = 0.74;
/** FACES: heads + face layers take only FACE_LIT of the scene tint (RC faces stay white in every light) */
const FACE_LIT = 0.2, WHITE = new THREE.Color('#ffffff');
const isFace = (k: string) => /^(head|eyes|brows|mouth|acc)/.test(k);
const tintOf = (m: THREE.MeshBasicMaterial, k: string) => { const far = k.endsWith('#far'); if (isFace(k)) m.color.copy(WHITE).lerp(TINT, FACE_LIT).multiplyScalar(far ? 0.93 : 1); else m.color.copy(TINT).multiplyScalar(far ? FAR : 1); };
/** global light tint of all characters (mood: warm store -> blue night) */
export function setCharTint(c: THREE.Color) { TINT.copy(c); mats.forEach((m, k) => tintOf(m, k)); }
function mat(p: PartTex, far = false) {
  const k = p.key + (far ? '#far' : ''); let m = mats.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial({map: p.tex, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, toneMapped: !isFace(k)}); tintOf(m, k); mats.set(k, m); }   // FACES: toneMapped off -> no tone-map grey on white faces
  return m;
}
const Part: React.FC<{p: PartTex; x?: number; y?: number; z?: number; sx?: number; sy?: number; far?: boolean}> = ({p, x = 0, y = 0, z = 0, sx = 1, sy = 1, far}) =>
  <mesh geometry={unit} material={mat(p, far)} position={[(p.w / 2 - p.ax) * sx + x, (p.ay - p.h / 2) * sy + y, z]} scale={[p.w * sx, p.h * sy, 1]} layers={NOINK} />;
const IF: React.FC<{t: InkFill; sy?: number; far?: boolean; z?: number}> = ({t, sy = 1, far, z = 0}) => <><Part p={t.ink} sy={sy} far={far} z={z} /><Part p={t.fill} sy={sy} far={far} z={z + 0.0015} /></>;

const ZT: Record<View, {lL: number; lR: number; body: number; aL: number; aR: number; head: number}> = {
  front: {lL: 0, lR: 0.0004, body: 0.012, aL: 0.02, aR: 0.026, head: 0.036},
  side: {lL: -0.009, lR: 0.004, body: 0.012, aL: -0.004, aR: 0.026, head: 0.036},
  back: {lL: 0, lR: 0.0004, body: 0.012, aL: 0.003, aR: 0.006, head: 0.036},
};

/** kukusan (engine v4.9): acts whose hand at the head is drawn IN FRONT of the face / hat */
const TEXT_PROPS = new Set<string>(['sampo']);   // v5.2: a prop with words on it never reads mirrored
const FRONT_R = new Set<string>(['tutupHidung', 'teriak', 'tahanTawa', 'hormat', 'pegangTopi', 'keramas', 'meraba', 'bedakan', 'pegangPipi']), FRONT_L = new Set<string>(['gigitJ', 'teriak', 'pegangTopi', 'pegangPipi', 'keramas', 'angkatIjuk']);
/** keramas (engine v5.2): the foam's height scale for busa 0..1 and its top over the head centre (head units) */
export const busaSy = (k: number) => 0.24 + 0.76 * k, busaTop = (k: number) => BUSA_Y0 + BUSA_H * busaSy(k);
/** the worn steamer: rim height over the head centre (head units) for slide 0..1, and its lift */
export const kukusanY = (k: {slide: number; up?: number}) => 0.15 - 0.135 * k.slide + (k.up ?? 0);
export const Character: React.FC<{c: PersonP; f: number; cam: THREE.Vector3; vel?: THREE.Vector3 | null}> = ({c: c0, f, cam, vel}) => {
  const c = c0.as ? {...c0, who: c0.as} : c0;
  const L = LOOKS[c.who], S = L.scale ?? 1, hk = L.headK ?? 1, big = !!L.bigArms;
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);
  // ---- view from motion relative to the camera: across = side view (facing the way it moves), toward = front, away = back
  let view: View = c.view && c.view !== 'auto' ? c.view : 'front', dir = c.dir ?? 1;
  const sp = vel ? Math.hypot(vel.x, vel.z) : 0;
  if (vel && sp > 0.0015) {
    const vx = (vel.x * Math.cos(yaw) - vel.z * Math.sin(yaw)) / sp, vz = (vel.x * Math.sin(yaw) + vel.z * Math.cos(yaw)) / sp;
    if (!c.view || c.view === 'auto') view = Math.abs(vx) > 0.6 ? 'side' : vz >= 0 ? 'front' : 'back';
    if (c.dir === undefined) dir = vx >= 0 ? 1 : -1;
  }
  if (c.heading && c.dir === undefined) dir = c.heading[0] * Math.cos(yaw) - c.heading[1] * Math.sin(yaw) >= 0 ? 1 : -1;   // kucing v4.5
  if (view !== 'side' && c.dir === undefined) dir = 1;
  // pelangi (engine v3.8): aim = mirror the card so a pointing / waving arm reaches toward the gaze target on screen
  if (c.aim && c.dir === undefined && view !== 'side' && Array.isArray(c.gaze)) { const g = c.gaze as V3; dir = (g[0] - c.p[0]) * Math.cos(yaw) - (g[2] - c.p[2]) * Math.sin(yaw) >= 0 ? 1 : -1; }
  if (c.aimL && c.dir === undefined && view !== 'side' && Array.isArray(c.gaze)) { const g = c.gaze as V3; dir = (g[0] - c.p[0]) * Math.cos(yaw) - (g[2] - c.p[2]) * Math.sin(yaw) >= 0 ? -1 : 1; }
  const p = computePose(c, f, view, dir, cam);
  const side = view === 'side', back = view === 'back', sg = side ? 1 : -1, Z = ZT[view];
  // ---- textures (cached)
  const thigh = limbTex('leg', SK.T), shin = limbTex('shin', SK.S),   /* SHAPE: tapered lower segments */ foot = footTex(side ? 'side' : 'front', L.shoe ?? '#2a1d1a', L.outfit === 'dress');
  const ua = limbTex(big ? 'bigU' : 'arm', SK.UA, FACE), fa = limbTex(big ? 'bigF' : 'fore', SK.FA, FACE);
  const ex = EXPR[p.expr], eyeK = p.blink && ex.e !== 'closed' && ex.e !== 'happy' ? (ex.e === 'wink' ? 'wink' : 'blink') : ex.e;
  // ---- ground solve: the lower foot stays on the floor
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;
  const torsoRot = -p.lean + p.tilt;
  const leg = (l: Leg, s: number, x: number, z: number, far: boolean) => (
    <group position={[x, 0, z]} rotation={[0, 0, s * l[0]]}>
      <IF t={thigh} sy={1 - l[3]} far={far} />
      <group position={[0, -SK.T * (1 - l[3]), 0]} rotation={[0, 0, s * l[1]]}>
        <IF t={shin} far={far} />
        <group position={[0, -SK.S, 0]} rotation={[0, 0, -s * (l[0] + l[1]) + s * l[2]]}><IF t={foot} far={far} z={0.0002} /></group>
      </group>
    </group>);
  const legF = c.sila || c.terduduk ? 0.0146 : 0;   // jongkok: crossed / stretched legs lie in front of the shirt
  const cekK = Array.isArray(c.ceker) ? c.ceker : [c.ceker ?? 0, c.ceker ?? 0];
  const arm = (a: Arm, s: number, x: number, z: number, far: boolean, st: number, hand: HandK, basket: boolean, held?: string) => {
    const ht = handTex(hand, big, FACE), comp = -(torsoRot + s * (a[0] + a[1] + a[2]));
    return (
      <group position={[x, SK.SY * p.tsy + p.sh, z]} rotation={[0, 0, s * a[0]]}>
        <IF t={ua} sy={st} far={far} />
        <group position={[0, -SK.UA * st, 0]} rotation={[0, 0, s * a[1]]}>
          <IF t={fa} sy={st} far={far} />
          <group position={[0, -SK.FA * st, 0]} rotation={[0, 0, s * a[2]]}>
            {(x > 0 ? cekK[1] : cekK[0]) > 0.02 ? <group scale={[backOut(x > 0 ? cekK[1] : cekK[0]), backOut(x > 0 ? cekK[1] : cekK[0]), 1]}><Part p={cekerHandTex()} sx={x > 0 ? -1 : 1} z={0.0016} far={far} /></group> : <IF t={ht} far={far} z={0.0004} />}
            {basket && <group rotation={[0, 0, comp + p.swing]}><Part p={basketTex()} z={-0.0012} far={far} /></group>}
            {held && (UPRIGHT_PROPS.has(held) ? <group rotation={[0, 0, comp + (c.heldRot ?? 0) * (x > 0 ? 1 : -1)]}><Part p={propTex(held)} sx={TEXT_PROPS.has(held) ? dir : x > 0 ? -1 : 1} z={0.0009} far={far} /></group>
              : <group rotation={[0, 0, -s * 1.25]}><Part p={propTex(held)} z={0.0009} far={far} /></group>)}
          </group>
        </group>
      </group>);
  };
  const shx = side ? [-0.025, 0.02] : [-SK.SX, SK.SX], hipx = side ? [-0.012, 0.012] : [-SK.HX, SK.HX];
  const turn = side ? 1.15 : p.turn, rx = SK.RX * hk, ry = SK.RY * hk;
  const hat = hatTex(c.who, view);
  const drip = (f * 0.004) % 0.09;
  return (
    <group position={c.p} rotation={[0, yaw, 0]}>
      <mesh geometry={blobGeo} material={blobMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006 + (c.tanah === undefined ? 0 : c.tanah - c.p[1]), 0]} scale={[0.27 * S, 0.15 * S, 1]} />
      <group position={[0, (c.lift ?? 0) * S, 0]} rotation={[0, 0, c.roll ?? 0]}>
      <group scale={[dir * S / Math.sqrt(p.sq), S * p.sq, S]}>
        <group position={[0, hipY, 0]}>
          {leg(p.lL, sg, hipx[0], legF || Z.lL, side)}
          {leg(p.lR, 1, hipx[1], legF ? legF + 0.0022 : Z.lR, false)}
          <group position={[p.x, 0, 0]} rotation={[0, 0, torsoRot]}>
            <Part p={bodyTex(c.who, view)} z={Z.body} sy={p.tsy} />
            {(c.mud ?? 0) > 0.5 && !back && <Part p={c.mud! > 1.5 ? lumpurTex('body') : mudTex('body')} z={Z.body + 0.002} sy={p.tsy} />}
            {c.singkap && !back && !side && <Part p={singkapTex(c.who)} z={Z.body + 0.003} sy={p.tsy} />}
            {c.gurita && !back && <group scale={[side ? 0.9 : 1, 1, 1]}><Part p={guritaTex(c.who, c.gurita.mode, Math.floor(f * (c.gurita.liar ? 1.5 : 0.7)) % GUR_N, c.gurita.mode === 'benjol' ? 0 : Math.round(8 * cl(c.gurita.k ?? 1)), !!c.gurita.liar, c.gurita.pj ?? 0.36, c.gurita.mata)} z={Z.body + 0.0068} /></group>}
            {(c.buncit ?? 0) > 0.02 && !back && <group position={[side ? 0.1 : 0, PERUT_Y - 0.02 * (1 - c.buncit!) + (c.buncit! > 1 ? 0.13 * (c.buncit! - 1) : 0), Z.body + 0.0045]} scale={[c.buncit!, c.buncit!, 1]}><Part p={perutTex(c.who, view, c.buka ? 'buka' : 'baju', (c.mud ?? 0) > 0.5)} /></group>}
            {arm(p.aL, sg, shx[0], !back && !side && FRONT_L.has(c.act ?? '') ? Z.head + 0.013 : Z.aL, side, p.stL, p.hL, false, c.held?.L)}
            {arm(p.aR, 1, shx[1], (p.mouthK > MOUTH_FRONT || FRONT_R.has(c.act ?? '')) && !back ? Z.head + 0.013 : Z.aR, false, p.stR, p.hR, !!c.basket, c.held?.R)}   {/* v4.4: hand at the mouth = in front of the face */}
            <group position={[0, SK.NECK * p.tsy + p.sh * 0.6 + p.hy, Z.head]} rotation={[0, 0, p.hd]}>
              <group position={[0, SK.HC * hk, 0]}>
                {/* keramas (engine v5.2): long hair behind the body (over it from behind); it hangs down and swings a little behind the head's movement */}
                {L.hairStyle === 'panjang' && <group position={[0, 0, (back ? 0.024 : 0.009) - Z.head]} rotation={[0, 0, -(torsoRot + p.hd) * 0.75 + 0.022 * Math.sin(f * 0.13 + (c.seed ?? 1) * 2)]}><Part p={rambutTex(c.who, view, !!c.debu)} /></group>}
                <Part p={headTex(c.who, view, c.bedak ?? 0)} />
                {c.debu && <group scale={[hk, hk, 1]}><Part p={debuTex()} z={0.0045} /></group>}
                {(c.busa ?? 0) > 0.02 && <group scale={[hk, hk, 1]}><group position={[0, BUSA_Y0, 0.007]} rotation={[0, 0, -p.hd * 0.35 + 0.02 * Math.sin(f * 0.31)]} scale={[Math.min(1, 0.55 + 0.9 * c.busa!) * (1 + 0.012 * Math.sin(f * 0.5)), busaSy(c.busa!) * (1 + 0.018 * Math.sin(f * 0.43 + 1)), 1]}><Part p={busaTex()} y={-BUSA_Y0} /></group>
                  {(c.bendera ?? 0) > 0.02 && <group position={[0.02, busaTop(c.busa!) - 0.05, 0.0065]} rotation={[0, 0, 0.1 * Math.sin(f * 0.35)]} scale={[backOut(c.bendera!), backOut(c.bendera!), 1]}><Part p={benderaTex()} /></group>}</group>}
                {(c.busaMata ?? 0) > 0.02 && !back && <group scale={[hk, hk * (0.3 + 0.7 * sm(c.busaMata!)), 1]} position={[0, 0.03 * (1 - sm(c.busaMata!)), 0]}><Part p={busaMataTex()} z={0.0068} /></group>}
                {/* FACES: 3/4 turn - features slide up to ~0.16 m*turn toward the look side and compress; eyes sit low and close under the brows */}
                {!back && <group position={[(side ? 0.12 : 0.16) * turn * hk, p.lookY * hk, 0.002]} scale={[hk * (1 - 0.22 * Math.min(1, Math.abs(turn))), hk, 1]}>
                  <Part p={eyesTex(eyeK, p.look * 2.2)} x={p.look * 0.024} y={-0.004} z={0.001} />
                  <Part p={browsTex(ex.b)} x={p.look * 0.014} y={0.066 + p.brow + 0.05 * Math.min(1, Math.max(c.bengkak?.[0] ?? 0, c.bengkak?.[1] ?? 0))} z={0.0015} />
                  {beardTex(c.who) && <Part p={beardTex(c.who)!} y={0.0} z={0.0005} />}
                  <Part p={mouthTex(ex.m, p.vis)} x={p.look * 0.016 + (side ? 0.012 : 0)} y={-0.112} z={0.001} />
                  <Part p={accTex(c.who)} z={0.002} />
                  {c.bengkak && ([-1, 1] as const).map((s, i) => c.bengkak![i] > 0.03 && <group key={'bk' + s} position={[s * 0.09 + p.look * 0.012, -0.002, 0.0026 + 0.0002 * i]} scale={[c.bengkak![i], c.bengkak![i], 1]}><Part p={bengkakTex(s)} /></group>)}
                  {c.corong && <Part p={corongTex()} x={0.05} y={-0.118} z={0.0045} />}
                  {(c.stye ?? 0) > 0.05 && <Part p={styeTex(c.stye!)} x={-0.075 + p.look * 0.024} y={0.03} z={0.0025} />}
                </group>}
                {(c.mud ?? 0) > 0.5 && !back && <group scale={[hk, hk, 1]}><Part p={c.mud! > 1.5 ? lumpurTex('head') : mudTex('head')} z={0.0045} /></group>}
                {(c.daun ?? 0) > 0.02 && <group scale={[hk * backOut(c.daun!), hk * backOut(c.daun!), 1]}><Part p={daunTex(1, view)} y={p.hat} z={0.006} /></group>}
                {(c.jengger ?? 0) > 0.02 && <group scale={[hk * backOut(c.jengger!), hk * backOut(c.jengger!), 1]}><Part p={jenggerTex()} y={p.hat} z={-0.004} /></group>}
                {c.kukusan && <group position={[(c.kukusan.rot ?? 0) * -0.1, kukusanY(c.kukusan) * hk + p.hat, 0.0065]} rotation={[0, 0, c.kukusan.rot ?? 0]} scale={[hk, hk, 1]}><Part p={c.kukusan.baskom ? baskomKepTex() : kukusanTex()} /></group>}
                {c.helm && <group position={[0, (c.helm.up ?? 0) + p.hat, 0.0066]} scale={[hk, hk, 1]}><Part p={helmTex(c.helm.visor ?? 0)} /></group>}
                {hat && <Part p={hat} y={p.hat} x={side ? 0.01 : 0} z={0.006} />}
                {p.sweat > 0.5 && !back && <Part p={sweatTex()} x={rx * (c.kukusan ? 1.04 : 0.92)} y={ry * (c.kukusan ? -0.12 : 0.45) - drip} z={0.008} />}
              </group>
            </group>
          </group>
        </group>
      </group>
      </group>
    </group>
  );
};
