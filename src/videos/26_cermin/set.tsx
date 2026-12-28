// SET - "Jangan Bercermin Saat Hujan": the stilt house in the rain (24_merah kit, repainted), Laila's room with the real mirror (cerminKit), rain rings (21_payung), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {lampuAt} from './look';
import {Cipratan} from '../21_payung/payungKit';
import {Kilau} from '../20_kuku/kukuKit';
import {HX, DX, RZ0} from './cerminData';
import {Kampung, Langit, Kilat, Hujan} from '../24_merah/merahKit';
import {Kamar, Luar, PetirMasuk, PetirJendela, Bubuk, Sinar, Balon, ThumbTitle} from './cerminKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'cermin/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, luar = sh === 'luar', lampu = sh === 'kamar' ? lampuAt(f / 30) : sh === 'pagi' ? 0.4 : 1, gelap = 1 - lampu, z = 4.2;
  return <>
    {luar ? <><Langit m={1} fl={0} f={f} cam={cam} /><Kampung />
      <Hujan id="cmdekat" c={[HX + 0.8, 0, z + 1.2]} sz={[11, 5.2, 7]} n={1200} f={f} op={0.72} /><Hujan id="cmkamera" c={[(cam.x + HX) / 2, 0, (cam.z + z) / 2]} sz={[5, 5.6, 4]} n={520} f={f} op={0.6} /><Hujan id="cmjauh" c={[HX, 0, -6]} sz={[26, 9, 8]} n={1000} f={f} op={0.5} /><Cipratan c={[HX + 0.8, 6.4, 0.004]} sz={[11, 5]} f={f} /></>
      : <><Kamar lampu={lampu} gelap={sh === 'pagi' ? 0 : gelap} f={f} cam={cam} kaleng={x.kaleng} kipas={sh !== 'thumb' && sh !== 'legenda' && (sh !== 'kamar' || lampu > 0.5) && sh !== 'akhir'} lama={sh === 'legenda'} /><Luar hujan={x.hujan} fl={x.flash} gelap={sh === 'pagi' ? 0 : gelap} f={f} />{x.jendela && <PetirJendela {...x.jendela} />}</>}
    {!luar && x.flash > 0.01 && <Kilat k={x.flash * 0.42} p={[DX + 1.7, 0, RZ0 + 3]} />}{x.masuk && <PetirMasuk {...x.masuk} />}
    {x.bubuk.map((q, i) => <Bubuk key={'b' + i} {...q} cam={cam} />)}{x.sinar.map((q, i) => <Sinar key={'s' + i} {...q} cam={cam} light={i === 0} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau.map((q, i) => <Kilau key={'k' + i} p={q.p} k={q.k * 1.8} f={f} cam={cam} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.5}} /> : null;
};
