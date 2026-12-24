// SET - "Makan Harus Habis": the dapur (origin) with the table, food, plates and rice, the crying rice card, the tissues and Kak Sari's
// phone glow at night; Raka's bedroom (09_rezeki's kamar at x 80 + its blanket); the sawah (06_magrib) under a day sky with rain.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {Kamar, Blanket} from '../09_rezeki/rezekiKit';
import {Sawah} from '../06_magrib/magribKit';
import {shotAt, lampAt, type Stage} from './stage';
import {Dapur, Food, Plate, RiceFace, TissueBox, Tissues, DaySky, Rain, ThumbTitle} from './nasiKit';
import {SARI_SEAT, TANI} from './nasiData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'nasi/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, sh = shotAt(f).name, t = f / 30;
  if (sh === 'kamar') return <><Kamar mood={1} lamp={false} /><Blanket over={x.blanket.over} chin={x.blanket.chin} mood={1} /></>;
  if (sh === 'sawah') return <>
    <Kampung tod={'day'} mood={0} noSky />
    <DaySky rain={x.rain} />
    <Sawah />
    <Rain c={TANI} k={x.rain} f={f} />
  </>;
  const night = sh === 'dapur' || sh === 'dapur2', lk = night ? lampAt(t) : 1;
  return (<>
    <Dapur night={night} lampK={lk} />
    {x.tempe !== null && <Food tempe={x.tempe} />}
    {x.plates.map((p, i) => <Plate key={i} p={p.p} rice={p.rice} dir={p.dir} />)}
    {x.face && <RiceFace p={x.face.p} k={x.face.k} s={x.face.s} cam={cam} f={f} />}
    {x.tisBox && <TissueBox p={x.tisBox} />}
    {x.tissues && <Tissues p={x.tissues.p} k={x.tissues.k} cam={cam} />}
    {x.phone > 0 && night && <pointLight position={[SARI_SEAT[0] + 0.05, 1.0, SARI_SEAT[2] + 0.3]} intensity={(lk < 0.5 ? 2.2 : 0.6) * x.phone} distance={2.2} decay={1.8} color={'#c8a8ff'} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} />
  : shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null);
