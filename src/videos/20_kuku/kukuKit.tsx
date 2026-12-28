// KUKU kit (story-level, same language as engine/kits/kampung + 16_beringin / 17_biji / 18_sapu: flat toon solids with vertex colours,
// painted canvas cards, dark ink). Reuses 17_biji Teras, 18_sapu KamarSinta / Kepul, 16_beringin Sky, 13_bintit Kuman.
//   BalaiDesa  - the balai desa at BX: grass field, dirt road and path, the pendopo (raised tiled floor, posts, joglo roof), the
//                "BALAI DESA" sign, houses, palms, a flagpole; the judges' table with three trophies and a stack of drawings, the easel
//   Spanduk    - the banner between the pendopo's front posts ("LOMBA MEWARNAI ANAK" / "LOMBA BACA PUISI")
//   Pesta      - the birthday dream at DX: a pastel dream sky all round, a floor, bunting, balloons, a "SELAMAT ULANG TAHUN DEWI" banner,
//                the party table with a tablecloth
//   Kue        - the two-tier cake; each of its candles burns until its own vanish time (k 0..1: hops up, shrinks, a puff)
//   JamPasir   - "nanti umurnya pendek": a cartoon hourglass whose sand runs out (k 0..1), shaking
//   Gelembung2 - thought bubbles: 'perut' (germs going in a mouth, a sore belly) / 'rusak' (a chewed, broken nail)
//   BantalPangku - the pillow on Dewi's lap (her hands hidden under it)
//   Kilau      - little sparkles (neat clean fingers)
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, palm} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {BALAI, BX, BANNER, MEJA_JURI, PIALA_MEJA, EASEL, PALMS, HOUSES_S, HOUSES_N, DX, DROOM, TABLE, CAKE, LILIN, balaiPosts, type V3} from './kukuData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };
const PLANE = new THREE.PlaneGeometry(1, 1);

// ---------------- painted textures (white base: vertex colours tint them) ----------------
const speckT = (seed: number, dots: number, a: number) => once('k-speck' + seed, () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < dots; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '60,70,30' : '255,250,220'},${a * (0.4 + rnd() * 0.6)})`; g.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 5, 1 + rnd() * 3); }
  return tex(c, true); });
const tileT = () => once('k-tile', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(80,70,60,.3)'; g.lineWidth = 3;
  for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } return tex(c, true); });
const roofT = () => once('k-roof', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) { g.fillStyle = 'rgba(80,30,15,.28)'; g.fillRect(0, y, 128, 3); for (let x = (y / 16 % 2) * 12; x < 128; x += 24) { g.fillStyle = 'rgba(80,30,15,.18)'; g.fillRect(x, y, 2, 16); } } return tex(c, true); });
const MATS = () => ({col: lookToon({vertexColors: true}), roof: lookToon({map: roofT(), vertexColors: true}), tile: lookToon({map: tileT(), vertexColors: true}),
  grass: lookToon({map: speckT(7, 900, 0.5), vertexColors: true}), dirt: lookToon({map: speckT(11, 1400, 0.35), vertexColors: true})}) as Record<string, THREE.Material>;

// ---------------- the balai desa ----------------
function pendopo(b: Build) {
  const B = BALAI, x0 = B.x - B.w / 2, x1 = B.x + B.w / 2, z0 = B.z - B.d / 2, z1 = B.z + B.d / 2;
  b.box('col', '#c8b894', [B.x, B.h / 2 - 0.004, B.z], [B.w + 0.1, B.h - 0.008, B.d + 0.1]);
  b.box('tile', '#efe6d2', [B.x, B.h - 0.004, B.z], [B.w, 0.012, B.d], undefined, [1.4, 1]);
  for (const [w, zz, h] of [[1.6, z1 + 0.25, B.h * 0.66], [1.6, z1 + 0.55, B.h * 0.33]] as [number, number, number][]) b.box('col', '#bcae8a', [x0 - 0.9, h / 2, B.z + 0.4], [0.6, h, 1.4]);   // steps at the west end
  for (const [px, pz] of balaiPosts()) { b.box('col', '#7a4a2a', [px, B.h + (B.post + 0.9 - B.h) / 2, pz], [0.16, B.post + 0.9 - B.h, 0.16]); b.box('col', '#5a3420', [px, B.h + 0.06, pz], [0.24, 0.12, 0.24]); }
  b.box('col', '#6a3e22', [B.x, B.post + 0.05, B.z], [B.w + 0.1, 0.14, B.d + 0.1]);
  const skirt = (s: number, alongX: boolean) => { const L = alongX ? B.w + 1.4 : B.d + 1.4, run = 1.5, rise = 0.55, sl = Math.hypot(run, rise), a = Math.atan2(rise, run);
    if (alongX) b.box('roof', '#b8562e', [B.x, B.post + 0.15 + rise / 2, B.z + s * (B.d / 2 + 0.7 - run / 2)], [L, 0.08, sl], [-s * a, 0, 0], [2, 2]);
    else b.box('roof', '#a84e2a', [B.x + s * (B.w / 2 + 0.7 - run / 2), B.post + 0.15 + rise / 2, B.z], [sl, 0.08, L], [0, 0, s * a], [2, 2]); };
  for (const s of [-1, 1]) { skirt(s, true); skirt(s, false); }
  const top = B.post + 0.7;
  b.box('roof', '#c0602e', [B.x, top + 0.02, B.z], [B.w - 1.0, 0.06, B.d - 1.0], undefined, [2, 2]);
  for (const s of [-1, 1]) { b.box('roof', '#b8562e', [B.x, top + 0.75, B.z + s * 0.75], [B.w - 1.2, 0.08, 1.85], [-s * 1.0, 0, 0], [2, 2]);
    b.box('roof', '#a84e2a', [B.x + s * (B.w / 2 - 0.6 - 0.25), top + 0.55, B.z], [0.9, 0.08, 1.6], [0, 0, s * 0.95], [2, 2]); }
  b.box('col', '#7a3a1e', [B.x, top + 1.42, B.z], [B.w - 1.0, 0.12, 0.14]);
  // inside: a wooden bench at the back, a kentongan, a row of rolled tikar; the children's drawings pinned on a board at the back
  b.box('col', '#a87a48', [B.x - 0.4, B.h + 0.22, z0 + 0.45], [2.6, 0.06, 0.45]); for (const s of [-1, 1]) b.box('col', '#8a5a32', [B.x - 0.4 + s * 1.15, B.h + 0.1, z0 + 0.45], [0.06, 0.2, 0.4]);
  b.add('col', CYL, '#9a6a3a', [x0 + 0.15, 1.35, z1 + 0.02], [0.09, 0.55, 0.09]);
  for (let i = 0; i < 3; i++) b.add('col', CYL, ['#d8b878', '#c8a060', '#e0c088'][i], [x1 - 0.6, B.h + 0.08, z0 + 0.5 + i * 0.18], [0.08, 0.7, 0.08], [0, 0, Math.PI / 2]);
}
function houseBack(b: Build, x: number, z: number, w: number, wall: string, roof: string, face: 1 | -1) {
  b.box('col', wall, [x, 1.3, z], [w, 2.6, 3]); b.box('col', '#5a3a2a', [x + w * 0.2, 1.0, z + face * 1.52], [0.85, 2.0, 0.04]);
  b.box('col', '#3a5a7a', [x - w * 0.22, 1.5, z + face * 1.52], [0.9, 0.7, 0.04]);
  for (const s of [-1, 1]) b.box('roof', roof, [x, 3.15, z + s * 0.85], [w + 0.5, 0.1, 2.15], [s * 0.6, 0, 0], [2, 2]);
}
function mejaJuri(b: Build) {
  const M = MEJA_JURI;
  b.box('col', '#8a5a32', [M.x, M.h - 0.025, M.z], [M.w, 0.05, M.d]);
  b.box('col', '#f4f0e6', [M.x, M.h - 0.2, M.z + M.d / 2 + 0.006], [M.w + 0.02, 0.38, 0.012]);   // a white cloth over the front
  b.box('col', '#d8302a', [M.x, M.h - 0.03, M.z + M.d / 2 + 0.014], [M.w + 0.02, 0.06, 0.006]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('col', '#6a3a22', [M.x + sx * (M.w / 2 - 0.05), (M.h - 0.05) / 2, M.z + sz * (M.d / 2 - 0.05)], [0.05, M.h - 0.05, 0.05]);
  // three trophies (gold, silver, bronze) and a stack of drawings
  PIALA_MEJA.forEach(([x, y, z], i) => { const c = ['#f2c230', '#d8dce4', '#d88a4a'][i], s = [1.15, 1.0, 0.9][i];
    b.box('col', '#2a2224', [x, y + 0.03 * s, z], [0.1 * s, 0.06 * s, 0.1 * s]); b.add('col', CYL, c, [x, y + 0.11 * s, z], [0.012 * s, 0.1 * s, 0.012 * s]);
    b.add('col', CYL, c, [x, y + 0.2 * s, z], [0.05 * s, 0.1 * s, 0.05 * s]); b.add('col', SPH, c, [x, y + 0.155 * s, z], [0.05 * s, 0.03 * s, 0.05 * s]);
    for (const sx of [-1, 1]) b.add('col', SPH, c, [x + sx * 0.062 * s, y + 0.21 * s, z], [0.016 * s, 0.035 * s, 0.01 * s]); });
  for (let i = 0; i < 5; i++) b.box('col', i % 2 ? '#f8f4ea' : '#eee8d8', [M.x - 0.5, M.h + 0.004 + i * 0.006, M.z + 0.05], [0.3, 0.005, 0.22], [0, 0.05 * i, 0]);
  b.add('col', CYL, '#2a2a30', [M.x - 0.15, M.h + 0.09, M.z - 0.15], [0.012, 0.18, 0.012]);   // a microphone stand on the table
}
const drawingT = (i: number) => card('k-gambar' + i, 256, 320, (g, W, H) => {   // a child's coloured drawing on white paper
  g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, W, H); g.lineWidth = 8; g.strokeStyle = '#c8c0b0'; g.strokeRect(4, 4, W - 8, H - 8);
  const rnd = R(31 + i * 17);
  g.fillStyle = ['#8ad0f0', '#a8e0f8', '#c8e8ff'][i % 3]; g.fillRect(14, 14, W - 28, H * 0.55);
  g.fillStyle = ['#6ac04a', '#8ad050', '#5aa83a'][i % 3]; g.fillRect(14, H * 0.6, W - 28, H * 0.36);
  g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(W * (0.2 + rnd() * 0.6), H * 0.18, 26, 0, 7); g.fill();
  if (i % 3 === 0) { g.fillStyle = '#e8503a'; g.fillRect(W * 0.3, H * 0.4, W * 0.4, H * 0.25); g.fillStyle = '#a83a2a'; g.beginPath(); g.moveTo(W * 0.25, H * 0.42); g.lineTo(W * 0.5, H * 0.26); g.lineTo(W * 0.75, H * 0.42); g.fill(); }
  else if (i % 3 === 1) { for (let k = 0; k < 4; k++) { g.fillStyle = ['#f05a8a', '#f2c234', '#8a5ae8', '#f08a3a'][k]; g.beginPath(); g.arc(W * (0.2 + k * 0.2), H * 0.7, 18, 0, 7); g.fill(); g.fillStyle = '#3a8a3a'; g.fillRect(W * (0.2 + k * 0.2) - 3, H * 0.72, 6, 40); } }
  else { g.fillStyle = '#7a4a2a'; g.fillRect(W * 0.45, H * 0.35, 22, H * 0.3); g.fillStyle = '#3a9a3a'; g.beginPath(); g.arc(W * 0.5, H * 0.32, 60, 0, 7); g.fill(); }
});
const signT = () => card('k-balai-sign', 512, 160, (g) => { g.fillStyle = '#2f6a4a'; g.fillRect(0, 0, 512, 160); g.lineWidth = 10; g.strokeStyle = '#f2e6c8'; g.strokeRect(10, 10, 492, 140);
  g.fillStyle = '#fff'; g.font = `900 58px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BALAI DESA', 256, 66); g.font = `700 30px ${FONT}`; g.fillText('SUKAMAJU', 256, 118); });
let BALAI_M: THREE.Object3D[] | null = null;
function buildBalai() {
  const b = new Build(), rnd = R(2029);
  b.box('grass', '#9cb85a', [BX, -0.03, 0], [60, 0.04, 50], undefined, [3, 3]);
  b.box('dirt', '#c8a676', [BX, -0.006, 9.0], [60, 0.012, 3.0], undefined, [2, 2]);
  b.box('dirt', '#c4a272', [BX - 3.9, -0.007, 4.6], [1.2, 0.012, 7.4], undefined, [2, 2]);
  pendopo(b); mejaJuri(b);
  for (const [x, z, w, wall, roof] of HOUSES_S) houseBack(b, x, z, w, wall, roof, -1);
  for (const [x, z, w, wall, roof] of HOUSES_N) houseBack(b, x, z, w, wall, roof, 1);
  for (const [x, z] of PALMS) palm(b, [x, 0, z], 0.95 + ((Math.abs(x) * 7) % 3) * 0.04);
  { const fx = BX - 5.6, fz = 6.6; b.add('col', CYL, '#e8e8e8', [fx, 3.5, fz], [0.05, 7, 0.05]); b.add('col', SPH, '#d8b030', [fx, 7.05, fz], [0.09, 0.09, 0.09]);
    b.box('col', '#d03028', [fx + 0.48, 6.55, fz], [0.9, 0.3, 0.01]); b.box('col', '#f6f2ea', [fx + 0.48, 6.25, fz], [0.9, 0.3, 0.01]); b.box('col', '#d8cdb4', [fx, 0.08, fz], [0.8, 0.16, 0.8]); }
  // the easel (two legs, a board), the sign's posts
  { const [x, , z] = EASEL; for (const s of [-1, 1]) b.box('col', '#8a5a32', [x + s * 0.34, 0.8, z], [0.05, 1.6, 0.05], [0.12, 0, 0]); b.box('col', '#8a5a32', [x, 0.8, z - 0.28], [0.05, 1.6, 0.05], [-0.25, 0, 0]);
    b.box('col', '#c8a070', [x, 1.05, z + 0.08], [0.95, 0.9, 0.03]); b.box('col', '#8a5a32', [x, 0.6, z + 0.12], [0.95, 0.04, 0.08]); }
  { const x = BX - 4.6, z = 3.6; for (const s of [-0.62, 0.62]) b.box('col', '#5a3a22', [x + s, 0.6, z], [0.07, 1.2, 0.07]); }
  for (let i = 0; i < 30; i++) { const x = BX + (rnd() - 0.5) * 24, z = 2.5 + rnd() * 5; if (Math.abs(x - BX - 3.5) < 2.5 && z < 3.6) continue; b.add('col', SPH, ['#86a84a', '#7a9a40'][i % 2], [x, 0.0, z], [0.25, 0.1, 0.25]); }
  return meshes(b, MATS());
}
export const BalaiDesa: React.FC = () => {
  if (!BALAI_M) { BALAI_M = buildBalai(); for (const o of BALAI_M) { const m = o as THREE.Mesh; const g = m.geometry; g.computeBoundingBox(); const s = new THREE.Vector3(); g.boundingBox!.getSize(s); if (s.x > 14 && s.y < 0.2) m.receiveShadow = false; } }
  const [ex, , ez] = EASEL;
  return <group>
    <Prims list={BALAI_M} />
    <Card t={signT()} k={'k-balai-sign'} p={[BX - 4.6, 1.25, 3.645]} s={[1.5, 0.47]} />
    {[0, 1, 2, 3].map((i) => <Card key={i} t={drawingT(i)} k={'k-gambar' + i} p={[ex - 0.22 + (i % 2) * 0.44, 1.27 - Math.floor(i / 2) * 0.43, ez + 0.1]} s={[0.36, 0.4]} />)}
    {[4, 5, 6].map((i, k) => <Card key={i} t={drawingT(i)} k={'k-gambar' + i} p={[BX - 1.2 + k * 0.5, BALAI.h + 1.15, BALAI.z - BALAI.d / 2 + 0.08]} s={[0.38, 0.46]} />)}
  </group>;
};
const bannerT = (kind: string) => card('k-banner-' + kind, 1024, 112, (g, W, H) => {
  g.fillStyle = kind === 'puisi' ? '#2f6aa8' : '#e84a3a'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffe066'; g.fillRect(0, 0, W, 10); g.fillRect(0, H - 10, W, 10);
  g.font = `900 64px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = INK;
  const t = kind === 'puisi' ? 'LOMBA BACA PUISI ANAK' : 'LOMBA MEWARNAI ANAK'; g.strokeText(t, W / 2, H / 2 + 3); g.fillStyle = '#ffffff'; g.fillText(t, W / 2, H / 2 + 3);
  for (const x of [40, W - 40]) { g.fillStyle = '#ffe066'; g.beginPath(); g.arc(x, H / 2, 16, 0, 7); g.fill(); }
});
export const Spanduk: React.FC<{kind: 'mewarnai' | 'puisi'}> = ({kind}) => {
  const B = BANNER;
  return <group>
    <Card t={bannerT(kind)} k={'k-banner-' + kind} p={[B.x, B.y, B.z + 0.012]} s={[B.w, B.h]} />
    <mesh geometry={BOX} position={[B.x, B.y, B.z]} scale={[B.w + 0.04, B.h + 0.04, 0.012]}><meshToonMaterial color={'#5a3a22'} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} geometry={CYL} position={[B.x + s * (B.w / 2 + 0.2), B.y + 0.12, B.z]} rotation={[0, 0, Math.PI / 2]} scale={[0.008, 0.45, 0.008]}><meshBasicMaterial color={'#2a2224'} /></mesh>)}
  </group>;
};

// ---------------- the birthday dream ----------------
const dreamT = () => once('k-dream', () => { const c = cv(1024, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#b89ae8'); gr.addColorStop(0.55, '#f2b8d8'); gr.addColorStop(1, '#ffe4c8'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  const rnd = R(5); for (let i = 0; i < 60; i++) { const x = rnd() * 1024, y = rnd() * 380, r = 3 + rnd() * 6; g.fillStyle = `rgba(255,255,255,${0.5 + rnd() * 0.5})`; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * 0.4 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
  for (let i = 0; i < 9; i++) { const x = rnd() * 1024, y = 360 + rnd() * 120; g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); for (let k = 0; k < 5; k++) g.arc(x + k * 26, y + Math.sin(k) * 8, 26, 0, 7); g.fill(); }
  return tex(c); });
const ultahT = () => card('k-ultah', 1024, 192, (g, W, H) => {
  const cols = ['#f05a8a', '#f2c234', '#5ab4e0', '#6ac04a', '#a86ae8'], t = 'SELAMAT ULANG TAHUN DEWI';
  g.font = `900 78px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  let x = W / 2 - g.measureText(t).width / 2;
  for (let i = 0; i < t.length; i++) { const ch = t[i], w = g.measureText(ch).width; g.save(); g.translate(x + w / 2, H / 2 + Math.sin(i * 0.9) * 10); g.rotate(Math.sin(i * 1.7) * 0.08);
    g.lineWidth = 14; g.strokeStyle = INK; g.strokeText(ch, 0, 0); g.fillStyle = cols[i % cols.length]; g.fillText(ch, 0, 0); g.restore(); x += w; }
});
const buntingT = () => card('k-bunting', 1024, 128, (g, W) => {
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 14); g.quadraticCurveTo(W / 2, 40, W, 14); g.stroke();
  const cols = ['#f05a8a', '#f2c234', '#5ab4e0', '#6ac04a', '#a86ae8'];
  for (let i = 0; i < 16; i++) { const x = 20 + i * (W - 40) / 15, y = 14 + Math.sin(Math.PI * x / W) * 26; g.beginPath(); g.moveTo(x - 26, y); g.lineTo(x + 26, y); g.lineTo(x, y + 70); g.closePath(); g.fillStyle = cols[i % 5]; g.fill(); g.lineWidth = 4; g.stroke(); }
});
const balonT = (c: string) => card('k-balon' + c, 128, 256, (g) => {
  g.beginPath(); g.ellipse(64, 80, 54, 68, 0, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(44, 56, 12, 22, -0.4, 0, 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill();
  g.beginPath(); g.moveTo(58, 148); g.lineTo(70, 148); g.lineTo(64, 158); g.closePath(); g.fillStyle = c; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(64, 158); g.bezierCurveTo(50, 190, 78, 215, 64, 252); g.lineWidth = 3; g.stroke();
});
let PESTA_M: THREE.Object3D[] | null = null;
let DREAM_MAT: THREE.MeshBasicMaterial | null = null;
export const Pesta: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  if (!PESTA_M) {
    const b = new Build(), D = DROOM, T = TABLE;
    b.box('col', '#f6e0ee', [DX, -0.012, (D.z0 + D.z1) / 2], [D.x1 - D.x0 + 6, 0.02, D.z1 - D.z0 + 6]);
    for (let i = -4; i <= 4; i++) for (let k = -1; k <= 4; k++) if ((i + k) % 2 === 0) b.box('col', '#fbeef6', [DX + i * 0.9, -0.0005, k * 0.9], [0.9, 0.002, 0.9]);   // checker floor, a hair below 0
    b.box('col', '#f8d8e8', [DX, 1.6, D.z0], [D.x1 - D.x0, 3.2, 0.1]);   // a low back wall the backdrop rises behind
    // the table, a pink tablecloth with a frill
    b.box('col', '#f4f0f8', [T.x, T.h - 0.02, T.z], [T.w, 0.04, T.d]); b.box('col', '#f8b8d0', [T.x, T.h - 0.2, T.z + T.d / 2 + 0.01], [T.w + 0.02, 0.36, 0.02]);
    for (const s of [-1, 1]) b.box('col', '#f8b8d0', [T.x + s * (T.w / 2 + 0.01), T.h - 0.2, T.z], [0.02, 0.36, T.d]);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('col', '#c8a0b8', [T.x + sx * (T.w / 2 - 0.06), (T.h - 0.4) / 2, T.z + sz * (T.d / 2 - 0.06)], [0.05, T.h - 0.4, 0.05]);
    // plates, a jug of syrup, gifts
    for (const x of [0.15, 0.45]) b.add('col', CYL, '#ffffff', [T.x + x, T.h + 0.008, T.z + 0.12], [0.1, 0.012, 0.1]);
    b.add('col', CYL, '#e84a6a', [T.x + 0.52, T.h + 0.1, T.z - 0.18], [0.05, 0.18, 0.05]);
    for (const [x, z, s, c] of [[DX + 1.0, -1.9, 0.32, '#5ab4e0'], [DX + 1.4, -1.85, 0.24, '#f2c234'], [DX - 1.5, -1.9, 0.3, '#6ac04a']] as [number, number, number, string][]) {
      b.box('col', c, [x, s / 2, z], [s, s, s]); b.box('col', '#f05a8a', [x, s / 2, z], [s + 0.01, s + 0.01, 0.05]); b.box('col', '#f05a8a', [x, s / 2, z], [0.05, s + 0.01, s + 0.01]); }
    PESTA_M = meshes(b, MATS());
  }
  if (!DREAM_MAT) DREAM_MAT = new THREE.MeshBasicMaterial({map: dreamT(), toneMapped: false, fog: false, side: THREE.DoubleSide});
  const sway = (i: number) => 0.04 * Math.sin(f * 0.06 + i * 1.7);
  return <group>
    <Prims list={PESTA_M} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[DX, 5, -9]} scale={[40, 22, 1]} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[DX - 12, 5, 2]} rotation={[0, Math.PI / 2, 0]} scale={[36, 22, 1]} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[DX + 12, 5, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[36, 22, 1]} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[DX, 5, 14]} rotation={[0, Math.PI, 0]} scale={[40, 22, 1]} />
    <Card t={ultahT()} k={'k-ultah'} p={[DX, 2.45, DROOM.z0 + 0.07]} s={[3.8, 0.71]} />
    <Card t={buntingT()} k={'k-bunting'} p={[DX, 2.95, DROOM.z0 + 0.08]} s={[6.5, 0.8]} />
    {([[-2.4, '#f05a8a'], [-2.0, '#f2c234'], [2.1, '#5ab4e0'], [2.5, '#a86ae8'], [-3.1, '#6ac04a'], [3.2, '#f05a8a']] as [number, string][]).map(([x, c], i) => {
      const p: V3 = [DX + x, 1.75 + (i % 2) * 0.3 + sway(i), DROOM.z0 + 0.35 + (i % 3) * 0.15];
      return <group key={i} position={p} rotation={[0, yawTo(p, cam), sway(i + 3)]}><Card t={balonT(c)} k={'k-balon' + c} s={[0.42, 0.84]} /></group>; })}
  </group>;
};
/** the cake: k[i] = vanish progress of candle i (0 = burning, 0..1 = hopping up and shrinking away, 1 = gone) */
const flameT = () => card('k-api', 64, 128, (g) => { g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 70, 32, 120); g.quadraticCurveTo(6, 70, 32, 6); g.fillStyle = '#ffb02a'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#e85a1a'; g.stroke();
  g.beginPath(); g.moveTo(32, 40); g.quadraticCurveTo(44, 84, 32, 112); g.quadraticCurveTo(20, 84, 32, 40); g.fillStyle = '#fff4b0'; g.fill(); });
const CAKE_M = {base: lookToon({color: '#fbe0ec'}), top: lookToon({color: '#f8a8c8'}), drip: lookToon({color: '#ffffff'}), cherry: lookToon({color: '#e8203a'}), stripe: [lookToon({color: '#5ab4e0'}), lookToon({color: '#f2c234'}), lookToon({color: '#6ac04a'}), lookToon({color: '#f05a8a'})]};
export const Kue: React.FC<{k: number[]; f: number; cam: THREE.Vector3; s?: number; p?: V3}> = ({k, f, cam, s = 1, p = CAKE}) => {
  const L = LILIN.map(([x, y, z]): V3 => [p[0] + (x - CAKE[0]) * s, p[1] + (y - CAKE[1]) * s, p[2] + (z - CAKE[2]) * s]);
  return <group>
    <mesh geometry={CYL} material={CAKE_M.base} position={[p[0], p[1] + 0.085 * s, p[2]]} scale={[0.27 * s, 0.17 * s, 0.27 * s]} castShadow />
    <mesh geometry={CYL} material={CAKE_M.drip} position={[p[0], p[1] + 0.16 * s, p[2]]} scale={[0.278 * s, 0.03 * s, 0.278 * s]} />
    <mesh geometry={CYL} material={CAKE_M.top} position={[p[0], p[1] + 0.235 * s, p[2]]} scale={[0.19 * s, 0.13 * s, 0.19 * s]} castShadow />
    <mesh geometry={CYL} material={CAKE_M.drip} position={[p[0], p[1] + 0.295 * s, p[2]]} scale={[0.196 * s, 0.025 * s, 0.196 * s]} />
    <mesh geometry={SPH} material={CAKE_M.cherry} position={[p[0], p[1] + 0.33 * s, p[2] + 0.07 * s]} scale={[0.03 * s, 0.03 * s, 0.03 * s]} />
    {L.map(([x, y, z], i) => { const v = k[i] ?? 0; if (v >= 1) return null;
      const up = v > 0 ? 0.22 * Math.sin(Math.min(1, v * 1.4) * Math.PI / 2) * s : 0, sc = v > 0.55 ? 1 - (v - 0.55) / 0.45 : 1, fl = 0.85 + 0.15 * Math.sin(f * 0.9 + i * 2.1);
      const q: V3 = [x, y + up, z];
      return <group key={i}>
        <mesh geometry={CYL} material={CAKE_M.stripe[i % 4]} position={[q[0], q[1] + 0.015 * s, q[2]]} scale={[0.019 * s * sc, 0.13 * s * sc, 0.019 * s * sc]} />
        <group position={[q[0], q[1] + 0.095 * s * sc, q[2]]} rotation={[0, yawTo(q, cam), 0.15 * Math.sin(f * 0.7 + i)]}><Card t={flameT()} k={'k-api'} s={[0.05 * s * sc, 0.095 * s * sc * fl]} add ro={5} /></group>
      </group>; })}
  </group>;
};
/** the hourglass of "umurnya pendek": k = how much sand has run down (0 = all on top, 1 = empty top) */
const jamT = (n: number) => card('k-jam' + n, 256, 384, (g, W, H) => {
  const k = n / 10;
  g.lineJoin = 'round'; g.fillStyle = '#8a5a32'; g.strokeStyle = INK; g.lineWidth = 9;
  for (const y of [20, H - 50]) { g.beginPath(); g.rect(24, y, W - 48, 30); g.fill(); g.stroke(); }
  const glass = () => { g.beginPath(); g.moveTo(52, 50); g.lineTo(W - 52, 50); g.quadraticCurveTo(W - 52, 150, W / 2 + 10, H / 2); g.quadraticCurveTo(W - 52, H - 150, W - 52, H - 50); g.lineTo(52, H - 50); g.quadraticCurveTo(52, H - 150, W / 2 - 10, H / 2); g.quadraticCurveTo(52, 150, 52, 50); g.closePath(); };
  g.save(); glass(); g.clip(); g.fillStyle = 'rgba(220,240,255,.55)'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f2c234'; const top = (1 - k), yt = H / 2 - 120 * top; if (top > 0.02) g.fillRect(0, yt, W, H / 2 - yt);
  const yb = H - 50 - 130 * k; g.beginPath(); g.moveTo(40, H - 50); g.lineTo(40, yb + 20); g.quadraticCurveTo(W / 2, yb - 20, W - 40, yb + 20); g.lineTo(W - 40, H - 50); g.fill();
  if (k < 0.98) { g.fillRect(W / 2 - 4, H / 2 - 4, 8, H / 2 - 50 - (H - 50 - yb) + 30); }
  g.restore(); glass(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(70, 70); g.quadraticCurveTo(76, 130, 100, 160); g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
  for (const x of [34, W - 34]) { g.beginPath(); g.rect(x - 7, 50, 14, H - 100); g.fillStyle = '#7a4a2a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
});
export const JamPasir: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3; s?: number; pop?: number}> = ({p, k, f, cam, s = 0.34, pop = 1}) => {
  if (pop <= 0.01) return null; const n = Math.round(Math.min(1, Math.max(0, k)) * 10), sc = s * (pop < 1 ? (pop < 0.7 ? pop / 0.7 * 1.15 : 1.15 - (pop - 0.7) / 0.3 * 0.15) : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0.12 * Math.sin(f * 0.5) * (k > 0.6 ? 1 : 0.4)]}><Card t={jamT(n)} k={'k-jam' + n} s={[sc * 0.667, sc]} ro={5} /></group>;
};
/** thought bubbles: 'perut' = germs marching from fingertips into a mouth, a sore belly; 'rusak' = a chewed, cracked nail */
const bubbleT = (kind: string) => card('k-bubble-' + kind, 640, 512, (g, W, H) => {
  g.fillStyle = INK; for (const [x, y, r] of [[W * 0.18, H * 0.92, 20], [W * 0.26, H * 0.8, 30]]) { g.beginPath(); g.arc(x, y, r + 7, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; for (const [x, y, r] of [[W * 0.18, H * 0.92, 20], [W * 0.26, H * 0.8, 30]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  const cx = W * 0.58, cy = H * 0.4, rx = W * 0.38, ry = H * 0.33;
  g.save(); g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; g.moveTo(x + 58, y); g.arc(x, y, 58, 0, 7); } g.fillStyle = INK; g.fill();
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill(); g.restore();
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; g.moveTo(x + 50, y); g.arc(x, y, 50, 0, 7); } g.fillStyle = '#ffffff'; g.fill();
  g.beginPath(); g.ellipse(cx, cy, rx - 4, ry - 4, 0, 0, 7); g.fill();
  const germ = (x: number, y: number, r: number, c: string) => { g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, q = k % 2 ? r * 0.8 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#fff'; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * r * 0.3, y - r * 0.15, r * 0.22, 0, 7); g.fill(); g.stroke(); } g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * r * 0.3, y - r * 0.1, r * 0.1, 0, 7); g.fill(); } };
  if (kind === 'perut') {
    // a little belly with a frown and swirls, germs going into a mouth on the left
    g.beginPath(); g.ellipse(cx + 70, cy + 20, 95, 85, 0, 0, 7); g.fillStyle = '#f8d8c0'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(cx + 70, cy + 20, 8, 0, 7); g.fillStyle = INK; g.fill();
    g.lineWidth = 6; g.strokeStyle = '#7a3a8a'; for (let i = 0; i < 2; i++) { g.beginPath(); for (let a = 0; a < 9; a += 0.2) { const r = 6 + a * 4.2; g.lineTo(cx + 40 + i * 70 + Math.cos(a) * r, cy + 5 + Math.sin(a) * r); } g.stroke(); }
    germ(cx - 120, cy - 50, 26, '#7ac040'); germ(cx - 70, cy - 10, 22, '#a86ae8'); germ(cx + 100, cy - 60, 20, '#5ab4e0'); germ(cx + 5, cy + 70, 22, '#7ac040');
    g.font = `900 46px ${FONT}`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = INK; g.strokeText('ADUH!', cx - 80, cy + 120); g.fillStyle = '#ff6a3a'; g.fillText('ADUH!', cx - 80, cy + 120);
  } else {
    // a fingertip with a chewed, jagged nail and a crack
    g.beginPath(); g.moveTo(cx - 150, cy + 150); g.lineTo(cx - 150, cy - 40); g.quadraticCurveTo(cx - 150, cy - 160, cx, cy - 160); g.quadraticCurveTo(cx + 150, cy - 160, cx + 150, cy - 40); g.lineTo(cx + 150, cy + 150); g.closePath();
    g.fillStyle = '#f0c8a8'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(cx - 95, cy + 60); g.lineTo(cx - 95, cy - 50); g.lineTo(cx - 70, cy - 80); g.lineTo(cx - 45, cy - 55); g.lineTo(cx - 20, cy - 92); g.lineTo(cx + 10, cy - 60); g.lineTo(cx + 40, cy - 88); g.lineTo(cx + 70, cy - 58); g.lineTo(cx + 95, cy - 75); g.lineTo(cx + 95, cy + 60); g.quadraticCurveTo(cx, cy + 90, cx - 95, cy + 60); g.closePath();
    g.fillStyle = '#fbe0e4'; g.fill(); g.lineWidth = 7; g.stroke();
    g.beginPath(); g.moveTo(cx + 10, cy - 60); g.lineTo(cx - 5, cy - 10); g.lineTo(cx + 15, cy + 20); g.lineWidth = 6; g.strokeStyle = '#c83a3a'; g.stroke();
    germ(cx + 160, cy - 110, 22, '#7ac040'); germ(cx - 170, cy - 120, 20, '#a86ae8');
  }
});
export const Gelembung2: React.FC<{p: V3; kind: 'perut' | 'rusak'; k: number; cam: THREE.Vector3; s?: number}> = ({p, kind, k, cam, s = 0.62}) => {
  if (k <= 0.01) return null; const sc = s * (k < 0.2 ? k / 0.2 * 1.1 : k < 0.3 ? 1.1 - (k - 0.2) : k > 0.9 ? (1 - k) / 0.1 : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={bubbleT(kind)} k={'k-bubble-' + kind} s={[sc * 1.25, sc]} ro={4} /></group>;
};
/** the pillow pulled onto Dewi's lap after the dream: a soft box in front of her hands */
const BANTAL_M = lookToon({color: '#f8d8e4'}), BANTAL_M2 = lookToon({color: '#e8a8c0'});
export const BantalPangku: React.FC<{p: V3; k: number}> = ({p, k}) => k <= 0.01 ? null : <group position={[p[0], p[1] + 0.1 * (1 - k), p[2]]} scale={[k, k, k]}>
  <mesh geometry={SPH} material={BANTAL_M} scale={[0.19, 0.075, 0.08]} castShadow /><mesh geometry={BOX} material={BANTAL_M2} position={[0, 0, 0.078]} scale={[0.22, 0.01, 0.008]} /></group>;
const kilauT = () => card('k-kilau', 128, 128, (g) => { g.translate(64, 64); g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 12 : 56; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = '#fff8c0'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#e8b830'; g.stroke(); });
export const Kilau: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3}> = ({p, k, f, cam}) => {
  if (k <= 0.01) return null;
  return <group>{[0, 1, 2].map((i) => { const ph = (f * 0.12 + i * 2.1) % (Math.PI * 2), s = 0.07 * k * Math.max(0, Math.sin(ph)); if (s < 0.005) return null;
    const q: V3 = [p[0] + [-0.07, 0.06, 0.0][i], p[1] + [0.04, 0.09, -0.05][i], p[2] + 0.04]; return <group key={i} position={q} rotation={[0, yawTo(q, cam), ph]}><Card t={kilauT()} k={'k-kilau'} s={[s, s]} add ro={6} /></group>; })}</group>;
};

// ---------------- the thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c83a5a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENGGIGIT</div>
    <div style={{fontSize: 120 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>KUKU,</div>
    <div style={{fontSize: 92 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>NANTI UMURNYA</div>
    <div style={{fontSize: 108 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>PENDEK!</div>
  </div>;
};
void NOINK;
