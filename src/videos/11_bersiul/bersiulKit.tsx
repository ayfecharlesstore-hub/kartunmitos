// BERSIUL kit - "Jangan Bersiul Malam-Malam, Nanti Didatangi Makhluk Halus":
//   PosRonda2  - the night-watch hut (04_gerhana's shape) with two kentongan that swing on every hit, a bulb, two glasses of coffee,
//                a plate of kacang rebus (gone once Doni takes it), the gaple game laid out on the floor (akhir)
//   Pisang     - a banana clump whose leaves sway gently and shake hard on "kresek... kresek..."
//   Spill      - Doni's kacang rebus scattered on the ground
//   ThumbTitle - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE} from '../../engine/kits/kampung/kampung';
import {meshes, Prims, bambooT, card, bmat} from '../04_gerhana/gerhanaKit';
import {RONDA, KENT_R, KENT_L, PISANG, KOPI, PIRING, GAPLE_FLOOR, SPILL, type V3} from './bersiulData';

const FONT = '"Archivo Black", Impact, sans-serif';
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);

const kentMat = lookToon({color: '#8a5a32'}), slitMat = lookToon({color: '#241726'}), ropeMat = lookToon({color: '#c8a870'});
const bulbOn = new THREE.MeshBasicMaterial({color: '#fff2b0', fog: false});
const Kentongan: React.FC<{p: V3; sw: number}> = ({p, sw}) => {
  const top = RONDA.h - 0.12, L = top - p[1] - 0.25;
  return <group position={[p[0], top, p[2]]} rotation={[0, 0, sw]}>
    <mesh geometry={CYL} material={ropeMat} position={[0, -L / 2, 0]} scale={[0.008, L, 0.008]} />
    <mesh geometry={CYL} material={kentMat} position={[0, -(top - p[1]), 0]} scale={[0.1, 0.5, 0.1]} castShadow />
    <mesh geometry={BOX} material={slitMat} position={[0, -(top - p[1]), 0.095]} scale={[0.03, 0.34, 0.03]} />
  </group>;
};
export type PosFx = {hitL: number; hitR: number; kopi: number; piring: boolean; gaple: boolean};
export const PosRonda2: React.FC<{fx: PosFx}> = ({fx}) => {
  const out = useMemo(() => {
    const b = new Build(), r = RONDA, z1 = r.z + r.d / 2;
    b.box('bamboo', '#d8b870', [r.x, r.floor - 0.03, r.z], [r.w, 0.06, r.d], undefined, [0.5, 0.5]);
    for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add('col', CYL, '#b89050', [r.x + a * (r.w / 2 - 0.06), r.h / 2, r.z + c * (r.d / 2 - 0.06)], [0.05, r.h, 0.05]);
    for (const c of [-1, 1]) b.add('col', CYL, '#b89050', [r.x, r.floor - 0.08, r.z + c * (r.d / 2 - 0.03)], [0.04, r.w, 0.04], [0, 0, Math.PI / 2]);
    // short beams out to the two kentongan
    for (const k of [KENT_R, KENT_L]) b.add('col', CYL, '#b89050', [(k[0] + r.x + Math.sign(k[0] - r.x) * (r.w / 2 - 0.06)) / 2, r.h - 0.12, k[2]], [0.03, Math.abs(k[0] - r.x) - r.w / 2 + 0.12, 0.03], [0, 0, Math.PI / 2]);
    b.box('zinc', '#a8b0b4', [r.x, r.h + 0.05, r.z + 0.1], [r.w + 0.5, 0.05, r.d + 0.7], [0.12, 0, 0], [1.5, 1.5]);
    b.box('col', '#8a3a2a', [r.x, r.h - 0.08, z1 + 0.12], [r.w + 0.3, 0.12, 0.04]);   // red fascia board
    b.box('col', '#5a4a3a', [r.x, r.floor + 0.012, r.z - 0.35], [1.2, 0.024, 0.5]);   // a woven tikar at the back
    return meshes(b, {col: lookToon({vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true}), zinc: lookToon({vertexColors: true})});
  }, []);
  const sign = useMemo(() => bmat(card('sign:POS RONDA RT 03', 512, 40, (g, w, h) => { g.fillStyle = '#8a3a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fbf3e0'; g.font = `900 28px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POS RONDA RT 03', w / 2, h / 2 + 1); }), 'sign:posronda'), []);
  const glass = useMemo(() => lookToon({color: '#f2efe6'}), []), coffee = useMemo(() => lookToon({color: '#3a2216'}), []), plate = useMemo(() => lookToon({color: '#f4f0e6'}), []),
    rim = useMemo(() => lookToon({color: '#2f6fb0'}), []), nut = useMemo(() => lookToon({color: '#c89a5a'}), []), tile = useMemo(() => lookToon({color: '#2a2a2e'}), []), dot = useMemo(() => lookToon({color: '#f4f0e6'}), []);
  const nuts = useMemo(() => { const rnd = R(11); return Array.from({length: 14}, () => [(rnd() - 0.5) * 0.16, 0.025 + rnd() * 0.02, (rnd() - 0.5) * 0.1, rnd() * 3] as [number, number, number, number]); }, []);
  const tiles = useMemo(() => { const rnd = R(5); return Array.from({length: 9}, (_, i) => [-0.32 + i * 0.075 + (rnd() - 0.5) * 0.01, (rnd() - 0.5) * 0.04, i % 2 ? Math.PI / 2 : 0] as [number, number, number]); }, []);
  return <group>
    <Prims list={out} />
    <mesh geometry={PLANE} position={[RONDA.x, RONDA.h - 0.08, RONDA.z + RONDA.d / 2 + 0.145]} scale={[1.6, 0.11, 1]} material={sign} />
    <Kentongan p={KENT_R} sw={0.14 * fx.hitR} />
    <Kentongan p={KENT_L} sw={-0.14 * fx.hitL} />
    <mesh geometry={SPH} position={[RONDA.x, RONDA.h - 0.2, RONDA.z]} scale={0.06} material={bulbOn} />
    {KOPI.slice(0, fx.kopi).map((k, i) => <group key={i} position={k}>
      <mesh geometry={CYL} material={glass} position={[0, 0.055, 0]} scale={[0.035, 0.11, 0.035]} />
      <mesh geometry={CYL} material={coffee} position={[0, 0.1, 0]} scale={[0.032, 0.012, 0.032]} />
    </group>)}
    {fx.piring && <group position={PIRING}>
      <mesh geometry={CYL} material={rim} position={[0, 0.008, 0]} scale={[0.15, 0.016, 0.15]} />
      <mesh geometry={CYL} material={plate} position={[0, 0.012, 0]} scale={[0.13, 0.016, 0.13]} />
      {nuts.map(([x, y, z, a], i) => <mesh key={i} geometry={SPH} material={nut} position={[x, y, z]} rotation={[0, a, 0]} scale={[0.028, 0.014, 0.016]} />)}
    </group>}
    {fx.gaple && <group position={GAPLE_FLOOR}>
      {tiles.map(([x, z, a], i) => <group key={i} position={[x, 0.006, z]} rotation={[0, a, 0]}>
        <mesh geometry={BOX} material={tile} scale={[0.04, 0.012, 0.075]} />
        <mesh geometry={BOX} material={dot} position={[0, 0.0065, 0]} scale={[0.034, 0.002, 0.004]} />
      </group>)}
    </group>}
  </group>;
};

/** banana clump: four stems; painted leaves (ink outline, midrib, torn edges) sway a little all the time and shake hard while `shake` > 0 */
const leafTex = (dry: boolean) => card('pisang:leaf:' + (dry ? 'd' : 'g'), 512, 160, (g, w, h) => {
  const col = dry ? '#9a8a3a' : '#4f9a3e', hi = dry ? '#b8a858' : '#6fba54';
  g.beginPath(); g.moveTo(6, h / 2); g.bezierCurveTo(w * 0.25, 4, w * 0.75, 10, w - 6, h / 2 - 6); g.bezierCurveTo(w * 0.75, h - 10, w * 0.25, h - 4, 6, h / 2); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = '#241726'; g.stroke();
  g.save(); g.clip(); g.fillStyle = hi; g.fillRect(0, 0, w, h / 2 - 4);
  g.strokeStyle = 'rgba(36,23,38,.35)'; g.lineWidth = 3; for (let x = 40; x < w - 30; x += 26) { g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + 34, 6); g.moveTo(x, h / 2); g.lineTo(x + 34, h - 6); g.stroke(); }
  g.globalCompositeOperation = 'destination-out'; for (const x of [150, 260, 370]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 12, 0); g.lineTo(x + 30, h * 0.36); g.closePath(); g.fill(); }
  g.restore(); g.beginPath(); g.moveTo(6, h / 2); g.lineTo(w - 10, h / 2 - 5); g.lineWidth = 6; g.strokeStyle = dry ? '#d8c890' : '#c8e0a0'; g.stroke(); });
const stemMat = lookToon({color: '#7a9a4a'});
let LEAF: THREE.Material[] | null = null;
const leafMats = () => LEAF ??= [lookToon({map: leafTex(false), alphaTest: 0.5, side: THREE.DoubleSide}), lookToon({map: leafTex(true), alphaTest: 0.5, side: THREE.DoubleSide})];
export const Pisang: React.FC<{f: number; shake: number}> = ({f, shake}) => {
  const L = useMemo(() => { const rnd = R(23); const o: {sx: number; sz: number; a: number; y: number; len: number; tilt: number; dry: boolean; ph: number}[] = [];
    const stems: [number, number, number][] = [[0, 0, 2.0], [0.2, 0.12, 1.6], [-0.18, 0.15, 1.75], [0.05, -0.18, 1.5]];
    stems.forEach(([sx, sz, h], si) => { for (let i = 0; i < 4; i++) o.push({sx, sz, a: i * 1.57 + si * 0.7 + rnd() * 0.4, y: h - 0.05 + rnd() * 0.15, len: 0.9 + rnd() * 0.4, tilt: -0.25 - rnd() * 0.5, dry: rnd() < 0.15, ph: rnd() * 6}); });
    return {o, stems}; }, []);
  const M = leafMats(), t = f / 30;
  return <group position={PISANG}>
    {L.stems.map(([x, z, h], i) => <mesh key={i} geometry={CYL} material={stemMat} position={[x, h / 2, z]} scale={[0.09, h, 0.09]} castShadow />)}
    {L.o.map((l, i) => { const w = 0.05 * Math.sin(t * 1.3 + l.ph) + shake * (0.3 * Math.sin(t * 23 + l.ph) + 0.12 * Math.sin(t * 37 + 2 * l.ph));
      return <group key={i} position={[l.sx, l.y, l.sz]} rotation={[0, -l.a, 0]}>
        <group rotation={[0, 0, l.tilt + w]}>
          <mesh geometry={PLANE} material={M[l.dry ? 1 : 0]} position={[l.len / 2, 0, 0]} rotation={[-Math.PI / 2 + 0.35 * Math.sin(l.ph), 0, 0]} scale={[l.len, 0.34, 1]} castShadow />
        </group>
      </group>; })}
  </group>;
};

const spillMat = lookToon({color: '#c89a5a'}), shellMat = lookToon({color: '#a8804a'});
export const Spill: React.FC<{k: number}> = ({k}) => {
  const P = useMemo(() => { const rnd = R(77); return Array.from({length: 22}, () => [(rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.4, rnd() * 3, rnd()] as [number, number, number, number]); }, []);
  if (k <= 0) return null;
  return <group position={SPILL}>{P.map(([x, z, a, d], i) => { const u = Math.min(1, Math.max(0, k * 1.6 - d * 0.6)); if (u <= 0) return null;
    const y = 0.012 + (1 - u) * 0.5 * (1 - u); return <mesh key={i} geometry={SPH} material={i % 3 ? spillMat : shellMat} position={[x * u, y, z * u - 0.2 * (1 - u)]} rotation={[0, a, 0]} scale={[0.03, 0.015, 0.018]} />; })}</group>;
};

export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#c8202a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 104 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN BERSIUL</div>
    <div style={{fontSize: 118 * k, color: '#ffe066', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>MALAM-MALAM!</div>
  </div>;
};
