// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), menjemur: w('menjemur'), hariE: wE('hari'), nanti: w('nanti'), kena: w('kena'), ludah: w('ludah'), setan: w('setan'), setanE: wE('setan'),
  malamItu: w('malam', 2), ingat: w('ingat'), mencuci: w('mencuci'), kesayanganE: wE('kesayangannya'), besok: w('besok'), pagi: w('pagi'), dipakaiE: wE('dipakai'), ia: w('ia'), menjemurnya: w('menjemurnya'), di1: w('di'), halamanE: wE('halaman'),
  nek: w('nek'), menegur: w('menegur'), pelanE: wE('pelan'), jemur: w('jemur'), besok2: w('besok', 2), awang2E: wE('awang', 2), nanti2: w('nanti', 2), ludah2: w('ludah', 2), setan2E: wE('setan', 2), tawa: 23.31, ah: w('ah'), nenek1E: wE('nenek'), memang: w('memangnya'), setan3: w('setan', 3), tisu: w('tisu'), tisuE: wE('tisu'),
  awang3: w('awang', 3), masuk: w('masuk'), rumahE: wE('rumah'), lalu: w('lalu'), tidur: w('tidur'), nyenyakE: wE('nyenyak'), bajunya: w('bajunya'), melambai: w('melambailambai'), sendirian: w('sendirian'), luarE: wE('luar'),
  tengah: w('tengah'), terdengar: w('terdengar'), anehE: wE('aneh'), slurp1: w('slurp'), slurp2: w('slurp', 2), gasp: 40.22, awang4: w('awang', 4), berlari: w('berlari'), jemuranE: wE('jemuran'), bajunya2: w('bajunya', 2), basah: w('basah'), lengket: w('lengket'), berlendir: w('berlendir'), berlendirE: wE('berlendir'),
  tolong: w('tolong'), nenek2E: wE('nenek', 2), setannya: w('setannya'), meludah: w('meludah'), meludahE: wE('meludah'), setannya2: w('setannya', 2), masih: w('masih'), siniE: wE('sini'),
  nek2: w('nek', 2), datang: w('datang'), membawa: w('membawa'), senter: w('senter'), senterE: wE('senter'), mbeek: w('mbeeek'), mbeekE: wE('mbeeek'), seekor: w('seekor'), kambing: w('kambing'), mengunyah: w('mengunyah'), lengan: w('lengan'), bajuE: wE('baju', 3), tawa2: 57.21, tawa2b: 57.91,
  itu: w('itu', 2), awang5E: wE('awang', 5), janggutnya: w('janggutnya'), panjang: w('panjang'), janggut: w('janggut'), kakekE: wE('kakek'),
  baju4: w('baju', 4), tidak2: w('tidak', 2), diludahi: w('diludahi'), setan4E: wE('setan', 4), tapi: w('tapi'), dijemur: w('dijemur'), malam4: w('malam', 4), susah: w('susah'), keringE: wE('kering'), lama: w('lamalama'), jadi: w('jadi'), bau: w('bau'), berjamurE: wE('berjamur'),
  jadi2: w('jadi', 2), jemurlah: w('jemurlah'), siang: w('siang'), di5: w('di', 5), matahariE: wE('matahari'), mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), memakai: w('memakai'), bersihE: wE('bersih'), itu4: w('itu', 4), pentingE: wE('penting'),
  sejak: w('sejak'), menjemur2: w('menjemur', 2), siang2: w('siang', 2), hari3E: wE('hari', 3), dan3: w('dan', 4), kambingnya: w('kambingnya'), kambingnyaE: wE('kambingnya'), sekarang: w('sekarang'), sendiriE: wE('sendiri'), lengannya: w('lengannya'), satuE: wE('satu')};
/** the wet shirt goes on the rope; he runs in at the yard; the eyes in the bush; the goat pops up; the sleeve tears off */
export const GANTUNG = T.menjemurnya + 0.5, MATA = T.setannya2 - 0.25, MUNCUL: [number, number] = [T.mbeek - 0.36, T.mbeek + 0.04], SOBEK = T.bajuE + 0.12;
/** the last day: the goat walks in with its shirt */
export const DATANG: [number, number] = [T.dan3 - 0.1, T.sekarang + 0.25];
