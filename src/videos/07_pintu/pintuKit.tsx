// PINTU kit (story-level, same language as engine/kits/kampung: flat toon solids with vertex colours, painted canvas, dark ink).
//   RumahPanggung - Sari's wooden stilt house: planked walls, double door (leaves swing inward: ajar -> wide open), two windows with
//                   shutters, a room you can see into, stairs down to a packed-earth yard, a kitchen annex with a window,
//                   stilts with firewood under the floor, sandals at the stairs, a low bamboo fence with a gate, two chairs, trees
//   Heart         - "jodoh": a small pink winged heart with a face (camera-facing card), squash on impact
//   ThumbTitle    - the HTML title over the first frame (thumbnail)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, CONE, palm, banana} from '../../engine/kits/kampung/kampung';
import {meshes, Prims, card, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {HX0, HX1, HZ0, FLOOR, WALL_TOP, DOOR_X, DOOR_W, DOOR_H, WINS, STAIR, RISE, RUN, ANNEX, FENCE_Z, FENCE_X0, FENCE_X1, GATE, CHAIRS, CHAIR_H, TREES, PALMS2, BANANAS2, type V3} from './pintuData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const PRISM = (() => { const s = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 1)]); const g = new THREE.ExtrudeGeometry(s, {depth: 1, bevelEnabled: false}); g.translate(0, 0, -0.5); g.rotateY(Math.PI / 2); return g; })();

// ---------------- painted textures ----------------
function paintPlank(vertical: boolean) {   // weathered boards with dark seams and grain
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(vertical ? 71 : 73); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; vertical ? g.fillRect(k, 0, 32, 256) : g.fillRect(0, k, 256, 32);
    g.fillStyle = 'rgba(50,25,10,.45)'; vertical ? g.fillRect(k, 0, 3, 256) : g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 5; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.15})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22;
      if (vertical) { g.moveTo(o, 0); g.bezierCurveTo(o + 4, 80, o - 4, 170, o + 2, 256); } else { g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); } g.stroke(); }
    if (rnd() < 0.5) { g.fillStyle = 'rgba(60,30,10,.4)'; g.beginPath(); vertical ? g.ellipse(k + 16, rnd() * 256, 3, 5, 0, 0, 7) : g.ellipse(rnd() * 256, k + 16, 5, 3, 0, 0, 7); g.fill(); } }
  return tex(c, true);
}
function paintTiles() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(29); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) for (let x = (y / 32) % 2 ? -16 : 0; x < 256; x += 32) { g.fillStyle = `rgba(90,30,10,${0.08 + rnd() * 0.12})`; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 8, 0, 0, Math.PI); g.fill();
    g.strokeStyle = 'rgba(60,20,10,.45)'; g.lineWidth = 2.5; g.beginPath(); g.arc(x + 16, y + 6, 16, 0.15, Math.PI - 0.15); g.stroke(); }
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(40,10,0,.35)'; g.fillRect(0, y + 30, 256, 2); }
  return tex(c, true);
}
function paintYard() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,60' : '255,245,225'},${0.06 + rnd() * 0.09})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,60,40,${0.25 * rnd()})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(160,150,140,.5)'; g.lineWidth = 2; g.beginPath(); const x = rnd() * 512, y = rnd() * 512; g.moveTo(x, y); g.lineTo(x + 10 + rnd() * 20, y + (rnd() - 0.5) * 6); g.stroke(); }   // broom strokes
  return tex(c, true);
}

// ---------------- the house ----------------
export const RumahPanggung: React.FC<{door: number; chairs?: boolean}> = ({door, chairs = false}) => {
  const out = useMemo(() => {
    const b = new Build(), rnd = R(707), WALL = '#b27a48', WALL2 = '#9a6a3e', TRIM = '#f4ead6', IN = '#7a5236', T = 0.1;
    const cx = (HX0 + HX1) / 2, cz = HZ0 / 2, H = WALL_TOP - FLOOR, my = (FLOOR + WALL_TOP) / 2;
    // ---- facade with the door and window gaps (outer boards vertical) ----
    const seg = (x0: number, x1: number, y0: number, y1: number) => b.box('plankV', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, -T / 2], [x1 - x0, y1 - y0, T], undefined, [1.2, 1.2]);
    const d0 = DOOR_X - DOOR_W / 2, d1 = DOOR_X + DOOR_W / 2, W0 = 2.0 + FLOOR - 1.3, W1 = 3.0;
    const xs = [HX0, WINS[0] - 0.5, WINS[0] + 0.5, d0, d1, WINS[1] - 0.5, WINS[1] + 0.5, HX1];
    seg(xs[0], xs[1], FLOOR, WALL_TOP); seg(xs[1], xs[2], FLOOR, W0); seg(xs[1], xs[2], W1, WALL_TOP); seg(xs[2], xs[3], FLOOR, WALL_TOP);
    seg(xs[3], xs[4], FLOOR + DOOR_H, WALL_TOP); seg(xs[4], xs[5], FLOOR, WALL_TOP); seg(xs[5], xs[6], FLOOR, W0); seg(xs[5], xs[6], W1, WALL_TOP); seg(xs[6], xs[7], FLOOR, WALL_TOP);
    // side + back walls, inner faces darker (a room you can see into)
    b.box('plankV', WALL2, [HX0 + T / 2, my, cz], [T, H, -HZ0], undefined, [1.2, 1.2]); b.box('plankV', WALL2, [HX1 - T / 2, my, cz], [T, H, -HZ0], undefined, [1.2, 1.2]);
    b.box('plankV', WALL2, [cx, my, HZ0 + T / 2], [HX1 - HX0, H, T], undefined, [1.2, 1.2]);
    b.box('plankV', IN, [cx, my, HZ0 + T + 0.005], [HX1 - HX0 - 2 * T, H, 0.01], undefined, [1.2, 1.2]);
    b.box('plankV', IN, [HX0 + T + 0.005, my, cz], [0.01, H, -HZ0 - 0.2], undefined, [1.2, 1.2]); b.box('plankV', IN, [HX1 - T - 0.005, my, cz], [0.01, H, -HZ0 - 0.2], undefined, [1.2, 1.2]);
    b.box('plankH', '#8a5a32', [cx, FLOOR - 0.075, cz], [HX1 - HX0, 0.15, -HZ0], undefined, [1, 1]);   // floor slab
    b.box('col', '#5a3a26', [cx, WALL_TOP - 0.03, cz], [HX1 - HX0 - 0.2, 0.06, -HZ0 - 0.2]);   // ceiling
    // inside: a framed photo, a calendar, a mat, a low table (seen through the door)
    b.box('col', '#3a2a24', [DOOR_X - 0.2, 2.75, HZ0 + T + 0.04], [0.62, 0.48, 0.04]); b.box('col', '#e8d8b0', [DOOR_X - 0.2, 2.75, HZ0 + T + 0.065], [0.5, 0.36, 0.01]);
    b.box('col', '#f4f0e6', [DOOR_X + 0.9, 2.45, HZ0 + T + 0.05], [0.34, 0.5, 0.02]); b.box('col', '#c8432a', [DOOR_X + 0.9, 2.62, HZ0 + T + 0.065], [0.34, 0.12, 0.01]);
    b.box('col', '#c8a060', [DOOR_X, FLOOR + 0.006, -2.6], [1.8, 0.012, 1.3]); b.box('col', '#a8603a', [DOOR_X, FLOOR + 0.008, -2.6], [1.6, 0.012, 1.1]);
    b.box('plankH', '#7a4a2a', [DOOR_X + 0.2, FLOOR + 0.3, -2.9], [0.9, 0.06, 0.55], undefined, [1, 1]); for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('col', '#5a3a22', [DOOR_X + 0.2 + a * 0.38, FLOOR + 0.13, -2.9 + c * 0.22], [0.05, 0.27, 0.05]);
    b.add('col', CYL, '#3f8a86', [DOOR_X + 0.05, FLOOR + 0.4, -2.9], [0.07, 0.14, 0.07]);   // a teapot-ish jug
    // door frame (trim) + the threshold board
    for (const e of [-1, 1]) b.box('col', TRIM, [DOOR_X + e * (DOOR_W / 2 + 0.05), FLOOR + DOOR_H / 2, 0.03], [0.1, DOOR_H, 0.08]);
    b.box('col', TRIM, [DOOR_X, FLOOR + DOOR_H + 0.06, 0.03], [DOOR_W + 0.3, 0.12, 0.09]); b.box('plankH', '#6a4026', [DOOR_X, FLOOR + 0.02, 0.0], [DOOR_W, 0.06, 0.16], undefined, [1, 1]);
    // windows: frame, dark inside, shutters swung out flat against the wall
    for (const x of WINS) { b.box('col', TRIM, [x, W0 - 0.04, 0.04], [1.15, 0.08, 0.12]); b.box('col', TRIM, [x, W1 + 0.04, 0.04], [1.15, 0.08, 0.1]);
      for (const e of [-1, 1]) { b.box('col', TRIM, [x + e * 0.53, (W0 + W1) / 2, 0.03], [0.08, W1 - W0, 0.08]);
        b.box('plankV', '#3f7a6a', [x + e * 0.8, (W0 + W1) / 2, 0.07], [0.5, W1 - W0 - 0.04, 0.04], undefined, [0.6, 0.6]); b.box('col', '#2f5a4e', [x + e * 0.8, (W0 + W1) / 2, 0.095], [0.36, 0.06, 0.012]); }
      b.box('col', '#3f8a86', [x - 0.25, (W0 + W1) / 2, -0.3], [0.04, W1 - W0 - 0.1, 0.4]); }   // a curtain tied back inside
    // fascia + stilts + the space under the house (firewood, a basin)
    b.box('col', TRIM, [cx, WALL_TOP - 0.06, 0.08], [HX1 - HX0 + 0.1, 0.12, 0.06]); b.box('plankH', '#6a4026', [cx, FLOOR - 0.2, 0.04], [HX1 - HX0 + 0.1, 0.16, 0.08], undefined, [1, 1]);
    for (const x of [HX0 + 0.15, DOOR_X - 1.4, DOOR_X + 1.4, HX1 - 0.15]) for (const z of [-0.15, -2.5, HZ0 + 0.15]) { b.box('wood', '#6a4026', [x, (FLOOR - 0.15) / 2, z], [0.16, FLOOR - 0.15, 0.16]); b.box('col', '#b8b0a0', [x, 0.06, z], [0.32, 0.12, 0.32]); }
    for (let k = 0; k < 9; k++) b.add('wood', CYL, ['#8a5a32', '#7a4a2a', '#9a6a3a'][k % 3], [HX0 + 0.8 + (k % 5) * 0.18, 0.1 + Math.floor(k / 5) * 0.17, -1.6], [0.08, 1.1, 0.08], [Math.PI / 2, 0, 0]);
    b.add('col', CYL, '#2f8ad0', [HX1 - 1.0, 0.12, -1.2], [0.32, 0.24, 0.32]);
    b.box('col', '#3a3226', [cx, 0.006, cz], [HX1 - HX0, 0.012, -HZ0]);   // shade under the floor
    // ---- roof: clay tiles, ridge along x, gable ends ----
    { const zf = 0, zb = HZ0, over = 0.8, rise = 1.7, w = HX1 - HX0 + 0.9, zc = (zf + zb) / 2, half = (zf - zb) / 2 + over, L = Math.hypot(half, rise), a = Math.atan2(rise, half);
      b.box('tiles', '#a8482a', [cx, WALL_TOP + rise / 2, zc + half / 2], [w, 0.1, L], [a, 0, 0], [2, 2]); b.box('tiles', '#a8482a', [cx, WALL_TOP + rise / 2, zc - half / 2], [w, 0.1, L], [-a, 0, 0], [2, 2]);
      b.add('plankH', PRISM, WALL, [cx, WALL_TOP, zc], [HX1 - HX0 - 0.02, rise - 0.08, -HZ0], undefined, [1.2, 1.2]); b.box('col', '#5a2a18', [cx, WALL_TOP + rise + 0.03, zc], [w, 0.1, 0.16]);
      b.box('col', TRIM, [cx, WALL_TOP - 0.02, zf + over - 0.05], [w, 0.1, 0.06], [a, 0, 0]); }
    // ---- stairs: treads on two stringers ----
    for (let i = 1; i <= STAIR.n; i++) { const z = STAIR.z1 - (i - 0.5) * RUN; b.box('plankH', i % 2 ? '#9a6a3a' : '#8a5a32', [STAIR.x, i * RISE - 0.03, z], [STAIR.w, 0.06, RUN + 0.04], undefined, [1, 1]);
      b.box('col', '#5a3a22', [STAIR.x, i * RISE - 0.1, z + RUN / 2 - 0.02], [STAIR.w - 0.02, 0.12, 0.03]); }
    { const L = Math.hypot(STAIR.z1 - STAIR.z0, FLOOR), a = Math.atan2(FLOOR, STAIR.z1 - STAIR.z0);
      for (const e of [-1, 1]) b.box('wood', '#6a4026', [STAIR.x + e * (STAIR.w / 2 + 0.04), FLOOR / 2 - 0.1, (STAIR.z0 + STAIR.z1) / 2], [0.08, 0.2, L], [a, 0, 0]); }
    // sandals at the foot of the stairs, a potted plant
    for (const [x, col] of [[STAIR.x - 0.42, '#2f6fb0'], [STAIR.x - 0.28, '#2f6fb0'], [STAIR.x + 0.5, '#c8432a'], [STAIR.x + 0.64, '#c8432a']] as [number, string][]) b.box('col', col, [x, 0.02, STAIR.z1 + 0.35], [0.1, 0.03, 0.26], [0, 0.2, 0]);
    b.add('col', CYL, '#b8562e', [STAIR.x + 1.2, 0.2, 1.7], [0.18, 0.4, 0.18]); for (let k = 0; k < 6; k++) b.add('col', SPH, '#4f8a3e', [STAIR.x + 1.2 + (k - 2.5) * 0.06, 0.55 + (k % 2) * 0.1, 1.7], [0.13, 0.2, 0.13]);
    // ---- kitchen annex: planks, its own zinc roof, the window with a stove glow inside ----
    { const a = ANNEX, ax = (a.x0 + a.x1) / 2, az = (a.z0 + a.z1) / 2, ah = a.top - FLOOR, [w0, w1, y0, y1] = a.win;
      const fseg = (x0: number, x1: number, yy0: number, yy1: number) => b.box('plankH', WALL2, [(x0 + x1) / 2, (yy0 + yy1) / 2, a.z1 - T / 2], [x1 - x0, yy1 - yy0, T], undefined, [1.2, 1.2]);
      fseg(a.x0, w0, FLOOR, a.top); fseg(w1, a.x1, FLOOR, a.top); fseg(w0, w1, FLOOR, y0); fseg(w0, w1, y1, a.top);
      b.box('plankH', WALL2, [a.x1 - T / 2, (FLOOR + a.top) / 2, az], [T, ah, a.z1 - a.z0], undefined, [1.2, 1.2]); b.box('plankH', WALL2, [ax, (FLOOR + a.top) / 2, a.z0 + T / 2], [a.x1 - a.x0, ah, T], undefined, [1.2, 1.2]);
      b.box('col', '#4a3224', [ax, (FLOOR + a.top) / 2, a.z0 + T + 0.005], [a.x1 - a.x0 - 0.2, ah, 0.01]);
      b.box('plankH', '#8a5a32', [ax, FLOOR - 0.075, az], [a.x1 - a.x0, 0.15, a.z1 - a.z0], undefined, [1, 1]);
      b.box('zinc', '#a8b0b4', [ax, a.top + 0.25, az + 0.1], [a.x1 - a.x0 + 0.6, 0.05, a.z1 - a.z0 + 0.9], [0.16, 0, 0]);
      for (const x of [a.x0 + 0.15, a.x1 - 0.15]) for (const z of [a.z1 - 0.15, a.z0 + 0.15]) b.box('wood', '#6a4026', [x, (FLOOR - 0.15) / 2, z], [0.14, FLOOR - 0.15, 0.14]);
      b.box('col', TRIM, [(w0 + w1) / 2, y0 - 0.04, a.z1 + 0.04], [w1 - w0 + 0.16, 0.08, 0.14]); b.box('col', TRIM, [(w0 + w1) / 2, y1 + 0.04, a.z1 + 0.03], [w1 - w0 + 0.16, 0.08, 0.1]);
      for (const x of [w0, w1]) b.box('col', TRIM, [x, (y0 + y1) / 2, a.z1 + 0.03], [0.08, y1 - y0, 0.08]);
      b.box('col', '#8a7a6a', [ax + 0.55, FLOOR + 0.4, a.z0 + 0.55], [0.8, 0.8, 0.6]); b.box('col', '#ff8a2a', [ax + 0.55, FLOOR + 0.3, a.z0 + 0.86], [0.3, 0.16, 0.02]);   // tungku with fire glow
      b.add('col', CYL, '#3a3a40', [ax + 0.55, FLOOR + 0.84, a.z0 + 0.55], [0.26, 0.08, 0.26]);   // wajan on it
      b.box('plankH', '#7a4a2a', [ax - 0.4, 2.85, a.z0 + 0.25], [0.9, 0.04, 0.25], undefined, [1, 1]); for (let k = 0; k < 4; k++) b.add('col', CYL, ['#c9ccd2', '#c8432a', '#f2b234', '#c9ccd2'][k], [ax - 0.75 + k * 0.22, 2.97, a.z0 + 0.25], [0.07, 0.2, 0.07]); }
    // ---- yard: swept earth, the bamboo fence with a gate gap, chairs, trees ----
    b.box('yard', '#c8b088', [(FENCE_X0 + FENCE_X1) / 2, 0.0, FENCE_Z / 2 - 0.6], [FENCE_X1 - FENCE_X0, 0.02, FENCE_Z + 1.2], undefined, [5, 5]);
    for (let x = FENCE_X0; x <= FENCE_X1 + 0.01; x += 0.45) { if (x > GATE[0] && x < GATE[1]) continue; b.box('bamboo', '#d8b870', [x, 0.42, FENCE_Z], [0.05, 0.84, 0.05]);
      if (x + 0.45 <= FENCE_X1 + 0.01 && !(x + 0.45 > GATE[0] && x < GATE[1])) for (const y of [0.35, 0.7]) b.box('bamboo', '#d8b870', [x + 0.225, y, FENCE_Z], [0.47, 0.035, 0.035]); }
    for (const x of GATE) b.box('wood', '#7a4a2a', [x, 0.55, FENCE_Z], [0.1, 1.1, 0.1]);
    for (const t of TREES) { const r2 = R(Math.round(t[0] * 13 + t[2] * 7 + 9)); b.add('col', CYL, '#6a4a32', [t[0], 1.6, t[2]], [0.26, 3.2, 0.26]);
      for (let i = 0; i < 8; i++) { const a = r2() * 6.28, r = r2() * 1.5; b.add('col', SPH, ['#3f7a38', '#4f8a3e', '#356a30'][i % 3], [t[0] + Math.cos(a) * r, 3.8 + r2() * 1.6, t[2] + Math.sin(a) * r * 0.8], [1.6, 1.1, 1.4]); } }
    PALMS2.forEach((t, i) => palm(b, t, i % 2 ? 1.05 : 0.95)); BANANAS2.forEach((t) => banana(b, t));
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), wood: lookToon({vertexColors: true}), plankV: lookToon({map: paintPlank(true), vertexColors: true}), plankH: lookToon({map: paintPlank(false), vertexColors: true}),
      tiles: lookToon({map: paintTiles(), vertexColors: true}), zinc: lookToon({vertexColors: true}), yard: lookToon({map: paintYard(), vertexColors: true}), bamboo: lookToon({vertexColors: true}),
    };
    const list = meshes(b, MATS); for (const m of list) if ((m as THREE.Mesh).material === MATS.yard) m.castShadow = false;
    void rnd; return list;
  }, []);
  // the double door: two leaves hinged on the jambs, swinging inward (door 0 = shut, 1 = flat against the inner wall)
  const a = door * 1.55, lw = DOOR_W / 2 - 0.02;
  const leaf = useMemo(() => lookToon({map: paintPlank(true), color: '#7a4a2a'}), []);
  const chairList = useMemo(() => { const b = new Build();   // 'sekarang' only: two wooden chairs in the yard
    for (const c of CHAIRS) { const [x, , z] = c; b.box('plankH', '#8a5a32', [x, CHAIR_H, z], [0.5, 0.05, 0.5], undefined, [1, 1]); b.box('plankH', '#8a5a32', [x, CHAIR_H + 0.35, z - 0.23], [0.5, 0.55, 0.05], undefined, [1, 1]);
      for (const [a2, cc] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) b.box('col', '#5a3a22', [x + a2, CHAIR_H / 2, z + cc], [0.04, CHAIR_H, 0.04]); }
    return meshes(b, {plankH: lookToon({map: paintPlank(false), vertexColors: true}), col: lookToon({vertexColors: true})}); }, []);
  return <group>
    <Prims list={out} />
    {chairs && <Prims list={chairList} />}
    {[-1, 1].map((e) => <group key={e} position={[DOOR_X + e * (DOOR_W / 2), FLOOR + DOOR_H / 2, -0.07]} rotation={[0, e < 0 ? a : -a, 0]}>
      <mesh geometry={BOX} material={leaf} position={[-e * lw / 2, 0, 0]} scale={[lw, DOOR_H - 0.02, 0.05]} castShadow receiveShadow />
      <mesh geometry={SPH} position={[-e * (lw - 0.08), 0, 0.04]} scale={[0.025, 0.025, 0.025]}><meshBasicMaterial color={'#e8c060'} /></mesh>
    </group>)}
  </group>;
};

// ---------------- jodoh: the little winged heart ----------------
const heartTex = (wing: number) => card('pintu-heart-' + wing, 512, 384, (g, w, h) => {
  g.translate(w / 2, h / 2 + 10); g.lineJoin = 'round';
  for (const e of [-1, 1]) {   // wings: three feathers each, flapping (wing 0..3)
    g.save(); g.scale(e, 1); g.rotate(-0.25 + wing * 0.12);
    for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(110 + k * 18, -40 + k * 26, 70 - k * 12, 26, -0.35 + k * 0.25, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); }
    g.restore(); }
  const P = () => { g.moveTo(0, 120); g.bezierCurveTo(-60, 70, -150, 20, -140, -50); g.bezierCurveTo(-130, -120, -40, -130, 0, -60); g.bezierCurveTo(40, -130, 130, -120, 140, -50); g.bezierCurveTo(150, 20, 60, 70, 0, 120); g.closePath(); };
  g.beginPath(); P(); g.fillStyle = '#ff5a8a'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(-70, -55, 30, 18, -0.6, 0, 7); g.fillStyle = 'rgba(255,255,255,.7)'; g.fill();
  for (const e of [-1, 1]) { g.beginPath(); g.ellipse(e * 42, -6, 12, 17, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(e * 42 + 4, -12, 5, 0, 7); g.fillStyle = '#fff'; g.fill();
    g.beginPath(); g.ellipse(e * 78, 22, 18, 10, 0, 0, 7); g.fillStyle = 'rgba(255,190,210,.9)'; g.fill(); }
  g.beginPath(); g.arc(0, 22, 22, 0.2, Math.PI - 0.2); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
});
/** sq: squash on impact (0 none, 1 flat); dizzy: little stars circle it after the bump */
export const Heart: React.FC<{p: V3; s: number; f: number; cam: THREE.Vector3; sq?: number; tilt?: number}> = ({p, s, f, cam, sq = 0, tilt = 0}) => {
  const wing = Math.floor((f / 2) % 4), sx = s * (1 + 0.35 * sq), sy = s * (1 - 0.4 * sq) * 0.75;
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={heartTex(wing === 3 ? 1 : wing)} k={'pintu-heart-' + (wing === 3 ? 1 : wing)} s={[sx, sy]} rz={tilt} ro={5} /></group>;
};

/** the thumbnail title, drawn over frame 0 only */
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 118 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN DUDUK</div>
    <div style={{fontSize: 136 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>DI DEPAN</div>
    <div style={{fontSize: 150 * k, color: '#ff6a9a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>PINTU!</div>
  </div>;
};
void CONE;
