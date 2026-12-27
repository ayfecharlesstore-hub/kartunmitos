// SET - "Jangan Tidur di Bawah Pohon Beringin": the alun-alun round the old beringin and the balai desa (one place for the whole story),
// the hot midday sky (the golden afternoon for the legend and the ending), the goats, the sarung tug, the goat's warm breath, the
// MBEEEK burst, the potted plant, ants and a little snake at the roots, the legend's penunggu wisp and mist.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Burst} from '../04_gerhana/gerhanaKit';
import {yawTo} from '../04_gerhana/gerhanaKit';
import {shotAt, LIE, type Stage} from './stage';
import {Alun, BalaiSign, SwayRoots, Sky, Kambing, goatMouth, SarungTarik, PotDaun, RootAnts, UlarKecil, Penunggu, Kabut, ThumbTitle} from './beringinKit';
import {LEG_PETANI, type V3} from './beringinData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'beringin/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (_sh: string) => 'alun';
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** a lying person's hip in the world (the card rolls about the feet toward its local -x) */
const hipOf = (p: V3, cam: THREE.Vector3, along = 0.3): V3 => { const y = yawTo(p, cam); return [p[0] - Math.cos(y) * along, LIE.lift + 0.02, p[2] + Math.sin(y) * along]; };
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, belang = x.goats[0];
  const jaka = st.people.find((p) => p.who === 'jaka' || p.who === 'jakasetengah');
  return <>
    <Sky kind={sh === 'legenda' || sh === 'akhir' ? 'sore' : 'siang'} cam={cam} />
    <Alun />
    <BalaiSign />
    <SwayRoots k={x.sway} f={f} />
    <PotDaun k={x.pot} />
    {x.goats.map((g, i) => <Kambing key={i} o={g} f={f} cam={cam} />)}
    {x.tug > 0 && jaka && belang && <SarungTarik a={hipOf(jaka.p, cam)} b={goatMouth(belang, cam)} w={0.16} cam={cam} />}
    {x.breath > 0 && belang && <Kabut p={[goatMouth(belang, cam)[0] + 0.12, goatMouth(belang, cam)[1] - 0.3, goatMouth(belang, cam)[2]]} k={0.12 + 0.06 * Math.sin(f * 0.4)} f={f} cam={cam} />}
    {x.burst > 0 && belang && <Burst p={sh === 'thumb' ? [belang.p[0] + 0.42, 0.66, belang.p[2] + 0.2] : [belang.p[0] + 0.25, 0.95, belang.p[2] + 0.12]} k={x.burst} word={'MBEEEK!'} s={sh === 'thumb' ? 0.3 : 0.5} cam={cam} />}
    <RootAnts k={x.ants} f={f} cam={cam} />
    <UlarKecil k={x.ular} f={f} cam={cam} />
    {x.wisp && <Penunggu p={x.wisp.p} k={x.wisp.k} f={f} cam={cam} />}
    <Kabut p={[LEG_PETANI[0] - 0.5, 0, LEG_PETANI[2]]} k={x.mist} f={f} cam={cam} />
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the legend in sepia */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} />
  : shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null);
