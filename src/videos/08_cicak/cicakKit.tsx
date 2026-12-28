// CICAK kit (story-level, same language as engine/kits/kampung: flat toon solids with vertex colours, painted canvas, dark ink).
//   Kelas      - kelas 4 SD: pale green wainscot + cream walls, tiled floor, plywood ceiling with two tube lamps, whiteboard with the
//                multiplication lesson (lines appear as Pak Guru writes), double desks + benches, teacher's desk with books and test
//                sheets, posters (KELAS 4, TABEL PERKALIAN, JADWAL PIKET), clock, windows on the east wall over the school yard
//                (grass, flagpole with merah-putih, trees), the door on the west wall, a sky dome
//   Cicak      - the house gecko: toon body, curling tail, sticky toes, big round eyes; walks on the ceiling / wall, tumbles when it falls,
//                squashes on landing, can hold a tiny test sheet and pencil (the ending)
//   Kamar      - Doni's little room at night (flashback "semalam"): plank walls, window with the night sky, low table, desk lamp, open book
//   ThumbTitle - the HTML title over the first frame (thumbnail)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, CONE, PLANE, palm, mango} from '../../engine/kits/kampung/kampung';
import {meshes, Prims, card, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {X0, X1, Z0, Z1, CEIL, WT, BOARD, DOOR, WINDOWS, WIN_W, WIN_Y0, WIN_Y1, COLS, ROWS, DESK, BENCH, TDESK, KX, KZ, KAMAR, K_TABLE, K_SEAT, K_LAMP, type V3} from './cicakData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, alpha = false) => { let m = MAT.get(key); if (!m) { m = lookToon({map: t, transparent: alpha, alphaTest: alpha ? 0.4 : 0, side: THREE.DoubleSide}); MAT.set(key, m); } return m; };
const cm = (c: string) => { let m = MAT.get('c' + c); if (!m) { m = lookToon({color: c}); MAT.set('c' + c, m); } return m; };

// ---------------- painted textures ----------------
function paintPlaster() {   // soft mottled plaster
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(11); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,250,240'},${0.03 + rnd() * 0.05})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true);
}
function paintFloor() {   // 40 cm ceramic tiles, grey grout
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = `rgba(150,140,130,${0.04 + rnd() * 0.08})`; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); }
  g.fillStyle = 'rgba(90,80,80,.55)'; for (const k of [0, 128]) { g.fillRect(k, 0, 3, 256); g.fillRect(0, k, 256, 3); }
  return tex(c, true);
}
function paintCeiling() {   // plywood (triplek) panels with batten lines
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(31); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(150,120,80,${0.05 + rnd() * 0.06})`; g.lineWidth = 2; g.beginPath(); const y = rnd() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + 6, 170, y - 6, 256, y + 3); g.stroke(); }
  g.fillStyle = 'rgba(110,80,50,.5)'; g.fillRect(0, 0, 256, 5); g.fillRect(0, 0, 5, 256);
  return tex(c, true);
}
function paintWood() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 18; k++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.15})`; g.lineWidth = 1.5; g.beginPath(); const o = rnd() * 256; g.moveTo(0, o); g.bezierCurveTo(80, o + 5, 170, o - 5, 256, o + 2); g.stroke(); }
  return tex(c, true);
}
function paintGrass() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? '40,90,30' : '200,230,150'},${0.15 + rnd() * 0.2})`; g.lineWidth = 2; g.beginPath(); const x = rnd() * 256, y = rnd() * 256; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 6 - rnd() * 8); g.stroke(); }
  return tex(c, true);
}
/** the whiteboard: title + up to 4 lines (n = lines written so far, w = the last line's written fraction in eighths) */
const boardTex = (n: number, w: number) => card(`cicak-board-${n}-${w}`, 1024, 384, (g, W, H) => {
  g.fillStyle = '#fbfcfa'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(190,200,210,.25)'; g.fillRect(0, H * 0.7, W, H * 0.3);
  g.strokeStyle = 'rgba(160,170,180,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(W * 0.62, 40); g.lineTo(W * 0.9, 300); g.stroke();   // a faint wipe mark
  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillStyle = '#c8202a'; g.font = `900 52px ${FONT}`; g.fillText('PERKALIAN', 60, 58); g.fillStyle = '#2f5fb0'; g.font = `900 30px ${FONT}`; g.fillText('Rabu, kelas 4', 700, 58);
  const L = ['6 x 7 = 42', '7 x 8 = 56', '8 x 9 = 72', '9 x 9 = 81'];
  g.font = `900 56px ${FONT}`; g.fillStyle = '#1f3f8a';
  for (let i = 0; i < Math.min(n + 1, L.length); i++) { const t = i < n ? L[i] : L[i].slice(0, Math.round(L[i].length * w / 8)); g.fillText(t, i < 2 ? 80 : 560, 150 + (i % 2) * 95); }
});
const signTex = (k: string) => card('cicak-sign-' + k, 512, 256, (g, W, H) => {
  if (k === 'kelas') { g.fillStyle = '#2f6f73'; g.fillRect(0, 0, W, H); g.lineWidth = 14; g.strokeStyle = '#f4ead6'; g.strokeRect(14, 14, W - 28, H - 28); g.fillStyle = '#f4ead6'; g.font = `900 110px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KELAS 4', W / 2, H / 2 + 6); }
  else if (k === 'tabel') { g.fillStyle = '#f2b234'; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.font = `900 34px ${FONT}`; g.textAlign = 'center'; g.fillText('TABEL PERKALIAN', W / 2, 40);
    g.font = `900 17px ${FONT}`; g.textAlign = 'left'; for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const a = c + 2, b = r + 2; g.fillText(`${a}x${b}=${a * b}`, 18 + c * 124, 82 + r * 28); } }
  else if (k === 'piket') { g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, W, H); g.fillStyle = '#c8202a'; g.font = `900 40px ${FONT}`; g.textAlign = 'center'; g.fillText('JADWAL PIKET', W / 2, 48);
    g.fillStyle = INK; g.font = `900 22px ${FONT}`; g.textAlign = 'left'; const d = ['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT']; d.forEach((s, i) => { g.fillText(s, 30, 92 + i * 34); g.fillRect(170, 86 + i * 34, 300, 3); }); }
});
const clockTex = () => card('cicak-clock', 256, 256, (g, w) => { const c = w / 2; g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(c, c, 120, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#2f5fb0'; g.stroke();
  g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; g.fillText(String(i), c + Math.cos(a) * 92, c + Math.sin(a) * 92 + 2); }
  const hand = (a: number, l: number, wd: number) => { g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * l, c + Math.sin(a) * l); g.lineWidth = wd; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); };
  hand(8.5 / 12 * Math.PI * 2 - Math.PI / 2, 56, 12); hand(0.5 * Math.PI * 2 - Math.PI / 2, 84, 7); });
const skyTex = () => card('cicak-sky', 256, 512, (g, W, H) => { const v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, '#5aa0e0'); v.addColorStop(0.5, '#9ccaf0'); v.addColorStop(0.62, '#d8ecf8'); v.addColorStop(1, '#d8ecf8'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const rnd = R(5); for (let i = 0; i < 9; i++) { const x = rnd() * W, y = H * (0.2 + rnd() * 0.3); g.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * 14 - 20, y - (k % 2) * 8, 22, 12, 0, 0, 7); g.fill(); } } });
const notebookTex = () => card('cicak-notebook', 512, 320, (g, W, H) => { g.fillStyle = '#f8f6ee'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(W / 2 - 2, 0, 4, H);
  g.strokeStyle = 'rgba(47,95,176,.45)'; g.lineWidth = 2; for (let y = 40; y < H; y += 30) { g.beginPath(); g.moveTo(10, y); g.lineTo(W - 10, y); g.stroke(); }
  g.fillStyle = '#1f3f8a'; g.font = `900 30px ${FONT}`; ['7 x 8 = 56', '8 x 9 = 72', '9 x 9 = 81', '6 x 7 = 42'].forEach((s, i) => g.fillText(s, 26 + (i > 1 ? W / 2 : 0), 66 + (i % 2) * 90 + (i > 1 ? 30 : 0)));
  g.fillStyle = '#c8202a'; g.font = `900 26px ${FONT}`; g.fillText('HAFAL!', W / 2 + 40, H - 40); });
const nightTex = () => card('cicak-night', 256, 256, (g, W, H) => { const v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, '#0c1438'); v.addColorStop(1, '#2a3a6a'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const rnd = R(9); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,240,${0.4 + rnd() * 0.6})`; g.beginPath(); g.arc(rnd() * W, rnd() * H * 0.8, 1 + rnd() * 1.6, 0, 7); g.fill(); }
  g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(W * 0.7, H * 0.28, 28, 0, 7); g.fill(); g.fillStyle = '#0c1438'; g.beginPath(); g.arc(W * 0.7 + 12, H * 0.28 - 8, 25, 0, 7); g.fill();
  g.fillStyle = '#10182a'; for (let x = 0; x < W; x += 30) { g.beginPath(); g.ellipse(x, H, 26, 40 + (x % 60), 0, 0, 7); g.fill(); } });

// ---------------- the classroom ----------------
export const Kelas: React.FC<{board: [number, number]}> = ({board}) => {
  const out = useMemo(() => {
    const b = new Build(), rnd = R(808), WALL = '#f4ead6', WAIN = '#9ccab0', TRIM = '#2f6f73', WOOD = '#b07a48', WOOD2 = '#8a5a32';
    const W0 = X0 - WT / 2, W1 = X1 + WT / 2, cz = (Z0 + Z1) / 2, cx = (X0 + X1) / 2, WAIN_H = 1.0;
    // floor + ceiling
    b.box('floor', '#e8e2d6', [cx, -0.03, cz], [X1 - X0 + 2 * WT, 0.06, Z1 - Z0 + 2 * WT], undefined, [0.8, 0.8]);
    b.box('ceil', '#f4efe4', [cx, CEIL + 0.05, cz], [X1 - X0 + 2 * WT, 0.1, Z1 - Z0 + 2 * WT], undefined, [1.2, 1.2]);
    for (let z = Z0 + 1.2; z < Z1; z += 1.2) b.box('col', '#c9b48a', [cx, CEIL - 0.012, z], [X1 - X0, 0.025, 0.05]);   // battens
    for (let x = X0 + 1.2; x < X1; x += 1.2) b.box('col', '#c9b48a', [x, CEIL - 0.012, cz], [0.05, 0.025, Z1 - Z0]);
    for (const x of [-2.4, 2.4]) { b.box('col', '#f8f8f4', [x, CEIL - 0.06, 0.2], [0.16, 0.06, 1.3]); b.box('col', '#ffffff', [x, CEIL - 0.095, 0.2], [0.08, 0.04, 1.2]); }   // tube lamps (off, daylight)
    // a wall with a wainscot band: a plaster box split at WAIN_H (vertical extents y0..y1)
    const wall = (p0: [number, number], p1: [number, number], y0: number, y1: number, alongX: boolean) => {
      const [a, c] = p0, [a2, c2] = p1, L = alongX ? a2 - a : c2 - c, mid: [number, number] = [(a + a2) / 2, (c + c2) / 2];
      const piece = (ya: number, yb: number, col: string) => { if (yb - ya < 0.005) return; b.box('plaster', col, [alongX ? mid[0] : mid[0], (ya + yb) / 2, alongX ? mid[1] : mid[1]], alongX ? [L, yb - ya, WT] : [WT, yb - ya, L], undefined, [1.5, 1.5]); };
      piece(y0, Math.min(y1, WAIN_H), WAIN); piece(Math.max(y0, WAIN_H), y1, WALL);
      if (y0 < WAIN_H && y1 > WAIN_H) b.box('col', TRIM, alongX ? [mid[0], WAIN_H, mid[1] + Math.sign(-mid[1] + cz) * 0.065] : [mid[0] + Math.sign(-mid[0] + cx) * 0.065, WAIN_H, mid[1]], alongX ? [L, 0.05, 0.02] : [0.02, 0.05, L]);
    };
    wall([W0, Z0 - WT / 2], [W1, Z0 - WT / 2], 0, CEIL, true); wall([W0, Z1 + WT / 2], [W1, Z1 + WT / 2], 0, CEIL, true);
    wall([X0 - WT / 2, Z0], [X0 - WT / 2, DOOR.z0], 0, CEIL, false); wall([X0 - WT / 2, DOOR.z1], [X0 - WT / 2, Z1], 0, CEIL, false); wall([X0 - WT / 2, DOOR.z0], [X0 - WT / 2, DOOR.z1], DOOR.h, CEIL, false);
    let z = Z0; for (const c of WINDOWS) { const a = c - WIN_W / 2, e = c + WIN_W / 2;
      wall([X1 + WT / 2, z], [X1 + WT / 2, a], 0, CEIL, false); wall([X1 + WT / 2, a], [X1 + WT / 2, e], 0, WIN_Y0, false); wall([X1 + WT / 2, a], [X1 + WT / 2, e], WIN_Y1, CEIL, false);
      // window frame (wooden, painted teal) with two open casements swung out
      b.box('col', TRIM, [X1 + 0.01, WIN_Y0 - 0.03, c], [WT + 0.08, 0.06, WIN_W + 0.1]); b.box('col', TRIM, [X1 + 0.01, WIN_Y1 + 0.03, c], [WT + 0.06, 0.06, WIN_W + 0.1]);
      for (const zz of [a, e]) b.box('col', TRIM, [X1 + 0.01, (WIN_Y0 + WIN_Y1) / 2, zz], [WT + 0.06, WIN_Y1 - WIN_Y0, 0.06]);
      b.box('col', TRIM, [X1 + 0.01, (WIN_Y0 + WIN_Y1) / 2, c], [0.05, WIN_Y1 - WIN_Y0, 0.04]);
      for (const s of [-1, 1]) b.box('col', '#cfe6ee', [X1 + WT + 0.22, (WIN_Y0 + WIN_Y1) / 2, c + s * (WIN_W / 2 + 0.02)], [0.5, WIN_Y1 - WIN_Y0 - 0.06, 0.03], [0, s * 0.5, 0]);
      z = e; }
    wall([X1 + WT / 2, z], [X1 + WT / 2, Z1], 0, CEIL, false);
    // door frame + the leaf standing open against the outside wall
    b.box('col', TRIM, [X0 + 0.01, DOOR.h + 0.04, (DOOR.z0 + DOOR.z1) / 2], [WT + 0.08, 0.08, DOOR.z1 - DOOR.z0 + 0.14]);
    for (const zz of [DOOR.z0, DOOR.z1]) b.box('col', TRIM, [X0 + 0.01, DOOR.h / 2, zz], [WT + 0.08, DOOR.h, 0.07]);
    b.box('wood', '#7a4a2a', [X0 - WT - 0.03, DOOR.h / 2, DOOR.z1 + 0.5], [0.05, DOOR.h - 0.04, 0.9], undefined, [1, 1]);
    b.box('col', '#c9c0b0', [X0 - 1.5, -0.02, (DOOR.z0 + DOOR.z1) / 2], [3, 0.04, 2.6]);   // corridor floor outside the door
    // whiteboard: aluminium frame, tray, markers
    const B = BOARD, bw = B.x1 - B.x0, bh = B.y1 - B.y0, bx = (B.x0 + B.x1) / 2, by = (B.y0 + B.y1) / 2;
    b.box('col', '#b8bcc4', [bx, by, Z0 + 0.03], [bw + 0.1, bh + 0.1, 0.05]); b.box('col', '#b8bcc4', [bx, B.y0 - 0.06, Z0 + 0.1], [bw, 0.03, 0.12]);
    for (const [k, col] of [[0, '#2f5fb0'], [1, '#c8202a'], [2, INK]] as [number, string][]) b.box('col', col, [B.x0 + 0.3 + k * 0.16, B.y0 - 0.035, Z0 + 0.12], [0.12, 0.025, 0.025]);
    // teacher's desk + chair, books, test sheets, a pencil cup
    const T = TDESK; b.box('wood', WOOD, [T.x, T.h - 0.025, T.z], [T.w, 0.05, T.d], undefined, [1, 1]);
    b.box('wood', WOOD2, [T.x, (T.h - 0.05) / 2, T.z - T.d / 2 + 0.03], [T.w - 0.04, T.h - 0.05, 0.04], undefined, [1, 1]);   // modesty panel (faces the class... the class side is +z)
    for (const sx of [-1, 1]) b.box('wood', WOOD2, [T.x + sx * (T.w / 2 - 0.03), (T.h - 0.05) / 2, T.z], [0.05, T.h - 0.05, T.d - 0.02], undefined, [1, 1]);
    b.box('col', '#2f6fb0', [T.x - 0.3, T.h + 0.03, T.z + 0.05], [0.28, 0.05, 0.2]); b.box('col', '#f2b234', [T.x - 0.3, T.h + 0.075, T.z + 0.04], [0.26, 0.04, 0.19]); b.box('col', '#c8432a', [T.x - 0.3, T.h + 0.11, T.z + 0.05], [0.25, 0.03, 0.18]);
    b.box('col', '#fbfaf4', [T.x + 0.12, T.h + 0.02, T.z + 0.02], [0.22, 0.03, 0.3]);   // the stack of test sheets
    b.add('col', CYL, '#3f9a8c', [T.x + 0.4, T.h + 0.06, T.z - 0.12], [0.04, 0.12, 0.04]); for (let k = 0; k < 3; k++) b.box('col', ['#f2b234', '#2f5fb0', '#c8202a'][k], [T.x + 0.39 + k * 0.01, T.h + 0.16, T.z - 0.12], [0.012, 0.1, 0.012]);
    // student double desks + benches (kid sized)
    for (const c of COLS) for (const r of ROWS) {
      b.box('wood', WOOD, [c, DESK.h - 0.02, r], [DESK.w, 0.04, DESK.d], undefined, [1, 1]);
      b.box('wood', WOOD2, [c, (DESK.h - 0.04) / 2, r - DESK.d / 2 + 0.02], [DESK.w - 0.03, DESK.h - 0.04, 0.03], undefined, [1, 1]);   // front panel (toward the board)
      for (const sx of [-1, 1]) b.box('wood', WOOD2, [c + sx * (DESK.w / 2 - 0.025), (DESK.h - 0.04) / 2, r], [0.04, DESK.h - 0.04, DESK.d - 0.02], undefined, [1, 1]);
      b.box('wood', WOOD2, [c, 0.2, r], [DESK.w - 0.06, 0.02, DESK.d - 0.05]);   // shelf under the top
      const bz = r + BENCH.dz; b.box('wood', WOOD, [c, BENCH.h - 0.015, bz], [BENCH.w, 0.03, BENCH.d], undefined, [1, 1]);
      for (const sx of [-1, 1]) b.box('wood', WOOD2, [c + sx * (BENCH.w / 2 - 0.04), (BENCH.h - 0.03) / 2, bz], [0.04, BENCH.h - 0.03, BENCH.d - 0.03]);
      // open exercise books on the top, one per kid (a few closed), a pencil case
      for (const sx of [-1, 1]) { if (rnd() < 0.85) b.box('col', '#f8f6ee', [c + sx * 0.24, DESK.h + 0.004, r + 0.03], [0.26, 0.008, 0.18]); else b.box('col', ['#2f6fb0', '#c8432a'][Math.floor(rnd() * 2)], [c + sx * 0.24, DESK.h + 0.008, r + 0.03], [0.16, 0.015, 0.21]); }
      if (rnd() < 0.7) b.box('col', ['#e86a8a', '#3f9a8c', '#f2b234'][Math.floor(rnd() * 3)], [c + (rnd() - 0.5) * 0.3, DESK.h + 0.02, r - 0.12], [0.18, 0.035, 0.06]);
    }
    // a bookshelf at the back + a broom in the corner
    b.box('wood', WOOD2, [-2.4, 0.5, Z1 - 0.2], [1.4, 1.0, 0.36], undefined, [1, 1]);
    for (let k = 0; k < 9; k++) b.box('col', ['#c8432a', '#2f6fb0', '#f2b234', '#3f9a8c', '#e86a8a'][k % 5], [-3.0 + k * 0.14, 0.84, Z1 - 0.2], [0.1, 0.26 + (k % 3) * 0.03, 0.26]);
    b.add('col', CYL, '#c8a060', [X1 - 0.25, 0.6, Z1 - 0.25], [0.015, 1.2, 0.015]); b.add('col', CONE, '#a8803a', [X1 - 0.25, 0.12, Z1 - 0.25], [0.12, 0.24, 0.12]);
    // ---- outside: school yard grass, the flagpole with merah-putih, trees, a far fence ----
    b.box('grass', '#7cbf5a', [X1 + 12, -0.05, cz], [24, 0.06, 40], undefined, [3, 3]);
    b.box('grass', '#7cbf5a', [X0 - 12, -0.05, cz], [24, 0.06, 40], undefined, [3, 3]);
    b.add('col', CYL, '#d8dbe0', [X1 + 6.5, 3.2, 0.4], [0.05, 6.4, 0.05]); b.box('col', '#c8c0b0', [X1 + 6.5, 0.1, 0.4], [0.9, 0.2, 0.9]);
    b.box('col', '#d8202a', [X1 + 6.5, 6.05, 1.0], [0.03, 0.42, 1.1]); b.box('col', '#fbfbf6', [X1 + 6.5, 5.63, 1.0], [0.03, 0.42, 1.1]);
    for (const [x, zz] of [[X1 + 4.5, -4.5], [X1 + 8.5, 4.2], [X1 + 10.5, -1.5]] as [number, number][]) mango(b, [x, 0, zz]);
    palm(b, [X1 + 9.0, 0, 8.0], 1.05); palm(b, [X0 - 5.0, 0, 6.0], 1.0); mango(b, [X0 - 6.5, 0, -2.0]);
    for (let zz = -10; zz <= 10; zz += 0.5) b.box('col', '#d8b870', [X1 + 14, 0.5, zz], [0.05, 1.0, 0.05]);
    b.box('col', '#e8d8b8', [X1 + 6, 1.3, -12], [16, 2.6, 6]); b.box('tile', '#b2502f', [X1 + 6, 2.9, -12], [16.4, 0.5, 6.6]);   // the next school building across the yard
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), wood: lookToon({map: paintWood(), vertexColors: true}), plaster: lookToon({map: paintPlaster(), vertexColors: true}),
      floor: lookToon({map: paintFloor(), vertexColors: true}), ceil: lookToon({map: paintCeiling(), vertexColors: true}), grass: lookToon({map: paintGrass(), vertexColors: true}), tile: lookToon({vertexColors: true}),
    };
    // daylight comes in: walls, ceiling and floor cast no shadows (the room reads as a bright morning interior)
    const list = meshes(b, MATS); for (const m of list) { const mm = (m as THREE.Mesh).material; if (mm === MATS.plaster || mm === MATS.ceil || mm === MATS.floor || mm === MATS.grass) m.castShadow = false; }
    return list;
  }, []);
  const B = BOARD, bw = B.x1 - B.x0, bh = B.y1 - B.y0;
  const sky = useMemo(() => new THREE.MeshBasicMaterial({map: skyTex(), side: THREE.BackSide, fog: false, toneMapped: false}), []);
  return <group>
    <Prims list={out} />
    <mesh geometry={PLANE} material={tm(boardTex(board[0], board[1]), `cicak-board-${board[0]}-${board[1]}`)} position={[(B.x0 + B.x1) / 2, (B.y0 + B.y1) / 2, B.z]} scale={[bw, bh, 1]} />
    <mesh geometry={PLANE} material={tm(signTex('kelas'), 'sign-kelas')} position={[X0 + WT / 2 + 0.012, 2.3, (DOOR.z0 + DOOR.z1) / 2]} rotation={[0, Math.PI / 2, 0]} scale={[0.6, 0.3, 1]} />
    <mesh geometry={PLANE} material={tm(signTex('tabel'), 'sign-tabel')} position={[X0 + WT / 2 + 0.015, 1.55, -1.2]} rotation={[0, Math.PI / 2, 0]} scale={[1.1, 0.55, 1]} />
    <mesh geometry={PLANE} material={tm(signTex('piket'), 'sign-piket')} position={[X0 + WT / 2 + 0.015, 1.55, 0.6]} rotation={[0, Math.PI / 2, 0]} scale={[0.9, 0.45, 1]} />
    <mesh geometry={PLANE} material={tm(signTex('kelas'), 'sign-kelas')} position={[1.85, 2.25, Z0 + 0.075]} scale={[0.56, 0.28, 1]} />
    <group position={[-2.7, 2.15, Z0 + 0.1]}><mesh geometry={CYL} material={cm('#2f5fb0')} position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[0.2, 0.03, 0.2]} />
      <mesh geometry={PLANE} material={tm(clockTex(), 'cicak-clock')} position={[0, 0, 0.0]} scale={[0.36, 0.36, 1]} /></group>
    <mesh geometry={SPH} material={sky} scale={[60, 60, 60]} position={[0, 0, 0]} layers={NOINK} />
  </group>;
};

// ---------------- the cicak ----------------
export type CicakP = {
  p: V3;                 // where its belly touches (on the surface) / its centre in the air
  surf: 'ceil' | 'wall' | 'floor' | 'free';   // ceil: upside down; wall: on the west wall (belly to -x... set by face); floor: on a desk / a head
  head: number;          // heading in the surface plane (rad); 0 = local +z
  walk?: number;         // gait phase (rad)
  spin?: V3;             // extra rotation while falling (tumble)
  squash?: number;       // 0..1 landing squash
  flail?: number;        // 0..1 legs out (falling)
  look?: number;         // head turn (rad)
  blink?: boolean; paper?: boolean; s?: number;
  wallNx?: number;       // wall normal x sign (+1 = the west wall, the gecko's back toward +x)
};
const CICAK = '#c8b07a', CICAK2 = '#a88a58', BELLY = '#efe2c0';
export const Cicak: React.FC<{c: CicakP}> = ({c}) => {
  const s = c.s ?? 1, ph = c.walk ?? 0, fl = c.flail ?? 0, sq = c.squash ?? 0, sp = c.spin ?? [0, 0, 0];
  const surfRot: V3 = c.surf === 'ceil' ? [0, 0, Math.PI] : c.surf === 'wall' ? [0, 0, -(c.wallNx ?? 1) * Math.PI / 2] : [0, 0, 0];
  const leg = (sx: number, sz: number, k: number) => { const a = Math.sin(ph + k) * 0.5 * (1 - fl), out = 0.5 + fl * 0.6;
    return <group key={sx + ':' + sz} position={[sx * 0.03, 0.012, sz]} rotation={[0, sx * (sz > 0 ? 0.5 : -0.5) + a * sx, sx * -out * 0.4]}>
      <mesh geometry={BOX} material={cm(CICAK2)} position={[sx * 0.03, 0, 0]} scale={[0.06, 0.012, 0.014]} castShadow />
      <mesh geometry={SPH} material={cm(CICAK)} position={[sx * 0.062, -0.004, 0]} scale={[0.013, 0.006, 0.016]} />
    </group>; };
  const tail = Array.from({length: 6}, (_, i) => { const u = i / 5, ang = Math.sin(ph * 0.5 + u * 2.5) * 0.25 + (c.paper ? 0.4 * u : 0); return {x: Math.sin(ang) * u * 0.11, z: -0.06 - u * 0.12, r: 0.02 * (1 - u * 0.75)}; });
  return <group position={c.p} scale={s}>
    <group rotation={surfRot}>
      <group rotation={[sp[0], c.head + sp[1], sp[2]]} scale={[1 + 0.4 * sq, 1 - 0.55 * sq, 1 + 0.25 * sq]}>
        <group position={[0, 0.018, 0]}>
          {/* body */}
          <mesh geometry={SPH} material={cm(CICAK)} position={[0, 0.01, 0]} scale={[0.034, 0.02, 0.07]} castShadow />
          <mesh geometry={SPH} material={cm(BELLY)} position={[0, 0.002, 0]} scale={[0.028, 0.012, 0.062]} />
          {[[-0.012, 0.024, 0.02], [0.014, 0.024, -0.01], [-0.006, 0.026, -0.035], [0.01, 0.025, 0.035]].map((q, i) => <mesh key={i} geometry={SPH} material={cm(CICAK2)} position={q as V3} scale={[0.008, 0.004, 0.009]} />)}
          {/* tail */}
          {tail.map((q, i) => <mesh key={'t' + i} geometry={SPH} material={cm(i % 2 ? CICAK2 : CICAK)} position={[q.x, 0.006, q.z]} scale={[q.r, q.r * 0.6, 0.035]} castShadow />)}
          {/* head with big eyes */}
          <group position={[0, 0.012, 0.075]} rotation={[0, c.look ?? 0, 0]}>
            <mesh geometry={SPH} material={cm(CICAK)} position={[0, 0, 0.012]} scale={[0.03, 0.019, 0.036]} castShadow />
            {[-1, 1].map((e) => <group key={e} position={[e * 0.022, 0.012, 0.012]}>
              <mesh geometry={SPH} material={cm('#fdf9f6')} scale={c.blink ? [0.014, 0.004, 0.014] : 0.0145} />
              {!c.blink && <mesh geometry={SPH} material={cm(INK)} position={[e * 0.004, 0.006, 0.006]} scale={0.0085} />}
              {!c.blink && <mesh geometry={SPH} material={cm('#ffffff')} position={[e * 0.002, 0.012, 0.01]} scale={0.003} />}
            </group>)}
            <mesh geometry={BOX} material={cm(INK)} position={[0, -0.004, 0.046]} scale={[0.026, 0.003, 0.004]} />
          </group>
          {leg(-1, 0.04, 0)}{leg(1, 0.04, Math.PI)}{leg(-1, -0.04, Math.PI)}{leg(1, -0.04, 0)}
          {/* the ending: a tiny test sheet and a pencil */}
          {c.paper && <group position={[0, 0.03, 0.13]} rotation={[-1.2, 0, 0]}>
            <mesh geometry={PLANE} material={tm(card('cicak-tinytest', 128, 160, (g, W, H) => { g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.font = `900 16px ${FONT}`; g.fillText('ULANGAN', 10, 22);
              for (let y = 40; y < H - 10; y += 16) g.fillRect(10, y, 80, 3); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(1, 1, W - 2, H - 2); }), 'cicak-tinytest')} scale={[0.09, 0.11, 1]} />
            <mesh geometry={CYL} material={cm('#f2b234')} position={[0.05, 0.0, 0.01]} rotation={[0, 0, 0.6]} scale={[0.005, 0.09, 0.005]} />
          </group>}
        </group>
      </group>
    </group>
  </group>;
};

// ---------------- Doni's room at night (semalam) ----------------
export const Kamar: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), K = KAMAR, cx = (K.x0 + K.x1) / 2, cz = (K.z0 + K.z1) / 2;
    b.box('plank', '#9a6a3e', [cx, K.h / 2, K.z0 - WT / 2], [K.x1 - K.x0 + 2 * WT, K.h, WT], undefined, [1.2, 1.2]);
    b.box('plank', '#8a5a32', [K.x0 - WT / 2, K.h / 2, cz], [WT, K.h, K.z1 - K.z0], undefined, [1.2, 1.2]); b.box('plank', '#8a5a32', [K.x1 + WT / 2, K.h / 2, cz], [WT, K.h, K.z1 - K.z0], undefined, [1.2, 1.2]);
    b.box('plank', '#6a4026', [cx, K.h + 0.05, cz], [K.x1 - K.x0 + 2 * WT, 0.1, K.z1 - K.z0 + WT], undefined, [1.2, 1.2]);
    b.box('col', '#b89a78', [cx, -0.02, cz], [K.x1 - K.x0 + 2 * WT, 0.04, K.z1 - K.z0 + WT]);
    b.box('col', '#c8432a', [KX, 0.005, KZ - 0.4], [1.6, 0.01, 1.2]);   // a woven mat (tikar), red
    // window frame on the back wall (left of the table)
    const wx = KX - 1.1; b.box('col', '#f4ead6', [wx, 1.45, K.z0 + 0.02], [0.95, 0.06, 0.05]); b.box('col', '#f4ead6', [wx, 2.15, K.z0 + 0.02], [0.95, 0.06, 0.05]);
    for (const x of [wx - 0.45, wx, wx + 0.45]) b.box('col', '#f4ead6', [x, 1.8, K.z0 + 0.02], [0.05, 0.7, 0.05]);
    // low table, stool, the desk lamp, a cup of pencils, a schoolbag
    const [tx, , tz] = K_TABLE; b.box('wood', '#b07a48', [tx, 0.34, tz], [0.9, 0.04, 0.44], undefined, [1, 1]);
    for (const [a, c] of [[-0.4, -0.18], [0.4, -0.18], [-0.4, 0.18], [0.4, 0.18]]) b.box('wood', '#8a5a32', [tx + a, 0.16, tz + c], [0.05, 0.32, 0.05]);
    b.box('wood', '#8a5a32', [K_SEAT[0], 0.08, K_SEAT[2]], [0.36, 0.16, 0.26]);   // stool (low, Doni sits on it)
    const [lx, ly, lz] = K_LAMP; b.add('col', CYL, '#2f6f73', [lx, ly + 0.01, lz], [0.07, 0.02, 0.07]); b.box('col', '#2f6f73', [lx, ly + 0.18, lz], [0.02, 0.34, 0.02]);
    b.add('col', CONE, '#2f6f73', [lx - 0.08, ly + 0.36, lz + 0.02], [0.09, 0.12, 0.09], [0, 0, 0.6]);
    b.add('col', CYL, '#c8432a', [tx - 0.34, 0.41, tz - 0.12], [0.035, 0.1, 0.035]);
    b.box('col', '#2f6fb0', [K.x1 - 0.5, 0.2, K.z0 + 0.4], [0.5, 0.4, 0.25]);
    return meshes(b, {col: lookToon({vertexColors: true}), wood: lookToon({map: paintWood(), vertexColors: true}), plank: lookToon({map: paintWood(), vertexColors: true})});
  }, []);
  const glow = useMemo(() => new THREE.MeshBasicMaterial({color: '#fff2b0', toneMapped: false, fog: false}), []);
  const night = useMemo(() => new THREE.MeshBasicMaterial({map: nightTex(), toneMapped: false, fog: false}), []);
  const [lx, ly, lz] = K_LAMP;
  return <group>
    <Prims list={out} />
    <mesh geometry={PLANE} material={night} position={[KX - 1.1, 1.8, KAMAR.z0 + 0.005]} scale={[0.9, 0.7, 1]} layers={NOINK} />
    <mesh geometry={SPH} material={glow} position={[lx - 0.11, ly + 0.31, lz + 0.03]} scale={0.035} layers={NOINK} />
    <mesh geometry={PLANE} material={tm(notebookTex(), 'cicak-notebook')} position={[K_TABLE[0] - 0.05, 0.365, K_TABLE[2] + 0.05]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.42, 0.26, 1]} />
  </group>;
};

/** the thumbnail title, drawn over frame 0 only */
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#2f6f73', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 122 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>KEJATUHAN</div>
    <div style={{fontSize: 158 * k, color: '#9fe07a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>CICAK</div>
    <div style={{fontSize: 128 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>BAKAL SIAL?</div>
  </div>;
};
void Card; void yawTo;
