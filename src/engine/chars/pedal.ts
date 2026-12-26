// PEDAL (engine v4.6, kucing fix): one bicycle geometry shared by the bike card (kits) and the rider's legs (rig act 'gowes'), so the
// feet ride ON the pedals: thighs forward, knees bending forward, each foot going round the crank circle, the cranks drawn on the bike
// turning with the wheels (crank angle comes from the distance rolled, so the legs, cranks and wheels never drift apart).
//   bike card space (metres at k = 1, +x = forward, y up, ground 0): rider's hip on the saddle at HIP, bottom bracket BB, crank CR.
//   The rig's legs are short (SK.T + SK.S = 0.36, x look scale): BB sits high and close so a kid (scale 0.62, k 1) and an adult on
//   an ontel (scale 0.97, k 1.5) both reach the low pedal with ~0.9 leg length and never fold the knee past ~120 deg at the top.
import {SK} from './charparts';

export const BIKE = {HIP: [0, 0.42] as [number, number], BB: [0.06, 0.235] as [number, number], CR: 0.045, WR: 0.17, GEAR: 2.2};
/** crank angle (rad, card space, 0 = near pedal forward, decreasing = pedalling forward) from the distance the bike has rolled */
export const crankAngle = (dist: number, k: number) => 0.6 - dist / (BIKE.WR * k * BIKE.GEAR);
/** where the sole touches the pedal, relative to the ankle, in the foot's frame (rig units): the ball of the foot */
const BALL: [number, number] = [0.05, -SK.FH];
export type PedalP = {k: number; a: number};
export type Leg4 = [number, number, number, number];

/** foot pitch through the stroke: heel drops at the front, toes point down at the back */
export const footPitch = (a: number) => -0.1 + 0.16 * Math.cos(a);
/** the pedal point (card space) of the near (+0) or far (+PI) crank */
export const pedalPt = (k: number, a: number): [number, number] => [BIKE.BB[0] + BIKE.CR * Math.cos(a), BIKE.BB[1] + BIKE.CR * Math.sin(a)];

/** ankle target in rig units relative to the hip joint (hx = the leg's hip x, hy = the rig's hip lift above the saddle) */
export function ankleTarget(S: number, k: number, a: number, hx: number, hy: number): [number, number] {
  const [px, py] = pedalPt(k, a), f = k / S, ph = footPitch(a), c = Math.cos(ph), s = Math.sin(ph);
  const bx = BALL[0] * c - BALL[1] * s, by = BALL[0] * s + BALL[1] * c;
  return [(px - BIKE.HIP[0]) * f - bx - hx, (py - BIKE.HIP[1]) * f - by - hy];
}
/** 2-bone leg IK (knee forward): [hip, knee, foot pitch, 0] in the rig's side-view leg convention (+ = forward) */
export function legTo(tx: number, ty: number, pitch: number): Leg4 {
  const T = SK.T, Sh = SK.S, d = Math.min(Math.max(Math.hypot(tx, ty), Math.abs(T - Sh) + 1e-3), T + Sh - 1e-3);
  const base = Math.atan2(tx, -ty);
  const A = Math.acos(Math.min(1, Math.max(-1, (T * T + d * d - Sh * Sh) / (2 * T * d))));
  const B = Math.acos(Math.min(1, Math.max(-1, (T * T + Sh * Sh - d * d) / (2 * T * Sh))));
  return [base + A, -(Math.PI - B), pitch, 0];
}
/** forward kinematics of a side-view leg: ankle position relative to the hip joint (rig units) */
export function ankleOf(l: Leg4): [number, number] {
  const T = SK.T * (1 - l[3]);
  return [T * Math.sin(l[0]) + SK.S * Math.sin(l[0] + l[1]), -T * Math.cos(l[0]) - SK.S * Math.cos(l[0] + l[1])];
}
/** the side-view hip x of the far (lL) and near (lR) leg, as drawn by the rig */
export const HIPX: [number, number] = [-0.012, 0.012];
/** both legs on the pedals: lR = near leg on the near crank (angle a), lL = far leg on the far crank (a + PI) */
export function pedalLegs(S: number, k: number, a: number, hy: number): {lL: Leg4; lR: Leg4} {
  const n = ankleTarget(S, k, a, HIPX[1], hy), fr = ankleTarget(S, k, a + Math.PI, HIPX[0], hy);
  return {lR: legTo(n[0], n[1], footPitch(a)), lL: legTo(fr[0], fr[1], footPitch(a + Math.PI))};
}
