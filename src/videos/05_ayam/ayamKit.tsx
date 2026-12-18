// AYAM kit (story-level, same language as the kampung kit + 04_gerhana kit): the rooster card (5 poses), the pos ronda
// floodlight (on = a little "sun": glow, beam, spot light), the switch box, Nenek's bamboo chair, a clothesline, a stove.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims, bambooT} from '../04_gerhana/gerhanaKit';
import {AYAM, LAMP, SWITCH, CHAIR, JEMURAN, KOMPOR, type V3} from './ayamData';

const INK = '#241726';
export type AyamPose = 'idle' | 'crow' | 'doze' | 'sleep' | 'proud';
/** the rooster, side profile facing +x on the card (flip with dir) - ink outlines like the cast */
function ayamTex(pose: AyamPose, blink: boolean) {
  return card(`ayam:${pose}:${blink}`, 512, 512, (g) => {
    g.lineJoin = 'round'; g.lineCap = 'round';
    const lw = 9, ink = () => { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); };
    const up = pose === 'crow' ? 1 : pose === 'proud' ? 0.5 : 0, down = pose === 'sleep' ? 1 : pose === 'doze' ? 0.4 : 0;
    // legs
    if (pose !== 'sleep') for (const x of [230, 268]) { g.beginPath(); g.moveTo(x, 380); g.lineTo(x - 4, 450); g.lineTo(x - 26, 462); g.moveTo(x - 4, 450); g.lineTo(x + 18, 462); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#f2b234'; g.stroke(); }
    // tail: dark green sickles
    for (const [a, l, c] of [[-2.5, 150, '#1f4a3a'], [-2.2, 165, '#2a2a3a'], [-1.9, 140, '#1f4a3a'], [-2.8, 120, '#3a5a2a']] as [number, number, string][]) {
      g.beginPath(); g.moveTo(170, 300); g.quadraticCurveTo(170 + Math.cos(a) * l * 0.6, 300 + Math.sin(a) * l * 1.1, 170 + Math.cos(a + 0.5) * l, 300 + Math.sin(a + 0.5) * l * 0.4 + 30);
      g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 22; g.strokeStyle = c; g.stroke(); }
    // body
    const bx = 250, by = pose === 'sleep' ? 350 : 320, bw = pose === 'proud' || pose === 'crow' ? 118 : 108, bh = pose === 'sleep' ? 70 : 84;
    g.beginPath(); g.ellipse(bx, by, bw, bh, -0.15 - 0.25 * up, 0, 7); g.fillStyle = '#c8562a'; g.fill(); ink();
    g.beginPath(); g.ellipse(bx + 20, by + 30, bw * 0.75, bh * 0.45, -0.1, 0, Math.PI); g.fillStyle = 'rgba(120,40,20,.35)'; g.fill();
    // wing
    g.beginPath(); g.ellipse(bx - 5, by + 5, 62, 40, -0.2 - (pose === 'crow' ? 0.5 : 0), 0, 7); g.fillStyle = '#9a3a20'; g.fill(); ink();
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(bx - 40 + i * 22, by + 10); g.lineTo(bx - 20 + i * 22, by + 38); g.lineWidth = 4; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke(); }
    // neck + head (thrown back when crowing, tucked when asleep)
    const hx = pose === 'sleep' ? 318 : 335 + 10 * up, hy = pose === 'sleep' ? 318 : 220 - 55 * up + 30 * down;
    g.beginPath(); g.moveTo(bx + 50, by - 50); g.quadraticCurveTo(hx - 10, hy + 70, hx - 25, hy + 20); g.lineTo(hx + 25, hy + 25); g.quadraticCurveTo(bx + 110, by - 20, bx + 90, by - 10); g.closePath();
    g.fillStyle = '#e8a040'; g.fill(); ink();
    g.save(); g.translate(hx, hy); g.rotate(-0.55 * up + 0.4 * down);
    // comb
    g.beginPath(); g.moveTo(-30, -28); for (let i = 0; i < 4; i++) { g.quadraticCurveTo(-30 + i * 16 + 8, -70 + (i % 2) * 6, -22 + i * 16 + 8, -32); } g.closePath(); g.fillStyle = '#e02a2a'; g.fill(); ink();
    // head
    g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fillStyle = '#e8a040'; g.fill(); ink();
    // wattle
    g.beginPath(); g.ellipse(26, 42, 12, 20, 0.2, 0, 7); g.fillStyle = '#e02a2a'; g.fill(); ink();
    // beak (open when crowing)
    g.beginPath(); g.moveTo(32, -10); g.lineTo(72, up > 0.9 ? -22 : 2); g.lineTo(34, 6); g.closePath(); g.fillStyle = '#f2b234'; g.fill(); ink();
    if (up > 0.9) { g.beginPath(); g.moveTo(34, 8); g.lineTo(70, 26); g.lineTo(32, 18); g.closePath(); g.fillStyle = '#f2b234'; g.fill(); ink(); g.beginPath(); g.moveTo(40, 4); g.lineTo(62, 4); g.lineWidth = 6; g.strokeStyle = '#7a1a1a'; g.stroke(); }
    // eye
    if (pose === 'sleep' || pose === 'doze' || blink) { g.beginPath(); g.arc(8, -6, 11, 0.1, Math.PI - 0.1); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    else { g.beginPath(); g.arc(8, -8, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(12, -8, 6, 0, 7); g.fillStyle = INK; g.fill(); }
    g.restore();
    if (pose === 'sleep') { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 6; g.font = '900 54px "Archivo Black", Impact, sans-serif'; for (const [t, x, y, s] of [['z', 380, 200, 1], ['Z', 420, 140, 1.3]] as [string, number, number, number][]) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeText(t, 0, 0); g.fillText(t, 0, 0); g.restore(); } }
    if (pose === 'crow') { g.strokeStyle = INK; g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(hx + 40, hy - 70, 40 + i * 26, -0.9, 0.1); g.stroke(); } }
  });
}
export const Ayam: React.FC<{pose: AyamPose; f: number; cam: THREE.Vector3; bob?: number; tint?: string}> = ({pose, f, cam, bob = 0, tint}) => {
  const blink = pose === 'idle' && f % 70 < 4, p: V3 = [AYAM[0], AYAM[1] + 0.22 + bob, AYAM[2]];
  const yaw = yawTo(p, cam), dir = Math.sin(yaw) >= 0 ? 1 : -1;   // the rooster faces toward the lane (+x when seen from the front-left)
  return <group position={p} rotation={[0, yaw, 0]}><group scale={[dir, 1, 1]}><Card t={ayamTex(pose, blink)} k={`ayam${pose}${blink}`} s={[0.52, 0.52]} tint={tint} /></group></group>;
};

/** floodlight on the pos ronda beam: on = glowing face, a soft beam cone, a light pool (spot light) on the rooster */
const beamGeo = (() => { const g = new THREE.ConeGeometry(0.75, 1.7, 32, 1, true); g.translate(0, -0.85, 0); return g; })();
const beamMat = new THREE.MeshBasicMaterial({color: '#fff6d0', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, toneMapped: false});
function glowTex() { return card('lampglow', 256, 256, (g, W) => { const r = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2); r.addColorStop(0, 'rgba(255,255,240,1)'); r.addColorStop(0.25, 'rgba(255,250,220,.75)'); r.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = r; g.fillRect(0, 0, W, W); }); }
const lampBody = lookToon({color: '#3a3a44'}), faceOn = new THREE.MeshBasicMaterial({color: '#ffffff', fog: false, toneMapped: false}), faceOff = lookToon({color: '#b8bcc4'});
export const Floodlight: React.FC<{on: number; cam: THREE.Vector3}> = ({on, cam}) => {
  const target = useMemo(() => { const o = new THREE.Object3D(); o.position.set(AYAM[0], AYAM[1], AYAM[2] + 0.1); return o; }, []);
  const tilt = -0.9;   // aimed down at the rooster
  return <group>
    <group position={LAMP} rotation={[tilt, 0, 0]}>
      <mesh geometry={BOX} material={lampBody} scale={[0.32, 0.22, 0.12]} castShadow={false} />
      <mesh geometry={BOX} material={on > 0.5 ? faceOn : faceOff} position={[0, 0, 0.065]} scale={[0.27, 0.17, 0.01]} />
      <mesh geometry={CYL} material={lampBody} position={[0, 0.16, -0.02]} scale={[0.02, 0.14, 0.02]} />
      {on > 0.01 && <mesh geometry={beamGeo} material={beamMat} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.07]} scale={[on, 1, on]} layers={3} />}
    </group>
    {on > 0.01 && <group position={[LAMP[0], LAMP[1] - 0.05, LAMP[2] + 0.12]} rotation={[0, yawTo(LAMP, cam), 0]}><Card t={glowTex()} k="lampglow" s={[1.3 * on, 1.3 * on]} add ro={6} /></group>}
    <primitive object={target} />
    {on > 0.01 && <spotLight position={[LAMP[0], LAMP[1] - 0.05, LAMP[2] + 0.1]} target={target} intensity={60 * on} distance={9} angle={0.75} penumbra={0.6} decay={1.4} color={'#fffbe8'} />}
  </group>;
};
/** switch box on the front-right post; flips at the switch frame */
export const SwitchBox: React.FC<{off: boolean}> = ({off}) => <group position={SWITCH}>
  <mesh geometry={BOX} material={swBox} scale={[0.1, 0.14, 0.04]} />
  <mesh geometry={BOX} material={swKey} position={[0, off ? -0.025 : 0.025, 0.025]} scale={[0.03, 0.05, 0.02]} />
</group>;
const swBox = lookToon({color: '#f4f0e6'}), swKey = lookToon({color: '#c8302a'});

/** Nenek's bamboo chair, the clothesline (with clothes) and Bu Narti's little stove */
export const AyamProps: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), J = JEMURAN;
    // chair
    for (const [dx, dz] of [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]]) b.box('bamboo', '#d8b870', [CHAIR[0] + dx, 0.22, CHAIR[2] + dz], [0.04, 0.45, 0.04], undefined, [0.5, 0.5]);
    b.box('bamboo', '#d8b870', [CHAIR[0], 0.44, CHAIR[2]], [0.44, 0.04, 0.4], undefined, [0.5, 0.5]);
    b.box('bamboo', '#d8b870', [CHAIR[0], 0.7, CHAIR[2] - 0.19], [0.44, 0.5, 0.03], undefined, [0.5, 0.5]);
    // clothesline poles + line
    for (const x of [J.x0, J.x1]) b.add('col', CYL, '#b89050', [x, J.h / 2, J.z], [0.035, J.h, 0.035]);
    b.add('col', CYL, '#3a3a40', [(J.x0 + J.x1) / 2, J.h - 0.05, J.z], [0.006, J.x1 - J.x0, 0.006], [0, 0, Math.PI / 2]);
    // clothes (thin boxes 1 cm thick, 4 cm off the line plane: no z-fighting)
    const cl: [number, number, number, string][] = [[-6.78, 0.5, 0.36, '#e86a8a'], [-6.47, 0.62, 0.24, '#2f6fb0'], [-6.17, 0.42, 0.3, '#f2b234'], [-5.96, 0.36, 0.14, '#f4f0e6']];
    for (const [x, h, w, c] of cl) b.box('col', c, [x, J.h - 0.07 - h / 2, J.z + 0.02], [w, h, 0.01]);
    // stove on the stall: body, two burners, a kettle
    b.box('col', '#c9ccd2', [KOMPOR[0], KOMPOR[1] + 0.05, KOMPOR[2]], [0.46, 0.1, 0.3]);
    for (const dx of [-0.11, 0.11]) b.add('col', CYL, '#2a2a30', [KOMPOR[0] + dx, KOMPOR[1] + 0.105, KOMPOR[2]], [0.07, 0.012, 0.07]);
    b.add('col', CYL, '#3a6a9a', [KOMPOR[0] + 0.11, KOMPOR[1] + 0.18, KOMPOR[2]], [0.07, 0.14, 0.07]);
    for (const dx of [-0.12, 0.12]) b.box('col', '#2a2a30', [KOMPOR[0] + dx, KOMPOR[1] + 0.06, KOMPOR[2] + 0.155], [0.04, 0.04, 0.01]);   // knobs (off)
    return meshes(b, {col: lookToon({vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true})});
  }, []);
  return <Prims list={out} />;
};
void SPH; void PLANE;
