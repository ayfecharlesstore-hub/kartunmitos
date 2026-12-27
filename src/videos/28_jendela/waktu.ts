// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), keluar: w('keluar'), masuk: w('masuk'), jendelaE: wE('jendela'), nanti: w('nanti'), kemalingan: w('kemalingan'), kemalinganE: wE('kemalingan'),
  sore: w('sore'), utuh: w('utuh'), malas: w('malas'), memutar: w('memutar'), pintuE: wE('pintu'), hup: w('hup'), melompat: w('melompat'), dapur: w('dapur'), dapurE: wE('dapur'),
  nini: w('nini'), pelanE: wE('pelan'), lewat2: w('lewat', 3), utuh2E: wE('utuh', 2), nanti2: w('nanti', 2), rumah: w('rumah'), maling2E: wE('kemalingan', 2), tawa: 19.8, ah: w('ah'), niniE2: wE('nini', 2), memang: w('memangnya'), maling: w('maling'), meniru: w('meniru'), akuE: wE('aku'),
  utuh3: w('utuh', 3), melompat2: w('melompat', 2), keluar2E: wE('keluar', 2), lalu: w('lalu'), masuk2: w('masuk', 2), lagiE: wE('lagi'), sampai: w('sampai'), malamE: wE('malam'), jendelanya: w('jendelanya'), lupa: w('lupa'), ditutupE: wE('ditutup'),
  tengah: w('tengah'), terdengar: w('terdengar'), dapur2E: wE('dapur', 2), krek1: w('krek'), krek2: w('krek', 2), gasp: 35.52, ada: w('ada'), bayangan: w('bayangan'), mejaE: wE('meja'), tolong: w('tolong'), adaMaling: w('ada', 2), malingE: wE('maling', 2), pisang: w('pisang'), dicuri: w('dicuri'), dicuriE: wE('dicuri'),
  nini4: w('nini', 4), datang: w('datang'), menyalakan: w('menyalakan'), lampu: w('lampu'), kekeh: 44.17, lihat: w('lihat'), malingnyaE: wE('malingnya'), utuh4: w('utuh', 4), itu: w('itu', 2), seekor: w('seekor'), monyet: w('monyet'), monyetE: wE('monyet'),
  lewat4: w('lewat', 4), tidak: w('tidak'), maling4E: wE('maling', 3), tapi: w('tapi'), jendela3: w('jendela', 4), ditutup2E: wE('ditutup', 2), membuat: w('membuat'), siapa: w('siapa'), mudah: w('mudah'), masuk3E: wE('masuk', 3), lagi2: w('lagi', 2), melompat3: w('melompat', 3), bisa: w('bisa'), jatuh: w('jatuh'), jatuhE: wE('jatuh'),
  mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), menutup: w('menutup'), mengunci: w('mengunci'), jendela6E: wE('jendela', 6), itu4: w('itu', 4), pentingE: wE('penting'), desah: 67.65,
  sejak: w('sejak'), utuh5: w('utuh', 5), selalu: w('selalu'), pintu3E: wE('pintu', 3), dan: w('dan', 3), monyetnyaE: wE('monyetnya'), besok: w('besoknya'), datang2: w('datang', 2), lagi4E: wE('lagi', 3), tapi3: w('tapi', 3), ketuk: w('mengetuk'), duluE: wE('dulu', 2)};
/** he leaps onto the sill (outside), down into the kitchen, out again, in again: [take-off, landing] */
export const NAIK: [number, number] = [T.hup - 0.02, T.hup + 0.36], TURUN: [number, number] = [T.melompat + 0.02, T.melompat + 0.42], KELUAR: [number, number] = [T.melompat2 + 0.06, T.melompat2 + 0.62], MASUK: [number, number] = [T.masuk2 - 0.2, T.masuk2 + 0.36];
/** night falls; the lamp goes out when they have left; the lamp comes on */
export const MALAM: [number, number] = [T.sampai - 0.1, T.sampai + 1.0], PADAM = 30.35, NYALA = T.lampu - 0.04;
/** the thief takes a fritter; the food cover is lifted off it */
export const AMBIL = T.pisang + 0.2, ANGKAT: [number, number] = [T.monyet - 0.3, T.monyet + 0.06];
/** the shutters close, the bar turns */
export const TUTUP: [number, number] = [T.menutup - 0.02, T.menutup + 0.5], KUNCI: [number, number] = [T.mengunci + 0.05, T.mengunci + 0.36];
/** the front door: opens for Utuh, closes behind him; the monkey knocks three times; it opens */
export const BUKA: [number, number] = [T.selalu - 0.25, T.selalu + 0.12], TUTUP_P: [number, number] = [T.pintu3E + 0.08, T.pintu3E + 0.42], TOK = [T.ketuk + 0.02, T.ketuk + 0.27, T.ketuk + 0.52], BUKA2: [number, number] = [T.duluE + 0.02, T.duluE + 0.3];
