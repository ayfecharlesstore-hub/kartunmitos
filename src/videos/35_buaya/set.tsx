// SET - "Jangan Menyebut Buaya di Sungai": the river with the sampan, the log and the small water effects (kit), the yard with the bench, the sky (28_jendela).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Langit2} from '../28_jendela/jendelaKit';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Kilau} from '../20_kuku/kukuKit';
import {tegang} from './look';
import {Sungai, Sampan, Batang, Dayung, Joran, Ikan, Riak, Cipratan, Gelembung, Bayang, Buaya, Balon, Rumah, Bangku, ThumbTitle} from './kit';
LOOK_PREM.ao.strength = 0.5;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'buaya/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const airC = (f: number) => '#' + new THREE.Color('#ffffff').lerp(new THREE.Color('#9fb8cc'), Math.round(tegang(f) * 10) / 10).getHexString();
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, rmh = sh === 'rumah';
  return <>
    <Langit2 a={sh === 'akhir' ? 'senja' : 'pagi'} f={f} cam={cam} />{rmh ? <Rumah /> : <Sungai f={f} tint={sh === 'akhir' ? '#ffe2c4' : airC(f)} />}
    {x.sampan.map((s) => <Sampan key={s.x + String(s.tua)} {...s} f={f} cam={cam} />)}{x.bayang && <Bayang {...x.bayang} />}{x.batang && <Batang {...x.batang} />}{x.bangku !== null && <Bangku nama={x.bangku} cam={cam} />}
    {x.dayung && <Dayung {...x.dayung} />}{x.joran.map((q, i) => <Joran key={'j' + i} {...q} />)}{x.riak.map((q, i) => <Riak key={'r' + i} {...q} />)}{x.gel && <Gelembung {...x.gel} f={f} cam={cam} />}
    {x.buaya && <Buaya {...x.buaya} f={f} cam={cam} />}{x.cip.map((q, i) => <Cipratan key={'c' + i} {...q} cam={cam} />)}{x.ikan.map((q, i) => <Ikan key={'i' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.5}} /> : null;
};
