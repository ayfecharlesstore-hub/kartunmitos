// SET - "Jangan Duduk di Atas Bantal": the ruang tamu (origin) with the TV, the bantal, the remote, the bentol card and comic bursts;
// Udin's bedroom at night (09_rezeki's kamar at x 80 + its blanket).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Burst} from '../04_gerhana/gerhanaKit';
import {Kamar, Blanket} from '../09_rezeki/rezekiKit';
import {shotAt, type Stage} from './stage';
import {RuangTamu, Bantal, Remote, Bentol, ThumbTitle} from './bantalKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bantal/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, sh = shotAt(f).name;
  return (<>
    {sh === 'malam' ? <><Kamar mood={1} lamp={false} /><Blanket over={x.blanket.over} chin={x.blanket.chin} mood={1} /></>
      : <RuangTamu tod={x.tod === 'malam' ? 'akhir' : x.tod} tv={x.tv} f={f} lamp={x.lamp} />}
    {x.bantal && <Bantal p={x.bantal.p} squash={x.bantal.squash} ry={x.bantal.ry} />}
    {x.remote && <Remote p={x.remote.p} ry={x.remote.ry} rx={x.remote.rx} />}
    <Bentol p={x.bentolP} k={x.bentol} cam={cam} />
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={0.45} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
