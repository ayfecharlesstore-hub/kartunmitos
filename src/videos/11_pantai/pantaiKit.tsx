// PANTAI kit (story-level, the kampung kit's language: flat toon solids with vertex colours, painted canvas, ink).
//   Pantai     - a south-coast beach: sand, wet sand, a sea with rolling foam lines, green headlands, palms, parasols, the asphalt
//                parking with a school bus, the lifeguard tower with a red flag and a "DILARANG BERENANG" sign, a warung oleh-oleh
//                with kaos hanging from its awning; its own sky dome (day / dusk legend)
//   BigWave    - the wave that rises ("ombak datang makin tinggi") and surges up the sand onto Joko
//   Splash     - white water bursting over Joko; Drips - water dripping off him afterwards
//   Arus       - red arrows on the water: the current dragging out to sea
//   NyiGlow    - the green shimmer round Nyi Roro Kidul in the legend
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, palm} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {SHORE, SAND1, PARK1, BUS, TOWER, FLAG, WARUNG, NYI, type V3} from './pantaiData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };
const speckT = (key: string, seed: number, a: string, b: string) => once(key, () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(seed); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? a : b},${0.05 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 10 + rnd() * 50, 5 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true); });
// the sand is smooth-shaded (Lambert), not toon: a flat floor lit right at a toon band edge flipped between two bands from frame to
// frame as the sun swayed (final_check FLICKER 26.6-27.4 s on the first render)
const MAT = () => ({col: lookToon({vertexColors: true}), sand: new THREE.MeshLambertMaterial({map: speckT('p-sand', 7, '160,120,70', '255,250,230'), vertexColors: true}),
  asphalt: lookToon({map: speckT('p-asph', 9, '20,20,24', '200,200,210'), vertexColors: true})});

export type Mood = 'siang' | 'legenda';
const SKYC: Record<Mood, [string, string, string]> = {siang: ['#4fa8e8', '#bfe4f6', '#f4fbff'], legenda: ['#1c2a4a', '#3f6a6a', '#9adcb0']};

// ---------------- static world ----------------
function buildWorld() {
  const b = new Build(), rnd = R(21);
  b.box('sand', '#f0d8a4', [0, -0.026, (SHORE + SAND1) / 2 + 1], [160, 0.04, SAND1 - SHORE + 2], undefined, [12, 2]);   // top at -0.006: never coplanar with the engine's ground layers at y 0
  b.box('sand', '#c8a874', [0, -0.018, SHORE + 0.9], [160, 0.03, 2.0], undefined, [12, 1]);                     // wet sand
  b.box('asphalt', '#5a5a62', [0, -0.016, (SAND1 + PARK1) / 2 + 4.6], [80, 0.04, PARK1 - SAND1 + 6.8], undefined, [8, 2]);
  for (let x = -20; x <= 20; x += 3.2) b.box('col', '#f4f0e6', [x, 0.012, 17.6], [0.12, 0.01, 2.6]);             // parking lines
  b.box('col', '#a8a8ae', [0, 0.08, SAND1 + 0.1], [80, 0.16, 0.25]);                                             // kerb
  // green headlands left and right, far hills
  for (const [x, z, r, h] of [[-46, -6, 18, 14], [-30, -22, 12, 9], [44, -8, 20, 16], [30, -26, 10, 8]] as [number, number, number, number][]) {
    b.add('col', SPH, '#3f8a4a', [x, 0, z], [r, h, r * 0.8]); b.add('col', SPH, '#9a8a6a', [x + (x > 0 ? -r * 0.7 : r * 0.7), 0, z + 4], [r * 0.45, h * 0.6, r * 0.4]); }
  for (let i = 0; i < 9; i++) b.add('col', SPH, i % 2 ? '#4f9a54' : '#3f8a4a', [-40 + i * 10 + rnd() * 4, 0, 34 + rnd() * 6], [9 + rnd() * 5, 6 + rnd() * 4, 6]);
  // palms along the back of the beach
  for (const x of [-15, -10.5, 10.2, 12.8, 21, 26]) palm(b, [x, 0, 11.2 + rnd() * 0.6], 0.82 + rnd() * 0.2);
  // parasols + mats
  for (const [x, z, c] of [[-8.5, 6.5, '#e8402a'], [-6.2, 8.2, '#2f7fd0'], [10.5, 6.8, '#f2b234'], [-12, 4.6, '#e86a8a']] as [number, number, string][]) {
    b.add('col', CYL, '#f4f0e6', [x, 1.1, z], [0.03, 2.2, 0.03]); b.add('col', SPH, c, [x, 2.1, z], [1.1, 0.35, 1.1]);
    b.box('col', c === '#2f7fd0' ? '#f2b234' : '#2f7fd0', [x + 0.4, 0.01, z + 0.5], [0.9, 0.01, 1.7]); }
  // the school bus (door side faces the beach, -z)
  { const B = BUS, z0 = B.z - B.w / 2;
    b.box('col', '#f2b234', [B.x, 0.35 + (B.h - 0.35) / 2, B.z], [B.len, B.h - 0.35, B.w]); b.box('col', '#e8e4dc', [B.x, B.h - 0.05, B.z], [B.len - 0.1, 0.1, B.w - 0.1]);
    b.box('col', '#2f5f9a', [B.x, 0.75, z0 - 0.01], [B.len, 0.14, 0.02]);
    for (let i = 0; i < 6; i++) { const x = B.x - B.len / 2 + 0.6 + i * 1.18; if (Math.abs(x - (B.x + B.door)) < 0.6) continue; b.box('col', '#2a3a52', [x, 1.75, z0 - 0.012], [1.0, 0.75, 0.02]); }
    b.box('col', '#2a3a52', [B.x - B.len / 2 - 0.01, 1.7, B.z], [0.02, 0.85, B.w - 0.3]);
    b.box('col', '#3a3a42', [B.x + B.door, 1.12, z0 - 0.015], [0.9, 2.0, 0.02]);   // the open door (dark)
    for (const x of [B.x - B.len / 2 + 1.3, B.x + B.len / 2 - 1.4]) for (const z of [z0, B.z + B.w / 2]) b.add('col', CYL, '#222228', [x, 0.45, z], [0.45, 0.3, 0.45], [Math.PI / 2, 0, 0]);
    b.box('col', '#3a3a42', [B.x + B.door, 0.18, z0 - 0.25], [0.9, 0.08, 0.5]);    // the step
  }
  // lifeguard tower: 4 legs, a platform, a roof; flag + sign
  { const T = TOWER, h = T.h, w = T.w;
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) b.box('col', '#f4f0e6', [T.x + ex * (w / 2 - 0.06), h / 2, T.z + ez * (w / 2 - 0.06)], [0.1, h, 0.1]);
    b.box('col', '#d0302a', [T.x, h, T.z], [w, 0.1, w]); b.box('col', '#f4f0e6', [T.x, h + 0.32, T.z - w / 2 + 0.03], [w, 0.5, 0.05]);
    b.box('col', '#d0302a', [T.x, h + 1.15, T.z], [w + 0.3, 0.08, w + 0.3]); for (const ex of [-1, 1]) b.box('col', '#f4f0e6', [T.x + ex * (w / 2), h + 0.6, T.z + w / 2 - 0.05], [0.06, 1.1, 0.06]);
    for (let i = 0; i < 6; i++) b.box('col', '#c8a874', [T.x + w / 2 + 0.25, 0.15 + i * 0.27, T.z - 0.2 + i * 0.08], [0.5, 0.04, 0.16]);   // ladder rungs
    b.add('col', CYL, '#e8e8ea', [FLAG[0], 1.6, FLAG[2]], [0.04, 3.2, 0.04]);
    b.box('col', '#f4f0e6', [TOWER.x + 1.4, 0.9, TOWER.z + 1.2], [0.08, 1.8, 0.08]); }
  // warung oleh-oleh: counter, back shelves, awning posts
  { const W = WARUNG, zf = W.z - W.d / 2;
    b.box('col', '#a8743e', [W.x, W.counter / 2, zf + 0.25], [W.w, W.counter, 0.5]); b.box('col', '#f4f0e6', [W.x, W.counter + 0.02, zf + 0.25], [W.w + 0.06, 0.04, 0.56]);
    b.box('col', '#8a5a32', [W.x, 1.2, W.z + W.d / 2 + 0.05], [W.w, 2.4, 0.08]);
    for (const ex of [-1, 1]) for (const z of [zf - 0.45, W.z + W.d / 2]) b.box('col', '#7a4a2a', [W.x + ex * (W.w / 2 + 0.05), 1.2, z], [0.08, 2.4, 0.08]);
    for (const i of [0, 1, 5, 6]) b.add('col', SPH, ['#e8402a', '#f2b234', '#2f7fd0', '#f4f0e6', '#e86a8a', '#2fa84a', '#8a5a32'][i], [W.x - 1.3 + i * 0.43, W.counter + 0.1, zf + 0.25], [0.14, 0.1, 0.14]);   // souvenirs
  }
  return b;
}
let WORLD_M: THREE.Object3D[] | null = null;

// awning + hanging kaos + sign + flag cloth (cards)
const awningT = () => card('p-awning', 512, 128, (g, W, H) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f0e6' : '#2f7fd0'; g.fillRect(i * W / 8, 0, W / 8, H * 0.7); g.beginPath(); g.arc(i * W / 8 + W / 16, H * 0.7, W / 16, 0, Math.PI); g.fill(); }
  g.fillStyle = INK; g.font = `900 34px ${FONT}`; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.lineWidth = 8; g.strokeStyle = INK; g.strokeText('OLEH-OLEH', W / 2, 52); g.fillText('OLEH-OLEH', W / 2, 52); });
const kaosT = (c: string, face: boolean) => card(`p-kaos:${c}:${face}`, 160, 170, (g) => {
  g.beginPath(); g.moveTo(40, 10); g.lineTo(8, 34); g.lineTo(22, 58); g.lineTo(40, 48); g.lineTo(40, 160); g.lineTo(120, 160); g.lineTo(120, 48); g.lineTo(138, 58); g.lineTo(152, 34); g.lineTo(120, 10); g.quadraticCurveTo(80, 26, 40, 10); g.closePath();
  g.fillStyle = c; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  if (face) { g.beginPath(); g.ellipse(80, 88, 22, 27, 0, 0, 7); g.fillStyle = '#f2d8c0'; g.fill(); g.lineWidth = 3; g.stroke(); g.fillStyle = '#e8b830'; g.beginPath(); g.moveTo(60, 64); g.lineTo(66, 52); g.lineTo(73, 60); g.lineTo(80, 48); g.lineTo(87, 60); g.lineTo(94, 52); g.lineTo(100, 64); g.closePath(); g.fill(); g.stroke(); }
  else { g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `900 22px ${FONT}`; g.textAlign = 'center'; g.fillText('PANTAI', 80, 100); } });
const signT = () => card('p-sign', 256, 160, (g, W, H) => { g.fillStyle = '#d0302a'; g.fillRect(0, 0, W, H); g.lineWidth = 10; g.strokeStyle = '#fff'; g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = '#fff'; g.font = `900 36px ${FONT}`; g.textAlign = 'center'; g.fillText('DILARANG', W / 2, 66); g.fillText('BERENANG', W / 2, 112); });
const flagT = () => card('p-flag', 128, 96, (g, W, H) => { g.fillStyle = '#e8202a'; g.fillRect(0, 0, W, H); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, W - 6, H - 6); });

// ---------------- sea: surface + rolling foam lines ----------------
const seaMat = (mood: Mood) => lookToon({color: mood === 'legenda' ? '#2a6a7a' : '#2f8fc8'});
const foamM = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, toneMapped: false});
const Sea: React.FC<{t: number; mood: Mood}> = ({t, mood}) => {
  const m = useMemo(() => seaMat(mood), [mood]);
  const lines = Array.from({length: 7}, (_, i) => { const u = ((t * 0.12 + i / 7) % 1), z = -26 + u * 26, a = Math.sin(u * Math.PI) * 0.85; return {z, a, i}; });
  return <group>
    <mesh geometry={PLANE} material={m} position={[0, -0.04 + 0.02 * Math.sin(t * 1.3), -60]} rotation={[-Math.PI / 2, 0, 0]} scale={[260, 120, 1]} receiveShadow />
    {lines.map(({z, a, i}) => <mesh key={i} geometry={BOX} position={[0, 0.0, z]} scale={[200, 0.02, 0.18 + 0.25 * (z > -6 ? 1 : 0)]}><meshBasicMaterial color={'#ffffff'} transparent opacity={a * 0.8} toneMapped={false} /></mesh>)}
    <mesh geometry={BOX} material={foamM} position={[0, 0.005, SHORE - 0.05 + 0.25 * Math.sin(t * 0.9)]} scale={[200, 0.02, 0.5]} />
  </group>;
};

/** the big wave: a rolling half-tube along x at z, height h; k = 0..1 (1 = breaking and surging up the sand) */
export const BigWave: React.FC<{z: number; h: number; foam: number}> = ({z, h, foam}) => {
  if (h <= 0.02) return null;
  // a dark wall of water (deep blue at the base, lighter in the curl) with a thick white foam lip rolling over the top
  return <group position={[0, -0.1, z]}>
    <mesh geometry={CYL} rotation={[0, 0, Math.PI / 2]} scale={[h, 60, h * 0.9]}><meshBasicMaterial color={'#0d3f6a'} toneMapped={false} /></mesh>
    <mesh geometry={CYL} position={[0, h * 0.28, h * 0.42]} rotation={[0, 0, Math.PI / 2]} scale={[h * 0.6, 60.1, h * 0.55]}><meshBasicMaterial color={'#1f6aa8'} toneMapped={false} /></mesh>
    <mesh geometry={CYL} position={[0, h * 0.86, h * 0.3]} rotation={[0, 0, Math.PI / 2]} scale={[h * 0.24, 60.2, h * 0.42]}><meshBasicMaterial color={'#ffffff'} toneMapped={false} /></mesh>
    <mesh geometry={CYL} position={[0, h * 0.7, h * 0.62]} rotation={[0, 0, Math.PI / 2]} scale={[h * 0.14, 60.3, h * 0.18]}><meshBasicMaterial color={'#eaf8ff'} transparent opacity={0.5 + 0.5 * foam} toneMapped={false} /></mesh>
  </group>;
};
const splashT = () => card('p-splash', 256, 256, (g) => { const rnd = R(5);
  for (let i = 0; i < 16; i++) { const a = rnd() * Math.PI * 2, d = 30 + rnd() * 70; g.beginPath(); g.ellipse(128 + Math.cos(a) * d, 150 + Math.sin(a) * d * 0.7 - 20, 18 + rnd() * 26, 14 + rnd() * 20, 0, 0, 7); g.fillStyle = i % 3 ? '#ffffff' : '#bfe6fa'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#2a6a9a'; g.stroke(); } });
export const Splash: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => {
  if (k <= 0 || k >= 1) return null; const s = 1.15 * (k < 0.25 ? k / 0.25 : 1), o = k > 0.6 ? (1 - k) / 0.4 : 1;
  return <group position={[p[0] + 0.45, p[1] + 0.05 + 0.35 * k, p[2] - 0.3]} rotation={[0, yawTo(p, cam), 0]}><Card t={splashT()} k={'p-splash'} s={[s, s]} tint={`rgba(255,255,255,${o})`} ro={5} /></group>;
};
const dripT = () => card('p-drip', 128, 256, (g) => { const rnd = R(17); for (let i = 0; i < 9; i++) { const x = 14 + rnd() * 100, y = 20 + rnd() * 210; g.beginPath(); g.moveTo(x, y - 14); g.quadraticCurveTo(x + 9, y + 2, x, y + 8); g.quadraticCurveTo(x - 9, y + 2, x, y - 14); g.fillStyle = '#7fc8f0'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#2a6a9a'; g.stroke(); } });
export const Drips: React.FC<{p: V3; f: number; h: number; cam: THREE.Vector3}> = ({p, f, h, cam}) => {
  const dy = -((f % 12) / 12) * 0.12;
  return <group position={[p[0], p[1] + h / 2 + dy, p[2] + 0.02]} rotation={[0, yawTo(p, cam), 0]}><Card t={dripT()} k={'p-drip'} s={[h * 0.55, h * 1.05]} ro={5} /></group>;
};
const arrowT = () => card('p-arrow', 128, 256, (g) => { g.beginPath(); g.moveTo(64, 8); g.lineTo(120, 90); g.lineTo(84, 90); g.lineTo(84, 248); g.lineTo(44, 248); g.lineTo(44, 90); g.lineTo(8, 90); g.closePath(); g.fillStyle = '#e8202a'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#ffffff'; g.stroke(); });
/** the current: three red arrows lying on the water, sliding out to sea */
export const Arus: React.FC<{k: number; x: number}> = ({k, x}) => {
  if (k <= 0) return null; const o = Math.min(1, k * 4);
  return <group>{[0, 1, 2].map((i) => { const u = (k * 1.6 + i / 3) % 1; return <mesh key={i} geometry={PLANE} position={[x, 0.06, -1.5 - u * 7]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.0, 3.6, 1]} layers={NOINK} renderOrder={4}>
    <meshBasicMaterial map={arrowT()} transparent opacity={o * Math.sin(u * Math.PI)} toneMapped={false} depthWrite={false} /></mesh>; })}</group>;
};
const glowT = () => once('p-glow', () => { const c = cv(256, 256), g = c.getContext('2d')!, gr = g.createRadialGradient(128, 128, 4, 128, 128, 128); gr.addColorStop(0, 'rgba(140,255,170,.9)'); gr.addColorStop(1, 'rgba(60,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return tex(c); });
export const NyiGlow: React.FC<{k: number; t: number}> = ({k, t}) => k <= 0 ? null : <group>
  <mesh geometry={PLANE} position={[NYI[0], 0.05, NYI[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[9 + Math.sin(t * 2) * 0.5, 6, 1]} layers={NOINK}><meshBasicMaterial map={glowT()} transparent opacity={0.8 * k} toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
  <pointLight position={[NYI[0], 2.2, NYI[2] + 1.5]} color={'#7affa8'} intensity={14 * k} distance={12} decay={1.4} />
</group>;

// ---------------- the whole set ----------------
export const Pantai: React.FC<{t: number; mood: Mood; cam: THREE.Vector3}> = ({t, mood, cam}) => {
  const mats = useMemo(() => MAT(), []);
  if (!WORLD_M) {
    WORLD_M = meshes(buildWorld(), mats);
    // the sand and the asphalt take no sun shadows: on the first render the huge ground flashed dark for single frames when the
    // shadow camera followed a low grazing camera (final_check FLICKER at 26.6 s); people keep their contact shadows
    for (const o of WORLD_M) o.traverse((m) => { const mm = (m as THREE.Mesh).material; if (mm === mats.sand || mm === mats.asphalt) m.receiveShadow = false; });
  }
  const [top, mid, bot] = SKYC[mood];
  const sky = useMemo(() => {
    const c = cv(64, 512), g = c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.62, mid); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
    return new THREE.MeshBasicMaterial({map: tex(c), toneMapped: false, fog: false, side: THREE.BackSide, depthWrite: false});
  }, [top, mid, bot]);
  const W = WARUNG, zf = W.z - W.d / 2;
  const flap = Math.sin(t * 6) * 0.15;
  return <group>
    <mesh geometry={SPH} material={sky} position={[cam.x, 0, cam.z]} scale={[180, 120, 180]} renderOrder={-10} />
    {mood === 'legenda' && <mesh geometry={SPH} position={[-14, 18, -95]} scale={[4.5, 4.5, 4.5]}><meshBasicMaterial color={'#fff6d8'} toneMapped={false} fog={false} /></mesh>}
    {mood === 'siang' && <mesh geometry={SPH} position={[30, 55, -110]} scale={[6, 6, 6]}><meshBasicMaterial color={'#fffbe6'} toneMapped={false} fog={false} /></mesh>}
    <Prims list={WORLD_M} />
    <Sea t={t} mood={mood} />
    {/* warung awning, hanging kaos (one green with the queen's face), the sign, the flag */}
    <group position={[W.x, 2.3, zf - 0.5]} rotation={[0, Math.PI, 0]}><Card t={awningT()} k={'p-awning'} s={[W.w + 0.4, 0.9]} /></group>
    {['#2fa84a', '#e8402a', '#2f7fd0', '#f2b234', '#f4f0e6'].map((c, i) => <group key={i} position={[W.x - 1.3 + i * 0.65, 1.55, zf - 0.42]} rotation={[0, Math.PI, 0]}><Card t={kaosT(c, i === 0)} k={`p-kaos:${c}:${i === 0}`} s={[0.5, 0.53]} /></group>)}
    <group position={[TOWER.x + 1.4, 1.75, TOWER.z + 1.15]} rotation={[0, Math.PI, 0]}><Card t={signT()} k={'p-sign'} s={[1.0, 0.62]} /></group>
    <group position={[FLAG[0] + 0.42, 2.85, FLAG[2]]} rotation={[0, flap, 0]}><Card t={flagT()} k={'p-flag'} s={[0.8, 0.6]} /></group>
  </group>;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#1f8a4a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 104 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN PAKAI</div>
    <div style={{fontSize: 138 * k, color: '#5ee07a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>BAJU HIJAU</div>
    <div style={{fontSize: 84 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 20)}}>DI PANTAI SELATAN!</div>
  </div>;
};
void SPH; void BUS;
