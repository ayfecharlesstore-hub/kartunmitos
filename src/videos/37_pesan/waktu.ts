// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), lupa: w('lupa'), orangE: wE('orang', 2), nanti: w('nanti'), matanya: w('matanya'), bengkak: w('bengkak'), bengkakE: wE('bengkak'),
  sore: w('sore'), rizal: w('rizal'), jalanE: wE('jalan'), etek2: w('etek', 2), membisikkan: w('membisikkan'), sebuah: w('sebuah'), amakE: wE('amak'), sampaikan: w('sampaikan'), rizal2E: wE('rizal', 2), jangan2: w('jangan', 2), lupa2E: wE('lupa', 2), nanti2: w('nanti', 2), bengkak2E: wE('bengkak', 2),
  tawa: 20.5, masa: w('masa'), bengkak3: w('bengkak', 3), tekE: wE('tek'), memangnya: w('memangnya'), pesannya: w('pesannya'), bisa2: w('bisa', 2), meninju: w('meninju'), meninjuE: wE('meninju'),
  rizal3: w('rizal', 3), berlari: w('berlari'), pulangE: wE('pulang'), tapi: w('tapi'), lapanganE: wE('lapangan'), ada: w('ada'), layang: w('layanglayang'), putus: w('putus'), putusE: wE('putus'), ia: w('ia'), mengejarnya: w('mengejarnya'), sampai: w('sampai'), magribE: wE('magrib'), pesannya2: w('pesannya', 2), lupa3: w('lupa', 3), lupa3E: wE('lupa', 3),
  besok: w('besok'), rizal4: w('rizal', 4), memetik: w('memetik'), jambu: w('jambu'), rumahE: wE('rumah'), tiba: w('tibatiba'), tibaE: wE('tibatiba'), nguung: w('nguuung'), nguungE: wE('nguuung'), gasp: 41.4, aduh1: w('aduh'), aduh2: w('aduh', 2), aduh2E: wE('aduh', 2), kedua: w('kedua'), matanya2: w('matanya', 2), bengkak4: w('bengkak', 4), sebesar: w('sebesar'), jambu2: w('jambu', 2), jambu2E: wE('jambu', 2),
  amak2: w('amak', 3), amak2E: wE('amak', 3), mataku: w('mataku'), bengkak5E: wE('bengkak', 5), aku: w('aku'), kutukan: w('kutukan'), kutukE: wE('nur', 3),
  amak3: w('amak', 4), mengompres: w('mengompres'), dingin: w('dingin'), dinginE: wE('dingin'), memangnya2: w('memangnya', 2), apa: w('apa'), apaE: wE('nur', 4), rizal6: w('rizal', 6), ingatE: wE('mengingatingat'), katanya: w('katanya'), katanyaE: wE('katanya'), hati: w('hatihati'), hatiE: wE('hatihati'), ada2: w('ada', 2), sarang: w('sarang'), lebah: w('lebah'), jambu3E: wE('jambu', 3),
  tawa2: 63.88, itu2: w('itu', 2), bukan: w('bukan'), rizal7E: wE('rizal', 7), itu3: w('itu', 3), lebah2: w('lebah', 2), lebah2E: wE('lebah', 2), kalau: w('kalau'), sampaikan2E: wE('sampaikan', 2), kita: w('kita'), menjauh: w('menjauh'), pohon2: w('pohon', 2), itu4E: wE('itu', 4),
  mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), orang3E: wE('orang', 3), itu6: w('itu', 6), pentingE: wE('penting'), desah: 79.95,
  sejak: w('sejak'), rizal8: w('rizal', 8), selalu: w('selalu'), pesanE: wE('pesan', 7), bahkan: w('bahkan'), pesan10: w('pesan', 8), lebah3: w('lebah', 3), ia2: w('ia', 2), sampaikan3E: wE('sampaikan', 3), dari: w('dari', 2), jauhE: wE('jauh'), sambil: w('sambil'), memakai: w('memakai'), helmE: wE('helm')};
/** the run home, the run after the kite; the kite's string snaps; he catches it; dusk */
export const LARI: [number, number] = [T.rizal3 - 0.02, T.tapi + 0.15], KEJAR: [number, number] = [T.ia - 0.3, 33.15], TANGKAP = 33.15, SENJA: [number, number] = [T.ia - 0.4, T.pesannya2 - 0.1];
/** he walks to the tree, picks; the bees come out; the two stings; the bees go home; he gropes his way to the house */
export const KE_POHON: [number, number] = [36.0, 37.1], PETIKT = T.memetik + 0.45, KELUARL = T.nguung - 0.12, SENGAT: [number, number] = [T.aduh1 - 0.02, T.aduh2 + 0.02], PULANGL: [number, number] = [43.35, 44.4], RABA: [number, number] = [47.55, 50.9];
/** Amak's cloth on the eyes; the leaves move aside from the nest */
export const KOMPRES: [number, number] = [T.mengompres - 0.15, T.dinginE + 0.3], BUKA: [number, number] = [T.sarang - 0.15, T.sarang + 0.45];
/** the last scene: calling through the paper megaphone; Amak puts the helmet on his head; the visor snaps shut */
export const PANGGIL: [number, number] = [T.bahkan + 0.08, T.jauhE + 0.1], HELM: [number, number] = [T.sambil - 0.05, T.memakai + 0.25], KACA = T.helmE - 0.12;
