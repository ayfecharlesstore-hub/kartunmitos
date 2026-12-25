// SET - "Jangan Pakai Baju Hijau di Pantai Selatan": the beach (sky, sea, sand, bus, lifeguard tower, warung) + the big wave, the
// splash over Joko, the drips, the current arrows and the legend's green glow.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {type Stage} from './stage';
import {Pantai, BigWave, Splash, Drips, Arus, NyiGlow, ThumbTitle} from './pantaiKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'pantai/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, t = f / 30, joko = st.people.find((p) => p.who === 'joko');
  return (<>
    <Pantai t={t} mood={x.mood} cam={cam} />
    <BigWave z={x.wave.z} h={x.wave.h} foam={x.wave.foam} />
    <NyiGlow k={x.glow} t={t} />
    <Arus k={x.arus} x={0.6} />
    <Splash p={x.splashP} k={x.splash} cam={cam} />
    {x.drips && joko && <Drips p={joko.p} f={f} h={1.0} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
