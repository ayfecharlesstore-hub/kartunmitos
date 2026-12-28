// SET - "Jangan Memakai Kukusan di Kepala, Nanti Dicaplok Buaya": the riverbank + yard and the kitchen (kukusanKit), a bright sky (16_beringin),
// comic bursts (04_gerhana), sparkles (20_kuku), a water splash (11_pantai).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Sky} from '../16_beringin/beringinKit';
import {Burst} from '../04_gerhana/gerhanaKit';
import {Kilau} from '../20_kuku/kukuKit';
import {Splash} from '../11_pantai/pantaiKit';
import {Tepi, Sungai, Batang, Buaya, Lumpur, Cipratan, Puf, Kodok, Dapur, Api, Uap, KukusanDiam, Bak, Balon, ThumbTitle} from './kukusanKit';
import {KUKUSAN_MEJA, UCUP_LUMPUR, TUB, LOG} from './kukusanData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kukusan/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx;
  if (sh === 'dapur') return <><Dapur /><Api f={f} /><Uap f={f} cam={cam} />{x.meja && <KukusanDiam p={KUKUSAN_MEJA} cam={cam} />}</>;
  return <>
    <Sky kind="siang" cam={cam} /><Tepi /><Sungai f={f} />{x.batang && <Batang />}<Lumpur f={f} ring={x.ring} sitting={x.duduk} />
    {x.buaya && <Buaya p={x.buaya.p} jaw={x.buaya.jaw} k={x.buaya.k} s={x.buaya.s} rz={x.buaya.rz} f={f} cam={cam} />}
    {x.air && x.air.k > 0 && x.air.k < 1 && <Splash p={x.air.p} k={x.air.k} cam={cam} />}
    {x.kepul.map((q, i) => <Puf key={i} p={q.p} k={q.k} s={q.s} cam={cam} />)}
    <Kodok p={[LOG.x, 0.27, LOG.z + 0.42]} k={x.kodok} f={f} cam={cam} />
    <Cipratan p={[UCUP_LUMPUR[0], 0, UCUP_LUMPUR[2]]} k={x.ciprat} cam={cam} />
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={x.burst.s} cam={cam} />}
    {x.balon && <Balon p={x.balon.p} kind={x.balon.kind} k={x.balon.k} cam={cam} />}
    <Bak f={f} cam={cam} busy={x.bak} />{x.diBak !== null && <KukusanDiam p={[TUB[0] + 0.02, TUB[1] + 0.2, TUB[2]]} cam={cam} rz={x.diBak} s={0.95} />}
    {x.kilau && <Kilau p={x.kilau.p} k={x.kilau.k * 1.6} f={f} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null;
};
