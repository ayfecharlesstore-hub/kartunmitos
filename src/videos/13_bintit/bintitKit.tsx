// BINTIT kit (story-level, same language as 10_bantal: flat toon solids with vertex colours, painted canvas, ink).
//   Rumah      - Tono's ruang tengah: tiled floor, cream walls, the kamar mandi door with a big keyhole (opens inward), the small blue-tiled
//                bathroom behind it (tub, gayung), the curtained dapur doorway, a padasan (clay water jar with a spout) on a brick stand,
//                the dining table + Nenek's chair, a wall clock at 06:45, a calendar, a window, the open front door
//   Steam      - soft steam curling out over the closed bathroom door (someone is bathing)
//   Puskesmas  - the bidan's room: mint walls, a desk with papers and a stethoscope, an exam bed with a curtain, a medicine cabinet,
//                a weighing scale, the "CUCI TANGAN PAKAI SABUN" poster and an eye chart
//   Kelereng   - a ring scratched in the dirt with glass marbles (one shot out of the ring), dust puffs
//   Kuman      - cartoon germs (green / purple blobs with faces) wobbling around a point (on dirty hands, near the eye)
//   Stream     - the water running from the padasan spout
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, banana} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {X0, X1, Z0, Z1, CEIL, WT, KM, KM_X, KEYHOLE, DAPUR, BATH, BAK, DOOR_E, WIN, PADASAN, PAD_H, PAD_R, SPOUT, MEJA, KURSI, CLOCK,
  PX, PZ0, PZ1, PW, DESK, BED, STOOL, POSTER, RING, type V3} from './bintitData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };

const plankT = () => once('t-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('t-wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = (big: boolean) => once('t-tile' + big, () => { const c = cv(256, 256), g = c.getContext('2d')!, n = big ? 64 : 32; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += n) for (let x = 0; x < 256; x += n) { g.fillStyle = ((x + y) / n) % 2 ? 'rgba(150,110,80,.16)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, n, n); }
  g.strokeStyle = 'rgba(80,50,30,.35)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += n) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const batikT = () => once('t-batik', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.strokeStyle = 'rgba(90,40,10,.6)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x + 32, y + 32, 22, 12, 0.8, 0, 7); g.stroke();
    g.beginPath(); g.ellipse(x + 32, y + 32, 12, 22, 0.8, 0, 7); g.stroke(); g.fillStyle = 'rgba(90,40,10,.7)'; g.beginPath(); g.arc(x + 32, y + 32, 5, 0, 7); g.fill(); }
  return tex(c, true); });
const brickT = () => once('t-brick', () => { const c = cv(256, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = 'rgba(70,30,20,.5)'; g.lineWidth = 4; for (let y = 0; y <= 128; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke();
    for (let x = (y / 32) % 2 ? 32 : 0; x < 256; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  tile: lookToon({map: tileT(true), vertexColors: true}), tile2: lookToon({map: tileT(false), vertexColors: true}), batik: lookToon({map: batikT(), vertexColors: true}),
  brick: lookToon({map: brickT(), vertexColors: true})});
const FL = -0.006;   // floors sit a few mm below y = 0 (a top at exactly 0 z-fights the engine's ground layers -> flicker)

// ---------------- Tono's ruang tengah (static geometry; the bathroom door is separate: it opens) ----------------
function buildRumah() {
  const b = new Build(), t = WT, WALL = '#f2e6c4', cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  b.box('tile', '#e8dcc2', [cx, FL - 0.01, cz], [X1 - X0 + 0.3, 0.02, Z1 - Z0 + 0.3], undefined, [1.2, 1.2]);
  // back wall: the bathroom doorway and the dapur doorway
  const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
  bw(X0 - t, KM.x0, 0, CEIL); bw(KM.x1, DAPUR.x0, 0, CEIL); bw(DAPUR.x1, X1 + t, 0, CEIL); bw(KM.x0, KM.x1, KM.h, CEIL); bw(DAPUR.x0, DAPUR.x1, DAPUR.h, CEIL);
  b.box('col', '#d8c49a', [cx, 0.06, Z0 + 0.015], [X1 - X0, 0.12, 0.03]);   // skirting
  for (const [x0, x1, h] of [[KM.x0, KM.x1, KM.h], [DAPUR.x0, DAPUR.x1, DAPUR.h]]) {   // door frames
    for (const x of [x0 - 0.035, x1 + 0.035]) b.box('col', '#7a4a2a', [x, h / 2, Z0 - t / 2], [0.07, h, t + 0.05]);
    b.box('col', '#7a4a2a', [(x0 + x1) / 2, h + 0.035, Z0 - t / 2], [x1 - x0 + 0.14, 0.07, t + 0.05]); }
  // front wall + west wall with the window + east wall with the front door
  b.box('wall', WALL, [cx, CEIL / 2, Z1 + t / 2], [X1 - X0 + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  const ww = (z0: number, z1: number, y0: number, y1: number) => b.box('wall', WALL, [X0 - t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.5, 1.5]);
  ww(Z0, WIN.z0, 0, CEIL); ww(WIN.z1, Z1, 0, CEIL); ww(WIN.z0, WIN.z1, 0, WIN.y0); ww(WIN.z0, WIN.z1, WIN.y1, CEIL);
  for (const z of [WIN.z0 - 0.035, WIN.z1 + 0.035, (WIN.z0 + WIN.z1) / 2]) b.box('col', '#7a4a2a', [X0 - t / 2, (WIN.y0 + WIN.y1) / 2, z], [t + 0.04, WIN.y1 - WIN.y0 + 0.14, 0.07]);
  b.box('col', '#8a5a32', [X0 + 0.06, WIN.y0 - 0.03, (WIN.z0 + WIN.z1) / 2], [0.16, 0.05, WIN.z1 - WIN.z0 + 0.2]);
  for (const e of [-1, 1]) b.box('col', '#3a8acb', [X0 + 0.07, (WIN.y0 + WIN.y1) / 2 + 0.05, (WIN.z0 + WIN.z1) / 2 + e * ((WIN.z1 - WIN.z0) / 2 + 0.14)], [0.02, WIN.y1 - WIN.y0 + 0.25, 0.22]);
  const ew = (z0: number, z1: number, y0: number, y1: number) => b.box('wall', WALL, [X1 + t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.5, 1.5]);
  ew(Z0, DOOR_E.z0, 0, CEIL); ew(DOOR_E.z1, Z1, 0, CEIL); ew(DOOR_E.z0, DOOR_E.z1, DOOR_E.h, CEIL);
  for (const z of [DOOR_E.z0 - 0.035, DOOR_E.z1 + 0.035]) b.box('col', '#7a4a2a', [X1 + t / 2, DOOR_E.h / 2, z], [t + 0.05, DOOR_E.h, 0.07]);
  b.box('wood', '#8a5a32', [X1 + t + 0.45, DOOR_E.h / 2, DOOR_E.z0 - 0.02], [0.9, DOOR_E.h - 0.04, 0.05], [0, 0, 0], [0.8, 0.8]);
  // the bathroom behind the back wall: blue tiles, the tub with a gayung, a small high window
  const bx = (BATH.x0 + BATH.x1) / 2, bzc = (BATH.z0 + Z0) / 2, BL = '#8ec8e0';
  b.box('tile2', '#bfe4f0', [bx, FL - 0.012, bzc], [BATH.x1 - BATH.x0 + 0.2, 0.02, Z0 - BATH.z0 + 0.2], undefined, [0.6, 0.6]);
  b.box('tile2', BL, [BATH.x0 - t / 2, CEIL / 2, bzc], [t, CEIL, Z0 - BATH.z0], undefined, [0.6, 0.6]); b.box('tile2', BL, [BATH.x1 + t / 2, CEIL / 2, bzc], [t, CEIL, Z0 - BATH.z0], undefined, [0.6, 0.6]);
  b.box('tile2', BL, [bx, CEIL / 2, BATH.z0 - t / 2], [BATH.x1 - BATH.x0 + 2 * t, CEIL, t], undefined, [0.6, 0.6]); b.box('col', '#e8eef0', [bx, CEIL + 0.06, bzc - 0.08], [BATH.x1 - BATH.x0 + 0.3, 0.08, Z0 - BATH.z0 + 0.1]);
  b.box('tile2', '#5aa8c8', [(BAK.x0 + BAK.x1) / 2, BAK.h / 2, (BAK.z0 + BAK.z1) / 2], [BAK.x1 - BAK.x0, BAK.h, BAK.z1 - BAK.z0], undefined, [0.6, 0.6]);
  b.box('col', '#3a90c0', [(BAK.x0 + BAK.x1) / 2, BAK.h - 0.06, (BAK.z0 + BAK.z1) / 2], [BAK.x1 - BAK.x0 - 0.1, 0.02, BAK.z1 - BAK.z0 - 0.1]);   // water
  b.add('col', CYL, '#f2b234', [BAK.x1 - 0.2, BAK.h + 0.05, BAK.z1 - 0.15], [0.08, 0.1, 0.08]); b.box('col', '#f2b234', [BAK.x1 - 0.04, BAK.h + 0.06, BAK.z1 - 0.15], [0.16, 0.025, 0.03]);
  b.box('col', '#f8fbff', [bx + 0.6, 2.3, BATH.z0 + 0.01], [0.5, 0.3, 0.02]);
  b.box('col', '#f27a9a', [BATH.x1 - 0.1, 1.5, -3.6], [0.04, 0.6, 0.4]);   // a pink towel on a hook
  // the dapur passage behind the curtain (dark, a shelf with pots)
  b.box('tile', '#c8b898', [(DAPUR.x0 + DAPUR.x1) / 2, FL - 0.012, Z0 - 0.8], [DAPUR.x1 - DAPUR.x0 + 0.3, 0.02, 1.8], undefined, [1.2, 1.2]);
  for (const x of [DAPUR.x0 - t / 2, DAPUR.x1 + t / 2]) b.box('wall', '#d8c8a0', [x, CEIL / 2, Z0 - 0.8], [t, CEIL, 1.6], undefined, [1.5, 1.5]);
  b.box('wall', '#c8b890', [(DAPUR.x0 + DAPUR.x1) / 2, CEIL / 2, Z0 - 1.6], [DAPUR.x1 - DAPUR.x0 + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  b.box('col', '#e8e0c8', [(DAPUR.x0 + DAPUR.x1) / 2, CEIL + 0.06, Z0 - 0.88], [DAPUR.x1 - DAPUR.x0 + 0.3, 0.08, 1.6]);
  b.box('wood', '#8a5a32', [(DAPUR.x0 + DAPUR.x1) / 2, 1.3, Z0 - 1.5], [0.7, 0.04, 0.2]);
  for (let i = 0; i < 3; i++) b.add('col', CYL, ['#c9ccd2', '#3a3a40', '#c9ccd2'][i], [DAPUR.x0 + 0.22 + i * 0.18, 1.4, Z0 - 1.5], [0.07, 0.14, 0.07]);
  // the padasan: brick stand, clay jar, lid, spout; a soap dish on the stand; a little drain on the floor
  { const [px, , pz] = PADASAN; b.box('brick', '#b8583a', [px, PAD_H / 2, pz], [0.5, PAD_H, 0.5], undefined, [0.5, 0.5]);
    b.add('col', SPH, '#b8603a', [px, PAD_H + PAD_R, pz], [PAD_R, PAD_R * 1.1, PAD_R]); b.add('col', CYL, '#a8502e', [px, PAD_H + 2 * PAD_R + 0.02, pz], [0.13, 0.05, 0.13]);
    b.add('col', CYL, '#8a5a32', [px, PAD_H + 2 * PAD_R + 0.06, pz], [0.16, 0.02, 0.16]);
    b.add('col', CYL, '#a8502e', [SPOUT[0], SPOUT[1] + 0.03, SPOUT[2] - 0.06], [0.03, 0.16, 0.03], [Math.PI / 2 - 0.5, 0, 0]);
    b.box('col', '#f4f0e6', [px + 0.18, PAD_H + 0.02, pz + 0.17], [0.12, 0.03, 0.08]); b.box('col', '#8fd0f0', [px + 0.18, PAD_H + 0.05, pz + 0.17], [0.08, 0.03, 0.05]);
    b.box('col', '#9a9a96', [px, FL + 0.003, pz + 0.5], [0.6, 0.01, 0.4]); }
  // dining table, Nenek's chair, a second chair; a teapot, glasses, a plate of pisang goreng
  { const M = MEJA; b.box('wood', '#9a6a3e', [M.x, M.h - 0.03, M.z], [M.w, 0.06, M.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#7a4a2a', [M.x + ex * (M.w / 2 - 0.05), (M.h - 0.06) / 2, M.z + ez * (M.d / 2 - 0.05)], [0.05, M.h - 0.06, 0.05]);
    b.box('col', '#e8f0e0', [M.x, M.h + 0.002, M.z], [M.w - 0.1, 0.004, M.d - 0.1]);
    b.add('col', SPH, '#f4f0e6', [M.x + 0.35, M.h + 0.1, M.z + 0.05], [0.1, 0.09, 0.1]); b.add('col', CYL, '#f4f0e6', [M.x + 0.47, M.h + 0.12, M.z + 0.05], [0.015, 0.09, 0.015], [0, 0, -0.9]);
    for (const dx of [-0.1, 0.1]) b.add('col', CYL, '#e8c890', [M.x + dx, M.h + 0.05, M.z + 0.2], [0.035, 0.1, 0.035]);
    b.add('col', CYL, '#f8f8f4', [M.x - 0.35, M.h + 0.01, M.z - 0.05], [0.16, 0.015, 0.16]);
    for (let i = 0; i < 4; i++) b.add('col', SPH, '#d89a3a', [M.x - 0.38 + (i % 2) * 0.07, M.h + 0.04, M.z - 0.1 + Math.floor(i / 2) * 0.08], [0.06, 0.025, 0.035]); }
  for (const [x, z, back] of [[KURSI.x, KURSI.z, -1], [MEJA.x, MEJA.z + 0.8, 1]] as [number, number, number][]) { const K = KURSI;
    b.box('wood', '#7a4a2a', [x, K.h - 0.03, z], [K.w, 0.06, K.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [x + ex * (K.w / 2 - 0.04), (K.h - 0.06) / 2, z + ez * (K.d / 2 - 0.04)], [0.045, K.h - 0.06, 0.045]);
    b.box('wood', '#7a4a2a', [x, K.h + 0.3, z + back * (K.d / 2 - 0.03)], [K.w, 0.5, 0.05], undefined, [0.6, 0.6]); }
  // wall clock (06:45 painted on a card), a calendar, a framed photo, a towel rail by the bathroom
  b.add('col', CYL, '#6a3a22', [CLOCK[0], CLOCK[1], Z0 + 0.012], [0.2, 0.02, 0.2], [Math.PI / 2, 0, 0]);
  b.box('col', '#f8f4ea', [X1 - 0.02, 1.45, -1.0], [0.02, 0.55, 0.4]); b.box('col', '#c8302a', [X1 - 0.03, 1.65, -1.0], [0.01, 0.13, 0.4]);
  b.box('col', '#6a3a22', [-2.1, 1.65, Z0 + 0.025], [0.5, 0.4, 0.03]); b.box('col', '#bfe0f0', [-2.1, 1.65, Z0 + 0.045], [0.44, 0.34, 0.01]);
  b.add('col', CYL, '#8a8a90', [-1.75, 1.45, Z0 + 0.08], [0.012, 0.6, 0.012], [0, 0, Math.PI / 2]); b.box('col', '#3a8acb', [-1.85, 1.2, Z0 + 0.09], [0.32, 0.5, 0.02]);
  b.box('col', '#2fa84a', [-1.6, 1.25, Z0 + 0.1], [0.2, 0.4, 0.02]);
  // a woven tikar and a rice cooker on a low shelf (west side), a hanging lamp
  b.box('wood', '#8a5a32', [X0 + 0.3, 0.4, 1.4], [0.45, 0.8, 1.1], undefined, [0.6, 0.6]);
  b.add('col', CYL, '#f4f0e6', [X0 + 0.3, 0.92, 1.2], [0.14, 0.22, 0.14]); b.add('col', SPH, '#e8402a', [X0 + 0.3, 1.05, 1.2], [0.05, 0.03, 0.05]);
  b.add('col', CYL, '#3a2a24', [0.4, CEIL - 0.25, 0.6], [0.008, 0.5, 0.008]); b.add('col', CYL, '#e8e0cc', [0.4, CEIL - 0.52, 0.6], [0.16, 0.1, 0.16]);
  // outside the window and the door: a yard, a bamboo fence, banana plants
  b.box('wall', '#c9b08a', [X1 + 6, -0.03, 0.4], [12, 0.02, 14], undefined, [3, 3]); b.box('wall', '#b9a07a', [X0 - 6, -0.03, 0.4], [12, 0.02, 14], undefined, [3, 3]);
  banana(b, [X1 + 3.4, 0, -0.6]); banana(b, [X0 - 2.6, 0, -1.2]); banana(b, [X1 + 4.2, 0, 4.0]);
  b.box('col', '#8a5a32', [X1 + 1.0, 0.05, (DOOR_E.z0 + DOOR_E.z1) / 2], [1.4, 0.1, 2.2]);
  void cx;
  return b;
}
let RUMAH_M: THREE.Object3D[] | null = null;
const SKY = {pagi: ['#8ccaf0', '#e6f4fb'], sore: ['#f7a85e', '#ffe0a8']} as const;
const clockT = () => card('t-clock', 256, 256, (g) => { g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fillStyle = '#fbf8ee'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.arc(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96, i % 3 ? 5 : 9, 0, 7); g.fill(); }
  g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(6.75 / 12 * 2 * Math.PI) * 52, 128 - Math.cos(6.75 / 12 * 2 * Math.PI) * 52); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(0.75 * 2 * Math.PI) * 84, 128 - Math.cos(0.75 * 2 * Math.PI) * 84); g.stroke(); g.strokeStyle = '#c8302a'; });
const keyT = () => card('t-key', 128, 192, (g) => { g.fillStyle = '#d8b04a'; g.beginPath(); g.roundRect(14, 8, 100, 176, 30); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#120c14'; g.beginPath(); g.arc(64, 70, 22, 0, 7); g.fill(); g.beginPath(); g.moveTo(52, 80); g.lineTo(76, 80); g.lineTo(84, 140); g.lineTo(44, 140); g.closePath(); g.fill(); });
let DOOR_M: THREE.Material | null = null, CURT_M: THREE.Material | null = null;
/** the bathroom door, hinged at KM.x0, open 0 (shut) .. 1 (swung into the bathroom); the keyhole plate faces the room */
const KmDoor: React.FC<{open: number}> = ({open}) => {
  if (!DOOR_M) DOOR_M = lookToon({map: plankT(), color: '#8ab0c8'});
  const w = KM.x1 - KM.x0, a = open * 1.6;
  return <group position={[KM.x0, 0, Z0 - 0.03]} rotation={[0, a, 0]}>
    <mesh geometry={BOX} material={DOOR_M} position={[w / 2, KM.h / 2, 0]} scale={[w - 0.01, KM.h - 0.02, 0.045]} castShadow receiveShadow />
    {[0.45, 1.45].map((y) => <mesh key={y} geometry={BOX} position={[w / 2, y, 0.026]} scale={[w - 0.18, 0.6, 0.008]}><meshToonMaterial color={'#7aa0b8'} /></mesh>)}
    <mesh geometry={CYL} position={[w - 0.12, KEYHOLE[1] + 0.12, 0.05]} rotation={[Math.PI / 2, 0, 0]} scale={[0.025, 0.06, 0.025]}><meshToonMaterial color={'#d8b04a'} /></mesh>
    <mesh geometry={BOX} position={[w - 0.17, KEYHOLE[1] + 0.12, 0.08]} scale={[0.12, 0.022, 0.022]}><meshToonMaterial color={'#d8b04a'} /></mesh>
    <Card t={keyT()} k={'t-key'} p={[w - 0.12, KEYHOLE[1], 0.027]} s={[0.06, 0.09]} />
  </group>;
};
export const Rumah: React.FC<{tod: 'pagi' | 'sore'; door: number}> = ({tod, door}) => {
  const mats = useMemo(() => MAT(), []);
  if (!RUMAH_M) RUMAH_M = meshes(buildRumah(), mats);
  if (!CURT_M) CURT_M = lookToon({map: batikT(), color: '#c8742a', side: THREE.DoubleSide});
  const [top, bot] = SKY[tod];
  const sky = useMemo(() => {
    const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
    return new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.DoubleSide});
  }, [top, bot]);
  const dw = (DAPUR.x1 - DAPUR.x0) / 2 - 0.01;
  return <group>
    <Prims list={RUMAH_M} />
    <mesh geometry={BOX} position={[(X0 + X1) / 2, CEIL + 0.055, (Z0 + Z1) / 2]} scale={[X1 - X0 + 0.3, 0.1, Z1 - Z0 + 0.3]}><meshToonMaterial color={'#f6f0e0'} /></mesh>
    <mesh geometry={PLANE} material={sky} position={[X0 - 12, 4, 0]} rotation={[0, Math.PI / 2, 0]} scale={[40, 14, 1]} />
    <mesh geometry={PLANE} material={sky} position={[X1 + 12, 4, 0.4]} rotation={[0, -Math.PI / 2, 0]} scale={[40, 14, 1]} />
    <KmDoor open={door} />
    <Card t={clockT()} k={'t-clock'} p={[CLOCK[0], CLOCK[1], Z0 + 0.026]} s={[0.36, 0.36]} />
    {/* the batik curtain over the dapur doorway: two panels, parted a little at the bottom */}
    {[-1, 1].map((e) => <mesh key={e} geometry={BOX} material={CURT_M!} position={[(DAPUR.x0 + DAPUR.x1) / 2 + e * dw / 2, DAPUR.h - 0.75, Z0 + 0.03]} rotation={[0, 0, e * 0.04]} scale={[dw - 0.02, 1.45, 0.012]} />)}
    <mesh geometry={CYL} position={[(DAPUR.x0 + DAPUR.x1) / 2, DAPUR.h - 0.03, Z0 + 0.04]} rotation={[0, 0, Math.PI / 2]} scale={[0.012, DAPUR.x1 - DAPUR.x0 + 0.1, 0.012]}><meshToonMaterial color={'#5a3a22'} /></mesh>
    <pointLight position={[BATH.x0 + 1.3, 2.2, -3.6]} intensity={2.5} distance={4} decay={1.5} color={'#e8f4ff'} />
  </group>;
};
void KM_X; void PADASAN;

// ---------------- steam over the bathroom door, the stream from the padasan ----------------
const steamT = () => card('t-steam', 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 120); gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
export const Steam: React.FC<{on: number; f: number; cam: THREE.Vector3}> = ({on, f, cam}) => {
  if (on <= 0) return null;
  return <group>{Array.from({length: 6}, (_, i) => { const u = ((f * 0.012 + i / 6) % 1), p: V3 = [KM.x0 + 0.1 + (i % 3) * 0.33 + 0.08 * Math.sin(f * 0.05 + i), KM.h + 0.02 + u * 0.7, Z0 + 0.05 + u * 0.25];
    const s = 0.25 + u * 0.35, a = Math.round(on * Math.sin(u * Math.PI) * 6) / 6, v = Math.round(a * 120).toString(16).padStart(2, '0');
    return <group key={i} position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={steamT()} k={'t-steam'} s={[s, s]} tint={'#' + v + v + v} add ro={5} /></group>; })}</group>;
};
let WATER_M: THREE.Material | null = null;
export const Stream: React.FC<{on: number}> = ({on}) => {
  if (on <= 0) return null; if (!WATER_M) WATER_M = new THREE.MeshBasicMaterial({color: '#9fd8f0', transparent: true, opacity: 0.85, toneMapped: false});
  const h = SPOUT[1] - 0.05;
  return <mesh geometry={CYL} material={WATER_M} position={[SPOUT[0], h / 2 + 0.02, SPOUT[2] + 0.03]} scale={[0.014 * on, h, 0.014 * on]} />;
};

// ---------------- the puskesmas room ----------------
const posterT = () => card('t-poster', 512, 704, (g, W, H) => { g.fillStyle = '#fbfbf4'; g.fillRect(0, 0, W, H); g.lineWidth = 14; g.strokeStyle = '#2a9a9a'; g.strokeRect(7, 7, W - 14, H - 14);
  g.fillStyle = '#2a9a9a'; g.fillRect(7, 7, W - 14, 150); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `900 64px ${FONT}`; g.fillText('CUCI', W / 2, 78); g.font = `900 52px ${FONT}`; g.fillText('TANGAN', W / 2, 138);
  // two hands under a tap with bubbles
  g.fillStyle = '#e8b48a'; g.strokeStyle = INK; g.lineWidth = 8;
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(W / 2 + s * 60, 380, 70, 110, s * 0.35, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#c9ccd2'; g.fillRect(W / 2 - 20, 175, 40, 90); g.strokeRect(W / 2 - 20, 175, 40, 90); g.fillStyle = '#9fd8f0'; g.fillRect(W / 2 - 8, 265, 16, 60);
  for (const [x, y, r] of [[170, 300, 26], [330, 290, 20], [150, 440, 18], [360, 450, 28], [256, 500, 22], [200, 520, 14]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = 'rgba(190,235,250,.9)'; g.fill(); g.lineWidth = 4; g.stroke(); }
  g.fillStyle = '#c8302a'; g.font = `900 50px ${FONT}`; g.fillText('PAKAI SABUN', W / 2, 620); g.fillStyle = '#2a6a6a'; g.font = `900 30px ${FONT}`; g.fillText('SEBELUM MENYENTUH MATA', W / 2, 672); });
const eyeChartT = () => card('t-eye', 256, 384, (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, W - 6, H - 6); g.fillStyle = INK; g.textAlign = 'center';
  ['E', 'F P', 'T O Z', 'L P E D', 'P E C F D'].forEach((t, i) => { g.font = `900 ${80 - i * 15}px ${FONT}`; g.fillText(t, W / 2, 85 + i * 64); }); });
const signT = () => card('t-sign', 512, 128, (g, W, H) => { g.fillStyle = '#2a9a9a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 56px ${FONT}`; g.fillText('RUANG BIDAN', W / 2, H / 2 + 4); });
function buildPusk() {
  const b = new Build(), t = WT, x0 = PX - PW, x1 = PX + PW, W = '#cfeee2', cz = (PZ0 + PZ1) / 2;
  b.box('tile', '#eef2ee', [PX, FL - 0.01, cz], [2 * PW + 0.3, 0.02, PZ1 - PZ0 + 0.3], undefined, [1.0, 1.0]);
  b.box('wall', W, [PX, CEIL / 2, PZ0 - t / 2], [2 * PW + 2 * t, CEIL, t], undefined, [1.5, 1.5]); b.box('wall', W, [PX, CEIL / 2, PZ1 + t / 2], [2 * PW + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  b.box('wall', W, [x0 - t / 2, CEIL / 2, cz], [t, CEIL, PZ1 - PZ0], undefined, [1.5, 1.5]); b.box('wall', W, [x1 + t / 2, CEIL / 2, cz], [t, CEIL, PZ1 - PZ0], undefined, [1.5, 1.5]);
  b.box('col', '#f4f8f4', [PX, 0.55, PZ0 + 0.01], [2 * PW, 1.1, 0.02]); b.box('col', '#2a9a9a', [PX, 1.1, PZ0 + 0.015], [2 * PW, 0.05, 0.02]);   // dado + stripe
  b.box('col', '#f8f8f4', [PX, CEIL + 0.05, cz], [2 * PW + 0.3, 0.1, PZ1 - PZ0 + 0.3]);
  // desk with papers, a stethoscope, a pen cup; the bidan's chair behind it
  const D = DESK; b.box('wood', '#c8a070', [D.x, D.h - 0.03, D.z], [D.w, 0.06, D.d], undefined, [0.6, 0.6]); b.box('col', '#e8e4dc', [D.x, D.h / 2 - 0.03, D.z + 0.02], [D.w - 0.06, D.h - 0.06, D.d - 0.1]);
  b.box('col', '#ffffff', [D.x - 0.25, D.h + 0.005, D.z + 0.05], [0.3, 0.008, 0.22]); b.box('col', '#fbf3c0', [D.x - 0.18, D.h + 0.012, D.z + 0.02], [0.26, 0.008, 0.2], [0, 0.3, 0]);
  b.add('col', CYL, '#3a8acb', [D.x + 0.4, D.h + 0.06, D.z - 0.1], [0.04, 0.12, 0.04]); b.add('col', SPH, '#3a3a44', [D.x + 0.15, D.h + 0.02, D.z + 0.1], [0.05, 0.015, 0.05]);
  b.box('col', '#3a3a44', [D.x, 0.45, D.z - D.d / 2 - 0.3], [0.45, 0.05, 0.42]); b.box('col', '#3a3a44', [D.x, 0.75, D.z - D.d / 2 - 0.5], [0.45, 0.6, 0.05]);
  // exam bed with a white sheet + a folding curtain screen
  const B = BED; b.box('col', '#c9ccd2', [B.x, B.h / 2, B.z], [B.w, B.h, B.d]); b.box('col', '#ffffff', [B.x, B.h + 0.04, B.z], [B.w + 0.04, 0.08, B.d + 0.04]); b.box('col', '#bfe8e8', [B.x, B.h + 0.1, B.z - B.d / 2 + 0.22], [B.w - 0.1, 0.08, 0.3]);
  for (let i = 0; i < 3; i++) b.box('col', i % 2 ? '#d8f2ec' : '#bfe8e8', [B.x + 0.6, 0.95, B.z + 1.25 + i * 0.5], [0.03, 1.6, 0.5]);
  // medicine cabinet (glass front, bottles), a weighing scale, a sink with a tap
  b.box('wood', '#f4f4f0', [x1 - 0.22, 0.9, 0], [0.44, 1.8, 1.2]); b.box('col', '#bfe0f0', [x1 - 0.45, 1.25, 0], [0.02, 0.9, 1.05]);
  for (let i = 0; i < 9; i++) b.add('col', CYL, ['#e8402a', '#f2b234', '#3aa04a', '#3a8acb'][i % 4], [x1 - 0.3, 0.92 + Math.floor(i / 3) * 0.3, -0.4 + (i % 3) * 0.4], [0.05, 0.16, 0.05]);
  b.box('col', '#3a3a44', [PX + 2.4, 0.05, 2.0], [0.4, 0.1, 0.4]); b.box('col', '#3a3a44', [PX + 2.4, 0.6, 2.18], [0.06, 1.1, 0.06]); b.add('col', CYL, '#f4f4f0', [PX + 2.4, 1.2, 2.18], [0.12, 0.04, 0.12], [Math.PI / 2, 0, 0]);
  b.box('col', '#f4f8f8', [x0 + 0.25, 0.85, 2.3], [0.5, 0.15, 0.5]); b.add('col', CYL, '#c9ccd2', [x0 + 0.2, 1.05, 2.3], [0.02, 0.25, 0.02]);
  // a bench along the front wall for patients, a potted plant
  b.box('wood', '#8a5a32', [PX + 0.5, 0.42, PZ1 - 0.3], [2.0, 0.06, 0.4], undefined, [0.6, 0.6]);
  b.add('col', CYL, '#b8562e', [x0 + 0.35, 0.2, PZ0 + 0.4], [0.17, 0.4, 0.17]); for (let k = 0; k < 6; k++) b.add('col', SPH, '#4f8a3e', [x0 + 0.35 + (k - 2.5) * 0.06, 0.6 + (k % 2) * 0.12, PZ0 + 0.4], [0.13, 0.22, 0.13]);
  // the stool for the patient
  b.add('col', CYL, '#3a8acb', [STOOL.x, STOOL.h - 0.03, STOOL.z], [STOOL.w / 2, 0.06, STOOL.w / 2]); b.add('col', CYL, '#9a9aa2', [STOOL.x, (STOOL.h - 0.06) / 2, STOOL.z], [0.03, STOOL.h - 0.06, 0.03]);
  b.add('col', CYL, '#9a9aa2', [STOOL.x, 0.02, STOOL.z], [0.17, 0.03, 0.17]);
  // windows in the west wall (bright day outside)
  for (const z of [-0.6, 1.6]) { b.box('col', '#e8f6ff', [x0 + 0.01, 1.6, z], [0.02, 0.9, 0.9]); b.box('col', '#f4f4f0', [x0 + 0.03, 1.6, z], [0.03, 0.95, 0.05]); b.box('col', '#f4f4f0', [x0 + 0.03, 1.6, z], [0.03, 0.05, 0.95]); }
  return b;
}
let PUSK_M: THREE.Object3D[] | null = null;
export const Puskesmas: React.FC = () => {
  const mats = useMemo(() => MAT(), []);
  if (!PUSK_M) PUSK_M = meshes(buildPusk(), mats);
  return <group>
    <Prims list={PUSK_M} />
    <Card t={posterT()} k={'t-poster'} p={POSTER} s={[0.72, 0.99]} />
    <Card t={eyeChartT()} k={'t-eye'} p={[PX + 1.9, 1.55, PZ0 + 0.02]} s={[0.4, 0.6]} />
    <Card t={signT()} k={'t-sign'} p={[PX - 1.6, 2.35, PZ0 + 0.02]} s={[1.0, 0.25]} />
    <pointLight position={[PX, 2.5, 0.6]} intensity={6} distance={8} decay={1.3} color={'#f4fff8'} />
  </group>;
};

// ---------------- kelereng: the ring in the dirt, the marbles ----------------
const ringT = () => card('t-ring', 512, 512, (g, W) => { g.clearRect(0, 0, W, W); g.beginPath(); g.ellipse(W / 2, W / 2, W * 0.42, W * 0.42, 0, 0, 7); g.lineWidth = 12; g.strokeStyle = 'rgba(70,40,20,.75)'; g.stroke();
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; g.beginPath(); g.arc(W / 2 + Math.cos(a) * W * 0.44, W / 2 + Math.sin(a) * W * 0.44, 4, 0, 7); g.fillStyle = 'rgba(90,60,30,.5)'; g.fill(); } });
const DIRT_M = new THREE.MeshLambertMaterial({color: '#b89064'});
const RING_M = () => new THREE.MeshBasicMaterial({map: ringT(), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2});
let RM: THREE.Material | null = null;
const MARB = ['#3aa0e0', '#e8402a', '#2fa84a', '#f2b234', '#a04ac8', '#3aa0e0', '#f4f0e6', '#e8402a'];
const MAT_M = new Map<string, THREE.Material>();
const marbM = (c: string) => { let m = MAT_M.get(c); if (!m) { m = new THREE.MeshPhongMaterial({color: c, shininess: 120, specular: '#ffffff', transparent: true, opacity: 0.92}); MAT_M.set(c, m); } return m; };
export const Kelereng: React.FC<{shot: number}> = ({shot}) => {   // shot 0..1: the striker marble rolls into the ring and knocks one out
  if (!RM) RM = RING_M();
  const [rx, , rz] = RING, rnd = R(77);
  const list = MARB.map((c) => { const a = rnd() * Math.PI * 2, d = 0.05 + rnd() * 0.2; return {c, p: [rx + Math.cos(a) * d, 0.012, rz + Math.sin(a) * d] as V3}; });
  const hit = Math.max(0, Math.min(1, (shot - 0.5) / 0.5)), sx = Math.max(0, Math.min(1, shot / 0.5));
  list[0].p = [list[0].p[0] + 0.5 * hit, 0.012, list[0].p[2] - 0.2 * hit];
  const striker: V3 = [rx + 0.05 - 0.3 * (1 - sx), 0.014, rz + 0.55 - 0.45 * sx];
  return <group>
    <mesh geometry={BOX} material={DIRT_M} position={[rx, -0.012, rz]} scale={[3.2, 0.012, 2.6]} receiveShadow />
    <mesh geometry={PLANE} material={RM!} position={[rx, -0.004, rz]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.75, 0.75, 1]} />
    {list.map((m, i) => <mesh key={i} geometry={SPH} material={marbM(m.c)} position={[m.p[0], 0.02, m.p[2]]} scale={0.02} castShadow />)}
    <mesh geometry={SPH} material={marbM('#f4f0e6')} position={[striker[0], 0.025, striker[2]]} scale={0.025} castShadow />
  </group>;
};

// ---------------- kuman: cartoon germs bobbing around a point ----------------
function germT(i: number) { return card('t-germ' + i, 256, 256, (g) => { const col = ['#7ac83a', '#a04ac8', '#3ab8a0', '#c8a020'][i % 4]; g.beginPath();
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, r = k % 2 ? 78 : 96; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#fff'; for (const s of [-1, 1]) { g.beginPath(); g.arc(128 + s * 24, 112, 16, 0, 7); g.fill(); g.stroke(); } g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.arc(128 + s * 24 + 4, 114, 7, 0, 7); g.fill(); }
  g.lineWidth = 7; g.beginPath(); g.moveTo(102, 92); g.lineTo(122, 100); g.moveTo(154, 92); g.lineTo(134, 100); g.stroke();
  g.beginPath(); g.arc(128, 150, 20, 0.2, Math.PI - 0.2); g.stroke(); g.fillStyle = '#fff'; g.fillRect(118, 150, 8, 10); g.fillRect(130, 150, 8, 10); }); }
export const Kuman: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3; r?: number; n?: number}> = ({p, k, f, cam, r = 0.12, n = 5}) => {
  if (k <= 0) return null; const pop = k < 0.25 ? k / 0.25 : 1;
  return <group position={p}>{Array.from({length: n}, (_, i) => { const a = i / n * Math.PI * 2 + f * 0.04, q: V3 = [Math.cos(a) * r, 0.04 * Math.sin(f * 0.15 + i * 2) + (i % 2 ? 0.05 : -0.04), Math.sin(a) * r * 0.6];
    const s = 0.07 * pop * (0.8 + 0.3 * ((i * 37) % 5) / 5);
    return <group key={i} position={q} rotation={[0, yawTo([p[0] + q[0], p[1] + q[1], p[2] + q[2]], cam), 0]}><Card t={germT(i)} k={'t-germ' + i} s={[s, s]} rz={0.3 * Math.sin(f * 0.2 + i)} ro={6} /></group>; })}</group>;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENGINTIP</div>
    <div style={{fontSize: 104 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>ORANG MANDI,</div>
    <div style={{fontSize: 128 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>NANTI BINTITAN!</div>
  </div>;
};
void Z1; void PZ1; void PLANE;
