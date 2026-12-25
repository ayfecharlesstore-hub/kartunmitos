// SET - "Jangan Duduk di Depan Pintu": the kampung lane (kit, with its sky) and, at its east end, Sari's rumah panggung
// (stairs, double door, kitchen annex, yard, fence, chairs) + the little winged heart (jodoh).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import type {Stage} from './stage';
import {RumahPanggung, Heart, ThumbTitle} from './pintuKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'pintu/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const h = st.fx.heart;
  return (<>
    <Kampung tod={'day'} mood={0} />
    <RumahPanggung door={st.fx.door} chairs={st.fx.chairs} />
    {h && <Heart p={h.p} s={h.s} sq={h.sq} tilt={h.tilt} f={f} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
