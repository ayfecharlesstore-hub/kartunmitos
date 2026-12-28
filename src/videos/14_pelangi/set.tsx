// SET - "Jangan Menunjuk Pelangi": the sawah (06_magrib) behind the kampung under an after-rain sky with the rainbow, the drizzle and
// the lightning; Joko's bedroom (09_rezeki's kamar at x 80) with the blanket, the guling and the pinned hand; Joko's rumah panggung
// (07_pintu) in the kampung with the rainbow over the yard.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {Sawah} from '../06_magrib/magribKit';
import {Kamar} from '../09_rezeki/rezekiKit';
import {RumahPanggung} from '../07_pintu/pintuKit';
import {shotAt, type Stage} from './stage';
import {DaySky, Rain, Rainbow, Guling, Jepit, Petir, ThumbTitle} from './pelangiKit';
import {SAWAH_RB, TERAS_RB, BOLT, JEPIT, SPINE_X, RUN0} from './pelangiData';
import {MOOD} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'pelangi/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (sh: string) => (sh === 'kamar' || sh === 'pagi' || sh === 'tidur' || sh === 'pagi2' ? 'kamar' : sh === 'teras' || sh === 'teras2' ? 'teras' : 'sawah');
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, pl = placeOf(sh), x = st.fx, m = MOOD(f);
  if (pl === 'kamar') return <>
    <Kamar mood={m} lamp={x.lamp} />
    {sh === 'tidur' && <><Guling squeeze={x.guling} /><Jepit p={JEPIT} s={0.16} f={f} cam={cam} /></>}
  </>;
  if (pl === 'teras') return <>
    <Kampung tod={'day'} mood={0} noSky />
    <DaySky rain={0.05} c={[30, 50, 2]} sunAt={[-60, 60, 60]} />
    <RumahPanggung door={1} />
    <Rainbow c={TERAS_RB.c} theta={TERAS_RB.theta} r={TERAS_RB.r} k={x.rainbow} />
  </>;
  return <>
    <Kampung tod={'day'} mood={0} noSky />
    <DaySky rain={x.sky} />
    <Sawah />
    <Rainbow c={SAWAH_RB.c} theta={SAWAH_RB.theta} r={SAWAH_RB.r} k={x.rainbow} />
    <Rain c={[SPINE_X, 0, RUN0 + 2]} k={x.rain} f={f} />
    <Petir p={BOLT} k={x.bolt} cam={cam} />
    {x.bolt > 0.05 && <pointLight position={[BOLT[0], 25, BOLT[2] - 20]} intensity={60 * x.bolt} distance={120} decay={1} color={'#dfe6ff'} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the legend in sepia */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} />
  : shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null);
