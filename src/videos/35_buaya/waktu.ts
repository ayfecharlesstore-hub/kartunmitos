// KEY TIMES on the voice clock (from the word timings), shared by stage, look, takes and sfx.
import {WORDS} from './timeline';
const idx = (word: string, n: number): number => { let k = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].toLowerCase().replace(/[^a-z]/g, '') === word && ++k === n) return i; throw new Error(`word ${word}#${n}`); };
export const w = (word: string, n = 1): number => WORDS[idx(word, n)][1], wE = (word: string, n = 1): number => WORDS[idx(word, n)][2];
export const T = {jangan: w('jangan'), menyebut: w('menyebut'), buaya: w('buaya'), sungaiE: wE('sungai'), nanti: w('nanti'), datangE: wE('datang'),
  pagi: w('pagi'), igo: w('igo'), kakek: w('kakek'), memancing: w('memancing'), sampanE: wE('sampan'), sungainya: w('sungainya'), lebarE: wE('lebar'), airnya: w('airnya'), tenangE: wE('tenang'),
  kakek2: w('kakek', 2), berbisik: w('berbisik'), di: w('di', 3), sungai2E: wE('sungai', 2), jangan2: w('jangan', 2), buaya2: w('buaya', 2), igo2E: wE('igo', 2), nanti2: w('nanti', 2), merasa: w('merasa'), dipanggilE: wE('dipanggil'),
  tawa: 23.31, kalau: w('kalau'), datang2E: wE('datang', 2), kusuruh: w('kusuruh'), antreE: wE('antre'), kek: w('kek'), kekE: wE('kek'), igo3: w('igo', 3), berdiri: w('berdiri'), berteriakE: wE('berteriak'),
  bua1: w('buayaaa'), bua1E: wE('buayaaa'), sini: w('sini'), bua2: w('buayaaa', 2), bua2E: wE('buayaaa', 2), duk: w('duk'), dukE: wE('duk'), sampan3: w('sampan', 2), bergoyang: w('bergoyang'), bergoyangE: wE('bergoyang'), gasp: 37.24,
  samping: w('samping'), sampan4E: wE('sampan', 3), muncul: w('muncul'), punggung: w('punggung'), panjangE: wE('panjang'), gelap: w('gelap'), kasar: w('kasar'), bergerigi: w('bergerigi'), bergerigiE: wE('bergerigi'),
  kakek3: w('kakek', 3), kakek3E: wE('kakek', 3), buayanya: w('buayanya', 2), datang3E: wE('datang', 3), ampun: w('ampun'), aku: w('aku'), bercandaE: wE('bercanda'), ini: w('ini'), ambil: w('ambil'), semua: w('semua'), ikankuE: wE('ikanku'),
  igo4: w('igo', 4), melempar: w('melempar'), satu3E: wE('satu', 2), kakek4: w('kakek', 4), mengetuk: w('mengetuk'), dayungE: wE('dayung'), tok1: w('tok', 1), tok2: w('tok', 2), tok3: w('tok', 3), tok3E: wE('tok', 3), tawa2: 58.41,
  buaya4: w('buaya', 4), bunyinya: w('bunyinya'), igo5E: wE('igo', 5), ini2: w('ini', 2), batang: w('batang'), hanyutE: wE('hanyut'), menyebut2: w('menyebut', 2), tidak: w('tidak'), buaya5E: wE('buaya', 5),
  tapi: w('tapi'), kita: w('kita'), tenang2: w('tenang', 2), waspadaE: wE('waspada'), kalau2: w('kalau', 2), berdiri2: w('berdiri', 2), sampan5E: wE('sampan', 4), sampannya: w('sampannya'), terbalik: w('terbalik'), terbalikE: wE('terbalik'),
  mungkin: w('mungkin'), mitosE: wE('mitos'), tapi2: w('tapi', 2), hati: w('berhatihati'), sungai5E: wE('sungai', 4), itu5: w('itu', 4), pentingE: wE('penting'),
  sejak: w('sejak'), igo6: w('igo', 6), duduk: w('duduk'), tenang3E: wE('tenang', 3), dan: w('dan', 6), kayunyaE: wE('kayunya'), sekarang: w('sekarang'), bangku: w('bangku'), rumahE: wE('rumah'), namanya: w('namanya', 2), si: w('si'), siE: wE('buaya', 6)};
/** Igo gets up on the bench; the dark shape glides in; the bump; he drops back; the back rises; he scoots to Kakek and away again; the log turns over */
export const BANGUN: [number, number] = [T.berdiri - 0.1, T.berdiri + 0.4], BAYANG: [number, number] = [T.bua2E - 0.1, T.duk], JATUH: [number, number] = [T.duk + 0.06, T.duk + 0.42];
export const MUNCUL: [number, number] = [T.muncul - 0.3, T.punggung + 0.45], GESER: [number, number] = [T.kakek3 - 0.05, T.kakek3 + 0.4], BALIK: [number, number] = [T.ini2 - 0.05, T.batang + 0.45];
/** the four fish leave his hand */
export const LEMPAR = [T.melempar + 0.0, T.melempar + 0.42, T.melempar + 0.84, T.melempar + 1.26], TERBANG = 0.42, PANTUL = 0.3;
export const TOK = [T.tok1, T.tok2, T.tok3];
