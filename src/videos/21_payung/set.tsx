// SET - "Jangan Membuka Payung di Dalam Rumah, Nanti Hidupnya Susah": Raka's ruang tamu in the rain (own room; rain through the window
// and the door), the curtains and their rod, the kerupuk jar and the spilled kerupuk, the umbrella stand, the baby in the cot, the
// curtain heap, the jar lid; storm clouds (19_kucing), comic bursts (04_gerhana), Zzz (20_linglung), sparkles (20_kuku); the teras of
// 17_biji's house shifted to TX with steps, a grey sky, rain, splashes and Bu Sri's warung.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, type Stage} from './stage';
import {Teras} from '../17_biji/bijiKit';
import {Awan} from '../19_kucing/kucingKit';
import {Burst} from '../04_gerhana/gerhanaKit';
import {Zzz} from '../20_linglung/linglungKit';
import {Kilau} from '../20_kuku/kukuKit';
import {RuangPayung, Tirai, TiraiTumpuk, Toples, TutupToples, KerupukLantai, KerupukTerbang, StandPayung, BayiCot, Tangis, Pusar, Lingkar, Hujan, Cipratan, LangitHujan, TerasExtra, ThumbTitle} from './payungKit';
import {X1, Z0, DOOR, BAYI_COT, BUFET, TX, HOUSE, ROOF, WARUNG} from './payungData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'payung/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const payungM = new THREE.MeshToonMaterial({color: '#e8302a'});
/** under the teras roof, under the warung roof, or under the open umbrella: no rain there */
const skipTeras = (um: [number, number, number] | null, high: boolean) => (x: number, z: number) =>
  (x > TX + HOUSE.x0 - 0.3 && x < TX + HOUSE.x1 + 0.3 && z < ROOF.z1 + 0.05) || (Math.abs(x - WARUNG.x) < WARUNG.w / 2 + 0.4 && z > WARUNG.z - WARUNG.d / 2 - 0.65 && z < WARUNG.z + 0.8)
  || (!!um && Math.hypot(x - um[0], z - um[2]) < (high ? 0.62 : 0.42));
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const sh = shotAt(f).name, x = st.fx;
  if (sh === 'akhir') return <>
    <group position={[TX, 0, 0]}><Teras /></group><TerasExtra cam={cam} /><LangitHujan c={[TX, 0, 3]} />
    <Hujan id="teras" c={[TX + 0.5, 0, 6.5]} sz={[18, 6, 13]} n={3400} f={f} skip={skipTeras(x.umbrella, true)} op={0.75} />
    <Cipratan c={[TX + 1.2, 5.2, 0]} sz={[9, 5]} f={f} skip={skipTeras(x.umbrella, true)} />
  </>;
  const out: [number, number, number] = [X1 + 5.4, 0, 1.0];
  return <>
    <RuangPayung lamp={x.lamp} />
    <Hujan id="pintu" c={out} sz={[9.6, 6, 14]} n={2200} f={f} op={0.75} />
    <Hujan id="jendela" c={[-1.9, 0, Z0 - 4.7]} sz={[11, 6, 8.6]} n={2000} f={f} op={0.75} />
    <Cipratan c={[X1 + 2.6, (DOOR.z0 + DOOR.z1) / 2, 0]} sz={[3.8, 5]} f={f} />
    <Tirai hook={x.tirai.hook} gone={x.tirai.gone} drop={x.tirai.drop} f={f} />
    {x.tumpuk && <TiraiTumpuk p={x.tumpuk.p} k={x.tumpuk.k} />}
    <Toples tip={x.toples.tip} fall={x.toples.fall} up={x.toples.up} full={x.toples.full} lid={x.toples.lid} />
    <TutupToples k={x.tutup} />
    <KerupukLantai out={x.kerupuk.out} left={x.kerupuk.left} />
    {x.terbang && <KerupukTerbang p={x.terbang} />}
    <StandPayung full={x.stand} />
    {x.sandar && <mesh geometry={new THREE.CylinderGeometry(0.035, 0.012, 0.9, 10)} material={payungM} position={[BUFET.x + BUFET.w / 2 + 0.08, 0.44, BUFET.z + 0.12]} rotation={[0, 0, 0.12]} castShadow />}
    {x.bayi && <BayiCot p={BAYI_COT} s={x.bayi} f={f} cam={cam} jolt={x.jolt} />}
    <Zzz p={[BAYI_COT[0] - 0.12, BAYI_COT[1] + 0.3, BAYI_COT[2] + 0.05]} on={x.zzz} f={f} cam={cam} />
    {x.tangis && <Tangis p={x.tangis.p} k={x.tangis.k} f={f} cam={cam} s={x.tangis.s} />}
    {x.pusar && <Pusar p={x.pusar.p} k={x.pusar.k} f={f} cam={cam} />}
    {x.awan && <Awan p={x.awan.p} k={x.awan.k} cam={cam} f={sh === 'thumb' ? 9 : f} />}
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={x.burst.s} cam={cam} />}
    {x.kilau && <><Kilau p={x.kilau.p} k={x.kilau.k} f={f} cam={cam} /><Lingkar p={x.kilau.p} k={x.kilau.k} cam={cam} /></>}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
/** the thumbnail title over frame 0 */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  if (f < 1) return <ThumbTitle width={width} height={height} />;
  return shotAt(f).name === 'legenda' ? <div style={{position: 'absolute', inset: 0, background: '#b07a3a', mixBlendMode: 'color', opacity: 0.6}} /> : null;
};
