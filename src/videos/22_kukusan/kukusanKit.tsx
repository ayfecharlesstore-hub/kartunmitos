// KUKUSAN kit (story-level, same language as the other kits: flat toon solids with vertex colours, painted canvas, ink).
//   Tepi         - the riverbank and yard: grass, a dirt path, the muddy bank, the river's far bank with trees, palms, bamboo and houses,
//                  Bude Ratmi's kitchen house (woven bamboo walls, clay roof, an open door), a well, the nangka tree with fruit on its trunk,
//                  the low bench for the washing tub, stones, reeds;   Sungai - the flowing water (moving streaks) + ripples
//   Batang       - the fallen log (bark, a broken end with rings, stubs, moss, a row of rough knobs that look like a crocodile's back)
//   Buaya        - the "crocodile": a side-view card, jaws open 0..1, for the legend and for what Ucup imagines
//   Lumpur       - the mud pool;   Cipratan - the mud splash when he falls;   Kodok - a small frog that sits on the log
//   Dapur        - the inside of the kitchen: woven walls, posts, a clay stove (Api = fire, Uap = steam), pots, a table, a shelf, garlic and chillies
//   KukusanDiam  - the kukusan standing on the table / in the tub (camera-facing card, same drawing as the worn one)
//   Bak          - the washing tub with suds and bubbles
//   Balon        - thought bubbles: hair in the rice / falling into the river with the eyes covered
//   ThumbTitle   - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, CONE, palm, banana} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {kukusanDraw} from '../../engine/chars/charparts';
import {BANK, WATER, FAR, WATER_Y, LOG, MUD, PINTU, HOUSE, SUMUR, NANGKA, TUB, KX, RX0, RX1, RZ0, RZ1, CEIL, WT, KWIN, KDOOR, TUNGKU, PANCI, MEJA, type V3} from './kukusanData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const pop = (k: number) => k <= 0 ? 0 : k < 0.5 ? 1.12 * sm(k / 0.5) : 1.12 - 0.12 * sm((k - 0.5) / 0.5);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX_ = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX_.get(k); if (!t) { t = f(); TX_.set(k, t); } return t; };
type G = CanvasRenderingContext2D;
const fillInk = (g: G, c: string, w: number) => { g.fillStyle = c; g.fill(); g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };

const plankT = () => once('kk-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
/** gedek: woven split bamboo wall, big twill squares */
const gedekT = () => once('kk-gedek', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); const s = 32;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const h = ((x + y) % 4) < 2; g.fillStyle = h ? 'rgba(255,248,220,.35)' : 'rgba(130,80,25,.2)'; g.fillRect(x * s, y * s, s, s);
    g.strokeStyle = 'rgba(95,55,15,.2)'; g.lineWidth = 2; for (let k = 1; k < 3; k++) { g.beginPath(); if (h) { g.moveTo(x * s, y * s + k * s / 3); g.lineTo(x * s + s, y * s + k * s / 3); } else { g.moveTo(x * s + k * s / 3, y * s); g.lineTo(x * s + k * s / 3, y * s + s); } g.stroke(); } }
  return tex(c, true); });
const earthT = () => once('kk-earth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '90,70,50' : '255,245,225'},${0.05 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(80,60,40,${0.12 + rnd() * 0.16})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1.5 + rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const grassT = () => once('kk-grass', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '60,120,40' : '225,245,165'},${0.08 + rnd() * 0.12})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 420; i++) { g.strokeStyle = `rgba(40,95,30,${0.16 + rnd() * 0.2})`; g.lineWidth = 2.4; const x = rnd() * 512, y = rnd() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 8 - rnd() * 6); g.stroke(); }
  return tex(c, true); });
const roofT = () => once('kk-roof', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) { g.fillStyle = 'rgba(80,30,15,.28)'; g.fillRect(0, y, 128, 3); for (let x = (y / 16 % 2) * 12; x < 128; x += 24) { g.fillStyle = 'rgba(80,30,15,.18)'; g.fillRect(x, y, 2, 16); } } return tex(c, true); });
const barkT = () => once('kk-bark', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(5); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) { const x = rnd() * 256; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 256; y += 32) g.lineTo(x + Math.sin(y * 0.05 + i) * 9, y); g.lineWidth = 3 + rnd() * 4; g.strokeStyle = `rgba(50,30,18,${0.25 + rnd() * 0.3})`; g.stroke(); }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(50,30,18,${0.2 + rnd() * 0.2})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 5 + rnd() * 9, 8 + rnd() * 12, 0, 0, 7); g.fill(); }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), gedek: lookToon({map: gedekT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true}),
  grass: lookToon({map: grassT(), vertexColors: true}), roof: lookToon({map: roofT(), vertexColors: true}), bark: lookToon({map: barkT(), vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true})}) as Record<string, THREE.Material>;

// ---------------- the riverbank and the yard ----------------
function houseFar(b: Build, x: number, z: number, d: number, wall: string, roof: string, face: 1 | -1) {   // a small house seen across the river / behind the yard; its front faces -x (face -1) or +x
  b.box('col', wall, [x, 1.2, z], [3, 2.4, d]); b.box('col', '#5a3a2a', [x + face * 1.52, 0.95, z + d * 0.2], [0.04, 1.9, 0.85]); b.box('col', '#3a5a7a', [x + face * 1.52, 1.4, z - d * 0.22], [0.04, 0.7, 0.9]);
  for (const s of [-1, 1]) b.box('roof', roof, [x + s * 0.85, 2.95, z], [2.15, 0.1, d + 0.5], [0, 0, -s * 0.6], [2, 2]);
}
function clump(b: Build, x: number, z: number, n: number, seed: number, y = 0) {   // a bamboo clump
  const rnd = R(seed); for (let i = 0; i < n; i++) { const a = rnd() * 6.28, r = rnd() * 0.7, h = 3.4 + rnd() * 1.8, l = (rnd() - 0.5) * 0.3; b.add('bamboo', CYL, ['#8fae4a', '#a0b858', '#7a9a40'][i % 3], [x + Math.cos(a) * r, y + h / 2, z + Math.sin(a) * r], [0.055, h, 0.055], [l, 0, l * 0.7]);
    b.add('col', SPH, ['#5f9a3e', '#4f8a36'][i % 2], [x + Math.cos(a) * r - l * h * 0.35, y + h, z + Math.sin(a) * r + l * h * 0.5], [0.7, 0.42, 0.7]); }
}
function reeds(b: Build, x: number, z: number, n: number, seed: number, y = -0.12) { const rnd = R(seed);
  for (let i = 0; i < n; i++) { const h = 0.45 + rnd() * 0.4; b.add('col', CONE, ['#6a9a3a', '#5a8a34', '#7aaa44'][i % 3], [x + (rnd() - 0.5) * 0.45, y + h / 2, z + (rnd() - 0.5) * 0.7], [0.028, h, 0.028], [(rnd() - 0.5) * 0.5, 0, (rnd() - 0.5) * 0.5]); }
}
function buildTepi() {
  const b = new Build(), rnd = R(2027);
  // ---- ground: grass on this side (its top 6 mm under 0), the sloping muddy bank, the far bank ----
  b.box('grass', '#8fbf52', [(-34 + BANK) / 2, -0.106, 0], [BANK + 34, 0.2, 80], undefined, [3, 3]);
  b.box('earth', '#a87c4c', [(BANK + WATER) / 2 + 0.12, -0.21, 0], [1.05, 0.12, 80], [0, 0, -0.46], [2, 2]);
  b.box('earth', '#9a7044', [BANK - 0.42, -0.012, 0], [0.9, 0.02, 80], undefined, [2, 2]);                              // the bare strip along the edge
  b.box('earth', '#cda672', [-4.4, -0.009, 0.55], [8.6, 0.012, 1.0], undefined, [2, 2]);                                // the path from the kitchen to the river
  b.box('earth', '#cda672', [PINTU.x, -0.0075, -0.25], [1.3, 0.012, 2.2], undefined, [2, 2]);
  b.box('earth', '#a87c4c', [FAR - 0.1, -0.2, 0], [1.1, 0.12, 80], [0, 0, 0.46], [2, 2]); b.box('grass', '#7fb04a', [FAR + 15.2, -0.05, 0], [30, 0.2, 80], undefined, [3, 3]);
  // ---- the far bank: bushes, bamboo, palms, banana plants, two houses, a hill line ----
  for (let i = 0; i < 26; i++) { const z = -26 + i * 2.1 + rnd(); b.add('col', SPH, ['#5a9a44', '#4a8a3a', '#6aa84c'][i % 3], [FAR + 1.0 + rnd() * 1.4, 0.25 + rnd() * 0.2, z], [0.8 + rnd() * 0.5, 0.55 + rnd() * 0.3, 0.9 + rnd() * 0.4]); }
  for (const [x, z, k] of [[13.4, -7.5, 1.0], [14.6, 1.8, 1.08], [12.8, 9.5, 0.95], [15.5, -15, 1.05], [14.2, 15.5, 1.0], [16.5, 5.5, 1.1]] as [number, number, number][]) palm(b, [x, 0, z], k);
  clump(b, 13.2, -3.2, 9, 61); clump(b, 13.6, 5.6, 9, 62); clump(b, 14.0, 12.4, 8, 63); clump(b, 13.8, -11.5, 8, 64);
  for (const [x, z] of [[12.6, -0.4], [12.4, 7.6], [13.0, -9.4]] as [number, number][]) banana(b, [x, 0, z]);
  houseFar(b, 18.5, -1.0, 5, '#f2e6c8', '#b8562e', -1); houseFar(b, 19.5, 8.5, 5.5, '#d8e8d0', '#a84a2a', -1); houseFar(b, 19, -10.5, 5, '#f0dccc', '#b8562e', -1);
  for (let i = 0; i < 16; i++) { const z = -34 + i * 4.6; b.add('col', SPH, ['#6fa860', '#64a058'][i % 2], [26 + rnd() * 3, 0.6, z], [3.4, 3.2 + rnd() * 2.2, 3.4]); }
  // ---- stones and reeds along the water ----
  for (const [x, z, s] of [[1.95, -2.6, 0.2], [2.1, -2.2, 0.13], [1.8, 2.4, 0.17], [2.05, 2.75, 0.24], [1.9, 4.8, 0.2], [2.0, -5.2, 0.26], [2.05, 9.4, 0.22], [1.75, 5.35, 0.12]] as [number, number, number][])
    b.add('col', SPH, ['#a8a29a', '#968f88'][Math.round(s * 100) % 2], [x, -0.16, z], [s, s * 0.7, s * 1.15]);
  reeds(b, 1.95, -3.6, 9, 71); reeds(b, 1.95, 3.6, 9, 72); reeds(b, 2.0, -7.0, 10, 73); reeds(b, 1.95, 9.9, 9, 74); reeds(b, 2.0, 5.0, 6, 75);
  // ---- grass tufts and little flowers on this side ----
  for (let i = 0; i < 60; i++) { const x = -13 + rnd() * 13.4, z = -8 + rnd() * 20; if ((Math.abs(z - 0.55) < 0.9 && x < 0.2) || (x > -6.9 && x < -3.2 && Math.abs(z + 0.6) < 1.1) || (x < -6.6 && z < -0.6) || Math.hypot(x - MUD.x, z - MUD.z) < 1.0 || (x > -1.2 && Math.abs(z - 7) < 1.8)) continue;
    if (i % 5 === 0) { b.add('col', CYL, '#5a9a3a', [x, 0.06, z], [0.008, 0.14, 0.008]); b.add('col', SPH, ['#ffffff', '#f2d23a', '#f08aa8'][i % 3], [x, 0.14, z], [0.035, 0.025, 0.035]); }
    else b.add('col', SPH, ['#86b84a', '#7aac42'][i % 2], [x, 0.0, z], [0.2, 0.09, 0.2]); }
  // ---- Bude Ratmi's kitchen house: stone footing, woven walls, posts, the open door (dark inside), a window, a clay roof ----
  { const H = HOUSE, cx = (H.x0 + H.x1) / 2, w = H.x1 - H.x0, cz = (H.z0 + H.z1) / 2, d = H.z1 - H.z0, xa = PINTU.x - PINTU.w / 2, xb = PINTU.x + PINTU.w / 2, W = '#e6bf7c';
    b.box('gedek', W, [(H.x0 + xa) / 2, H.h / 2 + 0.1, H.z1 - 0.05], [xa - H.x0, H.h - 0.2, 0.1], undefined, [1.3, 1.3]); b.box('gedek', W, [(xb + H.x1) / 2, H.h / 2 + 0.1, H.z1 - 0.05], [H.x1 - xb, H.h - 0.2, 0.1], undefined, [1.3, 1.3]);
    b.box('gedek', W, [PINTU.x, (PINTU.h + H.h) / 2, H.z1 - 0.05], [PINTU.w, H.h - PINTU.h, 0.1], undefined, [1.3, 1.3]);
    b.box('gedek', W, [H.x1 - 0.05, H.h / 2 + 0.1, cz - 0.05], [0.1, H.h - 0.2, d - 0.12], undefined, [1.3, 1.3]); b.box('gedek', W, [H.x0 + 0.05, H.h / 2 + 0.1, cz - 0.05], [0.1, H.h - 0.2, d - 0.12], undefined, [1.3, 1.3]); b.box('gedek', W, [cx, H.h / 2 + 0.1, H.z0 + 0.05], [w - 0.22, H.h - 0.2, 0.1], undefined, [1.3, 1.3]);
    b.box('col', '#3a2a26', [PINTU.x, 1.0, H.z1 - 1.0], [1.5, 2.0, 0.05]); b.box('col', '#5a4030', [PINTU.x, 0.015, H.z1 - 0.52], [1.4, 0.03, 0.9]);        // the dark inside
    b.box('col', '#8f8a84', [(H.x0 + xa) / 2, 0.1, H.z1 + 0.0], [xa - H.x0 + 0.06, 0.24, 0.2]); b.box('col', '#8f8a84', [(xb + H.x1) / 2, 0.1, H.z1 + 0.0], [H.x1 - xb + 0.06, 0.24, 0.2]); b.box('col', '#8f8a84', [H.x1 + 0.0, 0.1, cz], [0.2, 0.24, d - 0.24]);
    for (const x of [H.x0 + 0.06, xa - 0.05, xb + 0.05, H.x1 - 0.06]) b.box('wood', '#7a4a2a', [x, H.h / 2, H.z1 + 0.02], [0.13, H.h, 0.13], undefined, [0.6, 0.6]);
    b.box('wood', '#7a4a2a', [PINTU.x, PINTU.h + 0.05, H.z1 + 0.02], [PINTU.w + 0.02, 0.12, 0.11], undefined, [0.6, 0.6]);
    b.box('wood', '#8a5a32', [xa - 0.5, PINTU.h / 2 + 0.03, H.z1 + 0.13], [0.86, PINTU.h - 0.06, 0.05], [0, 0.12, 0], [0.6, 0.6]);                                  // the door leaf folded back on the wall
    { const wx = H.x1 - 0.62; b.box('col', '#3a2a26', [wx, 1.35, H.z1 + 0.012], [0.62, 0.62, 0.02]); for (const e of [-1, 0, 1]) b.box('wood', '#8a5a32', [wx + e * 0.31, 1.35, H.z1 + 0.05], [0.06, 0.72, 0.05]); for (const e of [-1, 1]) b.box('wood', '#8a5a32', [wx, 1.35 + e * 0.33, H.z1 + 0.055], [0.74, 0.07, 0.06]); }
    const over = 0.6, half = d / 2 + over, rise = 1.25, L = Math.hypot(half, rise), a = Math.atan2(rise, half);
    for (const s of [-1, 1]) b.box('roof', '#c0602e', [cx, H.h - 0.12 + rise / 2, cz + s * half / 2], [w + 1.0, 0.09, L], [s * a, 0, 0], [2, 2]); b.box('col', '#7a3a1e', [cx, H.h - 0.1 + rise, cz], [w + 1.0, 0.12, 0.18]);
    // firewood stacked by the wall, a broom, a water jar
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) b.add('bark', CYL, ['#8a5e3a', '#7a5030'][(i + r) % 2], [H.x1 - 0.72 + i * 0.15 + r * 0.07, 0.3 + r * 0.13, H.z1 + 0.38], [0.068, 0.5, 0.068], [Math.PI / 2, 0, 0], [1, 1]);
    b.add('col', SPH, '#b2502f', [H.x0 + 0.5, 0.3, H.z1 + 0.42], [0.25, 0.32, 0.25]); b.add('col', CYL, '#9a4226', [H.x0 + 0.5, 0.6, H.z1 + 0.42], [0.15, 0.06, 0.15]); }
  // ---- the well: a stone ring, two posts, a beam with a pulley, a rope and a bucket ----
  { const [x, , z] = SUMUR; for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const a = (i + r * 0.5) / 12 * Math.PI * 2; b.box('col', ['#a8a29a', '#97918a', '#b4aea4'][(i + r) % 3], [x + Math.cos(a) * 0.45, 0.1 + r * 0.19, z + Math.sin(a) * 0.45], [0.16, 0.18, 0.25], [0, -a, 0]); }
    b.add('col', CYL, '#2a3440', [x, 0.4, z], [0.38, 0.02, 0.38]);
    for (const s of [-1, 1]) b.box('wood', '#7a4a2a', [x + s * 0.55, 0.95, z], [0.09, 1.9, 0.09], undefined, [0.5, 0.5]); b.add('wood', CYL, '#8a5a32', [x, 1.82, z], [0.05, 1.3, 0.05], [0, 0, Math.PI / 2], [0.5, 0.5]);
    b.add('col', CYL, '#c8a870', [x, 1.42, z], [0.012, 0.8, 0.012]); b.add('col', CYL, '#5a7a9a', [x, 0.9, z], [0.13, 0.22, 0.13]); }
  // ---- the nangka tree: a trunk with big fruit hanging right on it, a round dark crown ----
  { const [x, , z] = NANGKA; b.add('bark', CYL, '#7a5a40', [x, 1.45, z], [0.2, 2.9, 0.2], undefined, [1, 1]);
    for (const [dx, y, dz, s] of [[0.2, 1.05, 0.17, 1], [-0.23, 1.45, 0.14, 0.85], [0.12, 1.75, 0.22, 0.75]] as [number, number, number, number][]) { b.add('col', SPH, '#9ab03a', [x + dx, y, z + dz], [0.15 * s, 0.24 * s, 0.15 * s]); b.add('col', CYL, '#6a4a2a', [x + dx * 0.85, y + 0.26 * s, z + dz * 0.85], [0.018, 0.1, 0.018]);
      for (let i = 0; i < 26; i++) { const a = i * 2.4, v = -0.85 + 1.7 * (i / 25), q = Math.sqrt(1 - v * v); b.add('col', CONE, '#86a02e', [x + dx + Math.cos(a) * q * 0.15 * s, y + v * 0.24 * s, z + dz + Math.sin(a) * q * 0.15 * s], [0.022, 0.03, 0.022]); } }
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = i < 3 ? 0.3 : 0.95 + (i % 3) * 0.22; b.add('col', SPH, ['#3f8a3a', '#4c9a42', '#357a32'][i % 3], [x + Math.cos(a) * r, 3.35 + (i % 4) * 0.33, z + Math.sin(a) * r * 0.9], [0.95, 0.68, 0.9]); } }
  // ---- the bench under the tub ----
  { const [x, y, z] = TUB; b.box('wood', '#9a6a3e', [x, y - 0.025, z], [0.86, 0.05, 0.56], undefined, [0.6, 0.6]); for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#7a4a2a', [x + ex * 0.37, (y - 0.05) / 2, z + ez * 0.22], [0.06, y - 0.05, 0.06]); }
  // ---- behind the yard: a bamboo fence, bananas, palms, neighbours ----
  for (let i = 0; i < 44; i++) b.add('bamboo', CYL, '#c8aa66', [-12.8 + i * 0.3, 0.45, -7.2], [0.045, 0.92, 0.045]); for (const y of [0.3, 0.72]) b.add('bamboo', CYL, '#a88a4a', [-6.3, y, -7.12], [0.03, 13.2, 0.03], [0, 0, Math.PI / 2]);
  for (const [x, z] of [[-5.6, -8.6], [-1.8, -9.2], [-12.6, -8.8], [-13.5, 3.5]] as [number, number][]) banana(b, [x, 0, z]);
  for (const [x, z, k] of [[-3.2, -11.5, 1.0], [-9.5, -11, 1.05], [-15, -2, 1.0], [-14.5, 8, 1.05], [-4.5, 14.5, 1.0], [-10.5, 13.5, 0.95]] as [number, number, number][]) palm(b, [x, 0, z], k);
  for (const [x, z, w, wall, roof] of [[-1.0, -15.5, 5.5, '#f2e6c8', '#b8562e'], [-8.0, -15, 6, '#dce8d4', '#a84a2a'], [-15.5, -13, 5, '#f0dccc', '#b8562e'], [-7, 18, 6, '#f2e6c8', '#a84a2a'], [-14, 17, 5, '#d8e8d0', '#b8562e']] as [number, number, number, string, string][]) {
    b.box('col', wall, [x, 1.3, z], [w, 2.6, 3]); const f = z < 0 ? 1 : -1; b.box('col', '#5a3a2a', [x + w * 0.2, 1.0, z + f * 1.52], [0.85, 2.0, 0.04]); b.box('col', '#3a5a7a', [x - w * 0.22, 1.5, z + f * 1.52], [0.9, 0.7, 0.04]);
    for (const s of [-1, 1]) b.box('roof', roof, [x, 3.15, z + s * 0.85], [w + 0.5, 0.1, 2.15], [s * 0.6, 0, 0], [2, 2]); }
  for (let i = 0; i < 14; i++) b.add('col', SPH, ['#6fa860', '#64a058'][i % 2], [-22 - rnd() * 3, 0.6, -28 + i * 4.4], [3.4, 3.2 + rnd() * 2.2, 3.4]);
  return meshes(b, MAT());
}
let TEPI_M: THREE.Object3D[] | null = null;
export const Tepi: React.FC = () => {
  if (!TEPI_M) { TEPI_M = buildTepi(); for (const o of TEPI_M) { const m = o as THREE.Mesh; m.geometry.computeBoundingBox(); const s = new THREE.Vector3(); m.geometry.boundingBox!.getSize(s); if (s.x > 30 && s.y < 0.6) m.receiveShadow = true; } }
  return <Prims list={TEPI_M} />;
};

// ---------------- the river ----------------
let WATER_M: THREE.MeshBasicMaterial | null = null, WATER_T: THREE.Texture | null = null;
function waterM() { if (WATER_M) return WATER_M;
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(31), gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, '#58b4c8'); gr.addColorStop(0.3, '#3a98bc'); gr.addColorStop(0.7, '#3a98bc'); gr.addColorStop(1, '#58b4c8'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  // streaks run along v (the flow); drawn twice so the tile wraps
  for (let i = 0; i < 60; i++) { const x = rnd() * 512, y = rnd() * 512, L = 50 + rnd() * 110, w = 4 + rnd() * 6; g.strokeStyle = i % 3 ? `rgba(210,242,250,${0.25 + rnd() * 0.35})` : `rgba(24,96,140,${0.18 + rnd() * 0.2})`; g.lineWidth = w; g.lineCap = 'round';
    for (const o of [-512, 0, 512]) { g.beginPath(); g.moveTo(x, y + o); g.quadraticCurveTo(x + 9, y + o + L / 2, x, y + o + L); g.stroke(); } }
  WATER_T = tex(c, true); WATER_T.repeat.set(1, 9); WATER_M = new THREE.MeshBasicMaterial({map: WATER_T, toneMapped: true}); return WATER_M; }
export const Sungai: React.FC<{f: number}> = ({f}) => { const m = waterM(); WATER_T!.offset.set(0, (f * 0.0045) % 1);
  return <group>
    <mesh geometry={PLANE} material={m} rotation={[-Math.PI / 2, 0, 0]} position={[(WATER - 0.35 + FAR) / 2, WATER_Y, 0]} scale={[FAR - WATER + 0.7, 80, 1]} />
    {[-6.2, -3.1, -0.9, 1.6, 4.2, 6.6, 9.1].map((z, i) => { const k = ((f * 0.011 + i * 0.37) % 1); return <mesh key={i} geometry={PLANE} material={foamM} rotation={[-Math.PI / 2, 0, 0]} position={[WATER + 0.02 + 0.1 * Math.sin(f * 0.05 + i), WATER_Y + 0.006, z + k * 0.6]} scale={[0.1, 0.7 + 0.5 * Math.sin(Math.PI * k), 1]} />; })}
  </group>; };
const foamM = new THREE.MeshBasicMaterial({color: '#e8f8fc', transparent: true, opacity: 0.55, depthWrite: false});

// ---------------- the log ----------------
let LOG_M: THREE.Object3D[] | null = null;
function buildLog() { const b = new Build(), L = LOG, y = 0.11, z0 = L.z - L.len / 2, z1 = L.z + L.len / 2, rnd = R(9);
  b.add('bark', CYL, '#6e5238', [L.x, y, L.z], [L.r, L.len, L.r], [Math.PI / 2, 0, 0], [0.7, 0.7]); b.add('bark', CYL, '#6e5238', [L.x, y - 0.01, z0 + 0.12], [L.r * 1.14, 0.3, L.r * 1.1], [Math.PI / 2, 0, 0], [0.7, 0.7]);
  // a double row of rough knobs along the top: under a bare foot it feels just like a crocodile's back
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) b.add('col', CONE, i % 2 ? '#5a4430' : '#66503a', [L.x + s * 0.045, y + L.r * 0.97 + 0.012, z0 + 0.32 + i * 0.155 + rnd() * 0.02], [0.034, 0.05, 0.045], [0, rnd() * 3, 0]);
  // the pale broken end with rings (toward -z), the other end splintered; two branch stubs, moss, a mushroom, a fresh leaf
  b.add('col', CYL, '#e0c08e', [L.x, y - 0.01, z0 - 0.035], [L.r * 1.0, 0.012, L.r * 0.96], [Math.PI / 2, 0, 0]); b.add('col', CYL, '#c89a60', [L.x, y - 0.01, z0 - 0.043], [L.r * 0.62, 0.01, L.r * 0.6], [Math.PI / 2, 0, 0]); b.add('col', CYL, '#e0c08e', [L.x, y - 0.01, z0 - 0.05], [L.r * 0.34, 0.01, L.r * 0.34], [Math.PI / 2, 0, 0]);
  b.add('col', CONE, '#6e5238', [L.x - 0.04, y + 0.03, z1 + 0.09], [0.07, 0.22, 0.06], [Math.PI / 2, 0, 0]); b.add('col', CONE, '#5e4630', [L.x + 0.06, y - 0.02, z1 + 0.06], [0.06, 0.16, 0.05], [Math.PI / 2, 0, 0]);
  b.add('bark', CYL, '#6e5238', [L.x - 0.1, y + 0.14, z1 - 0.42], [0.032, 0.22, 0.032], [0.3, 0, 0.55], [0.5, 0.5]); b.add('col', SPH, '#5aa83e', [L.x - 0.2, y + 0.26, z1 - 0.39], [0.075, 0.018, 0.04], [0, 0.5, 0.4]); b.add('col', SPH, '#6ab84a', [L.x - 0.13, y + 0.28, z1 - 0.35], [0.06, 0.016, 0.035], [0, -0.6, -0.3]);
  for (const [dz, dy, s] of [[0.42, 0.09, 0.09], [0.6, 0.07, 0.07], [1.55, 0.1, 0.08]] as [number, number, number][]) b.add('col', SPH, '#7aa844', [L.x - 0.09, y + dy, z0 + dz], [s * 0.7, 0.035, s * 1.4]);
  b.add('col', CYL, '#f4ead6', [L.x - 0.13, y + 0.06, z0 + 1.02], [0.012, 0.08, 0.012], [0, 0, 0.5]); b.add('col', SPH, '#e8603a', [L.x - 0.155, y + 0.105, z0 + 1.02], [0.042, 0.026, 0.042], [0, 0, 0.4]);
  return meshes(b, MAT()); }
export const Batang: React.FC = () => { if (!LOG_M) LOG_M = buildLog(); return <Prims list={LOG_M} />; };

// ---------------- the crocodile ----------------
/** side view, facing LEFT (the snout at the left); 1100 x 560; jaw 0..6 (closed .. wide open); eye: mean / dizzy */
export const buayaT = (jaw: number, ph: number) => card(`kk-buaya:${jaw}:${ph}`, 1100, 560, (g) => { const G1 = '#5f9e46', G2 = '#4a8238', BL = '#e9e2a6', a = jaw / 6;
  g.lineJoin = 'round'; g.lineCap = 'round'; const ink = 11;
  // far legs
  for (const [x, o] of [[500, 6], [800, -6]] as [number, number][]) { g.beginPath(); g.ellipse(x + o, 462, 44, 52, 0.2, 0, 7); fillInk(g, G2, ink); }
  // tail (curling up at the right) + body in one shape
  const body = () => { g.beginPath(); g.moveTo(330, 330); g.bezierCurveTo(420, 262, 640, 236, 800, 290); g.bezierCurveTo(900, 322, 950, 300, 985, 210); g.bezierCurveTo(1000, 176, 1040, 176, 1046, 214); g.bezierCurveTo(1060, 330, 985, 444, 850, 470); g.bezierCurveTo(700, 500, 470, 500, 380, 470); g.bezierCurveTo(330, 452, 312, 380, 330, 330); g.closePath(); };
  // ridge spikes behind the outline
  for (let i = 0; i < 11; i++) { const u = i / 10, x = 400 + u * 520, y = 292 - Math.sin(u * Math.PI * 0.8) * 42 + (u > 0.75 ? (u - 0.75) * 90 : 0); g.beginPath(); g.moveTo(x - 25, y + 18); g.lineTo(x + 6, y - 32 + (i % 2) * 6); g.lineTo(x + 30, y + 18); g.closePath(); fillInk(g, '#3d7030', 9); }
  body(); g.fillStyle = G1; g.fill(); g.save(); body(); g.clip();
  g.fillStyle = BL; g.beginPath(); g.ellipse(600, 500, 300, 62, 0.02, 0, 7); g.fill(); g.strokeStyle = 'rgba(150,130,60,.7)'; g.lineWidth = 6; for (let x = 400; x < 850; x += 48) { g.beginPath(); g.moveTo(x, 446); g.quadraticCurveTo(x + 10, 470, x + 4, 500); g.stroke(); }
  g.fillStyle = 'rgba(40,84,34,.55)'; for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(430 + i * 50 + (r % 2) * 24, 318 + r * 38 + Math.abs(i - 4) * 3, 15, 10, 0, 0, 7); g.fill(); }
  g.restore(); body(); g.lineWidth = ink; g.strokeStyle = INK; g.stroke();
  // near legs with claws
  for (const [x, s] of [[430, ph ? 12 : -6], [760, ph ? -10 : 8]] as [number, number][]) { g.beginPath(); g.moveTo(x - 40, 420); g.quadraticCurveTo(x - 58, 490, x - 52 + s, 520); g.lineTo(x + 40 + s, 520); g.quadraticCurveTo(x + 58, 470, x + 46, 410); g.closePath(); fillInk(g, G1, ink); for (let c = 0; c < 3; c++) { g.beginPath(); g.moveTo(x - 50 + s + c * 28, 508); g.lineTo(x - 62 + s + c * 28, 528); g.lineTo(x - 34 + s + c * 28, 522); g.closePath(); fillInk(g, '#f6f0dc', 6); } }
  // lower jaw (drops), the red mouth, the tongue
  g.save(); g.translate(356, 412); g.rotate(-a * 0.3);
  const lj = () => { g.beginPath(); g.moveTo(24, -26); g.lineTo(-296, -6); g.quadraticCurveTo(-330, 2, -318, 28); g.quadraticCurveTo(-180, 62, 30, 58); g.closePath(); };
  if (a > 0.05) { g.beginPath(); g.moveTo(10, -10); g.lineTo(-290, -8); g.lineTo(-250, -70 * a); g.lineTo(0, -190 * a); g.closePath(); g.fillStyle = '#a02a34'; g.fill(); }
  lj(); fillInk(g, BL, ink); if (a > 0.05) { g.beginPath(); g.ellipse(-120, -16, 104, 20 + 8 * a, -0.05, 0, 7); fillInk(g, '#e8607a', 7); }
  for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-292 + i * 36, -6 - i * 2); g.lineTo(-276 + i * 36, -42 - i * 2); g.lineTo(-258 + i * 36, -8 - i * 2); g.closePath(); fillInk(g, '#fffdf4', 6); }
  g.restore();
  // upper jaw + head (lifts)
  g.save(); g.translate(368, 372); g.rotate(a * 0.62);
  for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-306 + i * 38, 10); g.lineTo(-290 + i * 38, 46); g.lineTo(-270 + i * 38, 10); g.closePath(); fillInk(g, '#fffdf4', 6); }
  g.beginPath(); g.moveTo(40, 44); g.lineTo(-300, 22); g.quadraticCurveTo(-346, 14, -344, -22); g.quadraticCurveTo(-338, -60, -296, -54); g.quadraticCurveTo(-240, -34, -170, -44); g.quadraticCurveTo(-130, -58, -110, -92); g.quadraticCurveTo(-60, -142, 0, -110); g.quadraticCurveTo(62, -84, 66, -20); g.quadraticCurveTo(66, 30, 40, 44); g.closePath(); fillInk(g, G1, ink);
  g.beginPath(); g.ellipse(-318, -36, 13, 9, -0.4, 0, 7); g.fillStyle = INK; g.fill();
  g.fillStyle = 'rgba(40,84,34,.55)'; for (const [x, y] of [[-230, -8], [-180, -14], [-130, -8], [-205, 6], [-80, -2], [24, -40], [30, 4]]) { g.beginPath(); g.ellipse(x, y, 12, 8, 0, 0, 7); g.fill(); }
  // the eye: yellow, slit pupil, an angry brow
  g.beginPath(); g.arc(-46, -84, 40, 0, 7); fillInk(g, '#ffe24a', 9); g.beginPath(); g.ellipse(-56, -82, 9, 27, 0.1, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(-62, -96, 7, 0, 7); g.fillStyle = '#fff'; g.fill();
  g.beginPath(); g.moveTo(-98, -108); g.lineTo(0, -128); g.lineTo(4, -108); g.lineTo(-92, -84); g.closePath(); fillInk(g, G2, 8);
  g.restore();
});
const BW = 2.2, BH = 1.12;
/** p = under its belly (ground), jaw 0..1, k = pop 0..1; faces -screen-x unless flip */
export const Buaya: React.FC<{p: V3; jaw: number; k: number; f: number; cam: THREE.Vector3; s?: number; flip?: boolean; rz?: number}> = ({p, jaw, k, f, cam, s = 1, flip, rz = 0}) => {
  if (k <= 0.02) return null; const q = s * pop(k), j = Math.round(cl(jaw) * 6), ph = Math.floor(f / 5) % 2;
  return <group position={p} rotation={[0, yawTo(p, cam), 0]} scale={[flip ? -1 : 1, 1, 1]}><Card t={buayaT(j, ph)} k={`kk-buaya:${j}:${ph}`} p={[0, BH * q * 0.455, 0]} s={[BW * q, BH * q]} rz={rz} ro={2} /></group>;
};

// ---------------- mud ----------------
const mudM = new THREE.MeshToonMaterial({color: '#5e4430'}), mudM2 = new THREE.MeshToonMaterial({color: '#6e523a'}), mudHi = new THREE.MeshBasicMaterial({color: '#c8a27a', transparent: true, opacity: 0.35, depthWrite: false});
export const Lumpur: React.FC<{f: number; ring: number; sitting: boolean}> = ({f, ring, sitting}) => <group>
  {[[0, 0, 1, 1], [-0.42, 0.22, 0.5, 0.55], [0.4, -0.2, 0.55, 0.6], [0.28, 0.32, 0.45, 0.42]].map(([x, z, a, b], i) => <mesh key={i} geometry={CYL} material={mudM} position={[MUD.x + x, 0.0 + i * 0.0012, MUD.z + z]} scale={[MUD.rx * a, 0.008, MUD.rz * b]} receiveShadow />)}
  {[[-0.2, 0.1, 0.16, 0.05], [0.25, -0.12, 0.12, 0.04], [0.05, 0.3, 0.1, 0.03]].map(([x, z, a, b], i) => <mesh key={'h' + i} geometry={CYL} material={mudHi} position={[MUD.x + x, 0.0095, MUD.z + z]} scale={[a, 0.001, b]} />)}
  {ring > 0 && ring < 1 && <mesh geometry={new THREE.TorusGeometry(1, 0.05, 6, 28)} material={mudM2} rotation={[Math.PI / 2, 0, 0]} position={[MUD.x, 0.015, MUD.z]} scale={[MUD.rx * (0.35 + 0.65 * ring), MUD.rz * (0.35 + 0.65 * ring), 0.5 * (1 - ring) + 0.02]} />}
  {sitting && [[-0.26, 0.13, 0.13], [-0.2, -0.16, 0.12], [-0.3, -0.02, 0.1], [0.05, 0.26, 0.12], [0.02, -0.27, 0.12]].map(([x, z, r], i) => <mesh key={'s' + i} geometry={SPH} material={i % 2 ? mudM : mudM2} position={[MUD.x + x, 0.01, MUD.z + z]} scale={[r, 0.045 + 0.005 * Math.sin(f * 0.3 + i), r]} />)}
</group>;
const cipratT = (n: number) => card(`kk-ciprat3:${n}`, 720, 420, (g, W, H) => { const rnd = R(40 + n), k = (n + 1) / 4, base = H - 12; g.lineJoin = 'round';
  // a crown of soft mud waves (thin necks, round tips leaning outward), then separate drops flying off in an arc
  const N = 7, pts: [number, number][] = []; for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, c = 40 + u * (W - 80), hw = (W - 80) / N / 2, side = Math.abs(u - 0.5) * 2, up = (60 + 125 * side) * (i % 2 ? 0.7 : 1), lean = (u - 0.5) * 95;
    for (let j = 0; j <= 14; j++) { const v = j / 14 * 2 - 1, b = Math.pow(Math.cos(v * Math.PI / 2), 1.05); pts.push([c + v * hw * (1 - 0.15 * b) + lean * b, base - 34 - up * b]); } }
  g.beginPath(); g.moveTo(40, base); for (const [x, y] of pts) g.lineTo(x, y); g.lineTo(W - 40, base); g.closePath(); fillInk(g, '#6b4a30', 8);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.06 + 0.88 * (i + 0.3 + 0.4 * rnd()) / 9), r = (0.78 + 0.22 * rnd()) * (0.62 + 0.38 * k), z = 8 + 10 * rnd(); g.beginPath(); g.ellipse(W / 2 + Math.cos(a) * r * (W / 2 - 30), base - 70 - Math.sin(a) * r * (H - 130), z * 1.25, z * 0.85, -a, 0, 7); fillInk(g, i % 3 ? '#6b4a30' : '#7e5a3c', 5); } });
/** the mud splash, k 0..1 */
export const Cipratan: React.FC<{p: V3; k: number; cam: THREE.Vector3; s?: number}> = ({p, k, cam, s = 1}) => { if (k <= 0 || k >= 1) return null; const n = Math.min(3, Math.floor(k * 4)), h = k < 0.35 ? sm(k / 0.35) : 1 - 0.75 * sm((k - 0.35) / 0.65), yaw = yawTo(p, cam), q: V3 = [p[0] + Math.sin(yaw) * 0.27, p[1] + 0.02, p[2] + Math.cos(yaw) * 0.27];
  return <group position={q} rotation={[0, yaw, 0]}><Card t={cipratT(n)} k={`kk-ciprat3:${n}`} p={[0, 0.2 * s * h, 0]} s={[1.3 * s * (0.75 + 0.3 * k), 0.42 * s * h]} ro={5} /></group>; };

// ---------------- a soft white puff (the crocodile popping in and out of Ucup's imagination) ----------------
const pufT = () => card('kk-puf', 320, 260, (g) => { const C: [number, number, number][] = [[92, 150, 62], [160, 104, 74], [228, 142, 64], [160, 172, 66], [62, 190, 34], [262, 188, 34]];
  g.beginPath(); for (const [x, y, r] of C) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.lineWidth = 18; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fbf8f0'; g.fill();
  g.fillStyle = 'rgba(190,196,214,.55)'; g.beginPath(); g.ellipse(160, 206, 96, 22, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = 'rgba(36,23,38,.45)'; g.beginPath(); g.arc(120, 140, 30, 3.6, 5.6); g.stroke(); g.beginPath(); g.arc(206, 132, 30, 3.8, 5.8); g.stroke(); });
export const Puf: React.FC<{p: V3; k: number; cam: THREE.Vector3; s: number}> = ({p, k, cam, s}) => { if (k <= 0 || k >= 1) return null; const q = s * (k < 0.25 ? 0.35 + 2.6 * k : k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1), h: V3 = [p[0], p[1] + 0.3 * k, p[2]];
  return <group position={h} rotation={[0, yawTo(p, cam), 0]}><Card t={pufT()} k="kk-puf" s={[q, q * 0.81]} ro={5} rz={0.25 * (k - 0.5)} /></group>; };

// ---------------- the frog ----------------
const kodokT = (b: number) => card(`kk-kodok:${b}`, 256, 220, (g) => { const c = '#6ac04a'; g.lineJoin = 'round';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(128 + s * 74, 168, 34, 26, s * 0.4, 0, 7); fillInk(g, '#58a83e', 7); g.beginPath(); g.ellipse(128 + s * 60, 198, 34, 10, 0, 0, 7); fillInk(g, c, 6); }
  g.beginPath(); g.ellipse(128, 146, 74, 58, 0, 0, 7); fillInk(g, c, 8); g.beginPath(); g.ellipse(128, 170, 50, 30 + b * 5, 0, 0, 7); g.fillStyle = '#eef2b8'; g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.arc(128 + s * 38, 88, 27, 0, 7); fillInk(g, c, 8); g.beginPath(); g.arc(128 + s * 38, 86, 17, 0, 7); fillInk(g, '#fffbe6', 5); g.beginPath(); g.arc(128 + s * 36, 88, 8, 0, 7); g.fillStyle = INK; g.fill(); }
  g.beginPath(); g.moveTo(84, 132); g.quadraticCurveTo(128, 160, 172, 132); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); });
export const Kodok: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3}> = ({p, k, f, cam}) => { if (k <= 0.02) return null; const b = Math.floor(f / 9) % 2, q = 0.2 * pop(k); return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={kodokT(b)} k={`kk-kodok:${b}`} p={[0, q * 0.4, 0]} s={[q, q * 0.86]} ro={2} /></group>; };

// ---------------- the kitchen ----------------
function buildDapur() { const b = new Build(), X0 = KX + RX0, X1 = KX + RX1, cx = KX, cz = (RZ0 + RZ1) / 2, t = WT, W = '#e0b46c', rnd = R(303);
  b.box('earth', '#b98a5c', [cx, -0.016, cz], [RX1 - RX0 + 0.3, 0.02, RZ1 - RZ0 + 0.3], undefined, [2, 2]);
  const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('gedek', W, [(x0 + x1) / 2, (y0 + y1) / 2, RZ0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.1, 1.1]);
  const wa = KX + KWIN.x0, wb = KX + KWIN.x1; bw(X0 - t, wa, 0, CEIL); bw(wb, X1 + t, 0, CEIL); bw(wa, wb, 0, KWIN.y0); bw(wa, wb, KWIN.y1, CEIL);
  b.box('gedek', W, [cx, CEIL / 2, RZ1 + t / 2], [RX1 - RX0 + 2 * t, CEIL, t], undefined, [1.1, 1.1]); b.box('gedek', W, [X0 - t / 2, CEIL / 2, cz], [t, CEIL, RZ1 - RZ0], undefined, [1.1, 1.1]);
  const ew = (z0: number, z1: number, y0: number, y1: number) => b.box('gedek', W, [X1 + t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.1, 1.1]); ew(RZ0, KDOOR.z0, 0, CEIL); ew(KDOOR.z1, RZ1, 0, CEIL); ew(KDOOR.z0, KDOOR.z1, KDOOR.h, CEIL);
  // posts, beams, frames (they poke 1 cm into the openings: no shared faces)
  for (const x of [X0 + 0.07, X1 - 0.07]) for (const z of [RZ0 + 0.07, 1.2, 4.6]) b.box('wood', '#7a4a2a', [x, CEIL / 2, z], [0.13, CEIL, 0.13], undefined, [0.6, 0.6]);
  b.box('wood', '#7a4a2a', [cx, CEIL - 0.13, RZ0 + 0.09], [RX1 - RX0 - 0.28, 0.13, 0.12], undefined, [0.6, 0.6]); for (const z of [-1.0, 0.6, 2.2, 4.0, 5.8]) b.box('wood', '#6a3e22', [cx, CEIL - 0.08, z], [RX1 - RX0 - 0.02, 0.14, 0.13], undefined, [0.6, 0.6]);
  const wx = (wa + wb) / 2, wy = (KWIN.y0 + KWIN.y1) / 2; for (const x of [wa - 0.02, wb + 0.02]) b.box('wood', '#8a5a32', [x, wy, RZ0 - t / 2], [0.07, KWIN.y1 - KWIN.y0 + 0.12, t + 0.05]); for (const y of [KWIN.y0 - 0.02, KWIN.y1 + 0.02]) b.box('wood', '#8a5a32', [wx, y, RZ0 - t / 2], [KWIN.x1 - KWIN.x0 + 0.16, 0.07, t + 0.07]);
  for (let i = 1; i < 4; i++) b.add('bamboo', CYL, '#c8a45a', [wa + i * (wb - wa) / 4, wy, RZ0 - t / 2], [0.022, KWIN.y1 - KWIN.y0, 0.022]);
  for (const z of [KDOOR.z0 - 0.02, KDOOR.z1 + 0.02]) b.box('wood', '#8a5a32', [X1 + t / 2, KDOOR.h / 2, z], [t + 0.05, KDOOR.h, 0.08]); b.box('wood', '#8a5a32', [X1 + t / 2, KDOOR.h + 0.02, (KDOOR.z0 + KDOOR.z1) / 2], [t + 0.05, 0.08, KDOOR.z1 - KDOOR.z0 + 0.12]);
  // the clay stove: a rounded block with two holes, a fire mouth in front, firewood, the soot on the wall
  { const T = TUNGKU, x = KX + T.x; b.box('earth', '#b2643e', [x, T.h / 2, T.z], [T.w, T.h, T.d], undefined, [1, 1]); b.add('earth', CYL, '#b2643e', [x - T.w / 2, T.h / 2, T.z], [T.d / 2, T.h, T.d / 2], undefined, [1, 1]); b.add('earth', CYL, '#b2643e', [x + T.w / 2, T.h / 2, T.z], [T.d / 2, T.h, T.d / 2], undefined, [1, 1]);
    b.add('col', CYL, '#8a4a2c', [x, T.h + 0.012, T.z], [0.25, 0.035, 0.25]); b.add('col', CYL, '#8a4a2c', [x + 0.5, T.h + 0.012, T.z], [0.17, 0.03, 0.17]); b.add('col', CYL, '#2a1a18', [x + 0.5, T.h + 0.022, T.z], [0.12, 0.022, 0.12]);
    b.box('col', '#2a1a18', [x, 0.15, T.z + T.d / 2 + 0.003], [0.34, 0.26, 0.012]); b.add('col', CYL, '#2a1a18', [x, 0.28, T.z + T.d / 2 + 0.003], [0.17, 0.012, 0.09], [Math.PI / 2, 0, 0]);
    for (const [dx, a] of [[-0.07, 0.3], [0.08, -0.25], [0.0, 0.05]]) b.add('bark', CYL, '#8a5e3a', [x + dx, 0.06, T.z + T.d / 2 + 0.2], [0.034, 0.5, 0.034], [Math.PI / 2, 0, a], [0.5, 0.5]);
    b.add('col', SPH, '#c0b4a8', [x + 0.02, 0.0, T.z + T.d / 2 + 0.16], [0.24, 0.03, 0.14]);
    // the rice pot (kendil): a dark round belly, a rim (the open pot; rice inside)
    b.add('col', SPH, '#4a4a54', [x, T.h + 0.14, T.z], [0.23, 0.17, 0.23]); b.add('col', CYL, '#5c5c68', [x, T.h + 0.27, T.z], [0.2, 0.05, 0.2]); b.add('col', CYL, '#fdfbf2', [x, T.h + 0.29, T.z], [0.175, 0.025, 0.175]); b.add('col', SPH, '#fffdf6', [x, T.h + 0.295, T.z], [0.16, 0.045, 0.16]);
    for (const s of [-1, 1]) b.add('col', SPH, '#3a3a44', [x + s * 0.24, T.h + 0.2, T.z], [0.045, 0.03, 0.05]); }
  // the table: planks, legs; beside the kukusan a bowl of rice, a cloth, three shallots
  { const M = MEJA, x = KX + M.x; b.box('wood', '#a8723e', [x, M.h - 0.03, M.z], [M.w, 0.06, M.d], undefined, [0.7, 0.7]); for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#7a4a2a', [x + ex * (M.w / 2 - 0.06), (M.h - 0.06) / 2, M.z + ez * (M.d / 2 - 0.06)], [0.07, M.h - 0.06, 0.07]);
    b.box('wood', '#8a5a32', [x, 0.16, M.z], [M.w - 0.14, 0.04, M.d - 0.14], undefined, [0.7, 0.7]);
    b.add('col', CYL, '#e8f0f4', [x + 0.32, M.h + 0.035, M.z + 0.12], [0.12, 0.06, 0.12]); b.add('col', SPH, '#fffdf4', [x + 0.32, M.h + 0.06, M.z + 0.12], [0.105, 0.04, 0.105]);
    for (const [dx, dz] of [[0.18, 0.26], [0.13, 0.22], [0.23, 0.22]]) b.add('col', SPH, '#b8406a', [x + dx, M.h + 0.025, M.z + dz], [0.028, 0.03, 0.028]);
    b.add('col', CYL, '#c8783e', [x + 0.08, 0.27, M.z], [0.17, 0.16, 0.17]); b.add('col', SPH, '#8a5a3a', [x - 0.28, 0.27, M.z], [0.14, 0.11, 0.14]); }
  // the shelf with pots, plates and jars
  { const x = KX - 2.35, z = -2.2; for (const y of [0.35, 0.85, 1.35]) b.box('wood', '#9a6a3e', [x, y, z], [0.5, 0.045, 0.8], undefined, [0.6, 0.6]); for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#7a4a2a', [x + ex * 0.23, 0.8, z + ez * 0.37], [0.055, 1.6, 0.055]);
    b.add('col', CYL, '#a8aeb8', [x, 0.98, z - 0.18], [0.15, 0.2, 0.15]); b.add('col', CYL, '#5a8ac0', [x + 0.02, 0.95, z + 0.2], [0.11, 0.15, 0.11]); b.add('col', CYL, '#c8583a', [x, 1.47, z - 0.2], [0.09, 0.2, 0.09]); b.add('col', CYL, '#f2c23a', [x, 1.45, z + 0.04], [0.08, 0.16, 0.08]); b.add('col', CYL, '#5aa04a', [x, 1.47, z + 0.26], [0.08, 0.2, 0.08]);
    b.add('col', SPH, '#b2502f', [x, 0.52, z - 0.15], [0.17, 0.15, 0.17]); for (let i = 0; i < 4; i++) b.add('col', CYL, i % 2 ? '#f4f0e6' : '#e8d8b8', [x + 0.02, 0.4 + i * 0.03, z + 0.2], [0.14, 0.02, 0.14]); }
  // on the back wall: a wajan, a ladle, a winnowing tray (tampah), garlic and chillies on strings
  b.add('col', CYL, '#3a3a42', [KX - 1.35, 1.75, RZ0 + 0.05], [0.24, 0.05, 0.24], [Math.PI / 2, 0, 0]); b.add('col', CYL, '#54545e', [KX - 1.35, 1.75, RZ0 + 0.08], [0.2, 0.02, 0.2], [Math.PI / 2, 0, 0]);
  b.add('gedek', CYL, '#e8c078', [KX - 0.35, 1.8, RZ0 + 0.045], [0.32, 0.045, 0.32], [Math.PI / 2, 0, 0], [0.5, 0.5]); b.add('col', new THREE.TorusGeometry(1, 0.09, 6, 28), '#b07a36', [KX - 0.35, 1.8, RZ0 + 0.07], [0.32, 0.32, 0.32]);
  for (let i = 0; i < 6; i++) b.add('col', SPH, '#f6f0e4', [KX + 1.8 + (i % 2) * 0.07, 2.1 - i * 0.085, RZ0 + 0.09], [0.052, 0.05, 0.052]); for (let i = 0; i < 9; i++) b.add('col', CONE, i % 4 ? '#d8302a' : '#4a9a3a', [KX + 2.1 + (rnd() - 0.5) * 0.1, 2.12 - i * 0.055, RZ0 + 0.09], [0.02, 0.12, 0.02], [Math.PI + (rnd() - 0.5) * 0.6, 0, (rnd() - 0.5) * 0.9]);
  // a water jar in the corner, a sack of rice, a coconut-shell dipper; things on the camera side stay low and out of the way
  b.add('col', SPH, '#b2502f', [KX + 2.3, 0.34, -2.28], [0.3, 0.36, 0.3]); b.add('col', CYL, '#9a4226', [KX + 2.3, 0.7, -2.28], [0.18, 0.07, 0.18]); b.add('col', SPH, '#e8d8b0', [KX - 2.32, 0.3, -1.4], [0.25, 0.33, 0.24]); b.add('col', SPH, '#d8c498', [KX - 2.32, 0.62, -1.4], [0.11, 0.08, 0.11]);
  // outside the window and the door: grass, sky-side greenery
  b.box('grass', '#8fbf52', [KX + 1, -0.03, RZ0 - 6], [16, 0.02, 11.7], undefined, [3, 3]); b.box('grass', '#8fbf52', [X1 + 6.2, -0.03, 0.4], [12, 0.02, 14], undefined, [3, 3]); b.box('earth', '#cda672', [X1 + 3.2, -0.014, 0.22], [6, 0.012, 1.1], undefined, [2, 2]);
  for (const [x, z] of [[KX + 0.2, RZ0 - 3.4], [KX + 2.6, RZ0 - 4.2], [X1 + 4.8, 2.6], [X1 + 5.6, -2.0]] as [number, number][]) banana(b, [x, 0, z]);
  for (let i = 0; i < 12; i++) b.add('col', SPH, ['#5a9a44', '#4a8a3a'][i % 2], [KX - 4 + i * 0.95, 0.4, RZ0 - 5.6], [0.8, 0.75, 0.7]); for (let i = 0; i < 9; i++) b.add('col', SPH, ['#5a9a44', '#4a8a3a'][i % 2], [X1 + 7.6, 0.4, -4 + i * 1.05], [0.8, 0.8, 0.75]);
  return meshes(b, MAT()); }
let DAPUR_M: THREE.Object3D[] | null = null, SKYP: THREE.MeshBasicMaterial | null = null;
const skyP = () => { if (SKYP) return SKYP; const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5fb0ea'); gr.addColorStop(0.7, '#bfe2f6'); gr.addColorStop(1, '#eef8fc'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); SKYP = new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.DoubleSide}); return SKYP; };
export const Dapur: React.FC = () => { if (!DAPUR_M) DAPUR_M = buildDapur(); return <group>
  <Prims list={DAPUR_M} />
  <mesh geometry={BOX} position={[KX, CEIL + 0.055, (RZ0 + RZ1) / 2]} scale={[RX1 - RX0 + 0.3, 0.1, RZ1 - RZ0 + 0.3]}><meshToonMaterial color={'#a87a48'} /></mesh>
  <mesh geometry={PLANE} material={skyP()} position={[KX, 5, RZ0 - 11]} scale={[46, 14, 1]} /><mesh geometry={PLANE} material={skyP()} position={[KX + RX1 + 13, 5, 0.4]} rotation={[0, -Math.PI / 2, 0]} scale={[46, 14, 1]} />
</group>; };
const f1 = new THREE.MeshBasicMaterial({color: '#ff7a1e', toneMapped: false}), f2 = new THREE.MeshBasicMaterial({color: '#ffd23a', toneMapped: false});
export const Api: React.FC<{f: number}> = ({f}) => { const x = KX + TUNGKU.x, z = TUNGKU.z + TUNGKU.d / 2 + 0.035; return <group>
  {[-0.09, -0.03, 0.04, 0.1].map((dx, i) => { const h = 0.13 + 0.05 * Math.sin(f * 0.5 + i * 2.1) + 0.02 * Math.sin(f * 0.83 + i); return <React.Fragment key={i}><mesh geometry={CONE} material={f1} position={[x + dx, 0.06 + h / 2, z]} scale={[0.042, h, 0.018]} /><mesh geometry={CONE} material={f2} position={[x + dx, 0.05 + h * 0.3, z + 0.012]} scale={[0.024, h * 0.6, 0.014]} /></React.Fragment>; })}
  <pointLight position={[x, 0.3, z + 0.35]} intensity={0.9 + 0.25 * Math.sin(f * 0.4) + 0.2 * Math.sin(f * 0.71)} distance={3} decay={1.5} color={'#ff9a4a'} /></group>; };
const uapT = () => card('kk-uap', 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 60); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.55, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
let UAP_G: THREE.MeshBasicMaterial[] | null = null;
/** steam rising from the open pot */
export const Uap: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => { if (!UAP_G) UAP_G = Array.from({length: 6}, () => new THREE.MeshBasicMaterial({map: uapT(), transparent: true, depthWrite: false, toneMapped: false, fog: false}));
  return <group>{UAP_G.map((m, i) => { const u = ((f / 54 + i / 6) % 1), p: V3 = [PANCI[0] + 0.06 * Math.sin(u * 5 + i * 1.7), PANCI[1] + 0.32 + u * 0.75, PANCI[2]]; m.opacity = 0.42 * Math.sin(Math.PI * Math.min(1, u * 1.05)); const s = 0.16 + 0.3 * u; return <mesh key={i} geometry={PLANE} material={m} position={p} rotation={[0, yawTo(p, cam), 0]} scale={[s, s, 1]} layers={3} renderOrder={3} />; })}</group>; };

// ---------------- the kukusan as a thing ----------------
const kukT = () => card('kk-kukusan', 640, 800, (g, W, H) => { g.save(); g.translate(W / 2, H - 110); g.scale(1000, 1000); kukusanDraw(g, 0.28, 0.6, 0.013); g.restore(); });
/** p = the centre of its rim on the table (point up); flip = point down */
export const KukusanDiam: React.FC<{p: V3; cam: THREE.Vector3; s?: number; rz?: number; flip?: boolean}> = ({p, cam, s = 1, rz = 0, flip}) => <group position={p} rotation={[0, yawTo(p, cam), 0]} ><group rotation={[0, 0, rz + (flip ? Math.PI : 0)]}><Card t={kukT()} k="kk-kukusan" p={[0, 0.29 * 0.675 * s, 0]} s={[0.64 * s, 0.53 * s]} ro={1} /></group></group>;

// ---------------- the washing tub ----------------
const bakM = lookToon({color: '#4a8ad0'}), bakM2 = lookToon({color: '#3a70b0'}), airM = new THREE.MeshBasicMaterial({color: '#bfe8f4'}), busaM = lookToon({color: '#ffffff'});
const BUSA = (() => { const r = R(88), o: [number, number, number][] = []; for (let i = 0; i < 16; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 0.27; o.push([Math.cos(a) * q, Math.sin(a) * q * 0.72, 0.035 + r() * 0.035]); } return o; })();
const gelT = () => card('kk-gel', 96, 96, (g) => { g.beginPath(); g.arc(48, 48, 38, 0, 7); g.fillStyle = 'rgba(214,242,252,.6)'; g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,.95)'; g.stroke(); g.beginPath(); g.arc(34, 34, 9, 0, 7); g.fillStyle = '#fff'; g.fill(); });
const bakGeo = new THREE.CylinderGeometry(1, 0.84, 1, 24);
export const Bak: React.FC<{f: number; cam: THREE.Vector3; busy: number}> = ({f, cam, busy}) => <group position={TUB}>
  <mesh geometry={bakGeo} material={bakM} position={[0, 0.085, 0]} scale={[0.37, 0.17, 0.26]} castShadow receiveShadow /><mesh geometry={bakGeo} material={bakM2} position={[0, 0.17, 0]} scale={[0.39, 0.03, 0.28]} castShadow /><mesh geometry={CYL} material={airM} position={[0, 0.184, 0]} scale={[0.35, 0.006, 0.24]} />
  {BUSA.map(([x, z, r], i) => <mesh key={i} geometry={SPH} material={busaM} position={[x, 0.19 + 0.006 * Math.sin(f * 0.3 + i), z]} scale={[r, r * 0.8, r]} />)}
  {busy > 0.05 && [0, 1, 2, 3, 4, 5].map((i) => { const u = ((f / 60 + i * 0.167) % 1), q: V3 = [(-0.3 + i * 0.12) + 0.05 * Math.sin(u * 7 + i), 0.25 + u * 0.75, 0.16], s = (0.05 + 0.03 * (i % 3)) * busy * (u < 0.1 ? u * 10 : u > 0.92 ? (1 - u) * 12 : 1); return <group key={'g' + i} position={q} rotation={[0, yawTo([TUB[0] + q[0], 0, TUB[2] + q[2]], cam), 0]}><Card t={gelT()} k="kk-gel" s={[s, s]} ro={5} /></group>; })}
</group>;

// ---------------- thought bubbles ----------------
const awanB = (g: G, W: number, H: number) => { g.beginPath(); for (const [x, y, r] of [[0.24, 0.42, 0.17], [0.42, 0.27, 0.19], [0.63, 0.27, 0.18], [0.78, 0.43, 0.16], [0.68, 0.6, 0.17], [0.45, 0.64, 0.18], [0.27, 0.58, 0.15]] as [number, number, number][]) { g.moveTo(x * W + r * W, y * H); g.arc(x * W, y * H, r * W, 0, 7); }
  g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fffdf6'; g.fill(); g.fillRect(W * 0.3, H * 0.3, W * 0.42, H * 0.34);
  for (const [x, y, r] of [[0.33, 0.87, 0.035], [0.27, 0.95, 0.022]] as [number, number, number][]) { g.beginPath(); g.arc(x * W, y * H, r * W, 0, 7); fillInk(g, '#fffdf6', 9); } };
const balonT = (kind: 'rambut' | 'sungai') => card(`kk-balon:${kind}`, 640, 600, (g, W, H) => { awanB(g, W, H); g.lineJoin = 'round'; g.lineCap = 'round';
  if (kind === 'rambut') { // a bowl of rice with black hairs in it
    g.beginPath(); g.ellipse(325, 262, 128, 66, 0, Math.PI, 0); g.closePath(); fillInk(g, '#ffffff', 10); for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(232 + (i * 53) % 186, 226 + (i * 31) % 34, 10, 5, i, 0, 7); g.lineWidth = 3; g.strokeStyle = 'rgba(120,110,90,.6)'; g.stroke(); }
    g.beginPath(); g.moveTo(185, 262); g.lineTo(465, 262); g.quadraticCurveTo(445, 388, 325, 390); g.quadraticCurveTo(205, 388, 185, 262); g.closePath(); fillInk(g, '#4a9ad0', 11); g.beginPath(); g.moveTo(205, 300); g.quadraticCurveTo(325, 330, 445, 300); g.lineWidth = 12; g.strokeStyle = '#f4f0e6'; g.stroke();
    for (const [x, y, d] of [[268, 214, -1], [322, 200, 1], [374, 212, 1], [300, 236, -1]] as [number, number, number][]) { g.beginPath(); g.moveTo(x, y + 26); g.bezierCurveTo(x + d * 46, y - 6, x - d * 34, y - 46, x + d * 26, y - 78); g.lineWidth = 9; g.strokeStyle = '#1a1210'; g.stroke(); }
    g.font = `900 78px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 14; g.strokeStyle = INK; g.strokeText('IIH!', 478, 168); g.fillStyle = '#e8402a'; g.fillText('IIH!', 478, 168); }
  else { // a boy with the kukusan over his eyes stepping off the bank into the water
    g.beginPath(); g.moveTo(112, 300); g.lineTo(300, 300); g.lineTo(326, 420); g.lineTo(160, 428); g.quadraticCurveTo(110, 380, 112, 300); g.closePath(); fillInk(g, '#8fbf52', 9);
    g.save(); g.translate(330, 236); g.rotate(0.42); g.beginPath(); g.moveTo(-10, 60); g.lineTo(-26, 104); g.moveTo(12, 60); g.lineTo(38, 96); g.moveTo(-24, 22); g.lineTo(-74, -8); g.moveTo(24, 22); g.lineTo(70, -10); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(0, 34, 32, 38, 0, 0, 7); fillInk(g, '#f2822a', 9); g.beginPath(); g.arc(0, -32, 50, 0, 7); fillInk(g, '#fdf9f6', 9); g.beginPath(); g.ellipse(0, -4, 14, 11, 0, 0, 7); fillInk(g, '#7a2a2a', 6);
    g.translate(0, -26); g.scale(230, 230); kukusanDraw(g, 0.3, 0.42, 0.035); g.restore();
    for (let r = 0; r < 2; r++) { g.beginPath(); const y = 388 + r * 34; g.moveTo(326 - r * 40, y); for (let x = 326 - r * 40; x < 520 - r * 26; x += 48) { g.quadraticCurveTo(x + 12, y - 24, x + 24, y); g.quadraticCurveTo(x + 36, y + 20, x + 48, y); } g.lineWidth = 15; g.strokeStyle = r ? '#2f86b0' : '#4ab0d0'; g.stroke(); } } });
export const Balon: React.FC<{p: V3; kind: 'rambut' | 'sungai'; k: number; cam: THREE.Vector3; s?: number}> = ({p, kind, k, cam, s = 1.05}) => { if (k <= 0.01) return null; const q = s * (k < 0.15 ? pop(k / 0.15) : k > 0.9 ? (1 - k) / 0.1 : 1); return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={balonT(kind)} k={`kk-balon:${kind}`} s={[q, q * 0.94]} ro={4} /></group>; };

// ---------------- the thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const}), sh = `0 ${10 * k}px 0 rgba(0,0,0,.55)`;
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.05, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: sh, ...st('#241726', 22)}}>JANGAN MEMAKAI</div>
    <div style={{fontSize: 84 * k, whiteSpace: 'nowrap', color: '#ffe066', textShadow: sh, ...st('#241726', 22)}}>KUKUSAN DI KEPALA</div>
    <div style={{fontSize: 92 * k, color: '#ffffff', textShadow: sh, ...st('#241726', 22)}}>NANTI DICAPLOK</div>
    <div style={{fontSize: 142 * k, color: '#ff6a3a', textShadow: sh, ...st('#241726', 26)}}>BUAYA!</div>
  </div>;
};
