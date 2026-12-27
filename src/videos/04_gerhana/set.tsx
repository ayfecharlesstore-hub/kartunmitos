// SET - "Gerhana": the kampung kit at night (+ pos ronda, the field) with the eclipse moon; the sepia legend replaces it in kahyangan / langit.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Kampung, KampungProps, KAMPUNG_OPT} from '../../engine/kits/kampung/kampung';
import {MOOD} from './look';
import type {Stage} from './stage';
import {EclipseMoon, PosRonda, Lapangan, LegendSky, Kahyangan, SkyClouds, KendiOnPedestal, MoonChar, Cakra, FloatingHead, Puffs, Burst} from './gerhanaKit';
import {RONDA, FIELD_LAMP} from './gerhanaData';
import {shotAt} from '../../engine/core/clock';
/** the street shots look up less steeply than the field: the moon sits lower over the roofs there */
const LOW_MOON: [number, number, number] = [0.08, 0.34, -0.94];
KAMPUNG_OPT.moon = false;                                   // our own eclipse moon instead of the painted crescent
KAMPUNG_OPT.fenceGaps = [[-14.4, -10.2], [-9.9, -6.5], [13.6, 15.4]];     // pos ronda + Bu Narti's yard open to the lane
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'gerhana/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => {
  const L = st.fx.leg;
  if (L.place !== 'kampung') return (<>
    <LegendSky night={L.place === 'langit'} />
    {L.place === 'kahyangan' ? <Kahyangan /> : <SkyClouds />}
    {L.place === 'kahyangan' && L.kendi && <KendiOnPedestal cam={cam} />}
    {L.moon && <MoonChar p={L.moon.p} s={L.moon.s} expr={L.moon.expr} arm={L.moon.arm} spin={L.moon.spin} f={f} cam={cam} />}
    {L.cakra && <Cakra p={L.cakra.p} s={L.cakra.s} f={f} cam={cam} />}
    {L.head && <FloatingHead p={L.head.p} s={L.head.s} expr={L.head.expr} open={L.head.open} look={L.head.look} roll={L.head.roll} f={f} cam={cam} />}
    {L.puffs.map((q, i) => <Puffs key={i} p={q.p} k={q.k} r={q.r} n={q.n} seed={q.seed} />)}
    {L.burst && <Burst p={L.burst.p} k={L.burst.k} word={L.burst.word} s={L.burst.s} cam={cam} />}
    <hemisphereLight args={['#fff2d8', '#c8b8a0', L.place === 'langit' ? 0.6 : 1.0]} />
  </>);
  const sh = st.extra; void sh;
  return (<>
    <Kampung tod={tod} mood={MOOD(f)} /><KampungProps fx={st.fx} f={f} />
    <EclipseMoon cam={cam} u={st.fx.moon} dir={shotAt(f).name === 'lapangan' ? undefined : LOW_MOON} />
    <PosRonda hit={st.fx.kent} on />
    <Lapangan />
    {/* warm practicals: pos ronda bulb, Bu Narti's porch, Nenek's porch, the field lamp */}
    <pointLight position={[RONDA.x, 2.0, RONDA.z + 0.4]} intensity={7} distance={6} decay={1.5} color={'#ffcf8a'} />
    <pointLight position={[-8.3, 2.3, 1.1]} intensity={6} distance={6} decay={1.5} color={'#ffcf8a'} />
    <pointLight position={[13.6, 2.4, 1.0]} intensity={6} distance={6} decay={1.5} color={'#ffcf8a'} />
    <pointLight position={[FIELD_LAMP[0] + 0.58, 4.4, FIELD_LAMP[2]]} intensity={26} distance={16} decay={1.4} color={'#ffd9a0'} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
