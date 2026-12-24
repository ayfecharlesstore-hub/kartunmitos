// SET - "Jangan Menggigit Kuku, Nanti Umurnya Pendek": the teras (origin, 17_biji), Dewi's bedroom (KX 40, 18_sapu), the birthday
// dream (DX 80), the balai desa (BX 120); the hourglass, the counting numbers, the cake and its vanishing candles, the puffs, the germs,
// the thought bubbles, the pillow on her lap, the sparkles of clean fingers.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, kidHead, DEWI_DUDUK_B, type Stage} from './stage';
import {Teras} from '../17_biji/bijiKit';
import {Angka} from '../17_biji/bijiKit';
import {KamarSinta, SelimutT, Kepul} from '../18_sapu/sapuKit';
import {Sky} from '../16_beringin/beringinKit';
import {Kuman} from '../13_bintit/bintitKit';
import {BalaiDesa, Spanduk, Pesta, Kue, JamPasir, Gelembung2, BantalPangku, Kilau, ThumbTitle} from './kukuKit';
import {KBED, DEWI_TIDUR, BANTAL_PANGKU, DEWI_NENEK, NENEK_KURSI} from './kukuData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kuku/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (sh: string) => (sh === 'kamar' || sh === 'bangun' ? 'kamar' : sh === 'mimpi' ? 'mimpi' : sh === 'legenda' || sh === 'pagi' ? 'teras' : 'balai');
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, pl = placeOf(sh), x = st.fx;
  const dh = kidHead(DEWI_DUDUK_B, 0.64);
  return <>
    {pl === 'teras' && <Teras />}
    {pl === 'balai' && <><BalaiDesa /><Spanduk kind={x.banner} /><Sky kind={x.sky} cam={cam} /></>}
    {pl === 'kamar' && <><KamarSinta lamp={x.lamp} /><SelimutT x0={DEWI_TIDUR[0] - 0.55} x1={KBED.x1 - 0.04} z={DEWI_TIDUR[2]} up={x.selimut} /><BantalPangku p={BANTAL_PANGKU} k={x.bantal} /></>}
    {pl === 'mimpi' && <><Pesta f={f} cam={cam} /><Kue k={x.lilin} f={f} cam={cam} />{x.puff.map((q, i) => <Kepul key={i} p={q.p} k={q.k} cam={cam} s={0.16} dx={0.05} />)}</>}
    {x.jam && <JamPasir p={x.jam.p} k={x.jam.k} pop={x.jam.pop} f={f} cam={cam} s={f < 1 ? 0.44 : 0.34} />}
    {x.angka.map((a, i) => <Angka key={i} p={[dh[0] + 0.3 + i * 0.12, dh[1] + 0.12 + (i % 2) * 0.1, dh[2] + 0.05]} n={a.n} k={a.k} cam={cam} />)}
    {x.kuman && <Kuman p={x.kuman.p} k={x.kuman.k} f={f} cam={cam} r={0.1} n={5} />}
    {x.bubble && <Gelembung2 p={[(DEWI_NENEK[0] + NENEK_KURSI[0]) / 2 - 0.15, 2.05, DEWI_NENEK[2] + 0.1]} kind={x.bubble.kind} k={x.bubble.k} cam={cam} s={0.62} />}
    {x.kilau && <Kilau p={x.kilau.p} k={x.kilau.k} f={f} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the legend in sepia; a pastel dream glow for the dream (fades in while she falls asleep) */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  const sh = shotAt(f).name;
  if (sh === 'legenda') return <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} />;
  if (sh === 'kamar' || sh === 'mimpi' || sh === 'bangun') { const k = OV_K(f); return k > 0.01 ? <div style={{position: 'absolute', inset: 0, opacity: k, background: 'radial-gradient(ellipse at center, rgba(255,200,240,0) 50%, rgba(190,140,240,.55) 100%)'}} /> : null; }
  return null;
};
import {stage} from './stage';
const OV = new Map<number, number>();
const OV_K = (f: number) => { let k = OV.get(f); if (k === undefined) { k = stage(f).fx.mimpi; OV.set(f, k); } return k; };
