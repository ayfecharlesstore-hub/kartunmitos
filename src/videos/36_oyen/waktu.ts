// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), memandikan: w('memandikan'), kucing: w('kucing'), rumahE: wE('rumah'), nanti: w('nanti'), turun: w('turun'), hujan: w('hujan'), lebatE: wE('lebat'),
  siang: w('siang'), langit: w('langit'), cerahE: wE('sekali'), mira: w('mira'), membawa: w('membawa'), baskom: w('baskom'), ke: w('ke'), tengahE: wE('tengah'), ia: w('ia'), memandikan2: w('memandikan', 2), oyen: w('oyen'), kucingnya: w('kucingnya'), penuh: w('penuh'), lumpurE: wE('lumpur'),
  atuk: w('atuk'), menegur: w('menegur'), pelanE: wE('pelan'), jangan2: w('jangan', 2), mandikan: w('mandikan'), rumah2E: wE('rumah', 2), mira2: w('mira', 2), nanti2: w('nanti', 2), hujan2: w('hujan', 2), lebat2E: wE('lebat', 2),
  tawa: 24.74, mana: w('mana'), tukE: wE('tuk'), awannya: w('awannya'), tidak: w('tidak'), adaE: wE('ada'), mira3: w('mira', 3), menggosok: w('menggosok'), oyen2: w('oyen', 2), busaE: wE('busa'),
  oyen3: w('oyen', 3), diam: w('diam'), sajaE: wE('saja', 2), matanya: w('matanya'), menyipit: w('menyipit'), menyipitE: wE('menyipit'), badannya: w('badannya'), mulai: w('mulai'), bergetarE: wE('bergetar'),
  tes1: w('tes'), tes2: w('tes', 2), tes2E: wE('tes', 2), gasp1: 38.94, gasp2: 39.91, air: w('air'), jatuh: w('jatuh'), hidung: w('hidung'), mira4E: wE('mira', 4), lalu: w('lalu'), derasE: wE('deras'), hujan3: w('hujan', 3), turun3: w('turun', 3), rumah3E: wE('rumah', 3),
  atuk2: w('atuk', 2), hujannya: w('hujannya'), datangE: wE('datang'), maaf: w('maaf'), awan: w('awan'), awanE: wE('awan'), aku: w('aku'), oyen4E: wE('oyen', 4),
  mira5: w('mira', 5), menutup: w('menutup'), kepalanya: w('kepalanya'), kepalanyaE: wE('kepalanya'), kosongE: wE('kosong'), atuk3: w('atuk', 3), membuka: w('membuka'), jendelaE: wE('jendela'), diluar: w('di', 5), matahari: w('matahari'), terangE: wE('terang'),
  itu2: w('itu', 2), bukan: w('bukan'), hujan4E: wE('hujan', 4), mira6E: wE('mira', 6), itu3: w('itu', 3), oyen5E: wE('oyen', 5), sedang: w('sedang'), mengibaskan: w('mengibaskan'), bulunya: w('bulunya'), bulunyaE: wE('bulunya'), tawa2: 66.2, tawa2E: 67.0,
  memandikan4: w('memandikan', 4), tidak2: w('tidak', 2), hujan5E: wE('hujan', 5), tapi: w('tapi'), dalam: w('dalam', 4), rumah4E: wE('rumah', 4), lantainya: w('lantainya'), basah: w('basah'), licinE: wE('licin'), kamu: w('kamu'), terpeleset: w('terpeleset'), terpelesetE: wE('terpeleset'), jadi2: w('jadi', 2), mandikan2: w('mandikan', 2), halaman: w('halaman'), halamanE: wE('halaman'),
  mungkin: w('mungkin', 2), mitosE: wE('mitos'), tapi2: w('tapi', 2), menjaga: w('menjaga'), lantai: w('lantai'), keringE: wE('kering'), itu5: w('itu', 5), pentingE: wE('penting'),
  sejak: w('sejak'), mira7: w('mira', 7), selalu: w('selalu'), memandikan5: w('memandikan', 5), halaman2: w('halaman', 2), halaman2E: wE('halaman', 2), dan: w('dan', 2), atuk4: w('atuk', 4), jalil4E: wE('jalil', 3), setiap: w('setiap'), oyen7: w('oyen', 7), selesai: w('selesai'), mandiE: wE('mandi'), ia2: w('ia', 2), langsung: w('langsung'), membuka2: w('membuka', 2), payungE: wE('payung')};
/** Mira puts the basin down; lifts Oyen into it; the suds close over him; the shaking (the rain) from / to; the suds burst */
export const TARUH: [number, number] = [12.75, 13.2], ANGKAT: [number, number] = [28.05, 28.78], GUNUNG: [number, number] = [36.05, 36.95];
export const HUJAN: [number, number] = [T.lalu - 0.15, 65.75], PECAH = T.itu3 + 0.02;
/** the basin on her head / off again; the shutters; he walks to the window and back; she slips; mopping */
export const PAKAI: [number, number] = [T.menutup - 0.3, T.kepalanya + 0.12], LEPAS: [number, number] = [67.0, 67.5], BUKA: [number, number] = [T.membuka + 0.05, T.jendelaE - 0.05];
export const KE_J: [number, number] = [54.35, 55.45], DARI_J: [number, number] = [59.05, 60.05], PEL: [number, number] = [T.menjaga - 0.2, T.pentingE - 0.1];
/** the yard: he hops out of the basin, the umbrella opens, he shakes */
export const KELUAR: [number, number] = [T.setiap + 0.35, T.setiap + 0.85], PAYUNG = T.membuka2 + 0.1, KIBAS2: [number, number] = [T.membuka2 + 0.38, 97.5];
