// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), mandiE: wE('mandi'), nanti: w('nanti'), buncit: w('buncit'), buncitE: wE('buncit'), sore: w('sore'), jaya: w('jaya'), bermain: w('bermain'), bola: w('bola'), bolaE: wE('bola'), badan: w('badannya'), lumpur: w('lumpur'), lumpurE: wE('lumpur'), tapi: w('tapi'), lapar: w('lapar'), sekaliE: wE('sekali'),
  inaq: w('inaq'), pelanE: wE('pelan'), mandi2: w('mandi', 2), nanti2: w('nanti', 2), perutmu: w('perutmu'), pesanE: wE('buncit', 2), tawa: 19.82, ah: w('ah'), memang: w('memangnya'), nasi: w('nasi'), mencium: w('mencium'), badanE: wE('badan'),
  jaya3: w('jaya', 3), makan: w('makan', 2), lahapE: wE('lahap'), satu: w('satu'), piring1: w('piring'), dua: w('dua'), piring2: w('piring', 2), tiga: w('tiga'), piring3: w('piring', 3), piring3E: wE('piring', 3),
  tiba: w('tibatiba'), bajunya: w('bajunya'), sempit: w('sempit'), sempitE: wE('sempit'), jaya4: w('jaya', 4), menunduk: w('menunduk'), gasp: 35.59, perutnya: w('perutnya', 3), bulat: w('bulat'), bulatE: wE('sekali', 2),
  tolong: w('tolong'), perutku: w('perutku'), buncit3E: wE('buncit', 3), sebentar: w('sebentar'), meletus: w('meletus'), meletusE: wE('meletus'), inaqD: w('inaq', 4), datang: w('datang'), dan: w('dan'), angkat: w('mengangkat'), baju2E: wE('bajunya', 2), duk: w('duk'), sebuah: w('sebuah'), bola2: w('bola', 2), jatuh: w('jatuh'), lantaiE: wE('lantai'), tawaI: 50.42,
  itu: w('itu', 2), bukan: w('bukan'), perutmu2: w('perutmu', 2), jayaE5: wE('jaya', 5), itu2: w('itu', 3), bolamu: w('bolamu'), bolamuE: wE('bolamu'), setelah: w('setelah'), inaq5: w('inaq', 5), jelas: w('menjelaskan'), jelasE: wE('menjelaskan'), belum: w('belum'), tidak: w('tidak'), perut: w('perut'), buncit4E: wE('buncit', 4), tapi2: w('tapi', 2), badan2: w('badan', 2), kuman: w('kuman'), kumanE: wE('kuman'),
  jadi: w('jadi'), sebelum2: w('sebelum', 2), makan3E: wE('makan', 3), bersihkan: w('bersihkan'), badan3E: wE('badan', 3), cuci: w('cuci'), sabunE: wE('sabun'), mungkin: w('mungkin'), mitosE: wE('mitos'), tapi3: w('tapi', 3), bersih: w('bersih'), itu5: w('itu', 5), tetap: w('tetap'), pentingE: wE('penting'), sejak: w('sejak'), jaya7: w('jaya', 6), selalu: w('selalu'), mandi4: w('mandi', 4), makan5E: wE('makan', 5), dan3: w('dan', 3), bolanyaE: wE('bolanya'), tidak2: w('tidak', 2), disimpan: w('disimpan'), akhirE: wE('baju')};
/** a mud puddle splashes, the ball bounces off his foot, mud drips off him */
export const GENANGAN = 7.62, PANTUL = T.bola + 0.02, TETES = T.lumpur + 0.02;
/** the finished plates land on the pile: "satu piring, dua piring, tiga piring" */
export const LEMPAR = 0.34, PIRING_T = [T.piring1 + 0.12, T.piring2 + 0.12, T.piring3 + 0.12];
/** the belly pops out; the shirt goes up; the ball slips out and hits the floor on "Duk!" */
export const BUNCIT = T.perutnya - 0.04, SINGKAP = T.angkat + 0.1, MENDARAT = T.duk + 0.03, LEPAS = MENDARAT - 0.2, TURUN = T.tawaI - 0.7;
/** the dipper pours; the hands under the spout */
export const TUANG = T.bersihkan + 0.02, TUANG_E = TUANG + 1.05, CUCI = T.cuci - 0.1, CUCI_E = T.sabunE + 0.25;
