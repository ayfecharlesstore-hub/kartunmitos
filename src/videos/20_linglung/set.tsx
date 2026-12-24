// SET - "Jangan Tidur Saat Matahari Terbenam": 10_bantal's ruang tamu + the long sofa, the sky outside running sore -> night, the
// clock hands, the football, Zzz, dizzy stars, the poof of the costume change, comic bursts, the explainer board.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {RuangTamu} from '../10_bantal/bantalKit';
import {Burst, Puffs} from '../04_gerhana/gerhanaKit';
import {shotAt, THUMB_P, type Stage} from './stage';
import {Sofa, OutSky, ClockFace, BolaFloor, Zzz, Stars, Board, ThumbTitle} from './linglungKit';
import {SOFA_SEAT, LIE_P, LIE_Y, BOARD} from './linglungData';
import {X0} from '../10_bantal/bantalData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'linglung/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const x = st.fx, sh = shotAt(f).name;
  const dimas = st.people.find((p) => p.who === 'dimaslg' || p.who === 'dimaslgsd');
  const head: [number, number, number] = [LIE_P[0] - 0.65, LIE_Y + 0.3, LIE_P[2] + 0.1];
  return (<>
    <RuangTamu tod={x.sky < 0.6 ? 'sore' : 'akhir'} tv={'off'} f={f} lamp={x.lamp} />
    <OutSky k={x.sky} sun={x.sun} /><Sofa />
    <ClockFace h={x.clock} p={[X0 + 0.075, 2.0, 0.3]} />
    {x.bola && <BolaFloor p={x.bola} cam={cam} spin={x.bola[0] * 6} />}
    <Zzz p={head} on={x.zzz} f={f} cam={cam} />
    <Stars p={sh === 'thumb' ? [THUMB_P[0] + 0.1, 1.0, THUMB_P[2]] : [SOFA_SEAT[0], 1.02, SOFA_SEAT[2] + 0.1]} on={x.stars} f={sh === 'thumb' ? 9 : f} cam={cam} r={sh === 'thumb' ? 0.24 : 0.2} />
    {x.poof >= 0 && dimas && <Puffs p={[dimas.p[0], 0.45, dimas.p[2] + 0.1]} k={x.poof} n={6} r={0.22} seed={7} />}
    {x.board && <Board p={BOARD} ph={x.board.ph} q={x.board.q} k={x.board.k} cam={cam} />}
    {x.burst && <Burst p={x.burst.p} k={x.burst.k} word={x.burst.word} s={0.4} cam={cam} />}
    {sh === 'never' && null}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => (f < 1 ? <ThumbTitle width={width} height={height} /> : null);
