// KUBURAN kit (story-level, same language as engine/kits/kampung + 06_magrib: flat toon solids with vertex colours, painted canvas, dark ink).
//   Makam      - the footpath past the kampung graveyard at dusk: grass, the dirt path, a bamboo fence with a gate, old headstones on
//                mounds with cement borders (kijing), kamboja trees in flower with fallen flowers, bamboo clumps, village trees
//   Jambu      - the jambu tree in Agus's yard: pink fruit, a rangrang ant nest (leaves stuck together) with red-orange ants
//   Ants       - a swarm of rangrang ants on a painted card (around Agus's hand in the flashback)
//   Petal      - one kamboja flower drifting down (close-ups of the headstones)
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, CYL, SPH, CONE, mango} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {GX, PATH, MFENCE, GRAVES, KAMBOJA, BAMBU_CLUMPS, VILLAGE_TREES, JAMBU, NEST, type V3} from './kuburanData';

const FONT = '"Archivo Black", Impact, sans-serif';
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const TX = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = TX.get(k); if (!t) { t = f(); TX.set(k, t); } return t; };
const PYR = new THREE.ConeGeometry(1, 1, 4);

const grassT = () => once('kgrass', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '60,120,40' : '200,230,150'},${0.08 + rnd() * 0.1})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(40,90,30,${0.2 + rnd() * 0.3})`; g.lineWidth = 1.6; const x = rnd() * 512, y = rnd() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 5, y - 6 - rnd() * 6); g.stroke(); }
  return tex(c, true); });
const earthT = () => once('kearth', () => { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(23); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,60' : '255,245,225'},${0.06 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 20 + rnd() * 60, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,60,40,${0.22 * rnd()})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 0, 7); g.fill(); }
  return tex(c, true); });
const stoneT = () => once('kstone', () => { const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(31); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd() < 0.6 ? '90,110,70' : '120,110,100'},${0.08 + rnd() * 0.14})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 6 + rnd() * 26, 4 + rnd() * 14, rnd() * 3, 0, 7); g.fill(); }   // moss and stains
  for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(60,50,50,.3)'; g.lineWidth = 1.5; g.beginPath(); const x = rnd() * 256, y = rnd() * 256; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 40, y + rnd() * 30); g.stroke(); }
  return tex(c, true); });
const MAT = () => ({col: lookToon({vertexColors: true}), grass: lookToon({map: grassT(), vertexColors: true}), earth: lookToon({map: earthT(), vertexColors: true}),
  stone: lookToon({map: stoneT(), vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true})});

function bambooClump(b: Build, c: V3, seed: number) {
  const rnd = R(seed);
  for (let i = 0; i < 7; i++) { const a = rnd() * 6.28, lean = 0.06 + rnd() * 0.14, h = 6 + rnd() * 3, dx = (rnd() - 0.5) * 0.6, dz = (rnd() - 0.5) * 0.6;
    const top: V3 = [c[0] + dx + Math.cos(a) * Math.sin(lean) * h, Math.cos(lean) * h, c[2] + dz + Math.sin(a) * Math.sin(lean) * h];
    const d = new THREE.Vector3(top[0] - c[0] - dx, top[1], top[2] - c[2] - dz).normalize(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d));
    b.add('col', CYL, ['#6f9a3a', '#7fa848', '#5f8a34'][i % 3], [(c[0] + dx + top[0]) / 2, top[1] / 2, (c[2] + dz + top[2]) / 2], [0.06, h, 0.06], [e.x, e.y, e.z]);
    for (let k = 0; k < 6; k++) { const u = 0.45 + k * 0.09, p: V3 = [c[0] + dx + (top[0] - c[0] - dx) * u + (rnd() - 0.5) * 0.9, h * u * Math.cos(lean), c[2] + dz + (top[2] - c[2] - dz) * u + (rnd() - 0.5) * 0.9];
      b.add('col', SPH, ['#3f7a30', '#4f8a38', '#356a2a', '#5a9a3e'][(k + i) % 4], p, [0.9 + rnd() * 0.5, 0.32 + rnd() * 0.15, 0.7 + rnd() * 0.4], [rnd() * 0.5, rnd() * 3, rnd() * 0.5]); } }
}
/** a gnarled frangipani: forked grey trunk, branches ending in leaf rosettes with white-and-yellow flowers */
function kamboja(b: Build, p: V3, seed: number) {
  const rnd = R(seed), trunk = '#8a8078';
  b.add('col', CYL, trunk, [p[0], 0.7, p[2]], [0.17, 1.4, 0.17], [0, 0, 0.06]);
  for (let i = 0; i < 5; i++) { const a = i * 1.26 + rnd() * 0.5, L = 1.0 + rnd() * 0.6, tilt = 0.55 + rnd() * 0.35, bx = Math.cos(a) * Math.sin(tilt) * L, bz = Math.sin(a) * Math.sin(tilt) * L, by = Math.cos(tilt) * L;
    const s: V3 = [p[0], 1.35, p[2]], e: V3 = [s[0] + bx, s[1] + by, s[2] + bz], d = new THREE.Vector3(bx, by, bz).normalize(), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d));
    b.add('col', CYL, trunk, [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2, (s[2] + e[2]) / 2], [0.09, L, 0.09], [q.x, q.y, q.z]);
    for (let k = 0; k < 7; k++) { const la = k * 0.9 + rnd(); b.add('col', SPH, k % 2 ? '#3f7a38' : '#4f8a3e', [e[0] + Math.cos(la) * 0.32, e[1] + 0.08 + rnd() * 0.1, e[2] + Math.sin(la) * 0.32], [0.34, 0.06, 0.11], [0, -la, 0.35]); }
    for (let k = 0; k < 5; k++) { const fa = k * 1.25 + rnd(), fr = 0.08 + rnd() * 0.12, fp: V3 = [e[0] + Math.cos(fa) * fr, e[1] + 0.2 + rnd() * 0.06, e[2] + Math.sin(fa) * fr];
      b.add('col', SPH, '#fbf8ee', fp, [0.075, 0.03, 0.075]); b.add('col', SPH, '#f2c840', [fp[0], fp[1] + 0.018, fp[2]], [0.028, 0.015, 0.028]); } }
  for (let k = 0; k < 9; k++) { const a = rnd() * 6.28, r = 0.5 + rnd() * 1.2; const fp: V3 = [p[0] + Math.cos(a) * r, 0.012, p[2] + Math.sin(a) * r];   // fallen flowers
    b.add('col', SPH, '#fbf8ee', fp, [0.06, 0.01, 0.06]); b.add('col', SPH, '#f2c840', [fp[0], 0.02, fp[2]], [0.022, 0.008, 0.022]); }
}

export const Makam: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), F = MFENCE;
    b.box('grass', '#7fae52', [GX, -0.05, 0], [70, 0.1, 50], undefined, [4, 4]);
    b.box('earth', '#c49a6a', [GX, 0.005, PATH.zc], [70, 0.02, PATH.z1 - PATH.z0], undefined, [3, 3]);   // the footpath
    b.box('earth', '#a8805a', [(F.gate[0] + F.gate[1]) / 2, 0.006, (F.z + PATH.z0) / 2 - 0.4], [1.0, 0.02, PATH.z0 - F.z + 1.4]);   // worn walk in through the gate
    // bamboo fence: two rails + close stakes, a gap at the gate with two thick posts and a little bamboo arch
    for (const [x0, x1] of [[F.x0, F.gate[0]], [F.gate[1], F.x1]]) {
      for (const y of [0.32, 0.82]) b.add('bamboo', CYL, '#d8b870', [(x0 + x1) / 2, y, F.z + 0.03], [0.035, x1 - x0, 0.035], [0, 0, Math.PI / 2], [0.5, 0.5]);
      for (let x = x0 + 0.06; x < x1; x += 0.16) b.add('bamboo', CYL, ['#e0c078', '#c8a060', '#d4b06a'][Math.round(x * 7) % 3 & 3] ?? '#d4b06a', [x, F.h / 2 + 0.02 * Math.sin(x * 9), F.z], [0.028, F.h + 0.04 * Math.sin(x * 5), 0.028]);
    }
    for (const x of F.gate) b.add('bamboo', CYL, '#c8a060', [x, 0.8, F.z], [0.06, 1.6, 0.06]);
    b.add('bamboo', CYL, '#c8a060', [(F.gate[0] + F.gate[1]) / 2, 1.6, F.z], [0.05, F.gate[1] - F.gate[0] + 0.25, 0.05], [0, 0, Math.PI / 2]);
    // graves: cement border (kijing), earth mound with petals, headstone at the head end
    for (const g of GRAVES) {
      const hz = g.z - g.l / 2 + 0.04, rnd = R(Math.round(g.x * 31 + g.z * 7 + 900));
      b.box('stone', '#bdb8a8', [g.x, 0.08, g.z], [g.w, 0.16, g.l], undefined, [1, 1]);
      b.add('earth', SPH, '#6e5038', [g.x, 0.15, g.z + 0.05], [g.w * 0.42, 0.12, g.l * 0.44]);
      for (let k = 0; k < 6; k++) b.add('col', SPH, ['#e84a4a', '#f2c840', '#fbf8ee'][k % 3], [g.x + (rnd() - 0.5) * g.w * 0.5, 0.25, g.z + (rnd() - 0.5) * g.l * 0.6], [0.03, 0.012, 0.03]);
      const nh = g.h - 0.16, r: V3 = [0, 0, g.tilt];
      b.box('stone', g.stone, [g.x, 0.16 + nh / 2, hz], [0.32, nh, 0.09], r, [0.5, 0.5]);
      if (g.kind === 'round') b.add('stone', CYL, g.stone, [g.x - g.tilt * nh * 0.5, 0.16 + nh, hz], [0.16, 0.09, 0.16], [Math.PI / 2, 0, g.tilt]);
      if (g.kind === 'peak') b.add('stone', PYR, g.stone, [g.x - g.tilt * nh * 0.5, 0.16 + nh + 0.06, hz], [0.2, 0.14, 0.065], [0, Math.PI / 4, g.tilt]);
      b.box('col', '#3a3a34', [g.x - g.tilt * nh * 0.3, 0.16 + nh * 0.62, hz + 0.05], [0.16, 0.012, 0.012], r);   // carved line
    }
    KAMBOJA.forEach((k, i) => kamboja(b, k, 50 + i * 13));
    BAMBU_CLUMPS.forEach((c, i) => bambooClump(b, c, 70 + i * 7));
    for (const t of VILLAGE_TREES) mango(b, t);
    // a few tufts of tall grass along the fence and the path edge
    const rnd = R(5); for (let i = 0; i < 40; i++) { const x = GX - 14 + rnd() * 28, z = rnd() < 0.5 ? F.z + 0.15 + rnd() * 0.3 : PATH.z1 + 0.2 + rnd() * 1.2; if (Math.abs(x - (F.gate[0] + F.gate[1]) / 2) < 1) continue;
      b.add('col', CONE, rnd() < 0.5 ? '#5f9a44' : '#6faa4a', [x, 0.12, z], [0.1, 0.25, 0.1]); }
    return meshes(b, MAT());
  }, []);
  return <Prims list={out} />;
};

export const Jambu: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), p = JAMBU, rnd = R(88);
    b.add('col', CYL, '#7a5a42', [p[0], 1.1, p[2]], [0.15, 2.2, 0.15], [0.05, 0, -0.04]);
    b.add('col', CYL, '#7a5a42', [(p[0] + NEST[0]) / 2 + 0.05, 1.95, (p[2] + NEST[2]) / 2], [0.06, 0.8, 0.06], [0.5, 0, 0.5]);   // the low branch to the nest
    for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, r = 0.4 + rnd() * 0.9; b.add('col', SPH, ['#3f7a38', '#4f8a3e', '#5a9a44'][i % 3], [p[0] + Math.cos(a) * r, 2.75 + rnd() * 0.8, p[2] + Math.sin(a) * r * 0.9], [0.9, 0.7, 0.85]); }
    for (let i = 0; i < 12; i++) { const a = rnd() * 6.28, r = 0.6 + rnd() * 0.8; b.add('col', CONE, i % 3 ? '#e8506a' : '#f07890', [p[0] + Math.cos(a) * r, 2.25 + rnd() * 0.3, p[2] + Math.sin(a) * r], [0.07, 0.12, 0.07], [Math.PI, 0, 0]); }   // jambu air, hanging
    // the rangrang nest: leaves stuck together into a ball, ants on it
    for (let k = 0; k < 7; k++) { const a = k * 0.9; b.add('col', SPH, k % 2 ? '#6a9a3a' : '#8aa84a', [NEST[0] + Math.cos(a) * 0.08, NEST[1] + (k % 3 - 1) * 0.06, NEST[2] + Math.sin(a) * 0.08], [0.16, 0.12, 0.13], [a, a * 0.5, 0.3]); }
    for (let k = 0; k < 30; k++) { const a = rnd() * 6.28, h = (rnd() - 0.5) * 0.3, r = 0.19 + rnd() * 0.03; b.box('col', '#c8401a', [NEST[0] + Math.cos(a) * r, NEST[1] + h, NEST[2] + Math.sin(a) * r], [0.03, 0.012, 0.012], [0, a, 0]); }
    return meshes(b, MAT());
  }, []);
  return <Prims list={out} />;
};

const antsT = (n: number) => card('ants' + n, 256, 256, (g) => { const rnd = R(17 + n);
  for (let i = 0; i < 26; i++) { const x = 128 + (rnd() - 0.5) * 220, y = 128 + (rnd() - 0.5) * 220, a = rnd() * 6.28;
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#241726'; for (const [dx, r] of [[-9, 5.5], [0, 4], [8, 6.5]] as [number, number][]) { g.beginPath(); g.arc(dx, 0, r + 1.5, 0, 7); g.fill(); }
    g.fillStyle = '#d8501e'; for (const [dx, r] of [[-9, 5.5], [0, 4], [8, 6.5]] as [number, number][]) { g.beginPath(); g.arc(dx, 0, r, 0, 7); g.fill(); }
    g.strokeStyle = '#241726'; g.lineWidth = 1.6; for (const s of [-1, 1]) for (const dx of [-4, 0, 4]) { g.beginPath(); g.moveTo(dx, 0); g.lineTo(dx + 3, s * 9); g.stroke(); } g.restore(); } });
/** a swarm of rangrang ants on a card, crawling (two painted frames swap) */
export const Ants: React.FC<{p: V3; s: number; f: number; cam: THREE.Vector3}> = ({p, s, f, cam}) =>
  <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={antsT(Math.floor(f / 4) % 2)} k={'ants' + (Math.floor(f / 4) % 2)} s={[s, s]} ro={3} /></group>;

const petalT = () => card('kamboja-petal', 128, 128, (g) => { g.translate(64, 64); g.strokeStyle = '#241726'; g.lineWidth = 5;
  for (let k = 0; k < 5; k++) { g.save(); g.rotate(k * 1.2566); g.beginPath(); g.ellipse(0, -24, 14, 26, 0.35, 0, 7); g.fillStyle = '#fbf8ee'; g.fill(); g.stroke(); g.restore(); }
  g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fillStyle = '#f2c840'; g.fill(); });
/** a kamboja flower drifting down from h0 over dur seconds starting at t0 */
export const Petal: React.FC<{base: V3; t: number; t0: number; dur: number; cam: THREE.Vector3}> = ({base, t, t0, dur, cam}) => {
  const u = (t - t0) / dur; if (u < 0 || u > 1) return null;
  const p: V3 = [base[0] + 0.25 * Math.sin(u * 7), base[1] * (1 - u) + 0.02, base[2] + 0.15 * Math.cos(u * 5)];
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={petalT()} k={'kamboja-petal'} s={[0.11, 0.11]} rz={u * 6} ro={2} /></group>;
};

export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 96 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENUNJUK</div>
    <div style={{fontSize: 124 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>KUBURAN,</div>
    <div style={{fontSize: 104 * k, color: '#ff6a4a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 26)}}>JARI BENGKAK!</div>
  </div>;
};
