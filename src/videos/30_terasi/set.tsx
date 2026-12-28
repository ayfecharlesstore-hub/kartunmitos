// SET - "Jangan Membakar Terasi Malam Jumat": the Banjar river village by night and Galuh's kitchen (terasiKit), the sky (28_jendela).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {MOOD} from './look';
import {Langit2} from '../28_jendela/jendelaKit';
import {ANGLO, GX, LX} from './terasiData';
import {Kampung, Air, Dapur, Pintu, Luar, Api, Asap, Bau, Belang, BayangH, Jadi, Anglo, Kata, Balon, Santap, PiringK, Hati, ThumbTitle, tintN} from './terasiKit';
LOOK_PREM.ao.strength = 0.5;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'terasi/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, dalam = sh === 'malam' || sh === 'dapur' || sh === 'siang' || sh === 'thumb', malam = sh !== 'legenda' && sh !== 'siang', tn = tintN(MOOD(f) * 0.9), at = sh === 'tetangga' ? '#d6dcf6' : malam ? '#efeaf6' : '#ffffff';
  return <>
    <Langit2 a={malam ? 'malam' : 'pagi'} f={f} cam={cam} bulan={sh === 'tetangga' ? [cam.x - 1.2, cam.y + 3.1, cam.z - 7] : null} />
    {dalam ? <><Luar f={f} malam={malam} cam={cam} /><Dapur lampu={malam ? 1 : 0} /><Pintu a={x.pintu} /><Api f={f} k={x.api} bara={x.bara} terasi={x.terasi} cam={cam} />{malam && <BayangH cahaya={x.cahaya} {...x.bayang} />}{x.santap && <Santap />}</>
      : <><Kampung /><Air f={f} x={10} tint={malam ? '#5a6ab8' : '#ffffff'} /><Pintu X={0} a={x.pintu} i={0} /><Pintu X={GX} a={0.75} i={1} /><Pintu X={LX} a={0} i={2} />{sh === 'legenda' && <Anglo p={ANGLO} f={f} cam={cam} />}</>}
    {x.jadi && <Jadi {...x.jadi} cam={cam} />}{x.kucing && <Belang {...x.kucing} f={f} cam={cam} tint={malam ? tn : undefined} />}{x.piring && <PiringK p={x.piring} cam={cam} />}
    {x.asap.map((q, i) => <Asap key={'a' + i} {...q} f={f} cam={cam} tint={at} />)}{x.bau.map((q, i) => <Bau key={'b' + i} {...q} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
