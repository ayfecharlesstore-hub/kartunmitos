// BIJI kit (story-level, same language as engine/kits/kampung + 09_rezeki: flat toon solids with vertex colours, painted canvas, dark ink).
//   Teras      - the house front (facade, open door with a curtain, window, tiled teras, posts, roof overhang, Mbah Uti's chair, a little
//                table with tea), the yard (mango tree, potted plants, bamboo fence with a gate), the painted day sky
//   Piring     - the big plate on the teras: half a watermelon and n slices (cards), the eaten rinds piled beside it
//   Cawan      - a little saucer with n seeds in it
//   Kamar      - a bedroom at ox (09_rezeki's room): one or two beds, nightstand + lamp, lemari, a night window (moon, stars, palms)
//   Selimut    - a blanket over a sitter's lap in bed
//   Tunas      - the myth: a watermelon vine sprouting from a belly (k 0..1 grows it), a little striped watermelon on it
//   DaunTelinga- leaves sprouting from both ears (Tole's fright)
//   Gelembung  - a thought bubble: half a watermelon and a pile of rinds ("setengah semangka")
//   Angka      - a counting number that pops ("1", "2", ...)
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {SkyDome} from '../09_rezeki/rezekiKit';
import {HOUSE, TERAS, DOOR, WIN, POSTS, ROOF, CHAIR, MEJA, MANGO, POTS, FENCE_Z, GATE, ROOM, BED, BED2, NIGHT, RWIN, type V3} from './bijiData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };

// ---------------- painted textures ----------------
const plankT = () => once('b-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('b-wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('b-tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? 'rgba(150,60,40,.22)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, 64, 64); }
  g.strokeStyle = 'rgba(80,50,30,.35)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const earthT = () => once('b-earth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,60' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,60,40,${0.22 * rnd()})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 0, 7); g.fill(); }
  return tex(c, true); });
const tilesT = () => once('b-rooftiles', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(90,30,20,.35)'; g.fillRect(0, y, 256, 4); for (let x = (y / 32) % 2 * 16; x < 256; x += 32) { g.fillStyle = 'rgba(90,30,20,.25)'; g.fillRect(x, y, 3, 32); } }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  tile: lookToon({map: tileT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true}),
  roof: lookToon({map: tilesT(), vertexColors: true})});
const HEMI = new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);

// ---------------- the teras and the yard ----------------
export const Teras: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), H = HOUSE, T = TERAS, WALL = '#f0e2b8';
    // ground: the yard (a bit below y 0: the engine has its own ground layer at 0)
    b.box('earth', '#cdb48c', [0, -0.012, 7], [30, 0.012, 16], undefined, [3, 3]);
    const rnd = R(7);
    for (let i = 0; i < 26; i++) { const x = -11 + rnd() * 22, z = 2.6 + rnd() * 10; if (Math.abs(x) < 1.6 && z < 7.5) continue;
      for (let k = 0; k < 5; k++) b.add('col', SPH, ['#5a9a3a', '#4a8a32', '#6aaa44'][k % 3], [x + (rnd() - 0.5) * 0.3, 0.02, z + (rnd() - 0.5) * 0.3], [0.1 + rnd() * 0.08, 0.07, 0.1 + rnd() * 0.08]); }
    // facade with the door and the window, side walls, plinth
    const fw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, -0.07], [x1 - x0, y1 - y0, 0.14], undefined, [1.5, 1.5]);
    fw(H.x0, WIN.x0, 0, H.h); fw(WIN.x1, DOOR.x0, 0, H.h); fw(DOOR.x1, H.x1, 0, H.h); fw(WIN.x0, WIN.x1, 0, WIN.y0); fw(WIN.x0, WIN.x1, WIN.y1, H.h); fw(DOOR.x0, DOOR.x1, DOOR.h, H.h);
    for (const x of [H.x0 + 0.07, H.x1 - 0.07]) b.box('wall', WALL, [x, H.h / 2, -H.depth / 2], [0.14, H.h, H.depth], undefined, [1.5, 1.5]);
    b.box('col', '#c89a5a', [0, T.h + 0.06, -0.005], [H.x1 - H.x0, 0.12, 0.15]);   // skirting above the teras floor
    // door: dark inside, the door leaf swung in, a curtain hanging at the top, a frame
    b.box('col', '#3a2a24', [(DOOR.x0 + DOOR.x1) / 2, DOOR.h / 2, -1.25], [DOOR.x1 - DOOR.x0 + 0.4, DOOR.h + 0.4, 0.1]);
    b.box('col', '#5a4434', [(DOOR.x0 + DOOR.x1) / 2, 0.0, -0.7], [DOOR.x1 - DOOR.x0, 0.01, 1.2]);
    b.box('wood', '#8a5a32', [DOOR.x0 + 0.05, DOOR.h / 2, -0.55], [0.05, DOOR.h - 0.06, 0.82], undefined, [0.8, 0.8]);
    b.box('col', '#e8604a', [(DOOR.x0 + DOOR.x1) / 2, DOOR.h - 0.32, -0.2], [DOOR.x1 - DOOR.x0 - 0.04, 0.56, 0.02]);
    for (const x of [DOOR.x0 - 0.04, DOOR.x1 + 0.04]) b.box('col', '#7a4a2a', [x, DOOR.h / 2, -0.02], [0.08, DOOR.h, 0.18]);
    b.box('col', '#7a4a2a', [(DOOR.x0 + DOOR.x1) / 2, DOOR.h + 0.04, -0.02], [DOOR.x1 - DOOR.x0 + 0.16, 0.08, 0.18]);
    // window: dark glass, frame, two open teal shutters, a sill
    const wx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0;
    b.box('col', '#3a3a44', [wx, (WIN.y0 + WIN.y1) / 2, -0.12], [ww, WIN.y1 - WIN.y0, 0.02]);
    b.box('col', '#7a4a2a', [wx, (WIN.y0 + WIN.y1) / 2, -0.06], [0.04, WIN.y1 - WIN.y0, 0.05]);
    for (const x of [WIN.x0 - 0.035, WIN.x1 + 0.035]) b.box('col', '#7a4a2a', [x, (WIN.y0 + WIN.y1) / 2, -0.02], [0.07, WIN.y1 - WIN.y0 + 0.14, 0.18]);
    b.box('col', '#7a4a2a', [wx, WIN.y1 + 0.035, -0.02], [ww + 0.14, 0.07, 0.18]); b.box('col', '#8a5a32', [wx, WIN.y0 - 0.03, 0.05], [ww + 0.2, 0.05, 0.2]);
    for (const e of [-1, 1]) b.box('wood', '#2f8a8a', [wx + e * (ww / 2 + 0.31), (WIN.y0 + WIN.y1) / 2, 0.04], [0.56, WIN.y1 - WIN.y0, 0.03], undefined, [0.6, 0.6]);
    // teras floor (red-and-cream tiles), its front edge, posts, the roof overhang with a fascia board and the tiled roof behind it
    b.box('tile', '#f4e6d0', [0, T.h / 2, T.z1 / 2 + 0.005], [T.x1 - T.x0, T.h, T.z1 - 0.01], undefined, [1.0, 1.0]);
    b.box('col', '#b07a4a', [0, T.h - 0.04, T.z1 + 0.005], [T.x1 - T.x0 + 0.02, 0.08, 0.02]);
    for (const [x, z] of POSTS) { b.box('wood', '#8a5a32', [x, (T.h + ROOF.y) / 2, z], [0.15, ROOF.y - T.h, 0.15], undefined, [0.6, 0.6]); b.box('col', '#e8dcc4', [x, T.h + 0.08, z], [0.22, 0.16, 0.22]); }
    b.box('wood', '#9a6a3e', [0, ROOF.y + 0.07, (ROOF.z1 - 0.3) / 2], [H.x1 - H.x0 + 0.6, 0.14, ROOF.z1 + 0.3], undefined, [1, 1]);
    b.box('col', '#f4ead6', [0, ROOF.y + 0.04, ROOF.z1 - 0.02], [H.x1 - H.x0 + 0.62, 0.22, 0.05]);
    { const a = Math.atan2(1.5, ROOF.z1 + H.depth), L = Math.hypot(1.5, ROOF.z1 + H.depth);
      b.box('roof', '#b2502f', [0, ROOF.y + 0.2 + 0.75, (ROOF.z1 - H.depth) / 2], [H.x1 - H.x0 + 0.8, 0.12, L], [-a, 0, 0], [1.5, 1.5]); }
    // Mbah Uti's wooden chair (facing +z), a little table with a teapot and a glass of tea
    { const C = CHAIR, s = C.seat;
      b.box('wood', '#8a5a32', [C.x, s - 0.03, C.z], [C.w, 0.06, C.d], undefined, [0.6, 0.6]);
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('col', '#6a3a22', [C.x + dx * (C.w / 2 - 0.03), (T.h + s) / 2, C.z + dz * (C.d / 2 - 0.03)], [0.05, s - T.h, 0.05]);
      for (const dx of [-1, 1]) b.box('col', '#6a3a22', [C.x + dx * (C.w / 2 - 0.03), (s + C.back) / 2, C.z - C.d / 2 + 0.03], [0.05, C.back - s, 0.05]);
      for (const y of [s + 0.2, s + 0.42, C.back - 0.04]) b.box('wood', '#8a5a32', [C.x, y, C.z - C.d / 2 + 0.03], [C.w, 0.07, 0.035], undefined, [0.6, 0.6]);
      for (const dx of [-1, 1]) b.box('wood', '#8a5a32', [C.x + dx * (C.w / 2 - 0.02), s + 0.2, C.z], [0.05, 0.04, C.d], undefined, [0.6, 0.6]); }
    { const M = MEJA; b.box('wood', '#9a6a3e', [M.x, M.h - 0.025, M.z], [M.w, 0.05, M.d], undefined, [0.6, 0.6]);
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('col', '#6a3a22', [M.x + dx * (M.w / 2 - 0.04), (T.h + M.h) / 2, M.z + dz * (M.d / 2 - 0.04)], [0.04, M.h - T.h, 0.04]);
      b.add('col', CYL, '#c87a2a', [M.x - 0.08, M.h + 0.05, M.z + 0.06], [0.035, 0.1, 0.035]); b.add('col', CYL, '#f8f0e0', [M.x + 0.1, M.h + 0.08, M.z - 0.05], [0.08, 0.15, 0.08]);
      b.add('col', SPH, '#f8f0e0', [M.x + 0.1, M.h + 0.16, M.z - 0.05], [0.05, 0.04, 0.05]); }
    // a doormat, a sandal pair at the teras edge, a hanging lamp
    b.box('col', '#c8a060', [(DOOR.x0 + DOOR.x1) / 2, T.h + 0.005, 0.35], [0.8, 0.01, 0.45]);
    for (const [x, c] of [[-1.7, '#2f6fb0'], [-1.5, '#2f6fb0'], [2.9, '#c8432a'], [3.08, '#c8432a']] as [number, string][]) b.box('col', c, [x, 0.012, T.z1 + 0.32], [0.1, 0.02, 0.24]);
    b.add('col', CYL, '#3a2a24', [-0.6, ROOF.y - 0.25, 0.9], [0.008, 0.5, 0.008]); b.add('col', SPH, '#fff4d0', [-0.6, ROOF.y - 0.52, 0.9], [0.07, 0.08, 0.07]);
    // potted plants on the teras corners
    for (const p of POTS) { b.add('col', CYL, '#b2502f', [p[0], p[1] + 0.17, p[2]], [0.17, 0.34, 0.17]); b.add('col', CYL, '#8a3a22', [p[0], p[1] + 0.34, p[2]], [0.19, 0.04, 0.19]);
      const r2 = R(Math.round(p[0] * 10 + 99)); for (let k = 0; k < 7; k++) b.add('col', SPH, ['#3f8a3a', '#2f7a32', '#5aa04a'][k % 3], [p[0] + (r2() - 0.5) * 0.3, p[1] + 0.5 + r2() * 0.25, p[2] + (r2() - 0.5) * 0.25], [0.13, 0.12, 0.13]);
      for (let k = 0; k < 4; k++) b.add('col', SPH, '#e8407a', [p[0] + (r2() - 0.5) * 0.3, p[1] + 0.6 + r2() * 0.2, p[2] + 0.1 + r2() * 0.08], [0.04, 0.04, 0.04]); }
    // the mango tree in the yard
    b.add('col', CYL, '#6a4a2e', [MANGO[0], 1.4, MANGO[2]], [0.2, 2.8, 0.2]);
    for (const [dx, dy, dz, r] of [[0, 3.2, 0, 1.4], [0.9, 2.8, 0.4, 1.0], [-0.9, 2.9, -0.3, 1.1], [0.2, 3.9, -0.2, 1.0], [-0.4, 2.6, 0.8, 0.9]]) b.add('col', SPH, ['#3a7a32', '#2f6a2a', '#4a8a3a'][Math.round(r * 10) % 3], [MANGO[0] + dx, dy, MANGO[2] + dz], [r, r * 0.85, r]);
    for (const [dx, dy, dz] of [[0.6, 2.3, 0.9], [-0.5, 2.2, 0.8], [0.9, 2.5, 0.2]]) b.add('col', SPH, '#9ab83a', [MANGO[0] + dx, dy, MANGO[2] + dz], [0.09, 0.12, 0.09]);
    // bamboo fence along the yard's south edge, a gate gap
    for (let x = -11; x <= 11; x += 0.4) { if (x > GATE[0] && x < GATE[1]) continue; b.add('bamboo', CYL, '#d8b870', [x, 0.5, FENCE_Z], [0.035, 1.0, 0.035]); }
    for (const y of [0.35, 0.8]) for (const [x0, x1] of [[-11, GATE[0]], [GATE[1], 11]]) b.box('bamboo', '#d8b870', [(x0 + x1) / 2, y, FENCE_Z + 0.04], [x1 - x0, 0.035, 0.035], undefined, [0.5, 0.5]);
    // neighbour houses beyond the fence (low, simple) and banana plants
    for (const [x, z, w, c] of [[-7, 12, 5, '#e8d8a8'], [0.5, 13, 6, '#cfe3c8'], [8, 12, 5, '#f2c8a0']] as [number, number, number, string][]) {
      b.box('wall', c, [x, 1.3, z], [w, 2.6, 3], undefined, [1.5, 1.5]); b.box('roof', '#a8482a', [x, 2.9, z], [w + 0.6, 0.12, 3.6], [0, 0, 0], [1.5, 1.5]); }
    for (const [x, z] of [[7.8, 6.3], [-8.5, 6.2], [9.5, 3.5]]) { b.add('col', CYL, '#7a8a3a', [x, 0.8, z], [0.08, 1.6, 0.08]);
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; b.box('col', '#5aa04a', [x + Math.cos(a) * 0.45, 1.65, z + Math.sin(a) * 0.45], [0.9, 0.03, 0.26], [0, -a, 0.35 * (k % 2 ? 1 : -1)]); } }
    return meshes(b, MAT());
  }, []);
  return <group><Prims list={out} /><SkyDome c={[0, 1.4, 2]} mood={0} /></group>;
};

// ---------------- the watermelon plate, rinds, the seed saucer ----------------
const sliceT = () => card('b-slice', 256, 200, (g, W, H) => {
  g.lineJoin = 'round'; const L = (x: number) => W * x, T = (y: number) => H * y;
  g.beginPath(); g.moveTo(L(0.06), T(0.12)); g.quadraticCurveTo(L(0.5), T(-0.02), L(0.94), T(0.12)); g.lineTo(L(0.5), T(0.94)); g.closePath();
  g.fillStyle = '#e8303a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(L(0.06), T(0.12)); g.quadraticCurveTo(L(0.5), T(-0.02), L(0.94), T(0.12)); g.lineWidth = 22; g.strokeStyle = '#3a8a3a'; g.stroke();
  g.beginPath(); g.moveTo(L(0.08), T(0.15)); g.quadraticCurveTo(L(0.5), T(0.03), L(0.92), T(0.15)); g.lineWidth = 7; g.strokeStyle = '#e8f4c8'; g.stroke();
  for (const [x, y] of [[0.32, 0.3], [0.5, 0.36], [0.68, 0.3], [0.42, 0.52], [0.58, 0.52], [0.5, 0.7]]) { g.beginPath(); g.ellipse(L(x), T(y), 6, 10, 0, 0, 7); g.fillStyle = '#1e1612'; g.fill(); }
});
const rindT = () => card('b-rind', 256, 120, (g, W, H) => {
  g.beginPath(); g.moveTo(W * 0.05, H * 0.3); g.quadraticCurveTo(W * 0.5, H * 1.1, W * 0.95, H * 0.3); g.quadraticCurveTo(W * 0.5, H * 0.7, W * 0.05, H * 0.3); g.closePath();
  g.fillStyle = '#3a8a3a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(W * 0.1, H * 0.32); g.quadraticCurveTo(W * 0.5, H * 0.66, W * 0.9, H * 0.32); g.lineWidth = 10; g.strokeStyle = '#f08a8a'; g.stroke();
});
const plateM = lookToon({color: '#f6f2ea'}), rimM = lookToon({color: '#3a7ab0'}), melonM = lookToon({color: '#3a8a3a'}), fleshM = lookToon({color: '#e8303a'}), stripeM = lookToon({color: '#24602a'});
const seedM = lookToon({color: '#1e1612'});
/** n slices standing on the plate (camera-facing cards), half a watermelon (if half), r rinds piled at the plate's left edge */
export const Piring: React.FC<{p: V3; n: number; r: number; half: boolean; cam: THREE.Vector3; tint?: string}> = ({p, n, r, half, cam, tint}) => {
  const y = yawTo(p, cam);
  return <group position={p}>
    <mesh geometry={CYL} material={rimM} position={[0, 0.012, 0]} scale={[0.4, 0.024, 0.32]} receiveShadow />
    <mesh geometry={CYL} material={plateM} position={[0, 0.026, 0]} scale={[0.37, 0.008, 0.29]} receiveShadow />
    {half && <group position={[-0.12, 0.03, -0.08]}>
      <mesh geometry={HEMI} material={melonM} rotation={[Math.PI, 0, 0]} position={[0, 0.17, 0]} scale={[0.17, 0.17, 0.17]} castShadow />
      <mesh geometry={CYL} material={fleshM} position={[0, 0.172, 0]} scale={[0.165, 0.008, 0.165]} />
      {[0, 1, 2, 3, 4, 5].map((k) => <mesh key={k} geometry={BOX} material={stripeM} position={[Math.cos(k) * 0.165, 0.09, Math.sin(k) * 0.165]} rotation={[0, -k, 0]} scale={[0.012, 0.15, 0.03]} />)}
    </group>}
    {Array.from({length: n}, (_, i) => { const x = 0.06 + (i % 3) * 0.1 - 0.05, z = 0.06 - Math.floor(i / 3) * 0.08;
      return <group key={i} position={[x, 0.11, z]} rotation={[0, y, (i % 2 ? 1 : -1) * 0.12]}><Card t={sliceT()} k={'b-slice'} s={[0.26, 0.2]} tint={tint} /></group>; })}
    {Array.from({length: r}, (_, i) => <group key={'r' + i} position={[-0.42 - (i % 2) * 0.05, 0.03 + i * 0.022, 0.1 - (i % 3) * 0.04]} rotation={[0, y, (i % 2 ? 0.2 : -0.15)]}><Card t={rindT()} k={'b-rind'} s={[0.2, 0.094]} tint={tint} /></group>)}
  </group>;
};
export const Cawan: React.FC<{p: V3; n: number}> = ({p, n}) => <group position={p}>
  <mesh geometry={CYL} material={plateM} position={[0, 0.012, 0]} scale={[0.11, 0.024, 0.11]} receiveShadow />
  {Array.from({length: n}, (_, i) => { const a = i * 2.4, r = 0.02 + (i % 4) * 0.018; return <mesh key={i} geometry={SPH} material={seedM} position={[Math.cos(a) * r, 0.03 + (i > 8 ? 0.008 : 0), Math.sin(a) * r]} rotation={[0, a, 0]} scale={[0.009, 0.005, 0.014]} />; })}
</group>;
/** a seed falling from a fingertip into the saucer (k 0..1) */
export const BijiJatuh: React.FC<{a: V3; b: V3; k: number}> = ({a, b, k}) => k <= 0 || k >= 1 ? null
  : <mesh geometry={SPH} material={seedM} position={[a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k * k, a[2] + (b[2] - a[2]) * k]} scale={[0.012, 0.018, 0.012]} />;

// ---------------- the bedrooms ----------------
const nightT = () => once('b-night', () => { const c = cv(512, 256), g = c.getContext('2d')!, rnd = R(5);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0e1638'); gr.addColorStop(1, '#2a3a6a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,230,${0.4 + rnd() * 0.6})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 170, 0.8 + rnd() * 1.6, 0, 7); g.fill(); }
  g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(330, 70, 26, 0, 7); g.fill(); g.fillStyle = '#0e1638'; g.beginPath(); g.arc(342, 62, 24, 0, 7); g.fill();
  g.fillStyle = '#0a0f24'; for (let i = 0; i < 8; i++) { const x = i * 70 + rnd() * 30, h = 30 + rnd() * 30; g.beginPath(); g.moveTo(x - 40, 256); g.lineTo(x - 30, 256 - h); g.lineTo(x, 256 - h - 16); g.lineTo(x + 30, 256 - h); g.lineTo(x + 40, 256); g.fill(); }
  for (const x of [90, 420]) { g.strokeStyle = '#0a0f24'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 256); g.quadraticCurveTo(x + 8, 160, x + 4, 110); g.stroke();
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; g.lineWidth = 8; g.beginPath(); g.moveTo(x + 4, 110); g.quadraticCurveTo(x + 4 + Math.cos(a) * 30, 96, x + 4 + Math.cos(a) * 52, 116 + Math.abs(Math.sin(a)) * 10); g.stroke(); } }
  return tex(c); });
const nightM = new THREE.MeshBasicMaterial({map: undefined, toneMapped: false, fog: false});
const ceilM = lookToon({color: '#efe6d4'});
/** a bedroom at ox: kind 'anak' = Tole and Rina's (two beds, blue walls, a poster, a ball), 'uti' = Mbah Uti's (one bed, cream walls, photo, radio) */
export const Kamar: React.FC<{ox: number; kind: 'anak' | 'uti'; lamp: boolean}> = ({ox, kind, lamp}) => {
  const out = useMemo(() => {
    const b = new Build(), Rm = ROOM, t = 0.12, WALL = kind === 'anak' ? '#b8d8ec' : '#f0e2c0', X = (x: number) => ox + x, cx = X((Rm.x0 + Rm.x1) / 2), cz = (Rm.z0 + Rm.z1) / 2;
    b.box('wood', kind === 'anak' ? '#c8a070' : '#b88a5a', [cx, -0.012, cz], [Rm.x1 - Rm.x0 + 0.3, 0.012, Rm.z1 - Rm.z0 + 0.3], undefined, [1.2, 1.2]);
    const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [X((x0 + x1) / 2), (y0 + y1) / 2, Rm.z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
    bw(Rm.x0 - t, RWIN.x0, 0, Rm.h); bw(RWIN.x1, Rm.x1 + t, 0, Rm.h); bw(RWIN.x0, RWIN.x1, 0, RWIN.y0); bw(RWIN.x0, RWIN.x1, RWIN.y1, Rm.h);
    b.box('wall', WALL, [X(Rm.x0 - t / 2), Rm.h / 2, cz], [t, Rm.h, Rm.z1 - Rm.z0], undefined, [1.5, 1.5]); b.box('wall', WALL, [X(Rm.x1 + t / 2), Rm.h / 2, cz], [t, Rm.h, Rm.z1 - Rm.z0], undefined, [1.5, 1.5]);
    b.box('col', kind === 'anak' ? '#8ab0cc' : '#c8a878', [cx, 0.06, Rm.z0 + 0.02], [Rm.x1 - Rm.x0, 0.12, 0.03]);
    const wx = X((RWIN.x0 + RWIN.x1) / 2), ww = RWIN.x1 - RWIN.x0;
    for (const x of [X(RWIN.x0) - 0.035, X(RWIN.x1) + 0.035]) b.box('col', '#7a4a2a', [x, (RWIN.y0 + RWIN.y1) / 2, Rm.z0 - t / 2], [0.07, RWIN.y1 - RWIN.y0 + 0.14, t + 0.04]);
    b.box('col', '#7a4a2a', [wx, RWIN.y1 + 0.035, Rm.z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]); b.box('col', '#7a4a2a', [wx, RWIN.y0 - 0.035, Rm.z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]);
    b.box('col', '#7a4a2a', [wx, (RWIN.y0 + RWIN.y1) / 2, Rm.z0 - t / 2], [0.04, RWIN.y1 - RWIN.y0, 0.05]);
    for (const e of [-1, 1]) b.box('col', kind === 'anak' ? '#f2c234' : '#c86a6a', [wx + e * (ww / 2 + 0.14), (RWIN.y0 + RWIN.y1) / 2 + 0.05, Rm.z0 + 0.06], [0.2, RWIN.y1 - RWIN.y0 + 0.25, 0.02]);
    b.add('col', CYL, '#7a4a2a', [wx, RWIN.y1 + 0.17, Rm.z0 + 0.06], [0.012, ww + 0.7, 0.012], [0, 0, Math.PI / 2]);
    const bed = (B: typeof BED, sheet: string, pil: string) => { const bx = X((B.x0 + B.x1) / 2), bz = (B.z0 + B.z1) / 2;
      b.box('wood', '#8a5a32', [bx, 0.16, bz], [B.x1 - B.x0, 0.24, B.z1 - B.z0], undefined, [1, 1]);
      b.box('col', sheet, [bx, 0.36, bz], [B.x1 - B.x0 - 0.06, 0.18, B.z1 - B.z0 - 0.04]);
      b.box('wood', '#7a4a2a', [bx, 0.5, B.z0 + 0.03], [B.x1 - B.x0 + 0.06, 0.9, 0.06], undefined, [1, 1]);
      b.add('col', SPH, pil, [bx, 0.56, B.z0 + 0.2], [0.3, 0.1, 0.12]);
      for (const x of [X(B.x0) + 0.03, X(B.x1) - 0.03]) b.box('col', '#6a3a22', [x, 0.05, B.z1 - 0.04], [0.06, 0.1, 0.06]); };
    if (kind === 'anak') { bed(BED, '#f4f0f4', '#f4f0e6'); bed(BED2, '#fbeef4', '#f8d8e4'); } else bed(BED, '#f4ead6', '#f4f0e6');
    const nx = X((NIGHT.x0 + NIGHT.x1) / 2), nz = (NIGHT.z0 + NIGHT.z1) / 2;
    b.box('wood', '#a8743e', [nx, NIGHT.h / 2, nz], [NIGHT.x1 - NIGHT.x0, NIGHT.h, NIGHT.z1 - NIGHT.z0], undefined, [0.8, 0.8]);
    b.box('col', '#6a3a22', [nx, NIGHT.h * 0.55, NIGHT.z1 + 0.005], [0.16, 0.03, 0.01]);
    b.add('col', CYL, '#6a4a2a', [nx - 0.12, NIGHT.h + 0.02, nz - 0.08], [0.05, 0.04, 0.05]); b.add('col', CYL, '#3a2a24', [nx - 0.12, NIGHT.h + 0.14, nz - 0.08], [0.01, 0.22, 0.01]);
    // lemari, a woven mat, wall pictures
    b.box('wood', '#9a6a3e', [X(-1.7), 0.9, 1.9], [0.6, 1.8, 0.6], undefined, [0.8, 0.8]); b.box('col', '#5a3a22', [X(-1.39), 0.9, 1.9], [0.01, 1.6, 0.02]);
    b.box('col', kind === 'anak' ? '#e0b870' : '#c8804a', [X(0.5), 0.004, 1.2], [1.4, 0.008, 1.0]);
    if (kind === 'anak') {
      b.box('col', '#f8f4ea', [X(-1.6), 1.6, Rm.z0 + 0.07], [0.5, 0.66, 0.02]); b.box('col', '#f2c234', [X(-1.6), 1.72, Rm.z0 + 0.085], [0.36, 0.26, 0.01]); b.box('col', '#2f8ad0', [X(-1.6), 1.42, Rm.z0 + 0.085], [0.4, 0.14, 0.01]);
      b.add('col', SPH, '#e8402a', [X(-0.2), 0.11, 1.4], [0.11, 0.11, 0.11]); b.add('col', SPH, '#f4f0e6', [X(-0.2), 0.15, 1.45], [0.06, 0.05, 0.06]);
      b.box('col', '#2f6a9a', [X(2.12), 1.2, 0.9], [0.04, 0.36, 0.3]);   // a school bag on a hook
    } else {
      b.box('col', '#7a4a2a', [X(-1.6), 1.6, Rm.z0 + 0.07], [0.5, 0.6, 0.02]); b.box('col', '#d8c8a0', [X(-1.6), 1.6, Rm.z0 + 0.085], [0.42, 0.52, 0.01]);
      b.add('col', SPH, '#8a6a4a', [X(-1.66), 1.66, Rm.z0 + 0.092], [0.07, 0.09, 0.005]); b.add('col', SPH, '#8a6a4a', [X(-1.5), 1.64, Rm.z0 + 0.092], [0.07, 0.09, 0.005]);
      b.box('col', '#2f6a4a', [X(2.12), 1.2, 0.6], [0.02, 0.9, 0.55]); b.box('col', '#e8c878', [X(2.11), 1.2, 0.6], [0.01, 0.8, 0.45]);   // a prayer mat on the wall
      b.box('col', '#5a3a22', [X(0.68), NIGHT.h + 0.08, -1.24], [0.18, 0.16, 0.1]);   // an old radio
    }
    return meshes(b, MAT());
  }, [ox, kind]);
  const ceil = useMemo(() => { const m = new THREE.Mesh(BOX, ceilM); m.position.set(ox + (ROOM.x0 + ROOM.x1) / 2, ROOM.h + 0.06, (ROOM.z0 + ROOM.z1) / 2); m.scale.set(ROOM.x1 - ROOM.x0 + 0.3, 0.1, ROOM.z1 - ROOM.z0 + 0.3); return m; }, [ox]);
  if (!nightM.map) { nightM.map = nightT(); nightM.needsUpdate = true; }
  const nx = ox + (NIGHT.x0 + NIGHT.x1) / 2 - 0.12, nz = (NIGHT.z0 + NIGHT.z1) / 2 - 0.08;
  return <group>
    <Prims list={out} /><primitive object={ceil} />
    <mesh material={nightM} position={[ox + (RWIN.x0 + RWIN.x1) / 2, 1.6, ROOM.z0 - 0.9]} scale={[4.4, 2.2, 1]}><planeGeometry args={[1, 1]} /></mesh>
    <mesh geometry={CYL} position={[nx, NIGHT.h + 0.29, nz]} scale={[0.09, 0.12, 0.09]}><meshBasicMaterial color={lamp ? '#ffe2a0' : '#e8d8b8'} toneMapped={false} /></mesh>
    {lamp && <pointLight position={[nx, NIGHT.h + 0.45, nz + 0.25]} intensity={3.2} distance={4.5} decay={1.5} color={'#ffcf8a'} />}
  </group>;
};
/** a blanket over a sitter's lap: from just in front of the hips to the foot of the bed */
export const Selimut: React.FC<{p: V3; x0: number; x1: number; z1: number; col: string; col2: string}> = ({p, x0, x1, z1, col, col2}) => {
  const m = useMemo(() => lookToon({color: col}), [col]), m2 = useMemo(() => lookToon({color: col2}), [col2]);
  const z0 = p[2] + 0.12, top = 0.55;
  return <group>
    <mesh geometry={BOX} material={m} position={[(x0 + x1) / 2, (0.44 + top) / 2, (z0 + z1) / 2 + 0.02]} scale={[x1 - x0 + 0.04, top - 0.44, z1 - z0]} castShadow receiveShadow />
    <mesh geometry={BOX} material={m2} position={[(x0 + x1) / 2, top - 0.03, z0 + 0.04]} scale={[x1 - x0 + 0.06, 0.07, 0.1]} />
  </group>;
};

// ---------------- the myth's vine, leaves from the ears, the thought bubble, the counting numbers ----------------
const tunasT = () => card('b-tunas', 256, 384, (g, W, H) => {
  g.lineJoin = 'round'; g.lineCap = 'round';
  const stem = () => { g.beginPath(); g.moveTo(W * 0.5, H); g.bezierCurveTo(W * 0.3, H * 0.75, W * 0.75, H * 0.6, W * 0.5, H * 0.38); g.bezierCurveTo(W * 0.32, H * 0.22, W * 0.55, H * 0.1, W * 0.62, H * 0.16); };
  stem(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); stem(); g.lineWidth = 12; g.strokeStyle = '#4aa03a'; g.stroke();
  const leaf = (x: number, y: number, a: number, s: number) => { g.save(); g.translate(W * x, H * y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, -s * 0.45, s, 0); g.quadraticCurveTo(s * 0.5, s * 0.45, 0, 0);
    g.fillStyle = '#5ab83a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(s * 0.1, 0); g.lineTo(s * 0.85, 0); g.lineWidth = 3; g.strokeStyle = '#2f7a2a'; g.stroke(); g.restore(); };
  leaf(0.47, 0.7, -2.6, 90); leaf(0.55, 0.55, -0.5, 96); leaf(0.48, 0.36, -2.4, 80);
  g.beginPath(); g.moveTo(W * 0.62, H * 0.16); g.bezierCurveTo(W * 0.8, H * 0.1, W * 0.85, H * 0.22, W * 0.74, H * 0.24); g.lineWidth = 5; g.strokeStyle = '#2f7a2a'; g.stroke();
  g.save(); g.translate(W * 0.7, H * 0.33); g.beginPath(); g.ellipse(0, 0, 38, 30, 0.2, 0, 7); g.fillStyle = '#3a8a3a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (const k of [-20, 0, 20]) { g.beginPath(); g.moveTo(k * 0.9, -26); g.quadraticCurveTo(k * 1.3, 0, k * 0.9, 26); g.lineWidth = 6; g.strokeStyle = '#1e5a24'; g.stroke(); } g.restore();
});
/** the vine out of a belly: base = the belly point; it stands in front of the body toward the camera and grows with k */
export const Tunas: React.FC<{base: V3; k: number; cam: THREE.Vector3; s?: number; tint?: string}> = ({base, k, cam, s = 0.36, tint}) => {
  if (k <= 0.01) return null; const y = yawTo(base, cam), sc = s * Math.min(1, k * 1.15), fwd = 0.14, side = 0.09;
  return <group position={[base[0] + Math.sin(y) * fwd + Math.cos(y) * side, base[1], base[2] + Math.cos(y) * fwd - Math.sin(y) * side]} rotation={[0, y, Math.sin(k * 9) * 0.04]}>
    <Card t={tunasT()} k={'b-tunas'} p={[0, sc * 0.75, 0]} s={[sc, sc * 1.5]} tint={tint} ro={3} />
  </group>;
};
const daunT = () => card('b-daun', 256, 160, (g, W, H) => {
  g.lineJoin = 'round'; g.beginPath(); g.moveTo(W * 0.04, H * 0.5); g.lineTo(W * 0.3, H * 0.5); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#4aa03a'; g.stroke();
  for (const [x, y, a, s] of [[0.3, 0.5, -0.5, 120], [0.3, 0.5, 0.45, 110], [0.32, 0.5, 0, 150]] as [number, number, number, number][]) { g.save(); g.translate(W * x, H * y); g.rotate(a);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, -s * 0.32, s, 0); g.quadraticCurveTo(s * 0.5, s * 0.32, 0, 0); g.fillStyle = '#5ab83a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); }
});
/** leaves from both ears: head = the head centre; w = half the head width; k grows them */
export const DaunTelinga: React.FC<{head: V3; w: number; k: number; f: number; cam: THREE.Vector3}> = ({head, w, k, f, cam}) => {
  if (k <= 0.01) return null; const y = yawTo(head, cam), s = 0.34 * Math.min(1, k * 1.2), wig = Math.sin(f * 0.5) * 0.08;
  return <group position={head} rotation={[0, y, 0]}>
    <group position={[w, -0.02, 0.12]} rotation={[0, 0, 0.35 + wig]}><Card t={daunT()} k={'b-daun'} p={[s * 0.5, 0, 0]} s={[s, s * 0.625]} ro={3} /></group>
    <group position={[-w, -0.02, 0.12]} rotation={[0, Math.PI, 0.35 - wig]}><Card t={daunT()} k={'b-daun'} p={[s * 0.5, 0, 0]} s={[s, s * 0.625]} ro={3} /></group>
  </group>;
};
const bubbleT = () => card('b-bubble', 384, 320, (g, W, H) => {
  g.lineJoin = 'round';
  for (const [x, y, r] of [[0.12, 0.92, 14], [0.22, 0.8, 22]] as [number, number, number][]) { g.beginPath(); g.arc(W * x, H * y, r, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = W * 0.58 + Math.cos(a) * W * 0.36, y = H * 0.4 + Math.sin(a) * H * 0.3; g.moveTo(x + 44, y); g.arc(x, y, 44, 0, 7); }
  g.fillStyle = '#ffffff'; g.fill(); g.beginPath(); g.ellipse(W * 0.58, H * 0.4, W * 0.36, H * 0.3, 0, 0, 7); g.fill();
  g.save(); g.globalCompositeOperation = 'destination-over'; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = W * 0.58 + Math.cos(a) * W * 0.36, y = H * 0.4 + Math.sin(a) * H * 0.3; g.moveTo(x + 50, y); g.arc(x, y, 50, 0, 7); }
  g.fillStyle = INK; g.fill(); g.restore();
  // half a watermelon, empty (scooped), and a pile of rinds
  g.save(); g.translate(W * 0.48, H * 0.44); g.beginPath(); g.arc(0, 0, 62, 0, Math.PI); g.closePath(); g.fillStyle = '#3a8a3a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(0, 0, 62, 14, 0, 0, 7); g.fillStyle = '#f0b0a0'; g.fill(); g.stroke(); g.restore();
  for (const [x, y, a] of [[0.72, 0.58, -0.2], [0.78, 0.5, 0.15], [0.7, 0.44, -0.1]] as [number, number, number][]) { g.save(); g.translate(W * x, H * y); g.rotate(a);
    g.beginPath(); g.moveTo(-34, -6); g.quadraticCurveTo(0, 26, 34, -6); g.quadraticCurveTo(0, 8, -34, -6); g.closePath(); g.fillStyle = '#3a8a3a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); }
});
export const Gelembung: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0.01) return null; const sc = 0.62 * (k < 0.2 ? k / 0.2 * 1.1 : k < 0.3 ? 1.1 - (k - 0.2) : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={bubbleT()} k={'b-bubble'} s={[sc * 1.2, sc]} ro={4} /></group>;
};
const angkaT = (n: string) => card('b-angka' + n, 160, 160, (g, W) => {
  g.font = `900 120px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 22; g.strokeStyle = INK; g.strokeText(n, W / 2, W / 2 + 6); g.fillStyle = '#ffe066'; g.fillText(n, W / 2, W / 2 + 6);
});
/** a number that pops (k 0..1 over its life: pops in, floats up a little, fades by shrinking at the end) */
export const Angka: React.FC<{p: V3; n: string; k: number; cam: THREE.Vector3}> = ({p, n, k, cam}) => {
  if (k <= 0 || k >= 1) return null; const sc = 0.16 * (k < 0.12 ? 1.3 * k / 0.12 : k < 0.22 ? 1.3 - (k - 0.12) * 3 : k > 0.85 ? (1 - k) / 0.15 : 1);
  return <group position={[p[0], p[1] + 0.12 * k, p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={angkaT(n)} k={'b-angka' + n} s={[sc, sc]} ro={4} /></group>;
};

export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#3a8a3a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 92 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENELAN</div>
    <div style={{fontSize: 112 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>BIJI BUAH,</div>
    <div style={{fontSize: 92 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>NANTI TUMBUH</div>
    <div style={{fontSize: 92 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>DI PERUT!</div>
  </div>;
};
