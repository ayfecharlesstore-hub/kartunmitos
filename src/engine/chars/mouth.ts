// ENGINE v4.4 MOUTH SYNC: a hand-to-mouth act (eat, gigit, drink) brings the BITE POINT of the held prop to the mouth.
// Before v4.4 the right arm was drawn BEHIND the head card (ZT.aR < ZT.head), so acts parked the food beside the cheek or ear
// (gigit), or the hand vanished behind the face (eat, drink: the spoon, the whistle). Now:
//   1. the act sets pose.mouthK (0..1, its fade-in) and pose.bite (1 = at the lips, 0 = pulled away while chewing);
//   2. computePose solves the right arm with 2-bone IK so the prop's bite point lands just under the mouth, for every look,
//      head size (headK), turn / look / head tilt, front and side view (back view: unchanged, the mouth is not seen);
//   3. the right arm is drawn IN FRONT of the head while mouthK > MOUTH_FRONT.
// The stability checker (MOUTH, hard) recomputes the gap for every real frame. Pure math: no React, no canvas (node-safe).
import {SK, UPRIGHT_PROPS} from './charparts';

/** acts that bring the right hand (and what it holds) to the mouth - check_stability flags any of them that does not */
export const MOUTH_ACTS = new Set(['gigitJ', 'eat', 'gigit', 'drink', 'kuku', 'gigitB', 'jkMakan']);
/** v4.7 kuku (nail biting): no prop; the solver aims the FINGERTIPS of the curled hand ('#kuku') at the lips */
export const biteKey = (act: string | undefined, held?: string) => (act === 'kuku' ? '#kuku' : held);
/** fingertips of the right fist: this far beyond the wrist along the hand (m, torso frame) */
export const FINGERTIP = 0.034;
/** arm drawn in front of the head above this mouthK (fades in / out cleanly: the hand is far from the face below it) */
export const MOUTH_FRONT = 0.15;
/** bite point of each held prop: canvas metres from the prop's grip anchor (x right, y DOWN, as in its propTex drawing),
 *  and `gap` = how far under the mouth centre that point sits (x head size). Props not listed bite at the grip (warned). */
export const BITE: Record<string, {x: number; y: number; gap?: number}> = {
  semangka: {x: 0, y: -0.17}, kulit: {x: 0, y: 0.0},          // the red tip of the slice / the eaten rind
  kerupuk: {x: 0.12, y: 0.0}, tempe: {x: 0.1, y: 0.0},         // the far end of the piece
  sendokk: {x: 0, y: 0.12},                                     // the bowl of the spoon
  peluit: {x: -0.045, y: 0.0, gap: 0.0},                        // the whistle's mouthpiece, in the mouth
  kendi: {x: 0, y: -0.03, gap: 0.0},                            // the jug's spout (tip it with heldRot)
  rujak: {x: 0.16, y: -0.03, gap: 0.1}, kacang: {x: 0.16, y: -0.03, gap: 0.1}, piring: {x: 0.16, y: -0.02, gap: 0.1},   // plates: under the chin
  rambutan: {x: 0, y: 0.25, gap: 0.03},
  esteh: {x: 0.03, y: -0.118, gap: 0.0},                       // kucing: the straw's tip, in the mouth
  ceker: {x: 0, y: -0.17, gap: 0.0}, tulangceker: {x: 0, y: -0.17, gap: 0.0},   // v5.0 ceker: the toe tips between the lips
  suapnasi: {x: 0, y: -0.145, gap: 0.015},                     // v5.4 mandi: the top of the handful of rice, in the mouth
  kepalnasi: {x: 0, y: -0.1, gap: 0.02},                       // v5.6 jongkok: the top of the rice ball at the lips
  mangga: {x: 0, y: -0.19, gap: 0.0}, manggaG: {x: 0, y: -0.115, gap: 0.0}, manggaM: {x: 0, y: -0.19, gap: 0.0},   // v6.6 mangga: the top of the fruit between the lips
  pisangK: {x: 0, y: -0.2, gap: 0.0}, pisangG: {x: 0, y: -0.108, gap: 0.0}, pisangH: {x: 0, y: -0.155, gap: 0.0},   // v5.9 monyet: the tip of the banana between the lips
  jagung: {x: -0.15, y: -0.03, gap: 0.02}, jagungG: {x: -0.15, y: -0.02, gap: 0.02},   // v6.1 tangga: the middle of the level cob at the lips, a hand at each end
  '#kuku': {x: 0, y: 0, gap: 0.012},                           // v4.7 kuku: the fingertips between the lips (nail biting)
};
export const LIP = 0.03;        // default: the bite point touches the lower lip (x head size), the mouth stays visible above it
export const CHEW = 0.045;      // pulled away (down / out) at bite = 0

type MP = {tsy: number; sh: number; hy: number; hd: number; turn: number; look: number; lookY: number; lean: number; tilt: number; bite: number};
const rot = (x: number, y: number, a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

/** mouth centre in the torso frame (origin at the hips, before the torso tilt), exactly as Character draws it */
export function mouthPoint(p: MP, side: boolean, hk: number): [number, number] {
  const turn = side ? 1.15 : p.turn, sxk = hk * (1 - 0.22 * Math.min(1, Math.abs(turn)));
  const mx = (side ? 0.12 : 0.16) * turn * hk + sxk * (p.look * 0.016 + (side ? 0.012 : 0));
  const my = SK.HC * hk + p.lookY * hk - 0.112 * hk;
  const [rx, ry] = rot(mx, my, p.hd);
  return [rx, SK.NECK * p.tsy + p.sh * 0.6 + p.hy + ry];
}
/** where the bite point should be: under the mouth (gap), pulled down/out while chewing */
export function mouthTarget(p: MP, side: boolean, hk: number, held?: string): [number, number] {
  const m = mouthPoint(p, side, hk), g = (BITE[held ?? '']?.gap ?? LIP) * hk, ch = CHEW * (1 - p.bite);
  const [dx, dy] = rot(0.4 * ch, -(g + ch), p.hd);
  return [m[0] + dx, m[1] + dy];
}
function ik(tx: number, ty: number, sx: number, sy: number, L1: number, L2: number, bend: 1 | -1): [number, number] {
  const cl = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const dx = tx - sx, dy = ty - sy, d = cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const A = Math.acos(cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), B = Math.acos(cl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  return [Math.atan2(dx, -dy) + bend * A, -bend * (Math.PI - B)];
}
/** right arm (s = 1): shoulder, wrist (= prop grip) and the held prop's bite point in the torso frame */
export function rightArmPts(a: number[], st: number, p: MP, side: boolean, held?: string, heldRot = 0) {
  const sh: [number, number] = [side ? 0.02 : SK.SX, SK.SY * p.tsy + p.sh];
  const e = rot(0, -SK.UA * st, a[0]), w = rot(0, -SK.FA * st, a[0] + a[1]);
  const wr: [number, number] = [sh[0] + e[0] + w[0], sh[1] + e[1] + w[1]];
  const b = BITE[held ?? ''] ?? {x: 0, y: 0}, tr = -p.lean + p.tilt, sum = a[0] + a[1] + a[2];
  if (held === '#kuku') { const [fx, fy] = rot(0, -FINGERTIP, sum); return {sh, wr, bite: [wr[0] + fx, wr[1] + fy] as [number, number]}; }
  // Character: upright props are counter-rotated upright (comp) and mirrored in the right hand; others turn -1.25 rad in the hand
  const up = held ? UPRIGHT_PROPS.has(held) : false;
  const [ox, oy] = up ? rot(-b.x, -b.y, -tr + heldRot) : rot(b.x, -b.y, sum - 1.25);
  return {sh, wr, bite: [wr[0] + ox, wr[1] + oy] as [number, number]};
}
/** right-arm angles that put the bite point of `held` on the mouth target (3 fixed-point passes, converges to < 1 mm) */
export function solveMouthArm(p: MP, side: boolean, hk: number, st: number, held?: string, heldRot = 0): [number, number, number] {
  const T = mouthTarget(p, side, hk, held), sh: [number, number] = [side ? 0.02 : SK.SX, SK.SY * p.tsy + p.sh];
  let tgt: [number, number] = [T[0], T[1]], a: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < 4; i++) {
    const [a0, a1] = ik(tgt[0], tgt[1], sh[0], sh[1], SK.UA * st, SK.FA * st, 1); a = [a0, a1, 0];
    const q = rightArmPts(a, st, p, side, held, heldRot);
    tgt = [tgt[0] + T[0] - q.bite[0], tgt[1] + T[1] - q.bite[1]];
  }
  return a;
}
/** distance (m, torso frame) between the bite point the arm really reaches and the mouth target */
export function mouthGap(a: number[], st: number, p: MP, side: boolean, hk: number, held?: string, heldRot = 0): number {
  const T = mouthTarget(p, side, hk, held), q = rightArmPts(a, st, p, side, held, heldRot);
  return Math.hypot(q.bite[0] - T[0], q.bite[1] - T[1]);
}
