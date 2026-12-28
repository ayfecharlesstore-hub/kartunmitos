// SET - "Jangan Duduk di Tangga Rumah": the Pangkep yard with its stilt houses (24_merah row, repainted), the stairs, the yard lamp, the goose (tanggaKit), the sky (28_jendela).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {malam} from './look';
import {Langit2} from '../28_jendela/jendelaKit';
import {Kampung} from '../24_merah/merahKit';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Kilau} from '../20_kuku/kukuKit';
import {catRumah} from './tanggaData';
import {Angsa, Halo, Lampu, Bulu, Jagung, Biji, Angin, Balon, ThumbTitle, tintN} from './tanggaKit';
LOOK_PREM.ao.strength = 0.5; catRumah();
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'tangga/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, m = malam(f), tn = sh === 'legenda' || sh === 'thumb' ? '#ffffff' : tintN(m * 0.55), pagi = sh === 'akhir' || sh === 'legenda';
  return <>
    <Langit2 a={pagi ? 'pagi' : 'senja'} b={pagi ? undefined : 'malam'} k={pagi ? 0 : m} f={f} cam={cam} bulan={!pagi && m > 0.6 ? [cam.x + 1.5, cam.y + 3.1, cam.z - 7] : null} />
    <Kampung />{sh !== 'thumb' && <Lampu on={x.lampu} f={f} cam={cam} />}
    {x.halo.map((h) => <Halo key={h.id} {...h} f={f} cam={cam} />)}{x.angsa && <Angsa {...x.angsa} tint={x.angsa.tint ?? (tn === '#ffffff' ? tn : tintN(m * 0.22))} cam={cam} />}
    {x.jagung && <Jagung {...x.jagung} cam={cam} tint={tn} />}{x.biji && <Biji {...x.biji} f={f} cam={cam} />}{x.angin && <Angin {...x.angin} f={f} cam={cam} />}{x.bulu.map((b, i) => <Bulu key={'b' + i} {...b} f={f} cam={cam} />)}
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
