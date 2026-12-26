// SET - "Jangan Memakai Baju Merah Saat Hujan": the Bugis kampung with its field, the sky, bolts, room and props (merahKit); rain and splash rings (21_payung), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Cipratan} from '../21_payung/payungKit';
import {Kilau} from '../20_kuku/kukuKit';
import {DX, RZ0, HX} from './merahData';
import {Kampung, Langit, Kilat, Petir, Hangus, Asap, Duar, Genangan, Bola, Ruang, Hanger, Vas, Balon, ThumbTitle, Hujan} from './merahKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'merah/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, inside = sh === 'dalam' || sh === 'tamu', b = st.people.find((p) => p.who === 'baso' || p.who === 'basolama'), c = b ? b.p : [HX, 0, 6];
  return <>
    {inside ? <><Ruang rain={sh === 'dalam'} fl={x.flash} /><Hanger shirt={false} rz={x.hang} /><Vas rz={x.vas} cam={cam} />{sh === 'dalam' && <Hujan id="mrjendela" c={[DX + 0.1, -0.4, RZ0 - 1.5]} sz={[6.4, 4.4, 1.2]} n={Math.round(300)} f={f} op={0.55} />}</>
      : <><Langit m={x.m} fl={x.flash} f={f} cam={cam} /><Kampung /></>}
    {!inside && x.rain > 0.03 && <><Hujan id="mrdekat" c={[c[0], 0, c[2] + 1.2]} sz={[11, 5.2, 8]} n={1300} f={f} op={0.75 * x.rain} /><Hujan id="mrkameraaaa" c={[(cam.x + c[0]) / 2, 0, (cam.z + c[2]) / 2]} sz={[4.5, 5.2, 3.5]} n={520} f={f} op={0.6 * x.rain} /><Hujan id="mrjauhhh" c={[c[0], 0, c[2] - 7]} sz={[24, 8, 8]} n={1100} f={f} op={0.5 * x.rain} /><Genangan k={sh === 'thumb' ? 0 : x.rain} /><Cipratan c={[c[0], c[2], 0.004]} sz={[11, 6]} f={f} /></>}
    {x.flash > 0.01 && <Kilat k={x.flash * (inside ? 0.5 : 1)} p={x.fp} />}
    {x.scorch.map((q, i) => <Hangus key={'h' + i} p={q.p} age={q.age} s={q.s} cam={cam} />)}{x.bolts.map((q, i) => <Petir key={'b' + i} p={q.p} k={q.k} h={q.h} hold={q.hold} bs={q.bs} lean={q.lean} f={f} cam={cam} />)}
    {x.puffs.map((q, i) => <Asap key={'p' + i} p={q.p} k={q.k} s={q.s} cam={cam} />)}{x.duar && <Duar {...x.duar} cam={cam} />}{x.bola && <Bola p={x.bola.p} rz={x.bola.rz} sq={x.bola.sq} cam={cam} />}
    {x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau && <Kilau p={x.kilau.p} k={x.kilau.k * 1.8} f={f} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.42}} /> : null;
};
