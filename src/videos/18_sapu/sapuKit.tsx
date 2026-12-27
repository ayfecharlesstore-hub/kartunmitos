// SAPU kit (story-level, same language as engine/kits/kampung + 10_bantal: flat toon solids with vertex colours, painted canvas, dark ink).
//   RuangTamu  - Sinta's living room: tiled floor, green walls, a big tikar (its east corner can fold back), a lemari on legs against the
//                west wall (the kolong under it), Bapak's bedroom doorway with a pulled-back curtain and a window in the back wall, the
//                kitchen doorway (half curtain) in the east wall, two wooden chairs + a low table with tea, photos, a clock
//   Benjol     - the bump the dust makes under the tikar's edge
//   Debu       - a dust pile on the floor (k = size)
//   Kepul      - a dust cloud puff (k 0..1 over its life)
//   Hachim     - the comic "HACHIM!" burst when Bapak sneezes
//   KamarSinta - Sinta's bedroom at night (bed along x, nightstand + lamp, window with the moon)
//   SelimutT   - a blanket over a lying sleeper
//   SapuBersandar - the broom leaning by the bed
//   Pelaminan  - the dream wedding: stage, carved gold backdrop, thrones, flower stands, red carpet, a pink dream sky with hearts
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, banana} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {X0, X1, Z0, Z1, CEIL, WT, LEMARI, BDOOR, WIN, KDOOR, TIKAR, KURSI1, KURSI2, MEJA, KX, KROOM, KBED, KNIGHT, KWIN, MX, STAGE, type V3} from './sapuData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };

const plankT = () => once('s-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('s-wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('s-tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? 'rgba(150,110,80,.16)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, 64, 64); }
  g.strokeStyle = 'rgba(80,50,30,.3)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const weaveT = () => once('s-weave', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? 'rgba(120,70,20,.28)' : 'rgba(255,240,200,.3)'; g.fillRect(x, y, 16, 16);
    g.strokeStyle = 'rgba(80,40,10,.35)'; g.lineWidth = 1.5; g.strokeRect(x + 1, y + 1, 14, 14); }
  g.fillStyle = 'rgba(200,40,40,.35)'; g.fillRect(0, 0, 128, 6); g.fillRect(0, 122, 128, 6);
  return tex(c, true); });
const earthT = () => once('s-earth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,60' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  tile: lookToon({map: tileT(), vertexColors: true}), weave: lookToon({map: weaveT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true})});

export type Tod = 'sore' | 'pagi' | 'akhir';
const SKY: Record<Tod, [string, string]> = {sore: ['#f7a85e', '#ffe0a8'], pagi: ['#8ccaf0', '#e6f4fb'], akhir: ['#f28a4a', '#ffd08a']};

// ---------------- the room (static geometry) ----------------
function buildRoom() {
  const b = new Build(), t = WT, WALL = '#c8e2c0', cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  b.box('tile', '#efe2cc', [cx, -0.012, cz], [X1 - X0 + 0.3, 0.02, Z1 - Z0 + 0.3], undefined, [1.2, 1.2]);
  // back wall with the window and Bapak's doorway
  const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
  bw(X0 - t, WIN.x0, 0, CEIL); bw(WIN.x1, BDOOR.x0, 0, CEIL); bw(BDOOR.x1, X1 + t, 0, CEIL); bw(WIN.x0, WIN.x1, 0, WIN.y0); bw(WIN.x0, WIN.x1, WIN.y1, CEIL); bw(BDOOR.x0, BDOOR.x1, BDOOR.h, CEIL);
  b.box('wall', WALL, [cx, CEIL / 2, Z1 + t / 2], [X1 - X0 + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  b.box('wall', WALL, [X0 - t / 2, CEIL / 2, cz], [t, CEIL, Z1 - Z0], undefined, [1.5, 1.5]);
  const ew = (z0: number, z1: number, y0: number, y1: number) => b.box('wall', WALL, [X1 + t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.5, 1.5]);
  ew(Z0, KDOOR.z0, 0, CEIL); ew(KDOOR.z1, Z1, 0, CEIL); ew(KDOOR.z0, KDOOR.z1, KDOOR.h, CEIL);
  // door frames
  for (const x of [BDOOR.x0 - 0.035, BDOOR.x1 + 0.035]) b.box('col', '#7a4a2a', [x, BDOOR.h / 2, Z0 - t / 2], [0.07, BDOOR.h, t + 0.05]);
  b.box('col', '#7a4a2a', [(BDOOR.x0 + BDOOR.x1) / 2, BDOOR.h + 0.035, Z0 - t / 2], [BDOOR.x1 - BDOOR.x0 + 0.14, 0.07, t + 0.05]);
  for (const z of [KDOOR.z0 - 0.035, KDOOR.z1 + 0.035]) b.box('col', '#7a4a2a', [X1 + t / 2, KDOOR.h / 2, z], [t + 0.05, KDOOR.h, 0.07]);
  b.box('col', '#7a4a2a', [X1 + t / 2, KDOOR.h + 0.035, (KDOOR.z0 + KDOOR.z1) / 2], [t + 0.05, 0.07, KDOOR.z1 - KDOOR.z0 + 0.14]);
  // Bapak's room behind the doorway (dim): floor, back wall, a bed corner, a hanging shirt
  b.box('wood', '#a8845a', [(BDOOR.x0 + BDOOR.x1) / 2 + 0.4, -0.01, Z0 - 1.6], [2.4, 0.02, 3.0]);
  b.box('col', '#8aa0b8', [(BDOOR.x0 + BDOOR.x1) / 2 + 0.4, CEIL / 2, Z0 - 3.1], [2.4, CEIL, 0.1]);
  for (const s of [-1, 1]) b.box('col', '#8aa0b8', [(BDOOR.x0 + BDOOR.x1) / 2 + 0.4 + s * 1.2, CEIL / 2, Z0 - 1.6], [0.1, CEIL, 3.0]);
  b.box('col', '#f4f0e6', [BDOOR.x1 + 0.6, 0.35, Z0 - 2.2], [1.2, 0.3, 1.6]); b.box('col', '#c86a6a', [BDOOR.x0 - 0.1, 1.3, Z0 - 3.0], [0.4, 0.6, 0.03]);
  // the curtain pulled back to the left of the doorway (gathered), on a rail
  b.add('col', CYL, '#7a4a2a', [(BDOOR.x0 + BDOOR.x1) / 2, BDOOR.h - 0.05, Z0 + 0.06], [0.012, BDOOR.x1 - BDOOR.x0 + 0.5, 0.012], [0, 0, Math.PI / 2]);
  b.box('col', '#d85a8a', [BDOOR.x0 + 0.08, BDOOR.h / 2 + 0.1, Z0 + 0.07], [0.22, BDOOR.h - 0.2, 0.05]);
  b.box('col', '#f4c0d4', [BDOOR.x0 + 0.08, BDOOR.h / 2 + 0.1, Z0 + 0.1], [0.06, BDOOR.h - 0.3, 0.02]);
  // kitchen beyond the east doorway: floor, a wall with a shelf of pans, a half curtain at the top of the doorway
  b.box('wood', '#b89a6a', [X1 + 1.3, -0.01, (KDOOR.z0 + KDOOR.z1) / 2], [2.4, 0.02, 3.2]);
  b.box('col', '#e8d8b0', [X1 + 2.5, CEIL / 2, (KDOOR.z0 + KDOOR.z1) / 2], [0.1, CEIL, 3.2]);
  b.box('col', '#7a4a2a', [X1 + 2.4, 1.3, (KDOOR.z0 + KDOOR.z1) / 2], [0.2, 0.04, 1.2]);
  for (let i = 0; i < 3; i++) b.add('col', CYL, ['#9aa0a8', '#c8402a', '#3a3a44'][i], [X1 + 2.35, 1.42, (KDOOR.z0 + KDOOR.z1) / 2 - 0.4 + i * 0.4], [0.13, 0.16, 0.13]);
  b.box('col', '#f2b234', [X1 + 0.07, KDOOR.h - 0.22, (KDOOR.z0 + KDOOR.z1) / 2], [0.02, 0.38, KDOOR.z1 - KDOOR.z0 - 0.04]);
  // skirting
  b.box('col', '#8fbf98', [cx, 0.06, Z0 + 0.015], [X1 - X0, 0.12, 0.03]); b.box('col', '#8fbf98', [X0 + 0.015, 0.06, cz], [0.03, 0.12, Z1 - Z0]);
  // window frame, sill, curtains
  const wx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0;
  for (const x of [WIN.x0 - 0.035, WIN.x1 + 0.035, wx]) b.box('col', '#7a4a2a', [x, (WIN.y0 + WIN.y1) / 2, Z0 - t / 2], [0.07, WIN.y1 - WIN.y0 + 0.14, t + 0.04]);
  b.box('col', '#7a4a2a', [wx, WIN.y1 + 0.035, Z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]); b.box('col', '#8a5a32', [wx, WIN.y0 - 0.03, Z0 + 0.06], [ww + 0.2, 0.05, 0.16]);
  for (const e of [-1, 1]) b.box('col', '#f2b234', [wx + e * (ww / 2 + 0.14), (WIN.y0 + WIN.y1) / 2 + 0.05, Z0 + 0.07], [0.22, WIN.y1 - WIN.y0 + 0.25, 0.02]);
  b.add('col', CYL, '#7a4a2a', [wx, WIN.y1 + 0.17, Z0 + 0.07], [0.012, ww + 0.7, 0.012], [0, 0, Math.PI / 2]);
  b.add('col', CYL, '#c8954a', [wx + 0.3, WIN.y0 + 0.08, Z0 + 0.08], [0.06, 0.16, 0.06]); for (let i = 0; i < 3; i++) b.add('col', SPH, '#e8402a', [wx + 0.3 + (i - 1) * 0.04, WIN.y0 + 0.2, Z0 + 0.08], [0.035, 0.035, 0.035]);
  // the lemari on legs (against the west wall, doors facing +x): body, two doors, handles, a mirror, legs; the kolong is open
  { const L = LEMARI, lx = (L.x0 + L.x1) / 2, lz = (L.z0 + L.z1) / 2, lw = L.z1 - L.z0;
    b.box('wood', '#9a6a3e', [lx, (L.leg + L.h) / 2, lz], [L.x1 - L.x0, L.h - L.leg, lw], undefined, [0.8, 0.8]);
    for (const e of [-1, 1]) b.box('wood', '#a8784a', [L.x1 + 0.008, (L.leg + L.h) / 2 + 0.05, lz + e * lw / 4], [0.016, L.h - L.leg - 0.3, lw / 2 - 0.05], undefined, [0.8, 0.8]);
    for (const e of [-1, 1]) b.box('col', '#e8c878', [L.x1 + 0.022, (L.leg + L.h) / 2, lz + e * 0.06], [0.02, 0.12, 0.025]);
    b.box('col', '#cfe6f0', [L.x1 + 0.02, (L.leg + L.h) / 2 + 0.25, lz + lw / 4], [0.008, 0.6, 0.28]);
    b.box('col', '#6a3a22', [L.x1 + 0.01, L.leg + 0.08, lz], [0.02, 0.16, lw]);
    for (const ez of [-1, 1]) for (const ex of [-1, 1]) b.box('col', '#5a3420', [lx + ex * ((L.x1 - L.x0) / 2 - 0.04), L.leg / 2, lz + ez * (lw / 2 - 0.04)], [0.05, L.leg, 0.05]);
    b.box('col', '#3a2a24', [lx, 0.004, lz], [L.x1 - L.x0 - 0.06, 0.004, lw - 0.06]);   // the dark floor under it
    b.add('col', CYL, '#c89a5a', [L.x1 - 0.2, L.h + 0.12, lz - 0.2], [0.09, 0.24, 0.09]); b.box('col', '#e0b870', [lx, L.h + 0.06, lz + 0.25], [0.3, 0.12, 0.3]); }
  // chairs + low table with tea
  for (const K of [KURSI1, KURSI2]) { b.box('wood', '#7a4a2a', [K.x, K.h - 0.03, K.z], [K.w, 0.06, K.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [K.x + ex * (K.w / 2 - 0.04), (K.h - 0.06) / 2, K.z + ez * (K.d / 2 - 0.04)], [0.05, K.h - 0.06, 0.05]);
    b.box('wood', '#7a4a2a', [K.x - K.w / 2 + 0.03, K.h + 0.28, K.z], [0.05, 0.56, K.d], undefined, [0.6, 0.6]);
    b.box('col', '#2f7a9a', [K.x, K.h + 0.01, K.z], [K.w - 0.12, 0.03, K.d - 0.12]); }
  { const M = MEJA; b.box('wood', '#8a5a32', [M.x, M.h - 0.03, M.z], [M.w, 0.06, M.d], undefined, [0.6, 0.6]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [M.x + ex * (M.w / 2 - 0.04), (M.h - 0.06) / 2, M.z + ez * (M.d / 2 - 0.04)], [0.045, M.h - 0.06, 0.045]);
    for (const dz of [-0.1, 0.1]) b.add('col', CYL, '#f4f0e6', [M.x, M.h + 0.05, M.z + dz], [0.035, 0.1, 0.035]);
    b.add('col', CYL, '#3a8a5a', [M.x - 0.08, M.h + 0.03, M.z], [0.07, 0.06, 0.07]); }
  // photos, a wall clock, a calendar
  for (const [x, w, h, c] of [[-1.6, 0.42, 0.34, '#bfe0f0'], [-2.3, 0.3, 0.4, '#f2d27a'], [2.7, 0.36, 0.3, '#e8b0c8']] as [number, number, number, string][]) {
    b.box('col', '#6a3a22', [x, 1.75, Z0 + 0.025], [w + 0.06, h + 0.06, 0.03]); b.box('col', c, [x, 1.75, Z0 + 0.045], [w, h, 0.01]); }
  b.add('col', CYL, '#f8f4ea', [X1 - 0.04, 2.0, 0.6], [0.17, 0.03, 0.17], [0, 0, Math.PI / 2]); b.add('col', CYL, '#6a3a22', [X1 - 0.03, 2.0, 0.6], [0.19, 0.02, 0.19], [0, 0, Math.PI / 2]);
  b.box('col', '#f8f4ea', [X1 - 0.04, 1.4, 1.6], [0.02, 0.5, 0.4]); b.box('col', '#c8302a', [X1 - 0.05, 1.58, 1.6], [0.01, 0.12, 0.4]);
  // a hanging ceiling lamp
  b.add('col', CYL, '#3a2a24', [0.5, CEIL - 0.25, -1.2], [0.008, 0.5, 0.008]); b.add('col', CYL, '#e8e0cc', [0.5, CEIL - 0.52, -1.2], [0.16, 0.1, 0.16]);
  // the tikar's main part (the east strip is drawn separately so it can fold)
  b.box('weave', '#e0b870', [(TIKAR.x0 + TIKAR.x1 - 0.5) / 2, 0.004, (TIKAR.z0 + TIKAR.z1) / 2], [TIKAR.x1 - 0.5 - TIKAR.x0, 0.008, TIKAR.z1 - TIKAR.z0], undefined, [0.5, 0.5]);
  // outside the window: a yard and banana plants
  b.box('earth', '#c9b08a', [0, -0.03, Z0 - 7], [12, 0.02, 12], undefined, [3, 3]);
  banana(b, [-1.4, 0, Z0 - 3.6]); banana(b, [0.9, 0, Z0 - 4.8]);
  return b;
}
let ROOM_M: THREE.Object3D[] | null = null;
let WEAVE_M: THREE.Material | null = null;
const weaveM = () => WEAVE_M ?? (WEAVE_M = lookToon({map: weaveT(), color: '#e0b870'}));
const ceilM = lookToon({color: '#f2ead8'});

/** the room; fold 0..1 lifts the tikar's east strip and folds it back over the rest (akhir) */
export const RuangTamu: React.FC<{tod: Tod; fold: number; lamp: boolean}> = ({tod, fold, lamp}) => {
  const mats = useMemo(() => MAT(), []);
  if (!ROOM_M) ROOM_M = meshes(buildRoom(), mats);
  const [top, bot] = SKY[tod];
  const sky = useMemo(() => {
    const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
    return new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.DoubleSide});
  }, [top, bot]);
  const hx = TIKAR.x1 - 0.5, sw = 0.5, a = fold * Math.PI * 0.82;
  return <group>
    <Prims list={ROOM_M} />
    <mesh geometry={BOX} material={ceilM} position={[(X0 + X1) / 2, CEIL + 0.06, (Z0 + Z1) / 2]} scale={[X1 - X0 + 0.3, 0.1, Z1 - Z0 + 0.3]} />
    <mesh geometry={PLANE} material={sky} position={[0, 4, Z0 - 13]} scale={[40, 14, 1]} />
    {/* the tikar's east strip: hinged at x = hx, folds up and back over the tikar */}
    <group position={[hx, 0.008, (TIKAR.z0 + TIKAR.z1) / 2]} rotation={[0, 0, a]}>
      <mesh geometry={BOX} material={weaveM()} position={[sw / 2, -0.004, 0]} scale={[sw, 0.008, TIKAR.z1 - TIKAR.z0]} castShadow receiveShadow />
    </group>
    <mesh geometry={CYL} position={[0.5, CEIL - 0.6, -1.2]} scale={[0.09, 0.07, 0.09]}><meshBasicMaterial color={lamp ? '#fff0c0' : '#e8dcc0'} toneMapped={false} /></mesh>
    {lamp && <pointLight position={[0.5, CEIL - 0.75, -1.2]} intensity={7} distance={7} decay={1.4} color={'#ffd9a0'} />}
  </group>;
};

/** the bump under the tikar's edge: a woven hemisphere (k 0..1 grows it) */
const HEMI = new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2);
export const Benjol: React.FC<{p: V3; k: number}> = ({p, k}) => k <= 0.01 ? null
  : <mesh geometry={HEMI} material={weaveM()} position={[p[0], 0.004, p[2]]} scale={[0.2 + 0.04 * k, 0.085 * k, 0.26]} castShadow receiveShadow />;
let DUST_M: THREE.Material | null = null;
/** a dust pile on the floor: k = size (0 none, 1 full), with a few crumbs and a scrap of paper */
export const Debu: React.FC<{p: V3; k: number}> = ({p, k}) => {
  if (k <= 0.02) return null; if (!DUST_M) DUST_M = lookToon({color: '#9a8a7a'});
  const s = Math.sqrt(k);
  return <group position={p}>
    <mesh geometry={HEMI} material={DUST_M} scale={[0.17 * s, 0.07 * s, 0.13 * s]} castShadow receiveShadow />
    {[[0.14, 0.05], [-0.12, -0.06], [0.05, 0.12], [-0.06, 0.1]].map(([x, z], i) => <mesh key={i} geometry={SPH} position={[x * s, 0.012, z * s]} scale={[0.022, 0.014, 0.022]}><meshToonMaterial color={i % 2 ? '#6a5a4a' : '#c8b49a'} /></mesh>)}
    <mesh geometry={BOX} position={[0.03 * s, 0.05 * s + 0.01, 0.02]} rotation={[0.3, 0.6, 0.2]} scale={[0.07 * s, 0.004, 0.05 * s]}><meshToonMaterial color={'#f4f0e6'} /></mesh>
  </group>;
};
const kepulT = () => card('s-kepul', 320, 256, (g, W, H) => {
  const rnd = R(77);
  g.beginPath(); for (let i = 0; i < 9; i++) { const x = W * (0.2 + 0.6 * rnd()), y = H * (0.3 + 0.45 * rnd()), r = 40 + rnd() * 40; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
  g.fillStyle = 'rgba(190,170,145,.92)'; g.fill(); g.lineWidth = 7; g.strokeStyle = 'rgba(90,70,50,.8)'; g.stroke();
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,245,225,.45)'; g.beginPath(); g.ellipse(W * 0.42, H * 0.36, 70, 34, -0.3, 0, 7); g.fill();
  g.globalCompositeOperation = 'source-over'; for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(110,90,70,.8)'; g.beginPath(); g.arc(W * rnd(), H * (0.1 + 0.8 * rnd()), 4 + rnd() * 5, 0, 7); g.fill(); }
});
/** a dust cloud puff: k 0..1 over its life (grows fast, drifts up and toward dx, shrinks away) */
export const Kepul: React.FC<{p: V3; k: number; cam: THREE.Vector3; s?: number; dx?: number}> = ({p, k, cam, s = 0.5, dx = 0}) => {
  if (k <= 0 || k >= 1) return null; const sc = s * (k < 0.25 ? 0.4 + 2.4 * k : k > 0.7 ? 1 - (k - 0.7) / 0.3 * 0.9 : 1);
  const q: V3 = [p[0] + dx * k, p[1] + 0.25 * k, p[2]];
  return <group position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={kepulT()} k={'s-kepul'} s={[sc * 1.25, sc]} ro={4} rz={k * 0.6} /></group>;
};
const hachimT = () => card('s-hachim', 512, 256, (g, W, H) => {
  g.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = i % 2 ? 0.34 : 0.48; g.lineTo(W / 2 + Math.cos(a) * W * r, H / 2 + Math.sin(a) * H * r * 0.9); } g.closePath();
  g.fillStyle = '#ffe066'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.font = `900 82px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = INK; g.strokeText('HACHIM!', W / 2, H / 2 + 4); g.fillStyle = '#ff6a3a'; g.fillText('HACHIM!', W / 2, H / 2 + 4);
});
export const Hachim: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0 || k >= 1) return null; const sc = 0.3 * (k < 0.15 ? 1.25 * k / 0.15 : k < 0.25 ? 1.25 - (k - 0.15) * 2.5 : k > 0.85 ? (1 - k) / 0.15 : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={hachimT()} k={'s-hachim'} s={[sc * 2, sc]} ro={5} rz={-0.12} /></group>;
};

// ---------------- Sinta's bedroom at night ----------------
const nightT = () => once('s-night', () => { const c = cv(512, 256), g = c.getContext('2d')!, rnd = R(5);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0e1638'); gr.addColorStop(1, '#2a3a6a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,230,${0.4 + rnd() * 0.6})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 170, 0.8 + rnd() * 1.6, 0, 7); g.fill(); }
  g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(250, 80, 26, 0, 7); g.fill(); g.fillStyle = '#0e1638'; g.beginPath(); g.arc(262, 72, 24, 0, 7); g.fill();
  g.fillStyle = '#0a0f24'; for (let i = 0; i < 8; i++) { const x = i * 70 + rnd() * 30, h = 30 + rnd() * 30; g.beginPath(); g.moveTo(x - 40, 256); g.lineTo(x - 30, 256 - h); g.lineTo(x, 256 - h - 16); g.lineTo(x + 30, 256 - h); g.lineTo(x + 40, 256); g.fill(); }
  return tex(c); });
const nightM = new THREE.MeshBasicMaterial({map: undefined, toneMapped: false, fog: false});
export const KamarSinta: React.FC<{lamp: boolean}> = ({lamp}) => {
  const out = useMemo(() => {
    const b = new Build(), Rm = KROOM, t = 0.12, WALL = '#f0c8d8', cx = (Rm.x0 + Rm.x1) / 2, cz = (Rm.z0 + Rm.z1) / 2;
    b.box('wood', '#c8a070', [cx, -0.012, cz], [Rm.x1 - Rm.x0 + 0.3, 0.012, Rm.z1 - Rm.z0 + 0.3], undefined, [1.2, 1.2]);
    const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Rm.z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
    bw(Rm.x0 - t, KWIN.x0, 0, Rm.h); bw(KWIN.x1, Rm.x1 + t, 0, Rm.h); bw(KWIN.x0, KWIN.x1, 0, KWIN.y0); bw(KWIN.x0, KWIN.x1, KWIN.y1, Rm.h);
    b.box('wall', WALL, [Rm.x0 - t / 2, Rm.h / 2, cz], [t, Rm.h, Rm.z1 - Rm.z0], undefined, [1.5, 1.5]); b.box('wall', WALL, [Rm.x1 + t / 2, Rm.h / 2, cz], [t, Rm.h, Rm.z1 - Rm.z0], undefined, [1.5, 1.5]);
    b.box('col', '#d8a0b8', [cx, 0.06, Rm.z0 + 0.02], [Rm.x1 - Rm.x0, 0.12, 0.03]);
    const wx = (KWIN.x0 + KWIN.x1) / 2, ww = KWIN.x1 - KWIN.x0;
    for (const x of [KWIN.x0 - 0.035, KWIN.x1 + 0.035, wx]) b.box('col', '#7a4a2a', [x, (KWIN.y0 + KWIN.y1) / 2, Rm.z0 - t / 2], [0.07, KWIN.y1 - KWIN.y0 + 0.14, t + 0.04]);
    for (const y of [KWIN.y0 - 0.035, KWIN.y1 + 0.035]) b.box('col', '#7a4a2a', [wx, y, Rm.z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]);
    for (const e of [-1, 1]) b.box('col', '#8a6ac8', [wx + e * (ww / 2 + 0.14), (KWIN.y0 + KWIN.y1) / 2 + 0.05, Rm.z0 + 0.06], [0.2, KWIN.y1 - KWIN.y0 + 0.25, 0.02]);
    // the bed along x: frame, mattress, headboard at the west end, pillow
    const B = KBED, bx = (B.x0 + B.x1) / 2, bz = (B.z0 + B.z1) / 2;
    b.box('wood', '#8a5a32', [bx, 0.16, bz], [B.x1 - B.x0, 0.24, B.z1 - B.z0], undefined, [1, 1]);
    b.box('col', '#fbeef4', [bx, 0.36, bz], [B.x1 - B.x0 - 0.04, 0.18, B.z1 - B.z0 - 0.06]);
    b.box('wood', '#7a4a2a', [B.x0 + 0.03, 0.5, bz], [0.06, 0.9, B.z1 - B.z0 + 0.06], undefined, [1, 1]);
    b.box('wood', '#7a4a2a', [B.x1 - 0.03, 0.34, bz], [0.06, 0.6, B.z1 - B.z0 + 0.06], undefined, [1, 1]);
    b.box('col', '#f8d8e4', [B.x0 + 0.26, 0.47, bz - 0.36], [0.3, 0.06, 0.18]);
    // nightstand + lamp base, a teddy, a wall poster, a lemari
    const nx = (KNIGHT.x0 + KNIGHT.x1) / 2, nz = (KNIGHT.z0 + KNIGHT.z1) / 2;
    b.box('wood', '#a8743e', [nx, KNIGHT.h / 2, nz], [KNIGHT.x1 - KNIGHT.x0, KNIGHT.h, KNIGHT.z1 - KNIGHT.z0], undefined, [0.8, 0.8]);
    b.add('col', CYL, '#6a4a2a', [nx, KNIGHT.h + 0.02, nz], [0.05, 0.04, 0.05]); b.add('col', CYL, '#3a2a24', [nx, KNIGHT.h + 0.14, nz], [0.01, 0.22, 0.01]);
    b.box('col', '#f8f4ea', [KX + 0.9, 1.55, Rm.z0 + 0.07], [0.5, 0.66, 0.02]); b.box('col', '#e86a8a', [KX + 0.9, 1.65, Rm.z0 + 0.085], [0.36, 0.3, 0.01]); b.box('col', '#5ab4d8', [KX + 0.9, 1.38, Rm.z0 + 0.085], [0.4, 0.12, 0.01]);
    b.box('wood', '#9a6a3e', [Rm.x1 - 0.28, 0.9, 1.7], [0.55, 1.8, 1.0], undefined, [0.8, 0.8]); b.box('col', '#5a3a22', [Rm.x1 - 0.555, 0.9, 1.7], [0.01, 1.6, 0.02]);
    b.box('col', '#c8804a', [KX - 0.2, 0.004, 0.6], [1.6, 0.008, 1.1]);
    return meshes(b, MAT());
  }, []);
  const ceil = useMemo(() => { const m = new THREE.Mesh(BOX, ceilM); m.position.set((KROOM.x0 + KROOM.x1) / 2, KROOM.h + 0.06, (KROOM.z0 + KROOM.z1) / 2); m.scale.set(KROOM.x1 - KROOM.x0 + 0.3, 0.1, KROOM.z1 - KROOM.z0 + 0.3); return m; }, []);
  if (!nightM.map) { nightM.map = nightT(); nightM.needsUpdate = true; }
  const nx = (KNIGHT.x0 + KNIGHT.x1) / 2, nz = (KNIGHT.z0 + KNIGHT.z1) / 2;
  return <group>
    <Prims list={out} /><primitive object={ceil} />
    <mesh material={nightM} position={[(KWIN.x0 + KWIN.x1) / 2, 1.6, KROOM.z0 - 0.9]} scale={[4.4, 2.2, 1]}><planeGeometry args={[1, 1]} /></mesh>
    <mesh geometry={CYL} position={[nx, KNIGHT.h + 0.29, nz]} scale={[0.09, 0.12, 0.09]}><meshBasicMaterial color={lamp ? '#ffe2a0' : '#e8d8b8'} toneMapped={false} /></mesh>
    {lamp && <pointLight position={[nx, KNIGHT.h + 0.45, nz + 0.25]} intensity={3.0} distance={4.5} decay={1.5} color={'#ffcf8a'} />}
  </group>;
};
/** a blanket over a lying sleeper (from the feet to the chest): x0..x1 along the bed, the sleeper's card stands at z */
export const SelimutT: React.FC<{x0: number; x1: number; z: number; up: number}> = ({x0, x1, z, up}) => {
  const m = useMemo(() => lookToon({color: '#6a4ab8'}), []), m2 = useMemo(() => lookToon({color: '#d8c8f0'}), []);
  if (up <= 0.01) return null;
  const top = KBED.h + 0.3 + 0.06 * up;
  return <group>
    <mesh geometry={BOX} material={m} position={[(x0 + x1) / 2, (KBED.h + top) / 2, z - 0.1]} scale={[x1 - x0, top - KBED.h, 0.36]} castShadow receiveShadow />
    <mesh geometry={BOX} material={m2} position={[x0 + 0.05, top - 0.02, z - 0.06]} scale={[0.1, 0.05, 0.44]} />
  </group>;
};
let BROOM_M: [THREE.Material, THREE.Material] | null = null;
/** the broom leaning with its head on the floor at p, the handle tilted back to (lean) */
export const SapuBersandar: React.FC<{p: V3; rz?: number}> = ({p, rz = -0.25}) => {
  if (!BROOM_M) BROOM_M = [lookToon({color: '#c89a5a'}), lookToon({color: '#2a2224'})];
  return <group position={p} rotation={[0, 0, rz]}>
    <mesh geometry={CYL} material={BROOM_M[0]} position={[0, 0.7, 0]} scale={[0.016, 1.1, 0.016]} castShadow />
    <mesh geometry={BOX} material={BROOM_M[1]} position={[0, 0.09, 0]} scale={[0.26, 0.18, 0.06]} castShadow />
    <mesh geometry={BOX} position={[0, 0.2, 0]} scale={[0.14, 0.05, 0.07]}><meshToonMaterial color={'#d84a2a'} /></mesh>
  </group>;
};

// ---------------- the dream wedding ----------------
const gebyokT = () => card('s-gebyok', 640, 512, (g, W, H) => {
  g.fillStyle = '#7a1a22'; g.fillRect(0, 0, W, H);
  const gold = '#e8b830';
  g.lineWidth = 10; g.strokeStyle = gold; g.strokeRect(14, 14, W - 28, H - 28); g.lineWidth = 4; g.strokeRect(34, 34, W - 68, H - 68);
  g.lineJoin = 'round';
  const curl = (x: number, y: number, s: number, f: number) => { g.save(); g.translate(x, y); g.scale(f * s, s); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-30, 10, -10, -30, 20, -20); g.bezierCurveTo(40, -12, 30, 14, 10, 8);
    g.lineWidth = 9 / s; g.strokeStyle = gold; g.stroke(); g.beginPath(); g.ellipse(-6, 20, 10, 20, 0.4, 0, 7); g.fillStyle = '#c8962a'; g.fill(); g.restore(); };
  for (let i = 0; i < 6; i++) { curl(90 + i * 92, 90, 1.0, i % 2 ? 1 : -1); curl(90 + i * 92, H - 90, 1.0, i % 2 ? -1 : 1); }
  for (let j = 0; j < 3; j++) { curl(70, 180 + j * 80, 0.9, 1); curl(W - 70, 180 + j * 80, 0.9, -1); }
  g.beginPath(); g.moveTo(W / 2, 120); g.bezierCurveTo(W / 2 + 120, 150, W / 2 + 130, 300, W / 2, 380); g.bezierCurveTo(W / 2 - 130, 300, W / 2 - 120, 150, W / 2, 120);
  g.fillStyle = '#a82a2a'; g.fill(); g.lineWidth = 8; g.strokeStyle = gold; g.stroke();
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; g.beginPath(); g.ellipse(W / 2 + Math.cos(a) * 46, 250 + Math.sin(a) * 46, 22, 12, a, 0, 7); g.fillStyle = gold; g.fill(); }
  g.beginPath(); g.arc(W / 2, 250, 20, 0, 7); g.fillStyle = '#fff4c0'; g.fill();
});
const dreamT = () => card('s-dream', 512, 512, (g, W, H) => {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#c88ae8'); gr.addColorStop(0.6, '#f8a8c8'); gr.addColorStop(1, '#ffe0e8'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const rnd = R(9);
  for (let i = 0; i < 7; i++) { const x = rnd() * W, y = 60 + rnd() * 260; g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); for (let k = 0; k < 5; k++) { g.moveTo(x + k * 26 + 30, y); g.arc(x + k * 26, y - (k % 2) * 10, 28, 0, 7); } g.fill(); }
  for (let i = 0; i < 26; i++) { const x = rnd() * W, y = rnd() * H, s = 6 + rnd() * 10; g.fillStyle = i % 3 ? 'rgba(255,255,255,.8)' : 'rgba(255,90,140,.8)';
    g.beginPath(); g.moveTo(x, y + s * 0.6); g.bezierCurveTo(x - s * 1.2, y - s * 0.4, x - s * 0.4, y - s * 1.2, x, y - s * 0.3); g.bezierCurveTo(x + s * 0.4, y - s * 1.2, x + s * 1.2, y - s * 0.4, x, y + s * 0.6); g.fill(); }
});
let DREAM_MAT: THREE.MeshBasicMaterial | null = null;
export const Pelaminan: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), S = STAGE, cx = (S.x0 + S.x1) / 2;
    b.box('col', '#f8e8f0', [MX, -0.012, 1.5], [14, 0.02, 12]);
    b.box('col', '#c8202a', [MX, 0.004, 2.4], [1.6, 0.008, 4.2]);   // the red carpet
    b.box('wood', '#e8d0a0', [cx, S.h / 2, (S.z0 + S.z1) / 2], [S.x1 - S.x0, S.h, S.z1 - S.z0], undefined, [1, 1]);
    b.box('col', '#c8202a', [cx, S.h + 0.004, (S.z0 + S.z1) / 2], [S.x1 - S.x0 - 0.1, 0.008, S.z1 - S.z0 - 0.1]);
    b.box('col', '#e8b830', [cx, S.h - 0.03, S.z1 + 0.005], [S.x1 - S.x0, 0.05, 0.01]);
    b.box('col', '#5a1a1e', [MX, 1.45, S.z0 - 0.08], [4.2, 2.9, 0.12]);
    // thrones (gold frame, red cushion)
    for (const x of [MX - 0.5, MX + 0.5]) { b.box('col', '#e8b830', [x, S.h + 0.75, -1.45], [0.7, 1.15, 0.1]); b.box('col', '#c8202a', [x, S.h + 0.78, -1.39], [0.52, 0.92, 0.03]);
      b.box('col', '#e8b830', [x, S.h + 0.25, -1.3], [0.7, 0.5, 0.35]); b.add('col', SPH, '#e8b830', [x, S.h + 1.38, -1.45], [0.12, 0.12, 0.06]); }
    // flower stands (gold stand, a ball of red and white flowers, green leaves)
    for (const x of [MX - 2.35, MX + 2.35]) { b.add('col', CYL, '#e8b830', [x, 0.55, -1.0], [0.06, 1.1, 0.06]); b.add('col', CYL, '#e8b830', [x, 0.04, -1.0], [0.25, 0.08, 0.25]);
      b.add('col', SPH, '#3a8a3a', [x, 1.25, -1.0], [0.36, 0.26, 0.32]);
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; b.add('col', SPH, i % 2 ? '#fbf6ea' : '#e8304a', [x + Math.cos(a) * 0.22, 1.3 + Math.sin(a * 2) * 0.08, -0.85 + Math.sin(a) * 0.12], [0.1, 0.1, 0.1]); } }
    // janur (young-palm) arches at the carpet's start
    for (const s of [-1, 1]) { b.add('col', CYL, '#e8d070', [MX + s * 1.3, 1.1, 3.9], [0.04, 2.2, 0.04]); for (let i = 0; i < 6; i++) b.add('col', CYL, '#f2e080', [MX + s * 1.3 - s * (0.12 + i * 0.05), 2.0 - i * 0.18, 3.9], [0.015, 0.5, 0.015], [0, 0, s * (0.5 + i * 0.08)]); }
    return meshes(b, MAT());
  }, []);
  if (!DREAM_MAT) DREAM_MAT = new THREE.MeshBasicMaterial({map: dreamT(), toneMapped: false, fog: false, side: THREE.DoubleSide});
  return <group>
    <Prims list={out} />
    <mesh geometry={PLANE} material={bmatTex(gebyokT(), 's-gebyok')} position={[MX, 1.5, STAGE.z0 - 0.012]} scale={[3.9, 2.7, 1]} layers={NOINK} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[MX, 5, -12]} scale={[44, 26, 1]} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[MX - 14, 5, 2]} rotation={[0, Math.PI / 2, 0]} scale={[40, 26, 1]} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[MX + 14, 5, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[40, 26, 1]} />
    <mesh geometry={PLANE} material={DREAM_MAT} position={[MX, 5, 16]} rotation={[0, Math.PI, 0]} scale={[44, 26, 1]} />
  </group>;
};
const BM = new Map<string, THREE.Material>();
const bmatTex = (t: THREE.Texture, k: string) => { let m = BM.get(k); if (!m) { m = new THREE.MeshBasicMaterial({map: t, toneMapped: false}); BM.set(k, m); } return m; };

export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#2a7aa8', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 84 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>KALAU MENYAPU</div>
    <div style={{fontSize: 104 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>TIDAK BERSIH,</div>
    <div style={{fontSize: 84 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>NANTI SUAMINYA</div>
    <div style={{fontSize: 112 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>BREWOKAN!</div>
  </div>;
};
export {X0, X1, Z0, Z1, CEIL};
