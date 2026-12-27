// BANTAL kit (story-level, same language as engine/kits/kampung + 09_rezeki: flat toon solids with vertex colours, painted canvas, ink).
//   RuangTamu  - Udin's living room: tiled floor, green walls, box TV on a cabinet (screen: cartoon / sinetron / off), Nenek's armchair,
//                Udin's tall dingklik, a second chair, a low table with a kerupuk jar, tikar, window, open door to the teras, photos, clock
//   Bantal     - the white pillow with blue dots (on the dingklik / in Ibu's hands / on Nenek's armchair)
//   Remote     - the lost TV remote (hidden in the pillow; falls to the floor when Ibu shakes it)
//   Bentol     - the red round bump on Udin's shorts, drawn as a camera-facing card with "ouch" lines
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, banana} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {X0, X1, Z0, Z1, CEIL, WT, DOOR, WIN, CAB, TV, SCREEN, DINGKLIK, KURSI, KURSI2, MEJA, type V3} from './bantalData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };

const plankT = () => once('b-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('b-wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('b-tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? 'rgba(150,110,80,.18)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, 64, 64); }
  g.strokeStyle = 'rgba(80,50,30,.35)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const weaveT = () => once('b-weave', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? 'rgba(120,70,20,.28)' : 'rgba(255,240,200,.3)'; g.fillRect(x, y, 16, 16);
    g.strokeStyle = 'rgba(80,40,10,.35)'; g.lineWidth = 1.5; g.strokeRect(x + 1, y + 1, 14, 14); }
  return tex(c, true); });
const earthT = () => once('b-earth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,60' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  tile: lookToon({map: tileT(), vertexColors: true}), weave: lookToon({map: weaveT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true}),
  bamboo: lookToon({map: bambooT(), vertexColors: true})});

export type Tod = 'sore' | 'pagi' | 'akhir';
const SKY: Record<Tod, [string, string]> = {sore: ['#f7a85e', '#ffe0a8'], pagi: ['#8ccaf0', '#e6f4fb'], akhir: ['#161c44', '#3a3f7a']};

// ---------------- the room (static geometry) ----------------
function buildRoom() {
  const b = new Build(), t = WT, WALL = '#bfe0c4', cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  b.box('tile', '#efe2cc', [cx, -0.01, cz], [X1 - X0 + 0.3, 0.02, Z1 - Z0 + 0.3], undefined, [1.2, 1.2]);
  // back wall with the window gap
  const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
  bw(X0 - t, WIN.x0, 0, CEIL); bw(WIN.x1, X1 + t, 0, CEIL); bw(WIN.x0, WIN.x1, 0, WIN.y0); bw(WIN.x0, WIN.x1, WIN.y1, CEIL);
  b.box('wall', WALL, [cx, CEIL / 2, Z1 + t / 2], [X1 - X0 + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  b.box('wall', WALL, [X0 - t / 2, CEIL / 2, cz], [t, CEIL, Z1 - Z0], undefined, [1.5, 1.5]);
  // east wall with the doorway
  const ew = (z0: number, z1: number, y0: number, y1: number) => b.box('wall', WALL, [X1 + t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.5, 1.5]);
  ew(Z0, DOOR.z0, 0, CEIL); ew(DOOR.z1, Z1, 0, CEIL); ew(DOOR.z0, DOOR.z1, DOOR.h, CEIL);
  for (const z of [DOOR.z0 - 0.035, DOOR.z1 + 0.035]) b.box('col', '#7a4a2a', [X1 + t / 2, DOOR.h / 2, z], [t + 0.05, DOOR.h, 0.07]);
  b.box('col', '#7a4a2a', [X1 + t / 2, DOOR.h + 0.035, (DOOR.z0 + DOOR.z1) / 2], [t + 0.05, 0.07, DOOR.z1 - DOOR.z0 + 0.14]);
  b.box('wood', '#8a5a32', [X1 + t + 0.45, DOOR.h / 2, DOOR.z0 - 0.02], [0.9, DOOR.h - 0.04, 0.05], [0, 0, 0], [0.8, 0.8]);   // the door, swung open outward along the wall
  // skirting, a ceiling cornice line
  b.box('col', '#8fbf98', [cx, 0.06, Z0 + 0.015], [X1 - X0, 0.12, 0.03]); b.box('col', '#8fbf98', [X0 + 0.015, 0.06, cz], [0.03, 0.12, Z1 - Z0]);
  // window frame, sill, curtains
  const wx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0;
  for (const x of [WIN.x0 - 0.035, WIN.x1 + 0.035, wx]) b.box('col', '#7a4a2a', [x, (WIN.y0 + WIN.y1) / 2, Z0 - t / 2], [0.07, WIN.y1 - WIN.y0 + 0.14, t + 0.04]);
  b.box('col', '#7a4a2a', [wx, WIN.y1 + 0.035, Z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]); b.box('col', '#8a5a32', [wx, WIN.y0 - 0.03, Z0 + 0.06], [ww + 0.2, 0.05, 0.16]);
  for (const e of [-1, 1]) b.box('col', '#e8402a', [wx + e * (ww / 2 + 0.14), (WIN.y0 + WIN.y1) / 2 + 0.05, Z0 + 0.07], [0.22, WIN.y1 - WIN.y0 + 0.25, 0.02]);
  b.add('col', CYL, '#7a4a2a', [wx, WIN.y1 + 0.17, Z0 + 0.07], [0.012, ww + 0.7, 0.012], [0, 0, Math.PI / 2]);
  // TV cabinet + box TV (screen is a separate card)
  b.box('wood', '#9a6a3e', [CAB.x, CAB.h / 2, CAB.z], [CAB.w, CAB.h, CAB.d], undefined, [0.8, 0.8]);
  for (const e of [-1, 1]) b.box('col', '#6a3a22', [CAB.x + e * CAB.w / 4, CAB.h / 2, CAB.z + CAB.d / 2 + 0.008], [CAB.w / 2 - 0.06, CAB.h - 0.1, 0.012]);
  b.box('col', '#3a3a44', [TV.x, TV.y + TV.h / 2, TV.z], [TV.w, TV.h, TV.d]);
  b.box('col', '#2a2a32', [TV.x, TV.y + TV.h / 2, TV.z + TV.d / 2 + 0.004], [TV.w - 0.06, TV.h - 0.06, 0.008]);
  b.add('col', CYL, '#2a2a32', [TV.x - 0.12, TV.y + TV.h + 0.14, TV.z], [0.008, 0.3, 0.008], [0, 0, 0.5]); b.add('col', CYL, '#2a2a32', [TV.x + 0.12, TV.y + TV.h + 0.14, TV.z], [0.008, 0.3, 0.008], [0, 0, -0.5]);
  b.add('col', CYL, '#c8954a', [CAB.x + 0.52, CAB.h + 0.1, CAB.z], [0.06, 0.2, 0.06]);   // a little vase
  for (let i = 0; i < 3; i++) b.add('col', SPH, '#e8402a', [CAB.x + 0.52 + (i - 1) * 0.04, CAB.h + 0.24, CAB.z], [0.035, 0.035, 0.035]);
  // Udin's tall dingklik (4 legs + seat)
  { const D = DINGKLIK; b.box('wood', '#a8743e', [D.x, D.h - 0.025, D.z], [D.w, 0.05, D.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#8a5a32', [D.x + ex * (D.w / 2 - 0.04), (D.h - 0.05) / 2, D.z + ez * (D.d / 2 - 0.04)], [0.045, D.h - 0.05, 0.045]); }
  // wooden armchairs (seat, legs, back on the +z side, arms)
  for (const K of [KURSI, KURSI2]) { b.box('wood', '#7a4a2a', [K.x, K.h - 0.03, K.z], [K.w, 0.06, K.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [K.x + ex * (K.w / 2 - 0.04), (K.h - 0.06) / 2, K.z + ez * (K.d / 2 - 0.04)], [0.05, K.h - 0.06, 0.05]);
    b.box('wood', '#7a4a2a', [K.x, K.h + 0.3, K.z + K.d / 2 - 0.03], [K.w, 0.56, 0.05], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) b.box('wood', '#6a3a22', [K.x + ex * (K.w / 2 - 0.03), K.h + 0.2, K.z], [0.05, 0.05, K.d]);
    b.box('col', '#c8402a', [K.x, K.h + 0.01, K.z], [K.w - 0.12, 0.03, K.d - 0.12]); }   // a thin red seat mat (not a bantal)
  // low table + a jar of kerupuk + glasses
  { const M = MEJA; b.box('wood', '#8a5a32', [M.x, M.h - 0.03, M.z], [M.w, 0.06, M.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [M.x + ex * (M.w / 2 - 0.04), (M.h - 0.06) / 2, M.z + ez * (M.d / 2 - 0.04)], [0.045, M.h - 0.06, 0.045]);
    b.add('col', CYL, '#e6eef2', [M.x - 0.12, M.h + 0.11, M.z], [0.11, 0.22, 0.11]); b.add('col', CYL, '#d8302a', [M.x - 0.12, M.h + 0.235, M.z], [0.12, 0.03, 0.12]);
    for (let i = 0; i < 4; i++) b.add('col', SPH, '#f2d27a', [M.x - 0.12 + (i % 2 - 0.5) * 0.08, M.h + 0.09 + Math.floor(i / 2) * 0.07, M.z], [0.05, 0.03, 0.05]);
    b.add('col', CYL, '#f4f0e6', [M.x + 0.16, M.h + 0.06, M.z + 0.05], [0.035, 0.1, 0.035]); }
  // tikar on the floor, framed photos, a wall clock, a calendar
  b.box('weave', '#e0b870', [-0.3, 0.004, 0.7], [2.2, 0.008, 1.5], undefined, [0.5, 0.5]);
  for (const [x, w, h, c] of [[-0.75, 0.42, 0.34, '#bfe0f0'], [1.45, 0.32, 0.42, '#f2d27a']] as [number, number, number, string][]) {
    b.box('col', '#6a3a22', [x, 1.72, Z0 + 0.025], [w + 0.06, h + 0.06, 0.03]); b.box('col', c, [x, 1.72, Z0 + 0.045], [w, h, 0.01]); }
  b.add('col', CYL, '#f8f4ea', [X0 + 0.04, 2.0, 0.3], [0.17, 0.03, 0.17], [0, 0, Math.PI / 2]); b.add('col', CYL, '#6a3a22', [X0 + 0.03, 2.0, 0.3], [0.19, 0.02, 0.19], [0, 0, Math.PI / 2]);
  b.box('col', '#f8f4ea', [X0 + 0.04, 1.45, 1.9], [0.02, 0.5, 0.4]); b.box('col', '#c8302a', [X0 + 0.05, 1.63, 1.9], [0.01, 0.12, 0.4]);
  // a hanging ceiling lamp
  b.add('col', CYL, '#3a2a24', [0.2, CEIL - 0.25, 0.6], [0.008, 0.5, 0.008]); b.add('col', CYL, '#e8e0cc', [0.2, CEIL - 0.52, 0.6], [0.16, 0.1, 0.16]);
  // outside: yard ground, a bamboo fence, banana plants (seen through the door and window)
  b.box('earth', '#c9b08a', [X1 + 6, -0.02, 0.4], [12, 0.02, 14], undefined, [3, 3]); b.box('earth', '#b9a07a', [-0.4, -0.02, Z0 - 6], [9, 0.02, 12], undefined, [3, 3]);
  for (let i = 0; i < 34; i++) b.add('bamboo', CYL, '#d8b870', [X1 + 5.2, 0.45, -5 + i * 0.4], [0.035, 0.9, 0.035]);
  for (let i = 0; i < 24; i++) b.add('bamboo', CYL, '#d8b870', [-5 + i * 0.4, 0.45, Z0 - 4.2], [0.035, 0.9, 0.035]);
  banana(b, [X1 + 3.6, 0, -0.9]); banana(b, [-1.4, 0, Z0 - 2.6]); banana(b, [X1 + 4.3, 0, 4.4]);
  b.box('col', '#8a5a32', [X1 + 1.0, 0.05, (DOOR.z0 + DOOR.z1) / 2], [1.4, 0.1, 2.2]);   // the teras step
  return b;
}
let ROOM_M: THREE.Object3D[] | null = null;

// ---------------- TV screen ----------------
function screenTex(mode: 'kartun' | 'sinetron' | 'off', k: number) {
  return card(`b-tv:${mode}:${k}`, 320, 224, (g, W, H) => {
    if (mode === 'off') { g.fillStyle = '#2c3038'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.ellipse(90, 60, 70, 30, -0.4, 0, 7); g.fill(); return; }
    if (mode === 'kartun') {   // a bouncing yellow blob-hero chasing a red ball on a green hill (8 phases)
      g.fillStyle = '#6ec8f2'; g.fillRect(0, 0, W, H); g.fillStyle = '#5cb84a'; g.beginPath(); g.ellipse(W / 2, H + 40, W * 0.8, 110, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; for (const [x, y] of [[50, 40], [230, 30]]) { g.beginPath(); g.ellipse(x, y, 34, 14, 0, 0, 7); g.fill(); }
      const ph = k / 8 * Math.PI * 2, bx = 70 + (k / 8) * 160, by = 150 - Math.abs(Math.sin(ph * 2)) * 60;
      g.beginPath(); g.arc(bx + 70, by + 20, 16, 0, 7); g.fillStyle = '#e8402a'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.ellipse(bx, by, 30, 34 - Math.sin(ph * 2) * 6, 0, 0, 7); g.fillStyle = '#ffd23a'; g.fill(); g.stroke();
      g.fillStyle = INK; g.beginPath(); g.arc(bx + 8, by - 8, 5, 0, 7); g.arc(bx + 20, by - 8, 5, 0, 7); g.fill();
      g.beginPath(); g.arc(bx + 14, by + 6, 9, 0.1, Math.PI - 0.1); g.lineWidth = 4; g.stroke();
      return; }
    // sinetron: a dramatic close-up of a crying lady in a hijab, pink glow, tears (4 phases: zoom pulse)
    const z = 1 + (k % 4) * 0.04; g.fillStyle = '#7a2a5a'; g.fillRect(0, 0, W, H);
    const gr = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, 200); gr.addColorStop(0, '#ff9ad0'); gr.addColorStop(1, '#5a1a4a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.translate(W / 2, H / 2 + 20); g.scale(z, z);
    g.beginPath(); g.ellipse(0, 0, 70, 84, 0, 0, 7); g.fillStyle = '#3a8acb'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(0, 6, 46, 56, 0, 0, 7); g.fillStyle = '#e8b48a'; g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(-16, -2, 6, 8, 0, 0, 7); g.ellipse(16, -2, 6, 8, 0, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-26, -16); g.lineTo(-8, -12); g.moveTo(26, -16); g.lineTo(8, -12); g.stroke();
    g.beginPath(); g.arc(0, 34, 10, Math.PI + 0.3, -0.3); g.stroke();
    g.fillStyle = '#9fd8f0'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 18, 14 + (k % 4) * 6, 4, 8, 0, 0, 7); g.fill(); }
    g.restore();
    g.fillStyle = '#fff'; g.font = `900 18px ${FONT}`; g.textAlign = 'left'; g.fillText('TERSANJUNG', 10, 24);
  });
}
const scrOff = new THREE.MeshBasicMaterial({color: '#ffffff', toneMapped: false});

export const RuangTamu: React.FC<{tod: Tod; tv: 'kartun' | 'sinetron' | 'off'; f: number; lamp: boolean}> = ({tod, tv, f, lamp}) => {
  const mats = useMemo(() => MAT(), []);
  if (!ROOM_M) ROOM_M = meshes(buildRoom(), mats);
  const [top, bot] = SKY[tod];
  const sky = useMemo(() => {
    const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
    return new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.DoubleSide});
  }, [top, bot]);
  const k = tv === 'kartun' ? Math.floor(f / 3) % 8 : tv === 'sinetron' ? Math.floor(f / 6) % 4 : 0;
  scrOff.map = screenTex(tv, k); scrOff.needsUpdate = true;
  return <group>
    <Prims list={ROOM_M} />
    <mesh geometry={BOX} position={[(X0 + X1) / 2, CEIL + 0.05, (Z0 + Z1) / 2]} scale={[X1 - X0 + 0.3, 0.1, Z1 - Z0 + 0.3]} receiveShadow><meshToonMaterial color={'#f2ead8'} /></mesh>
    {/* the sky behind the window and the door */}
    <mesh geometry={PLANE} material={sky} position={[-0.4, 4, Z0 - 10]} scale={[40, 14, 1]} />
    <mesh geometry={PLANE} material={sky} position={[X1 + 12, 4, 0.4]} rotation={[0, -Math.PI / 2, 0]} scale={[40, 14, 1]} />
    <mesh geometry={PLANE} material={scrOff} position={SCREEN} scale={[TV.w - 0.1, TV.h - 0.1, 1]} layers={NOINK} />
    {tv !== 'off' && <pointLight position={[SCREEN[0], SCREEN[1], SCREEN[2] + 0.4]} intensity={tod === 'akhir' ? 2.5 : 1.2} distance={3.5} decay={1.6} color={tv === 'kartun' ? '#9fe0ff' : '#ff9ad0'} />}
    <mesh geometry={CYL} position={[0.2, CEIL - 0.6, 0.6]} scale={[0.09, 0.07, 0.09]}><meshBasicMaterial color={lamp ? '#fff0c0' : '#e8dcc0'} toneMapped={false} /></mesh>
    {lamp && <pointLight position={[0.2, CEIL - 0.75, 0.6]} intensity={9} distance={7} decay={1.4} color={'#ffd9a0'} />}
  </group>;
};

// ---------------- the bantal (soft white pillow with blue dots) ----------------
const dotT = () => once('b-dots', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let y = 16; y < 128; y += 32) for (let x = (y / 32) % 2 ? 0 : 16; x < 128; x += 32) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fillStyle = '#7fb0e0'; g.fill(); }
  return tex(c, true); });
let PILLOW_M: THREE.Material | null = null;
export const Bantal: React.FC<{p: V3; ry?: number; squash?: number}> = ({p, ry = 0, squash = 0}) => {
  if (!PILLOW_M) PILLOW_M = lookToon({map: dotT(), color: '#ffffff'});
  const h = 0.12 * (1 - 0.35 * squash);
  return <mesh geometry={SPH} material={PILLOW_M} position={[p[0], p[1] + h / 2, p[2]]} rotation={[0, ry, 0]} scale={[0.2 * (1 + 0.1 * squash), h / 2, 0.14 * (1 + 0.1 * squash)]} castShadow receiveShadow />;
};

// ---------------- the remote ----------------
let REM_M: THREE.Material | null = null;
export const Remote: React.FC<{p: V3; ry: number; rx?: number}> = ({p, ry, rx = 0}) => {
  if (!REM_M) REM_M = lookToon({color: '#2a2a30'});
  return <group position={p} rotation={[rx, ry, 0]}>
    <mesh geometry={BOX} material={REM_M} position={[0, 0.013, 0]} scale={[0.05, 0.026, 0.2]} castShadow />
    <mesh geometry={CYL} position={[0, 0.028, -0.07]} scale={[0.012, 0.006, 0.012]}><meshBasicMaterial color={'#e8402a'} toneMapped={false} /></mesh>
    {[-0.03, 0.0, 0.03, 0.06].map((z, i) => <mesh key={i} geometry={BOX} position={[0, 0.028, z]} scale={[0.03, 0.006, 0.012]}><meshBasicMaterial color={'#b8bcc8'} toneMapped={false} /></mesh>)}
  </group>;
};

// ---------------- the bentol (camera-facing card beside Udin's hip) ----------------
const bentolT = () => card('b-bentol', 256, 256, (g) => {
  g.beginPath(); g.arc(128, 140, 64, 0, 7); g.fillStyle = '#e8402a'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(108, 118, 16, 0, 7); g.fillStyle = 'rgba(255,255,255,.65)'; g.fill();
  g.lineWidth = 12; for (const a of [-2.4, -1.57, -0.74]) { g.beginPath(); g.moveTo(128 + Math.cos(a) * 82, 140 + Math.sin(a) * 82); g.lineTo(128 + Math.cos(a) * 118, 140 + Math.sin(a) * 118); g.stroke(); }
});
export const Bentol: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0) return null; const s = 0.16 * (k < 0.2 ? 1.3 * k / 0.2 : k < 0.35 ? 1.3 - (k - 0.2) / 0.15 * 0.3 : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={bentolT()} k={'b-bentol'} s={[s, s]} ro={4} /></group>;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 100 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN DUDUK</div>
    <div style={{fontSize: 108 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>DI ATAS BANTAL,</div>
    <div style={{fontSize: 140 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>NANTI BISULAN!</div>
  </div>;
};
void Z1;
