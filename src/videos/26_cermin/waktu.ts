// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), bercermin: w('bercermin'), hujan: w('hujan'), nanti: w('nanti'), petir: w('petir'), sore: w('sore'), hujan2: w('hujan', 2), laila: w('laila'), cermin: w('cermin'), dekat: w('dekat'), jendelaE: wE('jendela'),
  maklong: w('mak'), pelanE: wE('pelan'), tutup: w('tutup'), nanti2: w('nanti', 2), pesanE: wE('petir', 2), tawa: 19.1, ah: w('ah'), memang: w('memangnya'), petir3: w('petir', 3), dandanE: wE('berdandan', 2),
  laila3: w('laila', 3), menepuk: w('menepuk'), pipiE: wE('pipinya'), tebal: w('tebal'), sekaliE: wE('sekali'), wajah: w('wajahnya'), tepungE: wE('tepung'), tiba: w('tibatiba'), lampu: w('lampu'), padam: w('padam'), padamE: wE('padam'), petir4: w('petir', 4), menyalaE: wE('menyala'), gasp: 34.74,
  di: w('di', 2), ada: w('ada'), wajah2: w('wajah'), menatap: w('menatapnya'), menatapE: wE('menatapnya'), tolong: w('tolong'), hantu: w('hantu'), tolongE: wE('cermin', 3), datang: w('datang'), senter: w('senter'), senterE: wE('senter'), tawaM: 44.25,
  itu: w('itu', 2), bukan: w('bukan'), lailaE4: wE('laila', 4), itu3: w('itu', 3), bedakmu: w('bedakmu'), bedakmuE: wE('bedakmu'), cermin4: w('cermin', 4), memanggil: w('memanggil'), petir5E: wE('petir', 5), tapi: w('tapi'), petir6: w('petir', 6), jauhi: w('jauhi'), jendela2E: wE('jendela', 2), dan: w('dan'), menyentuh: w('menyentuh'), alat: w('alat'), kabelE: wE('kabel'),
  mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), hati: w('berhatihati'), petir7E: wE('petir', 7), itu5: w('itu', 5), tetap: w('tetap'), pentingE: wE('penting'), sigh: 64.62, sejak: w('sejak'), laila5: w('laila', 5), menjauh: w('menjauh'), jendela3E: wE('jendela', 3), petir8: w('petir', 8), petir8E: wE('petir', 8), dan2: w('dan', 2), bedaknyaE: wE('bedaknya'), sekarang: w('sekarang'), dipakai: w('dipakai'), tipis: w('tipistipis'), akhirE: wE('saja')};
/** the power goes on "padam"; the lamp is back once the misunderstanding is cleared up */
export const PADAM = T.padam + 0.12, NYALA = 49.05;
/** the strikes: into the old mirror; outside the window; the two flashes while Mak Long explains and on the later day */
export const K_LEG = T.petir + 0.02, K_PETIR = T.petir4 + 0.02, K_PETIR2 = T.ada - 0.1, K_JAUH = T.petir6 + 0.02, K_AKHIR = 65.98, K_AKHIR2 = T.petir8 + 0.04;
/** Mak Long switches the torch on */
export const SENTER = T.senter + 0.02;
/** the powder: the first pat that shows, thick */
export const B1 = T.menepuk + 0.05, B2 = T.pipiE - 0.05, B3 = T.sekaliE - 0.35;
