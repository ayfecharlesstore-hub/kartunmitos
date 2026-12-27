// SET - "Jangan Menjemur Baju Malam Hari": the Siak yard by night and by day (24_merah row, jemurKit), Awang's bedroom, the sky (28_jendela).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {MOOD} from './look';
import {Langit2} from '../28_jendela/jendelaKit';
import {Kampung} from '../24_merah/merahKit';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Sinar} from '../26_cermin/cerminKit';
import {Kilau} from '../20_kuku/kukuKit';
import {HX, LX, DX, RZ0, catRumah} from './jemurData';
import {Jemuran, Semak, Pasak, Ember, Baju, KambingJ, Mata, Setan, Cuh, Tetes, Benang, Kamar, Selimut, Balon, ThumbTitle, tintN} from './jemurKit';
LOOK_PREM.ao.strength = 0.5; catRumah();
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'jemur/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, kamar = sh === 'tidur' || sh === 'tengah', siang = sh === 'siang', sepia = sh === 'legenda', tn = siang || sepia ? '#ffffff' : tintN(MOOD(f) * 0.9), m = !siang && !sepia;
  return <>
    <Langit2 a={m ? 'malam' : 'pagi'} f={f} cam={cam} bulan={kamar ? [DX + 0.98, 1.86, RZ0 - 0.05] : m ? [cam.x + x.bulan[0], cam.y + x.bulan[1], cam.z - 7] : null} />
    {kamar ? <><Kamar /><Selimut u={x.selimut} f={f} /></> : <><Kampung /><Jemuran X={sepia ? LX : HX} tint={tn} />{!sepia && <><Semak goyang={x.semak} f={f} /><Pasak terikat={x.terikat} />{x.ember && <Ember />}</>}</>}
    {x.baju.map((b, i) => <Baju key={'bj' + i} {...b} f={f} tint={b.tint ?? tn} />)}
    {x.kambing && <KambingJ o={x.kambing} f={f} cam={cam} malam={tn} />}{x.mata && <Mata {...x.mata} f={f} cam={cam} />}{x.setan && <Setan {...x.setan} cam={cam} />}
    {x.cuh.map((q, i) => <Cuh key={'c' + i} {...q} cam={cam} />)}{x.tetes.map((q, i) => <Tetes key={'t' + i} {...q} f={f} cam={cam} />)}{x.benang.map((q, i) => <Benang key={'n' + i} {...q} cam={cam} />)}
    {x.senter && <Sinar a={x.senter.a} b={x.senter.b} on={x.senter.on} cam={cam} w={0.9} />}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}
    {x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
