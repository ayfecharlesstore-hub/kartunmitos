// SET - "Kepiting di laci uang": the kampung kit (engine/kits/kampung) + the story props driven by stage fx.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung, KampungProps} from '../../engine/kits/kampung/kampung';
import {MOOD} from './look';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kepiting/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><Kampung tod={tod} mood={MOOD(f)} /><KampungProps fx={st.fx} f={f} /></>);
export const SetAfter: React.FC<P> = () => null;
