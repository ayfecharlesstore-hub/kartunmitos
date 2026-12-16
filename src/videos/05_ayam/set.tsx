// SET - "Ayam": the kampung kit (night / morning) + the pos ronda (04_gerhana kit) with its new floodlight, the rooster, props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung, KampungProps, KAMPUNG_OPT} from '../../engine/kits/kampung/kampung';
import {MOOD} from './look';
import type {Stage} from './stage';
import {PosRonda} from '../04_gerhana/gerhanaKit';
import {Ayam, Floodlight, SwitchBox, AyamProps} from './ayamKit';
import {RONDA} from './ayamData';
KAMPUNG_OPT.fenceGaps = [[-14.4, -10.2], [-9.9, -5.6]];   // pos ronda + Bu Narti's yard (stall, clothesline) open to the lane
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ayam/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => {
  const fx = st.fx, night = MOOD(f) > 0.5;
  return (<>
    <Kampung tod={tod} mood={MOOD(f)} /><KampungProps fx={fx} f={f} />
    <PosRonda hit={fx.kent} on={night && fx.lamp < 0.5} />
    <Floodlight on={fx.lamp} cam={cam} />
    <SwitchBox off={fx.swOff} />
    <Ayam pose={fx.ayam} f={f} cam={cam} bob={fx.ayamBob} tint={fx.lamp > 0.5 || !night ? undefined : '#9aa6d8'} />
    <AyamProps />
    {night && <pointLight position={[RONDA.x - 4.0, 2.3, 1.1]} intensity={5} distance={6} decay={1.5} color={'#ffcf8a'} />}
    {night && <pointLight position={[-8.3, 2.3, 1.1]} intensity={6} distance={6} decay={1.5} color={'#ffcf8a'} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
