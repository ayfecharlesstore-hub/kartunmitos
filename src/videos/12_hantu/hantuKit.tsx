// HANTU kit (story-level, same language as the kampung kit: flat toon solids, painted canvas cards, ink lines).
//   Owl      - the white barn owl (burung hantu putih): perch / stare / hoot / fly / blink, a camera-facing card
//   Rats     - grey rats scurrying (2-frame run cycle), camera-facing cards
//   Loteng   - the attic over Pak Karyo's house: plank floor, pitched roof with rafters, gable vent with moonlight, a floor hatch,
//              rice sacks with holes and spilled rice
//   Beam     - the torch beam (a soft cone + a spot light)
//   Rubuha   - a rumah burung hantu: a wooden box with a round hole on a pole (or on the roof ridge)
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, CONE} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {LX0, LX1, LZ, LRIDGE, LWALL, HATCH, SACKS, VENT, type V3} from './hantuData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ---------------- the owl ----------------
export type OwlPose = 'perch' | 'stare' | 'hoot' | 'fly' | 'peek';
function owlTex(pose: OwlPose, blink: boolean, wing: number) {
  const fly = pose === 'fly';
  return card(`owl:${pose}:${blink}:${fly ? wing : 0}`, 512, 512, (g) => {
    g.lineJoin = 'round'; g.lineCap = 'round'; const cx = 256, rnd = R(31);
    const ink = (w = 9) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
    // wings
    if (fly) { for (const s of [-1, 1]) { g.save(); g.translate(cx + s * 60, 250); g.rotate(s * (-0.35 + wing * 0.7)); g.beginPath(); g.moveTo(0, -20); g.quadraticCurveTo(s * 120, -90, s * 200, -40); g.quadraticCurveTo(s * 170, 0, s * 190, 20); g.quadraticCurveTo(s * 120, 30, s * 150, 60); g.quadraticCurveTo(s * 80, 60, 0, 40); g.closePath();
      g.fillStyle = '#d8a868'; g.fill(); ink(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(s * (60 + i * 32), 40 - i * 8); g.lineTo(s * (90 + i * 32), -10 - i * 12); g.lineWidth = 4; g.strokeStyle = 'rgba(60,30,10,.5)'; g.stroke(); } g.restore(); } }
    if (pose === 'peek') { g.translate(0, 70); }
    // body
    g.beginPath(); g.ellipse(cx, 330, 108, 140, 0, 0, 7); g.fillStyle = '#d8a868'; g.fill(); ink();
    g.beginPath(); g.ellipse(cx, 360, 78, 108, 0, 0, 7); g.fillStyle = '#fbf6ec'; g.fill();
    for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(cx - 50 + rnd() * 100, 300 + rnd() * 150, 4, 0, 7); g.fillStyle = 'rgba(120,80,40,.6)'; g.fill(); }
    if (!fly) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 92, 330, 34, 100, s * 0.12, 0, 7); g.fillStyle = '#c8955a'; g.fill(); ink(7); }
    // feet
    if (!fly && pose !== 'peek') for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 30, 462); g.lineTo(cx + s * 30, 478); g.moveTo(cx + s * 18, 480); g.lineTo(cx + s * 42, 480); g.lineWidth = 7; g.strokeStyle = '#8a6a4a'; g.stroke(); }
    // head: heart-shaped white face disc with a tan rim
    g.beginPath(); g.ellipse(cx, 170, 120, 108, 0, 0, 7); g.fillStyle = '#d8a868'; g.fill(); ink();
    g.beginPath(); g.moveTo(cx, 98); g.bezierCurveTo(cx - 60, 60, cx - 128, 110, cx - 96, 180); g.bezierCurveTo(cx - 70, 240, cx - 20, 262, cx, 272); g.bezierCurveTo(cx + 20, 262, cx + 70, 240, cx + 96, 180); g.bezierCurveTo(cx + 128, 110, cx + 60, 60, cx, 98); g.closePath();
    g.fillStyle = '#fffdf6'; g.fill(); ink(6);
    // eyes
    const big = pose === 'stare' ? 30 : 24;
    for (const s of [-1, 1]) { const ex = cx + s * 44, ey = 170;
      if (blink) { g.beginPath(); g.moveTo(ex - 22, ey); g.quadraticCurveTo(ex, ey + 12, ex + 22, ey); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); continue; }
      g.beginPath(); g.arc(ex, ey, big, 0, 7); g.fillStyle = '#1a1214'; g.fill(); g.beginPath(); g.arc(ex - big * 0.3, ey - big * 0.35, big * 0.3, 0, 7); g.fillStyle = '#fff'; g.fill(); }
    // beak
    g.beginPath(); g.moveTo(cx - 12, 196); g.lineTo(cx + 12, 196); g.lineTo(cx, 226); g.closePath(); g.fillStyle = '#e8c088'; g.fill(); ink(5);
    if (pose === 'hoot') { g.beginPath(); g.ellipse(cx, 236, 12, 10, 0, 0, 7); g.fillStyle = '#5a2a2a'; g.fill(); ink(4);
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx + s * 150, 120, 20 + i * 18, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke(); } }
  });
}
export type OwlP = {p: V3; pose: OwlPose; s?: number; dir?: number};
export const Owl: React.FC<{o: OwlP; f: number; cam: THREE.Vector3}> = ({o, f, cam}) => {
  const blink = o.pose !== 'fly' && o.pose !== 'stare' && (f % 75) < 4, wing = 0.5 + 0.5 * Math.sin(f * 0.9), s = o.s ?? 0.62;
  return <group position={o.p} rotation={[0, yawTo(o.p, cam), 0]}><group scale={[o.dir ?? 1, 1, 1]}>
    <Card t={owlTex(o.pose, blink, o.pose === 'fly' ? Math.round(wing * 4) / 4 : 0)} k={`owl:${o.pose}:${blink}:${o.pose === 'fly' ? Math.round(wing * 4) / 4 : 0}`} p={[0, s * 0.42, 0]} s={[s, s]} ro={2} /></group></group>;
};

// ---------------- rats ----------------
function ratTex(step: number) {
  return card(`rat:${step}`, 256, 128, (g) => {
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(40, 78); g.quadraticCurveTo(10, 60 + step * 10, 4, 96); g.lineWidth = 6; g.strokeStyle = '#c89a9a'; g.stroke();
    g.beginPath(); g.ellipse(110, 78, 72, 34, 0, 0, 7); g.fillStyle = '#7a7480'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(170, 56); g.quadraticCurveTo(230, 66, 238, 84); g.quadraticCurveTo(200, 100, 160, 96); g.closePath(); g.fillStyle = '#8a8490'; g.fill(); g.stroke();
    g.beginPath(); g.arc(178, 50, 16, 0, 7); g.fillStyle = '#e8b0b8'; g.fill(); g.stroke();
    g.beginPath(); g.arc(206, 74, 6, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(238, 84, 6, 0, 7); g.fillStyle = '#e88a9a'; g.fill();
    for (const [x, o] of [[80, 0], [140, 1]] as [number, number][]) { const a = ((step + o) % 2) ? 12 : -12; g.beginPath(); g.moveTo(x, 104); g.lineTo(x + a, 122); g.lineWidth = 6; g.strokeStyle = '#c89a9a'; g.stroke(); }
  });
}
export type RatP = {p: V3; dir: number; run: boolean};
export const Rats: React.FC<{list: RatP[]; f: number; cam: THREE.Vector3}> = ({list, f, cam}) => <group>{list.map((r, i) => {
  const step = r.run ? Math.floor((f + i * 2) / 2) % 2 : 0;
  return <group key={i} position={r.p} rotation={[0, yawTo(r.p, cam), 0]}><group scale={[r.dir, 1, 1]}><Card t={ratTex(step)} k={`rat:${step}`} p={[0, 0.07, 0]} s={[0.3, 0.15]} ro={2} /></group></group>; })}</group>;

// ---------------- the loteng (attic) ----------------
const plankT = () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 256; k += 32) { g.fillStyle = `rgba(110,70,30,${0.08 + rnd() * 0.12})`; g.fillRect(0, k, 256, 32); g.fillStyle = 'rgba(40,20,8,.5)'; g.fillRect(0, k, 256, 3); }
  return tex(c, true); };
const sackT = () => { const c = cv(256, 256), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) { g.fillStyle = 'rgba(140,110,60,.18)'; g.fillRect(0, y, 256, 2); } for (let x = 0; x < 256; x += 6) { g.fillStyle = 'rgba(140,110,60,.12)'; g.fillRect(x, 0, 2, 256); }
  g.fillStyle = '#2a7a3a'; g.font = `900 44px ${FONT}`; g.textAlign = 'center'; g.fillText('BERAS', 128, 120); g.fillText('25 kg', 128, 170);
  const rnd = R(9); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(30 + rnd() * 200, 40 + rnd() * 180, 10 + rnd() * 10, 8 + rnd() * 6, rnd(), 0, 7); g.fillStyle = '#2a1e14'; g.fill(); }
  return tex(c, true); };
function buildLoteng() {
  const b = new Build(), cx = (LX0 + LX1) / 2, L = LX1 - LX0, rise = LRIDGE - LWALL, slope = Math.hypot(LZ, rise), a = Math.atan2(rise, LZ);
  b.box('wood', '#9a6a3e', [cx, -0.03, 0], [L, 0.06, 2 * LZ], undefined, [2, 2]);
  for (const s of [-1, 1]) { b.box('wood', '#6a4428', [cx, LWALL + rise / 2 + 0.05, s * LZ / 2], [L, 0.06, slope], [s * a, 0, 0], [2, 1]);
    b.box('wood', '#7a5030', [cx, LWALL / 2, s * (LZ + 0.05)], [L, LWALL, 0.1]); }
  for (let x = LX0 + 0.4; x < LX1; x += 1.0) for (const s of [-1, 1]) b.box('col', '#4a2e1a', [x, LWALL + rise / 2 - 0.02, s * LZ / 2], [0.09, 0.09, slope], [s * a, 0, 0]);   // rafters
  b.box('col', '#4a2e1a', [cx, LRIDGE - 0.05, 0], [L, 0.12, 0.12]);   // ridge beam
  for (const x of [LX0 - 0.05, LX1 + 0.05]) { b.box('wood', '#6a4428', [x, LWALL / 2, 0], [0.1, LWALL, 2 * LZ]); for (let i = 0; i < 6; i++) { const y = LWALL + i * rise / 6 + rise / 12, w = 2 * LZ * (1 - (i + 0.5) / 6); b.box('wood', '#6a4428', [x, y, 0], [0.1, rise / 6 + 0.01, w]); } }
  b.box('col', '#2a1a10', [HATCH[0], 0.004, HATCH[2]], [0.8, 0.01, 0.7]);   // the open hatch (dark)
  b.box('col', '#a8743e', [HATCH[0] - 0.5, 0.06, HATCH[2]], [0.08, 0.12, 0.7]);
  // spilled rice under the sacks
  const rnd = R(77); for (let i = 0; i < 60; i++) b.box('col', '#f4efe2', [61.5 + (rnd() - 0.5) * 2.4, 0.006, -1.0 + (rnd() - 0.5) * 1.8], [0.03, 0.012, 0.02], [0, rnd() * 3, 0]);
  return b;
}
let LOT_M: THREE.Object3D[] | null = null;
let SACK_M: THREE.Material | null = null;
export const Loteng: React.FC<{moon: boolean}> = ({moon}) => {
  const mats = useMemo(() => ({col: lookToon({vertexColors: true}), wood: lookToon({map: plankT(), vertexColors: true})}), []);
  if (!LOT_M) LOT_M = meshes(buildLoteng(), mats);
  if (!SACK_M) SACK_M = lookToon({map: sackT(), color: '#f2e6c8'});
  return <group>
    <Prims list={LOT_M} />
    {SACKS.map((s, i) => <mesh key={i} geometry={SPH} material={SACK_M!} position={[s[0], 0.36, s[2]]} rotation={[0, i * 0.7, 0.05 * (i % 2 ? 1 : -1)]} scale={[0.3, 0.38, 0.24]} castShadow receiveShadow />)}
    {/* the vent in the far gable: moonlit night outside */}
    <mesh geometry={BOX} position={[VENT[0] + 0.06, VENT[1], VENT[2]]} scale={[0.02, 0.55, 0.7]}><meshBasicMaterial color={moon ? '#3a4a8a' : '#9ac8f0'} toneMapped={false} /></mesh>
    {moon && <pointLight position={[VENT[0] - 0.4, VENT[1], VENT[2]]} color={'#8aa0ff'} intensity={3} distance={4} decay={1.5} />}
  </group>;
};
/** the torch beam: a soft transparent cone from the hand along dir, plus the light */
const beamM = new THREE.MeshBasicMaterial({color: '#fff6c8', transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false, side: THREE.DoubleSide});
export const Beam: React.FC<{from: V3; to: V3; on: number}> = ({from, to, on}) => {
  const tgt = useMemo(() => new THREE.Object3D(), []);
  if (on <= 0) return null;
  const d = new THREE.Vector3(to[0] - from[0], to[1] - from[1], to[2] - from[2]), len = d.length(), mid = new THREE.Vector3(...from).addScaledVector(d, 0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.clone().normalize());
  tgt.position.set(...to);
  return <group>
    <primitive object={tgt} />
    <mesh geometry={CONE} material={beamM} position={mid} quaternion={q} scale={[0.55 * on, len, 0.55 * on]} layers={NOINK} renderOrder={6} />
    <spotLight position={from} target={tgt} angle={0.32} penumbra={0.6} intensity={40 * on} distance={7} decay={1.3} color={'#fff2c8'} castShadow />
  </group>;
};

// ---------------- rumah burung hantu ----------------
export const Rubuha: React.FC<{p: V3; pole: number}> = ({p, pole}) => {
  const m = useMemo(() => ({w: lookToon({color: '#a8743e'}), d: lookToon({color: '#7a4a2a'}), r: lookToon({color: '#b2502f'})}), []);
  return <group position={p}>
    {pole > 0 && <mesh geometry={CYL} material={m.d} position={[0, pole / 2, 0]} scale={[0.07, pole, 0.07]} castShadow />}
    <mesh geometry={BOX} material={m.w} position={[0, pole + 0.32, 0]} scale={[0.6, 0.62, 0.5]} castShadow />
    <mesh geometry={BOX} material={m.r} position={[0, pole + 0.68, 0]} scale={[0.76, 0.08, 0.66]} rotation={[0, 0, 0.05]} castShadow />
    <mesh geometry={CYL} position={[0, pole + 0.38, 0.252]} rotation={[Math.PI / 2, 0, 0]} scale={[0.12, 0.01, 0.12]}><meshBasicMaterial color={'#1a100a'} /></mesh>
    <mesh geometry={BOX} material={m.d} position={[0, pole + 0.18, 0.3]} scale={[0.22, 0.03, 0.12]} />
  </group>;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#3a2a6a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>BURUNG HANTU</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>DI ATAP =</div>
    <div style={{fontSize: 126 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>KABAR BURUK?</div>
  </div>;
};
void LX0; void LX1;
