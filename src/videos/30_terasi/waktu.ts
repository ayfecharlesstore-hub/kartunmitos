// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), membakar: w('membakar'), malam: w('malam'), jumatE: wE('jumat'), nanti: w('nanti'), didatangi: w('didatangi'), harimau: w('harimau'), jadiE: wE('jadijadian'),
  malamItu: w('malam', 2), galuh: w('galuh'), ingin: w('ingin'), makan: w('makan'), sambalE: wE('sambal'), ia: w('ia'), menyalakan: w('menyalakan'), tungkuE: wE('tungku'), lalu: w('lalu'), membakar2: w('membakar', 2), terasi2E: wE('terasi', 2),
  kai: w('kai'), menegur: w('menegur'), pelanE: wE('pelan'), ini: w('ini'), jumat2: w('jumat', 2), galuh2E: wE('galuh', 2), nanti2: w('nanti', 2), harimau2: w('harimau', 2), datangE: wE('datang'), tawa: 22.33, ah: w('ah'), kai2E: wE('kai', 2), memang: w('memangnya'), suka: w('suka'), sambal2E: wE('sambal', 2),
  galuh3: w('galuh', 3), mengipas: w('mengipas'), terasinyaE: wE('terasinya'), asapnya: w('asapnya'), mengepulE: wE('mengepul'), baunya: w('baunya'), rumah: w('rumah'), tetanggaE: wE('tetangga'),
  tiba: w('tibatiba'), terdengar: w('terdengar'), luarE: wE('luar'), grr1: w('grrr'), grr2: w('grrr', 2), gasp: 41.53, bayangan: w('bayangan'), besar: w('besar'), muncul: w('muncul'), dindingE: wE('dinding'),
  tolong: w('tolong'), harimaunya: w('harimaunya'), dia: w('dia'), makan2: w('makan', 2), akuE: wE('aku'), kai4: w('kai', 4), datang3: w('datang', 3), membuka: w('membuka'), pintuE: wE('pintu'), meong: w('meong'), meongE: wE('meong'),
  seekor: w('seekor'), masuk: w('masuk'), dapurE: wE('dapur'), tawa2: 55.41, tawa2E: 56.45, itu: w('itu', 2), galuh4E: wE('galuh', 4), dia2: w('dia', 2), terasimuE: wE('terasimu'),
  sebetulnya: w('sebetulnya'), bau: w('bau'), tidak: w('tidak'), memanggil: w('memanggil'), jadi3E: wE('jadijadian', 3), tapi: w('tapi'), baunya2: w('baunya', 2), mengganggu: w('mengganggu'), sedang: w('sedang'), istirahatE: wE('beristirahat'), atau: w('atau'), ibadahE: wE('beribadah'),
  dan2: w('dan', 2), api: w('api'), tidak2: w('tidak', 2), boleh: w('boleh'), anak: w('anakanak'), sendirianE: wE('sendirian'), mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), menjaga: w('menjaga'), tetangga3E: wE('tetangga', 3), itu4: w('itu', 4), pentingE: wE('penting'),
  sejak: w('sejak'), galuh5: w('galuh', 5), membakar3: w('membakar', 3), siang: w('siang'), ditemani: w('ditemani'), saman3E: wE('saman', 3), dan3: w('dan', 3), harimaunya3: w('harimaunya', 3), harimaunya3E: wE('harimaunya', 3), selalu: w('selalu'), datang4: w('datang', 4), awalE: wE('awal'), membawa: w('membawa'), piring: w('piring'), sendiriE: wE('sendiri')};
/** the fire catches; the skewer is laid on the fire */
export const NYALA = T.menyalakan + 0.5, TARUH = T.terasi2E - 0.12;
/** the cat: leaps on the sill, turns round when the door opens, leaves the sill, walks in at the door */
export const NAIK: [number, number] = [T.bayangan + 0.05, T.besar + 0.2], BUKA: [number, number] = [T.membuka + 0.12, T.pintuE - 0.05], TURUN: [number, number] = [T.meongE + 0.55, T.meongE + 0.85], MASUK: [number, number] = [T.meongE + 1.0, 55.3];
/** the bright day: the cat walks in with its plate, puts it down */
export const DATANG: [number, number] = [T.harimaunya3E - 0.1, T.awalE + 0.12], LETAK = T.membawa + 0.12;
