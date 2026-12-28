// SET - "Jangan Menabrak Kucing, Nanti Celaka": the engine's kampung kit (lane, houses, Pak Darto's warung, Nenek's balai-balai, the mango
// tree) + the story's bushes, the warung bench, the bicycles, the striped cat, the kite, the spilled es teh, the legend's storm cloud.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung, KampungProps} from '../../engine/kits/kampung/kampung';
import {POLES} from '../../engine/kits/kampung/kampungData';
POLES[2] = 19.5;   // the pole by the balai stood between the lane cameras and Kakek: moved east
import {Burst} from '../04_gerhana/gerhanaKit';
import {LOOKS} from '../../engine/chars/charparts';
import {shotAt, type Stage} from './stage';
import {MOOD} from './look';
import {Sepeda, Kucing, Semak, Bangku, SandalPutus, Layangan, TehTumpah, Awan, IkanAsin, Hati, ThumbTitle} from './kucingKit';
import {SANDAL, LAYANG, IKAN_LANTAI, KUCING_IKAN} from './kucingData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kucing/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => {
  const x = st.fx, sh = shotAt(f).name;
  const bimo = st.people.find((p) => p.who === 'bimo');
  const sc = LOOKS.bimo.scale ?? 1;
  return <>
    <Kampung tod={tod} mood={MOOD(f)} /><KampungProps fx={{clock: 16}} f={f} />
    <Semak shake={x.semak} /><Bangku />
    {x.bikes.map((b, i) => <Sepeda key={i} p={b.p} h={b.h} dist={b.dist} speed={b.speed} cam={cam} k={b.k} ontel={b.ontel} col={b.col} wobble={b.wobble} />)}
    {x.cat && <Kucing p={x.cat.p} pose={x.cat.pose} f={f} cam={cam} h={x.cat.h} y={x.cat.y} spin={x.cat.spin} s={x.cat.s} />}
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={'MEONG!'} s={sh === 'thumb' ? 0.42 : 0.55} cam={cam} />}
    {sh === 'sandal' && <SandalPutus p={SANDAL} cam={cam} k={x.sandal} />}
    {sh === 'layang' && <Layangan p={LAYANG} hand={x.hand} cam={cam} f={f} />}
    {x.teh && bimo && <TehTumpah hip={[bimo.p[0], 0.27 * sc / 0.62, bimo.p[2]]} foot={bimo.p} k={x.teh.k} cam={cam} stain={x.teh.stain} />}
    {x.awan && <Awan p={x.awan.p} k={x.awan.k} cam={cam} f={f} />}
    {sh === 'ikan' && <IkanAsin p={IKAN_LANTAI} cam={cam} k={x.ikan} />}
    {sh === 'ikan' && <Hati p={[KUCING_IKAN[0], 0.42, KUCING_IKAN[2]]} k={x.hati} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the legend in sepia */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  if (shotAt(f).name === 'legenda') return <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} />;
  return null;
};
