// MAGRIB kit (story-level, same language as engine/kits/kampung: flat toon solids with vertex colours, painted canvas, dark ink).
//   SunsetSky   - own sky cylinder: golden-hour gradient with the sun low behind the bamboo clump; darkens with mood, stars at night
//   Sawah       - paddy plots (water + rice tufts), pematang dikes, the dirt path along the house backs, musholla + loudspeaker,
//                 saung, scarecrow, tree line, palms, the rumpun bambu (hollow, with an opening toward the field)
//   BambuGate   - the culms either side of the opening (Pak RT parts them)
//   Kite        - a layangan card with a tail + its string to the flyer's hand
//   Wewe        - wewe gombel: a tall, kind cartoon figure (painted card) with the rig's own eyes / brows / mouth
//   ThumbTitle  - the HTML title over the first frame (thumbnail)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, CONE, palm} from '../../engine/kits/kampung/kampung';
import {EXPR, eyesTex, browsTex, mouthTex, type Expr, type PartTex, type Vis} from '../../engine/chars/charparts';
import {meshes, Prims, card, bmat, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {PX, PZ, SPINE_X, PEM_W, SPINE_W, PATH_Z, MUSHOLLA, TOA, TOA_H, BAMBU, BAMBU_R, GAP_A, BAMBU_CLUMPS, SAUNG, SAUNG_W, SAUNG_D, SAUNG_FLOOR, SCARE, TREES, PALMS2, NOOK, SEAT_H, GAPD, type V3} from './magribData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const CONE5 = new THREE.ConeGeometry(1, 1, 5), PYR = new THREE.ConeGeometry(1, 1, 4);

// ---------------- sky ----------------
/** direction (x-z angle) of the setting sun: behind the bamboo clump seen from the field */
export const SUN_THETA = Math.atan2(BAMBU[0] - (-2), BAMBU[2] - 37);   // theta of THREE cylinder: x = sin, z = cos
function paintSunset() {
  // seamless around the cylinder: every element is drawn at x, x - W and x + W, so nothing is cut at u = 0
  const W = 4096, H = 1024, c = cv(W, H), g = c.getContext('2d')!, rnd = R(17), OFF = [-W, 0, W];
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#4a5a9a'); gr.addColorStop(0.32, '#8a7ab0'); gr.addColorStop(0.5, '#e88a7a');
  gr.addColorStop(0.62, '#f6a860'); gr.addColorStop(0.7, '#fcd88a'); gr.addColorStop(1, '#fce6b0'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const sx = (SUN_THETA / (Math.PI * 2) + 1) % 1 * W, sy = H * 0.66;
  for (const off of OFF) { const sg = g.createRadialGradient(sx + off, sy, 10, sx + off, sy, 900); sg.addColorStop(0, 'rgba(255,240,190,.95)'); sg.addColorStop(0.25, 'rgba(255,190,110,.55)'); sg.addColorStop(1, 'rgba(255,160,90,0)');
    g.fillStyle = sg; g.fillRect(0, 0, W, H); }
  for (const off of OFF) { g.beginPath(); g.arc(sx + off, sy, 46, 0, 7); g.fillStyle = '#fff4d0'; g.fill(); }
  // long thin sunset clouds lit from below
  for (let i = 0; i < 26; i++) { const x = rnd() * W, y = H * (0.18 + rnd() * 0.42), w = 220 + rnd() * 520, h = 10 + rnd() * 18;
    const near = Math.max(0, 1 - Math.abs(((x - sx + W * 1.5) % W) - W / 2) / 1200);
    for (const off of OFF) {
      g.fillStyle = `rgba(${150 + 90 * near},${90 + 70 * near},${130 - 40 * near},.55)`; g.beginPath(); g.ellipse(x + off, y, w, h, 0, 0, 7); g.fill();
      g.fillStyle = `rgba(255,${200 + 40 * near},150,${0.25 + 0.4 * near})`; g.beginPath(); g.ellipse(x + off + 10, y + h * 0.5, w * 0.8, h * 0.35, 0, 0, 7); g.fill(); } }
  // far hills + tree line (purple-blue silhouettes) and a distant volcano
  g.fillStyle = 'rgba(110,90,140,.75)'; g.beginPath(); g.moveTo(W * 0.55, H * 0.8); g.lineTo(W * 0.66, H * 0.6); g.lineTo(W * 0.68, H * 0.6); g.lineTo(W * 0.8, H * 0.8); g.fill();
  for (const [top, col] of [[H * 0.76, 'rgba(96,80,120,.85)'], [H * 0.8, 'rgba(70,62,96,.95)']] as [number, string][]) { g.fillStyle = col; let x = 0;
    while (x < W + 80) { const r = 20 + rnd() * 40, y = top + 30 - rnd() * 30; for (const off of [0, -W]) { g.beginPath(); g.arc(x + off, y, r, 0, 7); g.fill(); g.fillRect(x + off - r, top + 30, 2 * r, H); } x += r * 1.1; } }
  return tex(c);
}
function paintStars2() { const c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(91);
  for (let i = 0; i < 520; i++) { g.fillStyle = `rgba(255,255,240,${0.3 + rnd() * 0.7})`; g.beginPath(); g.arc(rnd() * 2048, rnd() * 330, 0.8 + rnd() * 1.6, 0, 7); g.fill(); }
  return tex(c, true); }
let SKYM: THREE.Object3D[] | null = null;
/** mood 0 = golden hour, 1 = deep night */
export const SunsetSky: React.FC<{mood: number}> = ({mood}) => {
  const out = useMemo(() => { if (SKYM) return SKYM;
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(170, 170, 150, 64, 1, true), new THREE.MeshBasicMaterial({map: paintSunset(), side: THREE.BackSide, fog: false, toneMapped: false}));
    sky.position.set(0, 50, 30); sky.name = 'msky';
    const stars = new THREE.Mesh(new THREE.CylinderGeometry(166, 166, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: paintStars2(), side: THREE.BackSide, fog: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending}));
    stars.position.set(0, 50, 30); stars.name = 'mstars';
    const cap = new THREE.Mesh(new THREE.CircleGeometry(170, 32), new THREE.MeshBasicMaterial({color: '#4a5a9a', side: THREE.DoubleSide, fog: false, toneMapped: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 124, 30); cap.name = 'mcap';
    SKYM = [sky, stars, cap]; return SKYM; }, []);
  for (const o of out) { const m = (o as THREE.Mesh<any, THREE.MeshBasicMaterial>).material;
    if (o.name === 'msky') m.color.set('#ffffff').lerp(new THREE.Color('#0f1433'), mood * 0.98);
    if (o.name === 'mcap') m.color.set('#4a5a9a').lerp(new THREE.Color('#121836'), mood);
    if (o.name === 'mstars') m.opacity = cl((mood - 0.45) / 0.45); }
  return <Prims list={out} />;
};

// ---------------- painted ground textures ----------------
function paintWater() { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(5); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(255,255,255,${0.25 + rnd() * 0.35})`; g.lineWidth = 2 + rnd() * 3; const x = rnd() * 512, y = rnd() * 512, w = 20 + rnd() * 60; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(60,80,60,${0.05 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 60, 12 + rnd() * 20, 0, 0, 7); g.fill(); }
  return tex(c, true); }
function paintGrass() { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(8); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(40,80,20,${0.2 + rnd() * 0.3})`; g.lineWidth = 2; const x = rnd() * 256, y = rnd() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 10); g.stroke(); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,60,30,${0.1 * rnd()})`; g.fillRect(rnd() * 256, rnd() * 256, 3, 3); }
  return tex(c, true); }
function paintThatch() { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(12); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 22) { g.fillStyle = 'rgba(60,40,10,.35)'; g.fillRect(0, y, 256, 3); for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(80,50,15,${0.15 + rnd() * 0.25})`; g.lineWidth = 1.5; const x = rnd() * 256; g.beginPath(); g.moveTo(x, y + 3); g.lineTo(x + (rnd() - 0.5) * 4, y + 22); g.stroke(); } }
  return tex(c, true); }

// ---------------- the static sawah ----------------
function bambooCulms(b: Build, c: V3, seed: number, outward: number) {
  const rnd = R(seed), n = 6;
  for (let i = 0; i < n; i++) { const dx = (rnd() - 0.5) * 0.5, dz = (rnd() - 0.5) * 0.5, h = 6.5 + rnd() * 3, lean = 0.08 + rnd() * 0.14, a = outward + (rnd() - 0.5) * 0.6;
    const col = ['#6f9a3a', '#7fa848', '#5f8a34', '#8aa850'][i % 4];
    // a culm leaning away from the clump centre: rotate a unit cylinder about the base
    const top: V3 = [c[0] + dx + Math.cos(a) * Math.sin(lean) * h, Math.cos(lean) * h, c[2] + dz + Math.sin(a) * Math.sin(lean) * h];
    { const d = new THREE.Vector3(top[0] - c[0] - dx, top[1], top[2] - c[2] - dz).normalize(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d));
      b.add('col', CYL, col, [(c[0] + dx + top[0]) / 2, top[1] / 2, (c[2] + dz + top[2]) / 2], [0.06, h, 0.06], [e.x, e.y, e.z]); }
    for (let k = 1; k < 5; k++) { const y = k * h / 5; b.add('col', CYL, '#4f6a2a', [c[0] + dx + (top[0] - c[0] - dx) * k / 5, y, c[2] + dz + (top[2] - c[2] - dz) * k / 5], [0.068, 0.04, 0.068]); }   // nodes
    for (let k = 0; k < 7; k++) { const u = 0.45 + k * 0.08 + rnd() * 0.05, p: V3 = [c[0] + dx + (top[0] - c[0] - dx) * u + (rnd() - 0.5) * 0.9, h * u * Math.cos(lean) + (rnd() - 0.5) * 0.4, c[2] + dz + (top[2] - c[2] - dz) * u + (rnd() - 0.5) * 0.9];
      b.add('col', SPH, ['#3f7a30', '#4f8a38', '#356a2a', '#5a9a3e'][(k + i) % 4], p, [0.9 + rnd() * 0.5, 0.32 + rnd() * 0.15, 0.7 + rnd() * 0.4], [rnd() * 0.5, rnd() * 3, rnd() * 0.5]); }
  }
}
export const Sawah: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), rnd = R(2024);
    // ---- path along the house backs + a grass verge ----
    b.box('grass', '#9cb06a', [0, 0.004, PATH_Z + 0.3], [80, 0.02, 3.2], undefined, [3, 3]);
    b.box('col', '#b89a6a', [-2, 0.012, PATH_Z], [70, 0.02, 1.2]);
    // ---- paddies: water per plot + rice tufts, pematang dikes ----
    for (let i = 0; i + 1 < PX.length; i++) for (let j = 0; j + 1 < PZ.length; j++) {
      const x0 = PX[i], x1 = PX[i + 1], z0 = PZ[j], z1 = PZ[j + 1], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      b.box('water', '#7f9ea8', [cx, 0.015, cz], [x1 - x0, 0.02, z1 - z0], undefined, [4, 4]);
      const young = (i + j) % 5 === 3;   // a few plots freshly planted (shorter, sparser: more water shows)
      const step = young ? 0.55 : 0.42;
      for (let x = x0 + 0.45; x < x1 - 0.3; x += step) for (let z = z0 + 0.45; z < z1 - 0.3; z += step) {
        const h = (young ? 0.18 : 0.34) + rnd() * 0.12, col = young ? ['#7fae48', '#8fbe52'][Math.floor(rnd() * 2)] : ['#8fae3e', '#a3b84a', '#7f9e38', '#b0b850'][Math.floor(rnd() * 4)];
        const tx = x + (rnd() - 0.5) * 0.1, tz = z + (rnd() - 0.5) * 0.1, ry = rnd() * 3;
        for (let k = 0; k < 3; k++) { const a = ry + k * 2.09, lean = 0.32 + rnd() * 0.12;   // three splayed blades (a tuft, not a spike)
          b.add('rice', CONE5, col, [tx + Math.cos(a) * Math.sin(lean) * h * 0.5, 0.02 + Math.cos(lean) * h / 2, tz + Math.sin(a) * Math.sin(lean) * h * 0.5], [0.035, h, 0.035], [Math.sin(a) * lean, 0, -Math.cos(a) * lean]); }
        b.add('rice', CONE5, col, [tx, 0.02 + h * 0.45, tz], [0.04, h * 0.9, 0.04]); }
    }
    for (const x of PX) { const w = x === SPINE_X ? SPINE_W : PEM_W; b.box('grass', '#94a85a', [x, 0.03, (PZ[0] + PZ[PZ.length - 1]) / 2 - 0.3], [w, 0.06, PZ[PZ.length - 1] - PZ[0] + 1.6], undefined, [3, 3]); }
    for (const z of PZ) b.box('grass', '#94a85a', [(PX[0] + PX[PX.length - 1]) / 2, 0.031, z], [PX[PX.length - 1] - PX[0] + 0.6, 0.06, PEM_W], undefined, [3, 3]);
    b.box('grass', '#94a85a', [SPINE_X, 0.03, (PATH_Z + PZ[0]) / 2], [SPINE_W, 0.06, PZ[0] - PATH_Z + 0.3], undefined, [3, 3]);   // spine reaches the path
    // grass bank at the far end, where the bamboo stands
    b.box('grass', '#8aa050', [0, 0.02, 60], [70, 0.04, 13.6], undefined, [3, 3]);
    // ---- musholla: white walls, green trim, two-tier pyramid roof with a little crown ----
    { const m = MUSHOLLA, cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2, w = m.x1 - m.x0, d = m.z1 - m.z0;
      b.box('col', '#f4f0e6', [cx, m.h / 2, cz], [w, m.h, d]); b.box('col', '#3f8a5a', [cx, 0.3, cz], [w + 0.06, 0.6, d + 0.06]);
      b.add('tile', PYR, '#3f7a5a', [cx, m.h + 0.75, cz], [w * 0.78, 1.5, d * 0.78], [0, Math.PI / 4, 0]);
      b.add('tile', PYR, '#3f7a5a', [cx, m.h + 1.85, cz], [w * 0.4, 1.0, d * 0.4], [0, Math.PI / 4, 0]);
      b.box('col', '#f4f0e6', [cx, m.h + 1.25, cz], [w * 0.5, 0.35, d * 0.5]);
      b.add('col', SPH, '#e8c060', [cx, m.h + 2.45, cz], [0.18, 0.22, 0.18]); b.add('col', CYL, '#e8c060', [cx, m.h + 2.75, cz], [0.02, 0.4, 0.02]);
      for (const k of [-1, 1]) { b.box('col', '#3f8a5a', [cx + k * 1.4, 1.45, m.z1 + 0.04], [0.9, 1.3, 0.06]); b.box('col', '#2c3a4a', [cx + k * 1.4, 1.45, m.z1 + 0.075], [0.7, 1.1, 0.02]); }
      b.box('col', '#3f8a5a', [m.x1 + 0.04, 1.2, cz], [0.06, 2.3, 1.1]); b.box('wood', '#7a4a2a', [m.x1 + 0.075, 1.1, cz], [0.02, 2.0, 0.9]); }
    // loudspeaker pole (toa) with two horns
    b.add('col', CYL, '#b8b8b0', [TOA[0], TOA_H / 2, TOA[2]], [0.06, TOA_H, 0.06]); b.box('col', '#8a8a84', [TOA[0], TOA_H - 0.3, TOA[2]], [0.9, 0.06, 0.06]);
    for (const k of [-1, 1]) {   // trumpet horns: narrow end at the pole, wide mouth out over the sawah and a little down
      b.add('col', CONE, '#e8e8e0', [TOA[0] + k * 0.42, TOA_H - 0.2, TOA[2] + 0.22], [0.26, 0.62, 0.26], [-Math.PI / 2 + 0.3, 0, 0]);
      b.add('col', CYL, '#3a3a38', [TOA[0] + k * 0.42, TOA_H - 0.29, TOA[2] + 0.51], [0.2, 0.02, 0.2], [-Math.PI / 2 + 0.3, 0, 0]);
      b.add('col', CYL, '#5a5a58', [TOA[0] + k * 0.42, TOA_H - 0.1, TOA[2] - 0.1], [0.1, 0.2, 0.1], [-Math.PI / 2 + 0.3, 0, 0]); }
    // ---- back doors, a water tank and a clothesline on the house backs (z 18) ----
    for (const [x, col] of [[-10.5, '#7a4a2a'], [-2.6, '#5a3a2a'], [6.2, '#7a4a2a'], [13.0, '#6a4a2a']] as [number, string][]) { b.box('wood', col, [x, 1.0, 18.08], [0.85, 2.0, 0.06]); b.box('col', '#f4ead6', [x, 2.07, 18.1], [1.0, 0.1, 0.1]); }
    b.add('col', CYL, '#3f7ab0', [1.8, 0.55, 18.6], [0.45, 1.1, 0.45]); b.add('col', CYL, '#2f6a9a', [1.8, 1.12, 18.6], [0.47, 0.06, 0.47]);
    // ---- saung (field hut): raised bamboo floor, four posts, thatched gable ----
    { const [x, , z] = SAUNG; b.box('bamboo', '#e0c27a', [x, SAUNG_FLOOR - 0.03, z], [SAUNG_W, 0.06, SAUNG_D]);
      for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add('col', CYL, '#a8804a', [x + a * (SAUNG_W / 2 - 0.08), 1.2, z + c * (SAUNG_D / 2 - 0.08)], [0.05, 2.4, 0.05]);
      for (const s of [-1, 1]) b.box('thatch', '#b08a4a', [x, 2.65, z + s * 0.62], [SAUNG_W + 0.5, 0.08, 1.55], [s * 0.62, 0, 0]);
      b.box('col', '#8a6a3a', [x, 3.08, z], [SAUNG_W + 0.5, 0.1, 0.12]); }
    // ---- scarecrow: caping hat, straw head, old shirt on a cross ----
    { const [x, , z] = SCARE; b.add('col', CYL, '#8a6a3a', [x, 0.95, z], [0.04, 1.9, 0.04]); b.box('col', '#8a6a3a', [x, 1.45, z], [1.2, 0.05, 0.05]);
      b.box('col', '#c8432a', [x, 1.32, z], [0.55, 0.5, 0.2]); b.box('col', '#7a3b22', [x, 1.08, z], [0.5, 0.06, 0.21]);
      b.add('col', SPH, '#e0c27a', [x, 1.78, z], [0.16, 0.18, 0.16]); b.add('col', CONE5, '#d8b870', [x, 1.98, z], [0.34, 0.16, 0.34]);
      for (const k of [-1, 1]) b.box('col', '#3a3a40', [x + k * 0.62, 1.38, z], [0.05, 0.3, 0.02]); }   // tin cans on strings
    // ---- the rumpun bambu: groups of tall leaning culms around a hollow, leaf litter inside ----
    BAMBU_CLUMPS.forEach((c, i) => { if (i === 0 || i === BAMBU_CLUMPS.length - 1) return; bambooCulms(b, c, 300 + i * 7, Math.atan2(c[2] - BAMBU[2], c[0] - BAMBU[0])); });
    b.add('col', CYL, '#6a5a3a', [BAMBU[0], 0.03, BAMBU[2]], [BAMBU_R - 0.2, 0.03, BAMBU_R - 0.2]);
    for (let k = 0; k < 14; k++) { const a = rnd() * 6.28, r = rnd() * (BAMBU_R - 0.6); b.box('col', ['#a8804a', '#8a6a3a', '#c8a060'][k % 3], [BAMBU[0] + Math.cos(a) * r, 0.05, BAMBU[2] + Math.sin(a) * r], [0.3, 0.01, 0.08], [0, rnd() * 3, 0]); }
    // the bamboo log Udin sits on, lying across the opening
    b.add('bamboo', CYL, '#c8a868', [NOOK[0], SEAT_H / 2, NOOK[2]], [SEAT_H / 2, 1.0, SEAT_H / 2], [0, Math.atan2(-GAPD[0], -GAPD[1]), Math.PI / 2]);
    // ---- tree line and palms ----
    for (const t of TREES) { const r2 = R(Math.round(t[0] * 13 + t[2] * 7)); b.add('col', CYL, '#6a4a32', [t[0], 1.6, t[2]], [0.28, 3.2, 0.28]);
      for (let i = 0; i < 8; i++) { const a = r2() * 6.28, r = r2() * 1.6; b.add('col', SPH, ['#3f7a38', '#4f8a3e', '#356a30'][i % 3], [t[0] + Math.cos(a) * r, 3.8 + r2() * 1.8, t[2] + Math.sin(a) * r * 0.8], [1.7, 1.2, 1.5]); } }
    PALMS2.forEach((t, i) => palm(b, t, i % 2 ? 1.05 : 0.95));
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), rice: lookToon({vertexColors: true}), water: lookToon({map: paintWater(), vertexColors: true}),
      grass: lookToon({map: paintGrass(), vertexColors: true}), wood: lookToon({vertexColors: true}), bamboo: lookToon({vertexColors: true}),
      thatch: lookToon({map: paintThatch(), vertexColors: true}), tile: lookToon({vertexColors: true}),
    };
    const list = meshes(b, MATS);
    for (const m of list) if ((m as THREE.Mesh).material === MATS.water || (m as THREE.Mesh).material === MATS.grass) m.castShadow = false;
    const q = (t: THREE.Texture, p: V3, s: [number, number], r: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(PLANE, lookToon({map: t})); m.position.set(...p); m.scale.set(s[0], s[1], 1); m.rotation.set(...r); m.receiveShadow = true; list.push(m); };
    q(card('mus-sign', 768, 192, (g, w, h) => { g.fillStyle = '#3f8a5a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fbf3e0'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
      g.fillStyle = '#fbf3e0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 96px ${FONT}`; g.fillText('MUSHOLLA', w / 2, h / 2 + 4); }), [(MUSHOLLA.x0 + MUSHOLLA.x1) / 2, 2.55, MUSHOLLA.z1 + 0.05], [2.2, 0.55]);
    return list;
  }, []);
  return <Prims list={out} />;
};

/** the culm groups either side of the opening: they swing apart when Pak RT parts them (part 0..1) */
export const BambuGate: React.FC<{part: number}> = ({part}) => {
  const out = useMemo(() => [0, BAMBU_CLUMPS.length - 1].map((i) => { const c = BAMBU_CLUMPS[i], b = new Build();
    bambooCulms(b, [0, 0, 0], 300 + i * 7, Math.atan2(c[2] - BAMBU[2], c[0] - BAMBU[0])); return {c, i, list: meshes(b, {col: lookToon({vertexColors: true})})}; }), []);
  return <>{out.map(({c, i, list}) => { const a = Math.atan2(c[2] - BAMBU[2], c[0] - BAMBU[0]), sg = i === 0 ? 1 : -1;   // lean away from the opening, along the ring
    const t = new THREE.Vector3(-Math.sin(a) * sg, 0, Math.cos(a) * sg), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(t.z, 0, -t.x), 0.32 * part);
    return <group key={i} position={c} quaternion={q}><Prims list={list} /></group>; })}</>;
};

// ---------------- the kite ----------------
function kiteTex(col: string, col2: string) { return card('kite:' + col, 384, 640, (g, W, H) => {
  const cx = W / 2, top = 20, mid = 230, bot = 440;
  g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx, top); g.lineTo(W - 30, mid); g.lineTo(cx, bot); g.lineTo(30, mid); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(cx, top); g.lineTo(W - 30, mid); g.lineTo(cx, mid); g.closePath(); g.fillStyle = col2; g.fill();
  g.beginPath(); g.moveTo(30, mid); g.lineTo(cx, bot); g.lineTo(cx, mid); g.closePath(); g.fillStyle = col2; g.fill();
  g.beginPath(); g.moveTo(cx, top); g.lineTo(W - 30, mid); g.lineTo(cx, bot); g.lineTo(30, mid); g.closePath(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(cx, top); g.lineTo(cx, bot); g.moveTo(30, mid); g.quadraticCurveTo(cx, mid - 50, W - 30, mid); g.stroke();
  // ribbon tail
  g.lineWidth = 10; g.strokeStyle = col2; g.beginPath(); g.moveTo(cx, bot); g.bezierCurveTo(cx - 60, bot + 60, cx + 60, bot + 120, cx, H - 10); g.stroke();
  for (const y of [bot + 50, bot + 110, bot + 165]) { g.fillStyle = col; g.beginPath(); g.ellipse(cx + Math.sin(y) * 20, y, 26, 12, 0.3, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); } }); }
const STR = new Map<string, THREE.LineBasicMaterial>();
export type KiteP = {p: V3; hand?: V3; col: string; col2: string; s?: number; roll?: number; slack?: number};
/** a kite card facing the camera + its string (a sagging curve) to the flyer's hand */
export const Kite: React.FC<{k: KiteP; cam: THREE.Vector3; f: number; dark?: boolean}> = ({k, cam, f, dark}) => {
  const s = k.s ?? 0.9, roll = (k.roll ?? 0) + 0.12 * Math.sin(f * 0.21 + k.p[0]);
  const line = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 24), 3)); const m = new THREE.Line(g, (() => { let mm = STR.get('s'); if (!mm) { mm = new THREE.LineBasicMaterial({color: '#f4f0e6', transparent: true, opacity: 0.85, fog: false}); STR.set('s', mm); } return mm; })()); m.frustumCulled = false; m.layers.set(NOINK); return m; }, []);
  if (k.hand) { const A = k.hand, B: V3 = [k.p[0], k.p[1] - 0.25 * s, k.p[2]], pos = line.geometry.attributes.position as THREE.BufferAttribute, sag = (k.slack ?? 0.12) * Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    for (let i = 0; i < 24; i++) { const u = i / 23; pos.setXYZ(i, A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - sag * 4 * u * (1 - u), A[2] + (B[2] - A[2]) * u); } pos.needsUpdate = true; }
  return <>
    <group position={k.p} rotation={[0, yawTo(k.p, cam), 0]}><Card t={kiteTex(k.col, k.col2)} k={'kite' + k.col} p={[0, -0.25 * s, 0]} s={[0.6 * s, 1.0 * s]} rz={roll} tint={dark ? '#8890b8' : undefined} /></group>
    {k.hand && <primitive object={line} />}
  </>;
};

// ---------------- wewe gombel (kind cartoon) ----------------
export type WewePose = 'stand' | 'sst' | 'peek';
const WEWE_H = 2.75, WEWE_W = 1.5, FACE_Y = 2.32, FACE_R = 0.25;
function weweTex(pose: WewePose) { return card('wewe:' + pose, 600, 1100, (g, W, H) => {
  const k = W / WEWE_W, X = (x: number) => W / 2 + x * k, Y = (y: number) => H - y * k;   // metres -> px (origin at the feet, centre)
  g.lineJoin = 'round'; g.lineCap = 'round';
  const ink = (w = 10) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
  // the long hair (behind everything): from the crown down to the ankles, flaring out
  const hair = () => { g.beginPath(); g.moveTo(X(-0.27), Y(2.5)); g.bezierCurveTo(X(-0.45), Y(2.0), X(-0.62), Y(1.0), X(-0.58), Y(0.12));
    for (let i = 0; i <= 8; i++) { const x = -0.58 + i * 0.145; g.quadraticCurveTo(X(x + 0.04), Y(0.02 + (i % 2) * 0.08), X(x + 0.145), Y(0.12)); }
    g.bezierCurveTo(X(0.62), Y(1.0), X(0.45), Y(2.0), X(0.27), Y(2.5)); g.bezierCurveTo(X(0.2), Y(2.75), X(-0.2), Y(2.75), X(-0.27), Y(2.5)); g.closePath(); };
  hair(); g.fillStyle = '#1c1622'; g.fill(); ink(12);
  g.lineWidth = 4; g.strokeStyle = 'rgba(120,110,150,.55)'; for (let i = 0; i < 9; i++) { const x = -0.45 + i * 0.11; g.beginPath(); g.moveTo(X(x * 0.5), Y(2.35)); g.bezierCurveTo(X(x * 0.9), Y(1.7), X(x * 1.1), Y(1.0), X(x * 1.05), Y(0.3)); g.stroke(); }
  // long faded dress (kebaya-like): pale ivory, flared hem
  const dress = () => { g.beginPath(); g.moveTo(X(-0.17), Y(2.05)); g.lineTo(X(0.17), Y(2.05)); g.bezierCurveTo(X(0.3), Y(1.4), X(0.36), Y(0.6), X(0.42), Y(0.1)); g.lineTo(X(-0.42), Y(0.1)); g.bezierCurveTo(X(-0.36), Y(0.6), X(-0.3), Y(1.4), X(-0.17), Y(2.05)); g.closePath(); };
  dress(); g.fillStyle = '#ebe2cc'; g.fill(); g.save(); dress(); g.clip(); g.fillStyle = 'rgba(150,120,160,.18)'; g.fillRect(X(0.05), Y(2.1), k, k * 2.1); g.restore(); dress(); ink(10);
  g.beginPath(); g.moveTo(X(-0.12), Y(2.05)); g.lineTo(X(0), Y(1.8)); g.lineTo(X(0.12), Y(2.05)); g.lineWidth = 6; g.strokeStyle = '#a88a6a'; g.stroke();   // collar
  g.beginPath(); g.rect(X(-0.33), Y(1.38), 0.66 * k, 0.07 * k); g.fillStyle = '#a8705a'; g.fill();   // sash
  // arms (long, thin) - pale lavender skin
  const SK = '#e6def0';
  const arm = (pts: [number, number][], w: number) => { g.beginPath(); g.moveTo(X(pts[0][0]), Y(pts[0][1])); for (const p of pts.slice(1)) g.lineTo(X(p[0]), Y(p[1])); g.lineWidth = w * k + 10; g.strokeStyle = INK; g.stroke(); g.lineWidth = w * k; g.strokeStyle = SK; g.stroke(); };
  const handC = (x: number, y: number) => { g.beginPath(); g.arc(X(x), Y(y), 0.065 * k, 0, 7); g.fillStyle = SK; g.fill(); ink(8); };
  if (pose === 'sst') { arm([[-0.2, 1.95], [-0.36, 1.45], [-0.24, 0.95]], 0.07); handC(-0.24, 0.92); }
  else { arm([[-0.2, 1.95], [-0.34, 1.4], [-0.3, 0.9]], 0.07); handC(-0.3, 0.87); arm([[0.2, 1.95], [0.34, 1.4], [0.3, 0.9]], 0.07); handC(0.3, 0.87); }
  // face: a pale oval (the rig's features go on top), hair fringe parted in the middle
  g.beginPath(); g.ellipse(X(0), Y(FACE_Y), FACE_R * k, FACE_R * 1.08 * k, 0, 0, 7); g.fillStyle = '#efe8f4'; g.fill(); ink(10);
  g.beginPath(); g.moveTo(X(-0.27), Y(FACE_Y + 0.05)); g.quadraticCurveTo(X(-0.2), Y(FACE_Y + 0.3), X(0), Y(FACE_Y + 0.27)); g.quadraticCurveTo(X(0.2), Y(FACE_Y + 0.3), X(0.27), Y(FACE_Y + 0.05));
  g.quadraticCurveTo(X(0.18), Y(FACE_Y + 0.2), X(0), Y(FACE_Y + 0.17)); g.quadraticCurveTo(X(-0.18), Y(FACE_Y + 0.2), X(-0.27), Y(FACE_Y + 0.05)); g.fillStyle = '#1c1622'; g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(X(s * 0.15), Y(FACE_Y - 0.08), 0.045 * k, 0.025 * k, 0, 0, 7); g.fillStyle = 'rgba(240,150,170,.6)'; g.fill(); }   // blush
  // a frangipani flower in the hair
  for (let i = 0; i < 5; i++) { const a = i * 1.257; g.beginPath(); g.ellipse(X(0.24) + Math.cos(a) * 14, Y(2.55) + Math.sin(a) * 14, 14, 8, a, 0, 7); g.fillStyle = '#fbf6ec'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.arc(X(0.24), Y(2.55), 7, 0, 7); g.fillStyle = '#f2c84a'; g.fill();
}); }
function sstHand() { return card('wewe-ssthand', 200, 300, (g, W, H) => {   // raised right hand, index finger at the lips
  const SK = '#e6def0'; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(W * 0.85, H * 0.98); g.lineTo(W * 0.55, H * 0.55); g.lineWidth = 46; g.strokeStyle = INK; g.stroke(); g.lineWidth = 34; g.strokeStyle = SK; g.stroke();
  g.beginPath(); g.ellipse(W * 0.5, H * 0.45, 34, 40, 0, 0, 7); g.fillStyle = SK; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(W * 0.45, H * 0.38); g.lineTo(W * 0.42, H * 0.08); g.lineWidth = 30; g.strokeStyle = INK; g.stroke(); g.lineWidth = 18; g.strokeStyle = SK; g.stroke(); }); }
const PartW: React.FC<{p: PartTex; y?: number; z?: number; x?: number}> = ({p, x = 0, y = 0, z = 0}) =>
  <mesh geometry={PLANE} material={bmat(p.tex, p.key)} position={[(p.w / 2 - p.ax) + x, p.ay - p.h / 2 + y, z]} scale={[p.w, p.h, 1]} layers={NOINK} />;
/** wewe gombel at p (feet), facing the camera; s = scale; alpha 0..1 fades her (she is seen only by Udin) */
export const Wewe: React.FC<{p: V3; s?: number; pose: WewePose; expr: Expr; cam: THREE.Vector3; f: number; talk?: boolean; dark?: boolean; sway?: number; look?: number}> = ({p, s = 1, pose, expr, cam, f, talk, dark, sway = 1, look = 0}) => {
  const E = EXPR[expr], vis: Vis = talk ? (['A', 'E', 'O', 'A', 'M'] as Vis[])[Math.floor(f / 3) % 5] : 'M', q = Math.max(-2, Math.min(2, look * 2));
  const bob = 0.03 * Math.sin(f * 0.07) * sway, tint = dark ? '#b8b8d8' : undefined, fk = FACE_R / 0.252 * 1.02;
  return <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, yawTo(p, cam), 0]}><group scale={s}>
    <Card t={weweTex(pose)} k={'wewe' + pose} p={[0, WEWE_H * 0.5 * (1100 / 1100), 0]} s={[WEWE_W, WEWE_W * 1100 / 600]} tint={tint} />
    <group position={[look * 0.03, FACE_Y - (WEWE_W * 1100 / 600 - WEWE_H) * 0, 0.003]} scale={[fk, fk, 1]}>
      <PartW p={eyesTex(E.e as any, q)} y={-0.004} z={0.001} /><PartW p={browsTex(E.b as any)} y={0.066} z={0.0015} />
      <PartW p={mouthTex(E.m as any, vis)} y={-0.112} z={0.001} />
    </group>
    {pose === 'sst' && <Card t={sstHand()} k="sstHand" p={[0.1, FACE_Y - 0.28, 0.006]} s={[0.3, 0.45]} tint={tint} />}
  </group></group>;
};

// ---------------- thumbnail title (HTML over the first frame) ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.07, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 150 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>PULANG</div>
    <div style={{fontSize: 112 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>SEBELUM</div>
    <div style={{fontSize: 150 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>MAGRIB!</div>
  </div>;
};
