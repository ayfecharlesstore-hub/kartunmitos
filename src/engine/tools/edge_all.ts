// ENGINE tool (v6.4, 37_pesan): EVERY person cut by the frame's left / right edge, also while the camera moves (edge_check.ts looks only at still framings and at people who are not the subject).
// usage: npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/edge_all.ts [step=2]   -> runs of frames, longest first; 'head' = the head itself is cut, 'sliver' = the head is outside and a hand / side pokes in
import * as THREE from 'three';
import {camAt, applyCam, oldF, setupAt, charPts, ASPECT} from '../camera/camera';
import {TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
const step = +(process.argv[2] ?? 2), cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80), runs: {who: string; kind: string; a: number; b: number; n: number}[] = [];
for (let fr = 1; fr < TOTAL; fr += step) { const rt = fr / 30, c = camAt(rt); applyCam(cam, c); cam.updateMatrixWorld(true); const f = oldF(rt), st = stage(f), vel = velocities(f, st);
  st.people.forEach((p, i) => { const q = charPts(p, f, cam.position, vel[i]), P = (v: THREE.Vector3) => v.clone().project(cam), h = P(q.head); if (h.z > 1) return; const pts = [q.cheekL, q.cheekR, q.handL, q.handR, q.hips].map(P), x = pts.map((v) => v.x), y = pts.map((v) => v.y); if (Math.min(...y) > 1 || Math.max(...y) < -1) return;
    const cx = [pts[0].x, pts[1].x], lo = Math.min(...cx), hi = Math.max(...cx), pad = 0.04; let kind = ''; if ((lo < -1 + pad && hi > -1) || (hi > 1 - pad && lo < 1)) kind = 'head'; else if ((hi < -1 || lo > 1) && x.some((v) => Math.abs(v) < 0.99)) kind = 'sliver'; if (!kind) return;
    const L = runs.find((r) => r.who === p.who && r.kind === kind && fr - r.b <= step * 2); if (L) { L.b = fr; L.n++; } else runs.push({who: p.who, kind, a: fr, b: fr, n: 1}); }); }
void setupAt; runs.sort((a, b) => b.n - a.n); for (const r of runs) console.log(`${r.kind} ${r.who} f${r.a}-${r.b} ${(r.a / 30).toFixed(2)}-${(r.b / 30).toFixed(2)}s`); console.log('runs', runs.length);
