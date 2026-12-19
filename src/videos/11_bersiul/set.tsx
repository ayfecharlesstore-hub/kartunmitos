// SET - "Jangan Bersiul Malam-Malam": the kampung kit at night, the pos ronda with two kentongan, the banana clump behind it,
// Doni's spilled kacang rebus, comic bursts; the thumbnail title over frame 0.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung, KAMPUNG_OPT} from '../../engine/kits/kampung/kampung';
import {Burst} from '../04_gerhana/gerhanaKit';
import {MOOD} from './look';
import type {Stage} from './stage';
import {PosRonda2, Pisang, Spill, ThumbTitle} from './bersiulKit';
import {RONDA} from './bersiulData';
KAMPUNG_OPT.fenceGaps = [[-16.9, -8.6]];   // the pos ronda and the banana clump open to the lane
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bersiul/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx;
  return (<>
    <Kampung tod={'day'} mood={MOOD(f)} />
    <PosRonda2 fx={x} />
    <Pisang f={f} shake={x.shake} />
    <Spill k={x.spill} />
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={x.burst.s} cam={cam} />}
    {/* warm practicals: the pos ronda bulb, Bu Narti's porch */}
    <pointLight position={[RONDA.x, 2.0, RONDA.z + 0.4]} intensity={5} distance={6} decay={1.5} color={'#ffcf8a'} />
    <pointLight position={[-8.3, 2.3, 1.1]} intensity={2.5} distance={4} decay={1.5} color={'#ffcf8a'} />
    {/* porch lights across the lane come on when the kentongan wakes the neighbours */}
    <pointLight position={[-10.4, 2.3, 10.9]} intensity={5 * x.porchA} distance={5} decay={1.5} color={'#ffd9a0'} />
    <pointLight position={[-4.2, 2.3, 10.9]} intensity={5 * x.porchB} distance={5} decay={1.5} color={'#ffd9a0'} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
