// PAYUNG kit (story-level, same language as 10_bantal / 17_biji: flat toon solids with vertex colours, painted canvas, ink).
//   RuangPayung  - Raka's ruang tamu: warm yellow walls, tiles, a window with a sill (the curtains are the Tirai piece), the wooden bufet
//                  (radio, vase), the baby's wooden cot, Ibu's chair facing the room, a low table, a bench by the front wall, the open
//                  door to the teras with the umbrella stand, photos, a clock, a hanging lamp; outside: a grey rainy sky, wet yard, fence
//   Tirai        - the blue flowered curtains on their rod; the right panel is pulled by the umbrella (hook), torn off (gone), the rod's
//                  right end drops (drop); TiraiTumpuk = the curtain in a heap on the floor
//   Toples       - the glass kerupuk jar (red lid): on the bufet, tipped by the umbrella, falling to the floor, lying, set upright again;
//                  KerupukLantai = the spilled kerupuk (flying out, lying, picked up one by one)
//   StandPayung  - the umbrella stand by the door, the red umbrella in it until Raka takes it
//   BayiCot      - the swaddled baby lying in the cot (camera-facing card: asleep / waking / crying)
//   Tangis       - crying lines + "OEEEK!" over the baby;   Pusar - spin lines around Raka
//   Hujan        - heavy rain streaks in a box (several volumes, keyed), with a skip test (under a roof, under the umbrella)
//   LangitHujan  - a grey rainy sky dome (inside 17_biji's sky dome at the teras); TerasExtra - steps, wet yard, Bu Sri's warung
//   ThumbTitle   - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, banana} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {X0, X1, Z0, Z1, CEIL, WT, DOOR, WIN, ROD, TIRAI, BUFET, TOPLES, TOPLES_JATUH, KERUPUK_LANTAI, COT, KURSI, STAND, MEJA, SOFA, TX, STEP, TERAS, WARUNG, type V3} from './payungData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX_ = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX_.get(k); if (!t) { t = f(); TX_.set(k, t); } return t; };

const plankT = () => once('p-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('p-wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,110,70' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('p-tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? 'rgba(90,120,150,.16)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, 64, 64); }
  g.strokeStyle = 'rgba(60,60,80,.3)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const weaveT = () => once('p-weave', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? 'rgba(120,70,20,.28)' : 'rgba(255,240,200,.3)'; g.fillRect(x, y, 16, 16);
    g.strokeStyle = 'rgba(80,40,10,.35)'; g.lineWidth = 1.5; g.strokeRect(x + 1, y + 1, 14, 14); }
  return tex(c, true); });
const earthT = () => once('p-earth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '90,80,70' : '230,235,245'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
/** the blue curtain cloth: soft vertical folds + white five-dot flowers */
const tiraiT = () => once('p-tirai', () => { const c = cv(256, 512), g = c.getContext('2d')!; g.fillStyle = '#3a9ad0'; g.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, 'rgba(20,60,110,.28)'); gr.addColorStop(0.5, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(20,60,110,.28)'); g.fillStyle = gr; g.fillRect(x, 0, 32, 512); }
  g.fillStyle = 'rgba(255,255,255,.9)';
  for (let y = 30; y < 512; y += 70) for (let x = (y / 70) % 2 ? 20 : 56; x < 256; x += 72) { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.beginPath(); g.arc(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 6, 0, 7); g.fill(); }
    g.fillStyle = '#f2c230'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  tile: lookToon({map: tileT(), vertexColors: true}), weave: lookToon({map: weaveT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true}),
  bamboo: lookToon({map: bambooT(), vertexColors: true}), tirai: lookToon({map: tiraiT(), vertexColors: true})});

// ---------------- the room (static geometry) ----------------
function buildRoom(sepia: boolean) {
  const b = new Build(), t = WT, WALL = '#f6d890', cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  b.box('tile', '#eef0f2', [cx, -0.01, cz], [X1 - X0 + 0.3, 0.02, Z1 - Z0 + 0.3], undefined, [1.2, 1.2]);
  const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
  bw(X0 - t, WIN.x0, 0, CEIL); bw(WIN.x1, X1 + t, 0, CEIL); bw(WIN.x0, WIN.x1, 0, WIN.y0); bw(WIN.x0, WIN.x1, WIN.y1, CEIL);
  b.box('wall', WALL, [cx, CEIL / 2, Z1 + t / 2], [X1 - X0 + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  b.box('wall', WALL, [X0 - t / 2, CEIL / 2, cz], [t, CEIL, Z1 - Z0], undefined, [1.5, 1.5]);
  const ew = (z0: number, z1: number, y0: number, y1: number) => b.box('wall', WALL, [X1 + t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.5, 1.5]);
  ew(Z0, DOOR.z0, 0, CEIL); ew(DOOR.z1, Z1, 0, CEIL); ew(DOOR.z0, DOOR.z1, DOOR.h, CEIL);
  // the frame pokes 1 cm into the opening, so its faces never sit on the wall's end faces (that z-fought into stripes)
  for (const z of [DOOR.z0 - 0.03, DOOR.z1 + 0.03]) b.box('col', '#7a4a2a', [X1 + t / 2, DOOR.h / 2, z], [t + 0.05, DOOR.h, 0.08]);
  b.box('col', '#7a4a2a', [X1 + t / 2, DOOR.h + 0.03, (DOOR.z0 + DOOR.z1) / 2], [t + 0.05, 0.08, DOOR.z1 - DOOR.z0 + 0.14]);
  b.box('wood', '#8a5a32', [X1 + t + 0.45, DOOR.h / 2, DOOR.z1 + 0.03], [0.9, DOOR.h - 0.04, 0.05], [0, 0, 0], [0.8, 0.8]);   // the door, swung open outward along the wall
  // skirting (a few mm off the walls: no coplanar faces)
  b.box('col', '#5aa8a0', [cx, 0.06, Z0 + 0.018], [X1 - X0 - 0.02, 0.12, 0.03]); b.box('col', '#5aa8a0', [X0 + 0.018, 0.06, cz], [0.03, 0.12, Z1 - Z0 - 0.02]);
  // window frame and sill (glassless, rain outside)
  const wx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0;
  for (const [x, w] of [[WIN.x0 - 0.03, 0.08], [WIN.x1 + 0.03, 0.08], [wx, 0.07]] as [number, number][]) b.box('col', '#7a4a2a', [x, (WIN.y0 + WIN.y1) / 2, Z0 - t / 2], [w, WIN.y1 - WIN.y0 + 0.14, t + 0.04]);   // 1 cm into the opening: no faces on the wall's end faces
  b.box('col', '#7a4a2a', [wx, WIN.y1 + 0.03, Z0 - t / 2], [ww + 0.14, 0.08, t + 0.04]); b.box('col', '#8a5a32', [wx, WIN.y0 - 0.03, Z0 + 0.06], [ww + 0.2, 0.05, 0.16]);
  // the bufet: body, two doors with knobs, a drawer line, the radio and a vase on top (the jar is the Toples piece)
  { const B = BUFET; b.box('wood', '#9a6a3e', [B.x, B.h / 2 + 0.04, B.z], [B.w, B.h - 0.08, B.d], undefined, [0.8, 0.8]);
    b.box('wood', '#7a4a2a', [B.x, B.h - 0.02, B.z], [B.w + 0.04, 0.04, B.d + 0.03], undefined, [0.8, 0.8]);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('col', '#5a3420', [B.x + dx * (B.w / 2 - 0.04), 0.03, B.z + dz * (B.d / 2 - 0.04)], [0.05, 0.06, 0.05]);
    for (const e of [-1, 1]) { b.box('col', '#7a4a2a', [B.x + e * B.w / 4, 0.36, B.z + B.d / 2 + 0.008], [B.w / 2 - 0.06, 0.48, 0.012]); b.add('col', SPH, '#f2c230', [B.x + e * 0.06, 0.4, B.z + B.d / 2 + 0.02], [0.018, 0.018, 0.018]); }
    b.box('col', '#7a4a2a', [B.x, 0.68, B.z + B.d / 2 + 0.008], [B.w - 0.06, 0.12, 0.012]);
    b.box('col', '#3a8a5a', [B.x + 0.22, B.h + 0.1, B.z - 0.02], [0.32, 0.18, 0.12]); b.add('col', CYL, '#2a2a30', [B.x + 0.14, B.h + 0.1, B.z + 0.045], [0.05, 0.01, 0.05], [Math.PI / 2, 0, 0]);
    b.box('col', '#f2e6c8', [B.x + 0.29, B.h + 0.12, B.z + 0.045], [0.1, 0.06, 0.01]); b.add('col', CYL, '#c9ccd2', [B.x + 0.34, B.h + 0.3, B.z - 0.05], [0.004, 0.25, 0.004], [0, 0, -0.4]);
    b.add('col', CYL, '#e86a4a', [B.x + 0.02, B.h + 0.1, B.z - 0.06], [0.05, 0.2, 0.05]); for (let i = 0; i < 3; i++) b.add('col', SPH, ['#f2c230', '#ffffff', '#e8402a'][i], [B.x + 0.02 + (i - 1) * 0.04, B.h + 0.25, B.z - 0.06], [0.035, 0.035, 0.035]); }
  // the baby's cot: legs, mattress, slatted sides (front side lower so the baby shows)
  { const C = COT, x0 = C.x - C.w / 2, x1 = C.x + C.w / 2, z0 = C.z - C.d / 2, z1 = C.z + C.d / 2;
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) b.box('wood', '#c88a4a', [x, C.rail / 2, z], [0.05, C.rail, 0.05], undefined, [0.5, 0.5]);
    b.box('wood', '#c88a4a', [C.x, C.h - 0.06, C.z], [C.w, 0.06, C.d], undefined, [0.6, 0.6]);
    b.box('col', '#f8f0f4', [C.x, C.h - 0.01, C.z], [C.w - 0.08, 0.06, C.d - 0.08]); b.box('col', '#f2a0b8', [C.x - C.w / 2 + 0.16, C.h + 0.04, C.z], [0.2, 0.05, C.d - 0.14]);   // mattress + a pink pillow
    const front = C.h + 0.09;
    b.box('wood', '#c88a4a', [C.x, front, z1], [C.w, 0.04, 0.04], undefined, [0.6, 0.6]); b.box('wood', '#c88a4a', [C.x, C.rail, z0], [C.w, 0.04, 0.04], undefined, [0.6, 0.6]);
    for (const x of [x0, x1]) b.box('wood', '#c88a4a', [x, C.rail, C.z], [0.04, 0.04, C.d], undefined, [0.6, 0.6]);
    for (let i = 1; i < 6; i++) { const x = x0 + i * C.w / 6; b.box('col', '#d89a5a', [x, (C.h + front) / 2, z1], [0.034, front - C.h, 0.034]); b.box('col', '#d89a5a', [x, (C.h + C.rail) / 2, z0], [0.034, C.rail - C.h, 0.034]); }   // fewer, thicker slats: thin front/back rows shimmered against each other
    for (let i = 1; i < 4; i++) { const z = z0 + i * C.d / 4; for (const x of [x0, x1]) b.box('col', '#d89a5a', [x, (C.h + C.rail) / 2, z], [0.034, C.rail - C.h, 0.034]); }
    // a mobile toy over it
    b.add('col', CYL, '#c9ccd2', [x1 - 0.05, C.rail + 0.35, z0 + 0.05], [0.008, 0.7, 0.008]); b.add('col', CYL, '#c9ccd2', [C.x + 0.2, C.rail + 0.68, z0 + 0.15], [0.006, 0.5, 0.006], [0, 0, Math.PI / 2]);
    for (const [dx, c] of [[-0.02, '#f2c230'], [0.18, '#5ab0e0'], [0.36, '#e8607a']] as [number, string][]) { b.add('col', CYL, '#c9ccd2', [C.x + dx, C.rail + 0.6, z0 + 0.15], [0.003, 0.14, 0.003]); b.add('col', SPH, c, [C.x + dx, C.rail + 0.5, z0 + 0.15], [0.04, 0.04, 0.04]); } }
  // Ibu's chair, facing +z (back on the -z side)
  { const K = KURSI; b.box('wood', '#7a4a2a', [K.x, K.h - 0.03, K.z], [K.w, 0.06, K.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [K.x + ex * (K.w / 2 - 0.04), (K.h - 0.06) / 2, K.z + ez * (K.d / 2 - 0.04)], [0.05, K.h - 0.06, 0.05]);
    b.box('wood', '#7a4a2a', [K.x, K.h + 0.28, K.z - K.d / 2 + 0.03], [K.w, 0.5, 0.05], undefined, [0.6, 0.6]); b.box('col', '#e8a03a', [K.x, K.h + 0.01, K.z], [K.w - 0.1, 0.03, K.d - 0.1]); }
  // low table (glasses, a plate of pisang goreng), bench by the front wall
  { const M = MEJA; b.box('wood', '#8a5a32', [M.x, M.h - 0.03, M.z], [M.w, 0.06, M.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [M.x + ex * (M.w / 2 - 0.04), (M.h - 0.06) / 2, M.z + ez * (M.d / 2 - 0.04)], [0.045, M.h - 0.06, 0.045]);
    b.add('col', CYL, '#f4f0e6', [M.x + 0.16, M.h + 0.06, M.z + 0.05], [0.035, 0.1, 0.035]); b.add('col', CYL, '#f4f0e6', [M.x + 0.25, M.h + 0.06, M.z - 0.05], [0.035, 0.1, 0.035]);
    b.add('col', CYL, '#f4f0e6', [M.x - 0.12, M.h + 0.012, M.z], [0.14, 0.02, 0.14]); for (let i = 0; i < 4; i++) b.add('col', SPH, '#d89a3a', [M.x - 0.12 + (i - 1.5) * 0.05, M.h + 0.04, M.z + (i % 2) * 0.03], [0.04, 0.02, 0.025]); }
  { const S = SOFA; b.box('wood', '#8a5a32', [S.x, S.h - 0.03, S.z], [S.w, 0.06, S.d], undefined, [0.6, 0.6]); b.box('wood', '#8a5a32', [S.x, S.h + 0.3, S.z + S.d / 2 - 0.03], [S.w, 0.55, 0.05], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) b.box('wood', '#6a3a22', [S.x + ex * (S.w / 2 - 0.05), S.h / 2, S.z], [0.06, S.h, S.d]); }
  // tikar, photos, a wall clock, a calendar, a plant
  b.box('weave', '#e0b870', [-0.25, 0.004, -1.25], [2.0, 0.008, 1.5], undefined, [0.5, 0.5]);
  for (const [x, w, h, c] of [[0.65, 0.42, 0.32, '#bfe0f0'], [1.25, 0.3, 0.4, '#f2b0c8'], [-0.62, 0.28, 0.36, '#c8e8a8']] as [number, number, number, string][]) {
    b.box('col', '#6a3a22', [x, 1.75, Z0 + 0.025], [w + 0.06, h + 0.06, 0.03]); b.box('col', c, [x, 1.75, Z0 + 0.045], [w, h, 0.01]); }
  b.add('col', CYL, '#f8f4ea', [1.95, 2.25, Z0 + 0.04], [0.15, 0.03, 0.15], [Math.PI / 2, 0, 0]); b.add('col', CYL, '#6a3a22', [1.95, 2.25, Z0 + 0.03], [0.17, 0.02, 0.17], [Math.PI / 2, 0, 0]);
  b.box('col', '#2a2224', [1.95, 2.29, Z0 + 0.065], [0.012, 0.09, 0.008]); b.box('col', '#2a2224', [1.98, 2.25, Z0 + 0.065], [0.07, 0.012, 0.008]);
  b.box('col', '#f8f4ea', [X0 + 0.04, 1.45, -0.6], [0.02, 0.5, 0.4]); b.box('col', '#c8302a', [X0 + 0.05, 1.63, -0.6], [0.01, 0.12, 0.4]);
  b.add('col', CYL, '#b2502f', [X0 + 0.35, 0.17, -2.9], [0.16, 0.34, 0.16]); for (let k = 0; k < 7; k++) b.add('col', SPH, ['#3f8a3a', '#2f7a32', '#5aa04a'][k % 3], [X0 + 0.35 + Math.cos(k) * 0.12, 0.5 + (k % 3) * 0.14, -2.9 + Math.sin(k) * 0.12], [0.13, 0.17, 0.13]);
  // a hanging ceiling lamp
  b.add('col', CYL, '#3a2a24', [0.0, CEIL - 0.25, -0.9], [0.008, 0.5, 0.008]); b.add('col', CYL, '#e8e0cc', [0.0, CEIL - 0.52, -0.9], [0.16, 0.1, 0.16]);
  // outside: a short teras floor at the door, the wet yard, puddles, a bamboo fence, banana plants, a neighbour house (window and door views)
  b.box('col', '#a89a8a', [X1 + 0.85, 0.04, (DOOR.z0 + DOOR.z1) / 2], [1.4, 0.08, 3.0]);
  b.box('earth', '#7f7468', [X1 + 6, -0.02, 0.4], [12, 0.02, 16], undefined, [3, 3]); b.box('earth', '#7f7468', [-0.4, -0.02, Z0 - 6], [14, 0.02, 12], undefined, [3, 3]);
  for (const [x, z, w, d] of [[X1 + 2.6, 0.2, 1.6, 0.9], [X1 + 4.4, 2.4, 1.2, 0.7], [-1.6, Z0 - 2.2, 1.4, 0.8], [0.8, Z0 - 3.6, 1.8, 1.0]] as [number, number, number, number][])
    b.add('col', CYL, '#9aa8b8', [x, -0.004, z], [w / 2, 0.006, d / 2]);
  for (let i = 0; i < 40; i++) b.add('bamboo', CYL, '#b89a60', [X1 + 6.2, 0.5, -7 + i * 0.4], [0.035, 1.0, 0.035]);
  for (let i = 0; i < 34; i++) b.add('bamboo', CYL, '#b89a60', [-6.5 + i * 0.4, 0.5, Z0 - 5.0], [0.035, 1.0, 0.035]);
  banana(b, [-3.6, 0, Z0 - 6.0]); banana(b, [X1 + 4.6, 0, 3.6]); banana(b, [1.8, 0, Z0 - 6.5]);
  b.box('wall', '#d8c8a8', [X1 + 9.5, 1.4, 0.5], [0.3, 2.8, 6], undefined, [1.5, 1.5]); b.box('col', '#a8482a', [X1 + 9.4, 3.0, 0.5], [1.2, 0.14, 6.6]);
  b.box('col', '#5a3a2a', [X1 + 9.33, 1.0, 0.2], [0.04, 2.0, 0.9]); b.box('col', '#7fb0d0', [X1 + 9.33, 1.5, 2.0], [0.04, 0.7, 1.0]);
  b.box('wall', '#c8d8b8', [-0.6, 1.4, Z0 - 8.5], [7, 2.8, 0.3], undefined, [1.5, 1.5]); b.box('col', '#a8482a', [-0.6, 3.0, Z0 - 8.4], [7.6, 0.14, 1.2]);
  void sepia;
  return b;
}
const ROOM_M = new Map<string, THREE.Object3D[]>();
let SKY_M: THREE.MeshBasicMaterial | null = null;
const skyM = () => { if (SKY_M) return SKY_M;
  const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6e7a8c'); gr.addColorStop(0.6, '#a8b2c0'); gr.addColorStop(1, '#d0d6de'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  SKY_M = new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.DoubleSide}); return SKY_M; };
export const RuangPayung: React.FC<{lamp: number}> = ({lamp}) => {
  const mats = useMemo(() => MAT(), []);
  let m = ROOM_M.get('r'); if (!m) { m = meshes(buildRoom(false), mats); ROOM_M.set('r', m); }
  return <group>
    <Prims list={m} />
    <mesh geometry={BOX} position={[(X0 + X1) / 2, CEIL + 0.055, (Z0 + Z1) / 2]} scale={[X1 - X0 + 0.3, 0.1, Z1 - Z0 + 0.3]}><meshToonMaterial color={'#f2ead8'} /></mesh>
    <mesh geometry={PLANE} material={skyM()} position={[-0.4, 4, Z0 - 11]} scale={[46, 16, 1]} />
    <mesh geometry={PLANE} material={skyM()} position={[X1 + 13, 4, 0.4]} rotation={[0, -Math.PI / 2, 0]} scale={[46, 16, 1]} />
    <mesh geometry={CYL} position={[0.0, CEIL - 0.6, -0.9]} scale={[0.09, 0.07, 0.09]}><meshBasicMaterial color={lamp > 0.5 ? '#fff0c0' : '#e8dcc0'} toneMapped={false} /></mesh>
    {lamp > 0.01 && <pointLight position={[0.0, CEIL - 0.75, -0.9]} intensity={8 * lamp} distance={7} decay={1.4} color={'#ffd9a0'} />}
  </group>;
};

// ---------------- the curtains ----------------
let TIRAI_MAT: THREE.Material | null = null;
const tiraiM = () => { if (!TIRAI_MAT) TIRAI_MAT = lookToon({map: tiraiT()}); return TIRAI_MAT; };
const rodM = lookToon({color: '#7a4a2a'});
/** a panel of folded cloth hanging from y top to bot, w wide, centred at x (thin wavy box strips, 6 folds) */
const Panel: React.FC<{x: number; z: number; top: number; bot: number; w: number; pull?: number; sway?: number}> = ({x, z, top, bot, w, pull = 0, sway = 0}) => {
  const h = top - bot, n = 6;
  return <group position={[x, top, z]} rotation={[pull * 0.18 + sway, 0, -pull * 0.12]}>
    {Array.from({length: n}, (_, i) => <mesh key={i} geometry={BOX} material={tiraiM()} position={[(i - (n - 1) / 2) * w / n, -h / 2, (i % 2 ? 0.018 : 0) + 0.012]} scale={[w / n + 0.012, h, 0.02]} castShadow />)}
  </group>;
};
/** the curtains: hook 0..1 = the right panel pulled out toward the umbrella; gone = the right panel torn off (on the umbrella); drop 0..1 = the rod's right end falls */
export const Tirai: React.FC<{hook: number; gone: boolean; drop: number; f: number}> = ({hook, gone, drop, f}) => {
  const T = TIRAI, rodA = -0.62 * sm(drop), L = ROD.x1 - ROD.x0, sway = 0.03 * Math.sin(f * 0.07);
  return <group>
    <group position={[ROD.x0, ROD.y, ROD.z]} rotation={[0, 0, rodA]}>
      <mesh geometry={CYL} material={rodM} position={[L / 2, 0, 0]} scale={[0.016, L, 0.016]} rotation={[0, 0, Math.PI / 2]} castShadow />
      {[0, L].map((x, i) => <mesh key={i} geometry={SPH} material={rodM} position={[x, 0, 0]} scale={[0.035, 0.035, 0.035]} />)}
    </group>
    {[[ROD.x0 + 0.06, ROD.y + 0.05], [ROD.x1 - 0.06, ROD.y + 0.05]].map(([x, y], i) => <mesh key={'b' + i} geometry={BOX} material={rodM} position={[x, y, Z0 + 0.05]} scale={[0.03, 0.08, 0.1]} />)}
    <Panel x={T.xl} z={T.z} top={T.top} bot={T.bot} w={T.w} sway={sway} />
    {!gone && <Panel x={T.xr + 0.06 * hook} z={T.z} top={T.top - 0.03 * hook} bot={T.bot + 0.05 * hook} w={T.w * (1 - 0.2 * hook)} pull={hook} sway={-sway} />}
  </group>;
};
/** the torn-off curtain in a heap on the floor */
export const TiraiTumpuk: React.FC<{p: V3; k: number}> = ({p, k}) => k <= 0.01 ? null : <group position={p}>
  {[[0, 0.06, 0, 0.34, 0.07, 0.24], [0.14, 0.09, 0.05, 0.2, 0.06, 0.16], [-0.16, 0.08, -0.04, 0.2, 0.05, 0.15], [0.02, 0.13, 0.02, 0.16, 0.05, 0.12]].map(([x, y, z, a, b2, c], i) =>
    <mesh key={i} geometry={SPH} material={tiraiM()} position={[x, y * k, z]} scale={[a, b2 * k, c]} castShadow receiveShadow />)}
</group>;

// ---------------- the kerupuk jar ----------------
const glassM = new THREE.MeshToonMaterial({color: '#d8eef6', transparent: true, opacity: 0.55});
const lidM = lookToon({color: '#d8302a'}), kerM = lookToon({color: '#f8ecc0'}), kerM2 = lookToon({color: '#f0d890'});
const JR = 0.11, JH = 0.24;
const KR = (() => { const r = R(17), o: [number, number, number, number][] = []; for (let i = 0; i < 10; i++) o.push([(r() - 0.5) * 0.14, 0.04 + r() * 0.15, (r() - 0.5) * 0.14, r() * 3]); return o; })();
/** the jar: a group whose origin is its bottom centre. s: 'atas' on the bufet, tip 0..1 leans over the front edge, fall 0..1 to the floor
 *  (lands on its side, the lid rolls off), 'tegak' 0..1 set upright again on the floor; full 0..1 how much kerupuk is still inside */
export const Toples: React.FC<{tip: number; fall: number; up: number; full: number; lid: boolean}> = ({tip, fall, up, full, lid}) => {
  const e = TOPLES, edgeZ = BUFET.z + BUFET.d / 2, a = TOPLES_JATUH;
  let pos: V3 = e, rx = 0.55 * sm(tip) + 0.18 * Math.sin(tip * Math.PI * 3) * (1 - tip);
  if (tip > 0) pos = [e[0], e[1], e[2] + (edgeZ - 0.04 - e[2]) * sm(tip)];
  if (fall > 0) { const k = sm(fall), x = e[0] + (a[0] - e[0]) * k, z = edgeZ + (a[2] - edgeZ) * k, y = e[1] * (1 - k * k) + 0.12 * Math.sin(Math.PI * k) * (1 - k); pos = [x, Math.max(JR, y + JR * k), z]; rx = 0.55 + (Math.PI / 2 - 0.55) * k; }
  if (up > 0) { pos = [a[0], JR * (1 - sm(up)), a[2]]; rx = (Math.PI / 2) * (1 - sm(up)); }
  return <group position={pos} rotation={[rx, fall > 0 && up <= 0 ? 0.4 * sm(fall) : 0, 0]}>
    <mesh geometry={CYL} material={glassM} position={[0, JH / 2, 0]} scale={[JR, JH, JR]} />
    <mesh geometry={CYL} material={lookToon({color: '#a8c8d8'})} position={[0, 0.01, 0]} scale={[JR + 0.005, 0.02, JR + 0.005]} />
    {lid && <mesh geometry={CYL} material={lidM} position={[0, JH + 0.02, 0]} scale={[JR + 0.012, 0.04, JR + 0.012]} castShadow />}
    {KR.slice(0, Math.round(KR.length * full)).map(([x, y, z, r], i) => <mesh key={i} geometry={SPH} material={i % 2 ? kerM : kerM2} position={[x * 0.8, Math.min(y, JH - 0.04), z * 0.8]} rotation={[r, r * 2, 0]} scale={[0.05, 0.016, 0.04]} />)}
  </group>;
};
/** the lid that rolls off after the fall */
export const TutupToples: React.FC<{k: number}> = ({k}) => { if (k <= 0) return null; const a = TOPLES_JATUH, q = sm(k);
  return <mesh geometry={CYL} material={lidM} position={[a[0] + 0.45 * q, JR + 0.02 - 0.0 * q, a[2] + 0.2 * q]} rotation={[Math.PI / 2, 0, q * 6]} scale={[JR + 0.012, 0.04, JR + 0.012]} castShadow />; };
const KL = (() => { const r = R(29), o: [number, number, number, number][] = []; for (let i = 0; i < 18; i++) { const a = r() * Math.PI * 2, d = 0.12 + r() * 0.55; o.push([Math.cos(a) * d * 1.2, Math.sin(a) * d * 0.7 + 0.1, r() * 3, r()]); } return o; })();
/** the spilled kerupuk: out 0..1 = flying out of the jar onto the floor, left 0..1 = how many still lie there (picked up) */
export const KerupukLantai: React.FC<{out: number; left: number}> = ({out, left}) => {
  if (out <= 0) return null; const c = KERUPUK_LANTAI, src: V3 = [TOPLES_JATUH[0], 0.15, TOPLES_JATUH[2]];
  return <group>{KL.map(([dx, dz, r, w], i) => {
    if (i >= Math.round(KL.length * left)) return null;
    const k = cl((out - w * 0.35) / 0.65); if (k <= 0) return null; const q = sm(k), tx = c[0] + dx, tz = c[2] + dz;
    const x = src[0] + (tx - src[0]) * q, z = src[2] + (tz - src[2]) * q, y = 0.012 + (src[1] + 0.25 * Math.sin(Math.PI * q)) * (1 - q);
    return <mesh key={i} geometry={SPH} material={i % 2 ? kerM : kerM2} position={[x, y, z]} rotation={[0.1 * r, r * 2 + q * 5 * (1 - q), 0]} scale={[0.055, 0.016, 0.045]} castShadow />; })}</group>;
};
/** kerupuk flying through the air (the thumbnail: frozen mid-air around the jar) */
export const KerupukTerbang: React.FC<{p: V3}> = ({p}) => <group position={p}>{KL.slice(0, 9).map(([dx, dz, r], i) =>
  <mesh key={i} geometry={SPH} material={i % 2 ? kerM : kerM2} position={[dx * 0.5, 0.1 + (i % 4) * 0.07, dz * 0.4]} rotation={[r, r * 2, r]} scale={[0.055, 0.016, 0.045]} />)}</group>;

// ---------------- the umbrella stand (the red umbrella stands in it until Raka takes it) ----------------
const potM = lookToon({color: '#2f6fb0'}), payM = lookToon({color: '#e8302a'}), hdlM = lookToon({color: '#6a3a22'});
export const StandPayung: React.FC<{full: boolean}> = ({full}) => <group position={STAND}>
  <mesh geometry={CYL} material={potM} position={[0, 0.25, 0]} scale={[0.12, 0.5, 0.12]} castShadow />
  <mesh geometry={CYL} material={lookToon({color: '#f2c230'})} position={[0, 0.42, 0]} scale={[0.125, 0.04, 0.125]} />
  {full && <group position={[0.02, 0.0, 0.0]} rotation={[0, 0, -0.08]}>
    <mesh geometry={CYL} material={payM} position={[0, 0.55, 0]} scale={[0.045, 0.55, 0.045]} castShadow />
    <mesh geometry={CYL} material={lookToon({color: '#c9ccd2'})} position={[0, 0.95, 0]} scale={[0.01, 0.3, 0.01]} />
    <mesh geometry={new THREE.TorusGeometry(0.05, 0.014, 8, 16, Math.PI)} material={hdlM} position={[-0.05, 1.1, 0]} rotation={[0, 0, Math.PI]} />
  </group>}
  {/* a black umbrella that stays in the stand */}
  <mesh geometry={CYL} material={lookToon({color: '#2a2a30'})} position={[-0.04, 0.5, 0.03]} rotation={[0.08, 0, 0.12]} scale={[0.04, 0.6, 0.04]} />
</group>;

// ---------------- the baby in the cot ----------------
const bayiT = (s: 'tidur' | 'bangun' | 'nangis0' | 'nangis1') => card('bayicot:' + s, 300, 170, (g) => {
  g.lineJoin = 'round'; g.lineCap = 'round';
  // swaddle (lying, head at the left)
  const S = () => { g.moveTo(92, 60); g.quadraticCurveTo(150, 34, 250, 52); g.quadraticCurveTo(292, 70, 270, 118); g.quadraticCurveTo(170, 140, 96, 128); g.closePath(); };
  g.beginPath(); S(); g.fillStyle = '#f6d85a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.save(); g.beginPath(); S(); g.clip(); g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(110 + (i % 7) * 26, 66 + Math.floor(i / 7) * 34 + (i % 2) * 8, 6, 0, 7); g.fill(); } g.restore();
  g.beginPath(); S(); g.lineWidth = 8; g.stroke();
  const hx = 70, hy = 88;
  g.beginPath(); g.arc(hx, hy, 48, 0, 7); g.fillStyle = '#e6b38a'; g.fill(); g.lineWidth = 8; g.stroke();
  g.beginPath(); g.arc(hx - 6, hy - 6, 50, Math.PI * 0.62, Math.PI * 1.42); g.closePath(); g.fillStyle = '#f2a0b8'; g.fill(); g.stroke();
  g.lineWidth = 6; g.strokeStyle = INK;
  if (s === 'tidur') { for (const dy of [-16, 14]) { g.beginPath(); g.arc(hx + 20, hy + dy, 9, -Math.PI / 2 + 0.3, Math.PI / 2 - 0.3); g.stroke(); }
    g.fillStyle = 'rgba(240,120,120,.5)'; g.beginPath(); g.arc(hx + 6, hy + 30, 9, 0, 7); g.fill(); }
  else if (s === 'bangun') { g.fillStyle = INK; for (const dy of [-16, 14]) { g.beginPath(); g.arc(hx + 18, hy + dy, 7, 0, 7); g.fill(); } g.beginPath(); g.ellipse(hx + 36, hy, 5, 7, 0, 0, 7); g.stroke(); }
  else { const alt = s === 'nangis1';
    for (const dy of [-16, 14]) { g.beginPath(); g.moveTo(hx + 10, hy + dy - 8); g.lineTo(hx + 22, hy + dy); g.lineTo(hx + 10, hy + dy + 8); g.stroke(); }
    g.beginPath(); g.ellipse(hx + 38, hy, alt ? 13 : 10, alt ? 16 : 12, 0, 0, 7); g.fillStyle = '#c8302a'; g.fill(); g.stroke();
    g.fillStyle = '#7fd0f4'; for (const dy of [-30, 28]) { g.beginPath(); g.ellipse(hx + 14, hy + dy + (alt ? 6 : 0), 6, 10, 0, 0, 7); g.fill(); } }
});
export const BayiCot: React.FC<{p: V3; s: 'tidur' | 'bangun' | 'nangis'; f: number; cam: THREE.Vector3; jolt?: number}> = ({p, s, f, cam, jolt = 0}) => {
  const k = s === 'nangis' ? (Math.floor(f / 4) % 2 ? 'nangis1' : 'nangis0') : s, sh = s === 'nangis' ? 0.006 * Math.sin(f * 1.7) : 0;
  return <group position={[p[0] + sh, p[1] + 0.15 + 0.03 * jolt, p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={bayiT(k)} k={'bayicot:' + k} s={[0.44, 0.25]} ro={2} /></group>;
};
const tangisT = () => card('tangis', 512, 256, (g) => { g.lineCap = 'round'; g.lineJoin = 'round';
  g.font = `900 92px ${FONT}`; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = INK; g.strokeText('OEEEK!', 256, 120); g.fillStyle = '#7fd0f4'; g.fillText('OEEEK!', 256, 120);
  g.lineWidth = 10; for (const [x, y, a] of [[40, 70, -2.6], [30, 130, 3.14], [470, 70, -0.5], [480, 130, 0], [256, 200, 1.57]] as [number, number, number][]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); g.stroke(); } });
/** "OEEEK!" over the crying baby, shaking */
export const Tangis: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3; s?: number}> = ({p, k, f, cam, s = 0.55}) => {
  if (k <= 0.01) return null; const q = sm(k) * (1 + 0.06 * Math.sin(f * 1.3));
  return <group position={[p[0] + 0.01 * Math.sin(f * 2.1), p[1], p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={tangisT()} k="tangis" s={[s * q, s * 0.5 * q]} rz={-0.08} ro={6} /></group>;
};
const pusarT = () => card('pusar', 512, 256, (g) => { g.lineCap = 'round';
  for (const [r, w, a0, a1] of [[220, 12, 3.4, 5.6], [180, 8, 0.4, 2.2], [235, 8, 0.6, 1.4]] as [number, number, number, number][]) { g.beginPath(); g.ellipse(256, 128, r, r * 0.42, 0, a0, a1); g.lineWidth = w + 8; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = '#ffffff'; g.stroke(); } });
/** spin lines around Raka's middle while he twirls */
export const Pusar: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3}> = ({p, k, f, cam}) => k <= 0.01 ? null :
  <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={pusarT()} k="pusar" s={[0.95 * k, 0.48 * k]} rz={0.15 * Math.sin(f * 0.5)} ro={5} /></group>;

const lingkarT = () => card('lingkar', 256, 256, (g) => { g.setLineDash([22, 14]); g.beginPath(); g.arc(128, 128, 100, 0, 7); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#ff3a2a'; g.stroke(); });
/** a dashed red ring that pops around a detail (the umbrella's pointed tip) */
export const Lingkar: React.FC<{p: V3; k: number; cam: THREE.Vector3; s?: number}> = ({p, k, cam, s = 0.26}) => { if (k <= 0.01) return null; const q = s * (k < 0.2 ? 1.3 * k / 0.2 : k < 0.35 ? 1.3 - (k - 0.2) / 0.15 * 0.3 : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={lingkarT()} k="lingkar" s={[q, q]} ro={6} /></group>; };

// ---------------- rain ----------------
type RainO = {obj: THREE.LineSegments; P: [number, number, number][]};
const RAINS = new Map<string, RainO>();
/** heavy rain streaks in a box (centre c, size sz), n streaks; skip(x, z) = true keeps a streak out (under a roof, under the umbrella) */
export const Hujan: React.FC<{id: string; c: V3; sz: [number, number, number]; n: number; f: number; skip?: (x: number, z: number) => boolean; op?: number}> = ({id, c, sz, n, f, skip, op = 0.6}) => {
  let o = RAINS.get(id);
  if (!o) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3));
    const obj = new THREE.LineSegments(g, new THREE.LineBasicMaterial({color: '#f4f8ff', transparent: true, opacity: op, fog: false, toneMapped: false})); obj.frustumCulled = false; obj.layers.set(NOINK);
    const r = R(id.length * 31 + 7), P: [number, number, number][] = []; for (let i = 0; i < n; i++) P.push([r(), r(), r()]); o = {obj, P}; RAINS.set(id, o); }
  const a = o.obj.geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < n; i++) { const [u, v, w] = o.P[i], x = c[0] + (u - 0.5) * sz[0], z = c[2] + (w - 0.5) * sz[2], y = c[1] + ((v * sz[1] - (f / 30) * 10) % sz[1] + sz[1]) % sz[1];
    if (skip && skip(x, z)) { a.setXYZ(i * 2, 0, -50, 0); a.setXYZ(i * 2 + 1, 0, -50, 0); continue; }
    a.setXYZ(i * 2, x, y, z); a.setXYZ(i * 2 + 1, x + 0.05, y + 0.6, z + 0.02); }
  a.needsUpdate = true;
  return <primitive object={o.obj} />;
};
const ringT = () => card('cipratan', 128, 64, (g) => { g.beginPath(); g.ellipse(64, 40, 50, 14, 0, 0, 7); g.lineWidth = 6; g.strokeStyle = 'rgba(240,248,255,.85)'; g.stroke(); });
const SPL = (() => { const r = R(71), o: [number, number, number][] = []; for (let i = 0; i < 60; i++) o.push([r(), r(), r()]); return o; })();
/** splash rings on the wet ground (flat, popping and fading) in an area */
export const Cipratan: React.FC<{c: V3; sz: [number, number]; f: number; skip?: (x: number, z: number) => boolean}> = ({c, sz, f, skip}) => <group>{SPL.map(([u, w, ph], i) => {
  const t = ((f / 30) * 2.2 + ph) % 1, x = c[0] + (u - 0.5) * sz[0], z = c[1] + (w - 0.5) * sz[1]; if (skip && skip(x, z)) return null; const s = 0.05 + 0.16 * t;
  return <mesh key={i} geometry={PLANE} position={[x, c[2] + 0.004, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[s, s * 0.5, 1]}>
    <meshBasicMaterial map={ringT()} transparent opacity={1 - t} depthWrite={false} toneMapped={false} /></mesh>; })}</group>;

// ---------------- the teras extras: grey sky, steps, wet yard, Bu Sri's warung ----------------
let GSKY: THREE.Mesh | null = null;
export const LangitHujan: React.FC<{c: V3}> = ({c}) => {
  if (!GSKY) { const k = cv(64, 256), g = k.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5e6878'); gr.addColorStop(0.55, '#97a2b2'); gr.addColorStop(1, '#c4cbd6'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
    GSKY = new THREE.Mesh(new THREE.SphereGeometry(36, 40, 20), new THREE.MeshBasicMaterial({map: tex(k), side: THREE.BackSide, fog: false, toneMapped: false})); GSKY.layers.set(NOINK); }
  return <primitive object={GSKY} position={[c[0], c[1] - 2, c[2]]} />;
};
const signT = () => card('warung-sign', 512, 128, (g) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, 512, 128); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, 502, 118);
  g.font = `900 64px ${FONT}`; g.textAlign = 'center'; g.fillStyle = '#c8202a'; g.fillText('WARUNG BU SRI', 256, 88); });
const sachetT = () => card('warung-sachet', 256, 128, (g) => { const cols = ['#e8402a', '#2f8ad0', '#f2c230', '#3aa84a', '#e86aa8', '#f28a2a'];
  for (let i = 0; i < 12; i++) { g.fillStyle = cols[i % 6]; g.fillRect((i % 6) * 42 + 4, Math.floor(i / 6) * 62 + 4, 36, 56); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect((i % 6) * 42 + 4, Math.floor(i / 6) * 62 + 4, 36, 56); } });
let TERAS_M: THREE.Object3D[] | null = null, WARUNG_M: THREE.Object3D[] = [];
export const TerasExtra: React.FC<{cam: THREE.Vector3}> = ({cam}) => {
  const mats = useMemo(() => MAT(), []);
  if (!TERAS_M) {
    const b = new Build();
    // the two steps down from the teras (tiled like it), darker wet yard, puddles
    b.box('col', '#e8dcc8', [TX + STEP.x, TERAS.h * 0.33, STEP.z0 + STEP.d / 2], [STEP.w, TERAS.h * 0.66, STEP.d]);
    b.box('col', '#e8dcc8', [TX + STEP.x, TERAS.h * 0.165, STEP.z0 + STEP.d * 1.5], [STEP.w, TERAS.h * 0.33, STEP.d]);
    b.box('earth', '#8a7c6a', [TX, -0.006, 8], [30, 0.006, 16], undefined, [3, 3]);
    for (const [x, z, w, d] of [[1.8, 3.6, 1.8, 0.9], [-1.2, 4.4, 1.4, 0.7], [2.6, 5.6, 1.2, 0.6], [-3.2, 3.0, 1.6, 0.8]] as [number, number, number, number][]) b.add('col', CYL, '#a4b2c2', [TX + x, -0.002, z], [w / 2, 0.004, d / 2]);
    TERAS_M = meshes(b, mats);
    // Bu Sri's warung, built facing -z around the origin, turned to face -x (the path) by its group
    const w = new Build(), W = {...WARUNG, x: 0, z: 0}, zf = -W.d / 2;
    w.box('wood', '#b07a42', [W.x, W.h / 2, zf + 0.17], [W.w, W.h, 0.34], undefined, [0.8, 0.8]);
    w.box('col', '#8a5a32', [W.x, W.h + 0.02, zf + 0.17], [W.w + 0.06, 0.04, 0.42]);
    w.box('wood', '#9a6a3e', [W.x, 1.2, W.d / 2 - 0.05], [W.w, 2.4, 0.1], undefined, [0.8, 0.8]);
    for (const sx of [-1, 1]) { w.box('wood', '#6a3a22', [sx * W.w / 2, 1.15, zf - 0.29], [0.1, 2.3, 0.1], undefined, [0.5, 0.5]); w.box('wood', '#9a6a3e', [sx * (W.w / 2 - 0.03), 1.2, 0], [0.06, 2.4, W.d], undefined, [0.8, 0.8]); }
    for (const y of [1.25, 1.65, 2.05]) w.box('col', '#7a4a2a', [0, y, W.d / 2 - 0.2], [W.w - 0.15, 0.03, 0.22]);
    const rnd = R(5); for (let i = 0; i < 24; i++) { const y = [1.25, 1.65, 2.05][i % 3]; w.box('col', ['#e8402a', '#2f8ad0', '#f2c230', '#3aa84a', '#f4f0e6'][i % 5], [-W.w / 2 + 0.2 + (i / 3 | 0) * 0.27, y + 0.08, W.d / 2 - 0.2], [0.12, 0.14 + rnd() * 0.06, 0.12]); }
    for (let i = 0; i < 5; i++) w.add('col', CYL, ['#e6eef2', '#f6e6c0'][i % 2], [-0.9 + i * 0.42, W.h + 0.13, zf + 0.16], [0.08, 0.22, 0.08]);
    w.box('col', '#9aa4b0', [0, 2.45, -0.05], [W.w + 0.7, 0.05, W.d + 1.0], [0.16, 0, 0]); w.box('col', '#7a8490', [0, 2.37, zf - 0.55], [W.w + 0.7, 0.14, 0.05]);
    WARUNG_M = meshes(w, mats);
  }
  const xf = WARUNG.x - WARUNG.d / 2, sp: V3 = [xf - 0.6, 2.15, WARUNG.z];
  return <group>
    <Prims list={TERAS_M} />
    <group position={[WARUNG.x, 0, WARUNG.z]} rotation={[0, Math.PI / 2, 0]}>
      <Prims list={WARUNG_M} />
      {[-0.75, 0.75].map((dx, i) => <group key={i} position={[dx, 1.72, -WARUNG.d / 2 - 0.3]} rotation={[0, Math.PI, 0]}><Card t={sachetT()} k="warung-sachet" s={[0.55, 0.28]} /></group>)}
    </group>
    <group position={sp} rotation={[0, yawTo(sp, cam), 0]}><Card t={signT()} k="warung-sign" s={[1.6, 0.4]} /></group>
  </group>;
};

// ---------------- the thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.05, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MEMBUKA</div>
    <div style={{fontSize: 92 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>PAYUNG DI DALAM</div>
    <div style={{fontSize: 92 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>RUMAH, NANTI</div>
    <div style={{fontSize: 100 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>HIDUPNYA SUSAH!</div>
  </div>;
};
void NOINK;
