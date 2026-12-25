// STABILITY CHECKER (animation quality): finds glitches a viewer feels as a "jump" before anything is rendered.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/check_stability.ts      (gates.ts runs it too)
// Every real frame is compared with its neighbours. Hard cuts (take starts), whip edits and impact kicks are exempt -
// those are intentional. Everything else must move smoothly.
//   CAMJUMP  (hard) the camera position / direction / lens pops for one or two frames inside a continuous take
//   POP      (hard) a person in view teleports (> 0.3 m in one frame) without a cut
//   SNAP     (hard) a person in view switches pose with no cross-fade (use seq(..) or set from + k) without a cut
//   CAMSHAKE (warn) the camera reverses direction again and again (high-frequency wobble) inside a take
//   APPEAR   (warn) a person pops into / out of view without a cut (fine if it is a deliberate magic pop with a SFX)
//   MOUTH    (hard, v4.4) an eat / gigit / drink act (MOUTH_ACTS) whose held prop's bite point is not at the mouth once the act
//            has faded in (gap > 0.025 m x head size), or the act does not take the hand to the mouth at all; also run alone by
//            tools/mouth_check.ts. MOUTHPROP (warn) a prop held in such an act has no BITE entry in chars/mouth.ts (bites at the grip)
//   PEDAL    (hard, v4.6) a rider on a bike (PersonP.pedal, or act 'gowes'): each foot's ball must sit on its pedal (<= 1.5 cm, world),
//            the hips on the saddle (<= 2 cm), both thighs forward, knees bending forward and between 20 and 123 deg; also run alone
//            by tools/pedal_check.ts. PEDALNONE (warn) a 'gowes' rider with no pedal (legs on a stand-in crank, no bike to match);
//            PEDALFAST (warn) the crank turns > 0.6 rad in one frame (reads as a blur / backwards spin)
import * as THREE from 'three';
import {TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
import {camAt, applyCam, oldF, charPts, ASPECT, CUTS, WHIP_EDITS, inWhip, KICKS, viewOf} from '../camera/camera';
import {computePose} from '../chars/rig';
import {LOOKS} from '../chars/charparts';
import {MOUTH_ACTS, BITE, mouthGap, biteKey} from '../chars/mouth';
import {BIKE, HIPX, ankleOf, pedalPt, footPitch} from '../chars/pedal';
import {SK} from '../chars/charparts';

export type StabIssue = {kind: string; f: number; key: string; msg: string};
const near = (fr: number, ts: number[], pad: number) => ts.some((t) => Math.abs(fr - t * 30) <= pad);
const median = (a: number[]) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };

export function stability(): StabIssue[] {
  const out: StabIssue[] = [];
  const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
  // ---- sample every real frame ----
  type Fr = {p: THREE.Vector3; q: THREE.Quaternion; fov: number; key: string; people: Map<string, {p: THREE.Vector3; act?: string; k: number; inView: boolean; inCar: boolean}>};
  const F: Fr[] = [];
  for (let fr = 0; fr < TOTAL; fr++) {
    const rt = fr / 30, f = oldF(rt), c = camAt(rt); applyCam(cam, c);
    const st = stage(f), vel = velocities(f, st), seen = new Map<string, number>(), people = new Map<string, any>();
    st.people.forEach((p, i) => {
      const n = (seen.get(p.who) ?? 0) + 1; seen.set(p.who, n);
      if (p.bg && Math.abs(p.p[0] - c.p.x) > 32) return;
      const h = charPts(p, f, c.p, vel[i]).head.clone().project(cam);
      people.set(`${p.who}#${n}`, {p: new THREE.Vector3(...p.p), act: p.act, k: p.k ?? 1, inView: h.z < 1 && Math.abs(h.x) < 1.05 && Math.abs(h.y) < 1.05, inCar: !!p.inCar});
    });
    F.push({p: c.p.clone(), q: cam.quaternion.clone(), fov: c.fov, key: c.key, people});
  }
  // frames that may change abruptly on purpose
  const cutF = (fr: number) => near(fr, CUTS, 1.01);
  const exempt = (fr: number) => cutF(fr) || inWhip(fr / 30) || inWhip((fr - 1) / 30) || near(fr, WHIP_EDITS, 7) || KICKS.some((k) => fr >= k.t * 30 - 1 && fr <= k.t * 30 + 11);

  // ---- camera: per-frame deltas ----
  const dP = F.map((x, i) => (i ? x.p.distanceTo(F[i - 1].p) : 0));
  const dA = F.map((x, i) => (i ? x.q.angleTo(F[i - 1].q) * 180 / Math.PI : 0));
  const dF = F.map((x, i) => (i ? Math.abs(x.fov - F[i - 1].fov) : 0));
  const spike = (d: number[], i: number, abs: number) => {
    if (d[i] < abs) return false;
    const nb: number[] = []; for (let j = i - 3; j <= i + 3; j++) if (j !== i && j > 0 && j < d.length && !exempt(j)) nb.push(d[j]);
    return d[i] > 3.5 * median(nb) + abs * 0.5;   // much bigger than the motion around it = a pop
  };
  for (let i = 1; i < F.length; i++) {
    if (exempt(i)) continue;
    const why: string[] = [];
    if (spike(dP, i, 0.04)) why.push(`position ${dP[i].toFixed(3)} m in 1 frame`);
    if (spike(dA, i, 0.6)) why.push(`direction ${dA[i].toFixed(2)} deg in 1 frame`);
    if (spike(dF, i, 0.4)) why.push(`fov ${dF[i].toFixed(2)} deg in 1 frame`);
    if (why.length) out.push({kind: 'CAMJUMP', f: i, key: F[i].key, msg: why.join(', ')});
  }
  // high-frequency wobble: the frame-to-frame motion flips direction >= 4 times within 12 frames (with visible amplitude)
  for (let i = 12; i < F.length; i++) {
    if (exempt(i)) continue;
    let flips = 0, amp = 0;
    for (let j = i - 10; j <= i; j++) {
      if (exempt(j) || exempt(j - 1)) { flips = 0; break; }
      const a = F[j].p.clone().sub(F[j - 1].p), b = F[j - 1].p.clone().sub(F[j - 2].p);
      if (a.length() > 0.004 && b.length() > 0.004 && a.dot(b) < 0) { flips++; amp = Math.max(amp, a.length()); }
    }
    if (flips >= 4) out.push({kind: 'CAMSHAKE', f: i, key: F[i].key, msg: `${flips} direction reversals in 10 frames (max ${amp.toFixed(3)} m/frame)`});
  }

  // ---- people ----
  for (let i = 1; i < F.length; i++) {
    if (cutF(i)) continue;
    const A = F[i - 1].people, B = F[i].people;
    for (const [id, b] of B) {
      const a = A.get(id);
      if (!a) { if (b.inView && !b.inCar) out.push({kind: 'APPEAR', f: i, key: F[i].key, msg: `${id} appears in view without a cut`}); continue; }
      if (!(a.inView || b.inView) || b.inCar || a.inCar) continue;
      const d = a.p.distanceTo(b.p);
      if (d > 0.3) out.push({kind: 'POP', f: i, key: F[i].key, msg: `${id} jumps ${d.toFixed(2)} m in one frame`});
      if (a.act !== b.act && b.k >= 0.99) out.push({kind: 'SNAP', f: i, key: F[i].key, msg: `${id} snaps ${a.act} -> ${b.act} with no cross-fade (use seq())`});
    }
    for (const [id, a] of A) if (!B.has(id) && a.inView && !a.inCar) out.push({kind: 'APPEAR', f: i, key: F[i].key, msg: `${id} vanishes in view without a cut`});
  }
  return out;
}

/** v4.4: every real frame, every person in a hand-to-mouth act: is the held prop's bite point at the mouth? */
export function mouthSync(): StabIssue[] {
  const out: StabIssue[] = [], warned = new Set<string>(), last = new Map<string, number>();
  for (let fr = 0; fr < TOTAL; fr++) {
    const rt = fr / 30, f = oldF(rt), c = camAt(rt), st = stage(f), vel = velocities(f, st), seen = new Map<string, number>();
    st.people.forEach((p, i) => {
      const n = (seen.get(p.who) ?? 0) + 1; seen.set(p.who, n);
      if (!p.act || !MOUTH_ACTS.has(p.act) || (p.k ?? 1) < 0.99 || (p.lf ?? 99) < 12) return;
      const id = `${p.who}#${n}`, {view, dir} = viewOf(p, c.p, vel[i]); if (view === 'back') return;
      const q = computePose(p, f, view, dir, c.p), hk = LOOKS[p.who].headK ?? 1, held = biteKey(p.act, p.held?.R);
      if (held && !BITE[held] && !warned.has(held)) { warned.add(held); out.push({kind: 'MOUTHPROP', f: fr, key: c.key, msg: `${id} holds '${held}' in '${p.act}': add its bite point to BITE in chars/mouth.ts`}); }
      const bad = q.mouthK < 0.95 ? `'${p.act}' does not take the hand to the mouth (mouthK ${q.mouthK.toFixed(2)}: set p.mouthK in the act)`
        : (() => { const g = mouthGap(q.aR, q.stR, q, view === 'side', hk, held, p.heldRot ?? 0); return g > 0.025 * hk ? `${held ?? 'the hand'} is ${(g * 100).toFixed(1)} cm from the mouth in '${p.act}'` : ''; })();
      if (bad && (last.get(id) ?? -99) < fr - 15) { out.push({kind: 'MOUTH', f: fr, key: c.key, msg: `${id}: ${bad}`}); last.set(id, fr); }
    });
  }
  return out;
}

/** v4.6 PEDAL: every rider frame - feet on the pedals, hips on the saddle, natural knees (see chars/pedal.ts) */
export function pedalSync(): StabIssue[] {
  const out: StabIssue[] = [], last = new Map<string, number>(), prevA = new Map<string, number>();
  const say = (id: string, fr: number, kind: string, key: string, msg: string) => { if ((last.get(id + kind) ?? -99) < fr - 15) { out.push({kind, f: fr, key, msg: `${id}: ${msg}`}); last.set(id + kind, fr); } };
  for (let fr = 0; fr < TOTAL; fr++) {
    const rt = fr / 30, f = oldF(rt), c = camAt(rt), st = stage(f), vel = velocities(f, st), seen = new Map<string, number>();
    st.people.forEach((p, i) => {
      const n = (seen.get(p.who) ?? 0) + 1; seen.set(p.who, n);
      if (!p.pedal && p.act !== 'gowes') return;
      const id = `${p.who}#${n}`;
      if (!p.pedal) { say(id, fr, 'PEDALNONE', c.key, `pedals ('gowes') with no PersonP.pedal: legs follow a stand-in crank, not the bike's`); return; }
      const {view, dir} = viewOf(p, c.p, vel[i]);
      if (view !== 'side') { say(id, fr, 'PEDAL', c.key, `on a bike in ${view} view: riders are side view only`); return; }
      const S = LOOKS[p.who].scale ?? 1, k = p.pedal.k, q = computePose(p, f, view, dir, c.p);
      const drop = (l: number[]) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
      const hipRig = Math.max(drop(q.lL), drop(q.lR)) + q.y, hipW = p.p[1] + (p.lift ?? 0) * S + S * q.sq * hipRig;
      if (Math.abs(hipW - BIKE.HIP[1] * k) > 0.02) say(id, fr, 'PEDAL', c.key, `hips ${((hipW - BIKE.HIP[1] * k) * 100).toFixed(1)} cm off the saddle`);
      ([[q.lR, HIPX[1], 0, 'near'], [q.lL, HIPX[0], Math.PI, 'far']] as const).forEach(([l, hx, add, nm]) => {
        const [ax, ay] = ankleOf(l as any), ph = (l as number[])[2], bx = 0.05 * Math.cos(ph) + SK.FH * Math.sin(ph), by = 0.05 * Math.sin(ph) - SK.FH * Math.cos(ph);
        const footX = (hx + ax + bx) * S, footY = hipW + (ay + by) * S * q.sq;           // ball of the foot, card space x (m), world y
        const [px, py] = pedalPt(k, p.pedal!.a + add), gap = Math.hypot(footX - px * k, footY - py * k);
        if (gap > 0.015) say(id, fr, 'PEDAL', c.key, `${nm} foot ${(gap * 100).toFixed(1)} cm off its pedal (leg too short for the crank, or legs not on the bike's crank)`);
        if (l[0] <= 0.05) say(id, fr, 'PEDAL', c.key, `${nm} thigh points backward (${l[0].toFixed(2)} rad): side-view legs are + = forward`);
        const flex = -l[1]; if (flex < 0.35 || flex > 2.15) say(id, fr, 'PEDAL', c.key, `${nm} knee ${(flex * 57.3).toFixed(0)} deg (natural 20-123), ${flex < 0 ? 'bending backward' : 'too ' + (flex < 0.35 ? 'straight' : 'folded')}`);
        if (Math.abs(ph - footPitch(p.pedal!.a + add)) > 0.3) say(id, fr, 'PEDAL', c.key, `${nm} foot pitch off the stroke`);
      });
      const pa = prevA.get(id); if (pa !== undefined && !near(fr, CUTS, 1) && Math.abs(p.pedal.a - pa) > 0.6) say(id, fr, 'PEDALFAST', c.key, `crank turns ${Math.abs(p.pedal.a - pa).toFixed(2)} rad in one frame`);
      prevA.set(id, p.pedal.a);
    });
  }
  return out;
}

// direct run
if (process.argv[1]?.includes('check_stability')) {
  const l = [...stability(), ...mouthSync(), ...pedalSync()]; for (const i of l) console.log(i.kind.padEnd(9), `f${i.f}`.padEnd(6), i.key.padEnd(12), i.msg);
  console.log(`\n${l.length} stability issues`);
}
