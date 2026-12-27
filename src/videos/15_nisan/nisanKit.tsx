// KIT - "Jangan Menduduki Batu Nisan, Nanti Kesurupan": the village cemetery (makam desa) and the dirt yard in front of it, in the
// kampung kit's language (flat toon solids with vertex colours, painted canvas cards, dark ink).
//   Makam       - grass, the dirt yard and path, the white front stones, the brick gapura, rows of kijing graves with nisan, the old
//                 mossy grave with the cracked nisan and the ant nest, kamboja trees with white flowers, the juru kunci's shed, the
//                 bamboo lincak, bamboo fences, mango / bamboo / village roofs around
//   Sky         - a seamless sky dome: golden afternoon (sore) or clear morning (pagi)
//   Kelereng    - the ring of marbles in the yard (13_bintit, moved to this story's ring)
//   AntTrail    - red weaver ants streaming from the nest up the nisan; AntsOn - ants crawling over a kid's legs; BenchAnt
//   Kalajengking, Ular - a cartoon scorpion peeking from under a stone, a little green snake gliding through the grass (not scary)
//   ThumbTitle  - the thumbnail title
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, CONE, PLANE, mango, palm, banana} from '../../engine/kits/kampung/kampung';
import {meshes, Prims, card, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {GRAVES, G_OLD, OLD_N, NEST, STONE, SNAKE, KAMBOJA, BENCH, RING, SHED, GATE, FRONT_Z, PATH, MANGO, nisanS, nisanN, type V3, type Grave} from './nisanData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---------------- painted ground textures (white base: vertex colours tint them) ----------------
function paintSpeck(seed: number, dots: number, a: number) { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < dots; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '60,70,30' : '255,250,220'},${a * (0.4 + rnd() * 0.6)})`; const x = rnd() * 256, y = rnd() * 256; g.fillRect(x, y, 2 + rnd() * 5, 1 + rnd() * 3); }
  return tex(c, true); }
function paintTile() { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(80,80,70,.35)'; g.lineWidth = 3;
  for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } return tex(c, true); }
function paintBrick() { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(90,50,30,.45)'; g.lineWidth = 3;
  for (let r = 0; r < 8; r++) { const y = r * 16; g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke(); for (let x = (r % 2) * 16; x < 128; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); } } return tex(c, true); }
function paintMoss() { const c = cv(128, 128), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(70,110,40,${0.25 + rnd() * 0.35})`; g.beginPath(); g.arc(rnd() * 128, 70 + rnd() * 58, 4 + rnd() * 10, 0, 7); g.fill(); }
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(40,40,30,${0.15 + rnd() * 0.2})`; g.fillRect(rnd() * 128, rnd() * 128, 2 + rnd() * 6, 2); } return tex(c, true); }

// ---------------- builders ----------------
function grave(b: Build, gr: Grave) {
  const {x, z, w, l, h} = gr, k = gr.old ? 'moss' : 'tile';
  // kijing: four border walls + a soil fill (flowers scattered on it)
  const t = 0.08;
  b.box(k, gr.tile, [x - w / 2 + t / 2, h / 2, z], [t, h, l]); b.box(k, gr.tile, [x + w / 2 - t / 2, h / 2, z], [t, h, l]);
  b.box(k, gr.tile, [x, h / 2, z - l / 2 + t / 2], [w - 2 * t + 0.002, h, t]); b.box(k, gr.tile, [x, h / 2, z + l / 2 - t / 2], [w - 2 * t + 0.002, h, t]);
  b.box('col', gr.old ? '#6a5a3e' : '#7a6448', [x, h - 0.04, z], [w - 2 * t - 0.004, 0.02, l - 2 * t - 0.004]);
  // nisan at both ends (rounded tops: a box + a flattened cylinder cap), the south one faces the yard
  for (const n of [nisanS(gr), nisanN(gr)]) {
    const hb = n.h - 0.07, kk = gr.old ? 'moss' : 'col';
    b.box(kk, gr.stone, [n.x, hb / 2, n.z], [n.w, hb, n.d]);
    b.add(kk, CYL, gr.stone, [n.x, hb, n.z], [n.w / 2, n.d, 0.07], [Math.PI / 2, 0, 0]);
    if (!gr.old) b.box('col', '#3a3e48', [n.x, hb * 0.62, n.z + n.d / 2 + 0.003], [n.w * 0.6, 0.006, 0.004]);   // an engraved line (name plate)
  }
  // fallen kamboja flowers and a few leaves on the soil
  const rnd = R(Math.round(x * 31 + z * 17 + 900));
  for (let i = 0; i < 5; i++) b.add('col', SPH, ['#fbf6e6', '#f6e28a', '#fbf6e6'][i % 3], [x + (rnd() - 0.5) * (w - 0.3), h - 0.02, z + (rnd() - 0.5) * (l - 0.5)], [0.035, 0.012, 0.035]);
}
function kamboja(b: Build, p: V3, seed: number) {
  const rnd = R(seed);
  // a twisted grey trunk splitting into crooked branches, sparse leaf tufts and white-yellow flower clusters at the tips
  b.add('col', CYL, '#7a7064', [p[0], 0.7, p[2]], [0.13, 1.4, 0.13], [0, 0, 0.08]);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + rnd() * 0.5, len = 0.9 + rnd() * 0.5, tilt = 0.55 + rnd() * 0.3, cx = p[0] + 0.1 + Math.cos(a) * Math.sin(tilt) * len / 2, cz = p[2] + Math.sin(a) * Math.sin(tilt) * len / 2, cy = 1.35 + Math.cos(tilt) * len / 2;
    b.add('col', CYL, '#857a6c', [cx, cy, cz], [0.06, len, 0.06], [Math.sin(a) * tilt, 0, -Math.cos(a) * tilt]);
    const tx = p[0] + 0.1 + Math.cos(a) * Math.sin(tilt) * len, tz = p[2] + Math.sin(a) * Math.sin(tilt) * len, ty = 1.35 + Math.cos(tilt) * len;
    for (let j = 0; j < 4; j++) { const q = j * 1.57 + rnd(); b.box('leaf', j % 2 ? '#4f8a3e' : '#3f7a38', [tx + Math.cos(q) * 0.16, ty + 0.06, tz + Math.sin(q) * 0.16], [0.36, 0.03, 0.12], [0, -q, 0.35]); }
    for (let j = 0; j < 5; j++) b.add('col', SPH, j % 2 ? '#fbf6e6' : '#f8ec9a', [tx + (rnd() - 0.5) * 0.22, ty + 0.12 + rnd() * 0.08, tz + (rnd() - 0.5) * 0.22], [0.05, 0.035, 0.05]);
  }
}
function bambooClump(b: Build, p: V3, seed: number) {
  const rnd = R(seed);
  for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, r = rnd() * 0.7, h = 5 + rnd() * 3, lean = (rnd() - 0.5) * 0.25, x = p[0] + Math.cos(a) * r, z = p[2] + Math.sin(a) * r;
    b.add('col', CYL, i % 2 ? '#8aa04a' : '#7a9440', [x + lean * h / 2, h / 2, z], [0.06, h, 0.06], [0, 0, -lean]);
    for (let j = 0; j < 4; j++) { const q = rnd() * 6.28; b.box('leaf', ['#5f9a44', '#4f8a3e', '#6aa64a'][j % 3], [x + lean * h + Math.cos(q) * 0.7, h - 0.4 - j * 0.6, z + Math.sin(q) * 0.7], [1.6, 0.04, 0.5], [0, -q, -0.3]); } }
}
function houseBack(b: Build, x: number, z: number, w: number, wall: string, roof: string) {
  b.box('col', wall, [x, 1.3, z], [w, 2.6, 3]); b.box('col', '#5a3a2a', [x, 1.0, z - 1.52], [0.85, 2.0, 0.04]);
  for (const s of [-1, 1]) b.box('roof', roof, [x, 3.15, z + s * 0.85], [w + 0.5, 0.1, 2.15], [s * 0.6, 0, 0]);
}

let MAKAM_M: THREE.Object3D[] | null = null;
const MATS = () => ({
  col: lookToon({vertexColors: true}), leaf: lookToon({vertexColors: true}), roof: lookToon({vertexColors: true}),
  grass: lookToon({map: paintSpeck(7, 900, 0.5), vertexColors: true}), dirt: lookToon({map: paintSpeck(11, 1400, 0.35), vertexColors: true}),
  tile: lookToon({map: paintTile(), vertexColors: true}), moss: lookToon({map: paintMoss(), vertexColors: true}), brick: lookToon({map: paintBrick(), vertexColors: true}),
}) as Record<string, THREE.Material>;
function buildMakam() {
  const b = new Build(), rnd = R(2026);
  // ---- ground: grass everywhere (top a few mm below 0: never coplanar with the engine's ground layers), the dirt yard, the path ----
  b.box('grass', '#9cb062', [0, -0.03, -2], [90, 0.04, 70], undefined, [3, 3]);
  b.box('dirt', '#c8a676', [0.5, -0.0125, 4.3], [15, 0.012, 7.4], undefined, [2, 2]);
  b.box('dirt', '#c4a272', [(PATH.x0 + PATH.x1) / 2, -0.008, -3.6], [PATH.x1 - PATH.x0, 0.012, 8.2], undefined, [2, 2]);
  b.box('dirt', '#c4a272', [GATE.x, -0.009, -0.4], [0.9, 0.012, 1.6], undefined, [2, 2]);   // the short path in through the gapura
  // ---- the front edge: a row of whitewashed stones, gapura over the path ----
  for (let x = -7.2; x <= 7.2; x += 0.55) { if (Math.abs(x - GATE.x) < GATE.w / 2 + GATE.post || (x > PATH.x0 - 0.2 && x < 3.3)) continue; b.add('col', SPH, '#f2efe6', [x, 0.04, FRONT_Z], [0.13, 0.07, 0.1]); }
  { const px = GATE.w / 2 + GATE.post / 2;
    for (const s of [-1, 1]) { b.box('brick', '#c0603a', [GATE.x + s * px, GATE.h / 2, GATE.z], [GATE.post, GATE.h, GATE.post], undefined, [1, 1]);
      b.box('col', '#e8e2d2', [GATE.x + s * px, GATE.h + 0.06, GATE.z], [GATE.post + 0.1, 0.12, GATE.post + 0.1]); b.add('col', CONE, '#e8e2d2', [GATE.x + s * px, GATE.h + 0.27, GATE.z], [0.16, 0.3, 0.16]); }
    b.box('brick', '#c0603a', [GATE.x, GATE.h + 0.2, GATE.z], [GATE.w + 2 * GATE.post, 0.28, GATE.post * 0.8], undefined, [1, 1]);
    b.box('col', '#e8e2d2', [GATE.x, GATE.h + 0.38, GATE.z], [GATE.w + 2 * GATE.post + 0.14, 0.08, GATE.post]); }
  // ---- graves ----
  for (const gr of GRAVES) grave(b, gr);
  // the old grave: moss patches, a crack down the south nisan, the ant mound at its foot, a loose stone (the scorpion's)
  { const n = OLD_N; b.box('col', '#2a2620', [n.x + 0.04, n.h * 0.45, n.z + n.d / 2 + 0.004], [0.012, n.h * 0.55, 0.004], [0, 0, 0.25]);
    b.box('col', '#2a2620', [n.x + 0.07, n.h * 0.22, n.z + n.d / 2 + 0.004], [0.01, n.h * 0.22, 0.004], [0, 0, -0.4]);
    b.add('col', SPH, '#4a3220', [NEST[0], 0.0, NEST[2] - 0.02], [0.11, 0.07, 0.09]); b.add('col', SPH, '#2a1a12', [NEST[0] - 0.02, 0.05, NEST[2] + 0.05], [0.022, 0.016, 0.016]);
    b.add('col', SPH, '#8a8270', [STONE[0], 0.04, STONE[2]], [0.15, 0.07, 0.11]); }
  // ---- kamboja trees, the mango by the yard, bamboo, palms and banana plants around, the shed, the bench, fences ----
  KAMBOJA.forEach((p, i) => kamboja(b, p, 50 + i * 13));
  mango(b, MANGO);
  for (const [x, z, s] of [[-9.5, -6, 1], [9.5, -7.5, 2], [-10.5, 2.5, 3], [0.5, -11, 4], [-6.5, -11.5, 5], [7, -11.5, 6]] as [number, number, number][]) bambooClump(b, [x, 0, z], 70 + s * 7);
  for (const [x, z] of [[11, 2], [-12, -2], [12.5, 7.5], [-3.5, -13.5]] as [number, number][]) palm(b, [x, 0, z], 0.95 + ((x * 7) % 3) * 0.04);
  for (const [x, z] of [[8.6, 6.4], [-8.4, 6.6], [9.0, -2.6]] as [number, number][]) banana(b, [x, 0, z]);
  { const s = SHED; b.box('col', '#c8a868', [s.x, s.h / 2, s.z], [s.w, s.h, s.d]); b.box('col', '#5a3a2a', [s.x + s.w / 2 + 0.005, 0.95, s.z + 0.2], [0.02, 1.9, 0.7]);
    for (const k of [-1, 1]) b.box('roof', '#8a8e98', [s.x, s.h + 0.35, s.z + k * 0.48], [s.w + 0.5, 0.06, 1.15], [k * 0.55, 0, 0]);
    b.box('col', '#7a5a3a', [s.x + s.w / 2 + 0.25, 0.5, s.z - 0.55], [0.05, 1.0, 0.05], [0, 0, 0.2]); }
  { const B = BENCH;   // bamboo lincak: slatted seat on four legs, a back rail
    for (let i = 0; i < 5; i++) b.add('col', CYL, i % 2 ? '#d8b86a' : '#caa95c', [B.x, B.h - 0.02, B.z - B.d / 2 + 0.05 + i * (B.d - 0.1) / 4], [0.035, B.w, 0.035], [0, 0, Math.PI / 2]);
    for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add('col', CYL, '#b8964e', [B.x + a * (B.w / 2 - 0.08), (B.h - 0.04) / 2, B.z + c * (B.d / 2 - 0.05)], [0.03, B.h - 0.04, 0.03]);
    b.add('col', CYL, '#caa95c', [B.x, B.h + 0.3, B.z - B.d / 2 + 0.03], [0.03, B.w, 0.03], [0, 0, Math.PI / 2]);
    for (const a of [-1, 1]) b.add('col', CYL, '#b8964e', [B.x + a * (B.w / 2 - 0.08), B.h + 0.15, B.z - B.d / 2 + 0.03], [0.025, 0.3, 0.025]); }
  // bamboo fences along the cemetery's sides and back
  const fence = (x0: number, z0: number, x1: number, z1: number) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0), n = Math.round(L / 1.2);
    for (let i = 0; i <= n; i++) b.add('col', CYL, '#a8884a', [x0 + (x1 - x0) * i / n, 0.5, z0 + (z1 - z0) * i / n], [0.035, 1.0, 0.035]);
    for (const y of [0.35, 0.75]) b.add('col', CYL, '#c8a868', [(x0 + x1) / 2, y, (z0 + z1) / 2], [0.025, L, 0.025], [0, -a, Math.PI / 2]); };
  fence(-7.6, 0.2, -7.6, -8.2); fence(7.6, 0.2, 7.6, -8.2); fence(-7.6, -8.2, 7.6, -8.2);
  // ---- village houses behind the yard (south) and to the east, seen past the mango tree ----
  for (const [x, z, w, wall, roof] of [[-6, 13.5, 5, '#f2e6c8', '#b8562e'], [0.5, 14, 6, '#e8d8b0', '#a84a2a'], [7.5, 13.2, 5.5, '#d8e8d0', '#b8562e'], [14, 9, 5, '#f4ead6', '#9a4a2a']] as [number, number, number, string, string][]) houseBack(b, x, z + 4, w, wall, roof);
  for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = 2 + rnd() * 5; b.box('col', ['#b88a3a', '#8a6a3a', '#c8a060'][i % 3], [Math.cos(a) * r * 0.7, 0.004, -3 + Math.sin(a) * r * 0.6], [0.14, 0.006, 0.05], [0, rnd() * 3, 0]); }   // leaves on the ground
  return meshes(b, MATS());
}
export const Makam: React.FC = () => {
  if (!MAKAM_M) { MAKAM_M = buildMakam();
    // the big grass / dirt floors take no sun shadows (11_pantai: the ground flashed dark when the shadow camera followed a low camera); people keep their contact shadows
    for (const o of MAKAM_M) { const m = o as THREE.Mesh; const g = m.geometry; g.computeBoundingBox(); const s = new THREE.Vector3(); g.boundingBox!.getSize(s); if (s.x > 14 && s.y < 0.2) m.receiveShadow = false; } }
  return <Prims list={MAKAM_M} />;
};

// ---------------- sky ----------------
const SKY = new Map<string, THREE.MeshBasicMaterial>();
const SKYC: Record<string, [string, string, string]> = {sore: ['#5c9ed8', '#f6cf94', '#fde6c0'], pagi: ['#4aa2e2', '#a8d8f4', '#e8f6fc']};
export const Sky: React.FC<{kind: 'sore' | 'pagi'; cam: THREE.Vector3}> = ({kind, cam}) => {
  let m = SKY.get(kind);
  if (!m) { const [top, mid, bot] = SKYC[kind], c = cv(64, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.62, mid); gr.addColorStop(1, bot);
    g.fillStyle = gr; g.fillRect(0, 0, 64, 512); m = new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.BackSide, depthWrite: false}); SKY.set(kind, m); }
  return <group>
    <mesh geometry={SPH} material={m} position={[cam.x, 0, cam.z]} scale={[180, 120, 180]} renderOrder={-10} />
    {kind === 'sore' ? <mesh geometry={SPH} position={[-95, 22, -40]} scale={[6, 6, 6]}><meshBasicMaterial color={'#fff0c0'} toneMapped={false} fog={false} /></mesh>
      : <mesh geometry={SPH} position={[60, 70, -90]} scale={[6, 6, 6]}><meshBasicMaterial color={'#fffbe6'} toneMapped={false} fog={false} /></mesh>}
  </group>;
};

// ---------------- marbles (13_bintit's Kelereng at this story's ring) ----------------
function ringT() { return card('t-ring-nisan', 256, 256, (g) => { g.beginPath(); g.arc(128, 128, 112, 0, 7); g.lineWidth = 8; g.strokeStyle = 'rgba(90,60,30,.7)'; g.stroke(); }); }
const MARB = ['#3aa0e0', '#e8402a', '#2fa84a', '#f2b234', '#a04ac8', '#3aa0e0', '#f4f0e6', '#e8402a'];
const MAT_M = new Map<string, THREE.Material>();
const marbM = (c: string) => { let m = MAT_M.get(c); if (!m) { m = new THREE.MeshPhongMaterial({color: c, shininess: 120, specular: '#ffffff', transparent: true, opacity: 0.92}); MAT_M.set(c, m); } return m; };
let RINGM: THREE.Material | null = null;
export const Kelereng: React.FC<{shot: number}> = ({shot}) => {   // shot 0..1: the striker rolls into the ring and knocks one out
  if (!RINGM) RINGM = new THREE.MeshBasicMaterial({map: ringT(), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2});
  const [rx, , rz] = RING, rnd = R(77);
  const list = MARB.map((c) => { const a = rnd() * Math.PI * 2, d = 0.05 + rnd() * 0.2; return {c, p: [rx + Math.cos(a) * d, 0, rz + Math.sin(a) * d] as V3}; });
  const hit = cl((shot - 0.5) / 0.5), sx = cl(shot / 0.5);
  list[0].p = [list[0].p[0] + 0.5 * hit, 0, list[0].p[2] - 0.2 * hit];
  const striker: V3 = [rx + 0.55 - 0.45 * sx, 0, rz - 0.15 + 0.1 * sx];
  return <group>
    <mesh geometry={PLANE} material={RINGM!} position={[rx, 0.002, rz]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.75, 0.75, 1]} />
    {list.map((m, i) => <mesh key={i} geometry={SPH} material={marbM(m.c)} position={[m.p[0], 0.02, m.p[2]]} scale={0.02} castShadow />)}
    <mesh geometry={SPH} material={marbM('#f4f0e6')} position={[striker[0], 0.025, striker[2]]} scale={0.025} castShadow />
  </group>;
};

// ---------------- ants ----------------
const antT = () => card('t-semut', 128, 128, (g) => {   // a red weaver ant from above: three body parts, six legs, two feelers
  g.translate(64, 64); g.strokeStyle = INK; g.lineWidth = 5;
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(0, k * 8); g.lineTo(s * 26, k * 14 - 4); g.lineTo(s * 34, k * 20 + 4); g.stroke(); }
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, -24); g.lineTo(s * 12, -40); g.lineTo(s * 18, -46); g.stroke(); }
  for (const [y, rx, ry] of [[-22, 10, 10], [0, 9, 13], [26, 13, 18]] as [number, number, number][]) { g.beginPath(); g.ellipse(0, y, rx, ry, 0, 0, 7); g.fillStyle = '#d0481c'; g.fill(); g.lineWidth = 5; g.stroke(); }
  g.fillStyle = 'rgba(255,220,180,.7)'; g.beginPath(); g.ellipse(-4, 20, 4, 7, 0, 0, 7); g.fill();
});
const ANT_K = 't-semut';
/** one ant at a world point, a card turned to face the camera, heading `rz` on screen */
const Ant: React.FC<{p: V3; s: number; rz: number; cam: THREE.Vector3}> = ({p, s, rz, cam}) =>
  <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={antT()} k={ANT_K} s={[s, s]} rz={rz} ro={5} /></group>;
/** ants streaming from the nest up the south face of the old nisan and across its top (n ants, k 0..1 = how many show) */
export const AntTrail: React.FC<{k: number; f: number; cam: THREE.Vector3; n?: number}> = ({k, f, cam, n = 34}) => {
  if (k <= 0) return null;
  const fz = OLD_N.z + OLD_N.d / 2 + 0.012, top = OLD_N.h - 0.02;
  const P: V3[] = [[NEST[0] - 0.04, 0.03, NEST[2]], [OLD_N.x + 0.1, 0.02, fz + 0.02], [OLD_N.x + 0.08, top * 0.5, fz], [OLD_N.x + 0.02, top, fz], [OLD_N.x - 0.08, top + 0.01, OLD_N.z]];
  const L: number[] = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const at = (d: number): [V3, number] => { for (let i = 1; i < P.length; i++) if (d <= L[i]) { const u = (d - L[i - 1]) / (L[i] - L[i - 1]), a = P[i - 1], b = P[i];
    return [[a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2]; } return [P[P.length - 1], 0]; };
  const m = Math.round(n * k);
  return <group>{Array.from({length: m}, (_, i) => { const d = ((i / n + f * 0.004) % 1) * L[L.length - 1], [p, rz] = at(d);
    return <Ant key={i} p={[p[0] + 0.012 * Math.sin(i * 7.3), p[1], p[2]]} s={0.034} rz={rz + 0.3 * Math.sin(f * 0.6 + i)} cam={cam} />; })}</group>;
};
/** ants crawling over a kid's legs and shorts: a patch on the card plane just in front of the body (p = the person's feet; y0..y1
 *  above p in m; hop = the rig's hop height this frame), k 0..1 = how many */
export const AntsOn: React.FC<{p: V3; y0: number; y1: number; w: number; hop: number; k: number; f: number; cam: THREE.Vector3; n?: number; s?: number}> = ({p, y0, y1, w, hop, k, f, cam, n = 30, s = 0.032}) => {
  if (k <= 0) return null;
  const yaw = yawTo(p, cam), rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = Math.sin(yaw) * 0.07, fz = Math.cos(yaw) * 0.07, rnd = R(19), m = Math.round(n * k);
  return <group>{Array.from({length: m}, (_, i) => { const u = rnd(), v0 = rnd(), sp = 0.3 + rnd() * 0.5, v = (v0 + f * 0.006 * sp) % 1, wob = 0.012 * Math.sin(f * 0.3 + i * 2);
    const x = (u - 0.5) * w + wob, y = y0 + v * (y1 - y0) + hop;
    return <Ant key={i} p={[p[0] + rx * x + fx, p[1] + y, p[2] + rz * x + fz]} s={s} rz={0.4 * Math.sin(f * 0.2 + i)} cam={cam} />; })}</group>;
};
/** one ant walking along the bench seat toward Udin (u 0..1 along the seat from its east end) */
export const BenchAnt: React.FC<{u: number; f: number; cam: THREE.Vector3}> = ({u, f, cam}) => {
  if (u <= 0) return null;
  const p: V3 = [BENCH.x + BENCH.w / 2 - 0.12 - u * 0.75, BENCH.h + 0.045, BENCH.z + 0.14];
  return <group><Ant p={p} s={0.07} rz={Math.PI / 2 + 0.25 * Math.sin(f * 0.7)} cam={cam} /><Ant p={[p[0] + 0.12, p[1], p[2] - 0.05]} s={0.045} rz={Math.PI / 2 + 0.25 * Math.sin(f * 0.7 + 2)} cam={cam} /></group>;
};

// ---------------- the cartoon scorpion and snake ----------------
const scorpT = () => card('t-kalajengking', 512, 256, (g) => {   // a little brown scorpion, side-on, tail curled up, big friendly eyes
  g.translate(256, 150); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  for (const x of [-40, -10, 20, 50]) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x - 18, 62); g.stroke(); }
  g.beginPath(); g.ellipse(0, 10, 90, 34, 0, 0, 7); g.fillStyle = '#8a4a22'; g.fill(); g.stroke();
  const tail: [number, number][] = [[80, 0], [118, -30], [128, -72], [110, -104], [78, -112]];
  for (let i = 0; i < tail.length; i++) { g.beginPath(); g.arc(tail[i][0], tail[i][1], 22 - i * 2, 0, 7); g.fillStyle = '#9a5a2a'; g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(62, -116); g.quadraticCurveTo(40, -104, 50, -86); g.lineTo(66, -104); g.closePath(); g.fillStyle = '#3a2418'; g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-80, 0); g.lineTo(-130, s * 26 - 10); g.stroke(); g.beginPath(); g.ellipse(-140, s * 26 - 12, 22, 14, s * 0.4, 0, 7); g.fillStyle = '#9a5a2a'; g.fill(); g.stroke(); }
  for (const x of [-62, -36]) { g.beginPath(); g.arc(x, -10, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 6; g.stroke(); g.beginPath(); g.arc(x - 3, -8, 6, 0, 7); g.fillStyle = INK; g.fill(); }
});
export const Kalajengking: React.FC<{k: number; f: number; cam: THREE.Vector3}> = ({k, f, cam}) => {   // peeks out from under the loose stone (k 0..1)
  if (k <= 0) return null; const out = cl(k);
  const p: V3 = [STONE[0] + 0.05 * out, 0.075, STONE[2] + 0.06 + 0.16 * out];
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={scorpT()} k={'t-kalajengking'} s={[0.3 * (0.4 + 0.6 * out), 0.15 * (0.4 + 0.6 * out)]} rz={0.04 * Math.sin(f * 0.5)} ro={5} /></group>;
};
const snakeT = () => card('t-ular', 512, 256, (g) => {   // a small green snake in an S, side-on, round eyes, a little forked tongue
  g.lineJoin = 'round'; g.lineCap = 'round';
  const path = () => { g.beginPath(); g.moveTo(40, 170); g.bezierCurveTo(120, 90, 190, 230, 270, 160); g.bezierCurveTo(330, 110, 380, 120, 430, 120); };
  path(); g.lineWidth = 46; g.strokeStyle = INK; g.stroke(); path(); g.lineWidth = 34; g.strokeStyle = '#5ab04a'; g.stroke();
  path(); g.lineWidth = 10; g.strokeStyle = 'rgba(240,250,180,.6)'; g.setLineDash([16, 26]); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.ellipse(445, 118, 40, 30, 0, 0, 7); g.fillStyle = '#5ab04a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(452, 106, 11, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.stroke(); g.beginPath(); g.arc(455, 108, 5, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(484, 124); g.lineTo(504, 126); g.lineTo(510, 118); g.moveTo(504, 126); g.lineTo(510, 134); g.lineWidth = 4; g.strokeStyle = '#d0302a'; g.stroke();
});
export const Ular: React.FC<{u: number; f: number; cam: THREE.Vector3}> = ({u, f, cam}) => {   // glides along the grass beside the next grave west (u 0..1)
  if (u <= 0 || u >= 1) return null; const p: V3 = [SNAKE.x, 0.1, SNAKE.z0 + (SNAKE.z1 - SNAKE.z0) * u];
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={snakeT()} k={'t-ular'} s={[0.8, 0.4]} rz={0.03 * Math.sin(f * 0.4)} ro={5} /></group>;
};

// ---------------- the legend's cold mist: small pale wisps circling a person, never over the face ----------------
const mistT = () => card('t-kabut', 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 8, 128, 128, 120); gr.addColorStop(0, 'rgba(235,245,255,.85)'); gr.addColorStop(1, 'rgba(235,245,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
export const Kabut: React.FC<{p: V3; k: number; f: number; cam: THREE.Vector3}> = ({p, k, f, cam}) => {
  if (k <= 0) return null;
  return <group>{Array.from({length: 9}, (_, i) => { const a = i / 9 * Math.PI * 2 + f * 0.07, r = 0.42 + 0.06 * Math.sin(f * 0.1 + i), y = 0.25 + (i % 3) * 0.28 + 0.05 * Math.sin(f * 0.13 + i);
    const q: V3 = [p[0] + Math.cos(a) * r, p[1] + y, p[2] + Math.sin(a) * r * 0.6], s = 0.55 * k * (0.8 + 0.3 * ((i * 7) % 3) / 3);
    return <group key={i} position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={mistT()} k={'t-kabut'} s={[s, s * 0.6]} add ro={6} /></group>; })}</group>;
};

// ---------------- the thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#3a6a4a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 92 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENDUDUKI</div>
    <div style={{fontSize: 112 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>BATU NISAN,</div>
    <div style={{fontSize: 112 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>NANTI KESURUPAN!</div>
  </div>;
};
void BOX; void SHED;
