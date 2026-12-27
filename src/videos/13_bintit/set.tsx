// SET - "Jangan Mengintip Orang Mandi": Tono's house (origin) with the bathroom door, the steam and the padasan stream; the puskesmas
// room (x 40); the kampung (engine kit) with the ring of marbles for the flashback; germs and comic bursts.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung, KAMPUNG_OPT} from '../../engine/kits/kampung/kampung';
import {Burst, Puffs} from '../04_gerhana/gerhanaKit';
import {shotAt, T, type Stage} from './stage';
import {Rumah, Steam, Stream, Puskesmas, Kelereng, Kuman, ThumbTitle} from './bintitKit';
import {RING} from './bintitData';
KAMPUNG_OPT.fenceGaps.push([17.4, 21.6]);   // an opening in the lane fence: the marbles yard in front of the yellow-green house
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bintit/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, sh = shotAt(f).name, t = f / 30;
  return (<>
    {sh === 'puskesmas' ? <Puskesmas /> : sh === 'kelereng' ? <><Kampung tod={'golden'} mood={0} /><Kelereng shot={x.shot} />
      <Puffs p={[RING[0] + 0.45, 0.05, RING[2] - 0.15]} k={(t - T.tanah) / 0.9} n={6} r={0.12} seed={5} /></>
      : <><Rumah tod={x.tod} door={x.door} /><Steam on={x.steam} f={f} cam={cam} /><Stream on={x.stream} /></>}
    {x.kuman && <Kuman p={x.kuman.p} k={x.kuman.k} r={x.kuman.r} f={f} cam={cam} />}
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={0.4} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
