// SET - "Kejatuhan Cicak": kelas 4 (classroom, whiteboard, desks, the yard outside) and, for the flashback, Doni's room at night
// (KX = 24, out of sight of the classroom) + the gecko + the "PLOK!" burst.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Kelas, Kamar, Cicak, ThumbTitle} from './cicakKit';
import {Burst} from '../04_gerhana/gerhanaKit';
import {DONI_HEAD} from './cicakData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'cicak/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, c = st.fx.cicak;
  return (<>
    {sh === 'semalam' ? <Kamar /> : <Kelas board={st.fx.board} />}
    {c && <Cicak c={c} />}
    {st.fx.plok > 0 && st.fx.plok < 1 && <Burst p={[DONI_HEAD[0] + 0.32, DONI_HEAD[1] + 0.35, DONI_HEAD[2] + 0.1]} k={st.fx.plok} word={'PLOK!'} s={0.55} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
