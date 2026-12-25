// REZEKI kit (story-level, same language as engine/kits/kampung + 07_pintu: flat toon solids with vertex colours, painted canvas, dark ink).
//   Jalu       - Si Jalu, the neighbour's rooster (camera-facing card from the 05_ayam rooster + new poses: peck, walk, flap; a klepon in the beak)
//   YardExtras - the bamboo balai (teras bench) in front of Rina's house + the neighbour's chicken coop
//   Tray       - the round tray of kue (3D) set down on the balai: klepon count drops when Jalu pecks
//   Kamar      - Rina's bedroom: bed, blanket (lap / chin / over the head), window with a ledge outside, nightstand, three alarm clocks, lemari
//   Pasar      - the pasar subuh: Rina's lapak with her kue (stock 0..1), neighbour stalls, awnings, hanging bulbs with warm lights
//   SkyDome    - painted seamless dawn/day sky with kampung roofs and palms on the horizon (kamar outside + pasar), tinted by the mood
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {BALAI, KANDANG, ROOM, BED, WIN, LEDGE, NIGHT, CLOCKS, KX, LAPAK, STALLS, PX, PZ, RINA_BED, type V3} from './rezekiData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };

// ---------------- painted textures ----------------
const plankT = () => once('plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const weaveT = () => once('weave', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? 'rgba(120,70,20,.28)' : 'rgba(255,240,200,.3)'; g.fillRect(x, y, 16, 16);
    g.strokeStyle = 'rgba(80,40,10,.35)'; g.lineWidth = 1.5; g.strokeRect(x + 1, y + 1, 14, 14); }
  return tex(c, true); });
const tarpT = (a: string, b: string) => once('tarp' + a + b, () => { const c = cv(128, 128), g = c.getContext('2d')!;
  for (let x = 0; x < 128; x += 32) { g.fillStyle = a; g.fillRect(x, 0, 16, 128); g.fillStyle = b; g.fillRect(x + 16, 0, 16, 128); }
  g.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < 128; y += 8) g.fillRect(0, y, 128, 1);
  return tex(c, true); });
const earthT = () => once('earth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,60' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,60,40,${0.22 * rnd()})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? 'rgba(150,110,80,.16)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, 64, 64); }
  g.strokeStyle = 'rgba(80,50,30,.35)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  weave: lookToon({map: weaveT(), vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true}),
  tile: lookToon({map: tileT(), vertexColors: true}), tarpO: lookToon({map: tarpT('#f08a24', '#f8efe0'), vertexColors: true}), tarpB: lookToon({map: tarpT('#2f6fb0', '#f4f0e6'), vertexColors: true}),
  tarpG: lookToon({map: tarpT('#3f9a5a', '#f4efe0'), vertexColors: true}), tarpR: lookToon({map: tarpT('#c8302a', '#f8efe0'), vertexColors: true})});

// ---------------- Si Jalu ----------------
export type JaluPose = 'idle' | 'crow' | 'peck' | 'proud' | 'walk' | 'flap' | 'sly';
function jaluTex(pose: JaluPose, blink: boolean, step: number, klepon: boolean) {
  return card(`jalu:${pose}:${blink}:${step}:${klepon}`, 512, 512, (g) => {
    g.lineJoin = 'round'; g.lineCap = 'round';
    const lw = 9, ink = () => { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
    const up = pose === 'crow' ? 1 : pose === 'proud' || pose === 'sly' ? 0.5 : 0, peck = pose === 'peck' ? 1 : 0;
    // legs (walking: one forward, one back)
    const legs: [number, number][] = pose === 'walk' ? (step ? [[214, -26], [280, 22]] : [[226, 18], [262, -20]]) : pose === 'flap' ? [[236, 10], [262, 14]] : [[230, 0], [268, 0]];
    for (const [x, d] of legs) { const fx = x - 4 + d; g.beginPath(); g.moveTo(x, 380); g.lineTo(fx, pose === 'flap' ? 436 : 450); g.lineTo(fx - 22, (pose === 'flap' ? 436 : 450) + 12); g.moveTo(fx, pose === 'flap' ? 436 : 450); g.lineTo(fx + 20, (pose === 'flap' ? 436 : 450) + 12);
      g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#f2b234'; g.stroke(); }
    // tail: dark green sickles
    for (const [a, l, c] of [[-2.5, 150, '#1f4a3a'], [-2.2, 165, '#2a2a3a'], [-1.9, 140, '#1f4a3a'], [-2.8, 120, '#3a5a2a']] as [number, number, string][]) {
      g.beginPath(); g.moveTo(170, 300 - peck * 20); g.quadraticCurveTo(170 + Math.cos(a) * l * 0.6, 300 - peck * 30 + Math.sin(a) * l * 1.1, 170 + Math.cos(a + 0.5) * l, 300 - peck * 30 + Math.sin(a + 0.5) * l * 0.4 + 30);
      g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 22; g.strokeStyle = c; g.stroke(); }
    // body (tips forward when pecking)
    const bx = 250, by = 320, bw = up > 0 ? 118 : 108, bh = 84, rot = -0.15 - 0.25 * up + 0.35 * peck;
    g.beginPath(); g.ellipse(bx, by, bw, bh, rot, 0, 7); g.fillStyle = '#c8562a'; g.fill(); ink();
    g.beginPath(); g.ellipse(bx + 20, by + 30, bw * 0.75, bh * 0.45, rot + 0.05, 0, Math.PI); g.fillStyle = 'rgba(120,40,20,.35)'; g.fill();
    // wing (raised when flapping)
    if (pose === 'flap') { g.beginPath(); g.ellipse(bx - 20, by - 70, 50, 95, -0.9, 0, 7); g.fillStyle = '#9a3a20'; g.fill(); ink();
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(bx - 40 - i * 18, by - 20); g.lineTo(bx - 70 - i * 18, by - 120 + i * 10); g.lineWidth = 4; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke(); } }
    else { g.beginPath(); g.ellipse(bx - 5, by + 5, 62, 40, -0.2 - (pose === 'crow' ? 0.5 : 0) + 0.3 * peck, 0, 7); g.fillStyle = '#9a3a20'; g.fill(); ink();
      for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(bx - 40 + i * 22, by + 10); g.lineTo(bx - 20 + i * 22, by + 38); g.lineWidth = 4; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke(); } }
    // neck + head (thrown back when crowing, down at the ground when pecking)
    const hx = peck ? 392 : 335 + 10 * up, hy = peck ? 392 : 220 - 55 * up;
    g.beginPath(); g.moveTo(bx + 50, by - 50 + peck * 30); g.quadraticCurveTo(hx - 10 - peck * 40, hy + 70 - peck * 120, hx - 25, hy + 20 - peck * 40); g.lineTo(hx + 25 - peck * 50, hy + 25 - peck * 50); g.quadraticCurveTo(bx + 110, by - 20 + peck * 50, bx + 90, by - 10 + peck * 40); g.closePath();
    g.fillStyle = '#e8a040'; g.fill(); ink();
    g.save(); g.translate(hx, hy); g.rotate(-0.55 * up + 1.0 * peck + (pose === 'sly' ? 0.12 : 0));
    g.beginPath(); g.moveTo(-30, -28); for (let i = 0; i < 4; i++) { g.quadraticCurveTo(-30 + i * 16 + 8, -70 + (i % 2) * 6, -22 + i * 16 + 8, -32); } g.closePath(); g.fillStyle = '#e02a2a'; g.fill(); ink();
    g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fillStyle = '#e8a040'; g.fill(); ink();
    g.beginPath(); g.ellipse(26, 42, 12, 20, 0.2, 0, 7); g.fillStyle = '#e02a2a'; g.fill(); ink();
    const open = up > 0.9;
    g.beginPath(); g.moveTo(32, -10); g.lineTo(72, open ? -22 : 2); g.lineTo(34, 6); g.closePath(); g.fillStyle = '#f2b234'; g.fill(); ink();
    if (open) { g.beginPath(); g.moveTo(34, 8); g.lineTo(70, 26); g.lineTo(32, 18); g.closePath(); g.fillStyle = '#f2b234'; g.fill(); ink(); g.beginPath(); g.moveTo(40, 4); g.lineTo(62, 4); g.lineWidth = 6; g.strokeStyle = '#7a1a1a'; g.stroke(); }
    if (klepon) { g.beginPath(); g.arc(80, 6, 19, 0, 7); g.fillStyle = '#5cb84a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(74, 0, 5, 0, 7); g.fillStyle = '#f4f0e6'; g.fill(); }
    // eye: a sly half-lid for 'sly', closed on a blink
    if (blink) { g.beginPath(); g.arc(8, -6, 11, 0.1, Math.PI - 0.1); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    else { g.beginPath(); g.arc(8, -8, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(12, -8, 6, 0, 7); g.fillStyle = INK; g.fill();
      if (pose === 'sly') { g.beginPath(); g.moveTo(-8, -16); g.lineTo(24, -12); g.lineTo(24, -22); g.lineTo(-8, -24); g.closePath(); g.fillStyle = '#e8a040'; g.fill(); g.beginPath(); g.moveTo(-8, -16); g.lineTo(24, -12); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); } }
    g.restore();
    if (pose === 'crow') { g.strokeStyle = INK; g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(hx + 40, hy - 70, 40 + i * 26, -0.9, 0.1); g.stroke(); } }
  });
}
export type JaluP = {p: V3; dir: [number, number]; pose: JaluPose; klepon?: boolean; s?: number; hop?: number};
/** dir: the world xz direction he faces; the card turns to the camera and flips so he faces that way on screen */
export const Jalu: React.FC<{j: JaluP; f: number; cam: THREE.Vector3; tint?: string}> = ({j, f, cam, tint}) => {
  const s = j.s ?? 0.5, blink = (j.pose === 'idle' || j.pose === 'proud') && f % 70 < 4, step = j.pose === 'walk' ? Math.floor(f / 3) % 2 : 0;
  const p: V3 = [j.p[0], j.p[1] + s * 0.42 + (j.hop ?? 0), j.p[2]], yaw = yawTo(p, cam), dir = j.dir[0] * Math.cos(yaw) - j.dir[1] * Math.sin(yaw) >= 0 ? 1 : -1;
  const k = `jalu${j.pose}${blink}${step}${!!j.klepon}`;
  return <group position={p} rotation={[0, yaw, 0]}><group scale={[dir, 1, 1]}><Card t={jaluTex(j.pose, blink, step, !!j.klepon)} k={k} s={[s, s]} tint={tint} ro={2} /></group></group>;
};

// ---------------- yard: balai + coop ----------------
export const YardExtras: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), B = BALAI, cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2;
    // balai: slatted bamboo top on four legs + a low rail at the back
    for (let i = 0; i < 9; i++) b.add('bamboo', CYL, '#e0c078', [cx, B.h - 0.025, B.z0 + 0.035 + i * (B.z1 - B.z0 - 0.07) / 8], [0.034, B.x1 - B.x0, 0.034], [0, 0, Math.PI / 2]);
    for (const x of [B.x0 + 0.06, B.x1 - 0.06]) { b.add('bamboo', CYL, '#c8a060', [x, B.h - 0.06, cz], [0.04, B.z1 - B.z0, 0.04], [Math.PI / 2, 0, 0]);
      for (const z of [B.z0 + 0.05, B.z1 - 0.05]) b.add('bamboo', CYL, '#b8904a', [x, (B.h - 0.06) / 2, z], [0.035, B.h - 0.06, 0.035]); }
    // coop: planked box on short legs, zinc roof, a wire-mesh front with a little door
    const K = KANDANG, kx = (K.x0 + K.x1) / 2, kz = (K.z0 + K.z1) / 2;
    b.box('wood', '#a8743e', [kx, 0.45, kz], [K.x1 - K.x0, 0.7, K.z1 - K.z0], undefined, [1, 1]);
    for (const x of [K.x0 + 0.06, K.x1 - 0.06]) for (const z of [K.z0 + 0.06, K.z1 - 0.06]) b.box('col', '#6a4a2a', [x, 0.05, z], [0.07, 0.1, 0.07]);
    b.box('col', '#b4bcc0', [kx, K.h + 0.04, kz], [K.x1 - K.x0 + 0.24, 0.04, K.z1 - K.z0 + 0.24], [0.12, 0, 0]);
    b.box('col', '#3a2a24', [kx + 0.18, 0.4, K.z1 + 0.012], [0.32, 0.4, 0.02]);   // dark doorway
    b.box('col', '#c9b48a', [kx - 0.22, 0.5, K.z1 + 0.02], [0.4, 0.04, 0.02]);   // nameplate rail
    // feed tray and a water bowl in front of the coop
    b.add('col', CYL, '#c8302a', [kx - 0.35, 0.03, K.z1 + 0.35], [0.12, 0.06, 0.12]); b.add('col', CYL, '#2f6fb0', [kx + 0.45, 0.03, K.z1 + 0.3], [0.1, 0.06, 0.1]);
    return meshes(b, MAT());
  }, []);
  return <Prims list={out} />;
};

// ---------------- the tray of kue (3D) ----------------
const KUE_C = {klepon: '#5cb84a', lapisA: '#c8402a', lapisB: '#f4e6c8', cucur: '#8a4a22'};
/** n: klepon left (of 5); on the balai or on a table */
export const Tray: React.FC<{p: V3; n: number; lapis?: number; cucur?: number}> = ({p, n, lapis = 3, cucur = 3}) => {
  const out = useMemo(() => {
    const b = new Build();
    b.add('weave', CYL, '#d8a85a', [0, 0.015, 0], [0.26, 0.03, 0.26]); b.add('col', CYL, '#9a6a32', [0, 0.035, 0], [0.265, 0.012, 0.265]);
    b.add('col', CYL, '#f4f0e6', [0, 0.034, 0], [0.235, 0.004, 0.235]);   // banana-leaf paper
    const kp: [number, number][] = [[-0.12, 0.08], [-0.05, 0.1], [0.02, 0.11], [-0.09, 0.15], [-0.02, 0.16]].slice(0, n) as [number, number][];
    for (const [x, z] of kp) { b.add('col', SPH, KUE_C.klepon, [x, 0.065, z], [0.032, 0.03, 0.032]); b.add('col', SPH, '#f4f0e6', [x - 0.008, 0.088, z + 0.012], [0.008, 0.006, 0.008]); }
    for (let i = 0; i < lapis; i++) for (let k = 0; k < 4; k++) b.box('col', k % 2 ? KUE_C.lapisB : KUE_C.lapisA, [0.07 + i * 0.065, 0.045 + k * 0.014, -0.04], [0.055, 0.014, 0.05]);
    for (let i = 0; i < cucur; i++) b.add('col', CYL, KUE_C.cucur, [-0.13 + i * 0.075, 0.048, -0.1], [0.034, 0.022, 0.034]);
    return meshes(b, MAT(), false);
  }, [n, lapis, cucur]);
  return <group position={p}><Prims list={out} /></group>;
};
/** a small plate with one klepon (the ending: Si Jalu's share) */
export const Plate: React.FC<{p: V3; n: number}> = ({p, n}) => {
  const out = useMemo(() => { const b = new Build(); b.add('col', CYL, '#f4f0e6', [0, 0.01, 0], [0.11, 0.02, 0.11]); b.add('col', CYL, '#2f6fb0', [0, 0.021, 0], [0.112, 0.003, 0.112]);
    for (let i = 0; i < n; i++) b.add('col', SPH, KUE_C.klepon, [-0.03 + i * 0.06, 0.045, 0], [0.032, 0.03, 0.032]);
    return meshes(b, MAT(), false); }, [n]);
  return <group position={p}><Prims list={out} /></group>;
};

// ---------------- sky dome (kamar outside + pasar) ----------------
const skyT = () => once('sky', () => { const W = 2048, H = 512, c = cv(W, H), g = c.getContext('2d')!, rnd = R(97);
  const v = g.createLinearGradient(0, 0, 0, H * 0.5); v.addColorStop(0, '#5aa0e8'); v.addColorStop(0.7, '#a8d4f4'); v.addColorStop(1, '#fbe8c4'); g.fillStyle = v; g.fillRect(0, 0, W, H * 0.5);
  g.fillStyle = '#7a9a5a'; g.fillRect(0, H * 0.5, W, H * 0.5);
  const at = (x: number, d: (x: number) => void) => { d(x - W); d(x); d(x + W); };
  for (let i = 0; i < 9; i++) { const x = rnd() * W, y = 40 + rnd() * 120, s = 0.6 + rnd() * 0.8; at(x, (xx) => { g.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(xx + k * 30 * s, y - (k % 2) * 12 * s, 40 * s, 18 * s, 0, 0, 7); g.fill(); } }); }
  // far hills, then kampung roofs and palms on the horizon
  g.fillStyle = '#8fb0a0'; for (let x = -100; x < W + 100; x += 160) at(x, (xx) => { g.beginPath(); g.ellipse(xx, H * 0.5, 140, 34, 0, Math.PI, 0); g.fill(); });
  for (let i = 0; i < 26; i++) { const x = i * (W / 26) + rnd() * 30, w = 40 + rnd() * 40, h = 16 + rnd() * 14, col = ['#b2502f', '#9a4a2a', '#8a4a2a', '#c86a3a'][i % 4];
    at(x, (xx) => { g.fillStyle = '#e8dcc4'; g.fillRect(xx - w / 2, H * 0.5 - h, w, h); g.fillStyle = col; g.beginPath(); g.moveTo(xx - w / 2 - 6, H * 0.5 - h); g.lineTo(xx, H * 0.5 - h - 18); g.lineTo(xx + w / 2 + 6, H * 0.5 - h); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(36,23,38,.5)'; g.lineWidth = 2; g.stroke(); }); }
  for (let i = 0; i < 14; i++) { const x = rnd() * W, h = 50 + rnd() * 40; at(x, (xx) => { g.strokeStyle = '#4a3a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(xx, H * 0.5); g.quadraticCurveTo(xx + 6, H * 0.5 - h / 2, xx + 2, H * 0.5 - h); g.stroke();
    g.strokeStyle = '#2f6a3a'; g.lineWidth = 6; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; g.beginPath(); g.moveTo(xx + 2, H * 0.5 - h); g.quadraticCurveTo(xx + 2 + Math.cos(a) * 18, H * 0.5 - h - 12, xx + 2 + Math.cos(a) * 30, H * 0.5 - h + 8 + Math.abs(Math.sin(a)) * 6); g.stroke(); } }); }
  return tex(c); });
const DOME = new THREE.SphereGeometry(42, 48, 24);
const domeMat = new Map<number, THREE.MeshBasicMaterial>();
/** mood 0 = day, 1 = deep blue dawn; the dome is centred on the camera's place, horizon at about eye level */
export const SkyDome: React.FC<{c: V3; mood: number}> = ({c, mood}) => {
  const q = Math.round(mood * 20); let m = domeMat.get(q);
  if (!m) { m = new THREE.MeshBasicMaterial({map: skyT(), side: THREE.BackSide, fog: false, toneMapped: false, color: new THREE.Color('#ffffff').lerp(new THREE.Color('#2a3a7a'), q / 20 * 0.9)}); domeMat.set(q, m); }
  return <mesh geometry={DOME} material={m} position={[c[0], c[1] - 2.0, c[2]]} layers={NOINK} />;
};
const sunT = () => card('rezeki-sun', 256, 256, (g, W) => { const r = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); r.addColorStop(0, 'rgba(255,250,220,1)'); r.addColorStop(0.18, 'rgba(255,236,170,1)'); r.addColorStop(0.24, 'rgba(255,200,120,.6)'); r.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = r; g.fillRect(0, 0, W, W); });
export const Sun: React.FC<{p: V3; s: number; cam: THREE.Vector3}> = ({p, s, cam}) => <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={sunT()} k={'rezeki-sun'} s={[s, s]} add /></group>;

// ---------------- kamar ----------------
const ceilMat = lookToon({color: '#efe6d4'});
/** dawn: the set's own materials take a blue cast with the mood (the light rig alone leaves a white room bright at subuh) */
const DAWN = new THREE.Color('#7380bd'), _tc = new THREE.Color();
export const dawnCol = (base: string, mood: number, k: number) => _tc.set(base).multiply(new THREE.Color('#ffffff').lerp(DAWN, Math.max(0, Math.min(1, mood * k))));
const tintList = (list: any[], mood: number, k: number) => { const c = dawnCol('#ffffff', mood, k).clone(); for (const o of list) { const m = o?.material; if (m && m.color) m.color.copy(c); } };
export const Kamar: React.FC<{mood: number; lamp: boolean}> = ({mood, lamp}) => {
  const out = useMemo(() => {
    const b = new Build(), Rm = ROOM, t = 0.12, WALL = '#cfe3c8', cx = (Rm.x0 + Rm.x1) / 2, cz = (Rm.z0 + Rm.z1) / 2;
    b.box('tile', '#e8d6b8', [cx, -0.01, cz], [Rm.x1 - Rm.x0 + 0.3, 0.02, Rm.z1 - Rm.z0 + 0.3], undefined, [1.2, 1.2]);
    const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Rm.z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
    bw(Rm.x0 - t, WIN.x0, 0, Rm.h); bw(WIN.x1, Rm.x1 + t, 0, Rm.h); bw(WIN.x0, WIN.x1, 0, WIN.y0); bw(WIN.x0, WIN.x1, WIN.y1, Rm.h);
    b.box('wall', WALL, [Rm.x0 - t / 2, Rm.h / 2, cz], [t, Rm.h, Rm.z1 - Rm.z0], undefined, [1.5, 1.5]); b.box('wall', WALL, [Rm.x1 + t / 2, Rm.h / 2, cz], [t, Rm.h, Rm.z1 - Rm.z0], undefined, [1.5, 1.5]);
    b.box('col', '#a8c8a0', [cx, 0.06, Rm.z0 + 0.02], [Rm.x1 - Rm.x0, 0.12, 0.03]);   // skirting
    // window frame, sill, ledge outside, open shutters outside, curtains inside
    const wx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0;
    for (const x of [WIN.x0 - 0.035, WIN.x1 + 0.035]) b.box('col', '#7a4a2a', [x, (WIN.y0 + WIN.y1) / 2, Rm.z0 - t / 2], [0.07, WIN.y1 - WIN.y0 + 0.14, t + 0.04]);
    b.box('col', '#7a4a2a', [wx, WIN.y1 + 0.035, Rm.z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]);
    b.box('col', '#8a5a32', [wx, WIN.y0 - 0.03, Rm.z0 - 0.13], [ww + 0.2, 0.05, 0.42]);   // sill through the wall = the ledge outside
    for (const e of [-1, 1]) b.box('wood', '#2f7a8a', [wx + e * (ww / 2 + 0.3), (WIN.y0 + WIN.y1) / 2, Rm.z0 - t - 0.03], [0.55, WIN.y1 - WIN.y0, 0.03], undefined, [0.6, 0.6]);
    for (const e of [-1, 1]) b.box('col', '#f2b234', [wx + e * (ww / 2 + 0.14), (WIN.y0 + WIN.y1) / 2 + 0.05, Rm.z0 + 0.06], [0.2, WIN.y1 - WIN.y0 + 0.25, 0.02]);
    b.add('col', CYL, '#7a4a2a', [wx, WIN.y1 + 0.17, Rm.z0 + 0.06], [0.012, ww + 0.7, 0.012], [0, 0, Math.PI / 2]);
    // bed: wooden frame, mattress, pillow, headboard
    const bx = (BED.x0 + BED.x1) / 2, bz = (BED.z0 + BED.z1) / 2;
    b.box('wood', '#8a5a32', [bx, 0.16, bz], [BED.x1 - BED.x0, 0.24, BED.z1 - BED.z0], undefined, [1, 1]);
    b.box('col', '#f4f0f4', [bx, 0.36, bz], [BED.x1 - BED.x0 - 0.06, 0.18, BED.z1 - BED.z0 - 0.04]);
    b.box('wood', '#7a4a2a', [bx, 0.5, BED.z0 + 0.03], [BED.x1 - BED.x0 + 0.06, 0.9, 0.06], undefined, [1, 1]);
    b.add('col', SPH, '#f4f0e6', [RINA_BED[0], 0.56, BED.z0 + 0.2], [0.3, 0.1, 0.12]);
    for (const x of [BED.x0 + 0.03, BED.x1 - 0.03]) b.box('col', '#6a3a22', [x, 0.05, BED.z1 - 0.04], [0.06, 0.1, 0.06]);
    // nightstand
    const nx = (NIGHT.x0 + NIGHT.x1) / 2, nz = (NIGHT.z0 + NIGHT.z1) / 2;
    b.box('wood', '#a8743e', [nx, NIGHT.h / 2, nz], [NIGHT.x1 - NIGHT.x0, NIGHT.h, NIGHT.z1 - NIGHT.z0], undefined, [0.8, 0.8]);
    b.box('col', '#6a3a22', [nx, NIGHT.h * 0.55, NIGHT.z1 + 0.005], [0.16, 0.03, 0.01]);
    // lamp on the nightstand (shade + base) - placed at its back left corner, clear of the clocks
    b.add('col', CYL, '#6a4a2a', [80.33, NIGHT.h + 0.02, -1.44], [0.05, 0.04, 0.05]); b.add('col', CYL, '#3a2a24', [80.33, NIGHT.h + 0.14, -1.44], [0.01, 0.22, 0.01]);
    // lemari (wardrobe), a woven mat, a framed photo and a calendar on the walls, kue tins on a shelf
    b.box('wood', '#9a6a3e', [78.3, 0.9, 1.9], [0.6, 1.8, 0.6], undefined, [0.8, 0.8]); b.box('col', '#5a3a22', [78.61, 0.9, 1.9], [0.01, 1.6, 0.02]);
    b.box('weave', '#e0b870', [80.6, 0.004, 0.9], [1.4, 0.008, 1.0], undefined, [0.5, 0.5]);
    b.box('col', '#7a4a2a', [Rm.x0 + 0.07, 1.55, -0.3], [0.02, 0.42, 0.55]); b.box('col', '#bfe0f0', [Rm.x0 + 0.085, 1.55, -0.3], [0.01, 0.34, 0.45]);
    b.box('col', '#f8f4ea', [78.45, 1.6, Rm.z0 + 0.07], [0.42, 0.55, 0.02]); b.box('col', '#c8302a', [78.45, 1.81, Rm.z0 + 0.085], [0.42, 0.12, 0.01]);
    b.box('wood', '#8a5a32', [81.9, 1.45, 0.6], [0.5, 0.04, 1.2], undefined, [0.6, 0.6]);
    for (const [z, c] of [[0.2, '#e8402a'], [0.55, '#2f8ad0'], [0.9, '#f2b234']] as [number, string][]) b.add('col', CYL, c, [81.92, 1.55, z], [0.09, 0.16, 0.09]);
    // outside: yard behind the house, a fence, a banana plant
    b.box('earth', '#c9b08a', [KX, -0.02, -7], [14, 0.02, 10.8], undefined, [3, 3]);
    for (let i = 0; i < 30; i++) b.add('bamboo', CYL, '#d8b870', [74 + i * 0.4, 0.45, -5.6], [0.035, 0.9, 0.035]);
    for (const y of [0.35, 0.75]) b.box('bamboo', '#d8b870', [KX, y, -5.6], [12, 0.035, 0.035], undefined, [0.5, 0.5]);
    return meshes(b, MAT());
  }, []);
  const ceil = useMemo(() => { const m = new THREE.Mesh(BOX, ceilMat); m.position.set((ROOM.x0 + ROOM.x1) / 2, ROOM.h + 0.05, (ROOM.z0 + ROOM.z1) / 2); m.scale.set(ROOM.x1 - ROOM.x0 + 0.3, 0.1, ROOM.z1 - ROOM.z0 + 0.3); m.receiveShadow = true; return m; }, []);
  return <group>
    {(tintList(out, mood, 0.85), ceilMat.color.copy(dawnCol('#efe6d4', mood, 0.85)), null)}
    <Prims list={out} /><primitive object={ceil} />
    {/* lamp shade glows at dawn */}
    <mesh geometry={CYL} position={[80.33, NIGHT.h + 0.29, -1.44]} scale={[0.09, 0.12, 0.09]}><meshBasicMaterial color={lamp ? '#ffe2a0' : '#e8d8b8'} toneMapped={false} /></mesh>
    {lamp && <pointLight position={[80.33, NIGHT.h + 0.4, -1.3]} intensity={3.5} distance={4} decay={1.5} color={'#ffcf8a'} />}
    <SkyDome c={[KX, 1.4, -1]} mood={mood} />
  </group>;
};
/** blanket: lap (k 0) -> up to the chin (chin) -> over her head (over 0..1) */
export const Blanket: React.FC<{over: number; chin: number; mood?: number}> = ({over, chin, mood = 0}) => {
  const m = useMemo(() => lookToon({color: '#e86a8a'}), []), m2 = useMemo(() => lookToon({color: '#f6c8d6'}), []);
  m.color.copy(dawnCol('#e86a8a', mood, 0.85)); m2.color.copy(dawnCol('#f6c8d6', mood, 0.85));
  const z0 = RINA_BED[2] + 0.12, z1 = BED.z1 - 0.02, top = 0.52 + 0.14 * chin;
  return <group>
    {/* the slab over her legs, raised toward her chest */}
    <mesh geometry={BOX} material={m} position={[RINA_BED[0], (0.44 + top) / 2, (z0 + z1) / 2 + 0.02]} scale={[BED.x1 - BED.x0 + 0.04, top - 0.44, z1 - z0]} castShadow receiveShadow />
    <mesh geometry={BOX} material={m2} position={[RINA_BED[0], top - 0.03, z0 + 0.04]} scale={[BED.x1 - BED.x0 + 0.06, 0.07, 0.1]} />
    {/* over the head: a lump that hides her */}
    {over > 0.01 && <mesh geometry={SPH} material={m} position={[RINA_BED[0], 0.5 + 0.38 * over, RINA_BED[2] + 0.02]} scale={[0.46, 0.18 + 0.42 * over, 0.36]} castShadow />}
  </group>;
};
// alarm clocks: little red twin-bell clocks, shaking + "rays" when they ring
const clockFace = () => card('rezeki-clock', 128, 128, (g, W) => { g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fillStyle = '#fbfaf2'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); g.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52); g.lineWidth = 4; g.stroke(); }
  g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 28); g.moveTo(64, 64); g.lineTo(88, 72); g.stroke(); void W; });
const redM = lookToon({color: '#d8302a'}), bellM = lookToon({color: '#c9ccd2'});
export const Clocks: React.FC<{ring: number; f: number; cam: THREE.Vector3}> = ({ring, f, cam}) => <>{CLOCKS.map((c, i) => {
  const sh = ring > 0 ? Math.sin(f * 2.6 + i * 1.7) * 0.06 * ring : 0, jump = ring > 0 ? Math.abs(Math.sin(f * 1.3 + i)) * 0.015 * ring : 0;
  return <group key={i} position={[c[0], c[1] + jump, c[2]]} rotation={[0, yawTo(c, cam) * 0.6, sh]}>
    <mesh geometry={CYL} material={redM} position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.065, 0.04, 0.065]} castShadow />
    <mesh geometry={PLANE} position={[0, 0.075, 0.021]} scale={[0.11, 0.11, 1]}><meshBasicMaterial map={clockFace()} transparent toneMapped={false} /></mesh>
    {[-1, 1].map((e) => <mesh key={e} geometry={SPH} material={bellM} position={[e * 0.045, 0.15, 0]} scale={[0.03, 0.022, 0.03]} />)}
    {[-1, 1].map((e) => <mesh key={'l' + e} geometry={BOX} material={redM} position={[e * 0.04, 0.012, 0]} scale={[0.012, 0.025, 0.012]} />)}
  </group>; })}</>;

// ---------------- pasar ----------------
type StockK = 'klepon' | 'lapis' | 'cucur';
/** Rina's kue on her table: three tampah, each emptied as stock (1 -> 0) drops */
function lapakKue(b: Build, stock: number) {
  const T = LAPAK, cz = (T.z0 + T.z1) / 2, top = T.h;
  const trays: [number, StockK][] = [[-80.5, 'klepon'], [-80.0, 'lapis'], [-79.5, 'cucur']];
  for (const [x, k] of trays) {
    b.add('weave', CYL, '#d8a85a', [x, top + 0.015, cz], [0.22, 0.03, 0.22]); b.add('col', CYL, '#7fae4a', [x, top + 0.032, cz], [0.2, 0.004, 0.2]);   // banana leaf
    const n = Math.round(stock * 9), rnd = R(x * 100 | 0);
    for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.03 + (i % 5) * 0.03, px = x + Math.cos(a) * r, pz = cz + Math.sin(a) * r * 0.9;
      if (k === 'klepon') { b.add('col', SPH, KUE_C.klepon, [px, top + 0.06 + (i > 5 ? 0.04 : 0), pz], [0.03, 0.028, 0.03]); b.add('col', SPH, '#f4f0e6', [px, top + 0.085 + (i > 5 ? 0.04 : 0), pz], [0.01, 0.006, 0.01]); }
      else if (k === 'lapis') for (let l = 0; l < 4; l++) b.box('col', l % 2 ? KUE_C.lapisB : KUE_C.lapisA, [px, top + 0.045 + l * 0.013 + (i > 5 ? 0.05 : 0), pz], [0.05, 0.013, 0.045], [0, a, 0]);
      else b.add('col', CYL, KUE_C.cucur, [px, top + 0.05 + (i > 5 ? 0.025 : 0), pz], [0.034, 0.02, 0.034]);
      void rnd; } }
}
const goods = (b: Build, kind: string, x0: number, x1: number, z: number, h: number) => {
  const rnd = R(kind.length * 31), cx = (x0 + x1) / 2;
  for (let i = 0; i < 3; i++) b.add('weave', CYL, '#c8954a', [x0 + 0.3 + i * 0.5, h + 0.05, z], [0.2, 0.1, 0.2]);
  for (let i = 0; i < 26; i++) { const x = x0 + 0.15 + rnd() * (x1 - x0 - 0.3), zz = z + (rnd() - 0.5) * 0.4, y = h + 0.1 + rnd() * 0.04;
    if (kind === 'sayur') { if (i % 3 === 0) b.add('col', SPH, '#7fc04a', [x, y + 0.03, zz], [0.07, 0.06, 0.07]); else if (i % 3 === 1) b.add('col', CYL, '#f08a24', [x, y, zz], [0.018, 0.12, 0.018], [1.3, rnd() * 3, 0]); else b.add('col', SPH, '#d8302a', [x, y, zz], [0.025, 0.012, 0.012], [0, rnd() * 3, 0]); }
    else if (kind === 'buah') { if (i % 3 === 0) b.add('col', SPH, '#f2a024', [x, y + 0.02, zz], [0.045, 0.045, 0.045]); else if (i % 3 === 1) b.box('col', '#f2d040', [x, y, zz], [0.14, 0.03, 0.035], [0, rnd() * 3, 0.3]); else b.add('col', SPH, '#3f8a3e', [x, y + 0.04, zz], [0.09, 0.08, 0.09]); }
    else if (kind === 'ikan') { b.add('col', SPH, ['#b8c4cc', '#9aa8b4', '#c8b4a0'][i % 3], [x, y - 0.02, zz], [0.1, 0.02, 0.035], [0, rnd() * 3, 0]); }
    else { b.add('col', CONE_G, ['#d8302a', '#f2b234', '#8a4a22', '#f4f0e6'][i % 4], [cx - 0.6 + (i % 4) * 0.4, h + 0.12, z + ((i >> 2) % 2 ? 0.12 : -0.12)], [0.09, 0.12, 0.09]); } }
};
const CONE_G = new THREE.ConeGeometry(1, 1, 12);
const signT = () => card('rezeki-sign', 512, 160, (g, W, H) => { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, W, H); g.lineWidth = 12; g.strokeStyle = '#2f6f3a'; g.strokeRect(6, 6, W - 12, H - 12);
  g.fillStyle = '#c8402a'; g.font = `900 64px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KUE RINA', W / 2, H / 2 - 18);
  g.fillStyle = '#2f6f3a'; g.font = `900 30px ${FONT}`; g.fillText('KLEPON · LAPIS · CUCUR', W / 2, H / 2 + 38); });
const bulbOn = new THREE.MeshBasicMaterial({color: '#fff2b0', toneMapped: false, fog: false}), bulbOff = new THREE.MeshBasicMaterial({color: '#d8d4c8', fog: false});
export const BULBS: V3[] = [[-80, 1.98, -0.15], [-82.1, 1.98, -0.15], [-77.9, 1.98, -0.15], [-81.6, 1.98, 4.15], [-78.4, 1.98, 4.15]];
export const Pasar: React.FC<{stock: number; lamp: number; mood: number; busy: boolean}> = ({stock, lamp, mood}) => {
  const out = useMemo(() => {
    const b = new Build();
    b.box('earth', '#c8b494', [PX, -0.02, PZ + 2], [26, 0.04, 22], undefined, [3, 3]);
    b.box('tile', '#c8c0b0', [PX, 0.0, PZ + 1.9], [10, 0.01, 7.6], undefined, [1, 1]);
    // tables: Rina's (cloth + sign) and the others
    const table = (x0: number, x1: number, z0: number, z1: number, cloth: string) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      b.box('wood', '#9a6a3e', [cx, 0.71, cz], [x1 - x0, 0.06, z1 - z0], undefined, [1, 1]);
      for (const x of [x0 + 0.05, x1 - 0.05]) for (const z of [z0 + 0.05, z1 - 0.05]) b.box('col', '#6a4a2a', [x, 0.34, z], [0.05, 0.68, 0.05]);
      b.box('col', cloth, [cx, 0.6, z1 + 0.012], [x1 - x0 + 0.02, 0.26, 0.02]); b.box('col', cloth, [cx, 0.6, z0 - 0.012], [x1 - x0 + 0.02, 0.26, 0.02]); };
    table(LAPAK.x0, LAPAK.x1, LAPAK.z0, LAPAK.z1, '#f08a24');
    for (const s of STALLS) { table(s.x0, s.x1, s.z0, s.z1, {sayur: '#3f9a5a', buah: '#c8302a', ikan: '#2f6fb0', bumbu: '#9a6ac8'}[s.kind]!); goods(b, s.kind, s.x0, s.x1, (s.z0 + s.z1) / 2, 0.74); }
    // poles + striped awnings sloping to the aisle
    const awn = (x0: number, x1: number, zb: number, zf: number, yb: number, yf: number, k: string) => { const L = Math.hypot(zf - zb, yb - yf), a = Math.atan2(yb - yf, zf - zb);
      b.box(k, '#ffffff', [(x0 + x1) / 2, (yb + yf) / 2 + 0.04, (zb + zf) / 2], [x1 - x0 + 0.2, 0.025, L + 0.15], [a, 0, 0], [0.5, 0.5]); };
    for (const x of [-83.0, -80.9, -79.1, -77.0]) for (const [z, h] of [[-1.35, 2.35], [0.85, 2.05]]) b.add('bamboo', CYL, '#c8a060', [x, h / 2, z], [0.04, h, 0.04]);
    for (const x of [-82.5, -80.7, -79.3, -77.5]) for (const [z, h] of [[5.25, 2.35], [3.05, 2.05]]) b.add('bamboo', CYL, '#c8a060', [x, h / 2, z], [0.04, h, 0.04]);
    awn(-83.05, -80.95, -1.4, 0.95, 2.37, 2.07, 'tarpB'); awn(-80.85, -79.15, -1.4, 0.95, 2.37, 2.07, 'tarpO'); awn(-79.05, -76.95, -1.4, 0.95, 2.37, 2.07, 'tarpG');
    awn(-82.55, -80.65, 5.3, 2.95, 2.37, 2.07, 'tarpR'); awn(-79.35, -77.45, 5.3, 2.95, 2.37, 2.07, 'tarpB');
    // market walls: plaster with a painted band, a gate sign over the far end, crates and baskets
    for (const z of [-2.45, 6.55]) { b.box('wall', '#f2e6cc', [PX, 0.6, z], [8, 1.2, 0.3], undefined, [1.5, 1.5]); b.box('col', '#3f8a86', [PX, 1.22, z], [8.04, 0.06, 0.34]); }
    for (const [x, z, c] of [[-83.4, -1.9, '#c8954a'], [-82.9, -2.0, '#a8743e'], [-76.8, -1.95, '#c8954a'], [-77.4, 5.9, '#a8743e']] as [number, number, string][]) b.box('wood', c, [x, 0.22, z], [0.45, 0.44, 0.4], undefined, [0.5, 0.5]);
    for (const [x, z] of [[-79.6, -1.75], [-80.5, -1.85]] as [number, number][]) b.add('weave', CYL, '#c8954a', [x, 0.16, z], [0.2, 0.32, 0.2]);
    // bulb wires
    for (const p of BULBS) b.add('col', CYL, '#2a2420', [p[0], p[1] + 0.12, p[2]], [0.006, 0.24, 0.006]);
    return meshes(b, MAT());
  }, []);
  const kue = useMemo(() => { const b = new Build(); lapakKue(b, stock); return meshes(b, MAT(), false); }, [Math.round(stock * 9)]);
  return <group>
    {(tintList(out, mood, 0.3), tintList(kue, mood, 0.3), null)}
    <Prims list={out} /><Prims list={kue} />
    <mesh geometry={PLANE} position={[PX, 0.5, LAPAK.z1 + 0.03]} scale={[0.48, 0.15, 1]}><meshBasicMaterial map={signT()} toneMapped={false} /></mesh>
    {BULBS.map((p, i) => <mesh key={i} geometry={SPH} position={p} scale={0.06} material={lamp > 0.05 ? bulbOn : bulbOff} />)}
    {lamp > 0.05 && [BULBS[0], BULBS[3]].map((p, i) => <pointLight key={i} position={[p[0], p[1] - 0.15, p[2]]} intensity={7 * lamp} distance={6} decay={1.5} color={'#ffcf8a'} />)}
    <SkyDome c={[PX, 1.4, PZ + 1.5]} mood={mood} />
  </group>;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 104 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>BANGUN SIANG,</div>
    <div style={{fontSize: 118 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>REZEKI DIPATOK</div>
    <div style={{fontSize: 156 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>AYAM!</div>
  </div>;
};
void cl;
