// SET - "Jangan Makan Sambil Jongkok": the village on the sea and the world under water (jongkokKit), the sky (28_jendela), number stickers (27_mandi), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Kilau} from '../20_kuku/kukuKit';
import {Langit2} from '../28_jendela/jendelaKit';
import {Angka} from '../27_mandi/mandiKit';
import {EMBER, GUR} from './jongkokData';
import {Kampung, Laut, Bawah, Bangku, Ember, Gerayang, PiringL, Rindu, Balon, Plop, Dingin, Semut, Pusing, Debu, Cipratan, ThumbTitle} from './jongkokKit';
/** softer contact shadows: the yellow bucket and the plate must not turn black near the floor */
LOOK_PREM.ao.strength = 0.5;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'jongkok/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx; void GUR;
  return <>
    {sh === 'laut' ? <><Bawah f={f} cam={cam} />{x.rindu && <Rindu f={f} cam={cam} kedip={f % 71 > 66} />}</> : <><Langit2 a="pagi" f={f} cam={cam} /><Kampung /><Laut f={f} x={16} />{x.bangku && <Bangku />}</>}
    {x.ember && <Ember {...x.ember} f={f} cam={cam} />}{x.julur > 0.03 && <Gerayang p={EMBER} k={x.julur} f={f} cam={cam} />}{x.piring && <PiringL {...x.piring} cam={cam} />}
    {x.angka.map((q, i) => <Angka key={'a' + i} {...q} cam={cam} />)}{x.dingin && <Dingin {...x.dingin} f={f} cam={cam} />}{x.semut && <Semut {...x.semut} f={f} cam={cam} />}{x.pusing && <Pusing {...x.pusing} f={f} cam={cam} />}{x.debu && <Debu {...x.debu} cam={cam} />}
    {x.plop && <Plop {...x.plop} cam={cam} />}{x.cipratan && <Cipratan {...x.cipratan} cam={cam} />}{x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau.map((q, i) => <Kilau key={'k' + i} p={q.p} k={q.k * 1.8} f={f + i * 9} cam={cam} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend; the blue of the sea under water */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />; const n = shotAt(f).name;
  if (n === 'laut') return <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#5fe0ff, #2a8ad8)', mixBlendMode: 'multiply', opacity: 0.34}} />;
  return n === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
