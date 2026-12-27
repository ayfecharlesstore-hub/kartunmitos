// Kampung (Indonesia) kit (engine v3): a village lane with plaster houses under clay-tile roofs, Warung Pak Darto (open wooden
// kiosk with a zinc roof, counter, cash drawer, rolling shutter), Bu Narti's stall, Pak RT's terrace, an RT notice board,
// a bamboo balai-balai, coconut palms and banana plants. Same language as the other kits: flat toon solids with vertex colours,
// painted canvas textures, dark ink. Layout = kampungData.ts. Night: the sky darkens with the story's MOOD (pass `mood`).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../look/look';
import {HOUSES, DEPTH, WARUNG, COUNTER, DRAWER, DRAWER_W, DRAWER_D, DRAWER_H, DRAWER_OPEN, CLOCK, BACKDOOR, PRICE, BUCKET, SHUTTER, STALL, STALL_W, STALL_D, STALL_H,
  RT_TABLE, RT_TABLE_H, LOCKDOOR, BOARD, BALAI, BALAI_W, BALAI_D, BALAI_H, PALMS, BANANAS, POLES, MANGO, type V3, type House} from './kampungData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };

// ---------------- painted textures ----------------
function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7); g.fill(); } }
function paintPlaster() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(3); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,90,60,${0.03 + rnd() * 0.05})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 256, 256, 500, 0.08, rnd, 1.5);
  g.fillStyle = 'rgba(80,90,60,.10)'; g.fillRect(0, 220, 256, 36);   // damp band at the base (rainy season)
  return tex(c, true);
}
function paintDirt() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(9); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '150,110,70' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(60,110,40,${0.25 + rnd() * 0.3})`; g.lineWidth = 2; const x = rnd() * 512, y = rnd() * 512; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + k * 3, y); g.lineTo(x + k * 3 + (rnd() - 0.5) * 6, y - 8 - rnd() * 8); g.stroke(); } }   // grass tufts
  speck(g, 512, 512, 1400, 0.2, rnd, 2, '90,60,40');
  return tex(c, true);
}
function paintCor() {   // poured-concrete village lane: slab joints + tyre wear
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '90,90,90' : '255,255,255'},${0.05 + rnd() * 0.07})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 60, 10 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  speck(g, 512, 512, 1200, 0.18, rnd, 1.6, '60,60,60');
  g.strokeStyle = 'rgba(40,40,40,.35)'; g.lineWidth = 3; for (const x of [0, 256]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  return tex(c, true);
}
function paintTiles() {   // clay roof tiles (genteng): overlapping rows of scallops
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) for (let x = (y / 32) % 2 ? -16 : 0; x < 256; x += 32) { g.fillStyle = `rgba(90,30,10,${0.08 + rnd() * 0.12})`; g.beginPath(); g.ellipse(x + 16, y + 26, 15, 8, 0, 0, Math.PI); g.fill();
    g.strokeStyle = 'rgba(60,20,10,.45)'; g.lineWidth = 2.5; g.beginPath(); g.arc(x + 16, y + 6, 16, 0.15, Math.PI - 0.15); g.stroke(); }
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(40,10,0,.35)'; g.fillRect(0, y + 30, 256, 2); }
  speck(g, 256, 256, 200, 0.1, rnd, 1.5, '40,20,10'); return tex(c, true);
}
function paintZinc() {   // corrugated zinc (seng) with rust streaks
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(51); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, 'rgba(0,0,0,.18)'); gr.addColorStop(0.5, 'rgba(255,255,255,.2)'); gr.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = gr; g.fillRect(x, 0, 16, 256); }
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(150,70,20,${0.12 + rnd() * 0.2})`; const x = rnd() * 256; g.fillRect(x, rnd() * 100, 3 + rnd() * 6, 60 + rnd() * 140); }
  return tex(c, true);
}
function paintWood() { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(61); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(60,30,10,.4)'; g.fillRect(0, y, 256, 3); for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.15})`; g.lineWidth = 1.5; g.beginPath(); const yy = y + 6 + rnd() * 22; g.moveTo(0, yy); g.bezierCurveTo(80, yy + (rnd() - 0.5) * 8, 170, yy + (rnd() - 0.5) * 8, 256, yy); g.stroke(); } }
  return tex(c, true); }
function paintBamboo() { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 16) { g.fillStyle = 'rgba(80,60,20,.35)'; g.fillRect(x, 0, 2, 128); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 5, 0, 3, 128); }
  for (const y of [30, 94]) { g.fillStyle = 'rgba(80,60,20,.45)'; g.fillRect(0, y, 128, 4); } return tex(c, true); }
function paintSky() {
  const SK = LOOK_SKY.day, c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(5), gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 18; i++) { const x = rnd() * 2048, y = 40 + rnd() * 200, s = 0.6 + rnd() * 1.2; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); } g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 10 * s); }
  // distant volcano + a mosque dome + tree line (Javanese village skyline)
  g.fillStyle = 'rgba(120,140,170,.7)'; g.beginPath(); g.moveTo(500, 420); g.lineTo(760, 250); g.lineTo(800, 245); g.lineTo(1080, 420); g.fill();
  for (const [top, col] of [[392, 'rgba(110,150,110,.8)'], [420, 'rgba(80,125,90,.9)']] as [number, string][]) { g.fillStyle = col; let x = 0;
    while (x < 2048) { const r = 16 + rnd() * 30; g.beginPath(); g.arc(x, top + 40 - rnd() * 30, r, 0, 7); g.fill(); g.fillRect(x - r, top + 40, 2 * r, 200); x += r * 1.1;
      if (rnd() < 0.18) { g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.moveTo(x, top + 40); g.lineTo(x + 6, top - 40); g.stroke(); for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + 6 + Math.cos(k * 1.25) * 16, top - 42 + Math.sin(k * 1.25) * 6, 20, 5, k * 1.25, 0, 7); g.fillStyle = col; g.fill(); } } } }
  { const x = 1500; g.fillStyle = 'rgba(235,235,225,.9)'; g.fillRect(x - 40, 360, 80, 70); g.beginPath(); g.arc(x, 360, 40, Math.PI, 0); g.fillStyle = 'rgba(70,150,120,.95)'; g.fill(); g.fillStyle = 'rgba(235,235,225,.9)'; g.fillRect(x + 60, 290, 14, 140); g.fillStyle = 'rgba(70,150,120,.95)'; g.beginPath(); g.moveTo(x + 56, 292); g.lineTo(x + 67, 260); g.lineTo(x + 78, 292); g.fill(); }
  return tex(c, true);
}
/** story options (set at import time by a story, before the first render): moon = the painted crescent in the star band; fenceGaps = x ranges without the bamboo fence */
export const KAMPUNG_OPT: {moon: boolean; fenceGaps: [number, number][]} = {moon: true, fenceGaps: []};
function paintStars() { const c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(77);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,240,${0.3 + rnd() * 0.7})`; g.beginPath(); g.arc(rnd() * 2048, rnd() * 300, 0.8 + rnd() * 1.6, 0, 7); g.fill(); }
  if (KAMPUNG_OPT.moon) { g.fillStyle = 'rgba(255,248,220,1)'; g.beginPath(); g.arc(700, 110, 34, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,1)'; g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(716, 100, 30, 0, 7); g.fill(); }   // crescent
  return tex(c, true); }
/** a text card (sign, paper, money) - cached by key; the key must include every drawn state */
const CARDS = new Map<string, THREE.CanvasTexture>();
export function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARDS.get(key); if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); t = tex(c); CARDS.set(key, t); return t;
}
export const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => { let s = size; g.font = `900 ${s}px ${FONT}`; while (g.measureText(t).width > maxW && s > 8) { s -= 2; g.font = `900 ${s}px ${FONT}`; } return s; };
const signTex = (t: string, bg: string, fg: string, sub?: string) => card(`sign:${t}:${bg}:${sub ?? ''}`, 1024, 256, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = fg; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = fg; if (sub) { fit(g, t, w - 90, 120); g.fillText(t, w / 2, h / 2 - 22); fit(g, sub, w - 120, 50); g.fillText(sub, w / 2, h / 2 + 70); } else { fit(g, t, w - 90, 130); g.fillText(t, w / 2, h / 2 + 6); } });

// ---------------- geometry builder (merged by material, vertex colours) ----------------
export const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 14, 10), CONE = new THREE.ConeGeometry(1, 1, 16);
const PRISM = (() => { const s = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 1)]); const g = new THREE.ExtrudeGeometry(s, {depth: 1, bevelEnabled: false}); g.translate(0, 0, -0.5); g.rotateY(Math.PI / 2); return g; })();   // gable: base along z, apex up, length along x
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
export class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0], uvs?: [number, number]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.clearGroups(); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (uvs) { const P = c.attributes.position, N = c.attributes.normal, uv = c.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        if (ny > 0.7) uv.setXY(i, x / uvs[0], z / uvs[1]); else if (nx > 0.7) uv.setXY(i, z / uvs[0], y / uvs[1]); else uv.setXY(i, x / uvs[0], y / uvs[1]); } }
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) { this.add(k, BOX, col, p, s, r, uvs); }
}
const dark = (c: string, k = 0.7) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

/** pitched clay-tile roof over a block x0..x1, z (facade) .. z -/+ depth; ridge along x */
function roof(b: Build, x0: number, x1: number, h: number, zf: number, zb: number, col: string, over = 0.6) {
  const w = x1 - x0 + 0.5, cx = (x0 + x1) / 2, zc = (zf + zb) / 2, half = Math.abs(zf - zb) / 2 + over, rise = 1.5, L = Math.hypot(half, rise), a = Math.atan2(rise, half);
  const s = Math.sign(zf - zb);
  b.box('tiles', col, [cx, h + rise / 2, zc + s * half / 2], [w, 0.1, L], [s * a, 0, 0], [2, 2]);
  b.box('tiles', col, [cx, h + rise / 2, zc - s * half / 2], [w, 0.1, L], [-s * a, 0, 0], [2, 2]);
  b.add('plaster', PRISM, '#efe4cc', [cx, h, zc], [x1 - x0 - 0.02, rise - 0.06, Math.abs(zf - zb)], [0, 0, 0], [2, 2]);   // gable ends
  b.box('col', dark(col, 0.6), [cx, h + rise + 0.03, zc], [w, 0.1, 0.16]);   // ridge
}
function house(b: Build, s: House) {
  const w = s.x1 - s.x0, cx = (s.x0 + s.x1) / 2, z = s.z ?? 0, f = s.flip ? -1 : 1, zc = z - f * DEPTH / 2, rnd = R(Math.round(cx * 17 + z * 5 + 500));
  b.box('plaster', s.wall, [cx, s.h / 2, zc], [w - 0.04, s.h, DEPTH], undefined, [2, 2]);
  b.box('col', dark(s.wall, 0.72), [cx, 0.3, z + f * 0.04], [w - 0.04, 0.6, 0.1]);   // plinth
  roof(b, s.x0, s.x1, s.h, z + f * 0.02, z - f * DEPTH, s.roof);
  b.box('col', s.trim, [cx, s.h - 0.08, z + f * 0.6], [w, 0.12, 0.08]);   // fascia board under the eave
  if (s.door !== undefined) { const dx = s.door; b.box('wood', '#7a4a2a', [dx, 1.05, z + f * 0.03], [0.95, 2.1, 0.06], undefined, [1, 1]); b.box('col', s.trim, [dx, 2.16, z + f * 0.07], [1.15, 0.12, 0.12]);
    for (const e of [-1, 1]) b.box('col', s.trim, [dx + e * 0.53, 1.05, z + f * 0.07], [0.1, 2.1, 0.12]); b.box('col', '#c8c0b0', [dx, 0.07, z + f * 0.35], [1.3, 0.14, 0.7]); }
  const nw = s.win ?? 1; for (let i = 0; i < nw; i++) { const x = s.x0 + w * (i + 0.5) / nw; if (s.door !== undefined && Math.abs(x - s.door) < 1.2) continue;
    b.box('col', '#2c3a4a', [x, 1.55, z + f * 0.02], [1.0, 1.0, 0.04]); for (let k = -1; k <= 1; k++) b.box('col', s.trim, [x + k * 0.33, 1.55, z + f * 0.05], [0.05, 1.0, 0.04]);
    b.box('col', s.trim, [x, 1.55, z + f * 0.05], [1.0, 0.05, 0.04]); b.box('col', s.trim, [x, 2.1, z + f * 0.08], [1.2, 0.12, 0.14]); b.box('col', s.trim, [x, 1.0, z + f * 0.1], [1.2, 0.08, 0.2]);
    if (rnd() < 0.7) b.box('col', ['#f2b234', '#c8432a', '#f4ead6'][Math.floor(rnd() * 3)], [x + 0.25, 1.6, z + f * 0.048], [0.4, 0.85, 0.01]); }
  if (rnd() < 0.6) { const px = s.x0 + 0.6; b.add('col', CYL, '#b8562e', [px, 0.18, z + f * 0.45], [0.16, 0.36, 0.16]); for (let k = 0; k < 5; k++) b.add('col', SPH, '#4f8a3e', [px + (k - 2) * 0.06, 0.48 + (k % 2) * 0.08, z + f * 0.45], [0.12, 0.18, 0.12]); }   // potted plant
}
export function palm(b: Build, p: V3, k = 1) {
  const rnd = R(Math.round(p[0] * 31 + p[2] * 7 + 999)), lean = (rnd() - 0.5) * 0.25;
  for (let i = 0; i < 8; i++) { const y = (i + 0.5) * 0.85 * k; b.add('col', CYL, i % 2 ? '#8a6a48' : '#7a5a3a', [p[0] + lean * y * 0.3, y, p[2]], [0.15 * k - i * 0.006, 0.85 * k, 0.15 * k - i * 0.006]); }
  const top: V3 = [p[0] + lean * 6.8 * k * 0.3, 6.8 * k, p[2]];
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + rnd() * 0.3; b.box('col', i % 2 ? '#4f8a3e' : '#3f7a38', [top[0] + Math.cos(a) * 1.1 * k, top[1] - 0.35 * k, top[2] + Math.sin(a) * 1.1 * k], [2.4 * k, 0.05, 0.5 * k], [0, -a, -0.45]); }
  for (let i = 0; i < 3; i++) b.add('col', SPH, '#6a7a2a', [top[0] + Math.cos(i * 2.1) * 0.2, top[1] - 0.25, top[2] + Math.sin(i * 2.1) * 0.2], [0.16, 0.18, 0.16]);   // coconuts
}
export function banana(b: Build, p: V3) {
  const rnd = R(Math.round(p[0] * 13 + p[2] * 29 + 77)); b.add('col', CYL, '#7a9a4a', [p[0], 0.8, p[2]], [0.12, 1.6, 0.12]);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(); b.box('col', i % 2 ? '#5f9a44' : '#4f8a3e', [p[0] + Math.cos(a) * 0.6, 1.75 + rnd() * 0.3, p[2] + Math.sin(a) * 0.6], [1.4, 0.04, 0.42], [0, -a, -0.5 + rnd() * 0.2]); }
}
export function mango(b: Build, p: V3) { b.add('col', CYL, '#6a4a32', [p[0], 1.5, p[2]], [0.24, 3.0, 0.24]);
  const rnd = R(321); for (let i = 0; i < 8; i++) { const a = rnd() * 6.28, r = rnd() * 1.4; b.add('col', SPH, ['#3f7a38', '#4f8a3e', '#356a30'][i % 3], [p[0] + Math.cos(a) * r, 3.6 + rnd() * 1.6, p[2] + Math.sin(a) * r * 0.8], [1.5, 1.1, 1.4]); } }

const SKY_T = () => (typeof document === 'undefined' ? null : paintSky());
const STAR_T = () => (typeof document === 'undefined' ? null : paintStars());

/** static kampung + warung; `mood` 0..1 darkens the sky and lights the bulbs */
export const Kampung: React.FC<{tod?: Tod; mood?: number; noSky?: boolean}> = ({mood = 0, noSky = false}) => {   // noSky: the story brings its own sky (06_magrib)
  const out = useMemo(() => {
    const b = new Build();
    for (const s of HOUSES) house(b, s);
    // ---- Warung Pak Darto: the house behind + the open kiosk in front ----
    { const {x0, x1, h, front} = WARUNG, cx = (x0 + x1) / 2;
      b.box('plaster', '#f4efe2', [cx, h / 2, -DEPTH / 2], [x1 - x0, h, DEPTH], undefined, [2, 2]); roof(b, x0, x1, h, -0.02, -DEPTH, '#b2502f');
      b.box('wood', '#c89a62', [cx, 1.4, 0.03], [x1 - x0, 2.8, 0.06], undefined, [1, 1]);   // planked kiosk back wall
      b.box('cor', '#b8b0a0', [cx, -0.01, front / 2 + 0.1], [x1 - x0, 0.04, front + 0.2], undefined, [2, 2]);  // floor slab (flush with the yard: feet stay at y 0)
      for (const x of [0.2, 5.0]) for (const z of [0.12, front - 0.02]) b.box('wood', '#8a5a32', [x, 1.25, z], [0.16, 2.5, 0.16], undefined, [1, 1]);   // posts
      b.box('wood', '#8a5a32', [cx, 2.48, front - 0.02], [x1 - x0, 0.14, 0.16], undefined, [1, 1]);   // front beam
      b.box('zinc', '#b4bcc0', [cx, 2.66, front / 2 + 0.1], [x1 - x0 + 0.5, 0.05, front + 0.9], [0.1, 0, 0], [1.5, 1.5]);   // zinc roof sloping to the front
      // back door to the house + a calendar
      b.box('wood', '#6a4a2a', [BACKDOOR[0], 1.0, 0.08], [0.8, 2.0, 0.04], undefined, [1, 1]); b.box('col', '#3a2a24', [BACKDOOR[0] - 0.3, 1.0, 0.11], [0.05, 0.05, 0.03]);
      // shelves on the back wall with packets, bottles, rice sacks
      const rnd = R(808); for (const y of [0.95, 1.45, 1.95]) { b.box('wood', '#7a4a2a', [2.15, y, 0.2], [2.9, 0.05, 0.32], undefined, [1, 1]);
        for (let x = 0.85; x < 3.55; x += 0.17 + rnd() * 0.08) { if (y > 1.9 && x > 1.25 && x < 1.95) continue; const hh = 0.14 + rnd() * 0.2, col = ['#c8432a', '#f2b234', '#2f6f73', '#f4ead6', '#3f9a8c', '#d0532f', '#5b7fb5'][Math.floor(rnd() * 7)];
          if (rnd() < 0.35) b.add('col', CYL, col, [x, y + 0.025 + hh / 2, 0.2], [0.05, hh, 0.05]); else b.box('col', col, [x, y + 0.025 + hh / 2, 0.2], [0.13, hh, 0.12]); } }
      for (let k = 0; k < 3; k++) b.box('col', '#ece2c8', [0.6, 0.25 + k * 0.32, 0.25], [0.55, 0.3, 0.38]);   // rice sacks / crates
      // counter: teal-painted front panel, wood top, glass jars of snacks
      { const {x0: a, x1: c, z0, z1, h: ch} = COUNTER, mx = (a + c) / 2, dz = (z0 + z1) / 2;
        b.box('col', '#3f8a86', [mx, (ch - 0.06) / 2, z1 - 0.03], [c - a, ch - 0.06, 0.06]); b.box('col', '#f4ead6', [mx, ch - 0.25, z1 + 0.005], [c - a, 0.05, 0.04]);
        for (const x of [a + 0.03, c - 0.03]) b.box('col', '#2f6f73', [x, (ch - 0.06) / 2, dz], [0.06, ch - 0.06, z1 - z0]);
        b.box('wood', '#9a6a3a', [mx, ch - 0.03, dz], [c - a + 0.08, 0.06, z1 - z0 + 0.06], undefined, [1, 1]);
        // drawer housing (the drawer itself is dynamic) and the shelf under the counter
        b.box('col', '#2a4a48', [DRAWER[0], DRAWER[1], DRAWER[2]], [DRAWER_W + 0.04, DRAWER_H + 0.03, DRAWER_D - 0.02]);
        b.box('col', '#2f6f73', [mx, 0.35, dz], [c - a - 0.1, 0.04, z1 - z0 - 0.08]);
        for (const [x, col] of [[1.15, '#f2b234'], [1.45, '#d0532f'], [3.75, '#e8c870'], [4.05, '#3f9a8c']] as [number, string][]) {
          b.add('glass', CYL, '#dfeff0', [x, ch + 0.12, dz], [0.11, 0.24, 0.11]); b.add('col', CYL, col, [x, ch + 0.08, dz], [0.09, 0.14, 0.09]); b.add('col', CYL, '#c8432a', [x, ch + 0.25, dz], [0.12, 0.03, 0.12]); }
      }
      // hanging sachet strips (renteng) from the front beam
      const r2 = R(99); for (let x = 0.5; x < 4.8; x += 0.35) { if (x > 1.9 && x < 3.3) continue; const col = ['#f2b234', '#c8432a', '#3f9a8c', '#5b7fb5', '#d0532f'][Math.floor(r2() * 5)];
        for (let k = 0; k < 5; k++) b.box('col', k % 2 ? col : dark(col, 0.85), [x, 2.32 - k * 0.12, front - 0.06], [0.14, 0.11, 0.01]); }
      // bulb cord
      b.add('col', CYL, INK, [2.6, 2.48, 1.2], [0.008, 0.28, 0.008]);
    }
    // ---- Bu Narti's stall: a table with a drawer and a small sign ----
    { const [x, , z] = STALL; b.box('wood', '#8a5a32', [x, STALL_H - 0.03, z], [STALL_W, 0.06, STALL_D], undefined, [1, 1]);
      for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('wood', '#6a4a2a', [x + a * (STALL_W / 2 - 0.05), (STALL_H - 0.06) / 2, z + c * (STALL_D / 2 - 0.05)], [0.06, STALL_H - 0.06, 0.06], undefined, [1, 1]);
      b.box('col', '#c8dca0', [x, STALL_H - 0.2, z + STALL_D / 2 - 0.02], [STALL_W - 0.1, 0.22, 0.04]);
      for (let k = 0; k < 6; k++) b.add('col', CYL, ['#f2b234', '#d0532f', '#f4ead6'][k % 3], [x + 0.12 + k * 0.1, STALL_H + 0.08, z - 0.1], [0.06, 0.16, 0.06]);   // bottles
      b.box('col', '#d8c8a0', [x - 0.5, STALL_H + 0.05, z + 0.1], [0.36, 0.1, 0.26]); }   // a tray of gorengan
    // ---- Pak RT's terrace: tiles, two chairs, a table ----
    { const [x, , z] = RT_TABLE; b.box('col', '#c86a4a', [x + 0.4, 0.03, z - 0.3], [4.4, 0.06, 2.2]);
      b.box('wood', '#6a4a2a', [x, RT_TABLE_H - 0.03, z], [0.8, 0.06, 0.6], undefined, [1, 1]); b.add('col', CYL, '#5a3a22', [x, (RT_TABLE_H - 0.06) / 2, z], [0.05, RT_TABLE_H - 0.06, 0.05]);
      b.box('col', '#5a3a22', [x, 0.03, z], [0.4, 0.04, 0.4]);
      for (const e of [-1, 1]) { const cx = x + e * 0.75; b.box('wood', '#7a4a2a', [cx, 0.45, z - 0.1], [0.5, 0.05, 0.5], undefined, [1, 1]); b.box('wood', '#7a4a2a', [cx, 0.75, z - 0.33], [0.5, 0.6, 0.05], undefined, [1, 1]);
        for (const [a, c] of [[-0.22, -0.32], [0.22, -0.32], [-0.22, 0.12], [0.22, 0.12]]) b.box('col', '#5a3a22', [cx + a, 0.22, z + c], [0.04, 0.44, 0.04]); } }
    // ---- RT notice board ----
    { const [x, , z] = BOARD; for (const e of [-0.7, 0.7]) b.box('wood', '#5a3a2a', [x + e, 1.1, z], [0.1, 2.2, 0.1], undefined, [1, 1]);
      b.box('wood', '#7a4a2a', [x, 1.5, z + 0.02], [1.6, 1.1, 0.08], undefined, [1, 1]); b.box('col', '#f4efe2', [x, 1.5, z + 0.065], [1.46, 0.96, 0.02]); b.box('col', '#b2502f', [x, 2.12, z + 0.04], [1.75, 0.12, 0.3]); }
    // ---- bamboo balai-balai ----
    { const [x, , z] = BALAI; b.box('bamboo', '#e0c27a', [x, BALAI_H - 0.03, z], [BALAI_W, 0.06, BALAI_D], undefined, [0.5, 0.5]);
      for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add('col', CYL, '#c8a060', [x + a * (BALAI_W / 2 - 0.06), (BALAI_H - 0.06) / 2, z + c * (BALAI_D / 2 - 0.06)], [0.05, BALAI_H - 0.06, 0.05]);
      for (const c of [-1, 1]) b.add('col', CYL, '#c8a060', [x, BALAI_H - 0.07, z + c * (BALAI_D / 2 - 0.02)], [0.04, BALAI_W, 0.04], [0, 0, Math.PI / 2]); }
    // ---- trees, poles, fences ----
    PALMS.forEach((t, i) => palm(b, t, i % 2 ? 1.05 : 0.95)); BANANAS.forEach((t) => banana(b, t)); mango(b, MANGO);
    for (const x of POLES) { b.add('col', CYL, '#a8a8a0', [x, 3.5, 3.4], [0.09, 7, 0.09]); b.box('col', '#7a7a70', [x, 6.6, 3.4], [1.2, 0.08, 0.08]); b.box('col', '#5a5a58', [x + 0.4, 5.6, 3.6], [0.06, 0.06, 0.4]); }
    { const ok = (x: number) => !(KAMPUNG_OPT.fenceGaps.some(([a, b]) => x > a && x < b) || (x > -4.2 && x < 6.4) || Math.abs(x - 12.6) < 1.4 || Math.abs(x + 8) < 1.1 || Math.abs(x + 14.4) < 2.5 || Math.abs(x - 7.6) < 1.0 || HOUSES.some((h) => !h.flip && h.door !== undefined && Math.abs(x - h.door) < 0.8));
      for (let i = 0; i < 98; i++) { const x = -22 + i * 0.45; if (!ok(x)) continue; b.box('bamboo', '#d8b870', [x, 0.42, 3.05], [0.05, 0.84, 0.05], undefined, [0.5, 0.5]);
        if (ok(x + 0.45) && i < 97) for (const y of [0.35, 0.7]) b.box('bamboo', '#d8b870', [x + 0.225, y, 3.05], [0.47, 0.035, 0.035], undefined, [0.5, 0.5]); } }   // low bamboo fence along the lane
    // ---- ground ----
    b.box('dirt', '#b8c48a', [0, -0.05, 8], [220, 0.1, 120], undefined, [4, 4]);
    b.box('cor', '#cfcac0', [0, -0.03, 6.0], [120, 0.1, 4.0], undefined, [4, 4]);
    b.box('dirt', '#c8a878', [0, -0.035, 1.6], [120, 0.1, 3.2], undefined, [4, 4]);   // packed earth yards
    b.box('col', '#5a8a9a', [0, -0.034, 8.25], [120, 0.08, 0.5]);   // concrete gutter (selokan); top 6 mm over the ground (v4.5: its top at y 0 z-fought with the ground: a blinking band at the bottom of lane shots, 19_kucing)
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), plaster: lookToon({map: paintPlaster(), vertexColors: true}), dirt: lookToon({map: paintDirt(), vertexColors: true}), cor: lookToon({map: paintCor(), vertexColors: true}),
      tiles: lookToon({map: paintTiles(), vertexColors: true}), zinc: lookToon({map: paintZinc(), vertexColors: true}), wood: lookToon({map: paintWood(), vertexColors: true}), bamboo: lookToon({map: paintBamboo(), vertexColors: true}),
      glass: lookToon({vertexColors: true, transparent: true, opacity: 0.45}),
    };
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k]);
      m.castShadow = !['dirt', 'cor', 'glass'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    const q = (t: THREE.Texture, p: V3, s: [number, number], r: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(PLANE, lookToon({map: t})); m.position.set(...p); m.scale.set(s[0], s[1], 1); m.rotation.set(...r); m.receiveShadow = true; meshes.push(m); };
    for (const s of HOUSES) if (s.sign) q(signTex(s.sign, s.signBg!, s.signFg!), [(s.x0 + s.x1) / 2 + 1.2, 2.55, 0.06], [1.8, 0.45]);
    q(signTex('WARUNG PAK DARTO', '#f2b234', '#7a2f1c', 'SEMBAKO  ROKOK  JAJANAN'), [2.6, 2.86, WARUNG.front + 0.32], [3.6, 0.9], [-0.1, 0, 0]);
    q(signTex('BU NARTI', '#3f9a8c', '#fbf3e0'), [STALL[0], STALL_H - 0.2, STALL[2] + STALL_D / 2 + 0.005], [1.2, 0.3]);
    q(card('rokok', 512, 256, (g, w, h) => { g.fillStyle = '#c8202a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fbf3e0'; fit(g, 'ADA ROKOK', w - 50, 96); g.fillText('ADA ROKOK', w / 2, h / 2 - 20); g.font = `900 40px ${FONT}`; g.fillText('ECERAN', w / 2, h / 2 + 64); g.lineWidth = 10; g.strokeStyle = '#fbf3e0'; g.strokeRect(10, 10, w - 20, h - 20); }), [0.65, 1.95, 0.07], [0.7, 0.35]);
    q(card('kalender', 384, 512, (g, w, h) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6f73'; g.fillRect(0, 0, w, 150); g.fillStyle = '#fbf3e0'; fit(g, 'TOKO BANGUNAN', w - 40, 40); g.fillText('TOKO BANGUNAN', w / 2, 80);
      g.fillStyle = INK; g.font = `900 34px ${FONT}`; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { g.fillStyle = c === 0 ? '#c8202a' : INK; g.fillText(String(r * 7 + c + 1 <= 31 ? r * 7 + c + 1 : ''), 34 + c * 52, 200 + r * 64); } }), [3.7, 1.75, 0.07], [0.42, 0.56]);
    q(card('papan', 768, 160, (g, w, h) => { g.fillStyle = '#b2502f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fbf3e0'; fit(g, 'PAPAN INFO RT 03', w - 40, 90); g.fillText('PAPAN INFO RT 03', w / 2, h / 2 + 4); }), [BOARD[0], 2.12, BOARD[2] + 0.195], [1.7, 0.28]);
    // sky + night stars + moon
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: SKY_T(), side: THREE.BackSide, fog: false})); sky.position.set(0, 55, 6); sky.name = 'sky'; meshes.push(sky);
    (sky.material as THREE.MeshBasicMaterial).map!.repeat.set(2, 1);
    const stars = new THREE.Mesh(new THREE.CylinderGeometry(185, 185, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: STAR_T(), side: THREE.BackSide, fog: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending}));
    stars.position.set(0, 55, 6); stars.name = 'stars'; meshes.push(stars);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 6); cap.name = 'cap'; meshes.push(cap);
    return meshes;
  }, []);
  // night: darken the sky, show the stars
  for (const o of out) { if (o.name === 'sky') (o as THREE.Mesh<any, THREE.MeshBasicMaterial>).material.color.set('#ffffff').lerp(new THREE.Color('#1c2552'), mood * 0.92);
    if (o.name === 'cap') (o as THREE.Mesh<any, THREE.MeshBasicMaterial>).material.color.set(LOOK_SKY.day.cap).lerp(new THREE.Color('#141a3a'), mood);
    if (o.name === 'stars') (o as THREE.Mesh<any, THREE.MeshBasicMaterial>).material.opacity = cl((mood - 0.3) / 0.6); }
  return <group>{out.map((o, i) => (noSky && (o.name === 'sky' || o.name === 'stars' || o.name === 'cap') ? null : <primitive key={i} object={o} />))}
    {/* bulbs: warm when the mood is night */}
    {([[2.6, 2.32, 1.2], [-13.0, 2.4, 0.35], [-9.4, 2.3, 0.35], [15.0, 2.4, 0.35], [8.0, 2.4, 11.65]] as V3[]).map((p, i) => <mesh key={i} geometry={SPH} position={p} scale={0.07} material={bulbMat(mood)} />)}
  </group>;
};
const BM = new Map<number, THREE.Material>();
const bulbMat = (k: number) => { const q = Math.round(k * 10); let m = BM.get(q); if (!m) { m = new THREE.MeshBasicMaterial({color: new THREE.Color('#d8d4c8').lerp(new THREE.Color('#fff2b0'), q / 10), fog: false}); BM.set(q, m); } return m; };

// ---------------- dynamic props (driven by the story's stage fx) ----------------
export type CrabP = {p: V3; yaw?: number; walk?: number; claw?: number; snap?: number; s?: number; shake?: number};
export type KampungFx = {
  clock?: number;                     // hours on the warung wall clock (9 = nine o'clock)
  shutter?: number;                   // rolling shutter 0 open .. 1 closed
  drawer?: number;                    // warung drawer 0 shut .. 1 open
  drawerShake?: number;               // drawer rattling 0..1 (amplitude)
  money?: number;                     // notes in the warung drawer 0..1 (amount)
  counterMoney?: number;              // notes being counted on the counter 0..1
  crabs?: CrabP[];                    // crabs anywhere in the world
  nartiDrawer?: number; nartiMoney?: number; minus?: number;   // Bu Narti's stall drawer, notes, "-Rp 20.000" pop
  celengan?: number;                  // Pak RT's clay rooster bank: 0 upright, 1 tipped over and empty
  tally?: number;                     // notice board: houses that lost money (0..7)
  padlock?: number;                   // padlock + hasp on the locked door (always 1 when shown)
  note?: [number, number, number, number];   // a lone banknote floating by itself (x, y, z, spin)
  prints?: number;                    // tiny footprints running out of the warung 0..1
  bucket?: number;                    // crab bucket in front of the warung (pop 0..1)
  price?: number; priceSign?: number;  // price on the board (10000 / 30000) and its pop
};
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, alpha = false) => { let m = MAT.get(key); if (!m) { m = lookToon({map: t, transparent: alpha, alphaTest: alpha ? 0.4 : 0, side: THREE.DoubleSide}); MAT.set(key, m); } return m; };
const cm = (c: string) => { let m = MAT.get('c' + c); if (!m) { m = lookToon({color: c}); MAT.set('c' + c, m); } return m; };
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) => sc <= 0.001 ? null : <mesh geometry={PLANE} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;
const Bx: React.FC<{c: string; p: V3; s: V3; r?: V3}> = ({c, p, s, r = [0, 0, 0]}) => <mesh geometry={BOX} material={cm(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Ball: React.FC<{c: string; p: V3; s: V3 | number; r?: V3}> = ({c, p, s, r = [0, 0, 0]}) => <mesh geometry={SPH} material={cm(c)} position={p} scale={s} rotation={r} castShadow />;
const flat: V3 = [-Math.PI / 2, 0, 0];
const noteTex = (v: 100 | 50) => card('rp' + v, 512, 240, (g, w, h) => { const bg = v === 100 ? '#f08a8a' : '#7fb0e0', fg = v === 100 ? '#8a1a2a' : '#1f3b7a';
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = fg; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = fg; g.font = `900 92px ${FONT}`; g.fillText(v === 100 ? '100.000' : '50.000', w * 0.6, h / 2 + 6);
  g.beginPath(); g.arc(100, h / 2, 58, 0, 7); g.lineWidth = 8; g.stroke(); g.font = `900 40px ${FONT}`; g.fillText('Rp', 100, h / 2 + 4); });
/** a small stack of rupiah notes, n = 0..1 */
const Notes: React.FC<{n: number; w?: number; d?: number}> = ({n, w = 0.4, d = 0.3}) => {
  const k = Math.round(n * 9); return <>{Array.from({length: k}, (_, i) => { const r = R(i * 7 + 3); return <group key={i} position={[(r() - 0.5) * (w - 0.18) * 0.6, 0.004 * i, (r() - 0.5) * (d - 0.1) * 0.5]} rotation={[0, (r() - 0.5) * 0.7, 0]}>
    <Q m={tm(noteTex(i % 3 ? 100 : 50), 'rp' + (i % 3 ? 100 : 50))} p={[0, 0, 0]} s={[0.2, 0.094]} r={flat} /></group>; })}</>;
};
/** a mud crab: flattened shell, two big claws, three legs each side, stalk eyes. walk = gait phase, claw 0..1 raise, snap 0..1 pinch */
export const Crab: React.FC<{c: CrabP}> = ({c}) => {
  const s = c.s ?? 1, ph = c.walk ?? 0, up = c.claw ?? 0, sn = c.snap ?? 0, sh = c.shake ?? 0;
  const shell = '#b8562e', dk = '#7a3018', lt = '#e08a50';
  return <group position={c.p} rotation={[0, c.yaw ?? 0, Math.sin(ph * 2) * 0.03 + sh * Math.sin(ph * 9) * 0.1]} scale={s}>
    <group position={[0, 0.055 + Math.abs(Math.sin(ph)) * 0.01, 0]}>
      <Ball c={shell} p={[0, 0, 0]} s={[0.11, 0.045, 0.08]} />
      <Ball c={lt} p={[0, 0.012, 0.03]} s={[0.075, 0.025, 0.04]} />
      {[-1, 1].map((e) => <group key={'e' + e}><Bx c={dk} p={[e * 0.025, 0.045, 0.06]} s={[0.008, 0.04, 0.008]} /><Ball c={'#fdf9f6'} p={[e * 0.025, 0.07, 0.062]} s={0.013} /><Ball c={INK} p={[e * 0.025, 0.071, 0.073]} s={0.006} /></group>)}
      {[-1, 1].map((e) => [0, 1, 2].map((i) => { const a = Math.sin(ph + i * 2.1 + (e > 0 ? Math.PI : 0)) * 0.35; return <group key={e + ':' + i} position={[e * 0.09, -0.005, 0.03 - i * 0.04]} rotation={[0, e * (0.3 - i * 0.3), e * (-0.6 + a * 0.5)]}>
        <Bx c={dk} p={[e * 0.04, 0, 0]} s={[0.085, 0.012, 0.012]} /><Bx c={dk} p={[e * 0.085, -0.03, 0]} s={[0.012, 0.06, 0.011]} r={[0, 0, e * 0.3]} /></group>; }))}
      {[-1, 1].map((e) => <group key={'c' + e} position={[e * 0.075, 0.005, 0.07]} rotation={[-up * 1.0, e * -0.4, e * up * 0.3]}>
        <Bx c={dk} p={[e * 0.02, 0, 0.03]} s={[0.018, 0.018, 0.06]} />
        <group position={[e * 0.03, 0.01 + up * 0.02, 0.08]}>
          <Ball c={shell} p={[0, 0, 0]} s={[0.04, 0.03, 0.045]} />
          <Bx c={INK} p={[0, 0.012 + (1 - sn) * 0.008, 0.055]} s={[0.022, 0.01, 0.05]} r={[-(1 - sn) * 0.4, 0, 0]} />
          <Bx c={INK} p={[0, -0.01, 0.05]} s={[0.02, 0.01, 0.045]} r={[(1 - sn) * 0.25, 0, 0]} />
        </group>
      </group>)}
    </group>
  </group>;
};
const clockTex = (h: number) => card('clock' + Math.round(h * 12), 256, 256, (g, w) => { const c = w / 2; g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(c, c, 120, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#c8202a'; g.stroke();
  g.fillStyle = INK; g.font = `900 34px ${FONT}`; for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; g.fillText(String(i), c + Math.cos(a) * 92, c + Math.sin(a) * 92 + 2); }
  const hand = (a: number, l: number, wd: number) => { g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * l, c + Math.sin(a) * l); g.lineWidth = wd; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); };
  hand((h % 12) / 12 * Math.PI * 2 - Math.PI / 2, 56, 12); hand((h % 1) * Math.PI * 2 - Math.PI / 2, 84, 7); g.beginPath(); g.arc(c, c, 10, 0, 7); g.fillStyle = INK; g.fill(); });
const priceTex = (v: number) => card('price' + v, 512, 400, (g, w, h) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = INK; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#c8202a'; fit(g, 'KEPITING', w - 60, 110); g.fillText('KEPITING', w / 2, 90); g.fillStyle = INK; g.font = `900 44px ${FONT}`; g.fillText('PENANGKAL TUYUL', w / 2, 170);
  const t = 'Rp ' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); g.fillStyle = v > 10000 ? '#c8202a' : '#2f6f73'; fit(g, t, w - 60, 110); g.fillText(t, w / 2, 290); });
const tallyTex = (n: number) => card('tally' + n, 512, 384, (g, w, h) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, w, h); g.fillStyle = INK; fit(g, 'KEHILANGAN UANG', w - 50, 54); g.fillText('KEHILANGAN UANG', w / 2, 52);
  g.fillRect(30, 86, w - 60, 4); const names = ['BU NARTI', 'PAK RT', 'PAK JONO', 'BU SRI', 'MBAH DARMI', 'PAK UDIN', 'BU TINAH'];
  g.textAlign = 'left'; g.font = `900 26px ${FONT}`; for (let i = 0; i < n; i++) { const y = 118 + i * 36; g.fillText(`${i + 1}. ${names[i]}`, 40, y); g.fillStyle = '#c8202a'; g.fillText('HILANG', 330, y); g.fillStyle = INK; }
  if (n >= 7) { g.save(); g.translate(w * 0.72, h * 0.62); g.rotate(-0.25); g.strokeStyle = '#c8202a'; g.lineWidth = 10; g.strokeRect(-110, -44, 220, 88); g.fillStyle = '#c8202a'; g.textAlign = 'center'; g.font = `900 52px ${FONT}`; g.fillText('7 RUMAH', 0, 4); g.restore(); } });

export const KampungProps: React.FC<{fx: KampungFx; f: number}> = ({fx, f}) => {
  const T = (k: keyof KampungFx) => (fx[k] as number | undefined) ?? 0;
  const dOpen = T('drawer') * DRAWER_OPEN, shake = T('drawerShake') * Math.sin(f * 2.3) * 0.012;
  return (<>
    {/* wall clock */}
    <group position={CLOCK}><mesh geometry={CYL} material={cm('#7a2f1c')} position={[0, 0, -0.01]} rotation={[Math.PI / 2, 0, 0]} scale={[0.24, 0.03, 0.24]} />
      <Q m={tm(clockTex(fx.clock ?? 9), 'clockm' + Math.round((fx.clock ?? 9) * 12))} p={[0, 0, 0.012]} s={[0.44, 0.44]} /></group>
    {/* warung drawer: slides toward the seller (-z); notes and the crab ride in it */}
    <group position={[DRAWER[0] + shake, DRAWER[1], DRAWER[2] - dOpen]} rotation={[0, shake * 3, 0]}>
      <Bx c={'#8a5a32'} p={[0, -DRAWER_H / 2 + 0.01, 0]} s={[DRAWER_W, 0.02, DRAWER_D]} />
      {[-1, 1].map((e) => <Bx key={e} c={'#7a4a2a'} p={[e * (DRAWER_W / 2 - 0.01), 0, 0]} s={[0.02, DRAWER_H, DRAWER_D]} />)}
      <Bx c={'#7a4a2a'} p={[0, 0, DRAWER_D / 2 - 0.01]} s={[DRAWER_W, DRAWER_H, 0.02]} />
      <Bx c={'#6a3a22'} p={[0, 0, -DRAWER_D / 2 + 0.01]} s={[DRAWER_W + 0.02, DRAWER_H + 0.02, 0.025]} />
      <Bx c={'#e8c060'} p={[0, 0, -DRAWER_D / 2 - 0.012]} s={[0.1, 0.022, 0.02]} />
      {[-0.15, 0.15].map((x) => <Bx key={x} c={'#6a3a22'} p={[x, -0.02, 0]} s={[0.01, 0.06, DRAWER_D - 0.04]} />)}
      <group position={[0, -DRAWER_H / 2 + 0.022, 0]}><Notes n={T('money')} w={DRAWER_W} d={DRAWER_D} /></group>
    </group>
    {/* notes being counted on the counter */}
    {T('counterMoney') > 0 && <group position={[2.2, COUNTER.h + 0.002, 1.85]}><Notes n={T('counterMoney')} w={0.5} d={0.3} /></group>}
    {/* crabs */}
    {(fx.crabs ?? []).map((c, i) => <Crab key={i} c={c} />)}
    {/* rolling shutter (zinc slats), coming down from the beam */}
    {T('shutter') > 0.01 && (() => { const {x0, x1, y0, y1, z} = SHUTTER, H = (y1 - y0) * T('shutter'); return <group>
      <mesh geometry={BOX} material={cm('#6f9a8a')} position={[(x0 + x1) / 2, y1 - H / 2, z]} scale={[x1 - x0, H, 0.03]} castShadow receiveShadow />
      {Array.from({length: Math.max(1, Math.floor(H / 0.12))}, (_, i) => <mesh key={i} geometry={BOX} material={cm('#4f7a6a')} position={[(x0 + x1) / 2, y1 - 0.06 - i * 0.12, z + 0.018]} scale={[x1 - x0, 0.02, 0.01]} />)}
      <mesh geometry={BOX} material={cm('#3a4a44')} position={[(x0 + x1) / 2, y1 - H + 0.03, z + 0.02]} scale={[x1 - x0, 0.06, 0.05]} />
      <mesh geometry={BOX} material={cm('#c8b040')} position={[2.6, y1 - H + 0.1, z + 0.05]} scale={[0.22, 0.05, 0.04]} />
    </group>; })()}
    {/* price board on the front post + the crab bucket */}
    {T('priceSign') > 0 && <group position={PRICE} scale={pop(T('priceSign'))}><Bx c={'#7a4a2a'} p={[0, 0, -0.02]} s={[0.66, 0.54, 0.03]} /><Q m={tm(priceTex(fx.price ?? 10000), 'pricem' + (fx.price ?? 10000))} p={[0, 0, 0.0]} s={[0.6, 0.47]} /></group>}
    {T('bucket') > 0 && <group position={BUCKET} scale={pop(T('bucket'))}>
      <mesh geometry={new THREE.CylinderGeometry(0.24, 0.19, 0.36, 18, 1, true)} material={cm('#3f8acc')} position={[0, 0.18, 0]} castShadow />
      <mesh geometry={CYL} material={cm('#2f6aa0')} position={[0, 0.01, 0]} scale={[0.19, 0.02, 0.19]} />
      <mesh geometry={new THREE.TorusGeometry(0.24, 0.012, 6, 24)} material={cm('#2f6aa0')} position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]} />
      {[0, 1, 2].map((i) => <Crab key={i} c={{p: [Math.cos(i * 2.1) * 0.09, 0.24 + i * 0.03, Math.sin(i * 2.1) * 0.08], yaw: i * 2.1, walk: f * 0.15 + i, claw: 0.4 + 0.4 * Math.sin(f * 0.1 + i), s: 0.9}} />)}
    </group>}
    {/* Bu Narti's drawer (front-left of the stall, opens toward +z) */}
    <group position={[STALL[0] - 0.35, STALL_H - 0.12, STALL[2] - STALL_D / 2 + 0.2 - T('nartiDrawer') * 0.28]} rotation={[0, Math.PI, 0]}>
      <Bx c={'#6a4a2a'} p={[0, -0.04, 0]} s={[0.42, 0.02, 0.34]} />{[-1, 1].map((e) => <Bx key={e} c={'#5a3a22'} p={[e * 0.2, 0, 0]} s={[0.02, 0.09, 0.34]} />)}
      <Bx c={'#5a3a22'} p={[0, 0, -0.16]} s={[0.42, 0.09, 0.02]} /><Bx c={'#7a4a2a'} p={[0, 0, 0.17]} s={[0.44, 0.1, 0.025]} /><Bx c={'#e8c060'} p={[0, 0, 0.19]} s={[0.08, 0.02, 0.02]} />
      <group position={[0, -0.028, 0]}><Notes n={T('nartiMoney')} w={0.4} d={0.3} /></group>
    </group>
    {T('minus') > 0 && <Q m={tm(card('minus20', 512, 192, (g, w, h) => { g.fillStyle = '#c8202a'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = '#fbf3e0'; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#fbf3e0'; fit(g, '- Rp 20.000', w - 50, 100); g.fillText('- Rp 20.000', w / 2, h / 2 + 6); }), 'minus20')}
      p={[STALL[0] - 0.3, STALL_H + 0.12, STALL[2] - 0.3]} s={[0.5, 0.19]} r={[0, 0, -0.08]} sc={pop(T('minus'))} />}
    {/* Pak RT's clay rooster bank (celengan ayam) on the terrace table: upright, then tipped over, empty */}
    {(() => { const k = T('celengan'), [x, , z] = RT_TABLE; return <group position={[x + k * 0.05, RT_TABLE_H + 0.13 - k * 0.04, z + 0.02]} rotation={[0, -0.5, k * 1.5]}>
      <Ball c={'#c87a4a'} p={[0, 0, 0]} s={[0.15, 0.12, 0.1]} /><Ball c={'#c87a4a'} p={[0.12, 0.1, 0]} s={0.06} /><Ball c={'#c8202a'} p={[0.12, 0.16, 0]} s={[0.04, 0.03, 0.015]} />
      <mesh geometry={CONE} material={cm('#f2b234')} position={[0.18, 0.1, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[0.02, 0.04, 0.02]} />
      <mesh geometry={CONE} material={cm('#2f6f73')} position={[-0.15, 0.08, 0]} rotation={[0, 0, 0.7]} scale={[0.07, 0.14, 0.05]} />
      {[-1, 1].map((e) => <Ball key={e} c={INK} p={[0.15, 0.115, e * 0.03]} s={0.01} />)}
      <Bx c={INK} p={[0, 0.115, 0]} s={[0.07, 0.008, 0.012]} />
    </group>; })()}
    {/* RT board tally */}
    {T('tally') > 0 && <Q m={tm(tallyTex(Math.round(T('tally'))), 'tallym' + Math.round(T('tally')))} p={[BOARD[0], 1.5, BOARD[2] + 0.08]} s={[1.34, 0.9]} />}
    {/* padlock on the locked door */}
    {T('padlock') > 0 && <group position={[LOCKDOOR[0] + 0.32, 1.05, 0.08]}>
      <Bx c={'#8a8a90'} p={[0, 0, 0]} s={[0.14, 0.04, 0.02]} /><Bx c={'#c8a040'} p={[0.05, -0.08, 0.03]} s={[0.08, 0.09, 0.035]} />
      <mesh geometry={new THREE.TorusGeometry(0.028, 0.007, 6, 14, Math.PI)} material={cm('#9a9aa0')} position={[0.05, -0.035, 0.03]} />
      <Ball c={INK} p={[0.05, -0.09, 0.05]} s={0.008} />
    </group>}
    {/* a lone banknote floating by itself (the invisible thief) */}
    {fx.note && <group position={[fx.note[0], fx.note[1], fx.note[2]]} rotation={[0.4 + Math.sin(fx.note[3]) * 0.4, fx.note[3], Math.sin(fx.note[3] * 1.7) * 0.3]}>
      <Q m={tm(noteTex(100), 'rp100')} p={[0, 0, 0]} s={[0.42, 0.2]} /></group>}
    {/* tiny footprints leaving the warung */}
    {T('prints') > 0 && Array.from({length: 18}, (_, i) => { if (i / 18 > T('prints')) return null; const u = i / 17, x = 2.4 - u * 3.6 + (i % 2 ? 0.05 : -0.05), z = 2.6 + u * 3.6;
      return <Q key={i} m={tm(card('foot', 128, 192, (g, w, h) => { g.fillStyle = '#4a3020'; g.beginPath(); g.ellipse(w / 2, h * 0.62, 30, 50, 0, 0, 7); g.fill(); for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(w / 2 - 28 + k * 14, h * 0.22 - Math.abs(k - 1.5) * 4, 8, 0, 7); g.fill(); } }), 'footm', true)}
        p={[x, 0.025, z]} s={[0.09, 0.135]} r={[-Math.PI / 2, 0, Math.PI * 0.75]} />; })}
  </>);
};
