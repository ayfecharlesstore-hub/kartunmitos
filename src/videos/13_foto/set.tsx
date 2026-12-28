// SET - "Jangan Foto Bertiga": the school yard (+ the tripod camera), the old studio of the legend (+ the rain cloud), the three
// bedrooms (+ the framed print: public/foto/photo.jpg, a still of the print moment; a plain frame until it exists).
import React, {useEffect, useState} from 'react';
import * as THREE from 'three';
import {delayRender, continueRender, staticFile} from 'remotion';
import type {Tod} from '../../engine/look/look';
import {shotAt, stage, type Stage} from './stage';
import {Halaman, Tripod, StudioLama, Awan, Kamar, Ruang, PhotoBorder, ThumbTitle} from './fotoKit';
import {SX, SZ} from './fotoData';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'foto/voice.wav', bed: null};
export const useSetData = () => {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [h] = useState(() => delayRender('photo print'));
  useEffect(() => { const im = new Image(); im.onload = () => { setImg(im); continueRender(h); }; im.onerror = () => continueRender(h); im.src = staticFile('foto/photo.jpg'); }, [h]);
  return img;
};
type P = {d: HTMLImageElement | null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam}) => {
  const sh = shotAt(f).name, t = f / 30;
  if (sh === 'legenda') return <><Ruang /><StudioLama /><Awan p={[SX, 2.18, SZ - 0.45]} k={st.fx.cloud} t={t} cam={cam} /></>;
  if (sh.startsWith('kamar')) return <><Ruang /><Kamar img={d} /></>;
  return <><Halaman t={t} cam={cam} /><Tripod blink={st.fx.blink} shot={st.fx.shot} /></>;
};
export const SetAfter: React.FC<P> = () => null;
/** frame 0: the thumbnail title; "Fotonya jadi": the print's white border */
export const OVERLAY: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) =>
  f < 1 ? <ThumbTitle width={width} height={height} /> : <PhotoBorder k={stage(f).fx.border} width={width} height={height} />;
