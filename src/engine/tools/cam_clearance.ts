// CAMERA CLEARANCE (fast, ~5 min instead of the 10 min gates): for every frame, is the camera inside a solid / under the floor,
// or closer than ~0.5 x scale + 0.25 m to anyone's head? Moving cameras that travel between places in ONE take pass people;
// a camera through a head shows as a black frame in the render (final_check FLICKER). Run it after every staging/camera edit:
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/cam_clearance.ts
// Fix: move the people out of the camera corridor, raise the elevation of the keys on both sides of the move (el >= 25 keeps
// the camera over heads), or use move 'pullpush' (lifts) for long moves along a street. Learned on videos/05_ayam.
import {camAt} from '../camera/camera';
import {stage, TOTAL} from '@story/stage';
import {SOLIDS} from '@story/solids';
import {LOOKS} from '../chars/charparts';
const out: string[] = []; const last: Record<string, number> = {};
for (let f = 0; f < TOTAL; f++) {
  const c: any = camAt(f / 30); const p = c.pos ?? c.p; const P = Array.isArray(p) ? p : [p.x, p.y, p.z];
  const inside = SOLIDS.filter((b) => P[0] > b[0] && P[0] < b[1] && P[1] > b[2] && P[1] < b[3] && P[2] > b[4] && P[2] < b[5]).map((b) => b[6]);
  if (inside.length || P[1] < 0.1) out.push(`${f} camera in ${inside.join('|') || 'floor'}`);
  for (const q of stage(f).people) {
    const s = (LOOKS as any)[q.who]?.scale ?? 1, hy = (q.p[1] ?? 0) + (q.sit ? 0.85 : 1.05) * s;
    const d = Math.hypot(P[0] - q.p[0], (P[1] - hy) * 0.8, P[2] - q.p[2]);
    if (d < 0.5 * s + 0.25 && (last[q.who] ?? -99) < f - 3) out.push(`${f} (${(f / 30).toFixed(2)} s) camera ${d.toFixed(2)} m from ${q.who}'s head`);
    if (d < 0.5 * s + 0.25) last[q.who] = f;
  }
}
console.log(out.length ? out.join('\n') : 'CLEAR'); console.log(`CAM CLEARANCE: ${out.length ? 'FAIL ' + out.length : 'PASS'}`);
