// FOTO kit (story-level, the kampung kit's language: flat toon solids with vertex colours, painted canvas cards, ink).
//   Halaman    - the school yard on graduation day: one-storey school (classroom doors + windows, clay-tile roof, school sign, the
//                "SELAMAT & SUKSES" banner), concrete walk, grass, flag pole with merah-putih, mango trees, a blue graduation tent with
//                rows of chairs, the school fence and gate; its own day sky
//   Tripod     - Pak Darto's camera on a tripod; the self-timer lamp blinks (blink 0..1), flashes at the shot
//   StudioLama - the legend: an old photo studio (painted backdrop, potted palm, stool, wooden box camera with a black cloth)
//   Awan       - a small dark rain cloud over the middle person's head (the legend's "kena sial")
//   Kamar      - three small bedrooms (open on +z), each with a bed, a desk, a window and the framed photo above the bed
//   PhotoBorder / ThumbTitle - HTML over the frame: the print's white border ("Fotonya jadi") and the thumbnail title
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, mango, palm} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {FACADE, WALK1, FENCE_Z, SCHOOL, FLAG, TENT, TRIPOD, LENS_Y, TREES, SX, SZ, S_CAM, ROOMS, RZ, FRAME_W, FRAME_H, frameP, type V3} from './fotoData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };
const speckT = (key: string, seed: number, a: string, b: string, n = 160) => once(key, () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? a : b},${0.05 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 10 + rnd() * 50, 5 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('f-tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(80,30,20,.35)'; g.lineWidth = 6;
  for (let y = 0; y < 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } return tex(c, true); });
// the grass and the walk are smooth-shaded (Lambert): a flat toon floor flips toon bands as the sun sways (11_pantai lesson)
const MAT = () => ({col: lookToon({vertexColors: true}), grass: new THREE.MeshLambertMaterial({map: speckT('f-grass', 5, '40,90,30', '200,240,140'), vertexColors: true}),
  walk: new THREE.MeshLambertMaterial({map: speckT('f-walk', 8, '90,90,90', '255,255,255', 90), vertexColors: true}),
  tiles: lookToon({map: tileT(), vertexColors: true})});

// ---------------- static world: the school yard ----------------
function buildYard() {
  const b = new Build(), S = SCHOOL, rnd = R(11);
  b.box('grass', '#7cba54', [0, -0.026, 6], [120, 0.04, 60], undefined, [10, 10]);          // top at -0.006 (never coplanar with the engine's ground at 0)
  b.box('walk', '#d8d4cc', [0, -0.012, (FACADE + WALK1) / 2], [S.x1 - S.x0 + 1, 0.03, WALK1 - FACADE], undefined, [6, 2]);
  b.box('walk', '#d8d4cc', [0, -0.016, 8.5], [2.6, 0.03, 9.2], undefined, [2, 6]);         // path from the gate
  // the school block: plaster walls, a green dado, a raised verandah edge, columns, doors and windows
  const zf = FACADE, cx = (S.x0 + S.x1) / 2;
  b.box('col', '#f2ead2', [cx, S.h / 2, zf - S.d / 2], [S.x1 - S.x0, S.h, S.d]);
  b.box('col', '#3f8a5a', [cx, 0.45, zf + 0.012], [S.x1 - S.x0, 0.9, 0.02]);
  b.box('col', '#b8b4aa', [cx, 0.08, zf + 0.25], [S.x1 - S.x0, 0.16, 0.5]);
  for (let i = 0; i < 6; i++) {
    const x = S.x0 + 2.2 + i * 4.3;
    b.box('col', '#7a4a2a', [x, 1.05, zf + 0.025], [1.0, 2.1, 0.04]); b.box('col', '#f2ead2', [x + 0.3, 1.05, zf + 0.05], [0.06, 0.06, 0.02]);
    for (const dx of [1.3, 2.5]) { b.box('col', '#2f5f9a', [x + dx, 1.75, zf + 0.025], [0.95, 1.05, 0.04]); b.box('col', '#bfe0f0', [x + dx, 1.75, zf + 0.05], [0.8, 0.9, 0.02]);
      b.box('col', '#2f5f9a', [x + dx, 1.75, zf + 0.062], [0.05, 0.9, 0.02]); }
    b.box('col', '#e8e2d0', [x - 0.9, S.h / 2, zf + 0.6], [0.22, S.h, 0.22]);           // verandah column
  }
  b.box('col', '#a83a2a', [cx, S.h + 0.05, zf + 0.35], [S.x1 - S.x0 + 0.4, 0.12, 1.4]);   // eave
  // roof: two pitched slopes along x
  { const half = S.d / 2 + 1.0, rise = 1.6, L = Math.hypot(half, rise), a = Math.atan2(rise, half), zc = zf - S.d / 2;
    b.box('tiles', '#c8582a', [cx, S.h + rise / 2, zc + half / 2], [S.x1 - S.x0 + 0.8, 0.1, L], [a, 0, 0], [2, 2]);
    b.box('tiles', '#c8582a', [cx, S.h + rise / 2, zc - half / 2], [S.x1 - S.x0 + 0.8, 0.1, L], [-a, 0, 0], [2, 2]);
    b.box('col', '#8a3a1a', [cx, S.h + rise + 0.03, zc], [S.x1 - S.x0 + 0.8, 0.1, 0.16]); }
  // flag pole on a stepped base
  b.box('col', '#d8d4cc', [FLAG[0], 0.1, FLAG[2]], [1.4, 0.2, 1.4]); b.box('col', '#e8e4dc', [FLAG[0], 0.25, FLAG[2]], [0.9, 0.1, 0.9]);
  b.add('col', CYL, '#e8e8ea', [FLAG[0], 3.6, FLAG[2]], [0.05, 7.0, 0.05]); b.add('col', SPH, '#e8b830', [FLAG[0], 7.1, FLAG[2]], [0.1, 0.1, 0.1]);
  for (const t of TREES) mango(b, t);
  for (const x of [-16, 17]) palm(b, [x, 0, -3.8], 0.85);
  // flower pots along the walk
  for (let i = 0; i < 9; i++) { const x = S.x0 + 1.5 + i * 2.9; if (Math.abs(x) < 2.2) continue; b.add('col', CYL, '#b8603a', [x, 0.18, WALK1 - 0.2], [0.18, 0.36, 0.18]);
    b.add('col', SPH, i % 2 ? '#3f8a3a' : '#4f9a44', [x, 0.5, WALK1 - 0.2], [0.32, 0.28, 0.32]); b.add('col', SPH, ['#e8402a', '#f2b234', '#e86a8a'][i % 3], [x + 0.1, 0.62, WALK1 - 0.12], [0.08, 0.08, 0.08]); }
  // the graduation tent: four poles, a blue roof, rows of chairs
  { const T = TENT, cxx = (T.x0 + T.x1) / 2, czz = (T.z0 + T.z1) / 2;
    for (const x of [T.x0, T.x1]) for (const z of [T.z0, T.z1]) b.add('col', CYL, '#d8d8dc', [x, T.h / 2, z], [0.05, T.h, 0.05]);
    b.box('col', '#2f6fc8', [cxx, T.h + 0.04, czz], [T.x1 - T.x0 + 0.6, 0.08, T.z1 - T.z0 + 0.6]);
    b.box('col', '#f4f0e6', [cxx, T.h - 0.12, T.z0 - 0.3], [T.x1 - T.x0 + 0.6, 0.3, 0.03]);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = T.x0 + 0.75 + i * 0.55, z = T.z0 + 1.3 + r * 1.2;
      b.box('col', '#c8302a', [x, 0.42, z], [0.42, 0.05, 0.4]); b.box('col', '#c8302a', [x, 0.66, z + 0.2], [0.42, 0.46, 0.04]);
      for (const dx of [-0.18, 0.18]) b.box('col', '#3a3a42', [x + dx, 0.2, z], [0.03, 0.4, 0.36]); } }
  // the school fence (low wall + railing) and the gate posts on the +z side
  b.box('col', '#e8e2d0', [0, 0.45, FENCE_Z + 0.1], [60, 0.9, 0.2]);
  for (let x = -29; x <= 29; x += 0.35) if (Math.abs(x) > 1.5) b.box('col', '#2f5f4a', [x, 1.25, FENCE_Z + 0.1], [0.04, 0.7, 0.04]);
  b.box('col', '#2f5f4a', [0, 1.6, FENCE_Z + 0.1], [60, 0.05, 0.05]);
  for (const x of [-1.5, 1.5]) b.box('col', '#e8e2d0', [x, 1.2, FENCE_Z + 0.1], [0.45, 2.4, 0.45]);
  // houses and trees beyond the fence
  for (let i = 0; i < 8; i++) { const x = -26 + i * 7 + rnd() * 2; b.box('col', ['#e8d8b0', '#c8e0e8', '#f0c8a8', '#d8e8c0'][i % 4], [x, 1.4, FENCE_Z + 7], [5, 2.8, 4]);
    b.box('col', '#b8502a', [x, 3.0, FENCE_Z + 7], [5.6, 0.5, 4.6]); }
  for (let i = 0; i < 9; i++) b.add('col', SPH, i % 2 ? '#4f9a54' : '#3f8a4a', [-36 + i * 9 + rnd() * 3, 0, -26 - rnd() * 6], [7 + rnd() * 4, 7 + rnd() * 3, 5]);
  return b;
}
// ---------------- legend studio + bedrooms ----------------
function buildRooms() {
  const b = new Build();
  // the old studio: a wooden floor, the backdrop frame, curtains at the sides, a potted palm, a stool
  b.box('col', '#8a5a32', [SX, -0.01, SZ + 1.5], [8, 0.02, 7]);
  b.box('col', '#5a3a22', [SX, 1.5, SZ - 1.55], [6.2, 3.0, 0.08]);
  for (const ex of [-1, 1]) b.box('col', '#7a2a2a', [SX + ex * 2.9, 1.5, SZ - 1.3], [0.5, 3.0, 0.3]);
  b.add('col', CYL, '#a8603a', [SX - 2.0, 0.25, SZ - 0.9], [0.25, 0.5, 0.25]);
  for (let i = 0; i < 6; i++) { const a = i * 1.05; b.box('col', i % 2 ? '#4f8a3e' : '#3f7a38', [SX - 2.0 + Math.cos(a) * 0.35, 0.9 + (i % 3) * 0.12, SZ - 0.9 + Math.sin(a) * 0.35], [0.8, 0.03, 0.22], [0, -a, -0.6]); }
  // the wooden box camera on a wooden tripod (lens towards -z), a black cloth hanging over its back
  { const [x, , z] = S_CAM;
    for (const [dx, dz] of [[-0.25, 0.2], [0.25, 0.2], [0, -0.25]] as [number, number][]) b.box('col', '#6a4a2a', [x + dx * 0.5, 0.55, z + dz * 0.5], [0.05, 1.15, 0.05], [dz * 0.5, 0, -dx * 0.5]);
    b.box('col', '#8a5a2a', [x, 1.25, z], [0.42, 0.38, 0.5]); b.box('col', '#c8a060', [x, 1.25, z - 0.27], [0.3, 0.3, 0.06]);
    b.add('col', CYL, '#2a2a2e', [x, 1.25, z - 0.36], [0.08, 0.14, 0.08], [Math.PI / 2, 0, 0]);
    b.box('col', '#1e1a1e', [x, 1.2, z + 0.3], [0.5, 0.55, 0.1]); }
  // the bedrooms
  for (const r of ROOMS) {
    const x = r.x, zb = RZ - 1.4;
    b.box('col', r.floor, [x, -0.01, RZ + 0.6], [5.2, 0.02, 4.4]);
    b.box('col', r.wall, [x, 1.35, zb - 0.07], [4.8, 2.7, 0.14]);
    b.box('col', r.wall, [x - 2.47, 1.35, RZ + 0.55], [0.14, 2.7, 4.1]);
    b.box('col', r.wall, [x + 2.47, 1.35, zb + 0.7], [0.14, 2.7, 1.4]);
    b.box('col', '#f4f0e6', [x, 0.06, zb + 0.012], [4.8, 0.12, 0.02]);                         // skirting
    // bed: frame, mattress, blanket, pillow (head end at the wall)
    b.box('col', '#7a4a2a', [x, 0.2, zb + 0.5], [2.0, 0.4, 0.98]);
    b.box('col', '#f4f0e6', [x, 0.46, zb + 0.5], [1.9, 0.14, 0.9]);
    b.box('col', r.bed, [x + 0.25, 0.55, zb + 0.5], [1.4, 0.06, 0.92]);
    b.box('col', '#f4f0e6', [x - 0.7, 0.6, zb + 0.5], [0.4, 0.12, 0.6]);
    b.box('col', '#7a4a2a', [x - 1.02, 0.55, zb + 0.5], [0.06, 1.1, 0.98]);                 // headboard
    // a window on the west wall, a desk with books on the east side
    b.box('col', '#f4f0e6', [x - 2.39, 1.55, RZ + 0.4], [0.03, 1.0, 1.1]); b.box('col', '#9ad0f0', [x - 2.37, 1.55, RZ + 0.4], [0.02, 0.86, 0.96]);
    b.box('col', '#a8743e', [x + 1.8, 0.7, zb + 0.35], [0.9, 0.05, 0.6]); for (const dx of [-0.4, 0.4]) b.box('col', '#8a5a32', [x + 1.8 + dx, 0.35, zb + 0.35], [0.05, 0.7, 0.55]);
    b.box('col', '#e8402a', [x + 1.6, 0.8, zb + 0.3], [0.25, 0.14, 0.2]); b.box('col', '#2f7fd0', [x + 1.62, 0.9, zb + 0.3], [0.22, 0.06, 0.18]);
  }
  return b;
}
let YARD_M: THREE.Object3D[] | null = null, ROOM_M: THREE.Object3D[] | null = null;

// ---------------- cards ----------------
const bannerT = () => card('f-banner', 1024, 192, (g, W, H) => { g.fillStyle = '#c8202a'; g.fillRect(0, 0, W, H); g.fillStyle = '#f4f0e6'; g.fillRect(0, H * 0.82, W, H * 0.18);
  g.lineWidth = 10; g.strokeStyle = '#e8b830'; g.strokeRect(6, 6, W - 12, H - 12); g.textAlign = 'center'; g.fillStyle = '#ffffff';
  g.font = `900 58px ${FONT}`; g.fillText('SELAMAT & SUKSES', W / 2, 74); g.fillStyle = '#ffe066'; g.font = `900 44px ${FONT}`; g.fillText('WISUDA KELULUSAN KELAS IX', W / 2, 132); });
const signT = () => card('f-sign', 1024, 160, (g, W, H) => { g.fillStyle = '#2f5f9a'; g.fillRect(0, 0, W, H); g.lineWidth = 10; g.strokeStyle = '#f4f0e6'; g.strokeRect(8, 8, W - 16, H - 16);
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `900 62px ${FONT}`; g.fillText('SMP NEGERI 2 SUKAMAJU', W / 2, 102); });
const flagT = () => card('f-flag', 192, 128, (g, W, H) => { g.fillStyle = '#e8202a'; g.fillRect(0, 0, W, H / 2); g.fillStyle = '#ffffff'; g.fillRect(0, H / 2, W, H / 2); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(2, 2, W - 4, H - 4); });
const gateT = () => card('f-gate', 512, 96, (g, W, H) => { g.fillStyle = '#2f5f4a'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.fillStyle = '#ffe066'; g.font = `900 46px ${FONT}`; g.fillText('SELAMAT DATANG', W / 2, 64); });
const backdropT = () => card('f-backdrop', 768, 384, (g, W, H) => {   // the studio's painted backdrop: mountains, a lake, palms
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#9ac8e0'); gr.addColorStop(0.6, '#e8e0c0'); gr.addColorStop(1, '#6a9a5a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#5a7a8a'; g.beginPath(); g.moveTo(0, 250); g.lineTo(180, 110); g.lineTo(330, 230); g.lineTo(470, 90); g.lineTo(640, 220); g.lineTo(768, 160); g.lineTo(768, 270); g.lineTo(0, 270); g.fill();
  g.fillStyle = '#7ab0c8'; g.fillRect(0, 262, W, 40); g.fillStyle = '#4f7a3e'; g.fillRect(0, 300, W, 84);
  for (const x of [80, 690]) { g.strokeStyle = '#5a3a22'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, 384); g.quadraticCurveTo(x + 10, 250, x - 10, 170); g.stroke();
    g.fillStyle = '#3f7a38'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x - 10 + Math.cos(i) * 40, 170 + Math.sin(i * 2) * 10, 55, 14, i, 0, 7); g.fill(); } }
  g.lineWidth = 14; g.strokeStyle = '#c8a060'; g.strokeRect(0, 0, W, H); });
const cloudT = () => card('f-cloud', 256, 256, (g) => { for (const [x, y, r] of [[80, 90, 46], [130, 70, 56], [180, 95, 44], [110, 110, 40], [160, 115, 40]] as [number, number, number][]) {
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#5a5a6a'; g.fill(); }
  for (const [x, y, r] of [[80, 90, 46], [130, 70, 56], [180, 95, 44], [110, 110, 40], [160, 115, 40]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  for (const [x, y, r] of [[80, 90, 43], [130, 70, 53], [180, 95, 41], [110, 110, 37], [160, 115, 37]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#5a5a6a'; g.fill(); } });
const rainT = () => card('f-rain', 128, 256, (g) => { const rnd = R(4); g.strokeStyle = '#7ab0e0'; g.lineWidth = 5; for (let i = 0; i < 16; i++) { const x = 10 + rnd() * 108, y = rnd() * 230; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 22); g.stroke(); } });

// ---------------- the yard ----------------
export const Halaman: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => {
  const mats = useMemo(() => MAT(), []);
  if (!YARD_M) { YARD_M = meshes(buildYard(), mats); for (const o of YARD_M) o.traverse((m) => { const mm = (m as THREE.Mesh).material; if (mm === mats.grass || mm === mats.walk) m.receiveShadow = false; }); }
  const sky = useMemo(() => { const c = cv(64, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3f9ae0'); gr.addColorStop(0.62, '#a8d8f4'); gr.addColorStop(1, '#eef8ff');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 512); return new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.BackSide, depthWrite: false}); }, []);
  const flap = Math.sin(t * 5) * 0.18;
  return <group>
    <mesh geometry={SPH} material={sky} position={[cam.x, 0, cam.z]} scale={[180, 120, 180]} renderOrder={-10} />
    <mesh geometry={SPH} position={[40, 60, -100]} scale={[6, 6, 6]}><meshBasicMaterial color={'#fffbe6'} toneMapped={false} fog={false} /></mesh>
    <Prims list={YARD_M} />
    <group position={[0, 2.55, FACADE + 0.08]}><Card t={bannerT()} k={'f-banner'} s={[5.2, 0.98]} /></group>
    <group position={[6.6, 2.75, FACADE + 0.08]}><Card t={signT()} k={'f-sign'} s={[3.4, 0.53]} /></group>
    <group position={[FLAG[0] + 0.5, 6.6, FLAG[2]]} rotation={[0, flap, 0]}><Card t={flagT()} k={'f-flag'} s={[1.0, 0.66]} /></group>
    <group position={[0, 2.55, FENCE_Z + 0.1]} rotation={[0, Math.PI, 0]}><Card t={gateT()} k={'f-gate'} s={[3.0, 0.56]} /></group>
    {/* paper bunting along the facade */}
    {Array.from({length: 22}, (_, i) => <mesh key={i} geometry={PLANE} position={[-11 + i * 1.05, 3.05 - 0.06 * Math.sin(i * 1.3), FACADE + 0.7]} rotation={[0, 0, Math.PI]} scale={[0.36, 0.42, 1]} layers={NOINK}>
      <meshBasicMaterial color={['#e8202a', '#ffffff', '#f2b234', '#2f7fd0'][i % 4]} side={THREE.DoubleSide} toneMapped={false} /></mesh>)}
  </group>;
};
/** the tripod camera; blink 0..1 lights the self-timer lamp red; shot > 0 is the flash burst */
export const Tripod: React.FC<{blink: number; shot: number}> = ({blink, shot}) => {
  const [x, , z] = TRIPOD, y = LENS_Y;
  return <group>
    {[[-0.18, 0.12], [0.18, 0.12], [0, -0.2]].map(([dx, dz], i) => <mesh key={i} geometry={CYL} position={[x + dx * 0.5, y / 2 - 0.08, z + dz * 0.5]} rotation={[dz * 0.36, 0, -dx * 0.36]} scale={[0.012, y - 0.1, 0.012]}><meshToonMaterial color={'#2a2a30'} /></mesh>)}
    <mesh geometry={BOX} position={[x, y, z]} scale={[0.26, 0.17, 0.13]}><meshToonMaterial color={'#202024'} /></mesh>
    <mesh geometry={BOX} position={[x - 0.07, y + 0.11, z]} scale={[0.09, 0.05, 0.09]}><meshToonMaterial color={'#202024'} /></mesh>
    <mesh geometry={CYL} position={[x, y, z - 0.12]} rotation={[Math.PI / 2, 0, 0]} scale={[0.06, 0.12, 0.06]}><meshToonMaterial color={'#3a3a42'} /></mesh>
    <mesh geometry={CYL} position={[x, y, z - 0.185]} rotation={[Math.PI / 2, 0, 0]} scale={[0.045, 0.01, 0.045]}><meshBasicMaterial color={'#4a6aa8'} toneMapped={false} /></mesh>
    <mesh geometry={SPH} position={[x + 0.09, y + 0.05, z - 0.07]} scale={[0.022, 0.022, 0.022]}><meshBasicMaterial color={blink > 0.5 ? '#ff2a2a' : '#5a1a1a'} toneMapped={false} /></mesh>
    {blink > 0.5 && <pointLight position={[x + 0.09, y + 0.05, z - 0.15]} color={'#ff3030'} intensity={0.6} distance={0.8} />}
    {shot > 0 && <pointLight position={[x, y + 0.12, z - 0.3]} color={'#ffffff'} intensity={40 * shot} distance={8} />}
  </group>;
};
export const StudioLama: React.FC = () => {
  return <group>
    <group position={[SX, 1.55, SZ - 1.5]}><Card t={backdropT()} k={'f-backdrop'} s={[5.6, 2.8]} /></group>
  </group>;
};
/** the legend's little rain cloud over the middle person's head; k = 0..1 grows it */
export const Awan: React.FC<{p: V3; k: number; t: number; cam: THREE.Vector3}> = ({p, k, t, cam}) => {
  if (k <= 0) return null; const s = 0.7 * Math.min(1, k * 1.6), dy = ((t * 1.6) % 1) * 0.12;
  return <group position={[p[0], p[1] + 0.08 * Math.sin(t * 3), p[2] + 0.05]} rotation={[0, yawTo(p, cam), 0]}>
    <Card t={cloudT()} k={'f-cloud'} s={[s, s]} ro={6} />
    {k > 0.5 && <Card t={rainT()} k={'f-rain'} p={[0, -0.36 - dy, -0.01]} s={[0.4, 0.6]} ro={5} />}
  </group>;
};
// ---------------- the bedrooms + the framed photo ----------------
const frameT = (img: HTMLImageElement | null) => once(`f-frame:${img ? 1 : 0}`, () => { const c = cv(900, 660), g = c.getContext('2d')!;
  g.fillStyle = '#6a3a1a'; g.fillRect(0, 0, 900, 660); g.fillStyle = '#f8f4ea'; g.fillRect(40, 40, 820, 580);
  if (img) { const W = 780, H = 540, a = img.width / img.height, sw = Math.min(img.width, img.height * (W / H)), sh = sw / (W / H); g.drawImage(img, (img.width - sw) / 2, (img.height - sh) * 0.45, sw, sh, 60, 60, W, H); }
  else { g.fillStyle = '#a8d8f4'; g.fillRect(60, 60, 780, 540); }
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, 890, 650); g.lineWidth = 4; g.strokeRect(58, 58, 784, 544); return tex(c); });
export const Kamar: React.FC<{img: HTMLImageElement | null}> = ({img}) => {
  return <group>
    {ROOMS.map((_, i) => <group key={i} position={frameP(i)}><Card t={frameT(img)} k={`f-frame:${img ? 1 : 0}`} s={[FRAME_W, FRAME_H]} /></group>)}
  </group>;
};
/** the studio + the bedrooms share one static mesh list (both far from the yard) */
export const Ruang: React.FC = () => { const mats = useMemo(() => MAT(), []); if (!ROOM_M) ROOM_M = meshes(buildRooms(), mats); return <Prims list={ROOM_M} />; };

// ---------------- HTML over the frame ----------------
/** "Fotonya jadi": the white border of the print slides in (k 0..1) */
export const PhotoBorder: React.FC<{k: number; width: number; height: number}> = ({k, width, height}) => {
  if (k <= 0) return null; const u = width / 1080, b = 46 * u, bot = 150 * u, o = Math.min(1, k * 3);
  return <div style={{position: 'absolute', inset: 0, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderStyle: 'solid', borderColor: '#fbf7ee', borderWidth: `${b}px ${b}px ${bot}px ${b}px`, boxShadow: `inset 0 0 0 ${6 * u}px #241726`}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 34 * u, textAlign: 'center', fontFamily: FONT, fontSize: 58 * u, color: '#c8202a', transform: 'rotate(-2deg)'}}>LULUS 2026!</div>
    <div style={{position: 'absolute', right: b + 20 * u, bottom: bot + 18 * u, fontFamily: 'monospace', fontSize: 34 * u, color: '#ff9a2a', fontWeight: 700}}>20 12 26</div>
  </div>;
};
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 112 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN FOTO</div>
    <div style={{fontSize: 142 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>BERTIGA!</div>
    <div style={{fontSize: 70 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 18)}}>YANG TENGAH KENA SIAL</div>
  </div>;
};
void PLANE;
