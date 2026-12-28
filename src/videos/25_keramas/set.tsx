// SET - "Jangan Keramas Saat Jumat Kliwon": the Balinese yard and its props (keramasKit), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Kilau} from '../20_kuku/kukuKit';
import {SAPU_B} from './keramasData';
import {Langit, Halaman, Kalender, Barang, Baskom, SapuLantai, SapuBerdiri, Taruh, Tumpuk, Guyur, BusaJatuh, Helai, Debu, Nada, Gelembung, Bunga, Genang, Balon, ThumbTitle} from './keramasKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'keramas/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, t = f / 30;
  return <>
    <Langit kind={sh === 'akhir' || sh === 'thumb' ? 'pagi' : sh === 'bale' ? 'senja' : 'sore'} f={f} cam={cam} /><Halaman />
    {x.kal && <Kalender />}{sh === 'thumb' && <Kalender p={[-0.715, 0.5, 1.14]} s={0.38} rz={-0.06} />}<Barang sampo={x.sampoR} baskom={x.baskomR} cam={cam} />
    {x.baskom && <Baskom p={x.baskom.p} busa={x.baskom.busa} cam={cam} />}{x.sapu >= 0 && !x.sapuB && <SapuLantai busa={x.sapu} cam={cam} />}
    {x.sapuB && <><Baskom p={SAPU_B} busa={0.7 * x.sapuB.k} cam={cam} s={0.9} /><SapuBerdiri p={SAPU_B} k={x.sapuB.k} goyang={x.sapuB.goyang} f={f} cam={cam} /></>}
    {x.taruh.map((q, i) => <Taruh key={'t' + i} name={q.name} p={q.p} s={q.s} dy={q.dy} cam={cam} />)}{x.genang && <Genang {...x.genang} />}{x.tumpuk.map((q, i) => <Tumpuk key={'b' + i} {...q} cam={cam} />)}
    {x.debu.map((q, i) => <Debu key={'d' + i} {...q} cam={cam} />)}{x.helai.length > 0 && <Helai list={x.helai} t={t} hold={x.hold} cam={cam} />}
    {x.guyur && <Guyur {...x.guyur} f={f} cam={cam} />}{x.jatuh && <BusaJatuh {...x.jatuh} cam={cam} />}
    {x.nada.map((q, i) => <Nada key={'n' + i} {...q} t={t} cam={cam} />)}{x.gel.map((q, i) => <Gelembung key={'g' + i} {...q} t={t} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau.map((q, i) => <Kilau key={'k' + i} p={q.p} k={q.k * 1.8} f={f} cam={cam} />)}{x.bunga && <Bunga {...x.bunga} t={t} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.5}} /> : null;
};
