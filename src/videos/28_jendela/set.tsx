// SET - "Jangan Keluar Masuk Lewat Jendela": the Banjar river village and the kitchen (jendelaKit), the cat (19_kucing), sparkles (20_kuku).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {lampuAt, malamAt, MOOD} from './look';
import {Kilau} from '../20_kuku/kukuKit';
import {Kucing} from '../19_kucing/kucingKit';
import {LX, ZF, WT, JL, DX, JD, JDX, RZ0} from './jendelaData';
import {Kampung, Air, Langit2, Pintu, Daun, Dapur, Kompor, LuarDapur, Pisang, Tudung, Siluet, Monyet, Bayang, Garis, Balon, ThumbTitle, tintN} from './jendelaKit';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'jendela/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, dalam = sh === 'dapur' || sh === 'thumb', t = f / 30, y = (JD.y0 + JD.y1) / 2, k = malamAt(t), tn = tintN(dalam ? MOOD(f) * 1.35 : 0);
  return <>
    {dalam ? <><Langit2 a="senja" b="malam" k={k} f={f} cam={cam} bulan={k > 0.35 ? [DX + JDX + (sh === 'thumb' ? -0.3 : 0.34 - 0.7 * Math.min(1, Math.max(0, (t - 28) / 7))), sh === 'thumb' ? 1.5 : 1.42 + 0.1 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 28) / 7))), RZ0] : null} /><LuarDapur f={f} k={k} /><Dapur lampu={lampuAt(t)} />{x.api && <Kompor f={f} cam={cam} />}
        <Daun x0={DX + JD.x0} x1={DX + JD.x1} y={y} z={RZ0 + 0.03} a={x.daun[0]} aR={x.daun[1]} arah={1} kunci={x.kunci} /><Pisang n={x.pisang} />
        {x.siluet && <Siluet {...x.siluet} cam={cam} />}{x.tudung && <Tudung {...x.tudung} cam={cam} tint={x.gelapT ? '#2c3266' : t > 30.4 && t < 43.3 ? '#8088c0' : tn} ro={x.siluet ? 4 : 6} />}{x.tudung && x.tudung.p[1] < 0.4 && <Bayang p={x.tudung.p} s={1.05} />}
        {x.teman > 0.01 && <><Monyet p={[DX + JDX - 0.36, 0.4 - 0.7 * (1 - x.teman), RZ0 - WT - 0.34]} pose="intip" v={0} s={0.74} cam={cam} bayang={false} /><Kucing p={[DX + JDX + 0.36, 0.39 - 0.8 * (1 - x.teman), RZ0 - WT - 0.34]} pose="peek" f={f} cam={cam} dir={-1} s={0.86} tint="#dfe4ff" /></>}</>
      : <><Langit2 a={sh === 'sore' ? 'senja' : 'pagi'} f={f} cam={cam} /><Kampung /><Air f={f} x={15} tint={sh === 'sore' ? '#ffd8b0' : '#ffffff'} /><Pintu X={0} a={x.pintu} i={0} /><Pintu X={LX} a={0} i={1} />
        <Daun x0={JL.x0} x1={JL.x1} y={y} z={ZF - WT - 0.01} a={x.daunL} arah={-1} /><Daun x0={LX + JL.x0} x1={LX + JL.x1} y={y} z={ZF - WT - 0.01} a={x.daunLama} arah={-1} lama /></>}
    {x.monyet && <Monyet {...x.monyet} cam={cam} tint={tn} />}{x.garis.map((q, i) => <Garis key={'g' + i} {...q} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}{x.kilau.map((q, i) => <Kilau key={'k' + i} p={q.p} k={q.k * 1.8} f={f + i * 9} cam={cam} />)}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
