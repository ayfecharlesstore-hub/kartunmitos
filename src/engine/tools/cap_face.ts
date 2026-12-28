// ENGINE tool (v6.6, 39_mangga): captions over faces, and people cut by the frame edge (camera moves included).
// usage: npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/cap_face.ts [a=1] [b=TOTAL] [step=2]
// CAPFACE: the real caption box (Archivo Black widths, wrapped like Video.tsx) crosses somebody's face (brows..chin). CUT: a head or torso is partly outside the frame.
import * as THREE from 'three';
import {camAt, applyCam, oldF, charPts, ASPECT} from '../camera/camera';
import {TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
import * as TL from '@story/timeline';
const {WORDS, CAPS} = TL, CAPY: number = (TL as any).CAPY ?? 0.703, CW: Record<string, number> = {"a":0.667,"b":0.667,"c":0.667,"d":0.667,"e":0.667,"f":0.389,"g":0.667,"h":0.667,"i":0.333,"j":0.333,"k":0.667,"l":0.333,"m":1.0,"n":0.667,"o":0.667,"p":0.667,"q":0.667,"r":0.444,"s":0.611,"t":0.444,"u":0.667,"v":0.611,"w":0.944,"x":0.667,"y":0.611,"z":0.556," ":0.333,".":0.333,",":0.333,"!":0.333,"?":0.611,"-":0.333,"0":0.667,"1":0.667,"2":0.667,"3":0.667,"4":0.667,"5":0.667,"6":0.667,"7":0.667,"8":0.667,"9":0.667};
const [a0, b0, step] = [+(process.argv[2] ?? 1), +(process.argv[3] ?? TOTAL), +(process.argv[4] ?? 2)], cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
type Run = {k: string; a: number; b: number; m: number; n: number}; const runs: Run[] = [];
const hit = (k: string, f: number, m: number) => { const r = runs.find((q) => q.k === k && f - q.b <= step * 2); if (r) { r.b = f; r.n++; r.m = Math.max(r.m, m); } else runs.push({k, a: f, b: f, m, n: 1}); };
const lebar = (s: string) => [...s].reduce((q, c) => q + (CW[c] ?? 0.65) * 74 + 0.5, 0);
const capAt = (t: number) => { let ci = -1; for (let i = 0; i < CAPS.length; i++) if (WORDS[CAPS[i][0]][1] <= t) ci = i; if (ci < 0) return null; const [a, b] = CAPS[ci], next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9; if (t > Math.min(WORDS[b][2] + 0.6, next)) return null;
  const L: string[] = ['']; for (const w of WORDS.slice(a, b + 1).map((q) => q[0].replace(/["\u201d\u201c]/g, '').toLowerCase())) { const s = L[L.length - 1], n = s ? s + ' ' + w : w; if (s && lebar(n) > 980) L.push(w); else L[L.length - 1] = n; }
  const H = L.length * 81.4, y0 = CAPY * 1920 - H / 2; return {i: ci, txt: L.join(' / '), L: L.map((s, i) => { const w = lebar(s) / 2 + 6; return [540 - w, 540 + w, y0 + i * 81.4 + 12, y0 + i * 81.4 + 74]; })}; };
for (let fr = a0; fr < b0; fr += step) { const rt = fr / 30, c = camAt(rt); applyCam(cam, c); cam.updateMatrixWorld(true); const f = oldF(rt), st = stage(f), vel = velocities(f, st), cap = capAt(rt);
  st.people.forEach((p, i) => { const q = charPts(p, f, cam.position, vel[i]), P = (v: THREE.Vector3) => { const r = v.clone().project(cam); return [(r.x + 1) * 540, (1 - r.y) * 960, r.z]; }, h = P(q.head); if (h[2] > 1) return;
    const cl = P(q.cheekL), cr = P(q.cheekR), x0 = Math.min(cl[0], cr[0]), x1 = Math.max(cl[0], cr[0]), w = x1 - x0, ch = P(q.chin)[1], ey = P(q.eyes)[1], top = ey - (ch - ey) * 0.45, fx0 = x0 + w * 0.1, fx1 = x1 - w * 0.1;
    if (cap) for (const [a, b, u, v] of cap.L) { const ox = Math.min(b, fx1) - Math.max(a, fx0), oy = Math.min(v, ch) - Math.max(u, top); if (ox > 0.12 * w && oy > 0.12 * (ch - top)) hit(`CAPFACE ${p.who} "${cap.txt}"`, fr, oy / (ch - top)); }
    const t = P(q.top)[1]; if (ch > 0 && t < 1920) { const bx = P(q.hips), in0 = Math.min(1080, x1) - Math.max(0, x0); if (in0 > 0.02 * w && in0 < 0.97 * w) hit(`CUT ${p.who} ${x0 < 0 ? 'left' : 'right'}`, fr, 1 - in0 / w); void bx; } }); }
for (const r of runs) console.log(`${r.k} f${r.a}-${r.b} (${(r.a / 30).toFixed(2)}-${(r.b / 30).toFixed(2)}s) max ${(r.m * 100).toFixed(0)}%`); console.log('cap/face + cut:', runs.length);
