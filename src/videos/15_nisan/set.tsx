// SET - "Jangan Menduduki Batu Nisan": the village cemetery and the yard in front of it (one place for the whole story), the golden
// afternoon sky (the clear morning sky for the nyekar), the marbles, the ants, the scorpion and the snake, the comic scream burst, the
// legend's cold mist.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Burst} from '../04_gerhana/gerhanaKit';
import {shotAt, type Stage} from './stage';
import {Makam, Sky, Kelereng, AntTrail, AntsOn, BenchAnt, Kalajengking, Ular, Kabut, ThumbTitle} from './nisanKit';
import {LEG_PEMUDA} from './nisanData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'nisan/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (_sh: string) => 'makam';
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, a = x.ants;
  return <>
    <Sky kind={sh === 'nyekar' ? 'pagi' : 'sore'} cam={cam} />
    <Makam />
    {x.kelereng > 0 && <Kelereng shot={x.kelereng} />}
    <AntTrail k={x.trail} f={f} cam={cam} />
    {a && <AntsOn p={a.p} y0={a.y0} y1={a.y1} w={a.w} hop={a.hop} k={a.k} f={f} cam={cam} />}
    <BenchAnt u={x.benchAnt} f={f} cam={cam} />
    <Kalajengking k={x.scorp} f={f} cam={cam} />
    <Ular u={x.ular} f={f} cam={cam} />
    {a && x.burst > 0 && <Burst p={[a.p[0] + 0.42, 0.78, a.p[2] + 0.08]} k={x.burst} word={'AAAA!'} s={0.42} cam={cam} />}
    <Kabut p={[LEG_PEMUDA[0], LEG_PEMUDA[1], LEG_PEMUDA[2] + 0.05]} k={x.puffs} f={f} cam={cam} />
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the legend in sepia */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} />
  : shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null);
