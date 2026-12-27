// NASI kit (story-level, same language as 10_bantal / 09_rezeki: flat toon solids with vertex colours, painted canvas, ink).
//   Dapur      - Nenek Ijah's kitchen + dining table: tiled floor, cream walls, counter with a two-burner stove, rice cooker, dish rack,
//                water jug and glasses, a window over it, the lemari makan, the table with its oilcloth, three chairs, the hanging lamp,
//                the light switch by the east doorway and the dark hallway beyond it
//   Food       - sayur asem (bowl), tempe goreng (plate, pieces counted), sambal terasi (cobek), bakul nasi, glasses of water
//   Plate      - an enamel plate with rice: a mound that can be pushed to the rim, and loose grains (the clean-plate ending)
//   RiceFace   - the crying face on the rice (the myth / the thumbnail), drawn as a camera-facing card with tears
//   Tissues    - a tissue box on the table and tissues flying up when Kak Sari laughs
//   DaySky / Rain - the sawah sky (hot sun -> grey rain) and falling rain streaks around Pak Tani
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, CONE} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {X0, X1, Z0, Z1, CEIL, WT, DOOR, SWITCH, WIN, COUNTER, LEMARI, TABLE, LAMP, CH_RAKA, CH_SARI, CH_NENEK, SEAT_H, HALL_X,
  SAYUR, TEMPE, SAMBAL, BAKUL, type V3} from './nasiData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };

const plankT = () => once('n-plank', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.05 + rnd() * 0.1})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(50,25,10,.4)'; g.fillRect(0, k, 256, 3);
    for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(90,50,20,${0.1 + rnd() * 0.12})`; g.lineWidth = 1.5; g.beginPath(); const o = k + 6 + rnd() * 22; g.moveTo(0, o); g.bezierCurveTo(80, o + 4, 170, o - 4, 256, o + 2); g.stroke(); } }
  return tex(c, true); });
const wallT = () => once('n-wall', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,110,90' : '255,255,250'},${0.04 + rnd() * 0.06})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 40, 8 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
const tileT = () => once('n-tile', () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.fillStyle = ((x + y) / 64) % 2 ? 'rgba(120,90,70,.2)' : 'rgba(255,255,255,0)'; g.fillRect(x, y, 64, 64); }
  g.strokeStyle = 'rgba(80,50,30,.35)'; g.lineWidth = 2; for (let k = 0; k <= 256; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  return tex(c, true); });
const wtileT = () => once('n-wtile', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(70,90,110,.35)'; g.lineWidth = 2; for (let k = 0; k <= 128; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 128); g.moveTo(0, k); g.lineTo(128, k); g.stroke(); }
  return tex(c, true); });
const clothT = () => once('n-cloth', () => { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);   // checked oilcloth
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) if (((x + y) / 16) % 2) { g.fillStyle = 'rgba(200,60,50,.55)'; g.fillRect(x, y, 16, 16); }
  for (let k = 0; k < 128; k += 32) { g.fillStyle = 'rgba(200,60,50,.25)'; g.fillRect(k, 0, 16, 128); g.fillRect(0, k, 128, 16); }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true}), wall: lookToon({map: wallT(), vertexColors: true}),
  tile: lookToon({map: tileT(), vertexColors: true}), wtile: lookToon({map: wtileT(), vertexColors: true}), cloth: lookToon({map: clothT(), vertexColors: true})});

// ---------------- the room (static geometry) ----------------
function buildRoom() {
  const b = new Build(), t = WT, WALL = '#f0e2c0', cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  b.box('tile', '#e8d8c0', [cx, -0.01, cz], [X1 - X0 + 0.3, 0.02, Z1 - Z0 + 0.3], undefined, [1.2, 1.2]);
  // back wall with the window gap
  const bw = (x0: number, x1: number, y0: number, y1: number) => b.box('wall', WALL, [(x0 + x1) / 2, (y0 + y1) / 2, Z0 - t / 2], [x1 - x0, y1 - y0, t], undefined, [1.5, 1.5]);
  bw(X0 - t, WIN.x0, 0, CEIL); bw(WIN.x1, X1 + t, 0, CEIL); bw(WIN.x0, WIN.x1, 0, WIN.y0); bw(WIN.x0, WIN.x1, WIN.y1, CEIL);
  b.box('wall', WALL, [cx, CEIL / 2, Z1 + t / 2], [X1 - X0 + 2 * t, CEIL, t], undefined, [1.5, 1.5]);
  b.box('wall', WALL, [X0 - t / 2, CEIL / 2, cz], [t, CEIL, Z1 - Z0], undefined, [1.5, 1.5]);
  const ew = (z0: number, z1: number, y0: number, y1: number) => b.box('wall', WALL, [X1 + t / 2, (y0 + y1) / 2, (z0 + z1) / 2], [t, y1 - y0, z1 - z0], undefined, [1.5, 1.5]);
  ew(Z0, DOOR.z0, 0, CEIL); ew(DOOR.z1, Z1, 0, CEIL); ew(DOOR.z0, DOOR.z1, DOOR.h, CEIL);
  for (const z of [DOOR.z0 - 0.035, DOOR.z1 + 0.035]) b.box('col', '#7a4a2a', [X1 + t / 2, DOOR.h / 2, z], [t + 0.05, DOOR.h, 0.07]);
  b.box('col', '#7a4a2a', [X1 + t / 2, DOOR.h + 0.035, (DOOR.z0 + DOOR.z1) / 2], [t + 0.05, 0.07, DOOR.z1 - DOOR.z0 + 0.14]);
  // tiled splashback behind the counter, skirting
  b.box('wtile', '#d8eef2', [(COUNTER.x0 + COUNTER.x1) / 2, COUNTER.h + 0.3, Z0 + 0.012], [COUNTER.x1 - COUNTER.x0, 0.6, 0.02], undefined, [0.5, 0.5]);
  b.box('col', '#c8a070', [cx, 0.06, Z0 + 0.015], [X1 - X0, 0.12, 0.03]); b.box('col', '#c8a070', [X0 + 0.015, 0.06, cz], [0.03, 0.12, Z1 - Z0]);
  // window frame + sill + a little curtain
  const wx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0;
  for (const x of [WIN.x0 - 0.035, WIN.x1 + 0.035, wx]) b.box('col', '#3f7a5a', [x, (WIN.y0 + WIN.y1) / 2, Z0 - t / 2], [0.07, WIN.y1 - WIN.y0 + 0.14, t + 0.04]);
  b.box('col', '#3f7a5a', [wx, WIN.y1 + 0.035, Z0 - t / 2], [ww + 0.14, 0.07, t + 0.04]); b.box('col', '#3f7a5a', [wx, WIN.y0 - 0.03, Z0 - t / 2], [ww + 0.14, 0.06, t + 0.06]);
  b.box('col', '#f2b234', [wx, WIN.y1 - 0.1, Z0 + 0.05], [ww + 0.1, 0.22, 0.02]);
  // the counter: wooden cabinet doors, a tiled top
  const C = COUNTER, ccx = (C.x0 + C.x1) / 2, ccz = (C.z0 + C.z1) / 2;
  b.box('wood', '#9a6a3e', [ccx, (C.h - 0.04) / 2, ccz], [C.x1 - C.x0, C.h - 0.04, C.z1 - C.z0], undefined, [0.8, 0.8]);
  b.box('col', '#e8e4dc', [ccx, C.h - 0.02, ccz + 0.02], [C.x1 - C.x0 + 0.04, 0.04, C.z1 - C.z0 + 0.04]);
  for (let x = C.x0 + 0.3; x < C.x1; x += 0.6) b.box('col', '#7a4a2a', [x, 0.4, C.z1 + 0.008], [0.5, 0.62, 0.012]);
  // two-burner gas stove + a pot + a wok, the gas tank under the counter is hidden
  b.box('col', '#3a3a44', [-2.35, C.h + 0.05, ccz], [0.7, 0.1, 0.42]); for (const x of [-2.52, -2.18]) b.add('col', CYL, '#22222a', [x, C.h + 0.105, ccz], [0.08, 0.01, 0.08]);
  b.add('col', CYL, '#c9ccd2', [-2.52, C.h + 0.2, ccz], [0.13, 0.17, 0.13]); b.add('col', CYL, '#8a8e98', [-2.52, C.h + 0.29, ccz], [0.135, 0.015, 0.135]);
  b.add('col', SPH, '#3a3a40', [-2.18, C.h + 0.14, ccz], [0.17, 0.05, 0.17]);
  // rice cooker (white with a flower print colour band), a dish rack with plates, a water jug with glasses
  b.add('col', CYL, '#f4f0e6', [-1.35, C.h + 0.13, ccz], [0.15, 0.26, 0.15]); b.add('col', SPH, '#f4f0e6', [-1.35, C.h + 0.26, ccz], [0.15, 0.06, 0.15]);
  b.add('col', CYL, '#e86a8a', [-1.35, C.h + 0.1, ccz], [0.152, 0.05, 0.152]); b.box('col', '#3a3a44', [-1.35, C.h + 0.15, ccz + 0.14], [0.05, 0.04, 0.03]);
  b.box('col', '#c9ccd2', [-0.75, C.h + 0.12, ccz], [0.42, 0.24, 0.3]);
  for (let i = 0; i < 5; i++) b.add('col', CYL, i % 2 ? '#f4f0e6' : '#bfe0f0', [-0.9 + i * 0.07, C.h + 0.17, ccz], [0.11, 0.015, 0.11], [0, 0, Math.PI / 2]);
  b.add('col', CYL, '#c8e0e8', [0.1, C.h + 0.13, ccz], [0.07, 0.26, 0.07]); b.add('col', CYL, '#2f6fb0', [0.1, C.h + 0.27, ccz], [0.05, 0.03, 0.05]);
  for (const x of [0.28, 0.4]) b.add('col', CYL, '#e6f2f4', [x, C.h + 0.06, ccz + 0.05], [0.035, 0.11, 0.035]);
  // shelf over the counter with jars, hanging ladles
  b.box('wood', '#8a5a32', [-0.3, 1.95, Z0 + 0.13], [1.4, 0.04, 0.25]);
  for (let i = 0; i < 5; i++) b.add('col', CYL, ['#f2b234', '#c8402a', '#5cb84a', '#f4f0e6', '#8a5a32'][i], [-0.85 + i * 0.27, 2.05, Z0 + 0.13], [0.06, 0.16, 0.06]);
  for (let i = 0; i < 3; i++) b.add('col', CYL, '#a8acb4', [-2.7 + i * 0.12, 1.55, Z0 + 0.04], [0.008, 0.3, 0.008]);
  // the lemari makan (glass-fronted food cupboard) with plates and jars inside
  const L = LEMARI, lx = (L.x0 + L.x1) / 2, lz = (L.z0 + L.z1) / 2;
  b.box('wood', '#7a4a2a', [lx, L.h / 2, lz], [L.x1 - L.x0, L.h, L.z1 - L.z0], undefined, [0.8, 0.8]);
  b.box('col', '#bcd8e0', [lx, L.h * 0.68, L.z1 + 0.006], [L.x1 - L.x0 - 0.12, L.h * 0.5, 0.01]);
  b.box('col', '#6a3a22', [lx, L.h * 0.68, L.z1 + 0.012], [0.04, L.h * 0.5, 0.012]);
  for (let i = 0; i < 4; i++) b.add('col', CYL, '#f4f0e6', [L.x0 + 0.2 + i * 0.22, L.h * 0.62, L.z1 - 0.12], [0.09, 0.012, 0.09], [Math.PI / 2, 0, 0]);
  b.box('col', '#5a3a22', [lx, L.h * 0.22, L.z1 + 0.008], [L.x1 - L.x0 - 0.12, L.h * 0.32, 0.012]);
  // a calendar and a clock on the walls
  b.box('col', '#f8f4ea', [X0 + 0.04, 1.6, -1.6], [0.02, 0.55, 0.42]); b.box('col', '#c8302a', [X0 + 0.05, 1.8, -1.6], [0.01, 0.13, 0.42]);
  b.add('col', CYL, '#f8f4ea', [X0 + 0.05, 2.15, 0.6], [0.16, 0.03, 0.16], [0, 0, Math.PI / 2]); b.add('col', CYL, '#3f7a5a', [X0 + 0.04, 2.15, 0.6], [0.18, 0.02, 0.18], [0, 0, Math.PI / 2]);
  // the table: legs + oilcloth top
  const T = TABLE; b.box('cloth', '#ffffff', [T.x, T.h - 0.02, T.z], [T.w + 0.06, 0.04, T.d + 0.06], undefined, [0.3, 0.3]);
  for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [T.x + ex * (T.w / 2 - 0.06), (T.h - 0.04) / 2, T.z + ez * (T.d / 2 - 0.06)], [0.06, T.h - 0.04, 0.06]);
  for (const ez of [-1, 1]) b.box('col', '#e8e0d0', [T.x, T.h - 0.07, T.z + ez * (T.d / 2 + 0.03)], [T.w + 0.06, 0.07, 0.008]);   // the cloth's hanging edge
  for (const ex of [-1, 1]) b.box('col', '#e8e0d0', [T.x + ex * (T.w / 2 + 0.03), T.h - 0.07, T.z], [0.008, 0.07, T.d + 0.06]);
  // chairs: seat + legs + backrest away from the table
  const chair = (x: number, z: number, back: 'z' | 'x') => {
    b.box('wood', '#8a5a32', [x, SEAT_H - 0.025, z], [0.4, 0.05, 0.4], undefined, [0.6, 0.6]);
    b.box('col', '#c8402a', [x, SEAT_H + 0.05, z], [0.36, 0.1, 0.36]);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('wood', '#6a3a22', [x + ex * 0.16, (SEAT_H - 0.05) / 2, z + ez * 0.16], [0.04, SEAT_H - 0.05, 0.04]);
    if (back === 'z') b.box('wood', '#8a5a32', [x, SEAT_H + 0.3, z - 0.18], [0.4, 0.5, 0.04], undefined, [0.6, 0.6]);
    else b.box('wood', '#8a5a32', [x - 0.18, SEAT_H + 0.3, z], [0.04, 0.5, 0.4], undefined, [0.6, 0.6]);
  };
  chair(CH_RAKA.x, CH_RAKA.z, 'z'); chair(CH_SARI.x, CH_SARI.z, 'z'); chair(CH_NENEK.x, CH_NENEK.z, 'x');
  // the light switch by the doorway (inside, on the east wall)
  b.box('col', '#f4f0e6', [SWITCH[0] - 0.01, SWITCH[1], SWITCH[2]], [0.02, 0.12, 0.08]); b.box('col', '#c8c0b0', [SWITCH[0] - 0.025, SWITCH[1], SWITCH[2]], [0.012, 0.04, 0.025]);
  // lamp cord + shade (the bulb is dynamic)
  b.add('col', CYL, '#3a2a24', [LAMP[0], (CEIL + LAMP[1]) / 2 + 0.08, LAMP[2]], [0.008, CEIL - LAMP[1] - 0.16, 0.008]);
  b.add('col', CONE, '#2f6f73', [LAMP[0], LAMP[1] + 0.1, LAMP[2]], [0.2, 0.14, 0.2]);
  // the hallway beyond the doorway: floor, far wall with a framed photo, a curtain to a bedroom
  b.box('wood', '#a8743e', [HALL_X, -0.008, 0.4], [1.5, 0.02, 7], undefined, [0.8, 0.8]);
  b.box('wall', '#e6d2b0', [HALL_X + 0.72, CEIL / 2, 0.4], [0.08, CEIL, 7], undefined, [1.5, 1.5]);
  b.box('col', '#6a3a22', [HALL_X + 0.66, 1.6, 0.85], [0.03, 0.4, 0.32]); b.box('col', '#bfe0f0', [HALL_X + 0.645, 1.6, 0.85], [0.01, 0.34, 0.26]);
  b.box('col', '#8a5aa8', [HALL_X + 0.6, 1.05, 2.6], [0.03, 1.9, 0.8]);
  b.box('wall', '#e6d2b0', [HALL_X, CEIL + 0.04, 0.4], [1.6, 0.08, 7]);
  return b;
}
let ROOM_M: THREE.Object3D[] | null = null;

export const Dapur: React.FC<{night: boolean; lampK: number}> = ({night, lampK}) => {
  const mats = useMemo(() => MAT(), []);
  if (!ROOM_M) ROOM_M = meshes(buildRoom(), mats);
  const sky = useMemo(() => {
    const mk = (a: string, b: string, moon: boolean) => { const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
      if (moon) { g.beginPath(); g.arc(40, 80, 7, 0, 7); g.fillStyle = '#f8f0c8'; g.fill(); }
      return new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.DoubleSide}); };
    return {day: mk('#7cc4f0', '#e6f4fb', false), night: mk('#0c1030', '#26306a', true)};
  }, []);
  const on = lampK > 0.5;
  return <group>
    <Prims list={ROOM_M} />
    <mesh geometry={BOX} position={[(X0 + X1) / 2, CEIL + 0.05, (Z0 + Z1) / 2]} scale={[X1 - X0 + 0.3, 0.1, Z1 - Z0 + 0.3]} receiveShadow><meshToonMaterial color={'#f2ead8'} /></mesh>
    <mesh geometry={PLANE} material={night ? sky.night : sky.day} position={[(WIN.x0 + WIN.x1) / 2, 2, Z0 - 6]} scale={[30, 14, 1]} />
    {/* green banana leaves outside the window (day) */}
    {!night && [-2.0, -1.4].map((x, i) => <mesh key={i} geometry={SPH} position={[x, 1.7 + i * 0.2, Z0 - 1.2]} scale={[0.55, 0.35, 0.1]}><meshToonMaterial color={'#5c9a3e'} /></mesh>)}
    {/* the bulb: dark glass when off, glowing when on */}
    <mesh geometry={SPH} position={[LAMP[0], LAMP[1], LAMP[2]]} scale={0.06}><meshBasicMaterial color={on ? '#fff4c8' : '#9a9488'} toneMapped={false} /></mesh>
    {lampK > 0.02 && <pointLight position={[LAMP[0], LAMP[1] - 0.12, LAMP[2]]} intensity={7 * lampK} distance={7} decay={1.4} color={'#ffd9a0'} />}
    {night && lampK < 0.5 && <pointLight position={[HALL_X, 2.0, 2.4]} intensity={1.2} distance={5} decay={1.6} color={'#7f9cff'} />}
  </group>;
};

// ---------------- the plates and the food ----------------
const riceT = () => once('n-rice', () => { const c = cv(128, 128), g = c.getContext('2d')!, rnd = R(77); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 260; i++) { g.save(); g.translate(rnd() * 128, rnd() * 128); g.rotate(rnd() * 3); g.beginPath(); g.ellipse(0, 0, 4, 1.8, 0, 0, 7); g.fillStyle = `rgba(200,200,190,${0.35 + rnd() * 0.3})`; g.fill(); g.restore(); }
  return tex(c, true); });
let RICE_M: THREE.Material | null = null;
const PLATE_M = () => ({w: lookToon({color: '#f8f6f0'}), rim: lookToon({color: '#2f6fb0'})});
let PM: ReturnType<typeof PLATE_M> | null = null;
/** grains scattered on the plate (deterministic spots) */
const GRAINS: [number, number, number][] = (() => { const r = R(99), o: [number, number, number][] = []; for (let i = 0; i < 40; i++) { const a = r() * 6.283, d = 0.02 + r() * 0.08; o.push([Math.cos(a) * d, Math.sin(a) * d, r() * 3]); } return o; })();
export type RiceState = {mound: number; edge: number; grains: number; spoon?: number};
/** plate at p (y = table top); mound 0..1 = the heap's size, edge 0..1 = how far it has been pushed toward the rim (+x side, away from
 *  the camera's left), grains = loose grains left on the plate */
export const Plate: React.FC<{p: V3; rice: RiceState; s?: number; dir?: number}> = ({p, rice, s = 1, dir = 1}) => {
  if (!RICE_M) RICE_M = lookToon({map: riceT(), color: '#ffffff'});
  if (!PM) PM = PLATE_M();
  const m = rice.mound, ex = dir * 0.055 * rice.edge;
  return <group position={p} scale={s}>
    <mesh geometry={CYL} material={PM.rim} position={[0, 0.006, 0]} scale={[0.125, 0.012, 0.125]} castShadow receiveShadow />
    <mesh geometry={CYL} material={PM.w} position={[0, 0.0125, 0]} scale={[0.112, 0.002, 0.112]} receiveShadow />
    {m > 0.01 && <mesh geometry={SPH} material={RICE_M} position={[ex, 0.013, -0.01 * rice.edge]} scale={[0.075 * Math.sqrt(m) * (1 - 0.25 * rice.edge), 0.05 * m, 0.07 * Math.sqrt(m) * (1 - 0.15 * rice.edge)]} castShadow />}
    {GRAINS.slice(0, Math.max(0, Math.round(rice.grains))).map(([x, z, r], i) => <mesh key={i} geometry={SPH} material={RICE_M} position={[x, 0.017, z]} rotation={[0, r, 0]} scale={[0.012, 0.006, 0.006]} />)}
  </group>;
};
let FOOD: THREE.Object3D[] | null = null;
function buildFood(nTempe: number) {
  const b = new Build();
  // sayur asem: a deep white bowl with a reddish-brown broth and pieces of corn, long beans and melinjo leaves
  b.add('col', CYL, '#f4f0e6', [SAYUR[0], SAYUR[1] + 0.045, SAYUR[2]], [0.11, 0.09, 0.11]); b.add('col', CYL, '#c8783a', [SAYUR[0], SAYUR[1] + 0.088, SAYUR[2]], [0.098, 0.006, 0.098]);
  for (const [x, z, c] of [[0.03, 0.02, '#f2d040'], [-0.04, 0.01, '#5cb84a'], [0.0, -0.04, '#f2d040'], [-0.02, 0.05, '#3f8a3e'], [0.05, -0.02, '#8fc050']] as [number, number, string][])
    b.add('col', SPH, c, [SAYUR[0] + x, SAYUR[1] + 0.092, SAYUR[2] + z], [0.018, 0.008, 0.018]);
  // tempe goreng on a plate
  b.add('col', CYL, '#f8f6f0', [TEMPE[0], TEMPE[1] + 0.006, TEMPE[2]], [0.1, 0.012, 0.1]);
  for (let i = 0; i < nTempe; i++) b.box('col', '#b8782a', [TEMPE[0] - 0.035 + (i % 2) * 0.07, TEMPE[1] + 0.022 + Math.floor(i / 2) * 0.016, TEMPE[2] - 0.02 + (i % 3) * 0.02], [0.06, 0.014, 0.04], [0, i * 0.4, 0]);
  // sambal terasi in a stone cobek with its ulekan
  b.add('col', CYL, '#6a6a70', [SAMBAL[0], SAMBAL[1] + 0.02, SAMBAL[2]], [0.07, 0.04, 0.07]); b.add('col', CYL, '#c8302a', [SAMBAL[0], SAMBAL[1] + 0.041, SAMBAL[2]], [0.055, 0.004, 0.055]);
  b.add('col', CYL, '#5a5a60', [SAMBAL[0] + 0.03, SAMBAL[1] + 0.07, SAMBAL[2]], [0.014, 0.1, 0.014], [0, 0, 0.6]);
  // the bakul nasi (bamboo rice basket, white rice inside) and two glasses of water
  b.add('col', CYL, '#d8b070', [BAKUL[0], BAKUL[1] + 0.05, BAKUL[2]], [0.1, 0.1, 0.1]); b.add('col', SPH, '#ffffff', [BAKUL[0], BAKUL[1] + 0.1, BAKUL[2]], [0.09, 0.035, 0.09]);
  for (const [x, z] of [[-0.62, -1.08], [0.66, -1.12]]) b.add('col', CYL, '#d8ecf2', [x, BAKUL[1] + 0.055, z], [0.035, 0.11, 0.035]);
  return b;
}
const FOOD_CACHE = new Map<number, THREE.Object3D[]>();
export const Food: React.FC<{tempe: number}> = ({tempe}) => {
  let l = FOOD_CACHE.get(tempe); if (!l) { l = meshes(buildFood(tempe), {col: lookToon({vertexColors: true})}); FOOD_CACHE.set(tempe, l); }
  void FOOD; return <Prims list={l} />;
};

// ---------------- the crying rice (camera-facing card above the heap) ----------------
const faceT = (k: number) => card(`n-riceface:${k}`, 256, 200, (g) => {
  // eyes squeezed, mouth wailing, two streams of tears (4 phases: tears run down)
  g.lineWidth = 9; g.strokeStyle = INK; g.lineCap = 'round';
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128 + s * 52, 70); g.lineTo(128 + s * 28, 80); g.lineTo(128 + s * 52, 90); g.stroke();
    g.beginPath(); g.moveTo(128 + s * 66, 52); g.lineTo(128 + s * 30, 62); g.stroke(); }
  g.beginPath(); g.ellipse(128, 128, 26, 20 + (k % 2) * 4, 0, 0, 7); g.fillStyle = '#7a2a3a'; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(128, 138, 13, 7, 0, 0, 7); g.fillStyle = '#e86a8a'; g.fill();
  for (const s of [-1, 1]) { g.fillStyle = '#6ec8f2'; g.strokeStyle = '#2f6fb0'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(128 + s * 40, 92); g.quadraticCurveTo(128 + s * 52, 120 + k * 8, 128 + s * 44, 150 + k * 10); g.quadraticCurveTo(128 + s * 34, 120 + k * 6, 128 + s * 40, 92); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(128 + s * (60 + k * 6), 168 + k * 6, 8, 11, 0, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = 'rgba(232,106,138,.45)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(128 + s * 70, 104, 16, 9, 0, 0, 7); g.fill(); }
});
export const RiceFace: React.FC<{p: V3; k: number; s?: number; cam: THREE.Vector3; f: number}> = ({p, k, s = 0.13, cam, f}) => {
  if (k <= 0) return null; const sc = s * (k < 0.25 ? 1.2 * k / 0.25 : k < 0.4 ? 1.2 - (k - 0.25) / 0.15 * 0.2 : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={faceT(Math.floor(f / 5) % 4)} k={'n-riceface' + (Math.floor(f / 5) % 4)} s={[sc, sc * 0.78]} ro={4} /></group>;
};

// ---------------- tissues: a box on the table, tissues flying up ----------------
const tisT = () => card('n-tisu', 96, 96, (g) => {
  g.beginPath(); g.moveTo(20, 40); g.lineTo(42, 14); g.lineTo(70, 22); g.lineTo(82, 50); g.lineTo(64, 80); g.lineTo(30, 74); g.closePath(); g.fillStyle = '#fbfaf6'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(36, 36); g.lineTo(60, 56); g.moveTo(48, 66); g.lineTo(68, 40); g.lineWidth = 3; g.strokeStyle = 'rgba(120,130,150,.6)'; g.stroke(); });
export const TissueBox: React.FC<{p: V3}> = ({p}) => <group position={p}>
  <mesh geometry={BOX} position={[0, 0.05, 0]} scale={[0.2, 0.1, 0.11]} castShadow><meshToonMaterial color={'#7fc4e0'} /></mesh>
  <mesh geometry={SPH} position={[0, 0.11, 0]} scale={[0.04, 0.03, 0.03]}><meshToonMaterial color={'#ffffff'} /></mesh>
</group>;
const FLY: [number, number, number, number][] = (() => { const r = R(31), o: [number, number, number, number][] = []; for (let i = 0; i < 12; i++) o.push([(r() - 0.5) * 1.6, 0.7 + r() * 0.9, (r() - 0.5) * 0.8, r() * 6]); return o; })();
/** tissues burst up from p and flutter down (k 0..1 over ~2 s) */
export const Tissues: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0 || k >= 1) return null;
  return <group>{FLY.map(([vx, vy, vz, r], i) => {
    const t = k * 2.2, y = p[1] + vy * t - 0.55 * t * t + 0.1, q: V3 = [p[0] + vx * t * 0.6 + 0.05 * Math.sin(t * 5 + r), Math.max(p[1] + 0.02, y), p[2] + vz * t * 0.6];
    return <group key={i} position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={tisT()} k={'n-tisu'} s={[0.09, 0.09]} rz={r + t * 3} ro={4} /></group>;
  })}</group>;
};

// ---------------- the sawah sky (sun -> rain) and the rain ----------------
let DSKY: {sky: THREE.Mesh; sun: THREE.Mesh} | null = null;
export const DaySky: React.FC<{rain: number}> = ({rain}) => {
  const o = useMemo(() => { if (DSKY) return DSKY;
    const c = cv(64, 256), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#4aa8e8'); gr.addColorStop(0.7, '#bfe4f8'); gr.addColorStop(1, '#eef8fc'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(170, 170, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: tex(c), side: THREE.BackSide, fog: false, toneMapped: false}));
    sky.position.set(0, 50, 30);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({color: '#fff6c0', fog: false, toneMapped: false}));
    DSKY = {sky, sun}; return DSKY; }, []);
  (o.sky.material as THREE.MeshBasicMaterial).color.set(new THREE.Color('#ffffff').lerp(new THREE.Color('#7d8794'), rain));
  o.sun.visible = rain < 0.5;
  return <group><primitive object={o.sky} /><primitive object={o.sun} position={[-60, 55, 120]} scale={9} rotation={[0, Math.PI + 0.45, 0]} /></group>;
};
const RAIN_N = 900;
let RAIN: THREE.LineSegments | null = null;
const RAIN_P: [number, number, number][] = (() => { const r = R(5), o: [number, number, number][] = []; for (let i = 0; i < RAIN_N; i++) o.push([r(), r(), r()]); return o; })();
/** falling rain streaks in a 14 x 6 x 14 m box around c (k = strength 0..1) */
export const Rain: React.FC<{c: V3; k: number; f: number}> = ({c, k, f}) => {
  if (!RAIN) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RAIN_N * 6), 3));
    RAIN = new THREE.LineSegments(g, new THREE.LineBasicMaterial({color: '#dfe8f4', transparent: true, opacity: 0.6, fog: false, toneMapped: false})); RAIN.frustumCulled = false; RAIN.layers.set(NOINK); }
  if (k <= 0) return null;
  const a = RAIN.geometry.attributes.position as THREE.BufferAttribute, n = Math.floor(RAIN_N * k);
  for (let i = 0; i < RAIN_N; i++) { const [u, v, w] = RAIN_P[i], x = c[0] + (u - 0.5) * 14, z = c[2] + (w - 0.5) * 14, y = ((v * 6 - (f / 30) * 9) % 6 + 6) % 6;
    if (i < n) { a.setXYZ(i * 2, x, y, z); a.setXYZ(i * 2 + 1, x + 0.02, y + 0.35, z); } else { a.setXYZ(i * 2, 0, -50, 0); a.setXYZ(i * 2 + 1, 0, -50, 0); } }
  a.needsUpdate = true;
  return <primitive object={RAIN} />;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 104 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>MAKAN HARUS</div>
    <div style={{fontSize: 118 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>HABIS,</div>
    <div style={{fontSize: 96 * k, color: '#6ec8f2', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>NANTI NASINYA</div>
    <div style={{fontSize: 124 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>MENANGIS!</div>
  </div>;
};
void Z1; void NOINK;
