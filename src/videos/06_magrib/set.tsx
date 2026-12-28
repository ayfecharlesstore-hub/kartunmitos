// SET - "Pulang Sebelum Magrib": the kampung house rows (kit) seen from behind, the sawah with its musholla, the rumpun bambu,
// a sunset sky that sinks into night, the kites (with strings to the kids' hands), torches, and wewe gombel.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {LOOKS} from '../../engine/chars/charparts';
import {charPts} from '../../engine/camera/camera';
import {MOOD} from './look';
import type {Stage} from './stage';
import {SunsetSky, Sawah, BambuGate, Kite, Wewe, ThumbTitle} from './magribKit';
import type {V3} from './magribData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'magrib/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam, vel}) => {
  const fx = st.fx, mood = MOOD(f), dark = mood > 0.6;
  const who = (n: string) => st.people.findIndex((p) => p.who === n);
  const right = (p: V3) => { const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]); return [Math.cos(yaw), -Math.sin(yaw)] as [number, number]; };
  const toCam = (p: V3, d: number): V3 => { const v = new THREE.Vector3(cam.x - p[0], 0, cam.z - p[2]).normalize().multiplyScalar(d); return [p[0] + v.x, p[1], p[2] + v.z]; };
  return (<>
    <Kampung tod={'golden'} mood={mood} noSky />
    <SunsetSky mood={mood} />
    <Sawah />
    <BambuGate part={fx.gate} />
    {fx.kites.map((k) => {
      if (k.carry) { const i = who(k.carry); if (i < 0) return null; const c = st.people[i], S = LOOKS[c.who].scale ?? 1, [rx, rz] = right(c.p);
        const p = toCam([c.p[0] + rx * 0.36 * S, 0.66 * S, c.p[2] + rz * 0.36 * S], 0.12);   // tucked at his side, small, so it never hides his body
        return <Kite key={k.id} k={{p, col: k.col, col2: k.col2, s: 0.3 * S, roll: -0.5}} cam={cam} f={f} dark={dark} />; }
      let hand: V3 | undefined;
      if (k.hand) { const i = who(k.hand); if (i >= 0) { const h = charPts(st.people[i], f, cam, vel[i]).handR; hand = [h.x, h.y + 0.04, h.z]; } }
      return <Kite key={k.id} k={{p: k.p, hand, col: k.col, col2: k.col2, s: k.s, roll: k.roll}} cam={cam} f={f} dark={dark} />;
    })}
    {fx.udinKite && (() => { const i = who('anak1'); if (i < 0) return null; const c = st.people[i];
      return <Kite k={{p: toCam([c.p[0], 0.5, c.p[2]], 0.16), col: '#f2b234', col2: '#c8432a', s: 0.42, roll: 0.35}} cam={cam} f={f} dark={dark} />; })()}
    {fx.wewe && <Wewe p={fx.wewe.p} s={fx.wewe.s} pose={fx.wewe.pose} expr={fx.wewe.expr} cam={cam} f={f} talk={fx.wewe.talk} dark={fx.wewe.dark || dark} look={fx.wewe.look} />}
    {fx.torches.map((n, j) => { const i = who(n); if (i < 0) return null; const c = st.people[i], p = toCam([c.p[0], 1.7, c.p[2]], 0.25), fl = 1 + 0.15 * Math.sin(f * 0.9 + j * 2) + 0.08 * Math.sin(f * 2.3 + j);
      return <pointLight key={n} position={p} intensity={7 * fl} distance={10} decay={1.5} color={'#ffb060'} />; })}
    {dark && <directionalLight position={[-30, 40, -10]} intensity={0.35} color={'#9fb2ff'} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
