// SET - "Jangan Makan Sebelum Mandi": the Sasak kampung and the inside of the bale (mandiKit), the sky, water, suds and bubbles (25_keramas), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Kilau} from '../20_kuku/kukuKit';
import {Langit, Guyur, BusaJatuh, Gelembung, Genang} from '../25_keramas/keramasKit';
import {JAYA_S} from './mandiData';
import {Kampung, Ruang, PiringNasi, Tumpukan, PiringTerbang, Bola, Jaring, Pancuran, Tetes, KumanB, Angka, Duk, Balon, ThumbTitle} from './mandiKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'mandi/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, dalam = sh === 'rumah' || sh === 'thumb', t = f / 30;
  return <>
    {dalam ? <><Ruang /><PiringNasi nasi={x.nasi} /><Tumpukan n={x.tumpuk} goyang={x.goyang} f={f} />{x.terbang && <PiringTerbang {...x.terbang} />}</>
      : <><Langit kind={sh === 'halaman' ? 'sore' : 'pagi'} f={f} cam={cam} /><Kampung />{sh === 'sumur' && <><Pancuran f={f} cam={cam} y1={x.pancur} /><Genang p={[JAYA_S[0], 0, JAYA_S[2] + 0.05]} k={x.genang} /></>}{(sh === 'sejak' || sh === 'akhir') && <Jaring cam={cam} f={f} />}</>}
    {x.bola && <Bola {...x.bola} cam={cam} />}{x.tetes.map((q, i) => <Tetes key={'t' + i} {...q} cam={cam} />)}{x.angka.map((q, i) => <Angka key={'a' + i} {...q} cam={cam} />)}{x.duk && <Duk {...x.duk} cam={cam} />}{x.kuman && <KumanB {...x.kuman} f={f} cam={cam} />}
    {x.guyur && <Guyur {...x.guyur} f={f} cam={cam} />}{x.jatuh && <BusaJatuh {...x.jatuh} cam={cam} />}{x.gel.map((q, i) => <Gelembung key={'g' + i} {...q} t={t} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau.map((q, i) => <Kilau key={'k' + i} p={q.p} k={q.k * 1.8} f={f + i * 9} cam={cam} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
