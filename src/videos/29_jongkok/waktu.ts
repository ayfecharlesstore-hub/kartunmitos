// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), jongkokE: wE('jongkok'), nanti: w('nanti'), turun: w('turun'), turunE: wE('turun'),
  siang: w('siang'), kakek: w('kakek'), melautE: wE('melaut'), udi1: w('la'), lapar: w('lapar'), laparE: wE('lapar'), ia: w('ia'), jongkok2: w('jongkok', 2), tepat: w('tepat'), ember: w('ember'), kakeknyaE: wE('kakeknya'),
  kakek2: w('kakek', 2), pelanE: wE('pelan'), duduk1: w('duduk'), udi2E: wE('udi', 2), nanti2: w('nanti', 2), ususmu: w('ususmu'), turun2E: wE('turun', 2), tawa: 20.1, ah: w('ah'), kakek3E: wE('kakek', 3), memang: w('memangnya'), ususku: w('ususku'), tangga: w('tangga'), tanggaE: wE('tangga'),
  la3: w('la', 3), makan3: w('makan', 3), lahapE: wE('lahap'), satu: w('satu'), suap1E: wE('suap'), dua: w('dua'), suap2E: wE('suap', 2), tiga: w('tiga'), suap3E: wE('suap', 3),
  tiba: w('tibatiba'), ada: w('ada'), dingin: w('dingin'), pinggang: w('pinggangnya'), pinggangE: wE('pinggangnya'), la4: w('la', 4), menunduk: w('menunduk'), menundukE: wE('menunduk'), gasp: 34.42, sesuatu: w('sesuatu'), panjang: w('panjang'), menjuntai: w('menjuntai'), dari: w('dari'), bajunyaE: wE('bajunya'),
  tolong: w('tolong'), tolongE: wE('kakek', 4), ususku2: w('ususku', 2), turun3E: wE('turun', 4), ususku3: w('ususku', 3), bergerak: w('bergerak'), bergerakE: wE('bergerak'), kakek5: w('kakek', 5), datang: w('datang'), angkat: w('mengangkat'), baju2: w('bajunya', 2), baju2E: wE('bajunya', 2), plop: w('plop'), plopE: wE('plop'), seekor: w('seekor'), gurita: w('gurita'), menempel: w('menempel'), pinggang2E: wE('pinggangnya', 2), tawaK: 48.12,
  itu: w('itu', 2), bukan: w('bukan'), la5: w('la', 5), udi5E: wE('udi', 5), itu2: w('itu', 3), gurita2: w('gurita', 2), dari2: w('dari', 2), ember2: w('ember', 2), kakek6E: wE('kakek', 6), makan4: w('makan', 4), tidak: w('tidak'), usus: w('usus'), turun5E: wE('turun', 5),
  tapi: w('tapi'), kakimu: w('kakimu'), kesemutan: w('kesemutan'), kesemutanE: wE('kesemutan'), dan2: w('dan', 2), mudah: w('mudah'), terjatuh: w('terjatuh'), terjatuhE: wE('terjatuh'), jadi: w('jadi'), makan5E: wE('makan', 5), duduklah: w('duduklah'), tenangE: wE('tenang'),
  mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), duduk4: w('duduk', 2), baik2E: wE('baik', 2), makan6E: wE('makan', 6), itu5: w('itu', 5), pentingE: wE('penting'), desah: 72.32,
  sejak: w('sejak'), la6: w('la', 6), selalu: w('selalu'), duduk5: w('duduk', 3), duduk5E: wE('duduk', 3), dan3: w('dan', 3), guritanyaE: wE('guritanya'), sudah: w('sudah', 2), laut: w('laut'), lautE: wE('laut'), masih: w('masih'), rindu: w('rindu'), pinggang3: w('pinggang'), akhirE: wE('udi', 7)};
/** the bucket goes down on the deck; he squats; the arm sneaks out of the bucket; it is under the shirt */
export const TARUH: [number, number] = [8.42, 8.78], JONGKOK: [number, number] = [T.ia + 0.0, T.ia + 0.32], JULUR: [number, number] = [24.9, 28.9], PINDAH = 29.35;
/** he jumps up; the arm drops out from under the hem; the shirt goes up; PLOP */
export const BERDIRI: [number, number] = [T.gasp - 0.02, T.gasp + 0.16], KELUAR: [number, number] = [T.menunduk - 0.05, T.gasp + 0.25], SINGKAP = T.plop - 0.14, PLOP = T.plop + 0.02;
/** he falls on his bottom; he sits down cross-legged with his plate */
export const JATUH: [number, number] = [T.terjatuh - 0.02, T.terjatuh + 0.32], SILA = T.duduklah + 0.02;
