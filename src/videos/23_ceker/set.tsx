// SET - "Jangan Makan Ceker Ayam": the dining room, the teras and the props (cekerKit), the classroom (08_cicak), the sky (16_beringin),
// sparkles (20_kuku), puffs (22_kukusan).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Kelas} from '../08_cicak/cicakKit';
import {Sky} from '../16_beringin/beringinKit';
import {Kilau} from '../20_kuku/kukuKit';
import {Puf} from '../22_kukusan/kukusanKit';
import {Ruang, Sop, Uap, Mangkuk, Tulang, TulangLempar, Angka, PapanTulis, Halaman, Pensil, GarisCepat, Teras, Ayam, Bulu, Balon, BukuBesar, ThumbTitle} from './cekerKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ceker/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, night = sh === 'malam' || sh === 'thumb';
  return <>
    {night && <><Ruang /><Sop cam={cam} f={f} />{sh !== 'thumb' && <Mangkuk cam={cam} n={x.isi} />}<Tulang cam={cam} n={x.tulang} /></>}
    {sh === 'kelas' && <><Kelas board={[0, 0]} /><PapanTulis /></>}
    {(sh === 'legenda' || sh === 'sore') && <><Sky kind={sh === 'sore' ? 'sore' : 'siang'} cam={cam} /><Teras /></>}
    {x.hal && <Halaman {...x.hal} />}{x.pensil && <Pensil p={x.pensil.p} flip={x.pensil.flip} cam={cam} />}{x.cepat && <GarisCepat p={x.cepat} f={f} cam={cam} />}
    {x.lempar.map((q, i) => <TulangLempar key={i} k={q.k} from={q.from} cam={cam} />)}{x.angka.map((q, i) => <Angka key={'a' + i} {...q} cam={cam} />)}
    {x.uap.map((q) => <Uap key={q.id} {...q} f={f} cam={cam} />)}{x.ayam && <Ayam {...x.ayam} cam={cam} />}
    {x.puf.map((q, i) => <Puf key={'p' + i} p={q.p} k={q.k} s={q.s} cam={cam} />)}{x.bulu.map((q, i) => <Bulu key={'b' + i} p={q.p} k={q.k} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau && <Kilau p={x.kilau.p} k={x.kilau.k * 1.6} f={f} cam={cam} />}{x.besar && <BukuBesar {...x.besar} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null;
};
