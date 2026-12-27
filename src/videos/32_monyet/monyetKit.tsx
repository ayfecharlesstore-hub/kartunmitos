// MONYET kit (story-level, same language as the other kits: flat toon solids with vertex colours, painted canvas, ink).
//   Ruang   - the dining room of a Grobogan village house at noon: mint planks below, cream plaster above, teak frames, a patterned tile floor, a window on the garden, a doorway to the back
//   Kebun   - the garden behind the window (banana plants, a mango tree);   Piring - the white plate with the peels of the bananas that are gone
//   Pisang  - the banana (whole, half, peel), a camera-facing card;   Topi - Tini's polka-dot flower hat, the same drawing as on her head
//   Kera    - the garden monkey: seated on the chair eating, caught, grinning, showing the peel, longing; standing, tugging, asking for a third;   Intip - its head over the sill;   Ekor - its tail alone
//   Balon   - thought bubbles;   Bintang - little stars round a fright;   ThumbTitle
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {NOINK} from '../../engine/look/ink';
import {Build, BOX, CYL, SPH, PLANE, CONE} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {tungkai, badan, kepalaM, type KepO} from '../28_jendela/jendelaKit';
import {topiBungaDraw, pisangDraw, headTex, eyesTex, browsTex, mouthTex, type PisangK} from '../../engine/chars/charparts';
import {RX0, RX1, RZ0, RZ1, CEIL, WT, JN, JX, PT, MEJA, TOP, KURSI, PIRING, type V3} from './monyetData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const pop = (k: number) => k <= 0 ? 0 : k < 0.5 ? 1.12 * sm(k / 0.5) : 1.12 - 0.12 * sm((k - 0.5) / 0.5);
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
type G = CanvasRenderingContext2D;
const fillInk = (g: G, c: string, w: number) => { g.fillStyle = c; g.fill(); g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };

// ---------------- painted textures, materials ----------------
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };
const plankT = () => once('mn-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(271); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 64) { g.fillStyle = `rgba(80,70,60,${0.03 + rnd() * 0.07})`; g.fillRect(k, 0, 64, 256); g.fillStyle = 'rgba(40,40,40,.32)'; g.fillRect(k, 0, 5, 256); for (let j = 0; j < 2; j++) { g.strokeStyle = `rgba(60,50,50,${0.06 + rnd() * 0.07})`; g.lineWidth = 2.5; const o = k + 12 + rnd() * 42; g.beginPath(); g.moveTo(o, 0); g.bezierCurveTo(o + 5, 80, o - 5, 170, o, 256); g.stroke(); } } return tex(c); });
const plasterT = () => once('mn-plaster', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '130,110,80' : '255,255,250'},${0.03 + rnd() * 0.04})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); } return tex(c); });
/** old Javanese floor tiles: a big eight-petal flower in a frame, soft colours */
const tegelT = () => once('mn-tegel', () => { const c = cv(512, 512), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); for (const [x, y] of [[0, 0], [256, 256]]) { g.fillStyle = 'rgba(150,110,80,.2)'; g.fillRect(x, y, 256, 256); } for (const [x, y] of [[128, 128], [384, 128], [128, 384], [384, 384]]) { g.fillStyle = 'rgba(150,70,60,.34)'; for (let i = 0; i < 4; i++) { g.save(); g.translate(x, y); g.rotate(i * Math.PI / 2 + Math.PI / 4); g.beginPath(); g.ellipse(0, -46, 20, 42, 0, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.arc(x, y, 14, 0, 7); g.fillStyle = 'rgba(255,240,200,.9)'; g.fill(); } g.fillStyle = 'rgba(70,40,40,.34)'; for (const k of [0, 256]) { g.fillRect(k, 0, 6, 512); g.fillRect(0, k, 512, 6); } return tex(c); });
let MATS: Record<string, THREE.Material> | null = null;
const MAT = () => (MATS ??= {col: lookToon({vertexColors: true}), kusen: lookToon({vertexColors: true}), plank: lookToon({map: plankT(), vertexColors: true}), plaster: lookToon({map: plasterT(), vertexColors: true}), tegel: lookToon({map: tegelT(), vertexColors: true})});

// ---------------- the room ----------------
const JATI = '#8a5836', JATI2 = '#673f28', MINT = '#6db592', KREM = '#eee0b8', TEAL = '#127f8c';
/** an upright of a window or door frame: 9 cm proud of the wall, so its ink line is always whole (2 cm gave a line that came and went) */
function tegak(b: Build, c: string, x: number, y: number, z: number, h: number, _s: number) { b.box('kusen', c, [x, y, z], [0.1, h, WT + 0.18]); }
function buildRuang() { const b = new Build(), cz = (RZ0 + RZ1) / 2, zw = RZ0 - WT / 2, WH = 0.8, J = JN, D = PT;
  b.box('tegel', '#dcc6a4', [0, -0.056, cz], [RX1 - RX0 + 0.3, 0.1, RZ1 - RZ0 + 0.3], undefined, [1.1, 1.1]);
  // the back wall in one piece above the dado (a hole for the window, a notch for the door), so no seam breaks into dashes
  { const S = new THREE.Shape(), a = RX0 - WT, c = RX1 + WT; S.moveTo(a, WH); S.lineTo(D.x0, WH); S.lineTo(D.x0, D.h); S.lineTo(D.x1, D.h); S.lineTo(D.x1, WH); S.lineTo(c, WH); S.lineTo(c, CEIL); S.lineTo(a, CEIL); S.closePath(); const H = new THREE.Path(); const o = 0.02; H.moveTo(J.x0 - o, J.y0 - o); H.lineTo(J.x0 - o, J.y1 + o); H.lineTo(J.x1 + o, J.y1 + o); H.lineTo(J.x1 + o, J.y0 - o); H.closePath(); S.holes.push(H); b.add('plaster', new THREE.ShapeGeometry(S), KREM, [0, 0, RZ0], [1, 1, 1]); const g2 = new THREE.ShapeGeometry(S), ix = g2.index!; for (let i = 0; i < ix.count; i += 3) { const q = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, q); } g2.computeVertexNormals(); b.add('plaster', g2, KREM, [0, 0, RZ0 - WT], [1, 1, 1]);   // two sheets, no side faces: an edge-on side face of the hole shone through the frame as white dashes

    b.box('plank', MINT, [(a + D.x0) / 2, WH / 2, zw], [D.x0 - a, WH, WT], undefined, [1.2, 1.2]); b.box('plank', MINT, [(D.x1 + c) / 2, WH / 2, zw], [c - D.x1, WH, WT], undefined, [1.2, 1.2]); }
  for (const s of [-1, 1]) { const x = s < 0 ? RX0 - WT / 2 : RX1 + WT / 2; b.box('plank', '#62a884', [x, WH / 2, cz], [WT, WH, RZ1 - RZ0], undefined, [1.2, 1.2]); b.box('plaster', '#e6d7ae', [x, (WH + CEIL) / 2, cz], [WT, CEIL - WH, RZ1 - RZ0], undefined, [1.5, 1.5]); b.box('col', JATI, [x - s * (WT / 2 + 0.012), WH, cz], [0.045, 0.075, RZ1 - RZ0 - 0.1]); }
  b.box('plaster', '#e6d7ae', [0, CEIL / 2, RZ1 + WT / 2], [RX1 - RX0 + 2 * WT, CEIL, WT], undefined, [1.5, 1.5]);
  // dado rail and skirting between the openings, a beam under the ceiling
  for (const [a, c] of [[RX0 + 0.04, D.x0 - 0.1], [D.x1 + 0.1, RX1 - 0.04]]) { b.box('col', JATI, [(a + c) / 2, WH, RZ0 + 0.012], [c - a - 0.004, 0.075, 0.17]); b.box('col', '#3f8a70', [(a + c) / 2, 0.06, RZ0 + 0.012], [c - a - 0.004, 0.12, 0.08]); }
  b.box('col', JATI, [0, CEIL - 0.1, RZ0 + 0.03], [RX1 - RX0 - 0.06, 0.16, 0.1]); for (let i = 0; i < 4; i++) b.box('col', JATI2, [-2.25 + i * 1.5, CEIL - 0.055, cz + 0.1], [0.13, 0.1, RZ1 - RZ0 - 0.3]);
  // the window: frame, a deep sill, a carved panel over it, two shutters folded back against the wall
  { const x = (J.x0 + J.x1) / 2, y = (J.y0 + J.y1) / 2, ww = J.x1 - J.x0, h = J.y1 - J.y0; for (const s of [-1, 1]) { tegak(b, JATI, x + s * (ww / 2 + 0.02), y, zw, h + 0.16, s); b.box('col', JATI, [x, y + s * (h / 2 + 0.02), zw], [ww - 0.05, 0.1, WT + 0.165]); }
    b.box('col', JATI2, [x, J.y0 - 0.07, RZ0 + 0.09], [ww + 0.24, 0.065, 0.2]); b.box('col', JATI2, [x, J.y1 + 0.17, RZ0 + 0.06], [ww + 0.26, 0.2, 0.16]); for (let i = 0; i < 7; i++) b.add('col', SPH, '#f4bc3a', [x - 0.51 + i * 0.17, J.y1 + 0.17, RZ0 + 0.142], [0.045, 0.045, 0.014]);
    for (const s of [-1, 1]) { const px = x + s * (ww / 2 + 0.27); b.box('col', '#b98a56', [px, y, RZ0 + 0.04], [0.34, h, 0.08]); } }
  // the doorway to the back, the dim passage behind it
  { const x = (D.x0 + D.x1) / 2, w = D.x1 - D.x0; for (const s of [-1, 1]) tegak(b, JATI, x + s * (w / 2 + 0.02), D.h / 2 + 0.02, zw, D.h + 0.05, s); b.box('col', JATI, [x, D.h + 0.045, zw], [w - 0.05, 0.12, WT + 0.165]); b.box('col', JATI2, [x, D.h + 0.2, RZ0 + 0.06], [w + 0.24, 0.18, 0.16]);
    b.box('plank', '#b08a5c', [x + 1.0, 1.2, RZ0 - 1.5], [2.98, 2.5, 0.06], undefined, [1.2, 1.2]); b.box('plaster', '#e6d7ae', [D.x0 - 0.08, 1.2, RZ0 - 0.81], [0.06, 2.5, 1.36], undefined, [1.2, 1.2]); b.box('tegel', '#b89c7a', [x + 1.0, -0.056, RZ0 - 0.82], [2.98, 0.1, 1.36], undefined, [1.1, 1.1]); b.box('col', '#7a5636', [x + 1.0, 2.5, RZ0 - 0.82], [2.98, 0.08, 1.36]);
    b.box('col', '#8a5028', [x - 0.42, 0.4, RZ0 - 1.3], [0.62, 0.8, 0.3]); b.add('col', CYL, '#e8503a', [x - 0.55, 0.92, RZ0 - 1.3], [0.08, 0.24, 0.08]); b.add('col', CYL, '#f2c23a', [x - 0.32, 0.89, RZ0 - 1.3], [0.07, 0.18, 0.07]); }
  // the sideboard on the left: plates, a kendi, jars; a clock and a calendar over it
  { const x = -1.95, z = RZ0 + 0.27; b.box('plank', '#94643e', [x, 0.42, z], [1.24, 0.84, 0.42], undefined, [0.9, 0.9]); b.box('col', JATI2, [x, 0.862, z + 0.035], [1.34, 0.05, 0.54]); for (const s of [-1, 1]) { b.box('col', '#b98a56', [x + s * 0.3, 0.42, z + 0.216], [0.5, 0.62, 0.09]); b.add('col', SPH, '#f4bc3a', [x + s * 0.09, 0.45, z + 0.268], [0.026, 0.026, 0.02]); }
    b.add('col', SPH, '#c8693a', [x - 0.4, 1.0, z], [0.13, 0.115, 0.13]); b.add('col', CYL, '#c8693a', [x - 0.4, 1.14, z], [0.04, 0.14, 0.04]); b.add('col', CONE, '#c8693a', [x - 0.25, 1.05, z], [0.03, 0.13, 0.03], [0, 0, -1.1]); for (let i = 0; i < 4; i++) b.add('col', CYL, i % 2 ? '#dcecf2' : '#ffffff', [x + 0.02, 0.9 + i * 0.026, z], [0.17, 0.024, 0.17]);
    b.add('col', CYL, '#e8503a', [x + 0.4, 0.99, z], [0.085, 0.2, 0.085]); b.add('col', CYL, '#fbf6ea', [x + 0.4, 1.105, z], [0.092, 0.04, 0.092]); }
  b.add('col', CYL, JATI2, [-1.62, 2.02, RZ0 + 0.03], [0.21, 0.05, 0.21], [Math.PI / 2, 0, 0]); b.add('col', CYL, '#fffdf4', [-1.62, 2.02, RZ0 + 0.05], [0.17, 0.03, 0.17], [Math.PI / 2, 0, 0]); b.box('col', INK, [-1.62, 2.075, RZ0 + 0.074], [0.02, 0.12, 0.012]); b.box('col', INK, [-1.605, 2.065, RZ0 + 0.08], [0.028, 0.075, 0.012], [0, 0, -0.25]);   // noon
  b.box('col', '#fffdf4', [-0.78, 1.66, RZ0 + 0.03], [0.46, 0.62, 0.06]); b.box('col', '#e8503a', [-0.78, 1.88, RZ0 + 0.062], [0.44, 0.18, 0.014]); for (let i = 0; i < 12; i++) b.box('col', i % 4 === 3 ? '#e8503a' : '#6a6a76', [-0.93 + (i % 4) * 0.1, 1.71 - Math.floor(i / 4) * 0.12, RZ0 + 0.062], [0.05, 0.05, 0.012]);
  // the table: a teal cloth with a cream hem
  { const M = MEJA; b.box('col', TEAL, [M.x, M.h - 0.1, M.z], [M.w + 0.06, 0.2, M.d + 0.06]); b.add('col', PLANE, KREM, [M.x, M.h - 0.182, M.z + M.d / 2 + 0.042], [M.w + 0.084, 0.036, 1]); for (const e of [-1, 1]) b.add('col', PLANE, KREM, [M.x + e * (M.w / 2 + 0.042), M.h - 0.182, M.z], [M.d + 0.084, 0.036, 1], [0, e * Math.PI / 2, 0]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('col', JATI2, [M.x + ex * (M.w / 2 - 0.06), (M.h - 0.05) / 2, M.z + ez * (M.d / 2 - 0.06)], [0.075, M.h - 0.05, 0.075]); }
  // the two chairs
  for (const e of [-1, 1]) { const K = KURSI, x = e * K.x, c = e > 0 ? '#b98a56' : '#b98a56'; b.box('col', c, [x, K.h - 0.025, K.z], [K.w, 0.05, K.d]); for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('col', JATI2, [x + ex * (K.w / 2 - 0.035), (K.h - 0.05) / 2, K.z + ez * (K.d / 2 - 0.035)], [0.05, K.h - 0.05, 0.05]); for (const ex of [-1, 1]) b.box('col', JATI2, [x + ex * (K.w / 2 - 0.035), K.h + 0.27, K.z - K.d / 2 + 0.03], [0.055, 0.58, 0.05]); for (const y of [0.2, 0.45]) b.box('col', c, [x, K.h + y, K.z - K.d / 2 + 0.031], [K.w - 0.13, 0.12, 0.034]); }
  return meshes(b, MAT()); }
/** the two carved panels of a shutter, painted (thin boxes here gave ink lines that came and went) */
const daunT = () => once('mn-daun', () => { const c = cv(204, 552), g = c.getContext('2d')!; for (const y of [38, 304]) { g.fillStyle = 'rgba(80,40,20,.55)'; g.fillRect(30, y, 144, 210); g.lineWidth = 6; g.strokeStyle = 'rgba(50,24,24,.85)'; g.strokeRect(30, y, 144, 210); g.fillStyle = 'rgba(255,220,170,.18)'; g.fillRect(48, y + 18, 108, 174); } return tex(c); });
let RUA: THREE.Object3D[] | null = null, KEB: THREE.Object3D[] | null = null;
export const Ruang: React.FC = () => { if (!RUA) { RUA = buildRuang(); RUA.forEach((o) => o.traverse((m: any) => { if (m.isMesh && m.material === MAT().kusen) m.receiveShadow = false; })); } return <group><Prims list={RUA} />{[-1, 1].map((s) => <mesh key={s} geometry={PLANE} position={[JX + s * ((JN.x1 - JN.x0) / 2 + 0.27), (JN.y0 + JN.y1) / 2, RZ0 + 0.083]} scale={[0.34, JN.y1 - JN.y0, 1]} layers={NOINK as any}><meshBasicMaterial map={daunT()} transparent depthWrite={false} toneMapped={false} /></mesh>)}<mesh geometry={BOX} position={[0, CEIL + 0.056, (RZ0 + RZ1) / 2]} scale={[RX1 - RX0 + 0.3, 0.1, RZ1 - RZ0 + 0.3]}><meshToonMaterial color={'#e2d4ae'} /></mesh></group>; };
/** the garden behind the window, unlit (sunny): a painted strip of banana plants and bushes, a meadow in front of it */
const kebunT = () => card('mn-kebun', 2048, 1024, (g) => { const rnd = R(97); g.lineJoin = 'round'; g.lineCap = 'round'; const daun = (x: number, y: number, a: number, l: number, c: string) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * 0.25, -l * 0.26, l * 0.8, -l * 0.2, l, l * 0.18); g.bezierCurveTo(l * 0.7, l * 0.14, l * 0.3, l * 0.16, 0, 0); g.closePath(); fillInk(g, c, 7); g.beginPath(); g.moveTo(6, 0); g.quadraticCurveTo(l * 0.55, -l * 0.08, l * 0.95, l * 0.15); g.lineWidth = 4; g.strokeStyle = 'rgba(30,70,30,.55)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 24; i++) { g.beginPath(); g.ellipse(i * 92, 800 - rnd() * 50, 110, 100 + rnd() * 70, 0, 0, 7); g.fillStyle = ['#5a9c4c', '#66a854', '#4f9048'][i % 3]; g.fill(); }
  for (const [x, h, k] of [[180, 470, 1], [560, 400, 1.1], [900, 500, 0.95], [1250, 380, 1.1], [1610, 480, 1], [1900, 420, 1]]) { g.beginPath(); g.moveTo(x - 24 * k, 960); g.lineTo(x - 15 * k, h); g.lineTo(x + 15 * k, h); g.lineTo(x + 26 * k, 960); g.closePath(); fillInk(g, '#a8b858', 7); for (const [a, l, c] of [[-2.75, 190, '#4f9a48'], [-0.4, 190, '#4f9a48'], [-2.2, 210, '#63b256'], [-0.95, 215, '#63b256'], [-1.62, 190, '#7ac464']] as [number, number, string][]) { if (a < -1.7) { g.save(); g.translate(x, h + 8); g.scale(-1, 1); daun(0, 0, -Math.PI - a, l * k, c); g.restore(); } else daun(x, h + 8, a, l * k, c); }
    g.beginPath(); g.moveTo(x + 10, h + 14); g.quadraticCurveTo(x + 66, h + 24, x + 62, h + 66); g.lineWidth = 10; g.strokeStyle = '#5a7a34'; g.stroke(); for (let r = 0; r < 3; r++) for (let i = -1; i < 2; i++) { g.beginPath(); g.ellipse(x + 62 + i * 19, h + 84 + r * 26, 10, 24, i * -0.3, 0, 7); fillInk(g, '#ffd63a', 5); } }
  for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(i * 84, 960, 70, 60 + rnd() * 50, 0, 0, 7); g.fillStyle = i % 2 ? '#78bc54' : '#6ab04e'; g.fill(); } });
export const Kebun: React.FC = () => { if (!KEB) { const b = new Build(), y = -0.3; b.box('col', '#9ccc62', [0, y - 0.05, RZ0 - 6.4], [26, 0.1, 9.4]); KEB = meshes(b, {col: new THREE.MeshBasicMaterial({vertexColors: true, fog: false})}, false); } return <><Prims list={KEB} /><Card t={kebunT()} k="mn-kebun" p={[0.6, 1.55, RZ0 - 5]} s={[8.4, 4.2]} ro={0} /></>; };

// ---------------- the plate, the banana, the hat ----------------
const pirT = () => once('mn-pir', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.lineWidth = 12; g.strokeStyle = '#4a9ad8'; g.stroke(); g.beginPath(); g.arc(128, 128, 78, 0, 7); g.fillStyle = 'rgba(120,150,190,.2)'; g.fill(); return tex(c); });
let PIR: THREE.Object3D[] | null = null;
const KUL: [number, number, number][] = [[-0.29, 0.03, 0.1], [0.3, 0.05, -0.14], [-0.33, -0.09, -0.2]];
/** the plate; its peels lie beside it on the cloth, or (tumpuk) piled on it when it is held up */
export const Piring: React.FC<{p?: V3; kulit: number; tumpuk?: boolean; cam: THREE.Vector3}> = ({p = PIRING, kulit, tumpuk, cam}) => { if (!PIR) { const b = new Build(); b.add('col', CYL, '#ffffff', [0, 0.018, 0], [0.19, 0.034, 0.19]); PIR = meshes(b, MAT()); }
  return <group><group position={p}><Prims list={PIR} /><mesh geometry={PLANE} position={[0, 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.37, 0.37, 1]} layers={NOINK as any}><meshBasicMaterial map={pirT()} transparent depthWrite={false} toneMapped={false} /></mesh></group>{KUL.slice(0, kulit).map(([x, z, r], i) => <Pisang key={i} p={tumpuk ? [p[0] + x * 0.22, p[1] + 0.075 + 0.02 * i, p[2] + 0.04 * i] : [PIRING[0] + x, TOP + 0.05, PIRING[2] + z]} kind="kulit" s={0.8} rz={r + Math.PI} cam={cam} ro={2} />)}</group>; };
const pisangT = (kind: PisangK) => card('mn-pisang:' + kind, 640, 560, (g) => { g.translate(320, 300); g.scale(1300, 1300); pisangDraw(g, kind); });
const PS = 640 / 1300, PH = 560 / 1300;
/** the banana as a card, its middle at p; s 1 = 0.39 m long */
export const Pisang: React.FC<{p: V3; kind: PisangK; cam: THREE.Vector3; s?: number; rz?: number; ro?: number}> = ({p, kind, cam, s = 1, rz = 0, ro = 6}) => <group position={p} rotation={[0, yawTo(p, cam), 0]}><group rotation={[0, 0, rz]} scale={[s, s, 1]}><Card t={pisangT(kind)} k={'mn-pisang:' + kind} p={[0, (300 - 280) / 1300, 0.01]} s={[PS, PH]} ro={ro} /></group></group>;
const topiT = () => card('mn-topi', 900, 560, (g) => { g.translate(450, 400); g.scale(1400, 1400); topiBungaDraw(g, 0.2, 0); });
/** the hat standing on its brim at p (s 1 = Tini's size) */
export const Topi: React.FC<{p: V3; cam: THREE.Vector3; s?: number; rz?: number; ro?: number}> = ({p, cam, s = 0.92, rz = 0, ro = 5}) => <group position={p} rotation={[0, yawTo(p, cam), 0]}><group rotation={[0, 0, rz]} scale={[s, s, 1]}><Card t={topiT()} k="mn-topi" p={[0, (400 - 280) / 1400 + 0.05, 0.01]} s={[900 / 1400, 560 / 1400]} ro={ro} /></group></group>;

// ---------------- the monkey ----------------
export type PoseK = 'makan' | 'kaget' | 'nyengir' | 'kulit' | 'ingin' | 'lirik' | 'diam' | 'tarik' | 'tiga' | 'minta' | 'lompat' | 'lempar' | 'berdiri';
const PX = 0.00112, KW = 860, KH = 1000, CX = 430, YS = 872, YB = 968, BULU2 = '#6e4426';
const SEAT = new Set<PoseK>(['makan', 'kaget', 'nyengir', 'kulit', 'ingin', 'lirik', 'diam', 'lempar']);
const pis = (g: G, kind: PisangK, x: number, y: number, r: number, s = 1000) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); pisangDraw(g, kind); g.restore(); };
const topi = (g: G, x: number, y: number, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(1000, 1000); topiBungaDraw(g, 0.158, -0.098); g.restore(); };
const piring = (g: G, x: number, y: number, w = 96) => { g.beginPath(); g.ellipse(x, y, w, 24, 0, 0, 7); fillInk(g, '#ffffff', 10); g.beginPath(); g.ellipse(x, y - 3, w * 0.66, 12, 0, 0, 7); g.lineWidth = 7; g.strokeStyle = '#4a9ad8'; g.stroke(); };
/** three fingers up */
const tigaJari = (g: G, x: number, y: number) => { for (const [a, l] of [[-0.42, 62], [0, 70], [0.42, 62]]) { for (const [w, c] of [[34, INK], [18, '#f6d6a4']] as [number, string][]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l); g.lineWidth = w; g.strokeStyle = c; g.stroke(); } } g.beginPath(); g.ellipse(x, y + 4, 30, 28, 0, 0, 7); fillInk(g, '#f6d6a4', 9); g.beginPath(); g.moveTo(x - 14, y - 12); g.lineTo(x - 24, y - 56); g.lineWidth = 16; g.strokeStyle = '#f6d6a4'; g.stroke(); g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x, y - 62); g.stroke(); g.beginPath(); g.moveTo(x + 14, y - 12); g.lineTo(x + 24, y - 56); g.stroke(); };
const keraT = (pose: PoseK, v: number, hat: boolean) => card(`mn-kera:${pose}:${v}:${hat}`, KW, KH, (g) => { g.lineJoin = 'round'; g.lineCap = 'round'; const X = CX, hy = SEAT.has(pose) ? 500 : 480;
  const kep = (o: KepO, x = X, y = hy, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); kepalaM(g, 0, 0, o); if (hat) topi(g, 0, 0); g.restore(); };
  if (SEAT.has(pose)) {   // sitting on the chair: the thighs come forward, the feet dangle in front of the seat, the tail hangs down at the right
    tungkai(g, [X + 70, 850, X + 190, 850, X + 176, 960, X + 232, 930], 24, '#a06a3a', false); badan(g, X, 730, 96, 116); tungkai(g, [X - 46, 822, X - 104, 850, X - 84, 944], 42); tungkai(g, [X + 46, 822, X + 104, 850, X + 84, 944], 42);
    const S = (s: number) => X + s * 74, L = (s: number, ex: number, ey: number, x: number, y: number) => tungkai(g, [S(s), 676, ex, ey, x, y], 38);
    if (pose === 'makan') { kep({mata: v > 1 ? 'senang' : 'lirik', mulut: v % 2 ? 'kunyah' : 'penuh'}); pis(g, 'gigit', X, 700 + (v % 2) * 8, 0.04, 940); L(-1, X - 168, 760, X - 44, 716 + (v % 2) * 8); L(1, X + 168, 760, X + 44, 716 + (v % 2) * 8); }
    else if (pose === 'kaget') { kep({mata: 'bulat', mulut: 'penuh'}); pis(g, 'gigit', X, 708, 0, 940); L(-1, X - 168, 770, X - 44, 724); L(1, X + 168, 770, X + 44, 724); }
    else if (pose === 'nyengir') { kep({mata: 'senang', mulut: 'nyengir'}, X, hy, v ? 0.05 : -0.05); pis(g, 'kulit', X, 748, 0, 940); L(-1, X - 160, 790, X - 40, 744); L(1, X + 160, 790, X + 40, 744); }
    else if (pose === 'kulit') { pis(g, 'kulit', X + 246, 520 + v * 8, 0.12, 1050); kep({mata: 'senang', mulut: 'nyengir'}); L(-1, X - 180, 760, X - 76, 794); tungkai(g, [S(1), 676, X + 210, 720, X + 244, 566 + v * 8], 38); }
    else if (pose === 'ingin') { kep({mata: 'bulat', mulut: 'oh', ox: -22}, X, hy, -0.08); L(-1, X - 150, 760, X - 30, 700); L(1, X + 150, 760, X + 30, 700); }
    else if (pose === 'lirik') { kep({mata: 'lirik', mulut: v % 2 ? 'kunyah' : 'penuh', ox: 24}, X, hy, 0.04); pis(g, 'gigit', X, 712, 0, 940); L(-1, X - 168, 770, X - 44, 728); L(1, X + 168, 770, X + 44, 728); }
    else if (pose === 'lempar') { kep({mata: 'senang', mulut: 'senyum', ox: -14}); L(1, X + 160, 790, X + 60, 800); tungkai(g, [S(-1), 676, X - 200, 640, X - 218, 500], 38); }
    else { kep({mata: v ? 'tutup' : 'senang', mulut: 'senyum'}); L(-1, X - 130, 780, X - 56, 806); L(1, X + 130, 780, X + 56, 806); } }
  else {   // standing
    const kaki = (a = 0) => { tungkai(g, [X - 44, 812, X - 80 - a, 880, X - 66 - a, YB - 24], 42); tungkai(g, [X + 44, 812, X + 80 + a, 880, X + 66 + a, YB - 24], 42); };
    if (pose === 'tarik') {   // leaning back to the LEFT, both arms out to the right
      tungkai(g, [X - 60, 800, X - 190, 850, X - 300, 740, X - 250, 640], 24, '#a06a3a', false); tungkai(g, [X - 40, 812, X - 90, 880, X - 40, YB - 24], 42); tungkai(g, [X + 40, 806, X + 150, 860, X + 150, YB - 24], 42); badan(g, X - 6, 716, 96, 116, -0.14); kep(v ? {mata: 'tutup', mulut: 'nyengir', ox: 12} : {mata: 'bulat', mulut: 'nyengir', ox: 16}, X - 22, hy, -0.12); tungkai(g, [X + 60, 660, X + 150, 700, X + 268, 664], 38); tungkai(g, [X + 40, 700, X + 150, 760, X + 262, 712], 38); }
    else if (pose === 'lompat') { tungkai(g, [X - 90, 760, X - 200, 800, X - 290, 700, X - 240, 600], 24, '#a06a3a', false); tungkai(g, [X - 60, 800, X - 150, 850, X - 220, 820], 42); tungkai(g, [X - 30, 820, X - 60, 910, X - 140, 920], 42); badan(g, X, 730, 118, 86, -0.5); tungkai(g, [X + 80, 670, X + 190, 700, X + 270, 620], 38); tungkai(g, [X + 70, 700, X + 180, 770, X + 250, 740], 38); kep({mata: 'bulat', mulut: 'nyengir', ox: 20}, X + 90, 540); }
    else { tungkai(g, [X + 70, 790, X + 210, 830, X + 290, 720, X + 230, 620], 24, '#a06a3a', false); kaki(); badan(g, X, 710, 94, 116); kep(pose === 'minta' ? {mata: 'bulat', mulut: 'senyum'} : pose === 'berdiri' ? {mata: 'senang', mulut: 'senyum'} : {mata: 'senang', mulut: 'nyengir'}, X, hy, v ? 0.05 : -0.02);
      if (pose === 'minta') { tungkai(g, [X + 72, 660, X + 180, 740, X + 90, 770], 38); tungkai(g, [X - 72, 660, X - 180, 740, X - 90, 770], 38); piring(g, X, 760 - v * 6, 112); }
      else if (pose === 'tiga') { piring(g, X - 172, 762, 96); tungkai(g, [X - 72, 660, X - 170, 700, X - 120, 772], 38); tungkai(g, [X + 72, 660, X + 210, 700, X + 226, 560 - v * 8], 38, '#a06a3a', false); tigaJari(g, X + 228, 536 - v * 8); }
      else { tungkai(g, [X + 72, 660, X + 140, 760, X + 60, 780], 38); tungkai(g, [X - 72, 660, X - 140, 760, X - 60, 780], 38); } } } });
/** p = the seat (sitting poses) or the feet (standing poses); dir -1 = mirrored; sq = squash */
export const Kera: React.FC<{p: V3; pose: PoseK; v?: number; hat?: boolean; cam: THREE.Vector3; s?: number; dir?: 1 | -1; tint?: string; rz?: number; sq?: number; ro?: number}> = ({p, pose, v = 0, hat = false, cam, s = 1, dir = 1, tint, rz = 0, sq = 0, ro = 5}) => { const y = SEAT.has(pose) ? YS : YB, q = PX * s; return <group position={p} rotation={[0, yawTo(p, cam), 0]}><group scale={[dir * (1 + sq), 1 - sq, 1]} rotation={[0, 0, rz]}><Card t={keraT(pose, v, hat)} k={`mn-kera:${pose}:${v}:${hat}`} p={[0, (y - KH / 2) * q, 0.01]} s={[KW * q, KH * q]} tint={tint} ro={ro} /></group></group>; };
/** only the head over a window sill (p = the sill's edge): v 0 = just the eyes and the tuft, 1 = grinning, 2 = pleading */
const intipT = (v: number) => card('mn-intip' + v, 520, 460, (g) => { g.lineJoin = 'round'; g.lineCap = 'round'; kepalaM(g, 260, 230, v === 0 ? {mata: 'bulat', mulut: 'senyum'} : v === 1 ? {mata: 'senang', mulut: 'nyengir'} : {mata: 'bulat', mulut: 'senyum'}); for (const s of [-1, 1]) { g.beginPath(); g.ellipse(260 + s * 160, 372, 46, 34, 0, 0, 7); fillInk(g, '#f6d6a4', 11); for (const d of [-16, 16]) { g.beginPath(); g.moveTo(260 + s * 160 + d, 374); g.lineTo(260 + s * 160 + d, 400); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } } });
/** naik 0 = hidden below the sill .. 1 = the whole head */
export const Intip: React.FC<{p: V3; v: number; naik: number; cam: THREE.Vector3; s?: number}> = ({p, v, naik, cam, s = 0.62}) => naik <= 0.02 ? null : <group position={[p[0], p[1] - s * 0.9 * (1 - naik), p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={intipT(v)} k={'mn-intip' + v} p={[0, s * 0.42, 0]} s={[s * 520 / 460, s]} ro={1} /></group>;
const ekorT = (v: number) => card('mn-ekor' + v, 320, 520, (g) => { g.lineCap = 'round'; const w = [-26, 0, 26, 0][v], L = () => { g.beginPath(); g.moveTo(160, 540); g.bezierCurveTo(150 - w, 400, 220 + w, 300, 170 + w, 190); g.bezierCurveTo(140 + w, 110, 60 + w, 120, 74 + w, 180); g.bezierCurveTo(84 + w, 214, 120 + w, 206, 124 + w, 178); }; L(); g.lineWidth = 58; g.strokeStyle = INK; g.stroke(); L(); g.lineWidth = 36; g.strokeStyle = '#a06a3a'; g.stroke(); g.beginPath(); g.moveTo(74 + w, 180); g.bezierCurveTo(84 + w, 214, 120 + w, 206, 124 + w, 178); g.lineWidth = 36; g.strokeStyle = BULU2; g.stroke(); });
/** the tail alone: its root at p, up (turun = hanging down from p) */
export const Ekor: React.FC<{p: V3; v: number; cam: THREE.Vector3; s?: number; turun?: boolean; dir?: 1 | -1; ro?: number}> = ({p, v, cam, s = 0.5, turun, dir = 1, ro = 1}) => <group position={p} rotation={[0, yawTo(p, cam), 0]}><group rotation={[0, 0, turun ? Math.PI : 0]} scale={[dir, 1, 1]}><Card t={ekorT(v)} k={'mn-ekor' + v} p={[0, s * 0.5, 0]} s={[s * 320 / 520, s]} ro={ro} /></group></group>;

// ---------------- small effects ----------------
const bintangT = () => card('mn-bintang', 256, 256, (g) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 46 : 112; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); fillInk(g, '#ffd52e', 14); });
export const Bintang: React.FC<{p: V3; k: number; cam: THREE.Vector3; s?: number}> = ({p, k, cam, s = 0.13}) => k <= 0 || k >= 1 ? null : <group position={p} rotation={[0, yawTo(p, cam), 0]}>{[0, 1, 2, 3, 4].map((i) => { const a = i * 1.26 + 0.4, r = 0.2 + 0.32 * k, q = s * Math.sin(Math.PI * k) * (0.8 + 0.3 * (i % 2)); return <Card key={i} t={bintangT()} k="mn-bintang" p={[Math.cos(a) * r, Math.sin(a) * r, 0.02]} s={[q, q]} rz={k * 2 + i} ro={8} />; })}</group>;
const sentakT = () => card('mn-sentak', 200, 200, (g) => { g.lineCap = 'round'; for (const a of [-0.6, 0, 0.6]) for (const [w, c] of [[26, INK], [13, '#ffffff']] as [number, string][]) { g.beginPath(); g.moveTo(40 + Math.cos(a) * 30, 100 + Math.sin(a) * 40); g.lineTo(40 + Math.cos(a) * 126, 100 + Math.sin(a) * 96); g.lineWidth = w; g.strokeStyle = c; g.stroke(); } });
/** three jerk lines beside the tugged banana, dir = the side they point to */
export const Sentak: React.FC<{p: V3; k: number; dir: 1 | -1; cam: THREE.Vector3}> = ({p, k, dir, cam}) => k <= 0 || k >= 1 ? null : <group position={p} rotation={[0, yawTo(p, cam), 0]}><group scale={[dir * (0.7 + 0.4 * k), 0.7 + 0.4 * k, 1]}><Card t={sentakT()} k="mn-sentak" p={[0.1, 0, 0.03]} s={[0.3, 0.3]} ro={8} /></group></group>;

// ---------------- thought bubbles ----------------
export type BalonK = 'monyet' | 'coret' | 'rebut' | 'bagi';
const awan = (g: G, W: number, H: number, right: boolean) => { const P = () => { g.beginPath(); for (const [x, y, r] of [[0.2, 0.45, 0.165], [0.37, 0.27, 0.19], [0.63, 0.27, 0.19], [0.8, 0.45, 0.165], [0.69, 0.63, 0.18], [0.45, 0.66, 0.18], [0.27, 0.61, 0.16]] as [number, number, number][]) { g.moveTo(x * W + r * W, y * H); g.arc(x * W, y * H, r * W, 0, 7); } }; P(); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fffdf6'; g.fill(); g.fillRect(W * 0.26, H * 0.28, W * 0.48, H * 0.38); for (const [x, y, r] of [[right ? 0.72 : 0.28, 0.89, 0.034], [right ? 0.8 : 0.2, 0.96, 0.02]]) { g.beginPath(); g.arc(x * W, y * H, r * W, 0, 7); fillInk(g, '#fffdf6', 8); } };
const stamp = (g: G, t: {tex: THREE.Texture; w: number; h: number; ax: number; ay: number}, x: number, y: number, k: number) => g.drawImage((t.tex as THREE.CanvasTexture).image as HTMLCanvasElement, x - t.ax * k, y - t.ay * k, t.w * k, t.h * k);
const kepala = (g: G, who: 'tonokp' | 'tinitp', x: number, y: number, k: number, br: string, ey: string, mo: string) => { stamp(g, headTex(who, 'front'), x, y, k); stamp(g, browsTex(br as any), x, y - 0.07 * k, k); stamp(g, eyesTex(ey as any, 0), x, y + 0.004 * k, k); stamp(g, mouthTex(mo as any, 'M'), x, y + 0.115 * k, k); };
const balonT = (kind: BalonK, right: boolean) => card(`mn-balon:${kind}:${right}`, 640, 600, (g, W, H) => { awan(g, W, H, right); g.lineJoin = 'round'; g.lineCap = 'round';
  if (kind === 'monyet' || kind === 'coret') { for (const s of [-1, 1]) { g.save(); g.translate(320 + s * 122, 268); g.scale(-s, 1); g.rotate(-0.08); kepalaM(g, 0, 0, {mata: 'bulat', mulut: 'oh', ox: 16}, 0.82); g.restore(); } pis(g, 'utuh', 320, 396, 0, 620); if (kind === 'coret') for (const [w, c] of [[52, INK], [32, '#e8242e']] as [number, string][]) { g.lineWidth = w; g.strokeStyle = c; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(320 - e * 150, 140); g.lineTo(320 + e * 150, 440); g.stroke(); } } }
  if (kind === 'rebut') { kepala(g, 'tonokp', 178, 262, 330, 'angry', 'wide', 'grit'); kepala(g, 'tinitp', 462, 262, 330, 'angry', 'wide', 'grit'); g.beginPath(); g.moveTo(212, 420); g.bezierCurveTo(230, 372, 286, 404, 318, 378); g.bezierCurveTo(356, 360, 380, 400, 430, 386); g.bezierCurveTo(470, 392, 452, 440, 408, 438); g.bezierCurveTo(350, 452, 290, 446, 250, 446); g.bezierCurveTo(212, 448, 200, 436, 212, 420); g.closePath(); fillInk(g, '#ffe27a', 11); for (const [x, y, r] of [[196, 380, 13], [462, 366, 12], [320, 344, 10]]) { g.beginPath(); g.arc(x, y, r, 0, 7); fillInk(g, '#ffe27a', 8); } pis(g, 'kulit', 322, 410, 0.1, 560); }
  if (kind === 'bagi') { kepala(g, 'tonokp', 178, 262, 330, 'up', 'happy', 'grin'); kepala(g, 'tinitp', 462, 262, 330, 'up', 'happy', 'grin'); pis(g, 'separuh', 236, 404, -0.14, 640); pis(g, 'separuh', 408, 404, 0.14, 640); } });
export const Balon: React.FC<{p: V3; kind: BalonK; k: number; cam: THREE.Vector3; s?: number; right?: boolean}> = ({p, kind, k, cam, s = 0.76, right = false}) => { if (k <= 0.01 || k >= 1) return null; const q = s * (k < 0.13 ? pop(k / 0.13) : k > 0.92 ? (1 - k) / 0.08 : 1); return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={balonT(kind, right)} k={`mn-balon:${kind}:${right}`} s={[q, q * 0.94]} ro={9} /></group>; };

// ---------------- the thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const}), sh = `0 ${10 * k}px 0 rgba(0,0,0,.55)`;
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.045, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 20 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 92 * k, whiteSpace: 'nowrap', color: '#ffffff', textShadow: sh, ...st('#241726', 24)}}>JANGAN</div>
    <div style={{fontSize: 118 * k, whiteSpace: 'nowrap', color: '#ffd92e', textShadow: sh, ...st('#241726', 26)}}>BERTENGKAR</div>
    <div style={{fontSize: 72 * k, whiteSpace: 'nowrap', color: '#ffffff', textShadow: sh, marginTop: 6 * k, ...st('#241726', 20)}}>NANTI JADI</div>
    <div style={{fontSize: 146 * k, whiteSpace: 'nowrap', color: '#ff8a3a', textShadow: sh, ...st('#241726', 28)}}>MONYET!</div>
  </div>;
};
