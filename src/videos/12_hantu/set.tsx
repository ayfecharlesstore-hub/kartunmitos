// SET - "Kalau Ada Burung Hantu di Atap": the kampung lane (engine kit) + the pos ronda (04_gerhana) + the sawah (06_magrib), the attic
// at x 60, the owl, the rats, the torch beam and the rumah burung hantu.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {PosRonda} from '../04_gerhana/gerhanaKit';
import {Sawah} from '../06_magrib/magribKit';
import {shotAt, type Stage} from './stage';
import {MOOD} from './look';
import {Owl, Rats, Loteng, Beam, Rubuha, ThumbTitle} from './hantuKit';
import {RUBUHA_SAWAH, RUBUHA_ROOF} from './hantuData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'hantu/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, sh = shotAt(f).name, mood = MOOD(f);
  return (<>
    {sh === 'loteng' ? <Loteng moon /> : <><Kampung tod={x.night ? 'golden' : 'day'} mood={mood} /><PosRonda hit={0} on={false} />{sh === 'sawah' && <Sawah />}</>}
    {x.rubuha === 'sawah' && <Rubuha p={RUBUHA_SAWAH} pole={4.1} />}
    {x.rubuha === 'roof' && <Rubuha p={RUBUHA_ROOF} pole={0.0} />}
    {x.owl && <Owl o={x.owl} f={f} cam={cam} />}
    <Rats list={x.rats} f={f} cam={cam} />
    {x.beam && <Beam from={x.beam.from} to={x.beam.to} on={x.beam.on} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
