// SET - "Jangan Bertengkar, Nanti Jadi Monyet": the dining room (monyetKit), the legend's teras (23_ceker), the sky (28_jendela), sound words (30_terasi), puffs (18_sapu), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Langit2} from '../28_jendela/jendelaKit';
import {Teras, Angka} from '../23_ceker/cekerKit';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Kepul} from '../18_sapu/sapuKit';
import {Kilau} from '../20_kuku/kukuKit';
import {Ruang, Kebun, Piring, Pisang, Topi, Kera, Intip, Ekor, Bintang, Sentak, Balon, ThumbTitle} from './monyetKit';
LOOK_PREM.ao.strength = 0.5;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'monyet/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, sepia = sh === 'legenda';
  return <>
    <Langit2 a="pagi" f={f} cam={cam} />
    {sepia ? <Teras /> : <><Kebun /><Ruang />{x.piring && <Piring {...x.piring} cam={cam} />}</>}
    {x.intip && <Intip {...x.intip} cam={cam} />}{x.ekor && <Ekor {...x.ekor} cam={cam} />}{x.topi && <Topi {...x.topi} cam={cam} />}
    {x.kera.map((q, i) => <Kera key={'m' + i} {...q} cam={cam} />)}{x.pisang.map((q, i) => <Pisang key={'p' + i} {...q} cam={cam} />)}
    {x.sentak.map((q, i) => <Sentak key={'s' + i} {...q} cam={cam} />)}{x.kepul.map((q, i) => <Kepul key={'u' + i} {...q} cam={cam} />)}{x.bintang.map((q, i) => <Bintang key={'b' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}
    {x.angka && <Angka {...x.angka} cam={cam} />}{x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
