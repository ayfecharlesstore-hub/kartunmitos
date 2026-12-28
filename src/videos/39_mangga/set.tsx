// SET - "Jangan Mengambil Buah di Kebun Orang": the kampung yard (27_mandi, re-used), the mango garden and this story's props (kit), the sky (28_jendela), word cards (30_terasi), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Langit2} from '../28_jendela/jendelaKit';
import {Kampung} from '../27_mandi/mandiKit';
import {Kata} from '../30_terasi/terasiKit';
import {Kilau} from '../20_kuku/kukuKit';
import {catKampung} from './data';
import {Kebun, Buah5, Mangga, Biji, Keranjang, Gas, Bau, Balon, Angka, ThumbTitle} from './kit';
LOOK_PREM.ao.strength = 0.5; catKampung();
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'mangga/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, kind = sh === 'akhir' ? 'matang' : 'mentah';
  return <>
    <Langit2 a={sh === 'sore' || sh === 'dadang' ? 'senja' : 'pagi'} f={f} cam={cam} />
    <Kampung /><Kebun f={f} cam={cam} kind={kind} /><Buah5 ada={x.ada} kind={kind} f={f} cam={cam} />
    {x.keranjang && <Keranjang p={x.keranjang} s={sh === 'akhir' ? 0.46 : 0.56} cam={cam} />}{x.mangga.map((q, i) => <Mangga key={'m' + i} {...q} cam={cam} />)}{x.biji.map((q, i) => <Biji key={'j' + i} {...q} cam={cam} />)}
    {x.gas.map((q, i) => <Gas key={'g' + i} {...q} cam={cam} />)}{x.bau.map((q, i) => <Bau key={'b' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.angka.map((q, i) => <Angka key={'a' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}{x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
