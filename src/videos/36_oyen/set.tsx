// SET - "Jangan Memandikan Kucing di Dalam Rumah": the middle room with the basin and Oyen (kit), the yard (24_merah row, repainted), the sky and the shutters (28_jendela).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {buka} from './look';
import {Langit2, Daun} from '../28_jendela/jendelaKit';
import {Kampung} from '../24_merah/merahKit';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Kilau} from '../20_kuku/kukuKit';
import {catRumah, JN, RZ0, HX, WT} from './data';
import {Ruang, Luar, Cahaya, Surya, Baskom, Oyen, Gunung, Tumpuk, Percik, Tetes, Pecik, Basah, Jejak, Lap, Mendung, Balon, ThumbTitle} from './kit';
LOOK_PREM.ao.strength = 0.5; catRumah();
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'oyen/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, luar = sh === 'langit' || sh === 'halaman', a = sh === 'ruang' ? buka(f) : 0;
  return <>
    <Langit2 a="pagi" f={f} cam={cam} />
    {luar ? <><Kampung />{x.surya && <Surya p={x.surya} s={3.2} f={f} cam={cam} />}</> : <><Ruang /><Luar /><Daun x0={JN.x0} x1={JN.x1} y={(JN.y0 + JN.y1) / 2} z={RZ0 - WT - 0.03} a={a} arah={-1} /><Cahaya k={a} /></>}
    {x.jejak && <Jejak {...x.jejak} />}{x.basah > 0 && <Basah k={x.basah} />}
    {x.baskom.map((q, i) => <Baskom key={'b' + i} {...q} />)}{x.oyen && <Oyen {...x.oyen} f={f} cam={cam} />}{x.gunung && <Gunung {...x.gunung} f={f} cam={cam} />}{x.tumpuk.map((q, i) => <Tumpuk key={'u' + i} {...q} cam={cam} />)}{x.lap && <Lap p={x.lap} cam={cam} />}
    {x.mendung && <Mendung {...x.mendung} f={f} cam={cam} />}{x.percik.map((q, i) => <Percik key={'r' + i} {...q} t={f / 30} cam={cam} />)}{x.tetes.map((q, i) => <Tetes key={'t' + i} {...q} cam={cam} />)}{x.pecik.map((q, i) => <Pecik key={'c' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null; void HX;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
