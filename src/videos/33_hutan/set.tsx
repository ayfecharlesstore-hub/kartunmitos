// SET - "Jangan Memanggil Nama di Hutan": the forest path (hutanKit), sound words and hearts (30_terasi), puffs (18_sapu), sparkles (20_kuku), stars (32_monyet).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {MOOD} from './look';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Kepul} from '../18_sapu/sapuKit';
import {Kilau} from '../20_kuku/kukuKit';
import {Bintang} from '../32_monyet/monyetKit';
import {Hutan, Rimbun, Semak, RumpunRotan, Tarikan, DaunJatuh, Beo, Mata, Bayang, Setan, Kupu, Jangka, Jaring, Balon, ThumbTitle, tintH} from './hutanKit';
LOOK_PREM.ao.strength = 0.5;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'hutan/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, m = MOOD(f), tn = sh === 'sore' ? '#fff2d8' : tintH(m * 1.3);
  return <>
    <Hutan cam={cam} suasana={sh === 'sore' ? 'sore' : 'hutan'} gelap={Math.max(0, (m - 0.24) * 2.4)} />
    <RumpunRotan f={f} cam={cam} goyang={x.rotan ? 1 : 0} tint={tn} />{x.rotan && <Tarikan {...x.rotan} cam={cam} tint={tn} />}
    <Semak goyang={x.semak} f={f} cam={cam} tint={tn} /><Rimbun goyang={x.rimbun} f={f} cam={cam} tint={tn} />
    {x.bayang && <Bayang {...x.bayang} f={f} cam={cam} />}{x.setan && <Setan {...x.setan} cam={cam} />}{x.beo && <Beo {...x.beo} cam={cam} />}{x.mata && <Mata {...x.mata} f={f} cam={cam} />}
    {x.kupu && <Kupu p={x.kupu} f={f} cam={cam} />}{x.daun && <DaunJatuh {...x.daun} f={f} cam={cam} />}{x.jangka && <Jangka {...x.jangka} cam={cam} />}{x.jaring && <Jaring {...x.jaring} cam={cam} tint={tn} />}
    {x.kepul.map((q, i) => <Kepul key={'u' + i} {...q} cam={cam} />)}{x.bintang.map((q, i) => <Bintang key={'b' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
