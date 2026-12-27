// KUCING kit (story-level, same language as engine/kits/kampung + 04_gerhana: flat toon solids, painted canvas cards, dark ink).
//   Sepeda      - a kid's bicycle (or an old black ontel, k 1.5) as a billboard card like the cast: frame + two spinning wheels, speed
//                 lines when fast; the rider is a rig card on the saddle (sit + act 'gowes' + heading)
//   Kucing      - the striped cat (kucing belang): walk / run / jump / sit / lick / eat / peek cards, faces its heading
//   Semak       - the bushes on the far side of the lane the cat runs into
//   Bangku      - a wooden bench in front of Pak Darto's warung, a glass of kopi on it
//   SandalPutus - a red sandal with its strap snapped, lying on the lane
//   Layangan    - a kite caught in the mango tree, its string down to Bimo's hand
//   TehTumpah   - es teh spilling: the cup tipping, a splash onto the shorts, a stain with drips, the cup and a puddle on the ground
//   Awan        - the legend's little storm cloud with rain over the cyclist ("nanti celaka")
//   IkanAsin    - a piece of ikan asin on the ground for the cat
//   ThumbTitle  - the HTML title over frame 0
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Build, BOX, CYL, SPH} from '../../engine/kits/kampung/kampung';
import {card, Card, yawTo, meshes, Prims} from '../04_gerhana/gerhanaKit';
import {SEMAK, SEMAK_R, BENCH, type V3} from './kucingData';
import {BIKE, crankAngle} from '../../engine/chars/pedal';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
/** facing on screen from a world heading (same rule as the rig's `heading`) */
export const dirOf = (p: V3, h: [number, number], cam: THREE.Vector3) => { const yaw = yawTo(p, cam); return h[0] * Math.cos(yaw) - h[1] * Math.sin(yaw) >= 0 ? 1 : -1; };
const ink = (g: CanvasRenderingContext2D, w: number) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
const fillInk = (g: CanvasRenderingContext2D, c: string, w: number) => { g.fillStyle = c; g.fill(); ink(g, w); };

// ---------------- the bicycle ----------------
// card space (metres, k = 1 kid's bike): ground at y 0, the rider's hip at (0, 0.42); wheels r 0.17 at x -0.27 / +0.33
const PPM = 640, BW = 1.05, BH = 0.66, BAX = 0.47, BAY = 0.62;   // canvas covers x -0.47..0.58, y -0.04..0.62 (up)
const WR = 0.17, WX = [-0.27, 0.33] as const, WY = 0.17;
function frameTex(col: string, ontel: boolean) {
  return card(`sepeda:${col}:${ontel}`, Math.round(BW * PPM), Math.round(BH * PPM), (g) => {
    g.translate(BAX * PPM, BAY * PPM); g.scale(PPM, -PPM); g.lineJoin = 'round'; g.lineCap = 'round';
    const L = (pts: [number, number][], w: number, c: string) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.lineTo(...q); g.lineWidth = w + 0.018; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
    const seat: [number, number] = [-0.03, 0.385], bb: [number, number] = BIKE.BB, head: [number, number] = [0.25, 0.4], ra: [number, number] = [WX[0], WY], fa: [number, number] = [WX[1], WY];
    // mudguards
    g.beginPath(); g.arc(WX[0], WY, WR + 0.03, 0.15 * Math.PI, 0.95 * Math.PI); g.lineWidth = 0.035; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.02; g.strokeStyle = ontel ? '#2a2a30' : '#e8e4dc'; g.stroke();
    g.beginPath(); g.arc(WX[1], WY, WR + 0.03, 0.12 * Math.PI, 0.78 * Math.PI); g.lineWidth = 0.035; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.02; g.strokeStyle = ontel ? '#2a2a30' : '#e8e4dc'; g.stroke();
    // stays, tubes, fork
    L([seat, ra, bb], 0.018, col); L([bb, seat], 0.026, col); L([seat, head], 0.026, col); L([head, bb], 0.028, col);
    L([head, fa], 0.022, ontel ? '#3a3a40' : '#c9ccd2');
    // stem + handlebar (grips forward, at the rider's hands)
    L([head, [0.21, 0.5], [0.17, 0.515]], 0.022, '#c9ccd2'); g.beginPath(); g.ellipse(0.165, 0.515, 0.03, 0.017, 0, 0, 7); fillInk(g, '#2a2a30', 0.008);
    // chainring + chain
    g.beginPath(); g.arc(bb[0], bb[1], 0.055, 0, 7); g.lineWidth = 0.014; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.007; g.strokeStyle = '#c9ccd2'; g.stroke();
    g.beginPath(); g.moveTo(bb[0], bb[1] + 0.052); g.lineTo(ra[0], ra[1] + 0.022); g.moveTo(bb[0], bb[1] - 0.052); g.lineTo(ra[0], ra[1] - 0.022); g.lineWidth = 0.006; g.strokeStyle = '#5a5a60'; g.stroke();
    // saddle + seat post
    L([seat, [-0.04, 0.4]], 0.02, '#c9ccd2'); g.beginPath(); g.ellipse(-0.045, 0.41, 0.07, 0.02, -0.08, 0, 7); fillInk(g, '#2a1d1a', 0.01);
    if (ontel) { g.beginPath(); g.rect(0.3, 0.42, 0.06, 0.05); fillInk(g, '#d8d4c8', 0.008); }   // the ontel's lamp
    else { g.beginPath(); g.rect(0.26, 0.4, 0.1, 0.08); fillInk(g, '#e8b840', 0.008); for (const x of [0.28, 0.31, 0.34]) { g.beginPath(); g.moveTo(x, 0.405); g.lineTo(x, 0.475); g.lineWidth = 0.004; g.strokeStyle = INK; g.stroke(); } }   // a little front basket
  });
}
function wheelTex(ontel: boolean) {
  return card('roda:' + ontel, 256, 256, (g, W) => {
    const c = W / 2, r = W * 0.45; g.beginPath(); g.arc(c, c, r, 0, 7); g.lineWidth = W * 0.085; g.strokeStyle = INK; g.stroke(); g.lineWidth = W * 0.05; g.strokeStyle = '#3a3a40'; g.stroke();
    g.beginPath(); g.arc(c, c, r * 0.82, 0, 7); g.lineWidth = W * 0.02; g.strokeStyle = ontel ? '#8a8e98' : '#c9ccd2'; g.stroke();
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * r * 0.82, c + Math.sin(a) * r * 0.82); g.lineWidth = W * 0.012; g.strokeStyle = '#9a9ea8'; g.stroke(); }
    g.beginPath(); g.arc(c, c, W * 0.06, 0, 7); g.fillStyle = '#c9ccd2'; g.fill(); g.lineWidth = W * 0.02; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(c + r * 0.6, c); g.lineTo(c + r * 0.82, c); g.lineWidth = W * 0.04; g.strokeStyle = '#e8303a'; g.stroke();   // a red reflector: shows the spin
  });
}
// v4.6 crank arm (centre at the left end of the card's middle) and a flat pedal block; the far side is drawn a little darker
const crankTex = () => card('crank', 256, 96, (g, W, H) => { const r = H * 0.32; g.lineCap = 'round';
  g.beginPath(); g.moveTo(r + 4, H / 2); g.lineTo(W - r - 4, H / 2); g.lineWidth = H * 0.42; g.strokeStyle = INK; g.stroke(); g.lineWidth = H * 0.22; g.strokeStyle = '#b8bcc4'; g.stroke();
  g.beginPath(); g.arc(r + 4, H / 2, r * 0.6, 0, 7); fillInk(g, '#c9ccd2', 6); });
const pedalTex = () => card('pedalbl', 192, 72, (g, W, H) => { g.beginPath(); g.roundRect(8, 10, W - 16, H - 20, 10); fillInk(g, '#2a2a30', 8);
  g.fillStyle = '#5a5a62'; for (let i = 0; i < 4; i++) g.fillRect(22 + i * (W - 44) / 4, 22, (W - 44) / 8, H - 44); });
const shade = (t?: string) => '#' + new THREE.Color(t ?? '#ffffff').multiplyScalar(0.72).getHexString();
const speedTex = () => card('speedlines', 512, 256, (g, W, H) => {
  const rnd = R(17); for (let i = 0; i < 9; i++) { const y = H * (0.12 + 0.76 * rnd()), x0 = W * 0.05 * rnd(), l = W * (0.45 + 0.45 * rnd()); const gr = g.createLinearGradient(x0, 0, x0 + l, 0);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0.95)'); g.strokeStyle = gr; g.lineWidth = 6 + 6 * rnd(); g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + l, y); g.stroke(); } });
export const Sepeda: React.FC<{p: V3; h: [number, number]; dist: number; speed?: number; cam: THREE.Vector3; k?: number; col?: string; ontel?: boolean; tint?: string; wobble?: number}> =
  ({p, h, dist, speed = 0, cam, k = 1, col = '#d8302a', ontel = false, tint, wobble = 0}) => {
  const yaw = yawTo(p, cam), dir = dirOf(p, h, cam), rot = -dist / (WR * k), fast = cl((speed - 2.2) / 1.5);
  return <group position={[p[0], 0, p[2]]} rotation={[0, yaw, 0]}>
    <group scale={[dir * k, k, k]} rotation={[0, 0, wobble]}>
      <Card t={frameTex(col, ontel)} k={`sepeda${col}${ontel}`} p={[(BW / 2 - BAX), BAY - BH / 2, -0.0035]} s={[BW, BH]} tint={tint} />
      {WX.map((x, i) => <group key={i} position={[x, WY, -0.012]} rotation={[0, 0, rot]}><Card t={wheelTex(ontel)} k={'roda' + ontel} s={[WR * 2.2, WR * 2.2]} tint={tint} /></group>)}
      {/* v4.6 cranks: far crank behind the far leg, near crank between the frame and the near leg; turn with the wheels */}
      {[1, 0].map((n) => { const a = crankAngle(dist, k) + n * Math.PI, z = n ? -0.0075 : -0.0012; return <group key={'cr' + n}>
        <group position={[BIKE.BB[0], BIKE.BB[1], z]} rotation={[0, 0, a]}><Card t={crankTex()} k="crank" p={[BIKE.CR / 2, 0, 0]} s={[BIKE.CR + 0.03, 0.03]} tint={n ? shade(tint) : tint} /></group>
        <Card t={pedalTex()} k="pedalbl" p={[BIKE.BB[0] + BIKE.CR * Math.cos(a), BIKE.BB[1] + BIKE.CR * Math.sin(a) - 0.002, z + 0.0004]} s={[0.07, 0.026]} tint={n ? shade(tint) : tint} />
      </group>; })}
      {fast > 0.02 && <group position={[-0.72, 0.36, -0.02]}><Card t={speedTex()} k="speedlines" s={[0.7, 0.42]} add tint={'#' + new THREE.Color('#ffffff').multiplyScalar(0.55 * fast).getHexString()} ro={3} /></group>}
    </group>
  </group>;
};

// ---------------- the striped cat ----------------
export type CatPose = 'walk' | 'run' | 'jump' | 'sit' | 'lick' | 'eat' | 'peek';
const ORANGE = '#f0983a', STRIPE = '#b8581a', WHITE = '#fbf3e4';
function catTex(pose: CatPose, ph: number, blink: boolean) {
  return card(`kucing:${pose}:${ph}:${blink}`, 512, 384, (g) => {
    g.lineJoin = 'round'; g.lineCap = 'round'; const lw = 8;
    const leg = (x: number, y: number, dx: number, len: number) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + len); g.lineWidth = 34; g.strokeStyle = INK; g.stroke(); g.lineWidth = 22; g.strokeStyle = ORANGE; g.stroke();
      g.beginPath(); g.ellipse(x + dx + 4, y + len, 15, 9, 0, 0, 7); fillInk(g, WHITE, 5); };
    const head = (hx: number, hy: number, o: {wide?: boolean; closed?: boolean; mouth?: boolean; earsBack?: boolean; down?: boolean}) => {
      // ears
      for (const s of [-1, 1]) { g.beginPath(); const ex = hx + s * 32 + (o.earsBack ? -14 : 0), ey = hy - 30; g.moveTo(ex - 20, ey + 10); g.lineTo(ex + (o.earsBack ? -26 : 0) + s * 4, ey - (o.earsBack ? 28 : 44)); g.lineTo(ex + 20, ey + 8); g.closePath(); fillInk(g, ORANGE, lw);
        g.beginPath(); g.moveTo(ex - 9, ey + 4); g.lineTo(ex + (o.earsBack ? -20 : 0) + s * 3, ey - (o.earsBack ? 16 : 28)); g.lineTo(ex + 9, ey + 4); g.closePath(); g.fillStyle = '#f2b0a8'; g.fill(); }
      g.beginPath(); g.ellipse(hx, hy, 58, 50, 0, 0, 7); fillInk(g, ORANGE, lw);
      for (const dx of [-14, 0, 14]) { g.beginPath(); g.moveTo(hx + dx, hy - 48); g.lineTo(hx + dx * 0.8, hy - 26); g.lineWidth = 7; g.strokeStyle = STRIPE; g.stroke(); }
      g.beginPath(); g.ellipse(hx + 22, hy + 18, 30, 22, 0, 0, 7); g.fillStyle = WHITE; g.fill();   // muzzle (faces +x)
      const ey = hy - 4;
      for (const ex of [hx + 4, hx + 38]) {
        if (o.closed || blink) { g.beginPath(); g.arc(ex, ey, 10, 0.2, Math.PI - 0.2); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
        else { const r = o.wide ? 16 : 12; g.beginPath(); g.ellipse(ex, ey, r * 0.8, r, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
          g.beginPath(); g.ellipse(ex + 3, ey, o.wide ? 4 : 5, o.wide ? 6 : 9, 0, 0, 7); g.fillStyle = INK; g.fill(); } }
      g.beginPath(); g.moveTo(hx + 34, hy + 10); g.lineTo(hx + 46, hy + 10); g.lineTo(hx + 40, hy + 18); g.closePath(); g.fillStyle = '#e87a8a'; g.fill();
      if (o.mouth) { g.beginPath(); g.ellipse(hx + 38, hy + 32, 10, 12, 0, 0, 7); fillInk(g, '#8a1a2a', 4); }
      else { g.beginPath(); g.moveTo(hx + 40, hy + 18); g.quadraticCurveTo(hx + 32, hy + 28, hx + 26, hy + 24); g.moveTo(hx + 40, hy + 18); g.quadraticCurveTo(hx + 48, hy + 28, hx + 54, hy + 24); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
      for (const [y, a] of [[14, -0.12], [22, 0.06]] as [number, number][]) { g.beginPath(); g.moveTo(hx + 56, hy + y); g.lineTo(hx + 96, hy + y + a * 60); g.moveTo(hx + 18, hy + y); g.lineTo(hx - 14, hy + y + a * 50); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
    };
    const stripes = (cx: number, cy: number, rx: number, ry: number, rot: number) => { g.save(); g.translate(cx, cy); g.rotate(rot); g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.clip();
      for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * rx * 0.28 - 8, -ry - 4); g.quadraticCurveTo(i * rx * 0.28 + 6, -ry * 0.2, i * rx * 0.28 - 4, ry * 0.2); g.lineWidth = 12; g.strokeStyle = STRIPE; g.stroke(); }
      g.beginPath(); g.ellipse(0, ry * 0.6, rx * 0.8, ry * 0.45, 0, 0, 7); g.fillStyle = WHITE; g.fill(); g.restore(); };
    const tail = (pts: number[], puff = false) => { g.beginPath(); g.moveTo(pts[0], pts[1]); g.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); g.lineWidth = puff ? 44 : 30; g.strokeStyle = INK; g.stroke(); g.lineWidth = puff ? 30 : 18; g.strokeStyle = ORANGE; g.stroke();
      g.beginPath(); g.arc(pts[6], pts[7], puff ? 12 : 8, 0, 7); g.fillStyle = STRIPE; g.fill(); };
    const ground = 366;
    if (pose === 'walk' || pose === 'run') {
      const run = pose === 'run', s = Math.sin(ph * Math.PI / 2), c = Math.cos(ph * Math.PI / 2);
      tail(run ? [150, 230, 90, 210, 50, 200, 20, 190] : [150, 220, 100, 200, 80, 120, 110, 90]);
      const by = run ? 250 : 240;
      if (run) { leg(330, by + 10, 40 + 30 * s, 90); leg(170, by + 10, -50 - 30 * c, 90); leg(300, by + 10, 20 - 30 * s, 100); leg(190, by + 10, -20 + 30 * c, 100); }
      else { leg(310, by, 14 * s, ground - by - 10); leg(196, by, -14 * s, ground - by - 10); leg(290, by, -14 * s, ground - by - 10); leg(214, by, 14 * s, ground - by - 10); }
      g.beginPath(); g.ellipse(250, by, run ? 125 : 110, 56, run ? 0.05 : 0, 0, 7); fillInk(g, ORANGE, lw); stripes(250, by, run ? 125 : 110, 56, 0);
      g.beginPath(); g.ellipse(250, by, run ? 125 : 110, 56, 0, 0, 7); ink(g, lw);
      head(run ? 380 : 360, run ? 205 : 178, {earsBack: run, wide: run});
    } else if (pose === 'jump') {
      // startled: back arched, fur up, tail puffed straight up, legs splayed, mouth open
      tail([150, 200, 130, 140, 120, 80, 126, 30], true);
      leg(320, 250, 30, 80); leg(180, 250, -30, 80); leg(300, 250, 10, 90); leg(200, 250, -10, 90);
      g.beginPath(); g.moveTo(140, 260); g.quadraticCurveTo(250, 80, 360, 250); g.closePath(); fillInk(g, ORANGE, lw);
      g.save(); g.beginPath(); g.moveTo(140, 260); g.quadraticCurveTo(250, 80, 360, 250); g.closePath(); g.clip(); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(170 + i * 36, 120); g.lineTo(160 + i * 36, 260); g.lineWidth = 12; g.strokeStyle = STRIPE; g.stroke(); } g.restore();
      for (let i = 0; i < 12; i++) { const u = i / 11, x = 150 + u * 200, y = 260 - Math.sin(u * Math.PI) * 168; g.beginPath(); g.moveTo(x - 8, y + 4); g.lineTo(x + Math.cos(u * Math.PI) * -6, y - 22); g.lineTo(x + 8, y + 4); g.closePath(); fillInk(g, ORANGE, 5); }
      head(390, 200, {wide: true, mouth: true, earsBack: true});
    } else if (pose === 'sit' || pose === 'lick') {
      tail([210, 350, 300, 372, 360, 360, 380, 330]);
      g.beginPath(); g.ellipse(240, 280, 78, 92, -0.1, 0, 7); fillInk(g, ORANGE, lw); stripes(240, 280, 78, 92, -0.1); g.beginPath(); g.ellipse(240, 280, 78, 92, -0.1, 0, 7); ink(g, lw);
      g.beginPath(); g.ellipse(276, 350, 22, 14, 0, 0, 7); fillInk(g, WHITE, 5); g.beginPath(); g.ellipse(232, 356, 22, 12, 0, 0, 7); fillInk(g, WHITE, 5);
      if (pose === 'lick') { g.beginPath(); g.moveTo(286, 270); g.quadraticCurveTo(330, 230, 318, 186); g.lineWidth = 32; g.strokeStyle = INK; g.stroke(); g.lineWidth = 20; g.strokeStyle = ORANGE; g.stroke(); g.beginPath(); g.ellipse(320, 182, 16, 12, 0, 0, 7); fillInk(g, WHITE, 5); }
      head(272, 158, {closed: pose === 'lick'});
      if (pose === 'lick') { g.beginPath(); g.ellipse(304, 188, 7, 9, 0, 0, 7); g.fillStyle = '#e8607a'; g.fill(); }
    } else if (pose === 'eat') {
      tail([150, 270, 100, 250, 80, 180, 104, 150]);
      leg(300, 280, 8, 76); leg(200, 280, -6, 76); leg(286, 280, -6, 76); leg(214, 280, 6, 76);
      g.beginPath(); g.ellipse(240, 280, 108, 52, 0.12, 0, 7); fillInk(g, ORANGE, lw); stripes(240, 280, 108, 52, 0.12); g.beginPath(); g.ellipse(240, 280, 108, 52, 0.12, 0, 7); ink(g, lw);
      head(360 + (ph % 2) * 4, 296 + (ph % 2) * 6, {closed: true});
    } else {   // peek: head and two front paws over the leaves
      for (const x of [214, 300]) { g.beginPath(); g.ellipse(x, 318, 26, 18, 0, 0, 7); fillInk(g, ORANGE, 6); g.beginPath(); g.ellipse(x, 326, 18, 10, 0, 0, 7); g.fillStyle = WHITE; g.fill(); }
      head(256, 256, {});
    }
  });
}
export const Kucing: React.FC<{p: V3; pose: CatPose; f: number; cam: THREE.Vector3; h?: [number, number]; dir?: number; y?: number; s?: number; tint?: string; spin?: number}> =
  ({p, pose, f, cam, h, dir, y = 0, s = 0.56, tint, spin = 0}) => {
  const d = dir ?? (h ? dirOf(p, h, cam) : 1), ph = pose === 'walk' ? Math.floor(f / 4) % 4 : pose === 'run' ? Math.floor(f / 2) % 4 : pose === 'eat' ? Math.floor(f / 5) % 2 : 0;
  const blink = (pose === 'sit' || pose === 'peek') && f % 83 < 3, hh = s * 0.75;
  return <group position={[p[0], p[1] + y, p[2]]} rotation={[0, yawTo(p, cam), 0]}>
    {y < 0.05 && pose !== 'peek' && <mesh geometry={SPH} material={shadowM} position={[0, 0.004, 0]} scale={[s * 0.42, 0.002, s * 0.18]} />}
    <group scale={[d, 1, 1]} rotation={[0, 0, spin]}><Card t={catTex(pose, ph, blink)} k={`kucing${pose}${ph}${blink}`} p={[0, hh / 2 - s * 0.034, 0.02]} s={[s, hh]} tint={tint} /></group>
  </group>;
};
const shadowM = new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.22, depthWrite: false});

// ---------------- the bushes, the bench ----------------
const MAT = () => ({col: lookToon({vertexColors: true})});
export const Semak: React.FC<{shake?: number}> = ({shake = 0}) => {
  const list = useMemo(() => {
    const b = new Build(), rnd = R(91), [x, , z] = SEMAK, r = SEMAK_R;
    for (let i = 0; i < 11; i++) { const a = rnd() * Math.PI * 2, d = rnd() * r * 1.1, s = 0.32 + rnd() * 0.22;
      b.add('col', SPH, ['#3f7a38', '#4f8a3e', '#356a30', '#5a9a44'][i % 4], [x + Math.cos(a) * d * 1.3, 0.3 + rnd() * 0.32, z + Math.sin(a) * d * 0.45 + 0.05], [s * 1.2, s, s]); }
    for (let i = 0; i < 7; i++) { const a = rnd() * Math.PI * 2; b.add('col', SPH, i % 2 ? '#f2d23a' : '#f4f0e6', [x + Math.cos(a) * r * 1.1, 0.4 + rnd() * 0.35, z - 0.34 + rnd() * 0.1], [0.04, 0.04, 0.04]); }
    return meshes(b, MAT());
  }, []);
  return <group position={[SEMAK[0], 0, SEMAK[2]]} rotation={[0, 0, 0.03 * shake]}><group position={[-SEMAK[0], 0, -SEMAK[2]]}><Prims list={list} /></group></group>;   // shakes about its own base
};
export const Bangku: React.FC = () => {
  const list = useMemo(() => {
    const b = new Build(), {x0, x1, z, d, h} = BENCH, cx = (x0 + x1) / 2;
    b.box('col', '#a87444', [cx, h - 0.025, z], [x1 - x0, 0.05, d]);
    for (const x of [x0 + 0.08, x1 - 0.08]) for (const dz of [-d / 2 + 0.05, d / 2 - 0.05]) b.box('col', '#7a5030', [x, (h - 0.05) / 2, z + dz], [0.05, h - 0.05, 0.05]);
    // a glass of kopi on the bench, by the far end
    b.add('col', CYL, '#e8e4dc', [x1 - 0.18, h + 0.05, z], [0.035, 0.1, 0.035]); b.add('col', CYL, '#3a2414', [x1 - 0.18, h + 0.088, z], [0.031, 0.01, 0.031]);
    return meshes(b, MAT());
  }, []);
  return <Prims list={list} />;
};

// ---------------- small story props ----------------
const sandalT = () => card('sandalputus', 256, 128, (g) => {
  g.beginPath(); g.ellipse(128, 70, 104, 40, 0, 0, 7); fillInk(g, '#c8432a', 7); g.beginPath(); g.ellipse(128, 66, 90, 30, 0, 0, 7); g.fillStyle = '#e86a4a'; g.fill();
  g.beginPath(); g.moveTo(96, 64); g.quadraticCurveTo(110, 30, 150, 22); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#2a7ac8'; g.stroke();
  g.beginPath(); g.moveTo(170, 60); g.quadraticCurveTo(178, 40, 196, 30); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#2a7ac8'; g.stroke();
  for (const [x, y] of [[152, 18], [198, 26]]) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.lineTo(x + Math.cos(a) * (i % 2 ? 4 : 10), y + Math.sin(a) * (i % 2 ? 4 : 10)); } g.closePath(); g.fillStyle = '#f2d23a'; g.fill(); } });
export const SandalPutus: React.FC<{p: V3; cam: THREE.Vector3; k: number}> = ({p, cam, k}) => k <= 0 ? null :
  <group position={[p[0], 0.05, p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={sandalT()} k="sandalputus" s={[0.2, 0.1]} p={[0, 0, 0]} rz={-0.08 + 0.3 * (1 - sm(k))} /></group>;

const kiteT = () => card('layangan', 256, 320, (g, W, H) => {
  g.beginPath(); g.moveTo(W / 2, 10); g.lineTo(W - 20, H * 0.42); g.lineTo(W / 2, H - 70); g.lineTo(20, H * 0.42); g.closePath(); fillInk(g, '#e8303a', 8);
  g.beginPath(); g.moveTo(W / 2, 10); g.lineTo(W / 2, H - 70); g.moveTo(20, H * 0.42); g.lineTo(W - 20, H * 0.42); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(W / 2, 10); g.lineTo(W - 20, H * 0.42); g.lineTo(W / 2, H * 0.42); g.closePath(); g.fillStyle = '#f4f0e6'; g.fill();
  g.beginPath(); g.moveTo(W / 2, H - 70); g.quadraticCurveTo(W / 2 + 30, H - 40, W / 2 - 10, H - 6); g.lineWidth = 8; g.strokeStyle = '#f2d23a'; g.stroke(); });
const strM = new THREE.LineBasicMaterial({color: '#f4f0e6'});
export const Layangan: React.FC<{p: V3; hand: V3 | null; cam: THREE.Vector3; f: number}> = ({p, hand, cam, f}) => {
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  if (hand) { const a = new THREE.Vector3(...p).add(new THREE.Vector3(0, -0.12, 0)), b = new THREE.Vector3(...hand), m = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, -0.15, 0));
    geo.setFromPoints(new THREE.QuadraticBezierCurve3(a, m, b).getPoints(24)); }
  return <group>
    <group position={p} rotation={[0, yawTo(p, cam), 0]}><Card t={kiteT()} k="layangan" s={[0.36, 0.45]} rz={0.35 + 0.05 * Math.sin(f * 0.2)} /></group>
    {hand && <primitive object={new THREE.Line(geo, strM)} />}
  </group>;
};

const splashT = () => card('splash', 256, 256, (g, W) => {
  for (let i = 0; i < 9; i++) { const a = -0.3 + i * 0.25, x = W / 2 + Math.cos(a) * W * 0.3, y = W * 0.6 + Math.sin(a) * W * 0.25; g.beginPath(); g.ellipse(x, y, 12, 18, a, 0, 7); fillInk(g, '#c8742a', 4); }
  g.beginPath(); g.ellipse(W / 2, W * 0.55, W * 0.22, W * 0.12, 0.3, 0, 7); fillInk(g, '#c8742a', 6);
  for (const [x, y] of [[90, 70], [170, 60], [130, 40]]) { g.beginPath(); g.rect(x, y, 22, 20); g.fillStyle = 'rgba(240,250,255,.9)'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); } });
const nodaT = () => card('noda', 256, 256, (g, W) => {
  g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = W * (i % 2 ? 0.26 : 0.34); g.lineTo(W / 2 + Math.cos(a) * r, W * 0.42 + Math.sin(a) * r * 0.8); } g.closePath(); g.fillStyle = 'rgba(120,70,20,.8)'; g.fill();
  for (const x of [90, 140, 175]) { g.beginPath(); g.moveTo(x, W * 0.6); g.lineTo(x, W * 0.85); g.lineWidth = 12; g.strokeStyle = 'rgba(120,70,20,.8)'; g.stroke(); g.beginPath(); g.arc(x, W * 0.87, 9, 0, 7); g.fillStyle = 'rgba(120,70,20,.8)'; g.fill(); } });
const puddleM = lookToon({color: '#c8742a', transparent: true, opacity: 0.85});
const cupT = () => card('cupjatuh', 256, 160, (g) => { g.save(); g.translate(128, 90); g.rotate(Math.PI / 2 - 0.1); g.beginPath(); g.moveTo(-36, -46); g.lineTo(36, -46); g.lineTo(28, 56); g.lineTo(-28, 56); g.closePath(); fillInk(g, 'rgba(230,240,245,.95)', 6);
  g.beginPath(); g.ellipse(0, -46, 38, 9, 0, 0, 7); fillInk(g, '#e8f0f4', 5); g.restore(); });
/** k: 0..1 the spill (splash flies from the cup to the lap); stain after; the cup + puddle on the ground after */
export const TehTumpah: React.FC<{hip: V3; foot: V3; k: number; cam: THREE.Vector3; stain: boolean}> = ({hip, foot, k, cam, stain}) => {
  const yaw = yawTo(hip, cam), fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(0.06);
  return <group>
    {k > 0 && k < 1 && <group position={[hip[0] + fwd.x, hip[1] + 0.12 * (1 - k), hip[2] + fwd.z]} rotation={[0, yaw, 0]}><Card t={splashT()} k="splash" s={[0.22 + 0.12 * k, 0.22 + 0.12 * k]} ro={5} /></group>}
    {stain && <group position={[hip[0] + fwd.x, hip[1] - 0.03, hip[2] + fwd.z]} rotation={[0, yaw, 0]}><Card t={nodaT()} k="noda" s={[0.16, 0.16]} ro={5} /></group>}
    {k >= 0.5 && <>
      <mesh geometry={SPH} material={puddleM} position={[foot[0] + 0.16, 0.004, foot[2] + 0.12]} scale={[0.22 * sm((k - 0.5) * 2 + 0.2), 0.003, 0.13 * sm((k - 0.5) * 2 + 0.2)]} />
      <group position={[foot[0] + 0.24, 0.04, foot[2] + 0.16]} rotation={[0, yaw, 0]}><Card t={cupT()} k="cupjatuh" s={[0.12, 0.075]} /></group></>}
  </group>;
};

const cloudT = () => card('awanhitam', 512, 320, (g, W) => {
  for (let i = 0; i < 8; i++) { const x = 60 + i * 56, y = 110 + Math.sin(i * 1.7) * 30; g.beginPath(); g.moveTo(x, 210); g.lineTo(x - 24, 300); g.lineWidth = 6; g.strokeStyle = 'rgba(140,170,220,.9)'; g.stroke(); }
  g.beginPath(); for (const [x, y, r] of [[130, 150, 70], [220, 110, 90], [320, 130, 80], [400, 160, 60], [260, 180, 70]] as [number, number, number][]) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
  g.fillStyle = '#4a4f58'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#4a4f58'; g.fill();
  g.beginPath(); g.moveTo(260, 200); g.lineTo(230, 260); g.lineTo(262, 256); g.lineTo(236, 316); g.lineTo(300, 240); g.lineTo(268, 244); g.lineTo(292, 200); g.closePath(); fillInk(g, '#f2d23a', 6); });
export const Awan: React.FC<{p: V3; k: number; cam: THREE.Vector3; f: number}> = ({p, k, cam, f}) => k <= 0 ? null :
  <group position={[p[0], p[1] + 0.03 * Math.sin(f * 0.3), p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={cloudT()} k="awanhitam" s={[0.9 * sm(k), 0.56 * sm(k)]} ro={4} /></group>;

const ikanT = () => card('ikanlantai', 256, 128, (g) => { g.beginPath(); g.moveTo(40, 64); g.quadraticCurveTo(120, 20, 200, 60); g.lineTo(240, 36); g.lineTo(236, 92); g.lineTo(200, 68); g.quadraticCurveTo(120, 108, 40, 64); g.closePath(); fillInk(g, '#c8b080', 7);
  g.beginPath(); g.arc(64, 58, 6, 0, 7); g.fillStyle = INK; g.fill(); for (const x of [100, 130, 160]) { g.beginPath(); g.moveTo(x, 44); g.lineTo(x + 6, 80); g.lineWidth = 4; g.strokeStyle = 'rgba(90,60,30,.6)'; g.stroke(); } });
export const IkanAsin: React.FC<{p: V3; cam: THREE.Vector3; k?: number}> = ({p, cam, k = 1}) => k <= 0 ? null :
  <group position={[p[0], 0.03, p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={ikanT()} k="ikanlantai" s={[0.16 * k, 0.08 * k]} /></group>;

/** hearts over the cat when it eats */
const heartT = () => card('hati', 128, 128, (g, W) => { g.beginPath(); g.moveTo(W / 2, W * 0.85); g.bezierCurveTo(W * 0.05, W * 0.5, W * 0.15, W * 0.1, W / 2, W * 0.32); g.bezierCurveTo(W * 0.85, W * 0.1, W * 0.95, W * 0.5, W / 2, W * 0.85); fillInk(g, '#e8405a', 6); });
export const Hati: React.FC<{p: V3; k: number; cam: THREE.Vector3}> = ({p, k, cam}) => k <= 0 || k >= 1 ? null :
  <group position={[p[0], p[1] + 0.25 * k, p[2]]} rotation={[0, yawTo(p, cam), 0]}><Card t={heartT()} k="hati" s={[0.09 * (1 - k * 0.3), 0.09 * (1 - k * 0.3)]} ro={4} /></group>;

export const ThumbTitle: React.FC<{width: number; height: number}> = ({width, height}) => {
  const k = width / 1080, st = (c: string, w: number) => ({WebkitTextStroke: `${w * k}px ${c}`, paintOrder: 'stroke fill' as const});
  return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.06, textAlign: 'center', fontFamily: FONT, lineHeight: 0.98}}>
    <div style={{display: 'inline-block', background: '#d8302a', color: '#fff', fontSize: 46 * k, padding: `${10 * k}px ${26 * k}px`, borderRadius: 10 * k, border: `${5 * k}px solid #241726`, transform: 'rotate(-3deg)', marginBottom: 22 * k}}>KATA ORANG TUA DULU...</div>
    <div style={{fontSize: 92 * k, color: '#ffffff', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 22)}}>JANGAN MENABRAK</div>
    <div style={{fontSize: 118 * k, color: '#ffb23a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>KUCING,</div>
    <div style={{fontSize: 96 * k, color: '#ff6a3a', textShadow: `0 ${10 * k}px 0 rgba(0,0,0,.55)`, ...st('#241726', 24)}}>NANTI CELAKA!</div>
  </div>;
};
