// ENGINE tool (v5.2, 25_keramas): a stray hand / half a body of somebody who is NOT the camera's subject poking in at the frame edge.
// usage: npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/edge_check.ts [step=3]
// For each frame: every non-subject person whose head centre is outside the frame (or cut by the edge) while another part (cheek, hand, body side) is inside.
import * as THREE from 'three';
import {camAt, applyCam, oldF, setupAt, charPts, ASPECT, inWhip} from '../camera/camera';
import {TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
const step = +(process.argv[2] ?? 3), cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80), runs: {who: string; key: string; a: number; b: number; m: string}[] = [];
for (let fr = 1; fr < TOTAL; fr += step) { const rt = fr / 30; if (inWhip(rt)) continue; const c = camAt(rt); applyCam(cam, c); cam.updateMatrixWorld(true); const f = oldF(rt), st = stage(f), vel = velocities(f, st), {s, moving} = setupAt(rt) as any;
  const sub = s.sub.map((q: string) => q.split(':').pop()); if (moving) continue;
  st.people.forEach((p, i) => { if (sub.includes(p.who)) return; const q = charPts(p, f, cam.position, vel[i]), P = (v: THREE.Vector3) => v.clone().project(cam), h = P(q.head); if (h.z > 1) return; const pts = [q.head, q.cheekL, q.cheekR, q.handL, q.handR, q.hips, q.top].map(P), x = pts.map((v) => v.x), y = pts.map((v) => v.y);
    const inside = pts.some((v) => Math.abs(v.x) < 1 && Math.abs(v.y) < 1), whole = Math.min(...x) > -1 && Math.max(...x) < 1, cheeks = [P(q.cheekL).x, P(q.cheekR).x], headIn = Math.min(...cheeks) > -0.99 && Math.max(...cheeks) < 0.99;
    if (inside && !whole && !headIn && Math.min(...y) < 1) { const L = runs[runs.length - 1], key = `${c.key}`; if (L && L.who === p.who && L.key === key && fr - L.b <= step * 2) L.b = fr; else runs.push({who: p.who, key, a: fr, b: fr, m: `x ${Math.min(...x).toFixed(2)}..${Math.max(...x).toFixed(2)}`}); } }); }
for (const r of runs) console.log(`EDGE ${r.key} ${r.who} f${r.a}-${r.b} (${(r.a / 30).toFixed(2)}-${(r.b / 30).toFixed(2)}s) ${r.m}`); console.log('stray people at the edge:', runs.length);
