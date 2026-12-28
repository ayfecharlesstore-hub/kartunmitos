// KIT - "Jangan Tidur di Bawah Pohon Beringin, Nanti Ditempeli": the village alun-alun at midday, in the kampung kit's language (flat
// toon solids with vertex colours, painted canvas cards, dark ink).
//   Alun       - the grass field with the beringin's shade, the old beringin (buttressed trunk, surface roots, limbs, a huge dark canopy,
//                a curtain of hanging aerial roots on its north / west / east sides), the balai desa (an open pendopo with a joglo roof,
//                a sign, a kentongan, a potted plant), a fallen dead branch, the dirt road, village houses, palms and banana plants round
//   SwayRoots  - the near aerial roots that swing in the wind ("Akar beringin bergoyang")
//   Sky        - a seamless hot midday sky (siang), a golden afternoon (sore)
//   Kambing    - a cartoon goat card (stand / eat / walk / tug / chew / mbeek), with a torn piece of sarung in its mouth when asked
//   SarungTarik- the green-checked sarung stretched from Jaka's hip to the goat's mouth (a camera-facing strip)
//   PotDaun    - the potted plant's leaves (eaten away by a goat)
//   RootAnts, UlarKecil - ants along a surface root, a little green snake peeking out between the roots (not scary)
//   Penunggu   - the legend's little white "penunggu" wisp (kind cartoon, eyes only) and Kabut, a pale mist
//   ThumbTitle - the thumbnail title
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, CONE, PLANE, palm, banana} from '../../engine/kits/kampung/kampung';
import {meshes, Prims, card, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {TREE, BALAI, POT, BRANCH, ROOTS, SWAY_ROOTS, ANTS_ROOT, SNAKE_HOLE, type V3} from './beringinData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---------------- painted textures (white base: vertex colours tint them) ----------------
function paintSpeck(seed: number, dots: number, a: number) { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < dots; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '60,70,30' : '255,250,220'},${a * (0.4 + rnd() * 0.6)})`; const x = rnd() * 256, y = rnd() * 256; g.fillRect(x, y, 2 + rnd() * 5, 1 + rnd() * 3); }
  return tex(c, true); }
function paintBark() { const c = cv(128, 256), g = c.getContext('2d')!, rnd = R(5); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 26; i++) { const x = rnd() * 128; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 256; y += 32) g.lineTo(x + Math.sin(y * 0.05 + i) * 6, y); g.lineWidth = 2 + rnd() * 3; g.strokeStyle = `rgba(60,40,25,${0.25 + rnd() * 0.3})`; g.stroke(); }
  return tex(c, true); }
function paintTile() { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(80,70,60,.3)'; g.lineWidth = 3;
  for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } return tex(c, true); }
function paintRoofTiles() { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) { g.fillStyle = 'rgba(80,30,15,.28)'; g.fillRect(0, y, 128, 3); for (let x = (y / 16 % 2) * 12; x < 128; x += 24) { g.fillStyle = 'rgba(80,30,15,.18)'; g.fillRect(x, y, 2, 16); } } return tex(c, true); }

// ---------------- builders ----------------
function beringin(b: Build) {
  const {x, z} = TREE, rnd = R(808);
  // trunk: a fat core plus buttress columns fused round it (bark texture), splitting into limbs at ~3.6 m
  b.add('bark', CYL, '#6e5a44', [x, 2.0, z], [TREE.r, 4.0, TREE.r], [0, 0, 0], [1.2, 2]);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + 0.2, r = TREE.r * 0.78, rr = 0.26 + rnd() * 0.16, h = 2.6 + rnd() * 1.4;
    b.add('bark', CYL, ['#6a5640', '#75604a', '#5e4c38'][i % 3], [x + Math.cos(a) * r, h / 2, z + Math.sin(a) * r], [rr, h, rr], [Math.sin(a) * 0.08, 0, -Math.cos(a) * 0.08], [1, 2]); }
  // surface roots snaking out over the ground (low: kept under 0.12 m)
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + rnd() * 0.3, len = 1.3 + rnd() * 1.3, r0 = TREE.r + len / 2 - 0.25;
    if (Math.abs(a - Math.PI / 2) < 0.5) continue;   // none under Jaka
    b.add('bark', CYL, '#5e4c38', [x + Math.cos(a) * r0, 0.0, z + Math.sin(a) * r0], [0.055, len, 0.1], [0, -a, Math.PI / 2], [1, 1]); }
  b.add('bark', CYL, '#5e4c38', [ANTS_ROOT[0], 0.0, ANTS_ROOT[2]], [0.07, 1.5, 0.11], [0, 0.12, Math.PI / 2], [1, 1]);   // the root the ants walk along
  // limbs
  const tips: V3[] = [];
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + rnd() * 0.4, len = 3.4 + rnd() * 1.2, tilt = 0.85 + rnd() * 0.25;
    const cx = x + Math.cos(a) * Math.sin(tilt) * len / 2, cz = z + Math.sin(a) * Math.sin(tilt) * len / 2, cy = 3.6 + Math.cos(tilt) * len / 2;
    b.add('bark', CYL, '#6a5640', [cx, cy, cz], [0.22, len, 0.22], [Math.sin(a) * tilt, 0, -Math.cos(a) * tilt], [1, 2]);
    tips.push([x + Math.cos(a) * Math.sin(tilt) * len, 3.6 + Math.cos(tilt) * len, z + Math.sin(a) * Math.sin(tilt) * len]); }
  // canopy: big dark blobs (bottom ~5 m), lighter on top
  for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * (TREE.canopyR - 1.6), y = 5.9 + rnd() * 2.2, s = 1.6 + rnd() * 1.0;
    b.add('leaf', SPH, y > 7.2 ? ['#38542e', '#30502a'][i % 2] : ['#243c22', '#2a4426', '#1e3420'][i % 3], [x + Math.cos(a) * r, y, z + Math.sin(a) * r], [s, s * 0.72, s]); }
  for (const t of tips) b.add('leaf', SPH, '#22381f', [t[0], t[1] + 0.5, t[2]], [1.9, 1.2, 1.9]);
  // the curtain of hanging aerial roots (thin, dark brown), some reaching the ground
  for (const [rx, rz, top, bot] of ROOTS) { const len = top - bot; b.add('col', CYL, rnd() < 0.5 ? '#5a4632' : '#6a5440', [rx, bot + len / 2, rz], [0.03 + rnd() * 0.02, len, 0.03 + rnd() * 0.02]);
    if (rnd() < 0.3) b.add('col', CYL, '#6a5440', [rx + 0.12, bot + 0.4 + len / 2, rz + 0.06], [0.02, len - 0.4, 0.02]); }
  // fallen leaves in the shade
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = 1.2 + rnd() * 4; b.box('col', ['#b88a3a', '#8a6a3a', '#6a8a3a'][i % 3], [x + Math.cos(a) * r, 0.004, z + Math.sin(a) * r], [0.12, 0.006, 0.05], [0, rnd() * 3, 0]); }
}
function balai(b: Build) {
  const B = BALAI, x0 = B.x - B.w / 2, x1 = B.x + B.w / 2, z0 = B.z - B.d / 2, z1 = B.z + B.d / 2;
  b.box('col', '#c8b894', [B.x, B.h / 2 - 0.004, B.z], [B.w + 0.1, B.h - 0.008, B.d + 0.1]);           // the plinth
  b.box('tile', '#efe6d2', [B.x, B.h - 0.004, B.z], [B.w, 0.012, B.d], undefined, [1, 1]);             // the tiled floor
  for (const [w, zz, h] of [[1.6, z1 + 0.25, B.h * 0.66], [1.6, z1 + 0.55, B.h * 0.33]] as [number, number, number][]) b.box('col', '#bcae8a', [B.x + 0.6, h / 2, zz], [w, h, 0.3]);   // two steps
  // posts (soko) and the joglo roof: a wide low skirt and a steep middle
  const posts: [number, number][] = [[x0 + 0.15, z0 + 0.15], [x1 - 0.15, z0 + 0.15], [x0 + 0.15, z1 - 0.15], [x1 - 0.15, z1 - 0.15], [B.x - 0.9, B.z - 0.7], [B.x + 0.9, B.z - 0.7], [B.x - 0.9, B.z + 0.7], [B.x + 0.9, B.z + 0.7]];
  for (const [px, pz] of posts) { b.box('col', '#7a4a2a', [px, B.h + (B.post + 0.9 - B.h) / 2, pz], [0.16, B.post + 0.9 - B.h, 0.16]); b.box('col', '#5a3420', [px, B.h + 0.06, pz], [0.24, 0.12, 0.24]); }
  b.box('col', '#6a3e22', [B.x, B.post + 0.05, B.z], [B.w + 0.1, 0.14, B.d + 0.1]);   // the ring beam
  const skirt = (s: number, alongX: boolean) => { const L = alongX ? B.w + 1.4 : B.d + 1.4, run = 1.5, rise = 0.55, sl = Math.hypot(run, rise), a = Math.atan2(rise, run);
    if (alongX) b.box('roof', '#b8562e', [B.x, B.post + 0.15 + rise / 2, B.z + s * (B.d / 2 + 0.7 - run / 2)], [L, 0.08, sl], [-s * a, 0, 0], [2, 2]);
    else b.box('roof', '#a84e2a', [B.x + s * (B.w / 2 + 0.7 - run / 2), B.post + 0.15 + rise / 2, B.z], [sl, 0.08, L], [0, 0, s * a], [2, 2]); };
  for (const s of [-1, 1]) { skirt(s, true); skirt(s, false); }
  const top = B.post + 0.7;
  b.box('roof', '#c0602e', [B.x, top + 0.02, B.z], [B.w - 1.0, 0.06, B.d - 1.0], undefined, [2, 2]);
  for (const s of [-1, 1]) { b.box('roof', '#b8562e', [B.x, top + 0.75, B.z + s * 0.75], [B.w - 1.2, 0.08, 1.85], [-s * 1.0, 0, 0], [2, 2]);
    b.box('roof', '#a84e2a', [B.x + s * (B.w / 2 - 0.6 - 0.25), top + 0.55, B.z], [0.9, 0.08, 1.6], [0, 0, s * 0.95], [2, 2]); }
  b.box('col', '#7a3a1e', [B.x, top + 1.42, B.z], [B.w - 1.0, 0.12, 0.14]);   // ridge
  // a kentongan hanging on the front-left post, a bench inside
  b.add('col', CYL, '#9a6a3a', [x0 + 0.15, 1.35, z1 + 0.02], [0.09, 0.55, 0.09]); b.box('col', '#2a1a10', [x0 + 0.15, 1.35, z1 + 0.11], [0.02, 0.32, 0.01]);
  b.box('col', '#a87a48', [B.x - 0.6, B.h + 0.22, B.z - 1.2], [2.2, 0.06, 0.45]); for (const s of [-1, 1]) b.box('col', '#8a5a32', [B.x - 0.6 + s * 0.95, B.h + 0.1, B.z - 1.2], [0.06, 0.2, 0.4]);
  // the potted plant's pot on the floor's front edge (leaves: PotDaun)
  b.add('col', CYL, '#b8643a', [POT[0], POT[1] + 0.13, POT[2]], [0.15, 0.26, 0.15]); b.add('col', CYL, '#9a4e2a', [POT[0], POT[1] + 0.26, POT[2]], [0.17, 0.04, 0.17]);
}
function houseBack(b: Build, x: number, z: number, w: number, wall: string, roof: string, face: 1 | -1 = 1) {
  b.box('col', wall, [x, 1.3, z], [w, 2.6, 3]); b.box('col', '#5a3a2a', [x + w * 0.2, 1.0, z + face * 1.52], [0.85, 2.0, 0.04]);
  b.box('col', '#3a5a7a', [x - w * 0.22, 1.5, z + face * 1.52], [0.9, 0.7, 0.04]);
  for (const s of [-1, 1]) b.box('roof', roof, [x, 3.15, z + s * 0.85], [w + 0.5, 0.1, 2.15], [s * 0.6, 0, 0], [2, 2]);
}
function branch(b: Build) {   // a fallen dead limb: grey-brown, cracked end, a few dry leaves
  const [x, , z] = BRANCH;
  b.add('bark', CYL, '#7a6a58', [x, 0.09, z], [0.09, 2.2, 0.09], [Math.PI / 2, 0.35, Math.PI / 2], [1, 1]);
  b.add('bark', CYL, '#7a6a58', [x + 0.35, 0.08, z - 0.35], [0.05, 0.9, 0.05], [Math.PI / 2, -0.6, Math.PI / 2], [1, 1]);
  b.add('bark', CYL, '#7a6a58', [x - 0.5, 0.08, z + 0.3], [0.04, 0.7, 0.04], [Math.PI / 2, 1.0, Math.PI / 2], [1, 1]);
  b.box('col', '#e8d8b8', [x + 1.02, 0.09, z - 0.38], [0.05, 0.16, 0.16], [0, 0.35, 0]);   // the pale broken end
  const rnd = R(55); for (let i = 0; i < 12; i++) b.box('col', ['#a8823a', '#8a6a3a'][i % 2], [x - 0.9 + rnd() * 1.8, 0.05 + rnd() * 0.08, z + (rnd() - 0.5) * 0.7], [0.12, 0.01, 0.06], [rnd(), rnd() * 3, 0]);
}

let ALUN_M: THREE.Object3D[] | null = null;
const MATS = () => ({
  col: lookToon({vertexColors: true}), leaf: lookToon({vertexColors: true}), roof: lookToon({map: paintRoofTiles(), vertexColors: true}),
  bark: lookToon({map: paintBark(), vertexColors: true}), tile: lookToon({map: paintTile(), vertexColors: true}),
  grass: lookToon({map: paintSpeck(7, 900, 0.5), vertexColors: true}), dirt: lookToon({map: paintSpeck(11, 1400, 0.35), vertexColors: true}),
}) as Record<string, THREE.Material>;
function buildAlun() {
  const b = new Build(), rnd = R(2027);
  // ---- ground (tops a few mm below 0, never coplanar with the engine's ground layers or each other) ----
  b.box('grass', '#9cb85a', [0, -0.03, 0], [120, 0.04, 100], undefined, [3, 3]);
  b.add('grass', CYL, '#6f9446', [TREE.x, -0.008, TREE.z + 0.3], [5.6, 0.004, 5.2], [0, 0, 0], [3, 3]);   // the cool shade under the canopy
  b.box('dirt', '#c8a676', [0, -0.006, 9.0], [120, 0.012, 3.0], undefined, [2, 2]);                        // the dirt road along the south edge
  b.box('dirt', '#c4a272', [BALAI.x + 0.6, -0.007, 4.5], [1.2, 0.012, 8.0], undefined, [2, 2]);           // the path from the road to the balai
  // ---- the tree, the balai, the branch ----
  beringin(b); balai(b); branch(b);
  // ---- around the field: houses across the road (south), behind the tree (north), east; palms, banana plants, a flagpole ----
  for (const [x, z, w, wall, roof] of [[-12, 13.5, 5, '#f2e6c8', '#b8562e'], [-5.5, 14, 6, '#e8d8b0', '#a84a2a'], [1.5, 13.6, 5.5, '#d8e8d0', '#b8562e'], [8.5, 14, 6, '#f4ead6', '#9a4a2a'], [15, 13.4, 5, '#f0dccc', '#b8562e']] as [number, number, number, string, string][]) houseBack(b, x, z, w, wall, roof, -1);
  for (const [x, z, w, wall, roof] of [[-9, -12.5, 6, '#e8e0c8', '#a84a2a'], [-1, -13, 6, '#f2e6c8', '#b8562e'], [7.5, -12.4, 5.5, '#dce8d4', '#9a4a2a']] as [number, number, number, string, string][]) houseBack(b, x, z, w, wall, roof, 1);
  for (const [x, z] of [[15, -4], [16, 4]] as [number, number][]) { b.box('col', '#f0e4cc', [x, 1.3, z], [3, 2.6, 5]); for (const s of [-1, 1]) b.box('roof', '#b8562e', [x + s * 0.85, 3.15, z], [2.15, 0.1, 5.5], [0, 0, -s * 0.6], [2, 2]); }
  for (const [x, z] of [[-13, 6], [12, -8], [13, 7.5], [-12.5, -6.5], [5.5, -10], [-4.5, -10.5], [11, 11.2], [-9, 11.2]] as [number, number][]) palm(b, [x, 0, z], 0.95 + ((Math.abs(x) * 7) % 3) * 0.04);
  for (const [x, z] of [[9.5, 6.5], [-10.5, 3.0], [10.5, -2.5], [-3.6, 11.0]] as [number, number][]) banana(b, [x, 0, z]);
  { const fx = -5.6, fz = 6.6; b.add('col', CYL, '#e8e8e8', [fx, 3.5, fz], [0.05, 7, 0.05]); b.add('col', SPH, '#d8b030', [fx, 7.05, fz], [0.09, 0.09, 0.09]);
    b.box('col', '#d03028', [fx + 0.48, 6.55, fz], [0.9, 0.3, 0.01]); b.box('col', '#f6f2ea', [fx + 0.48, 6.25, fz], [0.9, 0.3, 0.01]);
    b.box('col', '#d8cdb4', [fx, 0.08, fz], [0.8, 0.16, 0.8]); }
  for (let i = 0; i < 40; i++) { const x = (rnd() - 0.5) * 26, z = -6 + rnd() * 13; if (Math.hypot(x - TREE.x, z - TREE.z) < 6.5) continue; b.add('col', SPH, ['#86a84a', '#7a9a40'][i % 2], [x, 0.0, z], [0.25, 0.1, 0.25]); }   // grass tufts
  return meshes(b, MATS());
}
export const Alun: React.FC = () => {
  if (!ALUN_M) { ALUN_M = buildAlun();
    // the big floors take no sun shadows (11_pantai lesson: the ground flashed when the shadow camera followed a low camera)
    for (const o of ALUN_M) { const m = o as THREE.Mesh; const g = m.geometry; g.computeBoundingBox(); const s = new THREE.Vector3(); g.boundingBox!.getSize(s); if (s.x > 14 && s.y < 0.2) m.receiveShadow = false; } }
  return <Prims list={ALUN_M} />;
};
/** the BALAI DESA sign: a board on two posts in front of the pendopo, facing the field (+z) */
const signT = () => card('t-balai-sign', 512, 160, (g) => { g.fillStyle = '#2f6a4a'; g.fillRect(0, 0, 512, 160); g.lineWidth = 10; g.strokeStyle = '#f2e6c8'; g.strokeRect(10, 10, 492, 140);
  g.fillStyle = '#fff'; g.font = `900 58px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BALAI DESA', 256, 66); g.font = `700 30px ${FONT}`; g.fillText('SUKAMAJU', 256, 118); });
export const BalaiSign: React.FC = () => { const x = BALAI.x - 1.4, z = BALAI.z + BALAI.d / 2 + 1.1;
  return <group>{[-0.62, 0.62].map((s) => <mesh key={s} geometry={BOX} position={[x + s, 0.6, z]} scale={[0.07, 1.2, 0.07]}><meshToonMaterial color={'#5a3a22'} /></mesh>)}
    <Card t={signT()} k={'t-balai-sign'} p={[x, 1.25, z + 0.045]} s={[1.5, 0.47]} /></group>; };

// ---------------- the swaying roots ----------------
const ROOT_M = new THREE.MeshToonMaterial({color: '#5e4a36'});
export const SwayRoots: React.FC<{k: number; f: number}> = ({k, f}) => <group>{SWAY_ROOTS.map(([x, z, top, bot], i) => {
  const len = top - bot, a = k * (0.09 + 0.03 * (i % 3)) * Math.sin(f * 0.16 + i * 1.3), b2 = k * 0.05 * Math.sin(f * 0.11 + i);
  return <group key={i} position={[x, top, z]} rotation={[b2, 0, a]}><mesh geometry={CYL} material={ROOT_M} position={[0, -len / 2, 0]} scale={[0.035, len, 0.035]} castShadow /></group>; })}</group>;

// ---------------- sky ----------------
const SKY = new Map<string, THREE.MeshBasicMaterial>();
const SKYC: Record<string, [string, string, string]> = {siang: ['#2f8ee0', '#8cc8f2', '#e4f4fc'], sore: ['#5c9ed8', '#f6cf94', '#fde6c0']};
export const Sky: React.FC<{kind: 'siang' | 'sore'; cam: THREE.Vector3}> = ({kind, cam}) => {
  let m = SKY.get(kind);
  if (!m) { const [top, mid, bot] = SKYC[kind], c = cv(64, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.62, mid); gr.addColorStop(1, bot);
    g.fillStyle = gr; g.fillRect(0, 0, 64, 512); m = new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.BackSide, depthWrite: false}); SKY.set(kind, m); }
  return <group>
    <mesh geometry={SPH} material={m} position={[cam.x, 0, cam.z]} scale={[180, 120, 180]} renderOrder={-10} />
    {kind === 'sore' ? <mesh geometry={SPH} position={[-95, 22, -40]} scale={[6, 6, 6]}><meshBasicMaterial color={'#fff0c0'} toneMapped={false} fog={false} /></mesh>
      : <mesh geometry={SPH} position={[40, 95, -60]} scale={[7, 7, 7]}><meshBasicMaterial color={'#fffbe6'} toneMapped={false} fog={false} /></mesh>}
  </group>;
};

// ---------------- the goat ----------------
export type GoatPose = 'stand' | 'eat' | 'walk' | 'tug' | 'chew' | 'mbeek';
/** goat card, side view facing right; 512 x 400, the hooves on y 380. step = walk phase 0/1, jaw = chew phase 0/1, cloth = a sarung piece */
function goatTex(pose: GoatPose, step: number, jaw: number, cloth: boolean, coat: string, patch: string, blink: boolean) {
  return card(`goat:${pose}:${step}:${jaw}:${cloth}:${coat}:${blink}`, 512, 400, (g) => {
    g.lineJoin = 'round'; g.lineCap = 'round';
    const ink = (w = 9) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
    const fill = (c: string, w = 9) => { g.fillStyle = c; g.fill(); ink(w); };
    // legs (back pair darker), hooves
    const legs: [number, number][] = [[150, 0], [196, 1], [300, 0], [346, 1]];
    for (const [x, o] of legs) { const sw = pose === 'walk' ? ((step + o) % 2 ? 16 : -16) : pose === 'tug' ? -10 : 0;
      g.beginPath(); g.moveTo(x - 12, 250); g.lineTo(x + 12, 250); g.lineTo(x + 10 + sw, 368); g.lineTo(x - 10 + sw, 368); g.closePath(); fill(o ? coat : '#d8d2c4', 7);
      g.beginPath(); g.rect(x - 12 + sw, 360, 24, 18); fill('#3a2a22', 6); }
    // tail
    g.beginPath(); g.moveTo(110, 170); g.quadraticCurveTo(84, 140, 92, 120); g.quadraticCurveTo(110, 136, 124, 168); fill(coat, 7);
    // body with brown patches
    g.beginPath(); g.ellipse(250, 200, 150, 78, 0, 0, 7); g.fillStyle = coat; g.fill();
    g.save(); g.clip(); g.fillStyle = patch; g.beginPath(); g.ellipse(200, 170, 62, 44, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(320, 236, 46, 30, -0.2, 0, 7); g.fill(); g.restore();
    g.beginPath(); g.ellipse(250, 200, 150, 78, 0, 0, 7); ink(9);
    // neck + head: down to the grass (eat / tug), level (stand / walk / chew), up (mbeek)
    const head: [number, number, number] = pose === 'eat' ? [420, 320, 0.9] : pose === 'tug' ? [420, 300, 0.55] : pose === 'mbeek' ? [430, 92, -0.45] : [438, 132, 0.05];
    const [hx, hy, ha] = head;
    g.beginPath(); g.moveTo(350, 150); g.quadraticCurveTo(hx - 40, (hy + 150) / 2 - 20, hx - 28, hy - 24); g.lineTo(hx + 10, hy + 20); g.quadraticCurveTo(hx - 20, (hy + 230) / 2, 360, 240); g.closePath(); fill(coat, 8);
    g.save(); g.translate(hx, hy); g.rotate(ha);
    // horns, ear, head, muzzle, beard, eye
    for (const k of [0, 1]) { g.beginPath(); g.moveTo(-26 + k * 12, -40); g.quadraticCurveTo(-50 + k * 10, -82, -84 + k * 14, -74); g.lineWidth = 15; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#c8b48a'; g.stroke(); }
    g.beginPath(); g.ellipse(-42, -14, 34, 15, 0.55, 0, 7); fill(patch, 7);
    g.beginPath(); g.ellipse(4, -6, 54, 42, 0.2, 0, 7); fill(coat, 8);
    g.beginPath(); g.ellipse(46, 18, 28, 24, 0.3, 0, 7); fill('#e8d8cc', 7);
    g.beginPath(); g.ellipse(58, 6, 5, 4, 0, 0, 7); g.fillStyle = INK; g.fill();
    g.beginPath(); g.moveTo(22, 36); g.lineTo(12, 78); g.lineTo(34, 44); g.closePath(); fill('#e8e2d6', 6);   // beard
    if (blink || pose === 'mbeek') { g.beginPath(); g.moveTo(-6, -18); g.quadraticCurveTo(8, -10, 22, -18); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
    else { g.beginPath(); g.ellipse(8, -18, 14, 13, 0, 0, 7); fill('#fffbe6', 5); g.beginPath(); g.rect(2, -22, 14, 8); g.fillStyle = INK; g.fill(); }   // goat's sideways pupil
    if (pose === 'mbeek') { g.beginPath(); g.ellipse(58, 30, 17, 22, 0.3, 0, 7); fill('#7a2a2a', 6); }
    else { const jy = jaw ? 34 : 28; g.beginPath(); g.moveTo(38, jy); g.quadraticCurveTo(54, jy + 6, 68, jy - 4); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    if (cloth) { // a torn green-checked rag hanging from the mouth
      g.save(); g.beginPath(); g.moveTo(44, 30); g.lineTo(76, 26); g.lineTo(84, 110 + jaw * 6); g.lineTo(72, 100); g.lineTo(64, 118); g.lineTo(52, 104); g.lineTo(40, 116); g.closePath();
      g.fillStyle = '#2f7a5a'; g.fill(); g.clip(); g.globalAlpha = 0.4; g.strokeStyle = '#f4ead6'; g.lineWidth = 3; for (let x = 40; x < 90; x += 10) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x, 120); g.stroke(); } for (let y = 30; y < 120; y += 10) { g.beginPath(); g.moveTo(40, y); g.lineTo(90, y); g.stroke(); }
      g.restore(); g.beginPath(); g.moveTo(44, 30); g.lineTo(76, 26); g.lineTo(84, 110 + jaw * 6); g.lineTo(72, 100); g.lineTo(64, 118); g.lineTo(52, 104); g.lineTo(40, 116); g.closePath(); ink(5); }
    g.restore();
    if (pose === 'mbeek') for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(hx + 60, hy + 4, 30 + i * 22, -0.9, 0.5); g.lineWidth = 7; g.strokeStyle = 'rgba(36,23,38,.75)'; g.stroke(); }
  });
}
export type GoatP = {p: V3; pose: GoatPose; dir: 1 | -1; cloth?: boolean; coat?: string; patch?: string; s?: number; seed?: number};
const GW = 0.78, GH = 0.61;   // card size (m) at s 1
/** where the goat's mouth is in the world (for the sarung strip) */
export const goatMouth = (o: GoatP, cam: THREE.Vector3): V3 => { const s = o.s ?? 1, yaw = yawTo(o.p, cam), lx = o.dir * ((o.pose === 'tug' ? 0.88 : 0.95) - 0.5) * GW * s;
  const ly = (1 - (o.pose === 'tug' ? 0.8 : o.pose === 'eat' ? 0.85 : 0.4)) * GH * s; return [o.p[0] + Math.cos(yaw) * lx, o.p[1] + ly, o.p[2] - Math.sin(yaw) * lx]; };
export const Kambing: React.FC<{o: GoatP; f: number; cam: THREE.Vector3}> = ({o, f, cam}) => {
  const sd = o.seed ?? 0, s = o.s ?? 1, step = o.pose === 'walk' ? Math.floor((f + sd) / 4) % 2 : 0, jaw = o.pose === 'chew' || o.pose === 'eat' || o.pose === 'tug' ? Math.floor((f + sd) / 4) % 2 : 0;
  const blink = (f + sd * 7) % 90 < 4, coat = o.coat ?? '#f6f2ea', patch = o.patch ?? '#8a5a3a';
  const bob = o.pose === 'walk' ? 0.012 * Math.abs(Math.sin(f * 0.8)) : 0;
  return <group position={o.p} rotation={[0, yawTo(o.p, cam), 0]}><group scale={[o.dir, 1, 1]}>
    <mesh geometry={SPH} position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[GW * s * 0.42, 0.12 * s, 0.003]}><meshBasicMaterial color={'#000'} transparent opacity={0.18} depthWrite={false} /></mesh>
    <Card t={goatTex(o.pose, step, jaw, !!o.cloth, coat, patch, blink)} k={`goat:${o.pose}:${step}:${jaw}:${!!o.cloth}:${coat}:${blink}`} p={[0, GH * s / 2 + bob, 0]} s={[GW * s, GH * s]} ro={2} /></group></group>;
};

// ---------------- the sarung stretched from Jaka to the goat's mouth ----------------
const checkT = () => card('t-sarung-check', 128, 128, (g) => { g.fillStyle = '#2f7a5a'; g.fillRect(0, 0, 128, 128); g.globalAlpha = 0.4; g.strokeStyle = '#f4ead6'; g.lineWidth = 5;
  for (let i = 8; i < 128; i += 24) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } g.globalAlpha = 1; g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(0, 0, 128, 128); });
let CLOTH_M: THREE.MeshBasicMaterial | null = null;
export const SarungTarik: React.FC<{a: V3; b: V3; w: number; cam: THREE.Vector3}> = ({a, b, w, cam}) => {
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  if (!CLOTH_M) { const t = checkT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; CLOTH_M = new THREE.MeshBasicMaterial({map: t, side: THREE.DoubleSide, toneMapped: false}); }
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), mid = A.clone().add(B).multiplyScalar(0.5), view = cam.clone().sub(mid).normalize();
  const n = d.clone().cross(view).normalize().multiplyScalar(w / 2), L = d.length();
  // a slight sag: the middle drops a little
  const M = mid.clone().add(new THREE.Vector3(0, -0.04, 0)), wa = n.clone().multiplyScalar(1.25), wb = n.clone().multiplyScalar(0.45);
  const P = [A.clone().add(wa), A.clone().sub(wa), M.clone().add(n), M.clone().sub(n), B.clone().add(wb), B.clone().sub(wb)];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P.flatMap((v) => [v.x, v.y, v.z]), 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, L * 2, 0, L * 2, 1, L * 4, 0, L * 4, 1], 2));
  geo.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4]);
  return <mesh geometry={geo} material={CLOTH_M} renderOrder={3} />;
};

// ---------------- the potted plant's leaves (k 0..1 = how much is left) ----------------
const LEAF_M = new THREE.MeshToonMaterial({color: '#3f8a3a'});
export const PotDaun: React.FC<{k: number}> = ({k}) => { const n = Math.max(2, Math.round(14 * k)), rnd = R(91);
  return <group position={[POT[0], POT[1] + 0.28, POT[2]]}>{Array.from({length: 14}, (_, i) => { const a = i * 2.4 + rnd(), r = 0.03 + rnd() * 0.08, y = 0.03 + (i / 14) * 0.26;
    return i < n ? <mesh key={i} geometry={SPH} material={LEAF_M} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={[0.075, 0.07, 0.075]} castShadow /> : null; })}</group>; };

// ---------------- ants on a root, a little snake ----------------
const antT = () => card('t-semut-b', 128, 128, (g) => { g.translate(64, 64); g.strokeStyle = INK; g.lineWidth = 5;
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(0, k * 8); g.lineTo(s * 26, k * 14 - 4); g.lineTo(s * 34, k * 20 + 4); g.stroke(); }
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, -24); g.lineTo(s * 12, -40); g.lineTo(s * 18, -46); g.stroke(); }
  for (const [y, rx, ry] of [[-22, 10, 10], [0, 9, 13], [26, 13, 18]] as [number, number, number][]) { g.beginPath(); g.ellipse(0, y, rx, ry, 0, 0, 7); g.fillStyle = '#c8401a'; g.fill(); g.lineWidth = 5; g.stroke(); } });
export const RootAnts: React.FC<{k: number; f: number; cam: THREE.Vector3}> = ({k, f, cam}) => {
  if (k <= 0) return null; const n = Math.round(22 * k), [x, , z] = ANTS_ROOT;
  return <group>{Array.from({length: n}, (_, i) => { const u = ((i / 22) + f * 0.004) % 1, p: V3 = [x - 0.65 + u * 1.3, 0.1, z + 0.06 + 0.03 * Math.sin(u * 6 + i)];
    return <group key={i} position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={antT()} k={'t-semut-b'} s={[0.075, 0.075]} rz={-Math.PI / 2 + 0.3 * Math.sin(f * 0.5 + i)} ro={5} /></group>; })}</group>;
};
const snakeT = () => card('t-ular-b', 512, 256, (g) => { g.lineJoin = 'round'; g.lineCap = 'round';
  const path = () => { g.beginPath(); g.moveTo(40, 170); g.bezierCurveTo(120, 90, 190, 230, 270, 160); g.bezierCurveTo(330, 110, 380, 120, 430, 120); };
  path(); g.lineWidth = 46; g.strokeStyle = INK; g.stroke(); path(); g.lineWidth = 34; g.strokeStyle = '#5ab04a'; g.stroke();
  path(); g.lineWidth = 10; g.strokeStyle = 'rgba(240,250,180,.6)'; g.setLineDash([16, 26]); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.ellipse(445, 118, 40, 30, 0, 0, 7); g.fillStyle = '#5ab04a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(452, 106, 11, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.stroke(); g.beginPath(); g.arc(455, 108, 5, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(484, 124); g.lineTo(504, 126); g.lineTo(510, 118); g.moveTo(504, 126); g.lineTo(510, 134); g.lineWidth = 4; g.strokeStyle = '#d0302a'; g.stroke(); });
export const UlarKecil: React.FC<{k: number; f: number; cam: THREE.Vector3}> = ({k, f, cam}) => {   // slides out from between the roots toward the south-west (k 0..1)
  if (k <= 0) return null; const u = cl(k), p: V3 = [SNAKE_HOLE[0] - 0.25 * u, 0.1, SNAKE_HOLE[2] + 0.45 * u];
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><group scale={[-1, 1, 1]}><Card t={snakeT()} k={'t-ular-b'} s={[0.7 * (0.5 + 0.5 * u), 0.35 * (0.5 + 0.5 * u)]} rz={0.04 * Math.sin(f * 0.4)} ro={5} /></group></group>;
};

// ---------------- the legend: a little white penunggu wisp, and mist ----------------
const wispT = (blink: boolean) => card(`t-penunggu:${blink}`, 256, 320, (g) => {
  const gr = g.createRadialGradient(128, 120, 10, 128, 140, 140); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.7, 'rgba(240,246,255,.8)'); gr.addColorStop(1, 'rgba(240,246,255,0)');
  g.beginPath(); g.moveTo(40, 150); g.bezierCurveTo(40, 30, 216, 30, 216, 150); g.lineTo(216, 240); for (let x = 216, k = 0; x >= 40; x -= 29, k++) g.quadraticCurveTo(x - 14, k % 2 ? 300 : 260, x - 29, 250); g.closePath();
  g.fillStyle = gr; g.fill();
  for (const x of [98, 158]) { g.beginPath(); if (blink) { g.moveTo(x - 16, 130); g.quadraticCurveTo(x, 140, x + 16, 130); g.lineWidth = 7; g.strokeStyle = '#3a3a5a'; g.stroke(); } else { g.ellipse(x, 128, 14, 20, 0, 0, 7); g.fillStyle = '#3a3a5a'; g.fill(); } }
  g.beginPath(); g.ellipse(128, 172, 10, 7, 0, 0, 7); g.fillStyle = 'rgba(58,58,90,.7)'; g.fill(); });
export const Penunggu: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3}> = ({p, k, f, cam}) => {
  if (k <= 0) return null; const q: V3 = [p[0], p[1] + 0.03 * Math.sin(f * 0.25), p[2]], blink = f % 60 < 4;
  return <group position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={wispT(blink)} k={`t-penunggu:${blink}`} s={[0.42 * k, 0.52 * k]} rz={0.08 * Math.sin(f * 0.2)} add ro={6} /></group>;
};
const mistT = () => card('t-kabut-b', 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 8, 128, 128, 120); gr.addColorStop(0, 'rgba(235,245,255,.8)'); gr.addColorStop(1, 'rgba(235,245,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
export const Kabut: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3}> = ({p, k, f, cam}) => {
  if (k <= 0) return null;
  return <group>{Array.from({length: 8}, (_, i) => { const a = i / 8 * Math.PI * 2 + f * 0.06, r = 0.6 + 0.08 * Math.sin(f * 0.1 + i), y = 0.15 + (i % 3) * 0.18 + 0.05 * Math.sin(f * 0.13 + i);
    const q: V3 = [p[0] + Math.cos(a) * r, p[1] + y, p[2] + Math.sin(a) * r * 0.5], s = 0.6 * k;
    return <group key={i} position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={mistT()} k={'t-kabut-b'} s={[s, s * 0.6]} add ro={6} /></group>; })}</group>;
};

// ---------------- the thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#3a6a4a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 84 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN TIDUR DI BAWAH</div>
    <div style={{fontSize: 108 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>POHON BERINGIN,</div>
    <div style={{fontSize: 108 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>NANTI DITEMPELI!</div>
  </div>;
};
void CONE; void PLANE;
