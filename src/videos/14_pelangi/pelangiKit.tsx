// KIT - "Jangan Menunjuk Pelangi": the after-rain day sky and drizzle (from 12_nasi), the rainbow (a painted arc on a sky band that
// fades in), the guling Joko hugs in bed, his pinned hand with pins-and-needles marks, the lightning bolt over the far field, the
// thumbnail title.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {card, Card, yawTo} from '../04_gerhana/gerhanaKit';
import {GULING, type V3} from './pelangiData';

const FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// ---------------- sky: clear blue -> grey with rain (12_nasi DaySky, centre movable) ----------------
const DSKY = new Map<string, {sky: THREE.Mesh; sun: THREE.Mesh}>();
export const DaySky: React.FC<{rain: number; c?: V3; sunAt?: V3}> = ({rain, c = [0, 50, 30], sunAt = [-60, 55, 120]}) => {
  const key = c.join(','), o = useMemo(() => { let v = DSKY.get(key); if (v) return v;
    const k = cv(64, 256), g = k.getContext('2d')!, gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#4aa8e8'); gr.addColorStop(0.7, '#bfe4f8'); gr.addColorStop(1, '#eef8fc'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(170, 170, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: tex(k), side: THREE.BackSide, fog: false, toneMapped: false}));
    sky.position.set(c[0], c[1], c[2]);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({color: '#fff6c0', fog: false, toneMapped: false}));
    v = {sky, sun}; DSKY.set(key, v); return v; }, [key]);
  (o.sky.material as THREE.MeshBasicMaterial).color.set(new THREE.Color('#ffffff').lerp(new THREE.Color('#4a4f58'), rain));
  o.sun.visible = rain < 0.5;
  return <group><primitive object={o.sky} /><primitive object={o.sun} position={sunAt} scale={9} rotation={[0, Math.atan2(c[0] - sunAt[0], c[2] - sunAt[2]), 0]} /></group>;
};
const RAIN_N = 900;
let RAIN: THREE.LineSegments | null = null;
const RAIN_P: [number, number, number][] = (() => { const r = R(5), o: [number, number, number][] = []; for (let i = 0; i < RAIN_N; i++) o.push([r(), r(), r()]); return o; })();
/** falling rain streaks in a 14 x 6 x 14 m box around c (k = strength 0..1) */
export const Rain: React.FC<{c: V3; k: number; f: number}> = ({c, k, f}) => {
  if (!RAIN) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RAIN_N * 6), 3));
    RAIN = new THREE.LineSegments(g, new THREE.LineBasicMaterial({color: '#dfe8f4', transparent: true, opacity: 0.55, fog: false, toneMapped: false})); RAIN.frustumCulled = false; RAIN.layers.set(NOINK); }
  if (k <= 0.01) return null;
  const a = RAIN.geometry.attributes.position as THREE.BufferAttribute, n = Math.floor(RAIN_N * k);
  for (let i = 0; i < RAIN_N; i++) { const [u, v, w] = RAIN_P[i], x = c[0] + (u - 0.5) * 14, z = c[2] + (w - 0.5) * 14, y = ((v * 6 - (f / 30) * 9) % 6 + 6) % 6;
    if (i < n) { a.setXYZ(i * 2, x, y, z); a.setXYZ(i * 2 + 1, x + 0.02, y + 0.35, z); } else { a.setXYZ(i * 2, 0, -50, 0); a.setXYZ(i * 2 + 1, 0, -50, 0); } }
  a.needsUpdate = true;
  return <primitive object={RAIN} />;
};

// ---------------- the rainbow: seven soft bands on a sky band (part of a cylinder), opacity k ----------------
const RB = new Map<string, THREE.Mesh>();
const SPAN = 1.7, RBH = 110;
function rainbowTex() {
  const c = cv(1024, 512), g = c.getContext('2d')!, cx = 512, cy = 560, rx = 470, ry = 360;
  const cols = ['#ff3a3a', '#ff8a2a', '#ffe23a', '#4ad04a', '#3aa8ff', '#4a5aff', '#a04aff'];
  g.filter = 'blur(5px)';
  for (let i = 0; i < cols.length; i++) { const k = 1 - i * 0.045;
    g.beginPath(); g.ellipse(cx, cy, rx * k, ry * k, 0, Math.PI, Math.PI * 2); g.lineWidth = 15; g.strokeStyle = cols[i]; g.globalAlpha = 0.72; g.stroke(); }
  g.globalAlpha = 0.14; g.beginPath(); g.ellipse(cx, cy, rx * 0.68, ry * 0.68, 0, Math.PI, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
  g.filter = 'none'; g.globalAlpha = 1;
  // fade the feet into the haze near the horizon
  g.globalCompositeOperation = 'destination-out'; const f = g.createLinearGradient(0, 512, 0, 300); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = f; g.fillRect(0, 300, 1024, 212);
  return tex(c);
}
export const Rainbow: React.FC<{c: V3; theta: number; r: number; k: number}> = ({c, theta, r, k}) => {
  const key = c.join(',') + theta;
  const m = useMemo(() => { let v = RB.get(key); if (v) return v;
    v = new THREE.Mesh(new THREE.CylinderGeometry(r, r, RBH, 64, 1, true, theta - SPAN / 2, SPAN),
      new THREE.MeshBasicMaterial({map: rainbowTex(), side: THREE.BackSide, transparent: true, depthWrite: false, fog: false, toneMapped: false}));
    v.position.set(c[0], c[1] + RBH / 2, c[2]); v.layers.set(NOINK); v.renderOrder = 1; RB.set(key, v); return v; }, [key]);
  (m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, Math.min(1, k)) * 0.9;
  m.visible = k > 0.01;
  return <primitive object={m} />;
};

// ---------------- the guling (bolster): a long striped pillow lying along the bed ----------------
const gulingT = () => card('pelangi-guling', 256, 64, (g, W, H) => { g.fillStyle = '#b8b0a4'; g.fillRect(0, 0, W, H);
  for (let x = 8; x < W; x += 32) { g.fillStyle = '#5a8ab8'; g.fillRect(x, 0, 10, H); }
  g.fillStyle = 'rgba(232,106,138,.8)'; for (let x = 20; x < W; x += 32) { g.beginPath(); g.arc(x, H / 2, 4, 0, 7); g.fill(); } });
export const Guling: React.FC<{squeeze?: number}> = ({squeeze = 0}) => {
  const mat = useMemo(() => { const t = gulingT().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return lookToon({map: t}); }, []);
  const len = GULING.z1 - GULING.z0, r = GULING.r;
  return <group position={[GULING.x, GULING.y, (GULING.z0 + GULING.z1) / 2]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1 - 0.18 * squeeze]} material={mat} castShadow receiveShadow><capsuleGeometry args={[r, len - 2 * r, 6, 16]} /></mesh>
  </group>;
};

// ---------------- the pinned hand: a fist with the crooked finger, and pins-and-needles zigzags ----------------
const handT = (q: number) => card('pelangi-jepit' + q, 256, 256, (g, W) => {
  g.lineJoin = 'round'; g.lineCap = 'round';
  const fist = () => { g.beginPath(); g.ellipse(120, 160, 46, 36, -0.2, 0, 7); };
  g.fillStyle = '#b07a52'; fist(); g.fill(); g.lineWidth = 8; g.strokeStyle = '#241726'; fist(); g.stroke();
  g.beginPath(); g.moveTo(104, 128); g.lineTo(100, 88); g.quadraticCurveTo(102, 74, 116, 72); g.lineTo(160, 58); g.quadraticCurveTo(172, 60, 166, 74); g.lineTo(126, 92); g.lineTo(130, 130); g.closePath();
  g.fillStyle = '#b07a52'; g.fill(); g.lineWidth = 8; g.stroke();
  // pins-and-needles: little red zigzags and sparks around the hand (q = flicker phase)
  g.strokeStyle = '#e8302a'; g.lineWidth = 6;
  const zz = (x: number, y: number, a: number) => { g.beginPath(); for (let i = 0; i < 5; i++) { const u = i * 9; g.lineTo(x + Math.cos(a) * u + Math.sin(a) * (i % 2 ? 6 : -6), y + Math.sin(a) * u - Math.cos(a) * (i % 2 ? 6 : -6)); } g.stroke(); };
  const sp: [number, number, number][] = [[40, 120, -0.4], [200, 110, 0.5], [190, 200, 0.2], [52, 196, -0.2], [150, 30, -1.2]];
  sp.forEach(([x, y, a], i) => { if ((i + q) % 3 !== 0) zz(x, y, a); });
  void W;
});
export const Jepit: React.FC<{p: V3; s: number; f: number; cam: THREE.Vector3}> = ({p, s, f, cam}) => {
  const q = Math.floor(f / 4) % 3;
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={handT(q)} k={'pelangi-jepit' + q} s={[s, s]} ro={3} /></group>;
};

// ---------------- the lightning bolt over the far field ----------------
const boltT = () => card('pelangi-bolt', 256, 1024, (g, W, H) => {
  const pts: [number, number][] = [[140, 0], [110, 180], [160, 300], [96, 470], [150, 600], [80, 800], [128, 900], [100, 1024]];
  const path = () => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
  g.lineJoin = 'miter'; g.filter = 'blur(10px)'; path(); g.lineWidth = 40; g.strokeStyle = 'rgba(190,200,255,.75)'; g.stroke(); g.filter = 'none';
  path(); g.lineWidth = 14; g.strokeStyle = '#ffffff'; g.stroke();
  g.beginPath(); g.moveTo(160, 300); g.lineTo(210, 380); g.lineTo(196, 460); g.lineWidth = 7; g.strokeStyle = '#fffbe8'; g.stroke();
  void W; void H;
});
export const Petir: React.FC<{p: V3; k: number; cam: THREE.Vector3; h?: number}> = ({p, k, cam, h = 30}) => k <= 0.02 ? null :
  <group position={[p[0], p[1] + h / 2, p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={boltT()} k={'pelangi-bolt'} s={[h * 0.25, h]} add tint={new THREE.Color('#ffffff').multiplyScalar(k).getStyle()} /></group>;

// ---------------- thumbnail title ----------------
export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 100 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENUNJUK</div>
    <div style={{fontSize: 128 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>PELANGI,</div>
    <div style={{fontSize: 92 * k, color: '#6ec8f2', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>NANTI JARINYA</div>
    <div style={{fontSize: 124 * k, color: '#ff8a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>BENGKOK!</div>
  </div>;
};
