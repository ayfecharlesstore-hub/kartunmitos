// LINGLUNG kit (story-level, on top of 10_bantal's RuangTamu):
//   Sofa       - the long wooden sofa (kursi panjang) with a batik cushion and a small pillow at the head end
//   OutSky     - a sky card outside the window and the open door whose colour runs sore -> jingga -> dark blue (with the moon)
//   ClockFace  - hands on the west-wall clock (time of day in hours, e.g. 17.5)
//   BolaFloor  - Dimas' football resting on the tikar
//   Zzz        - floating "z z Z" over a sleeper;  Stars - little stars circling a dizzy head (berkunang-kunang)
//   Board      - the floating explainer board: inersia tidur (phase a..f, see stage)
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {BOX, CYL, SPH, PLANE} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {SOFA, Z0, WIN, DOOR, X1, type V3} from './linglungData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const lerpC = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k)));

// ---------------- the sofa ----------------
let SOFA_M: Record<string, THREE.Material> | null = null;
export const Sofa: React.FC = () => {
  if (!SOFA_M) SOFA_M = {wood: lookToon({color: '#7a4a2a'}), dark: lookToon({color: '#5a3420'}), cush: lookToon({color: '#c8742a'}), pil: lookToon({color: '#f4e6c8'})};
  const S = SOFA, M = SOFA_M;
  return <group>
    <mesh geometry={BOX} material={M.wood} position={[S.x, S.h - 0.07, S.z]} scale={[S.w, 0.06, S.d]} castShadow receiveShadow />
    <mesh geometry={BOX} material={M.cush} position={[S.x, S.h - 0.02, S.z + 0.02]} scale={[S.w - 0.08, 0.05, S.d - 0.08]} receiveShadow />
    {[-1, 1].map((ex) => [-1, 1].map((ez) => <mesh key={ex * 3 + ez} geometry={BOX} material={M.dark} position={[S.x + ex * (S.w / 2 - 0.05), (S.h - 0.1) / 2, S.z + ez * (S.d / 2 - 0.05)]} scale={[0.06, S.h - 0.1, 0.06]} castShadow />))}
    <mesh geometry={BOX} material={M.wood} position={[S.x, S.h + 0.28, S.z - S.d / 2 + 0.03]} scale={[S.w, 0.5, 0.05]} castShadow receiveShadow />
    {[-1, 1].map((ex) => <mesh key={ex} geometry={BOX} material={M.wood} position={[S.x + ex * (S.w / 2 - 0.03), S.h + 0.12, S.z]} scale={[0.06, 0.22, S.d]} castShadow />)}
    <mesh geometry={SPH} material={M.pil} position={[S.x - S.w / 2 + 0.22, S.h + 0.05, S.z - S.d / 2 + 0.1]} scale={[0.16, 0.06, 0.06]} castShadow />
  </group>;
};

// ---------------- sky outside (k: 0 sore, 0.5 jingga, 1 night) ----------------
const moonT = () => card('t-moon', 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 30, 128, 128, 124); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.45, 'rgba(255,250,220,1)'); gr.addColorStop(0.5, 'rgba(255,240,200,.35)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
const sunT = () => card('t-sun', 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 20, 128, 128, 126); gr.addColorStop(0, 'rgba(255,240,170,1)'); gr.addColorStop(0.42, 'rgba(255,150,60,1)'); gr.addColorStop(0.5, 'rgba(255,120,50,.55)'); gr.addColorStop(1, 'rgba(255,90,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
export const OutSky: React.FC<{k: number; sun?: number}> = ({k, sun = 0}) => {
  const top = k < 0.5 ? lerpC('#f7a85e', '#e8603a', k * 2) : lerpC('#e8603a', '#141a40', (k - 0.5) * 2);
  const bot = k < 0.5 ? lerpC('#ffe0a8', '#ffb070', k * 2) : lerpC('#ffb070', '#2a2f66', (k - 0.5) * 2);
  const mat = useMemo(() => { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return {c, t, m: new THREE.MeshBasicMaterial({map: t, toneMapped: false, fog: false, side: THREE.DoubleSide})}; }, []);
  const g = mat.c.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#' + top.getHexString()); gr.addColorStop(1, '#' + bot.getHexString()); g.fillStyle = gr; g.fillRect(0, 0, 4, 64); mat.t.needsUpdate = true;
  const wx = (WIN.x0 + WIN.x1) / 2, dz = (DOOR.z0 + DOOR.z1) / 2, moon = Math.max(0, (k - 0.6) / 0.4);
  return <group>
    <mesh geometry={PLANE} material={mat.m} position={[wx, (WIN.y0 + WIN.y1) / 2 + 0.3, Z0 - 1.2]} scale={[4, 3.2, 1]} />
    <mesh geometry={PLANE} material={mat.m} position={[X1 + 9, 2.5, dz]} rotation={[0, -Math.PI / 2, 0]} scale={[16, 7, 1]} />
    {sun > 0 && <group position={[X1 + 8.8, 0.75, dz + 1.15]} rotation={[0, -Math.PI / 2, 0]}><Card t={sunT()} k={'t-sun'} s={[2.6 * sun, 2.6 * sun]} /></group>}
    {moon > 0.01 && <Card t={moonT()} k={'t-moon'} p={[wx + 0.35, WIN.y1 - 0.05, Z0 - 1.15]} s={[0.45 * moon, 0.45 * moon]} add />}
  </group>;
};

// ---------------- the clock face on the west wall ----------------
export const ClockFace: React.FC<{h: number; p: V3}> = ({h, p}) => {
  const hr = ((h % 12) / 12) * Math.PI * 2, mn = ((h % 1)) * Math.PI * 2;
  const hand = (a: number, len: number, w: number) => <mesh geometry={BOX} position={[0, Math.cos(a) * len / 2, -Math.sin(a) * len / 2]} rotation={[-a, 0, 0]} scale={[0.004, len, w]}><meshBasicMaterial color={INK} /></mesh>;
  return <group position={p}>{hand(hr, 0.09, 0.016)}{hand(mn, 0.13, 0.01)}
    {Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2; return <mesh key={i} geometry={SPH} position={[0, Math.cos(a) * 0.14, -Math.sin(a) * 0.14]} scale={i % 3 ? 0.006 : 0.011}><meshBasicMaterial color={INK} /></mesh>; })}</group>;
};

// ---------------- football on the floor ----------------
const ballT = () => card('t-ball', 256, 256, (g) => { g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fillStyle = '#f8f8f4'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (const [x, y, r] of [[128, 128, 30], [60, 90, 22], [196, 90, 22], [80, 200, 22], [176, 200, 22], [128, 30, 16]]) { g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fillStyle = INK; g.fill(); } });
export const BolaFloor: React.FC<{p: V3; cam: THREE.Vector3; spin: number}> = ({p, cam, spin}) =>
  <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={ballT()} k={'t-ball'} s={[0.22, 0.22]} rz={spin} /></group>;

// ---------------- Zzz and dizzy stars ----------------
const zT = () => card('t-z', 128, 128, (g) => { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 10; g.font = `900 104px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText('Z', 64, 68); g.fillText('Z', 64, 68); });
export const Zzz: React.FC<{p: V3; on: number; f: number; cam: THREE.Vector3}> = ({p, on, f, cam}) => {
  if (on <= 0) return null;
  return <group>{[0, 1, 2].map((i) => { const u = (f * 0.018 + i / 3) % 1, q: V3 = [p[0] + 0.12 * u + 0.04 * Math.sin(f * 0.1 + i), p[1] + u * 0.45, p[2]], s = (0.06 + u * 0.1) * on * Math.sin(Math.min(1, u * 1.3) * Math.PI * 0.95 + 0.15);
    return s > 0.01 ? <group key={i} position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={zT()} k={'t-z'} s={[s, s]} rz={-0.25} ro={6} /></group> : null; })}</group>;
};
const starT = () => card('t-star', 128, 128, (g) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 22 : 56; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.fillStyle = '#ffe066'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); });
export const Stars: React.FC<{p: V3; on: number; f: number; cam: THREE.Vector3; r?: number}> = ({p, on, f, cam, r = 0.2}) => {
  if (on <= 0) return null;
  return <group>{Array.from({length: 5}, (_, i) => { const a = f * 0.12 + i / 5 * Math.PI * 2, q: V3 = [p[0] + Math.cos(a) * r, p[1] + 0.03 * Math.sin(a * 2), p[2] + Math.sin(a) * r * 0.5];
    return <group key={i} position={q} rotation={[0, yawTo(q, cam), 0]}><Card t={starT()} k={'t-star'} s={[0.11 * on, 0.11 * on]} rz={f * 0.1} ro={6} /></group>; })}</group>;
};

// ---------------- the explainer board ----------------
function brain(g: CanvasRenderingContext2D, x: number, y: number, r: number, face: 'sleep' | 'dizzy' | 'awake' | 'open') {
  g.save(); g.translate(x, y);
  g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; g.arc(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.62, r * 0.28, a - 1.2, a + 1.2); } g.closePath();
  g.fillStyle = '#f4a0b8'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(0, -r * 0.6); g.bezierCurveTo(-r * 0.15, -r * 0.2, r * 0.15, r * 0.1, 0, r * 0.55); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * r * 0.5, -r * 0.35); g.quadraticCurveTo(s * r * 0.2, -r * 0.15, s * r * 0.55, 0); g.stroke(); }
  g.lineWidth = 8; g.fillStyle = INK;
  if (face === 'sleep') for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 0.32, r * 0.12, r * 0.12, 0.2, Math.PI - 0.2); g.stroke(); }
  else if (face === 'dizzy') for (const s of [-1, 1]) { g.beginPath(); for (let k = 0; k < 30; k++) { const a = k * 0.5, rr = k * 0.7; g.lineTo(s * r * 0.32 + Math.cos(a) * rr, r * 0.12 + Math.sin(a) * rr); } g.stroke(); }
  else for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 0.32, r * 0.12, r * (face === 'open' ? 0.15 : 0.1), 0, 7); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.beginPath(); g.arc(s * r * 0.32, r * 0.14, r * 0.05, 0, 7); g.fillStyle = INK; g.fill(); }
  g.restore();
}
function boardT(ph: string, q: number) { return card(`t-board-${ph}-${q}`, 640, 640, (g, W, H) => {
  g.fillStyle = '#fbf6e6'; g.beginPath(); g.roundRect(8, 8, W - 16, H - 16, 40); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  const head = (t: string, c = '#2a6ac8') => { g.fillStyle = c; g.beginPath(); g.roundRect(40, 36, W - 80, 104, 24); g.fill(); g.fillStyle = '#fff'; let fz = 58; g.font = `900 ${fz}px ${FONT}`; while (g.measureText(t).width > W - 120 && fz > 24) { fz -= 2; g.font = `900 ${fz}px ${FONT}`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, 92); };
  const foot = (t: string, c = INK, sz = 46) => { g.fillStyle = c; g.font = `900 ${sz}px ${FONT}`; while (g.measureText(t).width > W - 100 && sz > 20) { sz -= 2; g.font = `900 ${sz}px ${FONT}`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, H - 80); };
  if (ph === 'a') { head('INERSIA TIDUR'); brain(g, W / 2, 340, 150, 'sleep'); foot('"MABUK TIDUR"', '#c8302a'); }
  else if (ph === 'b') { head('TIDUR DALAM', '#3a4aa8'); for (let i = 0; i < 4; i++) { g.beginPath(); for (let x = 60; x <= W - 60; x += 10) g.lineTo(x, 360 + i * 46 + 14 * Math.sin(x * 0.04 + i)); g.lineWidth = 12; g.strokeStyle = ['#8ab8f0', '#5a88d8', '#3a5ab8', '#24307a'][i]; g.stroke(); }
    brain(g, W / 2, 300 + q * 14, 110, 'sleep'); foot('TERLALU LAMA = MAKIN DALAM', '#24307a', 36); }
  else if (ph === 'c') { head('BANGUN... LOADING', '#2a9a6a'); brain(g, W / 2, 290, 120, 'open');
    g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(80, 450, W - 160, 60); g.fillStyle = '#3ac86a'; g.fillRect(85, 455, (W - 170) * q / 10, 50); foot(`${q * 10}%`, '#2a9a6a', 50); }
  else if (ph === 'd') { head('LINGLUNG!', '#c8302a'); brain(g, W / 2, 330, 140, 'dizzy');
    g.fillStyle = '#c8302a'; g.font = `900 90px ${FONT}`; g.textAlign = 'center'; for (const [x, y, r] of [[150, 220, -0.3], [500, 230, 0.3], [470, 500, 0.15]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillText('?', 0, 0); g.restore(); } }
  else if (ph === 'e') { head('MALAM: SUSAH TIDUR', '#24307a'); g.fillStyle = '#24307a'; g.fillRect(60, 170, W - 120, 330);
    g.beginPath(); g.arc(470, 250, 50, 0, 7); g.fillStyle = '#ffe8a0'; g.fill(); g.beginPath(); g.arc(495, 235, 46, 0, 7); g.fillStyle = '#24307a'; g.fill();
    for (const [x, y] of [[130, 220], [200, 300], [380, 200], [560, 420]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); } brain(g, 280, 400, 100, 'open'); foot('JAM 11 MALAM, MATA MASIH MELEK', INK, 32); }
  else { head('TIDUR SIANG YANG BENAR', '#2a9a6a'); g.textAlign = 'left'; g.textBaseline = 'middle';
    const row = (y: number, ok: boolean, t: string, t2: string) => { g.beginPath(); g.arc(110, y, 42, 0, 7); g.fillStyle = ok ? '#3ac86a' : '#e8402a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
      g.strokeStyle = '#fff'; g.lineWidth = 12; g.beginPath(); if (ok) { g.moveTo(88, y); g.lineTo(104, y + 18); g.lineTo(134, y - 18); } else { g.moveTo(92, y - 18); g.lineTo(128, y + 18); g.moveTo(128, y - 18); g.lineTo(92, y + 18); } g.stroke();
      g.fillStyle = INK; let fz = 46; g.font = `900 ${fz}px ${FONT}`; while (g.measureText(t).width > W - 215 && fz > 22) { fz -= 2; g.font = `900 ${fz}px ${FONT}`; } g.fillText(t, 175, y - 20); g.font = `900 30px ${FONT}`; g.fillStyle = '#5a5060'; g.fillText(t2, 175, y + 26); };
    row(250, true, 'SEBENTAR SAJA', '20-30 MENIT'); row(400, false, 'MENJELANG MAGRIB', 'BANGUNNYA LINGLUNG'); foot('', INK); }
}); }
export const Board: React.FC<{p: V3; ph: string; q: number; k: number; cam: THREE.Vector3}> = ({p, ph, q, k, cam}) => {
  if (k <= 0) return null; const s = 0.95 * (k < 1 ? 0.6 + 0.4 * k + 0.12 * Math.sin(k * Math.PI) : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={boardT(ph, q)} k={`t-board-${ph}-${q}`} s={[s, s]} ro={7} /></group>;
};

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#e8603a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 100 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN TIDUR</div>
    <div style={{fontSize: 74 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 20)}}>SAAT MATAHARI TERBENAM,</div>
    <div style={{fontSize: 118 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>NANTI LINGLUNG!</div>
  </div>;
};
void CYL;
