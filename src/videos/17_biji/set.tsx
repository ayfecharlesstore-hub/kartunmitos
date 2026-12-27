// SET - "Jangan Menelan Biji Buah, Nanti Tumbuh di Perut": the teras and yard (origin), Tole and Rina's bedroom (KT 40) and Mbah Uti's
// bedroom (KU 60); the watermelon plate, the seed saucers, the myth's vine, leaves from the ears, the thought bubble, counting numbers.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, SAUCER_T, kidHead, TOLE_DUDUK, UTI_KURSI, type Stage} from './stage';
import {Teras, Piring, Cawan, BijiJatuh, Kamar, Selimut, Tunas, DaunTelinga, Gelembung, Angka, ThumbTitle} from './bijiKit';
import {PLATE, SAUCER, KT, KU, BED, BED2, TOLE_BED, RINA_BED, UTI_BED} from './bijiData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'biji/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (sh: string) => (sh === 'kamar' ? 'kamar' : sh === 'kamaruti' ? 'kamaruti' : 'teras');
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, pl = placeOf(sh), x = st.fx;
  const th = kidHead(TOLE_DUDUK, 0.62);
  return <>
    {pl === 'teras' && <>
      <Teras />
      <Piring p={PLATE} n={x.plate.n} r={x.plate.r} half={x.plate.half} cam={cam} />
      <Cawan p={SAUCER} n={x.saucer} />
      {sh === 'akhir' && <Cawan p={SAUCER_T} n={x.saucerT} />}
      {sh === 'akhir' && <BijiJatuh a={[TOLE_DUDUK[0] - 0.3, 0.6, TOLE_DUDUK[2]]} b={[SAUCER_T[0], SAUCER_T[1] + 0.03, SAUCER_T[2]]} k={x.jatuh} />}
      {x.angka.map((a, i) => <Angka key={i} p={[th[0] - 0.32 + (i % 2) * 0.1, th[1] + 0.32, th[2]]} n={a.n} k={a.k} cam={cam} />)}
    </>}
    {pl === 'kamar' && <>
      <Kamar ox={KT} kind={'anak'} lamp={x.lamp} />
      <Selimut p={TOLE_BED} x0={KT + BED.x0 + 0.03} x1={KT + BED.x1 - 0.03} z1={BED.z1 - 0.02} col={'#2f8ad0'} col2={'#bfe0f0'} />
      <Selimut p={RINA_BED} x0={KT + BED2.x0 + 0.03} x1={KT + BED2.x1 - 0.03} z1={BED2.z1 - 0.02} col={'#e86a8a'} col2={'#f6c8d6'} />
    </>}
    {pl === 'kamaruti' && <>
      <Kamar ox={KU} kind={'uti'} lamp={x.lamp} />
      <Selimut p={UTI_BED} x0={KU + BED.x0 + 0.03} x1={KU + BED.x1 - 0.03} z1={BED.z1 - 0.02} col={'#8a5a32'} col2={'#e8c878'} />
      <Gelembung p={[UTI_BED[0] - 0.35, 1.75, UTI_BED[2] + 0.2]} k={x.bubble} cam={cam} />
    </>}
    {x.tunas && <Tunas base={x.tunas.base} k={x.tunas.k} cam={cam} />}
    {x.daun && <DaunTelinga head={x.daun.head} w={x.daun.w} k={x.daun.k} f={f} cam={cam} />}
    {void UTI_KURSI}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the legend in sepia; a soft green dream vignette while Tole imagines the leaves */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  const sh = shotAt(f).name;
  if (sh === 'legenda') return <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} />;
  if (sh === 'kamar') { const k = OV_K(f); return k > 0.01 ? <div style={{position: 'absolute', inset: 0, opacity: k, background: 'radial-gradient(ellipse at center, rgba(120,220,120,0) 45%, rgba(60,170,80,.55) 100%)'}} /> : null; }
  return null;
};
import {stage} from './stage';
const OV = new Map<number, number>();
const OV_K = (f: number) => { let k = OV.get(f); if (k === undefined) { k = stage(f).fx.khayal; OV.set(f, k); } return k; };
