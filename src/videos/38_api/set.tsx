// SET - "Jangan Main Api Malam Hari": the terrace by night (kit), the smoke and the word cards (30_terasi).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {lampuAt} from './look';
import {Langit2} from '../28_jendela/jendelaKit';
import {Kata, Asap} from '../30_terasi/terasiKit';
import {Kilau} from '../20_kuku/kukuKit';
import {ANG, RZ0, TKG} from './data';
import {Teras, Luar, Lampu, Pelita, Anglo, Nyala, Ranting, Jejak, Tikar, Bantal, Ember, Siram, Byur, Tetes, Pecik, Genang, Cahaya, Senter, Zz, Lengan, Balon, ThumbTitle} from './kit';
LOOK_PREM.ao.strength = 0.5;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'api/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, sepia = sh === 'legenda';
  return <>
    <Langit2 a="malam" f={f} cam={cam} />
    <Luar bulan={sh === 'sadar' || sh === 'nasihat' || sh === 'kilas' ? [-2.5, 2.75] : [-3.4, 2.35]} /><Teras />
    {!sepia && <Lampu on={lampuAt(f)} cam={cam} />}<Pelita f={f} cam={cam} />{x.anglo > 0 && <Anglo p={ANG} f={f} cam={cam} api={x.anglo} />}
    {x.tikar && <Tikar gosong={x.gosong} dx={sh === 'akhir' ? TKG : 0} />}{x.genang && <Genang L={x.genang.L} k={x.genang.k} />}{x.bantal.map((q, i) => <Bantal key={'n' + i} {...q} cam={cam} />)}
    {x.api.map((q, i) => <Nyala key={'a' + i} {...q} f={f} cam={cam} />)}{x.asap.map((q, i) => <Asap key={'s' + i} {...q} f={f} cam={cam} s0={0.06} o={0.5} T={96} tint="#d8d4ee" />)}
    <Jejak P={x.jejak} cam={cam} />{x.ranting && <Ranting {...x.ranting} f={f} cam={cam} />}
    {x.ember.map((q, i) => <Ember key={'e' + i} {...q} />)}{x.lengan && <Lengan p={x.lengan} cam={cam} />}{x.siram && <Siram {...x.siram} cam={cam} />}{x.byur && <Byur {...x.byur} cam={cam} />}
    {x.tetes.map((q, i) => <Tetes key={'t' + i} {...q} cam={cam} />)}{x.pecik.map((q, i) => <Pecik key={'c' + i} {...q} cam={cam} />)}
    {x.senter && <><Cahaya x={x.senter.ke[0]} y={x.senter.ke[1]} /><Senter {...x.senter} cam={cam} /></>}{x.zz.map((q, i) => <Zz key={'z' + i} p={q} f={f} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}{x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null; void RZ0;
/** the thumbnail title over frame 0; the sepia wash over the legend; the pale edge of the look back */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />; const n = shotAt(f).name;
  if (n === 'legenda') return <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} />;
  return n === 'kilas' ? <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 ${width * 0.16}px ${width * 0.055}px rgba(235,240,255,.72)`}} /> : null;
};
