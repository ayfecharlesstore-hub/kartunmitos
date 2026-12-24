// SET - "Jangan Bangun Kesiangan, Rezeki Dipatok Ayam": the kampung yard (kit + 07_pintu's rumah panggung + balai + the neighbour's
// coop), Rina's bedroom (KX 80) and the pasar subuh (PX -80); Si Jalu, the tray of kue, the blanket, the alarm clocks, comic bursts.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {RumahPanggung} from '../07_pintu/pintuKit';
import {Burst} from '../04_gerhana/gerhanaKit';
import {shotAt, PLATE_P, type Stage} from './stage';
import {Jalu, YardExtras, Tray, Plate, Kamar, Blanket, Clocks, Pasar, Sun, ThumbTitle} from './rezekiKit';
import {PX, PZ} from './rezekiData';
import {MOOD} from './look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'rezeki/voice.wav', bed: null};
export const useSetData = () => null;
export const placeOf = (sh: string) => (sh === 'kamar' || sh === 'telat' || sh === 'alarm' ? 'kamar' : sh === 'pasar' || sh === 'pasar2' || sh === 'pasarsiang' ? 'pasar' : 'yard');
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, pl = placeOf(sh), x = st.fx, m = MOOD(f), tint = m > 0.4 ? '#b8c4ee' : undefined;
  return (<>
    {pl === 'yard' && <><Kampung tod={'day'} mood={m} /><RumahPanggung door={0} /><YardExtras /></>}
    {pl === 'kamar' && <><Kamar mood={m} lamp={x.lamp > 0.5} /><Blanket over={x.blanket.over} chin={x.blanket.chin} mood={m} /><Clocks ring={x.ring} f={f} cam={cam} /></>}
    {pl === 'pasar' && <><Pasar stock={x.stock} lamp={x.lamp} mood={m} busy={sh !== 'pasarsiang'} />{x.sun > 0 && <Sun p={[PX - 7, -1 + 7 * x.sun, PZ - 36]} s={7} cam={cam} />}</>}
    {x.tray && <Tray p={x.tray.p} n={x.tray.n} />}
    {sh === 'akhir' && <Plate p={PLATE_P} n={x.plate} />}
    {x.jalu && <Jalu j={x.jalu} f={f} cam={cam} tint={tint} />}
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={0.5} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title, drawn over frame 0 only */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
