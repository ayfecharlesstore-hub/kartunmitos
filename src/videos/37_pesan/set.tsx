// SET - "Jangan Lupa Menyampaikan Pesan Orang": the kampung row (24_merah, repainted), this story's additions, the guava tree with the nest (kit), the sky (28_jendela).
import React from 'react';
import * as THREE from 'three';
import {LOOK_PREM, type Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {malam} from './look';
import {Langit2} from '../28_jendela/jendelaKit';
import {Kampung} from '../24_merah/merahKit';
import {Kata, Hati} from '../30_terasi/terasiKit';
import {Kilau} from '../20_kuku/kukuKit';
import {catRumah, SARANG} from './data';
import {Kampung2, Pohon, RumpunDaun, Sarang, Lebah, Letup, Layang, Surat, Air, Tetes, Balon, Sama, ThumbTitle, tintS} from './kit';
LOOK_PREM.ao.strength = 0.5; catRumah();
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'pesan/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx, m = malam(f), tn = m > 0 ? tintS(m) : undefined;
  return <>
    <Langit2 a="pagi" b={sh === 'jalan' ? 'senja' : undefined} k={sh === 'jalan' ? 0.25 + 0.72 * m : 0} f={f} cam={cam} />
    <Kampung /><Kampung2 /><Pohon f={f} cam={cam} petik={x.petik} goyang={x.goyang} />
    {x.sarang && <><Sarang p={x.sarang.p ?? SARANG} f={f} cam={cam} getar={x.sarang.getar} s={x.sarang.s} /><RumpunDaun p={x.sarang.p ?? SARANG} buka={x.sarang.buka} f={f} cam={cam} /></>}
    {x.lebah.map((q, i) => <Lebah key={'e' + i} {...q} i={i} f={f} cam={cam} />)}{x.letup.map((q, i) => <Letup key={'u' + i} {...q} cam={cam} />)}
    {x.layang && <Layang {...x.layang} f={f} cam={cam} tint={tn} />}{x.surat.map((q, i) => <Surat key={'s' + i} {...q} f={f} cam={cam} />)}{x.air && <Air {...x.air} cam={cam} />}{x.tetes.map((q, i) => <Tetes key={'t' + i} {...q} cam={cam} />)}
    {x.kata.map((q, i) => <Kata key={'k' + i} {...q} f={f} cam={cam} />)}{x.hati.map((q, i) => <Hati key={'h' + i} {...q} cam={cam} />)}{x.kilau.map((q, i) => <Kilau key={'l' + i} p={q.p} k={q.k} f={f} cam={cam} />)}
    {x.sama && <Sama {...x.sama} cam={cam} />}{x.balon && <Balon {...x.balon} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0; the sepia wash over the legend */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.55}} /> : null;
};
