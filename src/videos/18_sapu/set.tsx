// SET - "Kalau Menyapu Tidak Bersih, Nanti Suaminya Brewokan": the ruang tamu (origin) with the tikar, its bump, the dust pile and puffs,
// the "HACHIM!" burst; Sinta's bedroom at night (KX 40) with the blanket and the broom by the bed; the dream wedding (MX 80).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {RuangTamu, Benjol, Debu, Kepul, Hachim, KamarSinta, SelimutT, SapuBersandar, Pelaminan, ThumbTitle} from './sapuKit';
import {BUMP, KBED, SINTA_TIDUR, SAPU_K} from './sapuData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'sapu/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (sh: string) => (sh === 'kamar' || sh === 'bangun' ? 'kamar' : sh === 'mimpi' ? 'mimpi' : 'ruang');
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, pl = placeOf(shotAt(f).name);
  return <>
    {pl === 'ruang' && <>
      <RuangTamu tod={x.tod} fold={x.fold} lamp={x.lamp} />
      <Benjol p={BUMP} k={x.bump} />
    </>}
    {pl === 'kamar' && <>
      <KamarSinta lamp={x.lamp} />
      <SelimutT x0={SINTA_TIDUR[0] - 0.55} x1={KBED.x1 - 0.04} z={SINTA_TIDUR[2]} up={x.selimut} />
      {x.sapuK && <SapuBersandar p={[SAPU_K[0], 0, SAPU_K[2]]} rz={0.22} />}
    </>}
    {pl === 'mimpi' && <Pelaminan />}
    {x.pile && <Debu p={x.pile.p} k={x.pile.k} />}
    {x.puffs.map((q, i) => <Kepul key={i} p={q.p} k={q.k} s={q.s} dx={q.dx} cam={cam} />)}
    {x.hachim && <Hachim p={x.hachim.p} k={x.hachim.k} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title; the legend in sepia; a soft pink dream glow (fading in as Sinta falls asleep, all through the dream) */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  const sh = shotAt(f).name;
  if (sh === 'legenda') return <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} />;
  if (sh === 'kamar' || sh === 'mimpi') { const k = OV_K(f); return k > 0.01 ? <div style={{position: 'absolute', inset: 0, opacity: k * (sh === 'mimpi' ? 0.85 : 1), background: 'radial-gradient(ellipse at center, rgba(255,160,210,0) 50%, rgba(230,120,200,.6) 100%)'}} /> : null; }
  return null;
};
import {stage} from './stage';
const OV = new Map<number, number>();
const OV_K = (f: number) => { let k = OV.get(f); if (k === undefined) { k = stage(f).fx.dream; OV.set(f, k); } return k; };
