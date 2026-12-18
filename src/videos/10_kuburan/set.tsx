// SET - "Jangan Menunjuk Kuburan, Nanti Jarinya Bengkak": the footpath past the kampung graveyard at dusk (GX -80: fence, gate, graves,
// kamboja, bamboo, 06_magrib's sunset sky) and Agus's yard (kampung kit + 07_pintu's rumah panggung + the jambu tree with the ant nest).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {RumahPanggung} from '../07_pintu/pintuKit';
import {SunsetSky} from '../06_magrib/magribKit';
import {Burst} from '../04_gerhana/gerhanaKit';
import {shotAt, type Stage} from './stage';
import {Makam, Jambu, Ants, Petal, ThumbTitle} from './kuburanKit';
import {KAMBOJA} from './kuburanData';
import {MOOD} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kuburan/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (sh: string) => (sh === 'pagi' || sh === 'pagi2' || sh === 'kilas' ? 'yard' : 'makam');
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, pl = placeOf(sh), x = st.fx, m = MOOD(f), t = f / 30;
  return (<>
    {pl === 'makam' && <><SunsetSky mood={m} /><Makam />
      {x.petal && <Petal base={[KAMBOJA[0][0] + 0.9, 2.6, KAMBOJA[0][2] + 0.8]} t={t} t0={12.0} dur={3.4} cam={cam} />}</>}
    {pl === 'yard' && <><Kampung tod={'day'} mood={m} /><RumahPanggung door={0} /><Jambu /></>}
    {x.ants && <Ants p={x.ants.p} s={x.ants.s} f={f} cam={cam} />}
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={0.45} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
