// GERHANA kit (story-level, same language as engine/kits/kampung: flat toon solids with vertex colours, painted canvas cards, dark ink).
//   EclipseMoon  - the moon in the night sky (camera-relative, fixed world direction), copper when eclipsed, a bright sliver growing back
//   PosRonda     - night-watch hut with the hanging kentongan (swings on every hit)
//   Lapangan     - the village field: grass, bamboo goal, trees, fence, a lamp pole
//   Legend*      - the sepia legend: cloud floor + golden gate (kahyangan), night sky (langit), the moon with a face,
//                  the cakra, the floating raksasa head (built from the rig's own face textures), cloud puffs, a "DUNG!" burst
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH, PLANE, palm, banana} from '../../engine/kits/kampung/kampung';
import {EXPR, headTex, eyesTex, browsTex, mouthTex, accTex, hatTex, propTex, type Expr, type PartTex, type Vis} from '../../engine/chars/charparts';
import {MOON_DIR, MOON_DIST, MOON_R, RONDA, KENTONGAN, FIELD, GOAL, FIELD_TREES, FIELD_LAMP, LEG, PEDESTAL, PED_H, type V3} from './gerhanaData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', NOINK = 3;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
export const yawTo = (p: V3, cam: THREE.Vector3) => Math.atan2(cam.x - p[0], cam.z - p[2]);

export function meshes(b: Build, mats: Record<string, THREE.Material>, shadow = true): THREE.Object3D[] {
  const out: THREE.Object3D[] = [];
  for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, mats[k]);
    m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; out.push(m); }
  return out;
}
export const Prims: React.FC<{list: THREE.Object3D[]}> = ({list}) => <group>{list.map((o, i) => <primitive key={i} object={o} />)}</group>;

// ---------------- canvas cards (cached by key: the key holds every drawn state) ----------------
const CARD = new Map<string, THREE.CanvasTexture>();
export function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARD.get(key); if (t) return t; const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; draw(g, w, h); t = tex(c); CARD.set(key, t); return t;
}
const BMAT = new Map<string, THREE.MeshBasicMaterial>();
/** unlit card material (characters-style: no ink pass, no tone map); tint multiplies (night) */
export function bmat(t: THREE.Texture, key: string, tint = '#ffffff', add = false) {
  const k = key + '|' + tint + (add ? '+' : ''); let m = BMAT.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial({map: t, color: tint, transparent: true, alphaTest: add ? 0 : 0.4, side: THREE.DoubleSide, toneMapped: false, fog: false, depthWrite: !add,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending}); BMAT.set(k, m); }
  return m;
}
export const Card: React.FC<{t: THREE.Texture; k: string; p?: V3; s: [number, number]; tint?: string; add?: boolean; ro?: number; rz?: number}> = ({t, k, p = [0, 0, 0], s, tint, add, ro, rz = 0}) =>
  <mesh geometry={PLANE} material={bmat(t, k, tint, add)} position={p} scale={[s[0], s[1], 1]} rotation={[0, 0, rz]} layers={NOINK} renderOrder={ro ?? 0} />;
/** a rig PartTex placed like rig.tsx Part (anchor at the group origin) */
const PartM: React.FC<{p: PartTex; x?: number; y?: number; z?: number; tint?: string; sx?: number}> = ({p, x = 0, y = 0, z = 0, tint, sx = 1}) =>
  <mesh geometry={PLANE} material={bmat(p.tex, p.key, tint)} position={[(p.w / 2 - p.ax) * sx + x, p.ay - p.h / 2 + y, z]} scale={[p.w * sx, p.h, 1]} layers={NOINK} />;

// ---------------- the eclipse moon ----------------
/** u: 0 = total eclipse (copper), 1 = full moon; the earth's shadow slides off to the right, a bright sliver grows from the left edge */
function moonTex(u: number) {
  const q = Math.round(cl(u) * 50) / 50;
  return card('moon:' + q, 512, 512, (g, W) => {
    const c = W / 2, r = W * 0.42;
    // halo
    const hg = g.createRadialGradient(c, c, r * 0.9, c, c, r * 1.19); hg.addColorStop(0, `rgba(255,${200 + 40 * q},${150 + 80 * q},${0.25 + 0.35 * q})`); hg.addColorStop(1, 'rgba(255,220,180,0)'); g.fillStyle = hg; g.fillRect(0, 0, W, W);
    g.save(); g.beginPath(); g.arc(c, c, r, 0, 7); g.clip();
    g.fillStyle = '#fff4d6'; g.fillRect(0, 0, W, W);
    for (const [x, y, s] of [[0.36, 0.38, 0.09], [0.6, 0.32, 0.06], [0.55, 0.6, 0.11], [0.33, 0.64, 0.05], [0.7, 0.52, 0.045]]) { g.beginPath(); g.arc(W * x, W * y, W * s, 0, 7); g.fillStyle = 'rgba(214,196,160,.6)'; g.fill(); }
    // the earth's shadow: copper umbra with a soft penumbra edge, centre slides from c to c + 2.15 r
    const sx = c + q * 2.15 * r, sg = g.createRadialGradient(sx, c, r * 0.9, sx, c, r * 1.18);
    sg.addColorStop(0, 'rgba(88,20,14,0.96)'); sg.addColorStop(0.55, 'rgba(140,46,24,0.92)'); sg.addColorStop(0.82, 'rgba(196,92,40,0.78)'); sg.addColorStop(1, 'rgba(200,110,60,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(sx, c, r * 1.18, 0, 7); g.fill();
    g.restore();
    g.beginPath(); g.arc(c, c, r, 0, 7); g.lineWidth = W * 0.012; g.strokeStyle = 'rgba(36,23,38,.75)'; g.stroke();
  });
}
export const EclipseMoon: React.FC<{cam: THREE.Vector3; u: number; dir?: V3}> = ({cam, u, dir = MOON_DIR}) => {
  const p: V3 = [cam.x + dir[0] * MOON_DIST, cam.y + dir[1] * MOON_DIST, cam.z + dir[2] * MOON_DIST];
  const g = new THREE.Object3D(); g.position.set(...p); g.lookAt(cam);
  return <group position={p} quaternion={g.quaternion}><Card t={moonTex(u)} k={'moon' + Math.round(cl(u) * 50)} s={[MOON_R * 2.4, MOON_R * 2.4]} ro={-5} /></group>;
};

// ---------------- pos ronda + kentongan ----------------
export const PosRonda: React.FC<{hit: number; on: boolean}> = ({hit, on}) => {
  const out = useMemo(() => {
    const b = new Build(), r = RONDA, x0 = r.x - r.w / 2, x1 = r.x + r.w / 2, z0 = r.z - r.d / 2, z1 = r.z + r.d / 2;
    b.box('bamboo', '#d8b870', [r.x, r.floor - 0.03, r.z], [r.w, 0.06, r.d], undefined, [0.5, 0.5]);
    for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add('col', CYL, '#b89050', [r.x + a * (r.w / 2 - 0.06), r.h / 2, r.z + c * (r.d / 2 - 0.06)], [0.05, r.h, 0.05]);
    for (const c of [-1, 1]) b.add('col', CYL, '#b89050', [r.x, r.floor - 0.08, r.z + c * (r.d / 2 - 0.03)], [0.04, r.w, 0.04], [0, 0, Math.PI / 2]);
    b.box('zinc', '#a8b0b4', [r.x, r.h + 0.05, r.z + 0.1], [r.w + 0.5, 0.05, r.d + 0.7], [0.12, 0, 0], [1.5, 1.5]);
    b.box('col', '#8a3a2a', [r.x, r.h - 0.08, z1 + 0.12], [r.w + 0.3, 0.12, 0.04]);   // red fascia board
    b.box('col', '#3a2a24', [x0 + 0.25, r.floor + 0.05, r.z - 0.2], [0.3, 0.06, 0.2]);   // a chess board
    b.add('col', CYL, '#f4f0e6', [x0 + 0.55, r.floor + 0.06, r.z - 0.25], [0.05, 0.1, 0.05]);   // a glass of coffee
    void x1; void z0;
    return meshes(b, {col: lookToon({vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true}), zinc: lookToon({vertexColors: true})});
  }, []);
  const sw = 0.12 * hit;
  return <group>
    <Prims list={out} />
    {/* card on the fascia */}
    <mesh geometry={PLANE} position={[RONDA.x, RONDA.h - 0.08, RONDA.z + RONDA.d / 2 + 0.145]} scale={[1.6, 0.11, 1]} material={signMat('POS RONDA RT 03', '#8a3a2a', '#fbf3e0')} />
    {/* kentongan: hollow log with a slit, on a rope from the front-right post's beam */}
    <group position={[KENTONGAN[0], 2.25, KENTONGAN[2]]} rotation={[0, 0, sw]}>
      <mesh geometry={CYL} material={ropeMat} position={[0, -(2.25 - KENTONGAN[1] - 0.25) / 2, 0]} scale={[0.008, 2.25 - KENTONGAN[1] - 0.25, 0.008]} />
      <mesh geometry={CYL} material={kentMat} position={[0, -(2.25 - KENTONGAN[1]), 0]} scale={[0.1, 0.5, 0.1]} castShadow />
      <mesh geometry={BOX} material={slitMat} position={[0, -(2.25 - KENTONGAN[1]), 0.092]} scale={[0.03, 0.34, 0.03]} />
    </group>
    <mesh geometry={SPH} position={[RONDA.x, RONDA.h - 0.2, RONDA.z]} scale={0.06} material={on ? bulbOn : bulbOff} />
  </group>;
};
const kentMat = lookToon({color: '#8a5a32'}), slitMat = lookToon({color: '#241726'}), ropeMat = lookToon({color: '#c8a870'});
const bulbOn = new THREE.MeshBasicMaterial({color: '#fff2b0', fog: false}), bulbOff = new THREE.MeshBasicMaterial({color: '#d8d4c8', fog: false});
let _bamboo: THREE.Texture | null = null;
export function bambooT() { if (_bamboo) return _bamboo; const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 16) { g.fillStyle = 'rgba(80,60,20,.35)'; g.fillRect(x, 0, 2, 128); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 5, 0, 3, 128); }
  for (const y of [30, 94]) { g.fillStyle = 'rgba(80,60,20,.45)'; g.fillRect(0, y, 128, 4); } return (_bamboo = tex(c, true)); }
const SIGN = new Map<string, THREE.Material>();
function signMat(t: string, bg: string, fg: string) { let m = SIGN.get(t); if (m) return m;
  const c = cv(1024, 96), g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 1024, 96); g.fillStyle = fg; g.font = `900 62px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 512, 52);
  m = lookToon({map: tex(c)}); SIGN.set(t, m); return m; }

// ---------------- lapangan ----------------
function grassT() { const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '60,120,40' : '200,230,150'},${0.08 + rnd() * 0.1})`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(40,90,30,${0.2 + rnd() * 0.3})`; g.lineWidth = 1.6; const x = rnd() * 512, y = rnd() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 5, y - 6 - rnd() * 6); g.stroke(); }
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(160,120,70,.25)'; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 40 + rnd() * 40, 20 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); }   // worn patches
  return tex(c, true); }
export const Lapangan: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), F = FIELD, rnd = R(404);
    // bamboo goal (posts + crossbar), net hinted with thin bars
    for (const e of [-1.52, 1.52]) b.add('col', CYL, '#e0c27a', [GOAL[0] + e, 0.95, GOAL[2]], [0.06, 1.9, 0.06]);
    b.add('col', CYL, '#e0c27a', [GOAL[0], 1.88, GOAL[2]], [0.055, 3.1, 0.055], [0, 0, Math.PI / 2]);
    for (let k = -1.4; k <= 1.41; k += 0.35) b.add('col', CYL, '#f4f0e6', [GOAL[0] + k, 0.95, GOAL[2] - 0.55], [0.008, 1.9, 0.008]);
    for (let y = 0.3; y < 1.9; y += 0.35) b.add('col', CYL, '#f4f0e6', [GOAL[0], y, GOAL[2] - 0.55], [0.008, 3.0, 0.008], [0, 0, Math.PI / 2]);
    // trees: trunk + three blobs of canopy; palms + bananas from the kampung kit
    FIELD_TREES.forEach((t, i) => { if (i % 3 === 2) { palm(b, t, 1.1); return; }
      b.add('col', CYL, '#6a4a2a', [t[0], 1.5, t[2]], [0.18, 3, 0.18]);
      for (const [dx, dy, dz, s] of [[0, 3.4, 0, 1.5], [0.8, 3.0, 0.3, 1.1], [-0.7, 3.1, -0.2, 1.2], [0.1, 4.2, -0.1, 1.0]]) b.add('col', SPH, ['#3f6a3a', '#4a7a3a', '#365e34'][Math.floor(rnd() * 3)], [t[0] + dx, dy, t[2] + dz], [s, s * 0.85, s]); });
    for (const t of [[34.5, 0, -14.2], [45.5, 0, -14.4], [50.5, 0, -1]] as V3[]) banana(b, t);
    // bamboo fence along the back
    for (let x = F.x0; x <= F.x1; x += 0.5) { b.box('bamboo', '#d8b870', [x, 0.5, F.z0 + 0.3], [0.05, 1.0, 0.05], undefined, [0.5, 0.5]); }
    for (const y of [0.35, 0.8]) b.box('bamboo', '#d8b870', [(F.x0 + F.x1) / 2, y, F.z0 + 0.3], [F.x1 - F.x0, 0.035, 0.035], undefined, [0.5, 0.5]);
    // lamp pole with a hood
    b.add('col', CYL, '#7a7a70', [FIELD_LAMP[0], 2.5, FIELD_LAMP[2]], [0.07, 5, 0.07]); b.box('col', '#5a5a58', [FIELD_LAMP[0] + 0.3, 4.75, FIELD_LAMP[2]], [0.6, 0.05, 0.05]);
    b.add('col', CYL, '#3a4a48', [FIELD_LAMP[0] + 0.58, 4.68, FIELD_LAMP[2]], [0.12, 0.08, 0.12]);
    // a far row of little houses beyond the fence (silhouettes in the night)
    for (let x = F.x0 + 1; x < F.x1; x += 3.4 + rnd() * 1.2) { const h = 2.6 + rnd() * 0.8, col = ['#e9c27a', '#a9cfae', '#e8b0a0', '#9ec3d6', '#f2e3c0'][Math.floor(rnd() * 5)];
      b.box('col', col, [x, h / 2, F.z0 - 3.5], [2.8, h, 3]); b.box('col', '#9a4a2a', [x, h + 0.35, F.z0 - 3.5], [3.1, 0.7, 3.2], [0, 0, 0]); b.box('col', '#3a3040', [x + 0.4, 1.1, F.z0 - 1.98], [0.7, 0.7, 0.04]); }
    const ms = meshes(b, {col: lookToon({vertexColors: true}), bamboo: lookToon({map: bambooT(), vertexColors: true})});
    // grass decal over the kampung ground (a hair above it, polygon offset: no z-fighting)
    const gm = lookToon({map: grassT(), color: '#8ab860'}); gm.polygonOffset = true; gm.polygonOffsetFactor = -2; gm.polygonOffsetUnits = -2; gm.map!.repeat.set(5, 4);
    const grass = new THREE.Mesh(PLANE, gm); grass.rotation.x = -Math.PI / 2; grass.position.set((F.x0 + F.x1) / 2, 0.016, (F.z0 + F.z1) / 2); grass.scale.set(F.x1 - F.x0, F.z1 - F.z0, 1); grass.receiveShadow = true; ms.push(grass);
    return ms;
  }, []);
  return <group><Prims list={out} /><mesh geometry={SPH} position={[FIELD_LAMP[0] + 0.58, 4.6, FIELD_LAMP[2]]} scale={0.07} material={bulbOn} /></group>;
};

// ---------------- legend (sepia) ----------------
function skyDay() { return card('legsky:day', 1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4d69a'); gr.addColorStop(0.55, '#fbe9c4'); gr.addColorStop(1, '#fff6e2'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const rnd = R(8); for (let i = 0; i < 26; i++) { const x = rnd() * w, y = h * (0.35 + rnd() * 0.5), s = 0.5 + rnd(); g.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 22 * s, y - Math.sin(k / 4 * Math.PI) * 12 * s, 30 * s, 16 * s, 0, 0, 7); g.fill(); } }
  g.strokeStyle = 'rgba(230,170,80,.35)'; g.lineWidth = 3; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.moveTo(w * 0.7, h * 0.25); g.lineTo(w * 0.7 + Math.cos(a) * 400, h * 0.25 + Math.sin(a) * 400); g.stroke(); } }); }
function skyNight() { return card('legsky:night', 1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e140c'); gr.addColorStop(0.6, '#3e2a1a'); gr.addColorStop(1, '#6a4c30'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const rnd = R(31); for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(255,250,230,${0.3 + rnd() * 0.7})`; g.beginPath(); g.arc(rnd() * w, rnd() * h * 0.9, 0.6 + rnd() * 1.5, 0, 7); g.fill(); }
  for (let i = 0; i < 12; i++) { const x = rnd() * w, y = h * (0.55 + rnd() * 0.35), s = 0.6 + rnd(); g.fillStyle = 'rgba(200,170,120,.3)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 26 * s, y - Math.sin(k / 4 * Math.PI) * 10 * s, 34 * s, 12 * s, 0, 0, 7); g.fill(); } } }); }
const DOME = new THREE.SphereGeometry(70, 48, 24);
const DOMEM = new Map<string, THREE.Material>();
export const LegendSky: React.FC<{night: boolean}> = ({night}) => { const k = night ? 'n' : 'd'; let m = DOMEM.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial({map: night ? skyNight() : skyDay(), side: THREE.BackSide, fog: false, toneMapped: false}); DOMEM.set(k, m); }
  return <mesh geometry={DOME} material={m} position={[LEG[0], 8, LEG[2]]} layers={NOINK} />; };

/** kahyangan: a floor of clouds, a split golden gate (candi bentar), the stone pedestal */
export const Kahyangan: React.FC = () => {
  const out = useMemo(() => {
    const b = new Build(), rnd = R(77), [lx, , lz] = LEG;
    for (let i = 0; i < 150; i++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * 14, x = lx + Math.cos(a) * d * 1.3, z = lz + Math.sin(a) * d - 2, s = 0.7 + rnd() * 1.3;
      b.add('cloud', SPH, rnd() < 0.3 ? '#f4ecff' : '#ffffff', [x, -0.35 * s + 0.08, z], [s * 1.3, s * 0.55, s]); }
    // candi bentar: two stepped towers with a gap, behind the raksasa
    for (const e of [-1, 1]) { const cx = lx + e * 1.6, cz = lz - 4.5;
      for (let k = 0; k < 7; k++) { const w = 1.5 - k * 0.17, y = k * 0.62; b.box('col', k % 2 ? '#e8b030' : '#c88a28', [cx + e * k * 0.04, y + 0.31, cz], [w, 0.62, w * 0.8]); }
      b.add('col', SPH, '#f2c84a', [cx + e * 0.28, 4.6, cz], [0.22, 0.3, 0.22]); }
    // pedestal
    b.add('col', CYL, '#b8a888', [PEDESTAL[0], PED_H / 2, PEDESTAL[2]], [0.28, PED_H, 0.28]); b.box('col', '#9a8a6a', [PEDESTAL[0], PED_H - 0.04, PEDESTAL[2]], [0.62, 0.08, 0.62]);
    b.box('col', '#9a8a6a', [PEDESTAL[0], 0.05, PEDESTAL[2]], [0.62, 0.1, 0.62]);
    return meshes(b, {col: lookToon({vertexColors: true}), cloud: lookToon({vertexColors: true})}, false);
  }, []);
  return <Prims list={out} />;
};
/** cloud ring under the floating head in the night sky (depth cue) */
export const SkyClouds: React.FC = () => {
  const out = useMemo(() => { const b = new Build(), rnd = R(55), [lx, , lz] = LEG;
    for (let i = 0; i < 60; i++) { const a = rnd() * Math.PI * 2, d = 4 + rnd() * 16, s = 0.8 + rnd() * 1.6; b.add('cloud', SPH, '#e8d8bc', [lx + Math.cos(a) * d, -1.2 + rnd() * 1.2, lz + Math.sin(a) * d - 3], [s * 1.6, s * 0.5, s]); }
    return meshes(b, {cloud: lookToon({vertexColors: true})}, false); }, []);
  return <Prims list={out} />;
};

/** the kendi on its pedestal (until the raksasa takes it) */
export const KendiOnPedestal: React.FC<{cam: THREE.Vector3}> = ({cam}) => { const p: V3 = [PEDESTAL[0], PED_H, PEDESTAL[2]];
  return <group position={p} rotation={[0, yawTo(p, cam), 0]} scale={2.0}><PartM p={propTex('kendi')} y={0.37} /></group>; };

/** the moon with a face (legend). expr = face; arm: 0 none .. 1 pointing (reporting the thief); s = radius */
function moonFaceTex(arm: boolean) { return card('moonface:' + arm, 512, 512, (g, W) => { const c = W / 2, r = W * 0.36;
  const hg = g.createRadialGradient(c, c, r * 0.95, c, c, r * 1.35); hg.addColorStop(0, 'rgba(255,240,190,.55)'); hg.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = hg; g.fillRect(0, 0, W, W);
  if (arm) { g.lineCap = 'round'; g.beginPath(); g.moveTo(c + r * 0.85, c + r * 0.15); g.lineTo(c + r * 1.3, c - r * 0.05); g.lineWidth = W * 0.05; g.strokeStyle = INK; g.stroke(); g.lineWidth = W * 0.032; g.strokeStyle = '#fff4d6'; g.stroke();
    g.beginPath(); g.arc(c + r * 1.34, c - r * 0.07, W * 0.03, 0, 7); g.fillStyle = '#fff4d6'; g.fill(); g.lineWidth = W * 0.01; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.arc(c, c, r, 0, 7); g.fillStyle = '#fff4d6'; g.fill();
  for (const [x, y, s] of [[0.36, 0.33, 0.05], [0.64, 0.62, 0.06], [0.4, 0.68, 0.035]]) { g.beginPath(); g.arc(W * x, W * y, W * s, 0, 7); g.fillStyle = 'rgba(214,196,160,.55)'; g.fill(); }
  g.beginPath(); g.arc(c, c, r, 0, 7); g.lineWidth = W * 0.016; g.strokeStyle = INK; g.stroke(); }); }
export const MoonChar: React.FC<{p: V3; s: number; expr: Expr; arm?: boolean; talk?: boolean; f: number; cam: THREE.Vector3; spin?: number}> = ({p, s, expr, arm = false, talk, f, cam, spin = 0}) => {
  const E = EXPR[expr], vis: Vis = talk ? (['A', 'E', 'O', 'M'] as Vis[])[Math.floor(f / 3) % 4] : 'M';
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><group scale={s} rotation={[0, 0, spin]}>
    <Card t={moonFaceTex(arm)} k={'moonface' + arm} s={[2.78, 2.78]} p={[0, 0, 0]} />
    <group position={[0, 0.06, 0.01]} scale={2.2}>
      <PartM p={eyesTex(E.e as any, 0)} y={0} z={0.001} /><PartM p={browsTex(E.b as any)} y={0.07} z={0.0015} /><PartM p={mouthTex(E.m as any, vis)} y={-0.11} z={0.001} />
    </group>
  </group></group>;
};

/** the cakra: a spinning golden disc with blades and a glow */
function cakraTex() { return card('cakra', 512, 512, (g, W) => { const c = W / 2;
  const hg = g.createRadialGradient(c, c, W * 0.1, c, c, W * 0.5); hg.addColorStop(0, 'rgba(255,240,170,.9)'); hg.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = hg; g.fillRect(0, 0, W, W);
  g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? W * 0.24 : W * 0.36; g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } g.closePath(); g.fillStyle = '#f2c84a'; g.fill(); g.lineWidth = W * 0.014; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(c, c, W * 0.15, 0, 7); g.fillStyle = '#e88a28'; g.fill(); g.stroke(); g.beginPath(); g.arc(c, c, W * 0.06, 0, 7); g.fillStyle = '#fff4d6'; g.fill(); g.stroke(); }); }
export const Cakra: React.FC<{p: V3; f: number; s: number; cam: THREE.Vector3}> = ({p, f, s, cam}) =>
  <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={cakraTex()} k="cakra" s={[s, s]} rz={f * 0.9} ro={2} /></group>;

/** the raksasa's floating head, built from the rig's own textures (same face as the body version). open 0..1 = swallowing maw */
function mawTex() { return card('maw', 256, 256, (g, W) => { const c = W / 2; g.beginPath(); g.ellipse(c, c, W * 0.44, W * 0.4, 0, 0, 7); g.fillStyle = '#5a1420'; g.fill(); g.lineWidth = W * 0.04; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(c, c + W * 0.2, W * 0.26, W * 0.12, 0, Math.PI, 0); g.fillStyle = '#c8485a'; g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(c + s * W * 0.2 - W * 0.05, c - W * 0.36); g.lineTo(c + s * W * 0.2 + W * 0.05, c - W * 0.36); g.lineTo(c + s * W * 0.21, c - W * 0.1); g.closePath(); g.fillStyle = '#fffaf0'; g.fill(); g.lineWidth = W * 0.02; g.stroke(); } }); }
export const FloatingHead: React.FC<{p: V3; s: number; expr: Expr; open?: number; cam: THREE.Vector3; roll?: number; look?: number; talk?: boolean; f: number}> = ({p, s, expr, open = 0, cam, roll = 0, look = 0, talk, f}) => {
  const E = EXPR[expr], vis: Vis = talk ? (['A', 'E', 'O', 'A', 'M'] as Vis[])[Math.floor(f / 3) % 5] : 'M', q = Math.max(-2, Math.min(2, look * 2));
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><group scale={s} rotation={[0, 0, roll]}>
    <PartM p={headTex('kala', 'front')} />
    <group position={[look * 0.03, 0, 0.002]} scale={[1.18, 1.18, 1]}>
      <PartM p={eyesTex(E.e as any, q)} x={look * 0.02} y={-0.004} z={0.001} /><PartM p={browsTex(E.b as any)} y={0.066} z={0.0015} />
      {open < 0.05 ? <PartM p={mouthTex(E.m as any, vis)} y={-0.112} z={0.001} /> : <Card t={mawTex()} k="maw" p={[0, -0.12 - 0.03 * open, 0.0012]} s={[0.12 + 0.2 * open, 0.06 + 0.24 * open]} />}
      {open < 0.05 && <PartM p={accTex('kala')} z={0.002} />}
    </group>
    {hatTex('kala', 'front') && <PartM p={hatTex('kala', 'front')!} z={0.006} />}
  </group></group>;
};
/** soft cloud puffs (k 0..1 grows then fades) - the body vanishing, the neck's cloud */
const PUFFS = new Map<number, THREE.MeshBasicMaterial>();   // opacity buckets
const puffMat = (o: number) => { const q = Math.round(o * 20); let m = PUFFS.get(q); if (!m) { m = new THREE.MeshBasicMaterial({color: '#f2ead8', transparent: true, opacity: q / 20 * 0.85, depthWrite: false, fog: false, toneMapped: false}); PUFFS.set(q, m); } return m; };
export const Puffs: React.FC<{p: V3; k: number; n?: number; r?: number; seed?: number}> = ({p, k, n = 9, r = 0.9, seed = 3}) => {
  if (k <= 0 || k >= 1) return null; const rnd = R(seed), o = 1 - k;
  return <group position={p}>{Array.from({length: n}, (_, i) => { const a = rnd() * Math.PI * 2, d = (0.3 + rnd() * 0.7) * r * (0.4 + k), y = (rnd() - 0.3) * r * 1.6 * (0.5 + k);
    const m = puffMat(Math.min(1, o * 1.6));
    return <mesh key={i} geometry={SPH} material={m} position={[Math.cos(a) * d, y, Math.sin(a) * d]} scale={r * (0.35 + 0.4 * rnd()) * (0.5 + k)} layers={NOINK} />; })}</group>;
};
/** comic burst with a word (in-world sound text) */
function burstTex(word: string) { return card('burst:' + word, 512, 512, (g, W) => { const c = W / 2; g.beginPath();
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = i % 2 ? W * 0.3 : W * 0.47; g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r * 0.86); } g.closePath();
  g.fillStyle = '#f2c84a'; g.fill(); g.lineWidth = W * 0.02; g.strokeStyle = INK; g.stroke();
  g.font = `900 ${W * 0.17}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = W * 0.035; g.strokeStyle = INK; g.strokeText(word, c, c + W * 0.01); g.fillStyle = '#c8302a'; g.fillText(word, c, c + W * 0.01); }); }
export const Burst: React.FC<{p: V3; k: number; word: string; s: number; cam: THREE.Vector3; rz?: number}> = ({p, k, word, s, cam, rz = -0.15}) => {
  if (k <= 0 || k >= 1) return null; const sc = s * (k < 0.15 ? 1.25 * k / 0.15 : k < 0.3 ? 1.25 - (k - 0.15) / 0.15 * 0.25 : 1);
  return <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={burstTex(word)} k={'burst' + word} s={[sc, sc]} rz={rz} ro={4} /></group>;
};
