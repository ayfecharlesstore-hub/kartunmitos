// Cut-out character parts (Ricks-Clips / flat-cartoon look): every body part is painted ONCE into its own Canvas2D
// texture (cached by key) and mounted on an alpha-tested plane by rig.tsx. Units are metres; canvas drawings use a
// y-DOWN frame whose origin is the part's pivot (anchor).
import * as THREE from 'three';
export const INK = '#241726';

// ---------- skeleton (metres, adult, before Look.scale) ----------
export const SK = {
  T: 0.18, S: 0.18, FH: 0.035,          // FACES: thigh, shin, ankle height - legs ~0.8 head heights (RC 0.6-0.9; was 0.30/0.29 = 1.3-1.6)
  HX: 0.06,                             // hip half spacing (front view; narrower body)
  NECK: 0.49, HC: 0.205,                // neck pivot above hips, head centre above neck
  SX: 0.135, SY: 0.375,                 // shoulder (front view) relative to hips (arms hug the narrower body)
  UA: 0.215, FA: 0.2,                   // upper arm, forearm (hands hang at the hip line, not the knees)
  RX: 0.258, RY: 0.252,                 // FACES: head radii - white ball, h:w ~0.96 after SHAPES (RC 0.9-1.05)
  TOP: 0.56, BOT: 0.075,                // body top above hips / bottom below hips
};
/** FACES: leg length removed vs the old rig (m) - in-car seats and props that sat on the old hip height move up/down by this */
export const LEG_DROP = 0.23;
/** ENGINE v1.1: props sized to the short-legged cast. Shopping cart scale (handle 1.0 m -> 0.65 m, just above the hips; heads stay above the basket) */
export const CART_K = 0.65;
/** FACES: every head is an unlit near-white ball (RC #fcf7f4, luma 0.97-1.0); Look.skin is kept for big bare arms only */
export const FACE = '#fdf9f6';
const OUT = 0.0135;                     // main outline width (m) ~2.8% of head width (reference 2.5-3.2%)
const INK_DX = 0.005, INK_DY = 0.007;   // SHAPE: brush weight - ink is heavier on the lower/back edge (offset ink under the fill)
const LIMB = '#3a2a2c';                 // stick limbs (reference: dark sticks + ball hands)
const LIMB_INK = 0.0105;                // limb/hand/foot outline (was 9 mm)

export type Who = 'goldman' | 'woman' | 'man' | 'grandma' | 'youngman' | 'youngwoman' | 'shopper' | 'shopper2' | 'kid' | 'magee' | 'preacher' | 'rancher' | 'cop'
  | 'lalbihari' | 'chacha' | 'babu' | 'patni' | 'gramin1' | 'gramin2' | 'gramin3' | 'gramin4' | 'gramin5' | 'gramin6'
  | 'darto' | 'narti' | 'pakrt' | 'tetangga1' | 'tetangga2' | 'tetangga3' | 'nenek' | 'tuyul' | 'bocah1' | 'bocah2'
  | 'udin' | 'peronda1' | 'peronda2' | 'kakek' | 'ibu1' | 'ibu2' | 'ibu3' | 'pemuda' | 'gadis' | 'bapak' | 'anak1' | 'anak2' | 'anak3' | 'kala'
  | 'udinkecil' | 'karyo' | 'bukaryo' | 'joko' | 'penjaga' | 'nyiroro' | 'guru' | 'doni' | 'murid1' | 'murid2' | 'murid3' | 'murid4' | 'murid5' | 'murid6' | 'murid7' | 'murid8' | 'murid9'
  | 'rina'
  | 'tono' | 'bayu' | 'bidan'
  | 'lala' | 'rian' | 'karso' | 'makjoko'
  | 'sari' | 'bima' | 'darmo'
  | 'jaka' | 'jakasetengah' | 'jakacaping' | 'karto'
  | 'tole' | 'tolepj' | 'rinakk' | 'rinapj' | 'mbahuti'
  | 'sinta' | 'sintapj' | 'sintakebaya' | 'ibusinta' | 'bapaksinta' | 'pengantin'
  | 'bimo' | 'bimobasah'
  | 'dewi' | 'dewipj' | 'nenekdewi'   // kuku (engine v4.7)
  | 'raka' | 'kaksari' | 'ijah' | 'paktani'   // nasi (engine v3.6, merged in v4.3; nasi's Sari renamed kaksari)
  | 'dimas' | 'putri' | 'bayusmp' | 'smp1' | 'smp2' | 'smp3' | 'smp4'
  | 'dimaslg' | 'dimaslgsd' | 'ayah'
  | 'iburaka' | 'busri'
  | 'baso' | 'basokaget' | 'basobiru' | 'pamandaeng' | 'basolama' | 'basolamakaget' | 'tetuabugis'   // merah (engine v5.1)
  | 'kadek' | 'kadekbasah' | 'kadekrapi' | 'dadongsari' | 'kadeklama' | 'kadeklamabotak' | 'tetuabali' | 'temankadek'   // keramas (engine v5.2)
  | 'udincs' | 'udincssd' | 'emak' | 'buguru' | 'mbahceker' | 'bocahceker'   // ceker (engine v5.0)
  | 'laila' | 'lailakaget' | 'lailacermin' | 'maklong' | 'maklongcermin' | 'melurlama' | 'melurkaget' | 'melurlamacermin' | 'tetuamelayu' | 'tetuamelayucermin'   // cermin (engine v5.3): ...cermin = the mirror twin of the same person
  | 'jaya' | 'jayabersih' | 'inaqsari' | 'papuq' | 'bocahsasak'   // mandi (engine v5.4): Jaya (blue football kaos no. 7 / the clean yellow one), his mother Inaq Sari, the legend's Papuq and boy
  | 'laudi' | 'kakekamir' | 'tetuabuton' | 'bocahbuton'   // jongkok (engine v5.6): La Udi (lime kaos, curls), Kakek Amir the fisherman (straw hat, white beard), the legend's elder and boy
  | 'utuh' | 'niniijah' | 'kaibanjar' | 'bocahbanjar' | 'malinglama'   // jendela (engine v5.5): Utuh (turquoise striped kaos), his grandmother Nini Ijah (purple kebaya, green sasirangan cloth), the legend's Kai, boy and thief
  | 'awang' | 'nektimah' | 'bujangmelayu'   // jemur (engine v5.8): Awang (tomato-red kaos, blue shorts, side-swept hair), his grandmother Nek Timah (cream tudung, green baju kurung, glasses), the legend's youth
  | 'galuh' | 'kaisaman' | 'amangudin' | 'acilmina' | 'datubanjar' | 'pemudabanjar'   // terasi (engine v5.7): Galuh (raspberry sasirangan dress, topknot), her grandfather Kai Saman (burgundy peci, white moustache, glasses), the neighbours Amang Udin and Acil Mina, the legend's Datu and youth
  | 'tonokp' | 'tinikp' | 'tinitp' | 'mbahkarso' | 'simbahjw' | 'bocahjwa' | 'bocahjwi'   // monyet (engine v5.9): Tono (green kaos), his little sister Tini (violet dotted dress, pigtails; with / without her polka-dot flower hat), grandfather Mbah Karso (lurik, blangkon), the legend's elder, boy and girl
  | 'buyung' | 'atukleman'   // hutan (engine v6.0): Buyung (sunny yellow kaos, crimson shorts, blue pack), his grandfather Atuk Leman (violet baju, gold sarung, crimson tanjak, white beard, a coil of rotan over the shoulder)
  | 'ujang' | 'abahsarta' | 'mangdadang' | 'bocahsunda' | 'tetuasunda'   // mangga (engine v6.6): Ujang (violet kaos, lemon stripe, orange shorts), his grandfather Abah Sarta (indigo iket, white beard, black baju), the neighbour Mang Dadang (straw hat, moustache, tomato kaos, broad); the sepia legend's boy and elder
  | 'amat' | 'amatbasah' | 'nekleha'   // api (engine v6.5): Amat (yellow kaos, red stripe, big sky-blue shorts; basah = the shorts soaked by a bucket of water), Nek Leha (white bun, glasses, pink dress with a gold motif)
  | 'rizal' | 'amak' | 'eteknur' | 'anakminang' | 'tetuaminang'   // pesan (engine v6.4): Rizal (turquoise kaos, white stripe, tufts), Amak (gold hijab, red dress with a gold motif), Etek Nur (teal hijab, violet dress); the sepia legend's boy and elder (black destar)
  | 'mira' | 'atukjalil'   // oyen (engine v6.3): Mira (pink-red kaos, two pigtails with yellow ribbons), Atuk Jalil (sky-blue teluk belanga, gold songket sarung, black peci with a gold band, white beard)
  | 'igo' | 'kakeklunsa' | 'anaktaman' | 'tetuataman'   // buaya (engine v6.2): Igo (red kaos, yellow stripe, tousled hair), his grandfather Kakek Lunsa (golden shirt with a red Dayak motif, a red headcloth, white beard); two people of the legend
  | 'anakbugis' | 'datukbugis' | 'pakdaeng' | 'becce' | 'neneksitti'   // tangga (engine v6.1): Becce (teal dress, orange sarong, pigtails with red ribbons), her grandmother Nenek Sitti (purple baju, red sarong, gold sash, white bun)
  | 'ucup' | 'buderatmi';   // kukusan (engine v4.9): Ucup (kid, orange singlet), Bude Ratmi (blue batik daster, dark bun)
    // payung (engine v4.8)   // foto (engine v3.7, merged in v4.3; foto's Bayu renamed bayusmp)   // sapu (engine v4.2): Sinta (daster / pyjamas / bride in the dream), her Ibu, her Bapak (thick beard), the dream groom (beard to the belly)
    // biji (engine v4.1): Tole, his big sister Rina (day / pyjamas), Mbah Uti   // beringin (engine v4.0): Jaka the goat herder (sarung; torn half sarung; with a caping), Mbah Karto the balai desa keeper   // nisan (engine v3.9): Sari, Bima, Mbah Darmo the juru kunci makam   // pelangi (engine v3.8): Lala, Rian, Pak Karso (caping farmer), Joko's Mak
  // bintit (engine v3.6): Tono (SD uniform), his big brother Mas Bayu, Bu Bidan   // rezeki (engine v3.4): Rina the kue seller
export type View = 'front' | 'side' | 'back';
type HairStyle = 'part' | 'bob' | 'bun' | 'slick' | 'kid' | 'wave' | 'bald' | 'hijab' | 'panjang';   // panjang (engine v5.2): long hair down to the hips (rambutTex behind the body)
const LH = (L: {hairStyle: string}) => ['bob', 'wave', 'panjang'].includes(L.hairStyle);
type HatKind = 'fedora' | 'cloche' | 'cap' | 'boater' | 'peci' | 'mahkota' | 'caping' | 'udeng' | 'kupluk' | 'blangkon' | 'topibunga';
type Outfit = 'suit' | 'vest' | 'overalls' | 'dress' | 'kid' | 'kurta' | 'saree' | 'bare' | 'kaos';
export type Look = {
  skin: string; hair: string; hairStyle: HairStyle; hat?: HatKind; hatCol?: string; hatBand?: string;
  outfit: Outfit; main: string; second: string; accent: string; pants?: string; celana?: number; celanaBasah?: string;   // api (engine v6.5): height of the shorts' band (default 0.07); soaked shorts: the wet colour
  apron?: boolean; dots?: string; lace?: boolean;
  glasses?: boolean; mustache?: boolean; jacket?: string; bigArms?: boolean; scale?: number; headK?: number; wide?: number; shoe?: string;
  motif?: string; face?: string; ears?: boolean;   // Indonesia: batik motif colour, face tint (tuyul), big pointed ears
  // gerhana (engine v3.1): kaos extras, backpack straps, sarung over the shoulder, sarung skirt, raksasa fangs
  stripe?: string; num?: string; scoop?: boolean; bag?: string; sash?: string; sarung?: string; fangs?: boolean;
  /** beringin: the sarung is torn off at half its length (ragged edge, the shorts show below) */
  sarungCut?: boolean;
  /** sapu (engine v4.2): a beard drawn in front of the face, around the mouth: thick (brewok, below the chin) or long (down to the belly) */
  beard?: 'thick' | 'long'; beardCol?: string;
  /** ceker (engine v5.0): three tall tufts of hair standing up on a kid's crown; a red SD school tie */
  tuft?: boolean; tie?: string;
  /** jongkok (engine v5.6): a kid's head of tight curls (bumps all round the hair) */
  ikal?: boolean;
  /** jendela (engine v5.5): a cartoon burglar: black eye mask + stubble, ears seen from the front, stripes across the whole shirt */
  topeng?: boolean; telinga?: boolean; garis?: string;
  /** keramas (engine v5.2): a frangipani behind the ear; a sash tied round the waist over a kebaya; long hair wet (clumped strands, shine) */
  bunga?: boolean; selendang?: string; basah?: boolean; kamen?: string;
  /** merah (engine v5.1): the hair stands on end in long spikes (a lightning scare); a peci with hatBand = a Bugis songkok recca (woven gold band) */
  spike?: boolean;
  /** hutan (engine v6.0): a coil of rattan cane slung over the shoulder, across the chest */
  rotan?: boolean;
  /** cermin (engine v5.3): a ribbon bow on the hair (needs a tan `face` for the powder to show: PersonP.bedak) */
  pita?: string;
  /** monyet (engine v5.9): two pigtails with ribbons of this colour (hairStyle 'bun': no bun then); a lurik shirt: thin upright stripes on a kurta */
  kuncir?: string; lurik?: string;
  skirt?: string;   // cicak (engine v3.3): dress with a plain skirt colour below the belt (SD uniform: white blouse, red skirt)
};
// 1930s Oklahoma cast, palette kept to the set's oranges / teals / creams
export const LOOKS: Record<Who, Look> = {
  goldman: {skin: '#f7e4d2', hair: '#3a2a22', hairStyle: 'part', hat: 'fedora', hatCol: '#6b5240', hatBand: '#2a1f1a', outfit: 'suit', main: '#3d4a66', second: '#f4ead6', accent: '#d0532f', pants: '#2c3449', apron: true, glasses: true, shoe: '#2a1d1a'},
  woman: {skin: '#f8e6d6', hair: '#7a3b22', hairStyle: 'bob', hat: 'cloche', hatCol: '#2f6f73', hatBand: '#f2e3c0', outfit: 'dress', main: '#d0532f', second: '#f4ead6', accent: '#7a2f1c', dots: '#f2e3c0', shoe: '#4a2418'},
  man: {skin: '#f2d6bd', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#5a5866', outfit: 'overalls', main: '#ece0c6', second: '#4f7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'},
  grandma: {skin: '#f8e9dc', hair: '#dedbe4', hairStyle: 'bun', outfit: 'dress', main: '#8f6aa8', second: '#f7f0e2', accent: '#f2b234', lace: true, glasses: true, scale: 0.95, shoe: '#2a1d1a'},
  youngman: {skin: '#f0d2b6', hair: '#2a1f1a', hairStyle: 'slick', hat: 'boater', hatCol: '#e8c878', hatBand: '#d0532f', outfit: 'vest', main: '#f2b234', second: '#f4ead6', accent: '#2f6f73', pants: '#384a6b', shoe: '#3a2620'},
  youngwoman: {skin: '#fbeadb', hair: '#e0a040', hairStyle: 'wave', outfit: 'dress', main: '#3f9a8c', second: '#f4ead6', accent: '#2f6f73', dots: '#bfe3d8', scale: 0.97, shoe: '#7a3b22'},
  shopper: {skin: '#f7e4d2', hair: '#4a2a1e', hairStyle: 'bob', hat: 'cloche', hatCol: '#d0532f', hatBand: '#f2b234', outfit: 'dress', main: '#5b7fb5', second: '#f4ead6', accent: '#2c3449', dots: '#e9dcc0', shoe: '#2a1d1a'},
  shopper2: {skin: '#dcae8c', hair: '#1e1612', hairStyle: 'part', hat: 'fedora', hatCol: '#4a4a58', hatBand: '#d0532f', outfit: 'suit', main: '#a8443a', second: '#f4ead6', accent: '#2f6f73', pants: '#3a3a48', mustache: true, shoe: '#2a1d1a'},
  kid: {skin: '#f8e6d6', hair: '#7a4a2a', hairStyle: 'kid', hat: 'cap', hatCol: '#2f6f73', outfit: 'kid', main: '#f2b234', second: '#4a6a9a', accent: '#7a3b22', scale: 0.64, headK: 1.12, shoe: '#3a2620'},
  magee: {skin: '#f4dcc6', hair: '#b8b4b0', hairStyle: 'part', hat: 'fedora', hatCol: '#8a6a48', hatBand: '#3a2a1e', outfit: 'suit', main: '#6b5440', second: '#f4ead6', accent: '#b2391f', pants: '#4a3a2c', glasses: true, mustache: true, shoe: '#2a1d1a'},
  preacher: {skin: '#f2d4b8', hair: '#2a2024', hairStyle: 'part', hat: 'fedora', hatCol: '#26242c', hatBand: '#4a4650', outfit: 'suit', main: '#2b2a33', second: '#f8f4ea', accent: '#f8f4ea', pants: '#24232a', shoe: '#1a1618'},
  rancher: {skin: '#e2b48e', hair: '#6a4a2a', hairStyle: 'part', hat: 'fedora', hatCol: '#c89a5a', hatBand: '#6a3a1e', outfit: 'vest', main: '#8a5a32', second: '#e8d8b8', accent: '#b2391f', pants: '#4a5a7a', mustache: true, wide: 1.1, shoe: '#5a3a22'},
  cop: {skin: '#f0d0b2', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#26324e', outfit: 'suit', main: '#2e3c62', second: '#e8eaf0', accent: '#d8b040', pants: '#26324e', mustache: true, shoe: '#16161c'},
  // ---- India 1976-2003 (Azamgarh, U.P.) - kurta / saree outfits (engine v3) ----
  lalbihari: {skin: '#b9825a', hair: '#1e1612', hairStyle: 'part', outfit: 'kurta', main: '#f6f1e4', second: '#f6f1e4', accent: '#c9b48a', pants: '#e9e2d0', mustache: true, shoe: '#5a3a22'},
  chacha: {skin: '#a8734e', hair: '#8a8a8a', hairStyle: 'part', outfit: 'kurta', main: '#e0a93c', second: '#e0a93c', accent: '#7a3b22', pants: '#efe8da', jacket: '#5a3a2a', mustache: true, wide: 1.14, shoe: '#3a2620'},
  babu: {skin: '#c08a62', hair: '#2a1f1a', hairStyle: 'slick', outfit: 'suit', main: '#b8a06a', second: '#f4ead6', accent: '#7a3b22', pants: '#7d6e4a', glasses: true, mustache: true, shoe: '#2a1d1a'},
  patni: {skin: '#b98258', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#c8432a', second: '#f2b234', accent: '#f2b234', scale: 0.95, shoe: '#7a3b22'},
  gramin1: {skin: '#a87650', hair: '#1e1612', hairStyle: 'part', outfit: 'kurta', main: '#8fb8d0', second: '#8fb8d0', accent: '#2f6f73', pants: '#efe8da', mustache: true, shoe: '#3a2620'},
  gramin2: {skin: '#b98a62', hair: '#d8d4d0', hairStyle: 'part', outfit: 'kurta', main: '#ece2c8', second: '#ece2c8', accent: '#7a3b22', pants: '#efe8da', jacket: '#3d4a66', mustache: true, glasses: true, shoe: '#2a1d1a'},
  gramin3: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#3f9a8c', second: '#f2e3c0', accent: '#f2e3c0', scale: 0.94, shoe: '#5a3a22'},
  gramin4: {skin: '#a06a46', hair: '#1e1612', hairStyle: 'slick', outfit: 'kurta', main: '#c8dca0', second: '#c8dca0', accent: '#3f6a4a', pants: '#efe8da', shoe: '#3a2620'},
  gramin5: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#f2992a', second: '#b2391f', accent: '#b2391f', scale: 0.93, shoe: '#5a3a22'},
  gramin6: {skin: '#9a6644', hair: '#3a3030', hairStyle: 'part', outfit: 'kurta', main: '#e8b0a0', second: '#e8b0a0', accent: '#8a3a5a', pants: '#efe8da', jacket: '#7a3b22', mustache: true, wide: 1.08, shoe: '#2a1d1a'},
  // ---- Indonesia, kampung (engine v3): peci, hijab, batik, kebaya, tuyul ----
  darto: {skin: '#b98258', hair: '#1e1612', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', outfit: 'kurta', main: '#9a5a2c', second: '#9a5a2c', accent: '#f2d48a', pants: '#3a3430', motif: '#f2d48a', mustache: true, wide: 1.06, shoe: '#4a3022'},
  narti: {skin: '#c08a62', hair: '#2f6f73', hairStyle: 'hijab', outfit: 'dress', main: '#3f9a8c', second: '#e8f0e0', accent: '#2f6f73', scale: 0.95, shoe: '#5a3a22'},
  pakrt: {skin: '#b07a52', hair: '#2a1f1a', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', outfit: 'kurta', main: '#f4f0e6', second: '#f4f0e6', accent: '#c9b48a', pants: '#4a4a58', glasses: true, mustache: true, shoe: '#2a1d1a'},
  tetangga1: {skin: '#a87650', hair: '#1e1612', hairStyle: 'slick', outfit: 'kurta', main: '#d0532f', second: '#d0532f', accent: '#7a2f1c', pants: '#384a6b', shoe: '#3a2620'},
  tetangga2: {skin: '#c4936a', hair: '#d0532f', hairStyle: 'hijab', outfit: 'dress', main: '#f2b234', second: '#f4ead6', accent: '#b2391f', scale: 0.94, shoe: '#7a3b22'},
  tetangga3: {skin: '#9a6644', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#2f6f73', outfit: 'kurta', main: '#5b7fb5', second: '#5b7fb5', accent: '#f2e3c0', pants: '#3a3430', mustache: true, wide: 1.1, shoe: '#2a1d1a'},
  nenek: {skin: '#c09070', hair: '#dedbe4', hairStyle: 'bun', outfit: 'dress', main: '#e9dcc6', second: '#f7f0e2', accent: '#7a3b22', motif: '#7a3b22', lace: true, glasses: true, scale: 0.9, shoe: '#5a3a22'},
  tuyul: {skin: '#9fb39a', hair: '#7f9a80', hairStyle: 'bald', outfit: 'bare', main: '#9fb39a', second: '#f6f1e4', accent: '#f6f1e4', face: '#c9dcc4', ears: true, scale: 0.52, headK: 1.22, shoe: '#9fb39a'},
  bocah1: {skin: '#a87650', hair: '#1e1612', hairStyle: 'kid', outfit: 'kid', main: '#c8432a', second: '#f4ead6', accent: '#7a3b22', pants: '#384a6b', scale: 0.62, headK: 1.12, shoe: '#3a2620'},
  bocah2: {skin: '#b98258', hair: '#1e1612', hairStyle: 'bob', outfit: 'dress', main: '#f2b234', second: '#f4ead6', accent: '#c8432a', scale: 0.6, headK: 1.12, shoe: '#7a3b22'},
  // ---- gerhana (Indonesia, night eclipse): a city kid back home + a whole kampung of neighbours, each one different ----
  udin: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'slick', outfit: 'kaos', main: '#2f6fb0', second: '#f4f0e6', accent: '#f4f0e6', pants: '#384a6b', bag: '#c8432a', scale: 0.92, headK: 1.03, shoe: '#f4f0e6'},
  peronda1: {skin: '#9a6644', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#6a7a4a', second: '#f4f0e6', accent: '#3a3430', pants: '#3a3430', sash: '#8a3a2a', mustache: true, wide: 1.12, shoe: '#2a1d1a'},
  peronda2: {skin: '#b88660', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#26324e', outfit: 'kurta', main: '#3d4a66', second: '#3d4a66', accent: '#e8c060', pants: '#6a2a3a', jacket: '#5a3a2a', shoe: '#2a1d1a'},
  kakek: {skin: '#b98a62', hair: '#d8d4d0', hairStyle: 'part', hat: 'peci', hatCol: '#f4f0e6', outfit: 'kurta', main: '#f4f0e6', second: '#f4f0e6', accent: '#c9b48a', pants: '#3f5a4a', glasses: true, mustache: true, scale: 0.93, shoe: '#5a3a22'},
  ibu1: {skin: '#c08a62', hair: '#b8446a', hairStyle: 'hijab', outfit: 'dress', main: '#e86a8a', second: '#f8e6ec', accent: '#b8446a', dots: '#f6c8d6', scale: 0.94, shoe: '#5a3a22'},
  ibu2: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'bun', outfit: 'dress', main: '#f2b234', second: '#f4ead6', accent: '#7a3b22', motif: '#7a3b22', wide: 1.1, scale: 0.95, shoe: '#5a3a22'},
  ibu3: {skin: '#c4936a', hair: '#e8c040', hairStyle: 'hijab', outfit: 'dress', main: '#5b7fb5', second: '#eef2f8', accent: '#2c3449', scale: 0.94, shoe: '#2a1d1a'},
  pemuda: {skin: '#a87650', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#d0302a', second: '#f4f0e6', accent: '#f4f0e6', stripe: '#f4f0e6', num: '10', pants: '#f4f0e6', scale: 0.96, shoe: '#2a1d1a'},
  gadis: {skin: '#c4936a', hair: '#1e1612', hairStyle: 'wave', outfit: 'kaos', main: '#9a6ac8', second: '#f4f0e6', accent: '#f2b234', pants: '#2c3449', scale: 0.9, shoe: '#c8432a'},
  bapak: {skin: '#a06a46', hair: '#2a1f1a', hairStyle: 'part', outfit: 'kaos', main: '#f6f2ea', second: '#f6f2ea', accent: '#c9b48a', scoop: true, sarung: '#3f6a4a', mustache: true, wide: 1.18, shoe: '#3a2620'},
  anak1: {skin: '#a87650', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#f2b234', second: '#f4f0e6', accent: '#c8432a', stripe: '#c8432a', pants: '#2f6f73', scale: 0.6, headK: 1.12, shoe: '#3a2620'},
  anak2: {skin: '#b98258', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#8fb8d0', second: '#f4f0e6', accent: '#2f6f73', dots: '#f4f0e6', pants: '#8fb8d0', scale: 0.58, headK: 1.12, shoe: '#5a3a22'},
  anak3: {skin: '#c08a62', hair: '#1e1612', hairStyle: 'bob', outfit: 'dress', main: '#e86a8a', second: '#f4ead6', accent: '#f2b234', dots: '#f8d8e0', scale: 0.6, headK: 1.12, shoe: '#c8432a'},
  // ---- cicak (engine v3.3): kelas 4 SD, seragam merah-putih; Pak Guru in a batik shirt ----
  guru: {skin: '#a87650', hair: '#2a1f1a', hairStyle: 'part', outfit: 'kurta', main: '#2f5f8a', second: '#2f5f8a', accent: '#f2d48a', pants: '#3a3430', motif: '#f2d48a', glasses: true, mustache: true, wide: 1.04, shoe: '#2a1d1a'},
  karyo: {skin: '#a06a46', hair: '#5a5250', hairStyle: 'part', hat: 'peci', hatCol: '#1e1a1c', outfit: 'kaos', main: '#3f6a9a', second: '#f4f0e6', accent: '#2a3a52', pants: '#3a3430', sarung: '#7a3b22', mustache: true, wide: 1.08, scale: 0.97, shoe: '#2a1d1a'},
  bukaryo: {skin: '#b88660', hair: '#6a605a', hairStyle: 'bun', outfit: 'dress', main: '#c8602a', second: '#f4ead6', accent: '#7a3b22', motif: '#f2d48a', scale: 0.93, shoe: '#5a3a22'},
  joko: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#2fa84a', second: '#f4f0e6', accent: '#1f6a30', pants: '#30415e', scale: 0.66, headK: 1.1, shoe: '#2a1d1a'},
  penjaga: {skin: '#9a6a44', hair: '#1e1612', hairStyle: 'slick', hat: 'cap', hatCol: '#d0302a', outfit: 'kaos', main: '#f28a1a', second: '#f4f0e6', accent: '#d0302a', stripe: '#d0302a', pants: '#d0302a', scale: 0.98, shoe: '#2a1d1a'},
  nyiroro: {skin: '#f2d8c0', hair: '#1a1214', hairStyle: 'wave', hat: 'mahkota', hatCol: '#e8b830', outfit: 'saree', main: '#1f8a4a', second: '#e8c048', accent: '#e8c048', scale: 1.02, shoe: '#1f6a30'},
  udinkecil: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#f08a24', second: '#f4f0e6', accent: '#7a3b22', stripe: '#f4f0e6', num: '7', pants: '#2f5f9a', scale: 0.62, headK: 1.12, shoe: '#3a2620'},
  tono: {skin: '#b48058', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#f8f6f0', second: '#f8f6f0', accent: '#c8202a', stripe: '#c8202a', pants: '#c8202a', scale: 0.62, headK: 1.13, shoe: '#1e1a1c'},
  bayu: {skin: '#a87650', hair: '#1a1210', hairStyle: 'slick', outfit: 'kaos', main: '#3a5a9a', second: '#f4f0e6', accent: '#f2b234', num: '9', pants: '#6a6a72', scale: 0.98, shoe: '#2a1d1a'},
  bidan: {skin: '#c4936a', hair: '#f4f6f8', hairStyle: 'hijab', outfit: 'dress', main: '#f4f6f8', second: '#ffffff', accent: '#2a9a9a', dots: '#bfe8e8', glasses: true, scale: 0.94, shoe: '#f4f6f8'},
  // ---- pelangi (engine v3.8): Lala (yellow dress, pink hijab), Rian (blue striped kaos, glasses-free, red shorts),
  //      Pak Karso (old farmer: caping, worn blue shirt, grey moustache), Mak (Joko's mother: purple daster, cream hijab) ----
  lala: {skin: '#c4936a', hair: '#f08aa8', hairStyle: 'hijab', outfit: 'dress', main: '#f2c234', second: '#fbf2d6', accent: '#c8802a', dots: '#fbe6a0', scale: 0.6, headK: 1.12, shoe: '#c8432a'},
  rian: {skin: '#9a6644', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#3a7ac8', second: '#f4f0e6', accent: '#1f4a80', stripe: '#f4f0e6', pants: '#c8402a', scale: 0.63, headK: 1.11, shoe: '#3a2620'},
  karso: {skin: '#9a6644', hair: '#cfcac4', hairStyle: 'part', hat: 'caping', hatCol: '#e2c27a', outfit: 'kurta', main: '#5b86b5', second: '#5b86b5', accent: '#3a5a80', pants: '#4a3f36', mustache: true, scale: 0.94, shoe: '#5a3a22'},
  sari: {skin: '#c08a62', hair: '#3ab0a0', hairStyle: 'hijab', outfit: 'dress', main: '#e8506a', second: '#fbeef0', accent: '#a8304a', dots: '#fbd0da', scale: 0.6, headK: 1.12, shoe: '#5a3a7a'},
  bima: {skin: '#94603e', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#f2d23a', second: '#f4f0e6', accent: '#a8842a', stripe: '#2f6a9a', pants: '#5a4a3a', scale: 0.64, headK: 1.1, shoe: '#2a1d1a'},
  darmo: {skin: '#9a6a48', hair: '#e8e4de', hairStyle: 'part', hat: 'peci', hatCol: '#2a2228', outfit: 'kaos', main: '#ece6d6', second: '#ece6d6', accent: '#b8a888', sarung: '#4f6a5a', mustache: true, scale: 0.92, shoe: '#4a3020'},
  // ---- beringin (engine v4.0): Jaka (a village teen who herds goats: ochre kaos, green-checked sarung), the same with the sarung torn to half,
  //      the same with a caping hat (the next day, out in the sun); Mbah Karto (balai desa keeper: olive Linmas-style shirt, black peci, grey moustache) ----
  jaka: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#e0a030', second: '#f4f0e6', accent: '#8a5a1a', pants: '#3a4a5e', sarung: '#2f7a5a', scale: 0.74, headK: 1.06, shoe: '#3a2620'},
  jakasetengah: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#e0a030', second: '#f4f0e6', accent: '#8a5a1a', pants: '#3a4a5e', sarung: '#2f7a5a', sarungCut: true, scale: 0.74, headK: 1.06, shoe: '#3a2620'},
  jakacaping: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', hat: 'caping', hatCol: '#e2c27a', outfit: 'kaos', main: '#e0a030', second: '#f4f0e6', accent: '#8a5a1a', pants: '#3a4a5e', sarung: '#2f7a5a', sarungCut: true, scale: 0.74, headK: 1.06, shoe: '#3a2620'},
  tole: {skin: '#a87650', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#d8302a', second: '#f4f0e6', accent: '#8a1a1a', stripe: '#f4f0e6', pants: '#2f5f9a', scale: 0.62, headK: 1.12, shoe: '#3a2620'},
  tolepj: {skin: '#a87650', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#8ac8e8', second: '#f4f0e6', accent: '#3a7aa8', dots: '#f4f0e6', pants: '#8ac8e8', scale: 0.62, headK: 1.12, shoe: '#3a2620'},
  rinakk: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bob', outfit: 'dress', main: '#f2b234', second: '#fbf2d6', accent: '#c8802a', dots: '#fbe6a0', scale: 0.68, headK: 1.08, shoe: '#c8432a'},
  rinapj: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bob', outfit: 'dress', main: '#f0a0c0', second: '#fbeef4', accent: '#c8507a', dots: '#fbe0ea', scale: 0.68, headK: 1.08, shoe: '#c8432a'},
  mbahuti: {skin: '#b88660', hair: '#e4e0e8', hairStyle: 'bun', outfit: 'dress', main: '#6a8a4a', second: '#f4ead6', accent: '#3e5a2a', motif: '#e8c878', lace: true, glasses: true, scale: 0.88, shoe: '#5a3a22'},
  // ---- sapu (engine v4.2): Sinta (a teen girl: light-blue daster with dots; pink pyjamas; a red-gold bridal kebaya with a gold crown in her
  //      dream), Ibu (purple hijab, orange batik daster), Bapak (white singlet, blue sarung, a thick black beard), the dream groom (black beskap
  //      with gold motif, black peci, a long beard down to his belly) ----
  sinta: {skin: '#b88660', hair: '#1e1612', hairStyle: 'wave', outfit: 'dress', main: '#5ab4d8', second: '#f4f8fa', accent: '#2a7aa8', dots: '#e6f4fb', scale: 0.84, headK: 1.04, shoe: '#c8432a'},
  sintapj: {skin: '#b88660', hair: '#1e1612', hairStyle: 'wave', outfit: 'kaos', main: '#f2a0c0', second: '#fbeef4', accent: '#c8507a', dots: '#fbe0ea', pants: '#f2a0c0', scale: 0.84, headK: 1.04, shoe: '#f2a0c0'},
  sintakebaya: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bun', hat: 'mahkota', hatCol: '#e8b830', outfit: 'dress', main: '#c8202a', second: '#f8e8c0', accent: '#e8b830', motif: '#f2c234', lace: true, scale: 0.84, headK: 1.04, shoe: '#e8b830'},
  ibusinta: {skin: '#c08a62', hair: '#7a4aa0', hairStyle: 'hijab', outfit: 'dress', main: '#e89a3a', second: '#f8ecd8', accent: '#9a5a1a', motif: '#7a3b22', scale: 0.95, shoe: '#5a3a22'},
  bapaksinta: {skin: '#a06a46', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#f6f2ea', second: '#f6f2ea', accent: '#c9b48a', scoop: true, sarung: '#2f5a9a', mustache: true, beard: 'thick', wide: 1.12, shoe: '#3a2620'},
  pengantin: {skin: '#a87650', hair: '#1e1612', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', outfit: 'kurta', main: '#262230', second: '#262230', accent: '#e8b830', pants: '#6a3a22', motif: '#e8b830', mustache: true, beard: 'long', wide: 1.1, shoe: '#1e1a1c'},
  // ---- kuku (engine v4.7): Dewi (a girl: teal dress with white dots, black bob), Dewi in lilac pyjamas, her Nenek (maroon batik kebaya, grey bun, glasses) ----
  dewi: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bob', outfit: 'dress', main: '#2fb0a8', second: '#f4fbfa', accent: '#1a7a74', dots: '#e6faf6', scale: 0.64, headK: 1.1, shoe: '#e8503a'},
  dewipj: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bob', outfit: 'kaos', main: '#b8a0e8', second: '#f6f2fc', accent: '#7a5ac0', dots: '#efe8fb', pants: '#b8a0e8', scale: 0.64, headK: 1.1, shoe: '#b8a0e8'},
  nenekdewi: {skin: '#b88660', hair: '#e2dee6', hairStyle: 'bun', outfit: 'dress', main: '#9a3a3e', second: '#f6ead8', accent: '#5e1e22', motif: '#f0c870', lace: true, glasses: true, scale: 0.88, shoe: '#4a2a1a'},
  ayah: {skin: '#9a6644', hair: '#1a1412', hairStyle: 'part', outfit: 'suit', main: '#5a6a7e', second: '#f4f4f0', accent: '#a8302a', pants: '#34363e', mustache: true, scale: 1.0, shoe: '#2a1d1a'},   // Ayah back from the office
  iburaka: {skin: '#b88660', hair: '#2f9a8a', hairStyle: 'hijab', outfit: 'dress', main: '#f08a3a', second: '#fbe8d4', accent: '#b85a1a', dots: '#ffd8a8', scale: 0.94, shoe: '#5a3a22'},   // payung (engine v4.8): Raka's Ibu (teal hijab, orange daster with dots)
  ucup: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#f2822a', second: '#fbeeda', accent: '#fbeeda', scoop: true, pants: '#2f5f6a', scale: 0.63, headK: 1.12, shoe: '#5a3a22'},   // kukusan (engine v4.9)
  // ---- merah (engine v5.1): Baso in his bright red football shirt no. 9 (basokaget = hair on end after a thunderclap; basobiru = a plain blue tee), his uncle
  //      Paman Daeng (songkok recca with a gold band, green kaos, checked maroon sarung), the legend's boy and elder ----
  // ---- keramas (engine v5.2): Kadek (long dark hair, yellow kaos; basah = just rinsed; rapi = washed and combed), Dadong Sari (kebaya, waist sash, white bun),
  //      the legend's long-haired woman (and bald after the "rontok"), an elder with an udeng, a friend at the gate
  // cermin (engine v5.3): tan faces, so the white powder (PersonP.bedak) reads
  laila: {skin: '#c98a5c', face: '#efbd92', hair: '#2a1a18', hairStyle: 'bob', pita: '#ffcf2e', outfit: 'dress', main: '#ff5f8f', second: '#ffe9f0', accent: '#c22a5c', dots: '#ffd0df', scale: 0.7, headK: 1.1, shoe: '#5a2f8a'},
  lailakaget: {skin: '#c98a5c', face: '#efbd92', hair: '#2a1a18', hairStyle: 'bob', spike: true, pita: '#ffcf2e', outfit: 'dress', main: '#ff5f8f', second: '#ffe9f0', accent: '#c22a5c', dots: '#ffd0df', scale: 0.7, headK: 1.1, shoe: '#5a2f8a'},
  lailacermin: {skin: '#c98a5c', face: '#efbd92', hair: '#2a1a18', hairStyle: 'bob', pita: '#ffcf2e', outfit: 'dress', main: '#ff5f8f', second: '#ffe9f0', accent: '#c22a5c', dots: '#ffd0df', scale: 0.7, headK: 1.1, shoe: '#5a2f8a'},
  maklong: {skin: '#b97a50', face: '#e6ad80', hair: '#7a3fb8', hairStyle: 'hijab', outfit: 'dress', main: '#1f9d8c', second: '#e8fbf4', accent: '#0f5f56', motif: '#ffd75a', scale: 0.95, shoe: '#5a3420'},
  maklongcermin: {skin: '#b97a50', face: '#e6ad80', hair: '#7a3fb8', hairStyle: 'hijab', outfit: 'dress', main: '#1f9d8c', second: '#e8fbf4', accent: '#0f5f56', motif: '#ffd75a', scale: 0.95, shoe: '#5a3420'},
  melurlama: {skin: '#b97a50', face: '#eec39c', hair: '#2a1a18', hairStyle: 'panjang', bunga: true, outfit: 'dress', main: '#e8c890', second: '#fff4dc', accent: '#7a4a2a', kamen: '#6a3a2a', motif: '#e8c070', selendang: '#c8702a', scale: 0.86, headK: 1.03, shoe: '#5a3420'},
  melurkaget: {skin: '#b97a50', face: '#eec39c', hair: '#2a1a18', hairStyle: 'panjang', spike: true, outfit: 'dress', main: '#e8c890', second: '#fff4dc', accent: '#7a4a2a', kamen: '#6a3a2a', motif: '#e8c070', selendang: '#c8702a', scale: 0.86, headK: 1.03, shoe: '#5a3420'},
  melurlamacermin: {skin: '#b97a50', face: '#eec39c', hair: '#2a1a18', hairStyle: 'panjang', bunga: true, outfit: 'dress', main: '#e8c890', second: '#fff4dc', accent: '#7a4a2a', kamen: '#6a3a2a', motif: '#e8c070', selendang: '#c8702a', scale: 0.86, headK: 1.03, shoe: '#5a3420'},
  tetuamelayu: {skin: '#a86a44', face: '#dba57c', hair: '#d8d4dc', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', hatBand: '#c89a3a', outfit: 'kaos', main: '#f0e2c0', second: '#fff6e0', accent: '#8a5a2a', pants: '#e0d0a8', sarung: '#7a4a2a', mustache: true, wide: 1.04, scale: 0.97, shoe: '#3a2620'},
  tetuamelayucermin: {skin: '#a86a44', face: '#dba57c', hair: '#d8d4dc', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', hatBand: '#c89a3a', outfit: 'kaos', main: '#f0e2c0', second: '#fff6e0', accent: '#8a5a2a', pants: '#e0d0a8', sarung: '#7a4a2a', mustache: true, wide: 1.04, scale: 0.97, shoe: '#3a2620'},
  kadek: {skin: '#b07a52', hair: '#33201a', hairStyle: 'panjang', outfit: 'kaos', main: '#ffc52e', second: '#ffffff', accent: '#e8902a', stripe: '#ffffff', pants: '#2a8f9a', scale: 0.68, headK: 1.1, shoe: '#e8503a'},
  kadekbasah: {skin: '#b07a52', hair: '#2a1a16', hairStyle: 'panjang', basah: true, outfit: 'kaos', main: '#f2b41e', second: '#ffffff', accent: '#e8902a', stripe: '#fff4d0', pants: '#237f8a', scale: 0.68, headK: 1.1, shoe: '#e8503a'},
  kadekrapi: {skin: '#b07a52', hair: '#33201a', hairStyle: 'panjang', bunga: true, outfit: 'kaos', main: '#3fb8b0', second: '#ffffff', accent: '#1f7a78', stripe: '#ffe27a', pants: '#d8563a', scale: 0.68, headK: 1.1, shoe: '#e8503a'},
  dadongsari: {skin: '#a8724a', hair: '#e6e2ea', hairStyle: 'bun', bunga: true, outfit: 'dress', main: '#e8648c', second: '#fdeef2', accent: '#a8325a', kamen: '#6a3f9a', motif: '#f0c870', lace: true, selendang: '#ffd23a', scale: 0.9, shoe: '#5a3420'},
  kadeklama: {skin: '#b07a52', hair: '#2e1d18', hairStyle: 'panjang', outfit: 'dress', main: '#f0dcb0', second: '#fff6e0', accent: '#8a4a2a', kamen: '#7a4a2e', motif: '#e8c070', selendang: '#c8702a', scale: 0.86, headK: 1.03, shoe: '#5a3420'},
  kadeklamabotak: {skin: '#b07a52', hair: '#2e1d18', hairStyle: 'bald', outfit: 'dress', main: '#f0dcb0', second: '#fff6e0', accent: '#8a4a2a', kamen: '#7a4a2e', motif: '#e8c070', selendang: '#c8702a', scale: 0.86, headK: 1.03, shoe: '#5a3420'},
  tetuabali: {skin: '#9a6644', hair: '#e2ded8', hairStyle: 'part', hat: 'udeng', hatCol: '#fbf6ea', hatBand: '#d8a83a', outfit: 'kurta', main: '#f6efe0', second: '#f6efe0', accent: '#c9a45a', pants: '#8a4a2a', sarung: '#8a4a2a', mustache: true, scale: 0.98, shoe: '#4a2a1a'},
  temankadek: {skin: '#a8724a', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#4aa84a', second: '#ffffff', accent: '#2a7a2a', stripe: '#ffffff', pants: '#3a4a7a', scale: 0.66, headK: 1.1, shoe: '#3a2620'},
  jaya: {skin: '#a8724a', hair: '#1a1210', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#2196e8', second: '#ffffff', accent: '#ffffff', num: '7', pants: '#ffffff', scale: 0.64, headK: 1.12, shoe: '#e8502a'},
  jayabersih: {skin: '#a8724a', hair: '#1a1210', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#ffcf2e', second: '#ffffff', accent: '#e8902a', stripe: '#ffffff', pants: '#2f6fd0', scale: 0.64, headK: 1.12, shoe: '#e8502a'},
  inaqsari: {skin: '#a8724a', hair: '#241815', hairStyle: 'bun', bunga: true, outfit: 'dress', main: '#e0344a', second: '#fff0dc', accent: '#8a1a34', kamen: '#2f2a5a', motif: '#ffc23a', lace: true, selendang: '#19a898', scale: 0.93, headK: 1.02, shoe: '#5a3420'},
  laudi: {skin: '#a06c46', hair: '#2a1712', hairStyle: 'kid', ikal: true, outfit: 'kaos', main: '#8fd62e', second: '#ffffff', accent: '#3f8a1e', stripe: '#ffffff', pants: '#2f4fc0', scale: 0.64, headK: 1.12, shoe: '#f0a02a'},
  kakekamir: {skin: '#94603e', hair: '#f4f1ee', hairStyle: 'part', beardCol: '#c2cedd', hat: 'boater', hatCol: '#f0cf7e', hatBand: '#d8402e', beard: 'thick', outfit: 'kaos', main: '#2f6fc8', second: '#f4f0e6', accent: '#1d4a8a', scoop: true, sarung: '#c8502e', wide: 1.04, scale: 0.96, shoe: '#5a3420'},
  tetuabuton: {skin: '#9a6644', hair: '#e2ded8', hairStyle: 'part', hat: 'udeng', hatCol: '#6a3a5a', hatBand: '#d8a83a', outfit: 'kurta', main: '#efe0c0', second: '#f6efe0', accent: '#c9a45a', pants: '#6a4a3a', sarung: '#6a4a3a', mustache: true, scale: 0.95, shoe: '#4a2a1a'},
  bocahbuton: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', ikal: true, outfit: 'kaos', main: '#d8b070', second: '#f4f0e6', accent: '#6a4a2a', stripe: '#f6ead0', pants: '#6a4a34', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  buyung: {skin: '#b47a50', face: '#f0c398', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#ffc61a', second: '#ffffff', accent: '#e8382a', stripe: '#e8382a', pants: '#c8242e', bag: '#1f6fd8', scale: 0.68, headK: 1.11, shoe: '#2a5fc0'},
  atukleman: {skin: '#9a6644', face: '#e6b48a', hair: '#f4f1ec', hairStyle: 'part', hat: 'udeng', hatCol: '#c8202e', hatBand: '#ffd23a', beard: 'thick', beardCol: '#f8f5f0', outfit: 'kurta', main: '#6a48c8', second: '#6a48c8', accent: '#3f2a86', pants: '#d8902a', sarung: '#d8902a', rotan: true, scale: 0.97, shoe: '#5a3420'},
  ujang: {skin: '#b47a50', face: '#f3c89e', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#8a3ff0', second: '#ffffff', accent: '#ffe14a', stripe: '#ffe14a', pants: '#ff8a1e', celana: 0.1, scale: 0.68, headK: 1.12, shoe: '#2a5fc0'},
  abahsarta: {skin: '#9a6644', face: '#e8b88e', hair: '#f6f3ee', hairStyle: 'part', hat: 'udeng', hatCol: '#2a4fd0', hatBand: '#9adcff', beard: 'thick', beardCol: '#fbf8f2', outfit: 'kurta', main: '#fff3d8', second: '#fff3d8', accent: '#2a4fd0', pants: '#2a3a7a', sarung: '#2f6fd8', scale: 0.95, shoe: '#5a3420'},
  mangdadang: {skin: '#a06c46', face: '#ecba8e', hair: '#241a18', hairStyle: 'part', hat: 'boater', hatCol: '#ffd86a', hatBand: '#e8402e', outfit: 'kaos', main: '#ff4a34', second: '#ffffff', accent: '#c02a1e', scoop: true, pants: '#2f5fc0', mustache: true, wide: 1.1, scale: 0.98, shoe: '#3a2620'},
  bocahsunda: {skin: '#a87048', face: '#eec094', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#4a4a58', second: '#f4f0e6', accent: '#f4ead6', scoop: true, pants: '#6a5038', scale: 0.64, headK: 1.12, shoe: '#5a3a22'},
  tetuasunda: {skin: '#9a6644', face: '#dca67a', hair: '#e8e4e0', hairStyle: 'part', hat: 'udeng', hatCol: '#fbf6ea', hatBand: '#c9a45a', beard: 'long', beardCol: '#f6f3ee', outfit: 'kurta', main: '#3a3a48', second: '#3a3a48', accent: '#c9b48a', pants: '#8a6a4a', sarung: '#8a6a4a', scale: 0.96, shoe: '#5a3a22'},
  amat: {skin: '#b47a50', face: '#f4c9a0', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#ffcf2a', second: '#ffffff', accent: '#ffffff', stripe: '#f0402e', pants: '#7fd4ff', celana: 0.15, scale: 0.68, headK: 1.12, shoe: '#e8402e'},
  amatbasah: {skin: '#b47a50', face: '#f4c9a0', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#ffcf2a', second: '#ffffff', accent: '#ffffff', stripe: '#f0402e', pants: '#7fd4ff', celana: 0.15, celanaBasah: '#2474cc', scale: 0.68, headK: 1.12, shoe: '#e8402e'},
  nekleha: {skin: '#b07c56', face: '#ecc096', hair: '#ece8f0', hairStyle: 'bun', outfit: 'dress', main: '#e83e8c', second: '#fff0f6', accent: '#8f1a52', kamen: '#5a3fc0', motif: '#ffd84a', lace: true, glasses: true, scale: 0.92, headK: 1.02, shoe: '#5a3420'},
  rizal: {skin: '#b47a50', face: '#f4c9a0', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#12b4d6', second: '#ffffff', accent: '#ffffff', stripe: '#ffffff', pants: '#e8402e', scale: 0.68, headK: 1.12, shoe: '#2a3a7a'},
  amak: {skin: '#b88660', face: '#f0c49a', hair: '#ffc22e', hairStyle: 'hijab', outfit: 'dress', main: '#e0283e', second: '#fff0dc', accent: '#8a1428', motif: '#ffd23a', scale: 0.95, shoe: '#5a3420'},
  eteknur: {skin: '#b47e56', face: '#eec096', hair: '#14b0a0', hairStyle: 'hijab', outfit: 'dress', main: '#8c4ad8', second: '#f6ecff', accent: '#4e2290', motif: '#ffb8e0', scale: 0.93, shoe: '#5a3420'},
  anakminang: {skin: '#a87650', face: '#eec094', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#e8c890', second: '#f4ead6', accent: '#8a5a1a', pants: '#5a3a2a', scale: 0.68, headK: 1.12, shoe: '#5a3a22'},
  tetuaminang: {skin: '#8f6040', face: '#dca67a', hair: '#e8e4e0', hairStyle: 'part', hat: 'udeng', hatCol: '#2a2024', hatBand: '#e8b53a', beard: 'long', beardCol: '#efebe4', outfit: 'kurta', main: '#3a3038', second: '#3a3038', accent: '#e8b53a', pants: '#3a3038', sarung: '#a8483a', scale: 0.96, shoe: '#5a3a22'},
  mira: {skin: '#b98258', face: '#f4c8a0', hair: '#2a1712', hairStyle: 'bun', kuncir: '#ffd23a', outfit: 'kaos', main: '#ff3f74', second: '#ffffff', accent: '#ffffff', stripe: '#ffffff', pants: '#2f56c8', scale: 0.67, headK: 1.12, shoe: '#18a88c'},
  atukjalil: {skin: '#9a6644', face: '#e8b88c', hair: '#f6f3ee', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a24', hatBand: '#f2c23a', beard: 'thick', beardCol: '#fbf8f2', outfit: 'kurta', main: '#35b0e0', second: '#35b0e0', accent: '#14688f', pants: '#e0952a', sarung: '#e0952a', scale: 0.96, shoe: '#5a3420'},
  igo: {skin: '#b47a50', face: '#f2c79c', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#f0342a', second: '#ffffff', accent: '#ffd23a', stripe: '#ffd23a', pants: '#2a4a9a', scale: 0.68, headK: 1.12, shoe: '#3a2a22'},
  kakeklunsa: {skin: '#9a6644', face: '#e6b48a', hair: '#f6f3ee', hairStyle: 'part', hat: 'udeng', hatCol: '#d0202e', hatBand: '#ffd23a', beard: 'thick', beardCol: '#fbf8f2', outfit: 'kurta', main: '#ffb81f', second: '#ffb81f', accent: '#8a2a1a', pants: '#6a3a2a', motif: '#c8242e', scale: 0.95, shoe: '#5a3420'},
  anaktaman: {skin: '#a87650', face: '#eec094', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#e8a02a', second: '#f4ead6', accent: '#8a5a1a', pants: '#6a3a2a', scale: 0.68, headK: 1.12, shoe: '#5a3a22'},
  tetuataman: {skin: '#8f6040', face: '#dca67a', hair: '#e8e4e0', hairStyle: 'part', hat: 'udeng', hatCol: '#6a3a2a', hatBand: '#e8b53a', beard: 'long', beardCol: '#efebe4', outfit: 'kurta', main: '#f0e6d0', second: '#f0e6d0', accent: '#c9b48a', pants: '#3a3430', scale: 0.95, shoe: '#5a3a22'},
  anakbugis: {skin: '#a87650', face: '#eec094', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#e8a02a', second: '#f4ead6', accent: '#8a5a1a', pants: '#6a3a2a', sarung: '#a83a2a', scale: 0.64, headK: 1.12, shoe: '#5a3a22'},
  datukbugis: {skin: '#8f6040', face: '#dca67a', hair: '#e8e4e0', hairStyle: 'part', hat: 'peci', hatCol: '#2a2420', hatBand: '#e8b53a', outfit: 'kaos', main: '#f0e6d0', second: '#f0e6d0', accent: '#c9b48a', pants: '#3a3430', sarung: '#5a4a6a', mustache: true, glasses: true, scale: 0.92, shoe: '#5a3a22'},
  pakdaeng: {skin: '#9a6644', face: '#dfa67c', hair: '#241a18', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', hatBand: '#e8b53a', outfit: 'kaos', main: '#2f7fd8', second: '#f4f0e6', accent: '#1f4a86', pants: '#3a3430', sarung: '#c8362a', mustache: true, wide: 1.06, scale: 0.98, shoe: '#3a2620'},
  becce: {skin: '#b47a50', face: '#f2c79c', hair: '#1c1412', hairStyle: 'bun', kuncir: '#ff3f5e', outfit: 'dress', main: '#12b3a2', second: '#e6fff8', accent: '#0b6f66', motif: '#ffe27a', kamen: '#ff7a2e', scale: 0.66, headK: 1.12, shoe: '#d8324a'},
  neneksitti: {skin: '#a8724a', face: '#e6b48a', hair: '#f6f3ee', hairStyle: 'bun', outfit: 'dress', main: '#8f3fc8', second: '#f6e6ff', accent: '#5a1f8a', motif: '#ffd84a', kamen: '#d8323a', selendang: '#f2b82e', glasses: true, scale: 0.9, headK: 1.02, shoe: '#5a3420'},
  tonokp: {skin: '#b07a50', face: '#efc296', hair: '#1c1412', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#1e78e6', second: '#ffffff', accent: '#ffffff', stripe: '#ffffff', num: '8', pants: '#e0a03a', scale: 0.7, headK: 1.1, shoe: '#e8602a'},
  tinikp: {skin: '#b98258', face: '#f4cca4', hair: '#2a1712', hairStyle: 'bun', kuncir: '#ffd23a', hat: 'topibunga', hatCol: '#e8242e', hatBand: '#ffffff', outfit: 'dress', main: '#8a4fd8', second: '#ffffff', accent: '#ffd23a', dots: '#e6d6ff', scale: 0.61, headK: 1.13, shoe: '#e8407a'},
  tinitp: {skin: '#b98258', face: '#f4cca4', hair: '#2a1712', hairStyle: 'bun', kuncir: '#ffd23a', outfit: 'dress', main: '#8a4fd8', second: '#ffffff', accent: '#ffd23a', dots: '#e6d6ff', scale: 0.61, headK: 1.13, shoe: '#e8407a'},
  mbahkarso: {skin: '#9a6644', face: '#e6b68c', hair: '#f2eee9', hairStyle: 'part', hat: 'blangkon', hatCol: '#5a3524', hatBand: '#e8b85a', outfit: 'kurta', main: '#d8893a', second: '#d8893a', accent: '#5a2f1c', lurik: '#6a3520', pants: '#7a2438', sarung: '#7a2438', mustache: true, scale: 0.96, shoe: '#5a3420'},
  simbahjw: {skin: '#94603e', face: '#e0ac82', hair: '#e8e4de', hairStyle: 'part', hat: 'blangkon', hatCol: '#4a3a30', hatBand: '#c89a4a', beard: 'long', beardCol: '#efebe4', outfit: 'kurta', main: '#efe0c0', second: '#f6efe0', accent: '#8a6a3a', pants: '#6a4a3a', sarung: '#6a4a3a', scale: 0.95, shoe: '#4a2a1a'},
  bocahjwa: {skin: '#a87048', face: '#ebbb8e', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#c8a870', second: '#f4f0e6', accent: '#6a4a2a', scoop: true, pants: '#6a5038', scale: 0.64, headK: 1.12, shoe: '#5a3a22'},
  bocahjwi: {skin: '#b07a52', face: '#eebf94', hair: '#2a1a14', hairStyle: 'bun', outfit: 'dress', main: '#e8cfa0', second: '#fff4dc', accent: '#7a4a2a', kamen: '#7a4a2e', motif: '#e8c070', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  awang: {skin: '#b47a50', face: '#efc094', hair: '#1c1412', hairStyle: 'kid', outfit: 'kaos', main: '#ee4630', second: '#ffffff', accent: '#ffe08a', num: undefined, stripe: '#ffe08a', pants: '#2c4fa8', scale: 0.66, headK: 1.12, shoe: '#2f9a6a'},
  nektimah: {skin: '#a8724a', face: '#e8b88e', hair: '#fbeed2', hairStyle: 'hijab', outfit: 'dress', main: '#1f9a5e', second: '#eafbe6', accent: '#0f5f38', motif: '#ffd84a', kamen: '#c23a7a', glasses: true, scale: 0.9, headK: 1.02, shoe: '#5a3420'},
  bujangmelayu: {skin: '#a06c46', face: '#e6b68a', hair: '#1c1412', hairStyle: 'part', outfit: 'kurta', main: '#a8b0c0', second: '#a8b0c0', accent: '#5a6070', pants: '#4a4a5a', sarung: '#7a4a3a', scale: 0.92, shoe: '#4a3020'},
  galuh: {skin: '#b47e56', face: '#f2c79c', hair: '#221512', hairStyle: 'bun', pita: '#ffd23a', outfit: 'dress', main: '#e8346e', second: '#ffe6ee', accent: '#a81a4c', motif: '#ffe07a', scale: 0.68, headK: 1.1, shoe: '#2f8fd0'},
  kaisaman: {skin: '#9a6644', face: '#e4b088', hair: '#f0ece8', hairStyle: 'part', hat: 'peci', hatCol: '#8a1f3a', hatBand: '#f2c23a', outfit: 'kurta', main: '#2f8f5e', second: '#2f8f5e', accent: '#1c5f3c', pants: '#6a3a8a', motif: '#ffe07a', mustache: true, glasses: true, sarung: '#6a3a8a', scale: 0.96, shoe: '#5a3420'},
  amangudin: {skin: '#a06c46', face: '#eab98c', hair: '#2a1f1a', hairStyle: 'part', outfit: 'kaos', main: '#f4f0e6', second: '#f4f0e6', accent: '#c9c2b0', scoop: true, sarung: '#3f6ab0', mustache: true, scale: 0.94, shoe: '#5a3420'},
  acilmina: {skin: '#b47e56', face: '#f2c79c', hair: '#f0a03a', hairStyle: 'hijab', outfit: 'dress', main: '#3f9ab8', second: '#e8f6fa', accent: '#1f5f78', motif: '#ffffff', scale: 0.92, shoe: '#5a3420'},
  datubanjar: {skin: '#8f6040', face: '#dfaa80', hair: '#e8e4de', hairStyle: 'part', hat: 'udeng', hatCol: '#4a5a2a', hatBand: '#e0b040', beard: 'long', beardCol: '#efebe4', outfit: 'kurta', main: '#e8d6b0', second: '#f6efe0', accent: '#c9a45a', pants: '#6a4a3a', sarung: '#6a4a3a', scale: 0.95, shoe: '#4a2a1a'},
  pemudabanjar: {skin: '#a87048', face: '#ebbb8e', hair: '#1e1612', hairStyle: 'slick', outfit: 'kaos', main: '#b87a4a', second: '#f4f0e6', accent: '#6a4a2a', sarung: '#5a4a3a', scale: 0.88, shoe: '#5a3a22'},
  utuh: {skin: '#b07a52', hair: '#1a1210', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#12a6c0', second: '#ffffff', accent: '#ffffff', stripe: '#ffffff', pants: '#d8382e', scale: 0.64, headK: 1.12, shoe: '#5a2f8a'},
  niniijah: {skin: '#a8724a', hair: '#ece8f0', hairStyle: 'bun', outfit: 'dress', main: '#9a3fc0', second: '#fbeefc', accent: '#5a1f7a', kamen: '#157a5c', motif: '#ffd84a', lace: true, glasses: true, scale: 0.92, headK: 1.02, shoe: '#5a3420'},
  kaibanjar: {skin: '#9a6644', hair: '#e2ded8', hairStyle: 'part', hat: 'udeng', hatCol: '#8a2f2a', hatBand: '#e0b040', outfit: 'kurta', main: '#f0e2c4', second: '#f6efe0', accent: '#c9a45a', pants: '#5a4a3a', sarung: '#5a4a3a', mustache: true, scale: 0.95, shoe: '#4a2a1a'},
  bocahbanjar: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#d0a868', second: '#f4f0e6', accent: '#6a4a2a', stripe: '#f6ead0', pants: '#6a4a34', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  malinglama: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'part', hat: 'kupluk', hatCol: '#3a3f55', hatBand: '#565d7a', outfit: 'kaos', main: '#f4f0e6', second: '#f4f0e6', accent: '#2a2834', garis: '#2a2834', topeng: true, telinga: true, pants: '#33405e', scale: 0.92, headK: 1.0, shoe: '#1e1a24'},
  papuq: {skin: '#9a6644', hair: '#e2ded8', hairStyle: 'part', hat: 'udeng', hatCol: '#5a3a2a', hatBand: '#d8a83a', outfit: 'kurta', main: '#f0e2c4', second: '#f6efe0', accent: '#c9a45a', pants: '#8a4a2a', sarung: '#8a4a2a', mustache: true, scale: 0.95, shoe: '#4a2a1a'},
  bocahsasak: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#c8a870', second: '#f4f0e6', accent: '#6a4a2a', scoop: true, pants: '#6a5038', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  baso: {skin: '#a8724a', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#e3201b', second: '#ffffff', accent: '#ffffff', num: '9', pants: '#f4f0e6', scale: 0.64, headK: 1.12, shoe: '#26222a'},
  basokaget: {skin: '#a8724a', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', spike: true, main: '#e3201b', second: '#ffffff', accent: '#ffffff', num: '9', pants: '#f4f0e6', scale: 0.64, headK: 1.12, shoe: '#26222a'},
  basobiru: {skin: '#a8724a', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#3f8fd0', second: '#f4f0e6', accent: '#2f5fa0', stripe: '#f6e06a', pants: '#4a4a5a', scale: 0.64, headK: 1.12, shoe: '#26222a'},
  pamandaeng: {skin: '#9a6644', hair: '#241a18', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', hatBand: '#e8b53a', outfit: 'kaos', main: '#2f8a6a', second: '#f4f0e6', accent: '#1f5a46', pants: '#3a3430', sarung: '#8a2f4a', mustache: true, wide: 1.06, scale: 0.98, shoe: '#3a2620'},
  basolama: {skin: '#a87650', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#d8281e', second: '#f4ead6', accent: '#8a1a14', pants: '#5a4a3a', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  basolamakaget: {skin: '#a87650', hair: '#1e1612', hairStyle: 'kid', spike: true, outfit: 'kaos', main: '#d8281e', second: '#f4ead6', accent: '#8a1a14', pants: '#5a4a3a', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  tetuabugis: {skin: '#8f6040', hair: '#d8d4d0', hairStyle: 'part', hat: 'peci', hatCol: '#2a2420', hatBand: '#c89a3a', outfit: 'kaos', main: '#f0e6d0', second: '#f0e6d0', accent: '#c9b48a', pants: '#3a3430', sarung: '#5a4a6a', mustache: true, glasses: true, scale: 0.92, shoe: '#5a3a22'},
  // ---- ceker (engine v5.0): Udin at home (yellow kaos no. 3, blue stripe) and in SD uniform, tufted hair (tuft); Emak (mint hijab, burgundy batik daster);
  //      Bu Guru (khaki uniform, cream-brown hijab, glasses); the sepia legend's Mbah and boy ----
  udincs: {skin: '#b07a52', hair: '#1a1210', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#f6c62a', second: '#fff6d8', accent: '#2f5fb0', stripe: '#2f6fd0', num: '3', pants: '#3a4a8a', scale: 0.64, headK: 1.12, shoe: '#c8432a'},
  udincssd: {skin: '#b07a52', hair: '#1a1210', hairStyle: 'kid', tuft: true, outfit: 'kaos', main: '#fbf9f4', second: '#e8e2d6', accent: '#c8202a', tie: '#c8202a', pants: '#c8202a', scale: 0.64, headK: 1.12, shoe: '#1e1a1c'},
  emak: {skin: '#b88660', hair: '#a4dcc0', hairStyle: 'hijab', outfit: 'dress', main: '#a03458', second: '#f8e6d8', accent: '#6a1c3a', motif: '#f2c878', scale: 0.94, shoe: '#5a3a22'},
  buguru: {skin: '#c4936a', hair: '#7a4c34', hairStyle: 'hijab', outfit: 'dress', main: '#c8a86a', second: '#f2e6c8', accent: '#7a5a2a', skirt: '#a88648', glasses: true, scale: 0.97, shoe: '#2a1d1a'},
  mbahceker: {skin: '#a06a46', hair: '#e2dee6', hairStyle: 'part', hat: 'peci', hatCol: '#1d1a20', outfit: 'kurta', main: '#f0e8d6', second: '#f4f0e6', accent: '#8a6a3a', pants: '#5a4a3a', mustache: true, scale: 0.93, shoe: '#3a2620'},
  bocahceker: {skin: '#a87048', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#8aa06a', second: '#f4f0e6', accent: '#4a5a2a', scoop: true, pants: '#6a5038', scale: 0.62, headK: 1.12, shoe: '#5a3a22'},
  buderatmi: {skin: '#b07a52', hair: '#2a1c18', hairStyle: 'bun', outfit: 'dress', main: '#2f6fa8', second: '#f8ecd8', accent: '#1d4a78', motif: '#f6dfa0', lace: true, wide: 1.1, scale: 0.95, shoe: '#5a3a22'},
  busri: {skin: '#c4936a', hair: '#c84a6a', hairStyle: 'hijab', outfit: 'dress', main: '#7a5ac0', second: '#f2ecfa', accent: '#4a2a8a', motif: '#f2c230', scale: 0.95, shoe: '#2a1d1a'},   // Bu Sri at her warung
  dimaslgsd: {skin: '#a87650', hair: '#14100e', hairStyle: 'kid', outfit: 'kaos', main: '#f8f6f0', second: '#f8f6f0', accent: '#c8202a', stripe: '#c8202a', pants: '#c8202a', scale: 0.66, headK: 1.1, shoe: '#1e1a1c'},   // the same Dimas in his SD uniform
  dimaslg: {skin: '#a87650', hair: '#14100e', hairStyle: 'kid', outfit: 'kaos', main: '#2fa84a', second: '#f4f0e6', accent: '#f4f0e6', num: '10', pants: '#22252c', scale: 0.66, headK: 1.1, shoe: '#f4f0e6'},   // linglung (engine v4.7): Dimas, football jersey (13_foto's dimas is another boy)
  bimo: {skin: '#b07a52', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#2f9a5a', second: '#f4f0e6', accent: '#1f6a3a', stripe: '#f2d23a', num: '5', pants: '#2f4a7a', scale: 0.62, headK: 1.12, shoe: '#c8432a'},
  bimobasah: {skin: '#b07a52', hair: '#1a1210', hairStyle: 'kid', outfit: 'kaos', main: '#2f9a5a', second: '#f4f0e6', accent: '#1f6a3a', stripe: '#f2d23a', num: '5', pants: '#243a62', scale: 0.62, headK: 1.12, shoe: '#c8432a'},
  // ---- nasi (engine v3.6, merged v4.3): Raka (kid, light-blue striped kaos, red shorts), Kak Sari (teen, pink oversized kaos, pyjama trousers),
  //      Nenek Ijah (green kebaya with batik, grey bun, glasses), Pak Tani (caping, worn blue shirt, rolled trousers) ----
  raka: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#5ab4e0', second: '#f4f0e6', accent: '#2f6f9a', stripe: '#f4f0e6', pants: '#c8402a', scale: 0.62, headK: 1.12, shoe: '#3a2620'},
  kaksari: {skin: '#c4936a', hair: '#2a1a14', hairStyle: 'wave', outfit: 'kaos', main: '#f08aa8', second: '#f4f0e6', accent: '#c84a6a', dots: '#fbd8e2', pants: '#6a78b0', scale: 0.86, headK: 1.04, shoe: '#f4f0e6'},
  ijah: {skin: '#b88660', hair: '#d8d4dc', hairStyle: 'bun', outfit: 'dress', main: '#4f9a6a', second: '#f4ead6', accent: '#7a3b22', motif: '#f2d48a', lace: true, glasses: true, scale: 0.88, shoe: '#5a3a22'},
  paktani: {skin: '#9a6644', hair: '#1e1612', hairStyle: 'part', hat: 'caping', hatCol: '#e2c27a', outfit: 'kurta', main: '#5b86b5', second: '#5b86b5', accent: '#3a5a80', pants: '#3a3430', mustache: true, shoe: '#5a3a22'},
  // ---- foto (engine v3.7, merged v4.3): SMP graduates - white shirt, navy shorts / skirt, a gold graduation sash ----
  dimas: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'slick', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', pants: '#2a3a6a', sash: '#e8b830', scale: 0.7, headK: 1.08, shoe: '#2a1d1a'},
  putri: {skin: '#c4936a', hair: '#2a1a12', hairStyle: 'bob', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', skirt: '#2a3a6a', sash: '#e8b830', scale: 0.68, headK: 1.09, shoe: '#5a3a22'},
  bayusmp: {skin: '#9a6644', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', pants: '#2a3a6a', sash: '#e8b830', glasses: true, scale: 0.69, headK: 1.09, shoe: '#3a2620'},
  smp1: {skin: '#c08a62', hair: '#f6f4ee', hairStyle: 'hijab', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', skirt: '#2a3a6a', sash: '#e8b830', scale: 0.68, headK: 1.09, shoe: '#2a1d1a'},
  smp2: {skin: '#a87650', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', pants: '#2a3a6a', sash: '#e8b830', scale: 0.71, headK: 1.07, shoe: '#2a1d1a'},
  smp3: {skin: '#b98258', hair: '#3a2418', hairStyle: 'bun', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', skirt: '#2a3a6a', sash: '#e8b830', scale: 0.67, headK: 1.09, shoe: '#5a3a22'},
  smp4: {skin: '#8f6040', hair: '#f2c4d0', hairStyle: 'hijab', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#2a3a6a', skirt: '#2a3a6a', sash: '#e8b830', glasses: true, scale: 0.68, headK: 1.09, shoe: '#2a1d1a'},
  karto: {skin: '#94603e', hair: '#d8d2ca', hairStyle: 'part', hat: 'peci', hatCol: '#1e1a1c', outfit: 'kaos', main: '#6a7a3e', second: '#6a7a3e', accent: '#3e4a22', pants: '#3a3430', mustache: true, wide: 1.1, scale: 0.94, shoe: '#3a2a1e'},
  makjoko: {skin: '#b88660', hair: '#efe2c8', hairStyle: 'hijab', outfit: 'dress', main: '#8a5aa8', second: '#f4ead6', accent: '#5a3a7a', dots: '#d8c0ea', scale: 0.93, shoe: '#5a3a22'},
  doni: {skin: '#a87650', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', pants: '#c8202a', scale: 0.62, headK: 1.12, shoe: '#2a1d1a'},
  murid1: {skin: '#b98258', hair: '#1e1612', hairStyle: 'slick', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', pants: '#c8202a', glasses: true, scale: 0.6, headK: 1.12, shoe: '#2a1d1a'},
  murid2: {skin: '#c08a62', hair: '#f6f4ee', hairStyle: 'hijab', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', skirt: '#c8202a', scale: 0.6, headK: 1.12, shoe: '#2a1d1a'},
  murid3: {skin: '#c4936a', hair: '#2a1a12', hairStyle: 'bob', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', skirt: '#c8202a', scale: 0.6, headK: 1.12, shoe: '#5a3a22'},
  murid4: {skin: '#8f6040', hair: '#1e1612', hairStyle: 'part', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', pants: '#c8202a', scale: 0.63, headK: 1.1, shoe: '#2a1d1a'},
  murid5: {skin: '#b07a52', hair: '#f6f4ee', hairStyle: 'hijab', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', skirt: '#c8202a', glasses: true, scale: 0.59, headK: 1.12, shoe: '#2a1d1a'},
  murid6: {skin: '#c08a62', hair: '#1e1612', hairStyle: 'kid', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', pants: '#c8202a', scale: 0.58, headK: 1.14, shoe: '#5a3a22'},
  murid7: {skin: '#a87650', hair: '#3a2418', hairStyle: 'bun', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', skirt: '#c8202a', scale: 0.61, headK: 1.12, shoe: '#2a1d1a'},
  murid8: {skin: '#b98258', hair: '#1e1612', hairStyle: 'slick', outfit: 'kaos', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', pants: '#c8202a', scale: 0.64, headK: 1.1, shoe: '#2a1d1a'},
  murid9: {skin: '#c4936a', hair: '#f6f4ee', hairStyle: 'hijab', outfit: 'dress', main: '#f6f4ee', second: '#f6f4ee', accent: '#c8202a', skirt: '#c8202a', scale: 0.6, headK: 1.12, shoe: '#5a3a22'},
  // ---- rezeki (engine v3.4): Rina, young kue seller - orange hijab, green dress with little dots ----
  rina: {skin: '#c4936a', hair: '#f08a24', hairStyle: 'hijab', outfit: 'dress', main: '#2f9a6a', second: '#f4ead6', accent: '#c8602a', dots: '#bfe6c8', scale: 0.93, shoe: '#7a3b22'},
  // Batara Kala (legend, sepia): an original raksasa - red skin, golden crown, fangs; the floating head reuses this face
  kala: {skin: '#b84a32', hair: '#241726', hairStyle: 'bald', hat: 'mahkota', hatCol: '#e8b030', outfit: 'bare', main: '#b84a32', second: '#e8b030', accent: '#7a2f1c', face: '#f0c8a8', ears: true, fangs: true, mustache: true, bigArms: true, wide: 1.3, scale: 2.3, headK: 1.18, shoe: '#b84a32'},
};

// ---------- SHAPE language per character (see review_shape/SHAPE_GUIDE.md) ----------
/** head: w/h = width/height factor, jaw = widening toward the chin (+) or egg-narrowing (-), sq = superellipse exponent (2 = ellipse,
 *  >2 = squarer jaw), sk = shear (head leans, asymmetry). body: lean = top shift (front view), belly = front bulge (side view).
 *  hat: tilt (rad, front view; + = clockwise on screen). */
type Shape = {w: number; h: number; jaw: number; sq: number; sk: number; lean: number; tilt: number};
export const SHAPES: Record<Who, Shape> = {   // FACES: all heads are balls now (h:w 0.95-1.0, sq 2.0-2.45, widest at the cheeks)
  goldman:    {w: 1.03, h: 0.97, jaw: 0.1, sq: 2.2, sk: 0.03, lean: 0.018, tilt: 0.1},       // dumpling, proud
  woman:      {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: -0.03, lean: -0.014, tilt: 0.18},  // round egg, pert cloche
  man:        {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13},     // squarish ball, strong
  grandma:    {w: 1.02, h: 0.96, jaw: 0.14, sq: 2.05, sk: -0.02, lean: 0.022, tilt: 0.0},    // soft pear
  youngman:   {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2},     // ball, rakish boater
  youngwoman: {w: 1.0, h: 0.99, jaw: -0.06, sq: 2.0, sk: -0.03, lean: 0.018, tilt: 0.0},     // round egg
  shopper:    {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.1, sk: 0.025, lean: 0.014, tilt: -0.16},   // round
  shopper2:   {w: 1.03, h: 0.98, jaw: 0.08, sq: 2.35, sk: -0.03, lean: -0.018, tilt: 0.14},  // squarish
  kid:        {w: 1.02, h: 0.97, jaw: 0.04, sq: 2.0, sk: 0.03, lean: 0.0, tilt: -0.22},      // round, cap askew
  magee:      {w: 0.99, h: 1.0, jaw: -0.03, sq: 2.2, sk: -0.04, lean: 0.022, tilt: -0.08},   // ball, inventor
  preacher:   {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.3, sk: 0.02, lean: -0.011, tilt: 0.0},     // narrowest ball, stiff
  rancher:    {w: 1.05, h: 0.97, jaw: 0.14, sq: 2.45, sk: 0.03, lean: 0.018, tilt: 0.16},    // wide square jaw
  cop:        {w: 1.03, h: 0.98, jaw: 0.1, sq: 2.35, sk: 0.0, lean: 0.0, tilt: 0.0},         // square jaw, upright
  lalbihari:  {w: 1.0, h: 0.99, jaw: 0.0, sq: 2.2, sk: 0.03, lean: -0.012, tilt: 0.0},        // plain ball, everyman
  chacha:     {w: 1.05, h: 0.96, jaw: 0.14, sq: 2.4, sk: -0.03, lean: 0.02, tilt: 0.0},       // wide jaw, scheming
  babu:       {w: 1.02, h: 0.98, jaw: 0.06, sq: 2.3, sk: 0.02, lean: 0.016, tilt: 0.0},       // squarish clerk
  patni:      {w: 1.0, h: 0.98, jaw: -0.05, sq: 2.05, sk: -0.03, lean: 0.0, tilt: 0.0},       // round egg
  gramin1:    {w: 1.03, h: 0.97, jaw: 0.08, sq: 2.3, sk: 0.03, lean: 0.01, tilt: 0.0},
  gramin2:    {w: 1.0, h: 0.99, jaw: 0.0, sq: 2.1, sk: -0.03, lean: 0.02, tilt: 0.0},
  gramin3:    {w: 1.01, h: 0.98, jaw: -0.03, sq: 2.05, sk: 0.03, lean: -0.01, tilt: 0.0},
  gramin4:    {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.2, sk: 0.02, lean: -0.015, tilt: 0.0},
  gramin5:    {w: 1.02, h: 0.98, jaw: 0.02, sq: 2.05, sk: -0.02, lean: 0.012, tilt: 0.0},
  gramin6:    {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.4, sk: 0.03, lean: 0.0, tilt: 0.0},
  darto:      {w: 1.04, h: 0.97, jaw: 0.1, sq: 2.3, sk: 0.02, lean: 0.012, tilt: 0.0},
  narti:      {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  pakrt:      {w: 1.02, h: 0.99, jaw: 0.05, sq: 2.3, sk: -0.02, lean: -0.01, tilt: 0.0},
  tetangga1:  {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.15, sk: 0.03, lean: 0.01, tilt: 0.0},
  tetangga2:  {w: 1.0, h: 0.98, jaw: -0.03, sq: 2.05, sk: 0.02, lean: -0.01, tilt: 0.0},
  tetangga3:  {w: 1.05, h: 0.96, jaw: 0.12, sq: 2.4, sk: -0.02, lean: 0.015, tilt: 0.0},
  udin:       {w: 0.99, h: 1.0, jaw: -0.03, sq: 2.15, sk: 0.03, lean: -0.012, tilt: 0.0},
  peronda1:   {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.4, sk: -0.03, lean: 0.015, tilt: 0.0},
  peronda2:   {w: 1.01, h: 0.99, jaw: 0.04, sq: 2.3, sk: 0.02, lean: 0.0, tilt: 0.12},
  kakek:      {w: 1.0, h: 0.98, jaw: -0.02, sq: 2.1, sk: -0.02, lean: 0.02, tilt: 0.0},
  ibu1:       {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  ibu2:       {w: 1.03, h: 0.97, jaw: 0.06, sq: 2.1, sk: -0.03, lean: 0.012, tilt: 0.0},
  ibu3:       {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.03, lean: -0.01, tilt: 0.0},
  pemuda:     {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.2, sk: 0.04, lean: -0.015, tilt: 0.0},
  gadis:      {w: 1.0, h: 0.99, jaw: -0.06, sq: 2.0, sk: -0.03, lean: 0.01, tilt: 0.0},
  bapak:      {w: 1.05, h: 0.96, jaw: 0.14, sq: 2.4, sk: 0.02, lean: 0.02, tilt: 0.0},
  anak1:      {w: 1.02, h: 0.97, jaw: 0.04, sq: 2.0, sk: 0.03, lean: 0.0, tilt: 0.0},
  anak2:      {w: 1.0, h: 0.98, jaw: -0.02, sq: 2.05, sk: -0.03, lean: 0.0, tilt: 0.0},
  anak3:      {w: 1.0, h: 0.98, jaw: -0.06, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  guru:       {w: 1.03, h: 0.98, jaw: 0.08, sq: 2.3, sk: -0.02, lean: 0.01, tilt: 0.0},
  karyo:      {w: 1.04, h: 0.98, jaw: 0.1, sq: 2.35, sk: 0.02, lean: 0.015, tilt: 0.0},
  bukaryo:    {w: 1.0, h: 0.98, jaw: -0.03, sq: 2.1, sk: 0.02, lean: 0.01, tilt: 0.0},
  joko:       {w: 1.02, h: 0.99, jaw: 0.03, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  penjaga:    {w: 1.0, h: 1.0, jaw: 0.06, sq: 2.25, sk: 0.03, lean: -0.01, tilt: 0.0},
  nyiroro:    {w: 0.96, h: 1.03, jaw: -0.08, sq: 1.95, sk: 0.0, lean: 0.0, tilt: 0.0},
  udinkecil:  {w: 1.03, h: 0.98, jaw: 0.02, sq: 2.05, sk: 0.03, lean: 0.0, tilt: 0.0},
  tono:       {w: 1.03, h: 0.98, jaw: 0.0, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  bayu:       {w: 0.98, h: 1.01, jaw: 0.04, sq: 2.25, sk: 0.03, lean: -0.01, tilt: 0.0},
  bidan:      {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  lala:       {w: 0.99, h: 0.99, jaw: -0.07, sq: 2.0, sk: -0.02, lean: 0.0, tilt: 0.0},
  rian:       {w: 1.03, h: 0.97, jaw: 0.02, sq: 2.1, sk: 0.03, lean: 0.0, tilt: 0.0},
  karso:      {w: 1.03, h: 0.97, jaw: 0.08, sq: 2.3, sk: 0.02, lean: 0.02, tilt: 0.0},
  sari:       {w: 0.99, h: 0.99, jaw: -0.06, sq: 2.0, sk: 0.02, lean: 0.0, tilt: 0.0},
  bima:       {w: 1.04, h: 0.97, jaw: 0.03, sq: 2.1, sk: -0.02, lean: 0.0, tilt: 0.0},
  darmo:      {w: 1.02, h: 0.97, jaw: 0.05, sq: 2.25, sk: -0.02, lean: 0.025, tilt: 0.0},
  jaka:       {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.2, sk: 0.03, lean: -0.01, tilt: 0.0},
  jakasetengah: {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.2, sk: 0.03, lean: -0.01, tilt: 0.0},
  jakacaping: {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.2, sk: 0.03, lean: -0.01, tilt: 0.0},
  tole:       {w: 1.03, h: 0.98, jaw: 0.02, sq: 2.05, sk: 0.03, lean: 0.0, tilt: 0.0},
  tolepj:     {w: 1.03, h: 0.98, jaw: 0.02, sq: 2.05, sk: 0.03, lean: 0.0, tilt: 0.0},
  rinakk:     {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  rinapj:     {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  mbahuti:    {w: 1.01, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.02, tilt: 0.0},
  sinta:      {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  sintapj:    {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  sintakebaya: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  ibusinta:   {w: 1.01, h: 0.98, jaw: -0.04, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  bapaksinta: {w: 1.04, h: 0.97, jaw: 0.05, sq: 2.25, sk: -0.02, lean: 0.01, tilt: 0.0},
  pengantin:  {w: 1.03, h: 0.97, jaw: 0.05, sq: 2.2, sk: -0.02, lean: 0.0, tilt: 0.0},
  dewi:       {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  dewipj:     {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  nenekdewi:  {w: 1.01, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.02, tilt: 0.0},
  ayah:       {w: 1.02, h: 1.0, jaw: 0.1, sq: 2.3, sk: 0.0, lean: 0.0, tilt: 0.0},
  iburaka:    {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  busri:      {w: 1.02, h: 0.98, jaw: 0.0, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  dimaslgsd:  {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  dimaslg:    {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  bimo:       {w: 1.03, h: 0.98, jaw: 0.02, sq: 2.05, sk: 0.03, lean: 0.0, tilt: 0.0},
  ucup:       {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: -0.03, lean: 0.0, tilt: 0.0},
  laila: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  lailakaget: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  lailacermin: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  maklong: {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  maklongcermin: {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  melurlama: {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  melurlamacermin: {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  tetuamelayu: {w: 1.02, h: 1.0, jaw: 0.06, sq: 2.25, sk: 0.02, lean: 0.01, tilt: 0.0},
  tetuamelayucermin: {w: 1.02, h: 1.0, jaw: 0.06, sq: 2.25, sk: 0.02, lean: 0.01, tilt: 0.0},
  melurkaget: {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  kadek: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  kadekbasah: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  kadekrapi: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  dadongsari: {w: 1.01, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.02, tilt: 0.0},
  kadeklama: {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  kadeklamabotak: {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  tetuabali: {w: 1.01, h: 0.99, jaw: 0.05, sq: 2.2, sk: 0.02, lean: 0.01, tilt: 0.0},
  temankadek: {w: 1.02, h: 0.98, jaw: 0.02, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  jaya: {w: 1.03, h: 0.97, jaw: 0.05, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  jayabersih: {w: 1.03, h: 0.97, jaw: 0.05, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  inaqsari: {w: 1.0, h: 0.99, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.01, tilt: 0.0},
  laudi: {w: 1.03, h: 0.97, jaw: 0.03, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  kakekamir: {w: 1.02, h: 0.99, jaw: 0.05, sq: 2.2, sk: 0.02, lean: 0.02, tilt: 0.05},
  tetuabuton: {w: 1.02, h: 0.98, jaw: 0.05, sq: 2.2, sk: 0.02, lean: 0.02, tilt: 0.0},
  bocahbuton: {w: 1.02, h: 0.98, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  buyung: {w: 1.02, h: 0.98, jaw: 0.04, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  atukleman: {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.12, sk: 0.02, lean: 0.012, tilt: 0.0},
  ujang: {w: 1.03, h: 0.98, jaw: 0.04, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  abahsarta: {w: 1.0, h: 1.0, jaw: 0.03, sq: 2.14, sk: 0.02, lean: 0.012, tilt: 0.0},
  mangdadang: {w: 1.05, h: 0.98, jaw: 0.08, sq: 2.3, sk: 0.02, lean: 0.0, tilt: 0.0},
  bocahsunda: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  tetuasunda: {w: 0.99, h: 1.0, jaw: 0.0, sq: 2.1, sk: -0.02, lean: 0.016, tilt: 0.0},
  amat: {w: 1.02, h: 0.99, jaw: 0.03, sq: 2.06, sk: -0.02, lean: 0.0, tilt: 0.0},
  amatbasah: {w: 1.02, h: 0.99, jaw: 0.03, sq: 2.06, sk: -0.02, lean: 0.0, tilt: 0.0},
  nekleha: {w: 1.01, h: 0.98, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.01, tilt: 0.0},
  rizal: {w: 1.03, h: 0.98, jaw: 0.02, sq: 2.08, sk: 0.02, lean: 0.0, tilt: 0.0},
  amak: {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  eteknur: {w: 0.99, h: 1.0, jaw: -0.04, sq: 2.04, sk: -0.02, lean: 0.0, tilt: 0.0},
  anakminang: {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  tetuaminang: {w: 0.98, h: 1.0, jaw: -0.02, sq: 2.1, sk: -0.02, lean: 0.02, tilt: 0.0},
  mira: {w: 1.02, h: 0.98, jaw: -0.02, sq: 2.03, sk: 0.0, lean: 0.0, tilt: 0.0},
  atukjalil: {w: 1.01, h: 1.0, jaw: 0.03, sq: 2.12, sk: 0.02, lean: 0.012, tilt: 0.0},
  igo: {w: 1.03, h: 0.98, jaw: 0.03, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  kakeklunsa: {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.12, sk: 0.02, lean: 0.01, tilt: 0.0},
  anaktaman: {w: 0.98, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  tetuataman: {w: 0.98, h: 1.0, jaw: -0.02, sq: 2.1, sk: -0.02, lean: 0.02, tilt: 0.0},
  anakbugis: {w: 0.98, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  datukbugis: {w: 0.98, h: 1.0, jaw: -0.02, sq: 2.1, sk: -0.02, lean: 0.02, tilt: 0.0},
  pakdaeng: {w: 1.02, h: 1.0, jaw: 0.06, sq: 2.25, sk: 0.02, lean: 0.01, tilt: 0.0},
  becce: {w: 1.02, h: 0.98, jaw: -0.03, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  neneksitti: {w: 1.0, h: 0.98, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.015, tilt: 0.0},
  tonokp: {w: 1.03, h: 0.97, jaw: 0.04, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  tinikp: {w: 1.02, h: 0.97, jaw: 0.0, sq: 2.02, sk: 0.0, lean: 0.0, tilt: -0.09},
  tinitp: {w: 1.02, h: 0.97, jaw: 0.0, sq: 2.02, sk: 0.0, lean: 0.0, tilt: 0.0},
  mbahkarso: {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.15, sk: 0.02, lean: 0.014, tilt: 0.0},
  simbahjw: {w: 0.99, h: 1.01, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.012, tilt: 0.0},
  bocahjwa: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  bocahjwi: {w: 1.01, h: 0.98, jaw: -0.02, sq: 2.02, sk: 0.02, lean: 0.0, tilt: 0.0},
  awang: {w: 1.02, h: 0.98, jaw: 0.04, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  nektimah: {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.01, tilt: 0.0},
  bujangmelayu: {w: 1.0, h: 1.0, jaw: 0.0, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  galuh: {w: 0.99, h: 1.0, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  kaisaman: {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.012, tilt: 0.0},
  amangudin: {w: 1.02, h: 0.98, jaw: 0.05, sq: 2.2, sk: 0.02, lean: 0.0, tilt: 0.0},
  acilmina: {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  datubanjar: {w: 0.99, h: 1.01, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.012, tilt: 0.0},
  pemudabanjar: {w: 1.0, h: 0.99, jaw: 0.03, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  utuh: {w: 1.02, h: 0.98, jaw: 0.04, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  niniijah: {w: 1.0, h: 0.99, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.01, tilt: 0.0},
  kaibanjar: {w: 1.0, h: 1.0, jaw: 0.03, sq: 2.15, sk: 0.02, lean: 0.012, tilt: 0.0},
  bocahbanjar: {w: 1.03, h: 0.97, jaw: 0.05, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  malinglama: {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  papuq: {w: 1.0, h: 1.0, jaw: 0.03, sq: 2.15, sk: 0.02, lean: 0.012, tilt: 0.0},
  bocahsasak: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  baso: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  basokaget: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  basobiru: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  pamandaeng: {w: 1.02, h: 1.0, jaw: 0.06, sq: 2.25, sk: 0.02, lean: 0.01, tilt: 0.0},
  basolama: {w: 0.98, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  basolamakaget: {w: 0.98, h: 1.0, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  tetuabugis: {w: 0.98, h: 1.0, jaw: -0.02, sq: 2.1, sk: -0.02, lean: 0.02, tilt: 0.0},
  udincs:     {w: 1.03, h: 0.97, jaw: 0.05, sq: 2.1, sk: 0.03, lean: 0.0, tilt: 0.0},
  udincssd:   {w: 1.03, h: 0.97, jaw: 0.05, sq: 2.1, sk: 0.03, lean: 0.0, tilt: 0.0},
  emak:       {w: 1.02, h: 0.98, jaw: 0.06, sq: 2.05, sk: -0.02, lean: 0.01, tilt: 0.0},
  buguru:     {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  mbahceker:  {w: 1.0, h: 1.0, jaw: 0.02, sq: 2.15, sk: 0.02, lean: 0.014, tilt: 0.0},
  bocahceker: {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.05, sk: -0.03, lean: 0.0, tilt: 0.0},
  buderatmi:  {w: 1.03, h: 0.97, jaw: 0.08, sq: 2.1, sk: 0.02, lean: 0.012, tilt: 0.0},
  bimobasah:  {w: 1.03, h: 0.98, jaw: 0.02, sq: 2.05, sk: 0.03, lean: 0.0, tilt: 0.0},
  raka:       {w: 1.02, h: 0.97, jaw: -0.03, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  kaksari:    {w: 0.99, h: 0.99, jaw: -0.07, sq: 2.0, sk: -0.02, lean: 0.0, tilt: 0.0},
  ijah:       {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.03, lean: 0.03, tilt: 0.0},
  paktani:    {w: 1.03, h: 0.97, jaw: 0.08, sq: 2.3, sk: 0.02, lean: 0.02, tilt: 0.0},
  dimas:      {w: 1.02, h: 0.98, jaw: 0.0, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  putri:      {w: 1.0, h: 0.99, jaw: -0.06, sq: 2.0, sk: -0.03, lean: 0.0, tilt: 0.0},
  bayusmp:    {w: 1.04, h: 0.97, jaw: 0.04, sq: 2.15, sk: 0.03, lean: 0.0, tilt: 0.0},
  smp1:       {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  smp2:       {w: 1.02, h: 0.97, jaw: 0.02, sq: 2.1, sk: -0.02, lean: 0.0, tilt: 0.0},
  smp3:       {w: 1.0, h: 0.99, jaw: -0.05, sq: 2.0, sk: 0.03, lean: 0.0, tilt: 0.0},
  smp4:       {w: 1.0, h: 0.98, jaw: -0.03, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  karto:      {w: 1.03, h: 0.97, jaw: 0.06, sq: 2.3, sk: -0.02, lean: 0.02, tilt: 0.0},
  makjoko:    {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  doni:       {w: 1.02, h: 0.98, jaw: -0.04, sq: 2.1, sk: 0.03, lean: 0.0, tilt: 0.0},
  murid1:     {w: 1.0, h: 0.99, jaw: -0.02, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  murid2:     {w: 1.0, h: 0.98, jaw: -0.06, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  murid3:     {w: 1.01, h: 0.97, jaw: -0.05, sq: 2.05, sk: -0.03, lean: 0.0, tilt: 0.0},
  murid4:     {w: 1.03, h: 0.97, jaw: 0.02, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  murid5:     {w: 0.99, h: 0.99, jaw: -0.06, sq: 2.0, sk: 0.03, lean: 0.0, tilt: 0.0},
  murid6:     {w: 1.02, h: 0.96, jaw: -0.03, sq: 2.1, sk: -0.02, lean: 0.0, tilt: 0.0},
  murid7:     {w: 1.0, h: 0.98, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  murid8:     {w: 1.03, h: 0.98, jaw: 0.0, sq: 2.1, sk: 0.02, lean: 0.0, tilt: 0.0},
  murid9:     {w: 1.0, h: 0.98, jaw: -0.06, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
  rina:       {w: 1.0, h: 0.98, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.0, tilt: 0.0},
  kala:       {w: 1.08, h: 0.95, jaw: 0.16, sq: 2.45, sk: 0.0, lean: 0.0, tilt: 0.0},
  nenek:      {w: 1.0, h: 0.98, jaw: -0.05, sq: 2.05, sk: 0.02, lean: 0.02, tilt: 0.0},
  tuyul:      {w: 1.06, h: 0.96, jaw: -0.12, sq: 2.1, sk: 0.0, lean: 0.0, tilt: 0.0},
  bocah1:     {w: 1.02, h: 0.98, jaw: -0.04, sq: 2.1, sk: 0.03, lean: 0.0, tilt: 0.0},
  bocah2:     {w: 1.0, h: 0.98, jaw: -0.06, sq: 2.05, sk: -0.02, lean: 0.0, tilt: 0.0},
};
type Pt = [number, number];
/** filled brush stroke along a quadratic curve p0-c-p1 with width w0 -> wm (middle) -> w1 (pointed or blunt ends) */
function brush(g: G, p0: Pt, c: Pt, p1: Pt, w0: number, wm: number, w1: number, col = INK) {
  const N = 18, L: Pt[] = [], R: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t;
    const x = a * p0[0] + b * c[0] + d * p1[0], y = a * p0[1] + b * c[1] + d * p1[1];
    const tx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), ty = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]), n = Math.hypot(tx, ty) || 1;
    const tp = t < 0.42 ? t / 0.42 * 0.5 : 0.5 + (t - 0.42) / 0.58 * 0.5;   // LINEWEIGHT: peak at 42 % (heavier start), long taper to the tip
    const w = (tp < 0.5 ? w0 + (wm - w0) * Math.sin(Math.PI * tp) : w1 + (wm - w1) * Math.sin(Math.PI * tp)) / 2;
    L.push([x - (ty / n) * w, y + (tx / n) * w]); R.push([x + (ty / n) * w, y - (tx / n) * w]);
  }
  g.beginPath(); g.moveTo(...L[0]); for (const p of L.slice(1)) g.lineTo(...p); for (const p of R.reverse()) g.lineTo(...p); g.closePath(); g.fillStyle = col; g.fill();
  if (w0 > 0.004) { g.beginPath(); g.arc(p0[0], p0[1], w0 / 2, 0, 7); g.fill(); }
  if (w1 > 0.004) { g.beginPath(); g.arc(p1[0], p1[1], w1 / 2, 0, 7); g.fill(); }
}
/** brush-weight outline: the ink shape shifted down/back, painted UNDER the fill -> heavier lower edge, lighter top edge */
function inkUnder(g: G, path: () => void, k = 1) { g.save(); g.translate(INK_DX * k * 0.5, INK_DY * k * 0.5); rawInk++; g.beginPath(); path(); g.lineWidth = OUT * 0.6; g.strokeStyle = INK; g.stroke(); rawInk--; g.fillStyle = INK; g.fill(); g.restore(); }
function poly(g: G, pts: Pt[]) { g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); }
/** head silhouette: superellipse with jaw widening, shear and (side view) a forward chin */
function headPts(who: Who, view: View, rx: number, ry: number): Pt[] {
  const S = SHAPES[who], out: Pt[] = [], n = S.sq, N = 72, sk = view === 'back' ? -S.sk : S.sk;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    let x = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);   // y down: +1 = chin
    x *= rx * S.w * (1 + S.jaw * y); y *= ry * S.h;
    x += sk * rx * (y / ry);
    if (view === 'side') x += 0.07 * rx * Math.max(0, y / ry) * Math.max(0, c) - 0.03 * rx * Math.max(0, -y / ry);   // chin forward, skull back
    out.push([x, y]);
  }
  return out;
}
/** body silhouette ("sack"): elliptical shoulders (us), profile through the widest point, rounded or sharp hem corners (ub) */
type Sack = {t: number; m: number; my: number; b: number; us: number; ub: number; hem: number; lean: number; fr: number; bk: number};
function sackPts(top: number, bot: number, S: Sack): Pt[] {
  const N = 48, h = bot - top, side = (sgn: number): Pt[] => {
    const pts: Pt[] = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N; let w: number;
      if (u < S.my) { const k = u / S.my; w = S.t + (S.m - S.t) * Math.sin(k * Math.PI / 2); }
      else { const k = (u - S.my) / (1 - S.my); w = S.m + (S.b - S.m) * (1 - Math.cos(k * Math.PI / 2)); }
      const rs = Math.min(S.us * h, w), rb = Math.min(S.ub * h, w);                            // circular corner radii
      if (u < S.us) w -= rs * (1 - Math.sqrt(Math.max(0, 1 - Math.pow(1 - u / S.us, 2))));     // shoulder rounding
      if (u > 1 - S.ub) w -= rb * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((u - 1 + S.ub) / S.ub, 2))));   // hem corner rounding
      w = Math.max(0, w);
      const bump = Math.sin(Math.PI * Math.min(1, u / 0.95)) ** 1.5;
      w *= sgn > 0 ? 1 + S.fr * bump : 1 - S.bk * bump;                                       // front belly / flatter back
      pts.push([sgn * w + S.lean * (1 - u), top + u * h]);
    }
    return pts;
  };
  const R = side(1), Lf = side(-1).reverse(), hem: Pt[] = [];
  for (let i = 1; i < 8; i++) { const x = R[N][0] + (Lf[0][0] - R[N][0]) * (i / 8); hem.push([x, bot + S.hem * Math.sin(Math.PI * i / 8)]); }
  return [...R, ...hem, ...Lf];
}


// ---------- LINEWEIGHT: variable-width ink (see SHAPE_GUIDE "Line weight") ----------
// Every Canvas2D stroke() on a part texture is intercepted: the current path (recorded by patched path methods) is re-drawn as a filled
// ribbon whose width varies along the path. Closed outlines: heavy on the lower/left (shadow) side, thin on the upper/right (light) side,
// slow hand-drawn wobble, offset slightly outward. Open thin lines: tapered to points at both ends, belly toward the start.
let rawInk = 0;                                   // >0: strokes are used as geometry (limb sticks, ink grow) -> pass through untouched
const LIGHT: Pt = [0.5, -0.866];                  // direction TOWARDS the light (screen, y down): upper right
type SubP = {pts: Pt[]; closed: boolean};
const hash = (x: number, y = 0) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
function resample(pts: Pt[], closed: boolean, step: number): Pt[] {
  const out: Pt[] = [], n = pts.length, m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / step));
    for (let j = 0; j < k; j++) out.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]);
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
function inkRibbon(g: G, sp: SubP, lw: number) {
  let pts = sp.pts.filter((p, i, a) => i === 0 || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-6);
  const closed = sp.closed && pts.length > 2; if (pts.length < 2) return;
  pts = resample(pts, closed, 0.0022); const n = pts.length; if (n < 3) return;
  // arc length, tangents (window +-2), orientation
  const s: number[] = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = s[n - 1] + (closed ? Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) : 0);
  const idx = (i: number) => closed ? (i + n * 4) % n : Math.min(n - 1, Math.max(0, i));
  let area = 0; if (closed) for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const sgn = closed ? (area > 0 ? 1 : -1) : 1, ph = hash(pts[0][0], pts[0][1]) * 6.283;
  const str = Math.min(1, Math.max(0.3, (lw - 0.003) / 0.009));     // thin interior lines vary less than silhouettes
  const Lh: Pt[] = [], Rh: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[idx(i - 2)], b = pts[idx(i + 2)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
    const nx = ty * sgn, ny = -tx * sgn;                                // outward (closed) / left (open)
    let w: number, off = 0;
    if (closed) {
      const facing = nx * LIGHT[0] + ny * LIGHT[1];                     // +1 = faces the light
      let f = 1 - 0.46 * facing + (ny > 0.75 ? 0.12 : 0);               // 0.54 (lit top-right) .. 1.58 (shadow bottom-left)
      f = 1 + (f - 1) * str;
      const u = s[i];
      f *= 1 + 0.09 * Math.sin(6.283 * u / 0.31 + ph) + 0.05 * Math.sin(6.283 * u / 0.117 + 2 * ph);
      const a2 = pts[idx(i - 5)], b2 = pts[idx(i + 5)], c1x = pts[i][0] - a2[0], c1y = pts[i][1] - a2[1], c2x = b2[0] - pts[i][0], c2y = b2[1] - pts[i][1];
      const turn = Math.abs(Math.atan2(c1x * c2y - c1y * c2x, c1x * c2x + c1y * c2y)); f *= 1 - 0.14 * Math.min(1, turn / 1.2);   // sharp corners slim down
      w = lw * 1.08 * Math.max(0.52, f); off = 0.14 * w;
    } else {
      const u = s[i] / (tot || 1), up = u < 0.4 ? u / 0.4 * 0.5 : 0.5 + (u - 0.4) / 0.6 * 0.5;
      w = lw * (0.22 + 1.0 * Math.pow(Math.sin(Math.PI * up), 0.75));  // pointed ends, belly near the start
    }
    Lh.push([pts[i][0] + nx * (off + w / 2), pts[i][1] + ny * (off + w / 2)]); Rh.push([pts[i][0] + nx * (off - w / 2), pts[i][1] + ny * (off - w / 2)]);
  }
  g.beginPath();
  if (closed) { g.moveTo(...Lh[0]); for (const p of Lh) g.lineTo(...p); g.closePath(); g.moveTo(...Rh[n - 1]); for (let i = n - 1; i >= 0; i--) g.lineTo(...Rh[i]); g.closePath(); }
  else { g.moveTo(...Lh[0]); for (const p of Lh) g.lineTo(...p); for (let i = n - 1; i >= 0; i--) g.lineTo(...Rh[i]); g.closePath(); }
  g.fillStyle = g.strokeStyle as string; g.fill('nonzero');
}
function installInk(g: any) {
  let subs: SubP[] = [], cur: SubP | null = null;
  const wrap = (name: string, fn: (...a: any[]) => void) => { const o = g[name].bind(g); g[name] = (...a: any[]) => { if (!rawInk) fn(...a); return o(...a); }; };
  const last = (): Pt => cur && cur.pts.length ? cur.pts[cur.pts.length - 1] : [0, 0];
  const add = (x: number, y: number) => { if (!cur) { cur = {pts: [], closed: false}; subs.push(cur); } cur.pts.push([x, y]); };
  wrap('beginPath', () => { subs = []; cur = null; });
  wrap('moveTo', (x, y) => { cur = {pts: [[x, y]], closed: false}; subs.push(cur); });
  wrap('lineTo', (x, y) => add(x, y));
  wrap('quadraticCurveTo', (cx, cy, x, y) => { const p = last(); for (let i = 1; i <= 14; i++) { const t = i / 14, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t; add(a * p[0] + b * cx + d * x, a * p[1] + b * cy + d * y); } });
  wrap('bezierCurveTo', (c1x, c1y, c2x, c2y, x, y) => { const p = last(); for (let i = 1; i <= 18; i++) { const t = i / 18, u = 1 - t; add(u * u * u * p[0] + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x, u * u * u * p[1] + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y); } });
  const arcs = (x: number, y: number, rx: number, ry: number, rot: number, a0: number, a1: number, ccw: boolean) => {
    let d = a1 - a0; if (!ccw && d < 0) d = d % (2 * Math.PI) + 2 * Math.PI; if (ccw && d > 0) d = d % (2 * Math.PI) - 2 * Math.PI; if (Math.abs(d) > 2 * Math.PI) d = Math.sign(d) * 2 * Math.PI;
    const N = Math.max(8, Math.ceil(Math.abs(d) * 14)), cr = Math.cos(rot), sr = Math.sin(rot);
    const full = Math.abs(Math.abs(d) - 2 * Math.PI) < 1e-3;
    for (let i = 0; i <= N - (full ? 1 : 0); i++) { const a = a0 + d * i / N, px = Math.cos(a) * rx, py = Math.sin(a) * ry; add(x + px * cr - py * sr, y + px * sr + py * cr); }
    if (full && cur) cur.closed = true;
  };
  wrap('arc', (x, y, r, a0, a1, ccw) => arcs(x, y, r, r, 0, a0, a1, !!ccw));
  wrap('ellipse', (x, y, rx, ry, rot, a0, a1, ccw) => arcs(x, y, rx, ry, rot, a0, a1, !!ccw));
  wrap('rect', (x, y, w, h) => { cur = {pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], closed: true}; subs.push(cur); cur = null; });
  wrap('closePath', () => { if (cur) { cur.closed = true; cur = null; } });
  const orig = g.stroke.bind(g);
  g.stroke = () => {
    if (rawInk || !subs.length || g.getLineDash().length) return orig();
    const lw = g.lineWidth as number; const keep = g.fillStyle;
    const open = subs.filter((q) => !q.closed && q.pts.length > 1), thick = lw > 0.0095;
    if (open.length && thick && open.length === subs.length) return orig();       // thick open lines are geometry (straps, belts, handles)
    const snap = subs.slice(); rawInk++;
    for (const q of snap) { if (q.pts.length < 2) continue; if (!q.closed && thick) { g.beginPath(); g.moveTo(...q.pts[0]); for (const p of q.pts.slice(1)) g.lineTo(...p); g.lineWidth = lw; orig(); } else inkRibbon(g, q, lw); }
    rawInk--; g.fillStyle = keep; g.lineWidth = lw; subs = snap;
  };
}

// ---------- texture cache ----------
type G = CanvasRenderingContext2D;
export type PartTex = {key: string; tex: THREE.Texture; w: number; h: number; ax: number; ay: number};
const cache = new Map<string, PartTex>();
function mk(key: string, w: number, h: number, ax: number, ay: number, ppm: number, draw: (g: G) => void): PartTex {
  const hit = cache.get(key); if (hit) return hit;
  const c = document.createElement('canvas'); c.width = Math.ceil(w * ppm); c.height = Math.ceil(h * ppm);
  const g = c.getContext('2d')!; g.lineJoin = 'round'; g.lineCap = 'round'; installInk(g);
  g.translate(ax * ppm, ay * ppm); g.scale(ppm, ppm); draw(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const p = {key, tex: t, w, h, ax, ay}; cache.set(key, p); return p;
}
const inkS = (g: G, w = OUT, col = INK) => { g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
const fillInk = (g: G, col: string, w = OUT) => { g.fillStyle = col; g.fill(); inkS(g, w); };
const SHADE = '#cfc3d6';                     // multiply colour of the single cel band (cool lilac, like the set's toon ramp)
/** single cel band: multiply the crescent that is inside `path` but outside `path` shifted by (dx, dy) */
function celBand(g: G, path: () => void, dx: number, dy: number, col = SHADE) {
  g.save(); g.beginPath(); path(); g.clip();
  g.globalCompositeOperation = 'multiply'; g.beginPath(); path(); g.translate(dx, dy); path(); g.translate(-dx, -dy);
  g.fillStyle = col; g.fill('evenodd'); g.restore();
}
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => g.ellipse(x, y, Math.max(rx, 1e-4), Math.max(ry, 1e-4), rot, 0, Math.PI * 2);
let rs = 1; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);

// ---------- primitive shapes (limbs, hands, feet): ink layer = same shapes grown by the outline width ----------
/** c circle, k stick, e ellipse, t TAPERED stick [x0,y0,x1,y1,w0,w1] (round caps), p polygon (round joins) */
type Prim = {c?: [number, number, number]; k?: [number, number, number, number, number]; e?: [number, number, number, number, number]; t?: [number, number, number, number, number, number]; p?: Pt[]};
function prims(g: G, ps: Prim[], col: string, grow: number) {
  rawInk++; try { primsRaw(g, ps, col, grow); } finally { rawInk--; }
}
function primsRaw(g: G, ps: Prim[], col: string, grow: number) {
  g.fillStyle = col; g.strokeStyle = col;
  for (const p of ps) {
    g.beginPath();
    if (p.c) { g.arc(p.c[0], p.c[1], p.c[2] + grow, 0, Math.PI * 2); g.fill(); }
    if (p.k) { g.moveTo(p.k[0], p.k[1]); g.lineTo(p.k[2], p.k[3]); g.lineWidth = p.k[4] + 2 * grow; g.stroke(); }
    if (p.e) { ell(g, p.e[0], p.e[1], p.e[2] + grow, p.e[3] + grow, p.e[4]); g.fill(); }
    if (p.t) { const [x0, y0, x1, y1, w0, w1] = p.t, d = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / d, ny = (x1 - x0) / d, a = w0 / 2 + grow, b = w1 / 2 + grow;
      g.moveTo(x0 + nx * a, y0 + ny * a); g.lineTo(x1 + nx * b, y1 + ny * b); g.lineTo(x1 - nx * b, y1 - ny * b); g.lineTo(x0 - nx * a, y0 - ny * a); g.closePath(); g.fill();
      g.beginPath(); g.arc(x0, y0, a, 0, 7); g.fill(); g.beginPath(); g.arc(x1, y1, b, 0, 7); g.fill(); }
    if (p.p) { poly(g, p.p); g.fill(); if (grow > 0) { g.lineWidth = 2 * grow; g.lineJoin = 'round'; g.stroke(); } }
  }
}
function primTex(key: string, ps: Prim[], col: string, inkW: number, box: [number, number, number, number], ppm = 900) {
  const [x0, y0, x1, y1] = box, pad = inkW * 1.7 + 0.012;
  return {
    ink: mk(key + ':ink', x1 - x0 + 2 * pad, y1 - y0 + 2 * pad, -x0 + pad, -y0 + pad, ppm, (g) => { prims(g, ps, INK, inkW * 0.58); g.save(); g.translate(-inkW * 0.38, inkW * 0.6); prims(g, ps, INK, inkW * 0.6); g.restore(); }),   // LINEWEIGHT: upper-right 0.58 inkW, lower-left ~1.1 inkW

    fill: mk(key + ':fill', x1 - x0 + 2 * pad, y1 - y0 + 2 * pad, -x0 + pad, -y0 + pad, ppm, (g) => prims(g, ps, col, 0)),
  };
}
export type InkFill = ReturnType<typeof primTex>;

/** a limb segment hanging DOWN from its pivot (length len). kinds: arm / leg / bigU (strong upper arm) / bigF */
// SHAPE: limbs taper toward the extremity (thigh 32->28 mm, shin 28->23, upper arm 27->23, forearm 23->19); widths match at the joints
const LIMB_W: Record<string, [number, number]> = {leg: [0.032, 0.028], shin: [0.028, 0.023], arm: [0.027, 0.023], fore: [0.023, 0.019], bigU: [0.095, 0.08], bigF: [0.082, 0.062]};
export function limbTex(kind: 'arm' | 'fore' | 'leg' | 'shin' | 'bigU' | 'bigF', len: number, skin = '#f2d6bd'): InkFill {
  const [w, w1] = LIMB_W[kind];
  const col = kind === 'bigU' || kind === 'bigF' ? skin : LIMB;
  const ps: Prim[] = [{t: [0, 0, 0, len, w, w1]}];
  if (kind === 'bigU') ps.push({e: [0.012, len * 0.45, 0.058, 0.08, 0]});   // biceps bulge
  const t = primTex(`limb:${kind}:${len.toFixed(3)}:${col}`, ps, col, LIMB_INK, [-w, -w / 2, w + 0.06, len + w / 2]);
  if (kind === 'bigU') { // rolled cream sleeve over the shoulder end (drawn into the fill layer)
    const k2 = `limb:bigU:${len.toFixed(3)}:${col}:sleeve`;
    const f = t.fill; t.fill = mk(k2, f.w, f.h, f.ax, f.ay, 900, (g) => {
      prims(g, ps, col, 0);
      g.save(); g.beginPath(); g.rect(-0.08, -0.07, 0.17, 0.13); g.clip(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, len); g.lineWidth = w + 0.004; g.strokeStyle = '#ece0c6'; g.stroke();
      g.beginPath(); g.moveTo(-w / 2 - 0.004, 0.055); g.quadraticCurveTo(0, 0.07, w / 2 + 0.004, 0.055); g.lineWidth = 0.008; g.strokeStyle = INK; g.stroke(); g.restore();
    });
  }
  return t;
}
export type HandK = 'fist' | 'open' | 'point' | 'thumb';
export function handTex(kind: HandK, big = false, skin = '#f2d6bd'): InkFill {
  const r = big ? 0.048 : 0.03, col = big ? skin : LIMB;
  const ps: Prim[] = [];
  if (kind === 'fist') ps.push({c: [0, 0.008, r]});
  if (kind === 'open') ps.push({e: [0, 0.018, r * 1.05, r * 1.3, 0]}, {e: [r * 0.95, 0.0, r * 0.38, r * 0.62, -0.7]});
  if (kind === 'point') ps.push({c: [0, 0.006, r]}, {k: [0, 0.01, 0, r + 0.05, r * 0.5]});
  if (kind === 'thumb') ps.push({c: [0, 0.008, r * 1.05]}, {k: [0, 0, 0, r + 0.035, r * 0.75]});
  return primTex(`hand:${kind}:${big}:${col}`, ps, col, big ? 0.011 : LIMB_INK, [-r * 1.6, -r * 1.4, r * 1.6, r * 1.6 + 0.06]);
}
/** shoe at the ankle; side view points to +x. SHAPE: a wedge - square heel, tapered toe that tips up (was an ellipse) */
export function footTex(view: View, col: string, small = false): InkFill {
  const k = small ? 0.8 : 1;
  const ps: Prim[] = view === 'side'
    ? [{p: [[-0.03 * k, -0.002], [0.025 * k, -0.006], [0.07 * k, 0.004], [0.098 * k, 0.012 * k], [0.09 * k, 0.03 * k], [-0.026 * k, 0.03 * k], [-0.034 * k, 0.02 * k]]}, {t: [0, -0.01, 0, 0.006, 0.025, 0.025]}]
    : [{p: [[-0.024 * k, -0.002], [0.024 * k, -0.002], [0.044 * k, 0.026 * k], [0.03 * k, 0.034 * k], [-0.03 * k, 0.034 * k], [-0.044 * k, 0.026 * k]]}, {t: [0, -0.01, 0, 0.006, 0.025, 0.025]}];
  return primTex(`foot2:${view}:${col}:${k}`, ps, col, LIMB_INK, [-0.08, -0.03, 0.11, 0.05]);
}

// ---------- body (anchor = hips) ----------
function bean(g: G, wt: number, wb: number, top: number, bot: number, bulge = 1.05) {
  const h = bot - top, rt = Math.min(wt / 2, h * 0.36), rb = Math.min(wb / 2, h * 0.2);
  const mx = (Math.max(wt, wb) / 2) * bulge, my = top + h * 0.55;
  g.moveTo(0, top);
  g.bezierCurveTo(wt * 0.36, top, wt / 2, top + rt * 0.3, wt / 2, top + rt);
  g.bezierCurveTo(mx, my - h * 0.15, mx, my + h * 0.12, wb / 2, bot - rb);
  g.bezierCurveTo(wb / 2, bot - rb * 0.2, wb * 0.32, bot, 0, bot);
  g.bezierCurveTo(-wb * 0.32, bot, -wb / 2, bot - rb * 0.2, -wb / 2, bot - rb);
  g.bezierCurveTo(-mx, my + h * 0.12, -mx, my - h * 0.15, -wt / 2, top + rt);
  g.bezierCurveTo(-wt / 2, top + rt * 0.3, -wt * 0.36, top, 0, top);
  g.closePath();
}
export function bodyDims(L: Look, view: View) {
  const wd = (L.wide ?? 1) * 0.84, dress = L.outfit === 'dress' || L.outfit === 'saree';   // FACES: bodies 16 % narrower -> head ~1.15-1.25x body width
  return view === 'side' ? {wt: 0.27 * wd, wb: (dress ? 0.42 : 0.31) * wd} : {wt: 0.36 * wd, wb: (dress ? 0.52 : 0.41) * wd};
}
/** SHAPE: one silhouette family per outfit (see SHAPE_GUIDE): suit = trapezoid sack with firm shoulders and squared hem corners,
 *  dress = A-line (narrow rounded shoulders, flared sharp-cornered hem), overalls = broad barrel, vest = long capsule, kid = round pod.
 *  Side view: belly bulges forward, back is flatter. Front view: a small per-character lean (asymmetry). */
export function sackFor(who: Who, view: View): Sack {
  const L = LOOKS[who], {wt, wb} = bodyDims(L, view), side = view === 'side', ln = view === 'front' ? SHAPES[who].lean : view === 'back' ? -SHAPES[who].lean : 0.012;
  const fr = side ? 0.1 : 0, bk = side ? 0.07 : 0;
  switch (L.outfit) {
    case 'suit': return {t: wt / 2, m: wb / 2 * 1.04, my: 0.6, b: wb / 2 * 0.95, us: 0.2, ub: 0.07, hem: 0.006, lean: ln, fr, bk};
    case 'dress': return {t: wt / 2 * 0.88, m: wb / 2 * 0.98, my: 0.97, b: wb / 2, us: 0.24, ub: 0.03, hem: 0.016, lean: ln, fr: side ? 0.06 : 0, bk: side ? 0.05 : 0};
    case 'overalls': return {t: wt / 2 * 1.04, m: wb / 2 * 1.05, my: 0.45, b: wb / 2 * 0.9, us: 0.17, ub: 0.14, hem: 0.004, lean: ln, fr: side ? 0.12 : 0, bk};
    case 'saree': return {t: wt / 2 * 0.9, m: wb / 2 * 0.97, my: 0.9, b: wb / 2 * 0.95, us: 0.24, ub: 0.05, hem: 0.01, lean: ln, fr: side ? 0.06 : 0, bk: side ? 0.05 : 0};
    case 'kurta': return {t: wt / 2 * 0.98, m: wb / 2 * 1.02, my: 0.6, b: wb / 2 * 0.94, us: 0.24, ub: 0.1, hem: 0.006, lean: ln, fr, bk};
    case 'bare': return {t: wt / 2 * 0.86, m: wb / 2 * 1.12, my: 0.62, b: wb / 2 * 0.92, us: 0.34, ub: 0.24, hem: 0.0, lean: ln, fr: side ? 0.14 : 0, bk};
    case 'kaos': return {t: wt / 2 * 0.97, m: wb / 2 * 1.0, my: 0.55, b: wb / 2 * 0.93, us: 0.26, ub: 0.12, hem: 0.004, lean: ln, fr, bk};
    case 'vest': return {t: wt / 2 * 0.98, m: wb / 2 * 1.02, my: 0.58, b: wb / 2 * 0.9, us: 0.26, ub: 0.16, hem: 0.004, lean: ln, fr, bk};
    default: return {t: wt / 2, m: wb / 2 * 1.06, my: 0.55, b: wb / 2 * 0.88, us: 0.32, ub: 0.2, hem: 0.0, lean: ln, fr, bk};
  }
}
/** batik kawung/parang hint: small ink-coloured ovals in a staggered grid plus thin diagonal rails */
function batik(g: G, y0: number, y1: number, col: string) {
  g.save(); g.globalAlpha = 0.55; g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 0.004;
  let r = 0; for (let y = y0 + 0.03; y < y1; y += 0.06, r++) for (let x = -0.36 + (r % 2) * 0.03; x < 0.37; x += 0.06) {
    for (const [dx, dy] of [[0.011, 0], [-0.011, 0], [0, 0.011], [0, -0.011]]) { g.beginPath(); g.ellipse(x + dx, y + dy, 0.009, 0.005, dx ? 0 : Math.PI / 2, 0, 7); g.fill(); } }
  for (let x = -0.6; x < 0.6; x += 0.12) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x + (y1 - y0) * 0.6, y1); g.stroke(); }
  g.restore();
}
export function bodyTex(who: Who, view: View): PartTex {
  const L = LOOKS[who], {wt, wb} = bodyDims(L, view), top = -SK.TOP, bot = SK.BOT, W = Math.max(wt, wb) * 1.3 + 0.1;
  const pts = sackPts(top, bot, sackFor(who, view));
  return mk(`body:${who}:${view}`, W, SK.TOP + SK.BOT + 0.1, W / 2, SK.TOP + 0.04, 900, (g) => {
    const P = () => poly(g, pts);
    inkUnder(g, P);
    const side = view === 'side', back = view === 'back', fx = side ? 1 : 0; // fx: details shift to the front edge in side view
    g.beginPath(); P(); g.fillStyle = L.main; g.fill();
    g.save(); g.beginPath(); P(); g.clip();
    const thin = 0.0075;
    const lineP = (pts: [number, number][], w = thin, col = INK) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
    const band = (y0: number, y1: number, col: string) => { g.fillStyle = col; g.fillRect(-0.5, y0, 1, y1 - y0); lineP([[-0.5, y0], [0.5, y0]]); };
    if (L.outfit === 'suit') {
      band(bot - 0.085, bot + 0.1, L.pants!);
      if (!side && !back) lineP([[0, bot - 0.08], [0, bot]], 0.005, 'rgba(36,23,38,.5)');
      if (L.apron) { // grocer's apron over the suit
        if (back) { lineP([[-0.3, -0.2], [0.3, -0.2]], 0.02, '#efe4cc'); lineP([[-0.04, -0.2], [-0.07, -0.12]], 0.014, '#efe4cc'); lineP([[0.04, -0.2], [0.07, -0.12]], 0.014, '#efe4cc'); }
        else {
          g.beginPath(); if (side) { g.moveTo(-0.02, -0.22); g.lineTo(0.3, -0.22); g.lineTo(0.3, bot + 0.02); g.lineTo(0.0, bot + 0.02); g.closePath(); }
          else { g.moveTo(-0.15, -0.22); g.lineTo(0.15, -0.22); g.lineTo(0.17, bot - 0.005); g.quadraticCurveTo(0, bot + 0.01, -0.17, bot - 0.005); g.closePath(); }
          g.fillStyle = '#efe4cc'; g.fill(); g.lineWidth = thin; g.strokeStyle = INK; g.stroke();
          lineP([[-0.3, -0.225], [0.3, -0.225]], 0.014, '#efe4cc'); lineP([[-0.3, -0.232], [0.3, -0.232]], 0.004); lineP([[-0.3, -0.216], [0.3, -0.216]], 0.004);
          if (!side) { g.beginPath(); g.rect(-0.07, -0.15, 0.14, 0.07); g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke(); }
        }
      }
      if (back) { lineP([[0, top + 0.06], [0, bot - 0.09]], 0.005, 'rgba(36,23,38,.45)'); g.beginPath(); g.ellipse(0, top + 0.01, 0.07, 0.035, 0, 0, Math.PI); g.fillStyle = L.second; g.fill(); }
      else {
        const cx = fx * 0.085, vw = side ? 0.04 : 0.078;
        g.beginPath(); g.moveTo(cx - vw, top + 0.015); g.lineTo(cx + (side ? 0.01 : 0), top + 0.2); g.lineTo(cx + vw + (side ? 0.06 : 0), top + 0.015); g.closePath(); fillInk(g, L.second, thin);
        // tie
        const tx = cx + (side ? 0.035 : 0);
        g.beginPath(); g.moveTo(tx - 0.02, top + 0.035); g.lineTo(tx + 0.02, top + 0.035); g.lineTo(tx + 0.013, top + 0.062); g.lineTo(tx - 0.013, top + 0.062); g.closePath(); fillInk(g, L.accent, 0.006);
        g.beginPath(); g.moveTo(tx - 0.013, top + 0.062); g.lineTo(tx - 0.027, top + 0.19); g.lineTo(tx, top + 0.225); g.lineTo(tx + 0.027, top + 0.19); g.lineTo(tx + 0.013, top + 0.062); g.closePath(); fillInk(g, L.accent, 0.006);
        lineP([[tx - 0.018, top + 0.12], [tx + 0.022, top + 0.1]], 0.006, 'rgba(255,255,255,.35)');
        // lapels + opening + buttons
        lineP([[cx - vw, top + 0.015], [cx - 0.02, top + 0.22]], thin); if (!side) lineP([[cx + vw, top + 0.015], [cx + 0.02, top + 0.22]], thin);
        if (!side) { lineP([[0, top + 0.21], [0, L.apron ? -0.22 : bot - 0.085]], 0.005, 'rgba(36,23,38,.55)'); for (const y of [top + 0.27, top + 0.36]) { g.beginPath(); g.arc(0.012, y, 0.011, 0, 7); fillInk(g, '#d9c9a8', 0.004); } }
        else for (const y of [top + 0.27, top + 0.36]) { g.beginPath(); g.arc(0.115, y, 0.01, 0, 7); fillInk(g, '#d9c9a8', 0.004); }
        if (!side) { g.beginPath(); g.moveTo(-0.13, top + 0.16); g.lineTo(-0.095, top + 0.13); g.lineTo(-0.08, top + 0.16); g.closePath(); fillInk(g, '#f4ead6', 0.004); lineP([[-0.14, top + 0.163], [-0.07, top + 0.163]], 0.005); }
      }
    } else if (L.outfit === 'vest') {
      // cream shirt, mustard sweater vest, bow tie, trousers
      g.fillStyle = L.second; g.fillRect(-0.5, top - 0.1, 1, 0.8);
      band(-0.075, bot + 0.1, L.pants!);
      g.beginPath();
      if (back) { g.rect(-0.5, top + 0.06, 1, -0.075 - top - 0.06); }
      else if (side) { g.moveTo(-0.5, top + 0.06); g.lineTo(0.06, top + 0.05); g.lineTo(0.13, top + 0.2); g.lineTo(0.5, top + 0.2); g.lineTo(0.5, -0.075); g.lineTo(-0.5, -0.075); g.closePath(); }
      else { g.moveTo(-0.5, top + 0.06); g.lineTo(-0.07, top + 0.04); g.lineTo(0, top + 0.21); g.lineTo(0.07, top + 0.04); g.lineTo(0.5, top + 0.06); g.lineTo(0.5, -0.07); g.lineTo(0.05, -0.07); g.lineTo(0, -0.04); g.lineTo(-0.05, -0.07); g.lineTo(-0.5, -0.07); g.closePath(); }
      g.fillStyle = L.main; g.fill(); g.lineWidth = thin; g.strokeStyle = INK; g.stroke();
      // knit ribbing
      g.save(); g.clip(); for (let x = -0.3; x < 0.3; x += 0.022) lineP([[x, top], [x, 0]], 0.003, 'rgba(36,23,38,.12)'); g.restore();
      if (!back) {
        const bx = side ? 0.115 : 0;
        if (!side) for (const y of [top + 0.26, top + 0.33, top + 0.4]) { g.beginPath(); g.arc(0, y, 0.009, 0, 7); fillInk(g, '#f4ead6', 0.004); }
        g.beginPath(); g.moveTo(bx, top + 0.045); g.lineTo(bx - 0.05, top + 0.02); g.lineTo(bx - 0.05, top + 0.075); g.closePath(); fillInk(g, L.accent, 0.006);
        g.beginPath(); g.moveTo(bx, top + 0.045); g.lineTo(bx + 0.05, top + 0.02); g.lineTo(bx + 0.05, top + 0.075); g.closePath(); fillInk(g, L.accent, 0.006);
        g.beginPath(); g.arc(bx, top + 0.047, 0.013, 0, 7); fillInk(g, L.accent, 0.005);
      }
      lineP([[-0.5, -0.06], [0.5, -0.06]], 0.016, '#5a3a24'); g.fillStyle = '#e8c060'; if (!back) g.fillRect((side ? 0.1 : 0) - 0.014, -0.069, 0.028, 0.018);
    } else if (L.outfit === 'overalls') {
      // collar of the work shirt
      if (!back) { g.beginPath(); const cx = side ? 0.09 : 0; g.moveTo(cx - 0.08, top + 0.01); g.lineTo(cx - 0.01, top + 0.07); g.lineTo(cx - 0.05, top + 0.09); g.closePath(); fillInk(g, '#f6eedc', 0.006);
        g.beginPath(); g.moveTo(cx + 0.08, top + 0.01); g.lineTo(cx + 0.01, top + 0.07); g.lineTo(cx + 0.05, top + 0.09); g.closePath(); fillInk(g, '#f6eedc', 0.006);
        for (const y of [top + 0.1, top + 0.15]) { g.beginPath(); g.arc(cx, y, 0.008, 0, 7); fillInk(g, '#fff', 0.004); } }
      // plaid hint
      for (let x = -0.3; x < 0.3; x += 0.06) lineP([[x, top], [x, 0]], 0.006, 'rgba(208,83,47,.22)');
      for (let y = top; y < 0; y += 0.06) lineP([[-0.3, y], [0.3, y]], 0.006, 'rgba(208,83,47,.22)');
      band(-0.17, bot + 0.1, L.second);
      const strap = (x0: number, y0: number, x1: number, y1: number) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = 0.05; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.035; g.strokeStyle = L.second; g.stroke(); };
      if (back) { strap(-0.13, top + 0.02, 0.08, -0.17); strap(0.13, top + 0.02, -0.08, -0.17); }
      else {
        const bx = side ? 0.06 : 0, bw = side ? 0.1 : 0.12;
        strap(bx - bw + 0.02, top + 0.19, side ? -0.06 : -0.14, top + 0.0); if (!side) strap(bx + bw - 0.02, top + 0.19, 0.14, top + 0.0);
        g.beginPath(); g.rect(bx - bw, top + 0.17, bw * 2 + (side ? 0.2 : 0), -0.16 - top - 0.17); fillInk(g, L.second, thin);
        g.beginPath(); g.rect(bx - 0.055, top + 0.23, 0.11, 0.08); g.setLineDash([0.008, 0.007]); g.lineWidth = 0.004; g.strokeStyle = '#e8c060'; g.stroke(); g.setLineDash([]);
        for (const x of side ? [bx - bw + 0.02] : [bx - bw + 0.02, bx + bw - 0.02]) { g.beginPath(); g.arc(x, top + 0.19, 0.014, 0, 7); fillInk(g, L.accent, 0.005); }
        if (!side) lineP([[0, -0.1], [0, bot]], 0.005, 'rgba(36,23,38,.45)');
      }
    } else if (L.outfit === 'dress') {
      if (L.motif) { batik(g, -0.18, bot, L.motif); g.fillStyle = L.main; g.fillRect(-0.5, top - 0.1, 1, -0.18 - top + 0.1); }   // kebaya top + batik kain (skirt)
      if (L.kamen) { g.fillStyle = L.kamen; g.fillRect(-0.5, -0.18, 1, bot + 0.3); if (L.motif) batik(g, -0.18, bot, L.motif); g.fillStyle = L.motif ?? L.accent; g.fillRect(-0.5, bot - 0.05, 1, 0.012); }   // keramas: a woven kamen (wrapped cloth) in its own colour
      if (L.skirt) { g.fillStyle = L.skirt; g.fillRect(-0.5, -0.18, 1, bot + 0.3); }   // cicak: SD uniform skirt
      if (L.dots) { g.fillStyle = L.dots; let r = 0; for (let y = top + 0.03; y < bot; y += 0.055, r++) for (let x = -0.33 + (r % 2) * 0.0325; x < 0.34; x += 0.065) { g.beginPath(); g.arc(x, y, 0.0085, 0, 7); g.fill(); } }
      // belt
      g.fillStyle = L.accent; g.fillRect(-0.5, -0.215, 1, 0.032); lineP([[-0.5, -0.215], [0.5, -0.215]], 0.006); lineP([[-0.5, -0.183], [0.5, -0.183]], 0.006);
      if (!back) { g.beginPath(); g.rect((side ? 0.1 : 0) - 0.022, -0.222, 0.044, 0.046); fillInk(g, '#f2e3c0', 0.005); }
      else { g.beginPath(); g.ellipse(-0.035, -0.2, 0.035, 0.02, 0.3, 0, 7); fillInk(g, L.accent, 0.005); g.beginPath(); g.ellipse(0.035, -0.2, 0.035, 0.02, -0.3, 0, 7); fillInk(g, L.accent, 0.005); }
      if (L.selendang) { g.fillStyle = L.selendang; g.fillRect(-0.5, -0.25, 1, 0.085); lineP([[-0.5, -0.25], [0.5, -0.25]], 0.007); lineP([[-0.5, -0.165], [0.5, -0.165]], 0.007); lineP([[-0.5, -0.207], [0.5, -0.207]], 0.004, 'rgba(120,70,10,.5)');
        if (!back) { const kx = side ? 0.09 : -0.09; g.beginPath(); g.moveTo(kx - 0.02, -0.18); g.lineTo(kx - 0.045, -0.02); g.lineTo(kx + 0.005, -0.035); g.lineTo(kx + 0.022, -0.18); g.closePath(); fillInk(g, L.selendang, 0.006); g.beginPath(); g.ellipse(kx, -0.205, 0.032, 0.027, 0, 0, 7); fillInk(g, L.selendang, 0.006); } }   // keramas: a waist sash with a knot
      // skirt pleats + hem
      for (const x of [-0.12, -0.04, 0.04, 0.12]) lineP([[x * 0.8, -0.16], [x * 1.25, bot - 0.02]], 0.004, 'rgba(36,23,38,.28)');
      g.beginPath(); for (let x = -0.3; x <= 0.3; x += 0.03) g.lineTo(x, bot - 0.04 + Math.sin(x * 100) * 0.006); g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.4)'; g.stroke();
      // collar
      if (!back) {
        const cx = side ? 0.08 : 0;
        const petal = (s: number) => { g.beginPath(); g.moveTo(cx, top + 0.03); g.quadraticCurveTo(cx + s * 0.1, top + 0.0, cx + s * 0.11, top + 0.055); g.quadraticCurveTo(cx + s * 0.07, top + 0.11, cx, top + 0.06); g.closePath(); fillInk(g, L.second, 0.0065);
          if (L.lace) { for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(cx + s * (0.02 + k * 0.026), top + 0.085 - k * 0.006, 0.011, 0, Math.PI); g.lineWidth = 0.004; g.strokeStyle = INK; g.stroke(); } } };
        if (!side) petal(-1); petal(1);
        if (L.lace) { g.beginPath(); g.ellipse(cx + (side ? 0.03 : 0), top + 0.11, 0.022, 0.028, 0, 0, 7); fillInk(g, L.accent, 0.005); g.beginPath(); g.ellipse(cx + (side ? 0.03 : 0), top + 0.11, 0.011, 0.015, 0, 0, 7); g.fillStyle = '#fff6e0'; g.fill(); }
        else for (const y of [top + 0.13, top + 0.19, top + 0.25]) { g.beginPath(); g.arc(cx + (side ? 0.04 : 0), y, 0.009, 0, 7); fillInk(g, L.second, 0.004); }
      } else { g.beginPath(); g.ellipse(0, top + 0.02, 0.09, 0.04, 0, 0, Math.PI); fillInk(g, L.second, 0.006); }
    } else if (L.outfit === 'bare') {
      // tuyul: bare round belly (skin), navel, white loincloth (cawat)
      if (!back) { g.beginPath(); g.arc(side ? 0.1 : 0, -0.12, 0.012, 0.3, 2.8); g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,.55)'; g.stroke();
        g.beginPath(); g.moveTo(side ? 0.02 : -0.09, top + 0.14); g.quadraticCurveTo(side ? 0.1 : 0, top + 0.18, side ? 0.16 : 0.09, top + 0.14); g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.3)'; g.stroke(); }
      g.beginPath(); g.moveTo(-0.5, bot - 0.11); g.lineTo(0.5, bot - 0.11); g.lineTo(0.5, bot + 0.1); g.lineTo(-0.5, bot + 0.1); g.closePath(); fillInk(g, L.second, thin);
      if (!back && !side) { g.beginPath(); g.moveTo(-0.05, bot - 0.11); g.lineTo(0.05, bot - 0.11); g.lineTo(0.0, bot + 0.02); g.closePath(); fillInk(g, L.second, 0.005); }
    } else if (L.outfit === 'kurta') {
      if (L.motif) batik(g, top, bot - 0.065, L.motif);
      if (L.lurik) { for (let x = -0.33, i = 0; x < 0.34; x += 0.034, i++) { g.fillStyle = L.lurik; g.globalAlpha = i % 2 ? 0.85 : 0.5; g.fillRect(x, top - 0.02, i % 2 ? 0.013 : 0.006, bot - top); } g.globalAlpha = 1; }   // monyet: lurik
      // long tunic to the knee, mandarin collar, button placket, side slits, pyjama below; optional sleeveless (Nehru) jacket
      if (L.lurik && L.sarung) { g.fillStyle = L.sarung; g.fillRect(-0.5, -0.03, 1, bot + 0.2); g.save(); g.beginPath(); g.rect(-0.5, -0.03, 1, bot + 0.2); g.clip(); batik(g, -0.03, bot + 0.05, '#f0c878'); g.restore(); lineP([[-0.5, -0.03], [0.5, -0.03]], 0.009); }
      else band(bot - 0.06, bot + 0.1, L.pants ?? '#efe8da');
      if (!back) { const cx = side ? 0.09 : 0;
        g.beginPath(); g.rect(cx - (side ? 0.03 : 0.05), top - 0.01, side ? 0.07 : 0.1, 0.035); fillInk(g, L.main, 0.006);
        lineP([[cx, top + 0.025], [cx, top + 0.24]], 0.005, 'rgba(36,23,38,.5)');
        for (const y of [top + 0.07, top + 0.13, top + 0.19]) { g.beginPath(); g.arc(cx + 0.012, y, 0.009, 0, 7); fillInk(g, L.accent, 0.004); } }
      for (const x of side ? [-0.12, 0.16] : [-0.16, 0.16]) lineP([[x, bot - 0.2], [x * 1.05, bot - 0.06]], 0.005, 'rgba(36,23,38,.4)');
      lineP([[-0.5, bot - 0.065], [0.5, bot - 0.065]], 0.006);
      if (L.jacket) {
        g.beginPath();
        if (back) g.rect(-0.5, top + 0.03, 1, 0.33);
        else if (side) { g.moveTo(-0.5, top + 0.03); g.lineTo(0.05, top + 0.03); g.lineTo(0.13, top + 0.12); g.lineTo(0.5, top + 0.12); g.lineTo(0.5, top + 0.36); g.lineTo(-0.5, top + 0.36); g.closePath(); }
        else { g.moveTo(-0.5, top + 0.03); g.lineTo(-0.06, top + 0.03); g.lineTo(-0.02, top + 0.1); g.lineTo(-0.02, top + 0.37); g.lineTo(-0.5, top + 0.37); g.closePath();
          g.moveTo(0.5, top + 0.03); g.lineTo(0.06, top + 0.03); g.lineTo(0.02, top + 0.1); g.lineTo(0.02, top + 0.37); g.lineTo(0.5, top + 0.37); g.closePath(); }
        g.fillStyle = L.jacket; g.fill(); g.lineWidth = thin; g.strokeStyle = INK; g.stroke();
        if (!back && !side) { for (const y of [top + 0.16, top + 0.23, top + 0.3]) { g.beginPath(); g.arc(-0.035, y, 0.008, 0, 7); fillInk(g, '#e8c060', 0.004); }
          g.beginPath(); g.rect(-0.17, top + 0.13, 0.08, 0.012); fillInk(g, L.jacket, 0.004); }
      }
    } else if (L.outfit === 'saree') {
      // saree: body colour, zari border at the hem, pallu sash over the left shoulder, short blouse sleeve band
      g.fillStyle = L.second; g.fillRect(-0.5, bot - 0.055, 1, 0.07); lineP([[-0.5, bot - 0.055], [0.5, bot - 0.055]], 0.005);
      for (const x of [-0.08, 0.0, 0.08]) lineP([[x * 0.9, -0.1], [x * 1.3, bot - 0.06]], 0.004, 'rgba(36,23,38,.25)');
      if (!back) { const sx = side ? 0.05 : 0;
        g.beginPath(); g.moveTo(-0.5, top + 0.05); g.lineTo(-0.14 + sx, top - 0.02); g.lineTo(0.5, -0.14); g.lineTo(0.5, -0.04); g.lineTo(-0.5, top + 0.2); g.closePath();
        g.fillStyle = L.main; g.fill(); g.lineWidth = thin; g.strokeStyle = INK; g.stroke();
        lineP([[-0.14 + sx, top - 0.02], [0.5, -0.14]], 0.02, L.accent); lineP([[-0.14 + sx, top - 0.02], [0.5, -0.14]], 0.004);
        g.beginPath(); g.ellipse(0.06 + sx, top + 0.02, 0.06, 0.03, 0, 0, Math.PI); fillInk(g, L.accent, 0.005);
      } else { lineP([[-0.5, top + 0.1], [0.5, top + 0.3]], 0.05, L.main); lineP([[-0.5, top + 0.075], [0.5, top + 0.275]], 0.012, L.accent); }
    } else if (L.outfit === 'kaos') {
      // kaos oblong / singlet: plain tee, optional chest stripe + jersey number, dots (pyjama), crew or scoop neck; pants band or a sarung
      if (L.dots) { g.fillStyle = L.dots; let r = 0; for (let y = top + 0.04; y < bot; y += 0.06, r++) for (let x = -0.33 + (r % 2) * 0.035; x < 0.34; x += 0.07) { g.beginPath(); g.arc(x, y, 0.009, 0, 7); g.fill(); } }
      if (L.garis) for (let y = top + 0.045; y < bot; y += 0.075) { g.fillStyle = L.garis; g.fillRect(-0.5, y, 1, 0.036); }
      if (L.stripe) { g.fillStyle = L.stripe; g.fillRect(-0.5, top + 0.15, 1, 0.045); lineP([[-0.5, top + 0.15], [0.5, top + 0.15]], 0.004, 'rgba(36,23,38,.45)'); lineP([[-0.5, top + 0.195], [0.5, top + 0.195]], 0.004, 'rgba(36,23,38,.45)'); }
      if (L.num && !side) { g.save(); g.fillStyle = L.stripe ?? '#fff'; g.font = `900 0.1px ${'"Archivo Black", Impact, sans-serif'}`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.lineWidth = 0.012; g.strokeStyle = INK; g.strokeText(L.num, 0, top + 0.3); g.fillText(L.num, 0, top + 0.3); g.restore(); }
      if (L.tie && !back) { const cx = side ? 0.1 : 0; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, top + 0.05); g.lineTo(cx + s * 0.085, top - 0.005); g.lineTo(cx + s * 0.055, top + 0.075); g.closePath(); fillInk(g, L.main, 0.005); }
        g.beginPath(); g.moveTo(cx - 0.016, top + 0.04); g.lineTo(cx + 0.016, top + 0.04); g.lineTo(cx + 0.03, top + 0.2); g.lineTo(cx, top + 0.235); g.lineTo(cx - 0.03, top + 0.2); g.closePath(); fillInk(g, L.tie, 0.006); g.beginPath(); g.rect(cx - 0.02, top + 0.03, 0.04, 0.03); fillInk(g, L.tie, 0.005); }
      else if (!back) { const cx = side ? 0.09 : 0;
        if (L.scoop) { g.beginPath(); g.ellipse(cx, top + 0.0, side ? 0.05 : 0.1, 0.085, 0, 0, Math.PI); g.fillStyle = L.skin; g.fill(); g.lineWidth = 0.006; g.strokeStyle = INK; g.stroke(); }
        else { g.beginPath(); g.ellipse(cx, top + 0.005, side ? 0.035 : 0.065, 0.035, 0, 0, Math.PI); g.lineWidth = 0.012; g.strokeStyle = L.second; g.stroke(); g.lineWidth = 0.004; g.strokeStyle = INK; g.stroke(); } }
      if (L.sarung && L.sarungCut) {   // beringin: half a sarung - checked cloth to mid-hip, a ragged bitten edge, the shorts below
        const cut = -0.1 + (bot + 0.2) * 0.3; band(cut - 0.02, bot + 0.1, L.pants ?? '#384a6b');
        g.save(); g.beginPath(); g.moveTo(-0.5, -0.1); g.lineTo(0.5, -0.1); for (let x = 0.5, k = 0; x >= -0.5; x -= 0.0625, k++) g.lineTo(x, cut + (k % 2 ? 0.035 : -0.01) + (k % 3 === 0 ? 0.02 : 0)); g.closePath();
        g.fillStyle = L.sarung; g.fill(); g.clip(); g.globalAlpha = 0.35; g.strokeStyle = '#f4ead6'; g.lineWidth = 0.006;
        for (let x = -0.4; x < 0.4; x += 0.06) { g.beginPath(); g.moveTo(x, -0.1); g.lineTo(x, cut + 0.05); g.stroke(); } for (let y = -0.08; y < cut + 0.05; y += 0.06) { g.beginPath(); g.moveTo(-0.5, y); g.lineTo(0.5, y); g.stroke(); } g.restore();
        g.beginPath(); for (let x = 0.5, k = 0; x >= -0.5; x -= 0.0625, k++) { const y = cut + (k % 2 ? 0.035 : -0.01) + (k % 3 === 0 ? 0.02 : 0); if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.lineWidth = 0.007; g.strokeStyle = INK; g.stroke();
        lineP([[-0.5, -0.1], [0.5, -0.1]], 0.007); }
      else if (L.sarung) { g.fillStyle = L.sarung; g.fillRect(-0.5, -0.1, 1, bot + 0.2); g.save(); g.globalAlpha = 0.35; g.strokeStyle = '#f4ead6'; g.lineWidth = 0.006;
        for (let x = -0.4; x < 0.4; x += 0.06) { g.beginPath(); g.moveTo(x, -0.1); g.lineTo(x, bot + 0.1); g.stroke(); } for (let y = -0.08; y < bot; y += 0.06) { g.beginPath(); g.moveTo(-0.5, y); g.lineTo(0.5, y); g.stroke(); } g.restore();
        lineP([[-0.5, -0.1], [0.5, -0.1]], 0.007); if (!back) { g.beginPath(); g.moveTo(-0.03, -0.1); g.quadraticCurveTo(0.0, -0.06, 0.05, -0.1); g.lineWidth = 0.006; g.strokeStyle = INK; g.stroke(); } }
      else { const yc = bot - (L.celana ?? 0.07); band(yc, bot + 0.1, L.pants ?? '#384a6b');
        if (L.celanaBasah) { g.beginPath(); g.moveTo(-0.5, bot + 0.1); g.lineTo(-0.5, yc + 0.03); for (let i = 0; i <= 40; i++) { const x = -0.5 + i * 0.025; g.lineTo(x, yc + 0.034 + 0.014 * Math.sin(i * 1.05) + 0.008 * Math.sin(i * 2.3)); } g.lineTo(0.5, bot + 0.1); g.closePath(); g.fillStyle = L.celanaBasah; g.fill(); g.lineWidth = 0.005; g.strokeStyle = 'rgba(20,50,110,.8)'; g.stroke();
          for (const [x, y, r] of [[-0.12, 0.066, 0.017], [0.02, 0.085, 0.02], [0.13, 0.07, 0.015], [-0.05, 0.112, 0.014], [0.085, 0.118, 0.013]]) { g.beginPath(); g.moveTo(x, yc + y - r * 1.7); g.quadraticCurveTo(x + r * 1.25, yc + y, x, yc + y + r); g.quadraticCurveTo(x - r * 1.25, yc + y, x, yc + y - r * 1.7); g.fillStyle = '#d6f4ff'; g.fill(); } } }
    } else if (L.outfit === 'kid') {
      // striped shirt, shorts, suspenders
      for (let y = top + 0.04; y < -0.1; y += 0.07) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-0.5, y, 1, 0.025); }
      band(-0.12, bot + 0.1, L.second);
      const sus = (x0: number, x1: number) => { g.beginPath(); g.moveTo(x0, top); g.lineTo(x1, -0.12); g.lineWidth = 0.032; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.02; g.strokeStyle = L.accent; g.stroke(); };
      if (back) { sus(-0.12, 0.08); sus(0.12, -0.08); }
      else if (side) sus(0.0, 0.07);
      else { sus(-0.1, -0.085); sus(0.1, 0.085); for (const x of [-0.085, 0.085]) { g.beginPath(); g.arc(x, -0.12, 0.012, 0, 7); fillInk(g, '#f2e3c0', 0.004); } }
    }
    // gerhana overlays: sarung over one shoulder (diagonal sash with checks), backpack straps (front) / pack (back)
    if (L.sash) { const sl = side ? 0.06 : 0.11; g.save(); g.beginPath(); g.moveTo(-0.5, top + 0.02); g.lineTo(0.5, top + 0.02 + 0.5 * sl * 4); g.lineTo(0.5, top + 0.12 + 0.5 * sl * 4); g.lineTo(-0.5, top + 0.12); g.closePath();
      if (!back) { g.translate(0, 0); } g.fillStyle = L.sash; g.fill(); g.lineWidth = thin; g.strokeStyle = INK; g.stroke(); g.clip(); g.globalAlpha = 0.35; g.strokeStyle = '#f4ead6'; g.lineWidth = 0.006;
      for (let x = -0.5; x < 0.5; x += 0.05) { g.beginPath(); g.moveTo(x, top - 0.1); g.lineTo(x, top + 0.5); g.stroke(); } g.restore(); }
    if (L.rotan) { g.save(); g.translate(side ? -0.02 : 0.02, top + 0.2); g.rotate(back ? 0.62 : -0.62); const rw = side ? 0.13 : 0.205;   // hutan: loops of rattan cane from one shoulder to the other hip
      for (const [k, q] of [[1.1, 0], [1.0, 1], [0.9, 2]] as [number, number][]) { g.beginPath(); g.ellipse(0, (q - 1) * 0.012, 0.095 * k, rw * k * 1.08, 0, 0, 7); g.lineWidth = 0.03; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.018; g.strokeStyle = ['#d8a24a', '#f0c266', '#c88f3a'][q]; g.stroke(); }
      for (const e of [-1, 1]) { g.beginPath(); g.rect(-0.028, e * rw * 1.06 - 0.028, 0.056, 0.056); g.fillStyle = '#8a4a24'; g.fill(); g.lineWidth = 0.007; g.strokeStyle = INK; g.stroke(); } g.restore(); }
    if (L.bag) { if (back) { g.beginPath(); g.rect(-0.13, top + 0.05, 0.26, 0.3); fillInk(g, L.bag, thin); g.beginPath(); g.rect(-0.1, top + 0.22, 0.2, 0.1); fillInk(g, L.bag, 0.005); }
      else { const xs = side ? [0.0] : [-0.12, 0.12]; for (const x of xs) { g.beginPath(); g.moveTo(x, top - 0.02); g.lineTo(x * 0.9, top + 0.3); g.lineWidth = 0.04; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.026; g.strokeStyle = L.bag; g.stroke(); }
        if (side) { g.beginPath(); g.rect(-0.24, top + 0.04, 0.12, 0.28); fillInk(g, L.bag, thin); } } }
    g.restore();
    celBand(g, P, 0.035, -0.02);
    g.beginPath(); P(); inkS(g);
  });
}

// ---------- head (anchor = head centre); hair painted into the head texture ----------
function hairFront(g: G, L: Look, rx: number, ry: number) {
  const st = L.hairStyle === 'panjang' ? 'bob' : L.hairStyle, col = L.hair;
  if (st === 'bald') { brush(g, [-rx * 0.35, -ry * 0.92], [-rx * 0.1, -ry * 1.02], [rx * 0.25, -ry * 0.95], 0.001, 0.012, 0.001, 'rgba(255,255,255,.45)'); return; }
  if (st === 'hijab') { hijab(g, L, rx, ry, 'front'); return; }
  g.beginPath(); hairFront2(g, L, rx, ry); g.fillStyle = col; g.fill();
  const P = () => hairFront2(g, L, rx, ry);
  celBand(g, P, 0.03, 0.02, '#c9bccc'); g.beginPath(); P(); inkS(g);
  // strands
  g.lineWidth = 0.0055; g.strokeStyle = 'rgba(36,23,38,.55)';
  const SC = 'rgba(36,23,38,.55)';   // SHAPE: strands are tapered brush strokes that follow the swoop
  if (st === 'part' || st === 'slick' || st === 'kid') { brush(g, [-rx * 0.26, -ry * 0.86], [rx * 0.25, -ry * 0.82], [rx * 0.62, -ry * 0.48], 0.002, 0.009, 0.001, SC); brush(g, [-rx * 0.05, -ry * 1.0], [rx * 0.5, -ry * 0.92], [rx * 0.86, -ry * 0.55], 0.002, 0.007, 0.001, SC); }
  if (st === 'slick') { g.beginPath(); g.moveTo(-rx * 0.5, -ry * 0.85); g.quadraticCurveTo(0, -ry * 1.05, rx * 0.5, -ry * 0.88); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); }
  if (st === 'bob' || st === 'wave' || st === 'bun') { brush(g, [rx * 0.22, -ry * 0.82], [-rx * 0.35, -ry * 0.75], [-rx * 0.85, -ry * 0.2], 0.002, 0.008, 0.001, SC); brush(g, [rx * 0.32, -ry * 0.8], [rx * 0.8, -ry * 0.7], [rx * 0.98, -ry * 0.15], 0.002, 0.007, 0.001, SC); }
  if (st === 'wave') { g.lineWidth = 0.007; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * rx * 1.05, -ry * 0.1); g.quadraticCurveTo(s * rx * 0.92, ry * 0.05, s * rx * 1.08, ry * 0.2); g.quadraticCurveTo(s * rx * 1.2, ry * 0.32, s * rx * 1.0, ry * 0.45); g.stroke(); } }
  if (L.spike && st !== 'part') { for (const [x, y, a, h] of [[-0.86, -0.62, -1.05, 0.13], [-0.62, -0.84, -0.72, 0.17], [-0.32, -0.98, -0.36, 0.2], [0.0, -1.02, 0.02, 0.22], [0.32, -0.98, 0.38, 0.2], [0.62, -0.84, 0.74, 0.17], [0.86, -0.62, 1.07, 0.13]] as [number, number, number, number][]) { g.save(); g.translate(rx * x, ry * y); g.rotate(a); g.beginPath(); g.moveTo(-0.042, 0.035); g.lineTo(-0.012, -h * 0.55); g.lineTo(0.004, -h * 0.5); g.lineTo(0.0, -h); g.lineTo(0.026, -h * 0.42); g.lineTo(0.042, 0.035); g.closePath(); fillInk(g, col, 0.009); g.restore(); } }
  else if (L.ikal) { for (const [x, y, r] of [[-0.62, -0.56, 0.05], [-0.34, -0.66, 0.052], [-0.04, -0.62, 0.054], [0.27, -0.56, 0.05], [0.56, -0.44, 0.046]] as [number, number, number][]) { g.beginPath(); g.arc(rx * x, ry * y, r, 0, 7); fillInk(g, col, 0.009); } g.beginPath(); g.ellipse(0, -ry * 0.86, rx * 0.72, ry * 0.2, 0, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = 0.0065; g.strokeStyle = 'rgba(190,150,130,.55)'; for (const [x, y, a] of [[-0.5, -0.8, 0], [-0.18, -0.88, 1], [0.16, -0.84, 0.4], [0.48, -0.72, 1.4], [-0.02, -0.66, 2.2], [0.28, -0.6, 0.8], [-0.34, -0.68, 2.8]] as [number, number, number][]) { g.beginPath(); g.arc(rx * x, ry * y, 0.021, a, a + 3.6); g.stroke(); } }   // jongkok: a fringe of curls
  else if (st === 'kid' && L.tuft) { for (const [x, a, h] of [[-0.2, -0.45, 0.1], [0.16, 0.5, 0.1], [-0.02, 0.02, 0.135]] as [number, number, number][]) { g.save(); g.translate(rx * x, -ry * 1.0); g.rotate(a); g.beginPath(); g.moveTo(-0.034, 0.03); g.quadraticCurveTo(-0.03, -h * 0.5, 0.012, -h); g.quadraticCurveTo(0.022, -h * 0.4, 0.036, 0.03); g.closePath(); fillInk(g, col, 0.009); g.restore(); } }
  else if (st === 'kid') { for (const [x, a] of [[-0.3, -0.5], [0.0, 0], [0.32, 0.5]]) { g.save(); g.translate(rx * x, -ry * 1.04); g.rotate(a); g.beginPath(); g.moveTo(-0.025, 0.02); g.lineTo(0.0, -0.05); g.lineTo(0.025, 0.02); g.closePath(); fillInk(g, col, 0.009); g.restore(); } }
}
// path-only twin of hairFront (for the cel band + outline)
function hairFront2(g: G, L: Look, rx: number, ry: number) {
  const st = L.hairStyle;
  if (st === 'panjang') {   // keramas (engine v5.2): a crown with an off-centre parting, long side locks falling in front of the shoulders
    g.moveTo(-rx * 1.07, -ry * 0.2); g.ellipse(0, -ry * 0.08, rx * 1.08, ry * 1.03, 0, Math.PI * 1.03, Math.PI * 1.97);
    g.quadraticCurveTo(rx * 1.24, ry * 0.3, rx * 1.12, ry * 0.95); g.quadraticCurveTo(rx * 1.08, ry * 1.18, rx * 0.95, ry * 1.34); g.quadraticCurveTo(rx * 0.86, ry * 1.0, rx * 0.86, ry * 0.45);
    g.quadraticCurveTo(rx * 0.88, -ry * 0.1, rx * 0.58, -ry * 0.44); g.quadraticCurveTo(rx * 0.3, -ry * 0.62, rx * 0.12, -ry * 0.8);
    g.quadraticCurveTo(-rx * 0.12, -ry * 0.42, -rx * 0.66, -ry * 0.3); g.quadraticCurveTo(-rx * 0.88, -ry * 0.05, -rx * 0.86, ry * 0.45);
    g.quadraticCurveTo(-rx * 0.86, ry * 1.0, -rx * 0.95, ry * 1.34); g.quadraticCurveTo(-rx * 1.08, ry * 1.18, -rx * 1.12, ry * 0.95); g.quadraticCurveTo(-rx * 1.24, ry * 0.3, -rx * 1.07, -ry * 0.2);
  } else if (st === 'bob' || st === 'wave') {
    g.moveTo(-rx * 1.14, ry * 0.5); g.quadraticCurveTo(-rx * 1.24, -ry * 0.2, -rx * 1.06, -ry * 0.25);
    g.ellipse(0, -ry * 0.1, rx * 1.08, ry * 1.02, 0, Math.PI * 1.03, Math.PI * 1.97);
    g.quadraticCurveTo(rx * 1.24, -ry * 0.2, rx * 1.14, ry * 0.5); g.lineTo(rx * 1.24, ry * 0.66); g.quadraticCurveTo(rx * 0.98, ry * 0.6, rx * 0.8, ry * 0.46);
    g.quadraticCurveTo(rx * 0.84, -ry * 0.05, rx * 0.6, -ry * 0.48); g.lineTo(rx * 0.28, -ry * 0.74);   // SHAPE: side part notch + swept bang
    g.quadraticCurveTo(-rx * 0.1, -ry * 0.36, -rx * 0.68, -ry * 0.28); g.quadraticCurveTo(-rx * 0.86, -ry * 0.05, -rx * 0.8, ry * 0.46);
    g.quadraticCurveTo(-rx * 0.98, ry * 0.6, -rx * 1.24, ry * 0.66); g.lineTo(-rx * 1.14, ry * 0.5);
  } else if (st === 'bun') {
    g.moveTo(-rx * 1.0, -ry * 0.02); g.ellipse(0, -ry * 0.06, rx * 1.04, ry * 1.0, 0, Math.PI * 1.0, Math.PI * 2.0);
    g.quadraticCurveTo(rx * 0.95, -ry * 0.5, rx * 0.45, -ry * 0.55); g.quadraticCurveTo(rx * 0.12, -ry * 0.6, 0, -ry * 0.78);
    g.quadraticCurveTo(-rx * 0.12, -ry * 0.6, -rx * 0.45, -ry * 0.55); g.quadraticCurveTo(-rx * 0.95, -ry * 0.5, -rx * 1.0, -ry * 0.02);
  } else {
    // SHAPE: off-centre parting (x = -0.3 rx) with a sharp notch, a fringe that swoops to a pointed lock at the right temple,
    // a short pointed lock left of the part and pointed sideburns (was a symmetric rounded scallop)
    // FACES: under a hat the sides stop high (short pointed sideburn) -> no "wig / ear-muff" flaps below the brim
    const hi = st === 'slick' ? 0.08 : L.hat ? 0.24 : 0, k = st === 'kid' ? 1.06 : 1.03;
    g.moveTo(-rx * 1.0, ry * (0.06 - hi)); g.lineTo(-rx * k, -ry * 0.08); g.ellipse(0, -ry * 0.08, rx * k, ry * k, 0, Math.PI * 1.0, Math.PI * 2.0);
    g.lineTo(rx * 0.99, ry * (0.04 - hi)); g.quadraticCurveTo(rx * 0.9, -ry * (0.2 + hi), rx * 0.8, -ry * (0.36 + hi));
    g.quadraticCurveTo(rx * 0.35, -ry * (0.34 + hi), -rx * 0.14, -ry * (0.6 + hi));
    g.lineTo(-rx * 0.3, -ry * (0.76 + hi));
    g.quadraticCurveTo(-rx * 0.4, -ry * (0.6 + hi), -rx * 0.52, -ry * (0.47 + hi));
    g.quadraticCurveTo(-rx * 0.66, -ry * (0.62 + hi), -rx * 0.84, -ry * (0.5 + hi));
    g.quadraticCurveTo(-rx * 0.92, -ry * (0.25 + hi), -rx * 1.0, ry * (0.06 - hi));
  }
  g.closePath();
}
/** side view: hair covers top + back (face points +x); back view: hair covers everything but the nape */
function hijab(g: G, L: Look, rx: number, ry: number, view: View) {
  // HIJAB: a soft cloth hood around the face (face oval cut out with evenodd) that drapes into a short cape under the chin
  const col = L.hair, O = () => {
    g.moveTo(-rx * 1.16, ry * 0.2); g.ellipse(0, -ry * 0.08, rx * 1.16, ry * 1.08, 0, Math.PI, Math.PI * 2);
    g.lineTo(rx * 1.16, ry * 0.2); g.quadraticCurveTo(rx * 1.3, ry * 0.95, rx * 1.02, ry * 1.24); g.quadraticCurveTo(0, ry * 1.38, -rx * 1.02, ry * 1.24);
    g.quadraticCurveTo(-rx * 1.3, ry * 0.95, -rx * 1.16, ry * 0.2); g.closePath(); };
  const hole = () => { if (view === 'front') { g.moveTo(rx * 0.78, -ry * 0.05); g.ellipse(0, ry * 0.02, rx * 0.78, ry * 0.86, 0, 0, Math.PI * 2); }
    else if (view === 'side') { g.moveTo(rx * 1.2, ry * 0.05); g.ellipse(rx * 0.42, ry * 0.04, rx * 0.78, ry * 0.84, 0, 0, Math.PI * 2); } };
  g.save(); g.translate(INK_DX * 0.5, INK_DY * 0.5); g.beginPath(); O(); hole(); g.fillStyle = INK; g.fill('evenodd'); g.restore();
  g.beginPath(); O(); hole(); g.fillStyle = col; g.fill('evenodd');
  g.save(); g.beginPath(); O(); hole(); g.clip('evenodd'); g.beginPath(); g.ellipse(-rx * 0.5, ry * 0.4, rx * 0.9, ry * 1.3, 0.2, 0, 7); g.fillStyle = 'rgba(207,195,214,.35)'; g.fill();
  g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.3)'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * rx * 0.85, ry * 0.75); g.quadraticCurveTo(s * rx * 0.6, ry * 1.1, s * rx * 0.2, ry * 1.38); g.stroke(); }
  g.restore();
  g.beginPath(); O(); hole(); g.lineWidth = OUT; g.strokeStyle = INK; g.stroke();
  if (view === 'front') { g.beginPath(); g.ellipse(0, -ry * 0.7, rx * 0.62, ry * 0.12, 0, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); }   // inner cap edge
}
function hairSideBack(g: G, L: Look, rx: number, ry: number, view: View) {
  if (L.hairStyle === 'bald') { if (view === 'side') brush(g, [-rx * 0.2, -ry * 0.94], [rx * 0.1, -ry * 1.02], [rx * 0.4, -ry * 0.9], 0.001, 0.012, 0.001, 'rgba(255,255,255,.45)'); return; }
  if (L.hairStyle === 'hijab') { hijab(g, L, rx, ry, view); return; }
  const P = () => {
    if (view === 'back') {
      if (LH(L)) { g.moveTo(rx * 1.12, 0); g.ellipse(0, 0, rx * 1.12, ry * 1.1, 0, 0, Math.PI * 2); g.closePath(); }   // v5.2: long hair hides the whole back of the head (no white gap above the locks)
      else { // FACES: RC back of head = white ball under a dark hair CAP: lower edge at ear height with a pointed nape, crown whorl
        const lo = L.hat ? 0.36 : 0.4;   // rounded hairline below the equator, short point at the nape (no up-notch -> no "mask")
        g.moveTo(-rx * 1.0, ry * lo); g.ellipse(0, -ry * 0.04, rx * 1.04, ry * 1.0, 0, Math.PI * 0.97, Math.PI * 2.03);
        g.quadraticCurveTo(rx * 0.6, ry * (lo + 0.24), rx * 0.12, ry * (lo + 0.3)); g.lineTo(0, ry * (lo + 0.38)); g.lineTo(-rx * 0.12, ry * (lo + 0.3));
        g.quadraticCurveTo(-rx * 0.6, ry * (lo + 0.24), -rx * 1.0, ry * lo); }
    } else {
      const long = LH(L);
      g.moveTo(rx * 0.55, -ry * 0.82);
      g.quadraticCurveTo(rx * 0.1, -ry * 0.45, -rx * 0.12, -ry * 0.2);
      g.quadraticCurveTo(-rx * 0.3, long ? ry * 0.3 : ry * 0.05, long ? -rx * 0.3 : -rx * 0.45, long ? ry * 0.7 : ry * 0.6);
      if (long) g.quadraticCurveTo(-rx * 1.1, ry * 0.75, -rx * 1.07, 0);
      else { g.lineTo(-rx * 0.86, ry * 0.56); g.quadraticCurveTo(-rx * 1.02, ry * 0.3, -rx * 1.07, 0); }   // SHAPE: pointed nape
      g.ellipse(0, -ry * 0.04, rx * 1.07, ry * 1.04, 0, Math.PI, Math.PI * 1.72);
      g.lineTo(rx * 0.9, -ry * 0.6); g.quadraticCurveTo(rx * 0.7, -ry * 0.72, rx * 0.55, -ry * 0.82);   // SHAPE: forelock tip
    }
    g.closePath();
  };
  if (L.spike) for (const [a, h] of (view === 'back' ? [[-1.2, 0.13], [-0.85, 0.17], [-0.42, 0.2], [0, 0.22], [0.42, 0.2], [0.85, 0.17], [1.2, 0.13]] : [[-1.75, 0.13], [-1.35, 0.16], [-0.95, 0.19], [-0.55, 0.21], [-0.12, 0.22], [0.3, 0.19], [0.66, 0.15]]) as [number, number][]) { g.save(); g.translate(rx * 1.02 * Math.sin(a), -ry * 0.04 - ry * 0.98 * Math.cos(a)); g.rotate(a); g.beginPath(); g.moveTo(-0.046, 0.04); g.lineTo(-0.012, -h * 0.55); g.lineTo(0.004, -h * 0.5); g.lineTo(0, -h); g.lineTo(0.026, -h * 0.42); g.lineTo(0.046, 0.04); g.closePath(); fillInk(g, L.hair, 0.009); g.restore(); }   // merah: hair on end, side / back
  g.beginPath(); P(); g.fillStyle = L.hair; g.fill(); celBand(g, P, 0.03, 0.02, '#c9bccc'); g.beginPath(); P(); inkS(g);
  g.lineWidth = 0.0055; g.strokeStyle = 'rgba(36,23,38,.5)';
  if (view === 'back') { brush(g, [rx * 0.05, -ry * 0.75], [-rx * 0.2, -ry * 0.55], [-rx * 0.1, -ry * 0.3], 0.002, 0.008, 0.001, 'rgba(255,255,255,.22)'); return; }   // FACES: parting/whorl highlight
  g.beginPath(); g.moveTo(-rx * 0.2, -ry * 0.8); g.quadraticCurveTo(-rx * 0.7, -ry * 0.6, -rx * 0.8, -ry * 0.1); g.stroke();
}
/** cermin (engine v5.3): face powder painted on the head UNDER the hair: 1 = thin (soft cheeks), 2 = patches while she pats, 3 = thick, white as flour (tan only at the rim) */
function bedakDraw(g: G, L: Look, rx: number, ry: number, view: View, lv: number, clip: () => void) {
  const ox = view === 'side' ? rx * 0.42 : 0, q = view === 'side' ? 0.62 : 1, W = '#ffffff'; g.save(); g.beginPath(); clip(); g.clip();
  const blob = (x: number, y: number, r: number, n: number, seed: number, a = 1) => { g.beginPath(); for (let i = 0; i <= n * 6; i++) { const t = i / (n * 6) * Math.PI * 2, rr = r * (1 + 0.075 * Math.sin(t * n + seed) + 0.04 * Math.sin(t * (n * 2 + 1) + seed * 2)); const X = ox + x * rx * q + Math.cos(t) * rr * q, Y = y * ry + Math.sin(t) * rr; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.closePath(); g.globalAlpha = a; g.fillStyle = W; g.fill(); g.globalAlpha = 1; };
  if (lv === 1) { for (const s of [-1, 1]) { blob(s * 0.52, 0.34, rx * 0.25, 7, 1 + s, 0.38); blob(s * 0.52, 0.34, rx * 0.16, 7, 2 + s, 0.35); g.beginPath(); g.ellipse(ox + s * 0.52 * rx * q, 0.36 * ry, rx * 0.12 * q, ry * 0.075, 0, 0, 7); g.fillStyle = 'rgba(255,120,130,.55)'; g.fill(); } }
  if (lv === 2) { blob(0.5, 0.32, rx * 0.36, 8, 1, 0.98); blob(-0.5, 0.3, rx * 0.3, 7, 3, 0.96); blob(0.05, -0.32, rx * 0.2, 6, 5, 0.9); blob(0.1, 0.78, rx * 0.17, 6, 2, 0.9); }
  if (lv >= 3) { blob(0, 0.08, rx * 0.93, 13, 1); g.strokeStyle = 'rgba(190,176,196,.55)'; g.lineWidth = 0.006; for (const [x, y, r, a] of [[-0.55, 0.38, 0.2, 0.3], [0.56, 0.4, 0.22, 2.2], [-0.2, 0.74, 0.14, 1.0], [0.3, -0.34, 0.13, 3.9], [-0.62, -0.06, 0.13, 5]] as number[][]) { g.beginPath(); g.arc(ox + x * rx * q, y * ry, r * rx, a, a + 2.3); g.stroke(); }
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(ox + s * 0.58 * rx * q, 0.36 * ry, rx * 0.13 * q, ry * 0.085, 0, 0, 7); g.fillStyle = 'rgba(255,150,170,.5)'; g.fill(); } }
  g.restore();
}
/** monyet (engine v5.9): two pigtails, drooping, with a ribbon knot where they leave the head (behind the head ball) */
function kuncirDraw(g: G, L: Look, rx: number, ry: number, view: View, k: number) {
  const S = view === 'side' ? [-1] : [-1, 1];
  for (const s of S) { const x0 = s * rx * (view === 'side' ? 0.7 : 0.9), y0 = -ry * 0.28; const P = () => { g.moveTo(x0, y0 - 0.045 * k); g.bezierCurveTo(x0 + s * 0.09 * k, y0 - 0.1 * k, x0 + s * 0.16 * k, y0 - 0.03 * k, x0 + s * 0.15 * k, y0 + 0.07 * k); g.bezierCurveTo(x0 + s * 0.145 * k, y0 + 0.15 * k, x0 + s * 0.12 * k, y0 + 0.2 * k, x0 + s * 0.075 * k, y0 + 0.235 * k); g.bezierCurveTo(x0 + s * 0.075 * k, y0 + 0.15 * k, x0 + s * 0.03 * k, y0 + 0.1 * k, x0, y0 + 0.05 * k); g.closePath(); };
    inkUnder(g, P); g.beginPath(); P(); fillInk(g, L.hair, 0.01); g.beginPath(); g.moveTo(x0 + s * 0.05 * k, y0 - 0.03 * k); g.quadraticCurveTo(x0 + s * 0.12 * k, y0 + 0.02 * k, x0 + s * 0.1 * k, y0 + 0.14 * k); g.lineWidth = 0.006; g.strokeStyle = 'rgba(255,255,255,.28)'; g.stroke();
    for (const e of [-1, 1]) { g.beginPath(); g.ellipse(x0 + s * 0.028 * k, y0 + e * 0.036 * k, 0.02 * k, 0.034 * k, s * e * -0.35, 0, 7); fillInk(g, L.kuncir!, 0.007); } }
}
export function headTex(who: Who, view: View, bedak = 0): PartTex {
  const L = LOOKS[who], k = L.headK ?? 1, rx = SK.RX * k, ry = SK.RY * k;
  const hw = L.ears ? 3.5 : 2.8;
  return mk(`head:${who}:${view}${bedak ? ':b' + bedak : ''}`, rx * hw, ry * 3.0, rx * hw / 2, ry * 1.6, 1150, (g) => {
    // hair behind the head (bun, bob volume)
    if (L.kuncir) kuncirDraw(g, L, rx, ry, view, k);
    if (L.hairStyle === 'bun' && !L.kuncir) { const bx = view === 'side' ? -rx * 0.75 : 0, by = view === 'side' ? -ry * 0.75 : -ry * 1.02; g.beginPath(); g.arc(bx, by, 0.075 * k, 0, 7); fillInk(g, L.hair);
      g.beginPath(); g.arc(bx, by, 0.045 * k, 0.5, 2.6); g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.5)'; g.stroke(); }
    if (L.ikal) { const n = 13; for (const pass of [0, 1]) for (let i = 0; i < n; i++) { const a = Math.PI * (1.02 + 0.96 * i / (n - 1)) + (view === 'side' ? -0.12 : 0), r = (0.052 + 0.012 * hash(i, 3)) * k, x = Math.cos(a) * rx * 1.0, y = Math.sin(a) * ry * 0.99 - ry * 0.03; g.beginPath(); g.arc(x, y, r + (pass ? 0 : 0.0125), 0, 7); g.fillStyle = pass ? L.hair : INK; g.fill(); } }   // jongkok: curls round the crown
    const hp = headPts(who, view, rx, ry), P = () => poly(g, hp);
    inkUnder(g, P);
    if (L.ears && view !== 'side') for (const sx of [-1, 1]) { const E = () => { g.moveTo(sx * rx * 0.92, -ry * 0.12); g.quadraticCurveTo(sx * rx * 1.5, -ry * 0.55, sx * rx * 1.62, -ry * 0.62); g.quadraticCurveTo(sx * rx * 1.4, ry * 0.05, sx * rx * 0.94, ry * 0.22); g.closePath(); };
      inkUnder(g, E); g.beginPath(); E(); fillInk(g, L.face ?? FACE); }   // tuyul: big pointed ears
    if (L.telinga && view === 'front') for (const sx of [-1, 1]) { g.beginPath(); ell(g, sx * rx * 1.02, ry * 0.12, 0.034 * k, 0.046 * k); fillInk(g, L.face ?? FACE, 0.01); }
    g.beginPath(); P(); g.fillStyle = L.face ?? FACE; g.fill();   // FACES: near-white ball for everybody (tuyul: pale green)
    celBand(g, P, 0.03, -0.035, '#ebe7ee'); if (bedak && view !== 'back') bedakDraw(g, L, rx, ry, view, bedak, P);               // FACES: barely-there cel band (RC faces stay white)
    if (L.topeng) { g.save(); g.beginPath(); P(); g.clip(); g.beginPath(); g.moveTo(-rx * 1.2, 0.002); g.lineTo(rx * 1.2, 0.002); g.lineWidth = 0.034; g.strokeStyle = '#2a2434'; g.stroke(); g.restore(); }   // jendela: the mask's strap
    g.beginPath(); P(); inkS(g);
    if (view === 'front') hairFront(g, L, rx, ry);
    else hairSideBack(g, L, rx, ry, view);
    if (L.ikal && view === 'side') {   // jongkok: curls along the hairline and over the hair, the ear stays free
      for (const [x, y, r] of [[-0.42, -0.02, 0.046], [-0.3, -0.22, 0.05], [-0.08, -0.4, 0.052], [0.18, -0.52, 0.052], [0.44, -0.6, 0.05], [0.68, -0.6, 0.044]] as [number, number, number][]) { g.beginPath(); g.arc(rx * x, ry * y, r * k, 0, 7); fillInk(g, L.hair, 0.009); }
      g.beginPath(); g.ellipse(rx * 0.0, -ry * 0.78, rx * 0.72, ry * 0.2, 0.1, 0, 7); g.ellipse(-rx * 0.55, -ry * 0.36, rx * 0.26, ry * 0.42, 0.25, 0, 7); g.fillStyle = L.hair; g.fill();
      g.lineWidth = 0.0065; g.strokeStyle = 'rgba(190,150,130,.55)'; for (const [x, y, q] of [[-0.6, -0.62, 0], [-0.3, -0.8, 1], [0.05, -0.84, 0.4], [0.36, -0.76, 1.4], [-0.66, -0.24, 2.2], [-0.12, -0.6, 0.8], [0.3, -0.58, 2.6]] as [number, number, number][]) { g.beginPath(); g.arc(rx * x, ry * y, 0.021, q, q + 3.6); g.stroke(); } }
    if (L.ears && view === 'side') { const E = () => { g.moveTo(-rx * 0.1, -ry * 0.05); g.quadraticCurveTo(-rx * 0.7, -ry * 0.7, -rx * 0.85, -ry * 0.8); g.quadraticCurveTo(-rx * 0.6, ry * 0.1, -rx * 0.12, ry * 0.25); g.closePath(); }; g.beginPath(); E(); fillInk(g, L.face ?? FACE, 0.009); }
    else if (view === 'side' && L.hairStyle !== 'hijab' && L.hairStyle !== 'panjang') { g.beginPath(); ell(g, -rx * 0.18, ry * 0.12, 0.03 * k, 0.042 * k); fillInk(g, L.skin, 0.009); g.beginPath(); g.arc(-rx * 0.18, ry * 0.12, 0.016 * k, -1.2, 1.2); g.lineWidth = 0.005; g.stroke(); }
    if (view === 'back' && !LH(L) && L.hairStyle !== 'hijab' && !L.ears) for (const sx of [-1, 1]) { g.beginPath(); ell(g, sx * rx * 1.0, ry * 0.12, 0.028 * k, 0.04 * k); fillInk(g, L.face ?? FACE, 0.009); }   // FACES: ears = "back of the head" cue
    if (L.bunga && view !== 'back') { const s = L.hairStyle === 'bun' ? 0.8 : 1, fx = view === 'side' ? -rx * 0.3 : rx * 0.86, fy = view === 'side' ? -ry * 0.3 : -ry * 0.42; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - 0.4; g.save(); g.translate(fx, fy); g.rotate(a); g.beginPath(); g.ellipse(0, -0.036 * s, 0.024 * s, 0.037 * s, 0.25, 0, 7); fillInk(g, '#fffdf4', 0.006); g.restore(); } g.beginPath(); g.arc(fx, fy, 0.019 * s, 0, 7); g.fillStyle = '#ffd23a'; g.fill(); }   // keramas: a frangipani
    if (L.pita) { const s = view === 'back' ? -1 : 1, bx = view === 'side' ? -rx * 0.28 : s * rx * 0.62, by = -ry * (view === 'side' ? 0.86 : 0.78); g.save(); g.translate(bx, by); g.rotate(view === 'side' ? -0.25 : s * 0.55); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(e * 0.05, -0.085, e * 0.115, -0.055); g.quadraticCurveTo(e * 0.13, 0.0, e * 0.105, 0.05); g.quadraticCurveTo(e * 0.05, 0.05, 0, 0); g.closePath(); fillInk(g, L.pita, 0.009); g.beginPath(); g.moveTo(e * 0.03, -0.008); g.lineTo(e * 0.075, -0.018); g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.5)'; g.stroke(); } g.beginPath(); g.ellipse(0, 0, 0.026, 0.03, 0, 0, 7); fillInk(g, L.pita, 0.008); g.restore(); }   // cermin: a ribbon bow
    if (bedak >= 3) for (const [x, y, r] of (view === 'back' ? [[-0.5, -0.5, 0.02], [0.2, -0.75, 0.016], [0.55, 0.1, 0.018]] : [[-0.72, -0.5, 0.022], [-0.3, -0.84, 0.017], [0.86, -0.12, 0.02], [0.2, -0.92, 0.014]]) as number[][]) { g.beginPath(); g.arc(x * rx, y * ry, r, 0, 7); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); }
    if (view === 'back' && L.hairStyle !== 'hijab') { g.beginPath(); g.moveTo(-0.05, ry * 0.86); g.quadraticCurveTo(0, ry * 0.68, 0.05, ry * 0.75); g.lineWidth = 0.005; g.strokeStyle = 'rgba(36,23,38,.4)'; g.stroke(); }
  });
}
/** monyet (engine v5.9): Tini's hat, the same drawing on her head, in the air, on the chair and on the monkey: a floppy red bucket hat with big white dots and one big yellow
 *  flower; y0 = where the crown meets the brim, rx = the wearer's half head width (metres; the ink widths are for that scale) */
export function topiBungaDraw(g: G, rx: number, y0: number, back = false) {
  const w = rx * 0.98, h = rx * 0.8, R1 = '#e8242e', R2 = '#b8141f';
  // the far side of the brim, the crown, the band of dots, the near brim
  g.beginPath(); g.moveTo(-rx * 1.4, y0 + 0.045); g.quadraticCurveTo(0, y0 - rx * 0.32, rx * 1.4, y0 + 0.045); g.quadraticCurveTo(0, y0 + 0.02, -rx * 1.4, y0 + 0.045); g.closePath(); fillInk(g, R2, 0.012);
  const C = () => { g.moveTo(-w, y0 + 0.01); g.bezierCurveTo(-w * 1.0, y0 - h * 0.75, -w * 0.82, y0 - h, -w * 0.4, y0 - h * 1.03); g.quadraticCurveTo(0, y0 - h * 1.08, w * 0.4, y0 - h * 1.03); g.bezierCurveTo(w * 0.82, y0 - h, w * 1.0, y0 - h * 0.75, w, y0 + 0.01); g.closePath(); };
  g.beginPath(); C(); fillInk(g, R1, 0.012); g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = '#ffffff'; for (const [x, y, r] of [[-0.62, 0.42, 0.13], [-0.18, 0.74, 0.14], [0.36, 0.86, 0.11], [0.02, 0.3, 0.12], [-0.86, 0.02, 0.11], [0.92, 0.5, 0.12], [-0.68, 0.94, 0.1]]) { g.beginPath(); g.arc(x * w, y0 - y * h, r * rx * 1.05, 0, 7); g.fill(); } g.fillStyle = 'rgba(90,0,30,.2)'; g.beginPath(); g.ellipse(-w * 1.05, y0 - h * 0.3, w * 0.5, h * 1.1, 0.15, 0, 7); g.fill(); g.restore();
  g.beginPath(); C(); g.lineWidth = 0.012; g.strokeStyle = INK; g.stroke();
  const B = () => { g.moveTo(-rx * 1.42, y0 + 0.05); g.bezierCurveTo(-rx * 1.1, y0 - 0.03, -rx * 0.6, y0 - 0.035, 0, y0 - 0.03); g.bezierCurveTo(rx * 0.6, y0 - 0.035, rx * 1.1, y0 - 0.03, rx * 1.42, y0 + 0.05); g.bezierCurveTo(rx * 1.36, y0 + 0.1, rx * 1.12, y0 + 0.085, rx * 0.96, y0 + 0.062); g.bezierCurveTo(rx * 0.5, y0 + 0.022, -rx * 0.5, y0 + 0.022, -rx * 0.96, y0 + 0.062); g.bezierCurveTo(-rx * 1.12, y0 + 0.085, -rx * 1.36, y0 + 0.1, -rx * 1.42, y0 + 0.05); g.closePath(); };
  g.beginPath(); B(); fillInk(g, R1, 0.012); g.save(); g.beginPath(); B(); g.clip(); g.fillStyle = '#ffffff'; for (const [x, y, r] of [[-1.16, 0.042, 0.09], [-0.62, 0.008, 0.085], [-0.05, -0.006, 0.085], [1.12, 0.045, 0.09]]) { g.beginPath(); g.arc(x * rx, y0 + y, r * rx * 1.1, 0, 7); g.fill(); } g.restore(); g.beginPath(); B(); g.lineWidth = 0.012; g.strokeStyle = INK; g.stroke();
  if (back) return; const fx = rx * 0.62, fy = y0 - h * 0.34, q = rx / 0.27;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 - 0.3; g.save(); g.translate(fx, fy); g.rotate(a); g.beginPath(); g.ellipse(0, -0.058 * q, 0.031 * q, 0.044 * q, 0, 0, 7); fillInk(g, '#ffd52e', 0.009); g.restore(); } g.beginPath(); g.arc(fx, fy, 0.036 * q, 0, 7); fillInk(g, '#ff8a1e', 0.009); g.beginPath(); g.arc(fx - 0.01 * q, fy - 0.012 * q, 0.01 * q, 0, 7); g.fillStyle = '#ffd9a0'; g.fill();
}
/** monyet (engine v5.9): bananas (metres, grip at 0,0, the fruit upward): utuh = whole, kupas = peeled half way, separuh = one half in its peel (kunyah: bitten), kulit = the empty peel */
export type PisangK = 'utuh' | 'kupas' | 'gigit' | 'separuh' | 'kulit';
export function pisangDraw(g: G, kind: PisangK, q = 1) {
  const KU = '#ffd21f', KD = '#e8a812', DG = '#fff3c4', TUA = '#6a4420'; g.save(); g.scale(q, q); g.lineJoin = 'round';
  const isi = (y1: number, bit: boolean) => { g.beginPath(); g.moveTo(-0.034, -0.02); g.quadraticCurveTo(-0.045, y1 * 0.55, -0.03, y1 + 0.03); if (bit) { g.quadraticCurveTo(-0.022, y1 + 0.052, -0.012, y1 + 0.034); g.quadraticCurveTo(0.0, y1 + 0.056, 0.012, y1 + 0.032); g.quadraticCurveTo(0.024, y1 + 0.046, 0.032, y1 + 0.02); } else { g.quadraticCurveTo(-0.004, y1 - 0.03, 0.026, y1 + 0.02); } g.quadraticCurveTo(0.048, y1 * 0.5, 0.034, -0.02); g.closePath(); fillInk(g, DG, 0.011); g.beginPath(); g.moveTo(0.004, -0.05); g.quadraticCurveTo(0.012, y1 * 0.5, 0.0, y1 * 0.72); g.lineWidth = 0.005; g.strokeStyle = 'rgba(200,150,60,.6)'; g.stroke(); };
  if (kind === 'utuh') { g.beginPath(); g.moveTo(-0.175, -0.05); g.quadraticCurveTo(-0.15, 0.068, 0.01, 0.078); g.quadraticCurveTo(0.135, 0.076, 0.186, -0.035); g.lineTo(0.215, -0.085); g.lineTo(0.18, -0.098); g.quadraticCurveTo(0.12, -0.01, 0.01, -0.012); g.quadraticCurveTo(-0.09, -0.008, -0.142, -0.072); g.closePath(); fillInk(g, KU, 0.013);
    g.save(); g.clip(); g.beginPath(); g.moveTo(-0.17, -0.02); g.quadraticCurveTo(-0.1, 0.055, 0.01, 0.052); g.quadraticCurveTo(0.13, 0.05, 0.19, -0.05); g.lineTo(0.2, 0.1); g.lineTo(-0.2, 0.1); g.closePath(); g.fillStyle = KD; g.fill(); g.beginPath(); g.moveTo(0.172, -0.075); g.lineTo(0.215, -0.062); g.lineTo(0.23, -0.11); g.lineTo(0.17, -0.11); g.closePath(); g.fillStyle = TUA; g.fill(); g.beginPath(); g.ellipse(-0.162, -0.066, 0.022, 0.016, 0.8, 0, 7); g.fillStyle = TUA; g.fill(); g.restore();
    g.beginPath(); g.moveTo(-0.12, 0.004); g.quadraticCurveTo(-0.04, 0.04, 0.04, 0.034); g.lineWidth = 0.006; g.strokeStyle = 'rgba(140,90,10,.55)'; g.stroke(); g.beginPath(); g.ellipse(-0.02, 0.008, 0.05, 0.009, 0.06, 0, 7); g.fillStyle = 'rgba(255,250,200,.85)'; g.fill(); }
  else { if (kind === 'kupas') isi(-0.17, false); if (kind === 'gigit') isi(-0.115, true); if (kind === 'separuh') isi(-0.125, false);
    // the peel: a short stump in the fist, three flaps falling outward
    const n = kind === 'kulit' ? 0.02 : 0; for (const [s, l, w] of [[-1, 0.115, 0.04], [1, 0.125, 0.042]] as [number, number, number][]) { g.beginPath(); g.moveTo(s * 0.008, -0.03 + n); g.quadraticCurveTo(s * 0.075, -0.075, s * l, 0.012); g.quadraticCurveTo(s * (l + 0.006), 0.044, s * (l - 0.018), 0.05); g.quadraticCurveTo(s * 0.074, -0.012, s * 0.03, 0.03); g.closePath(); fillInk(g, KU, 0.011); g.beginPath(); g.moveTo(s * 0.04, -0.028); g.quadraticCurveTo(s * 0.076, -0.044, s * (l - 0.012), 0.018); g.lineWidth = w * 0.3; g.strokeStyle = DG; g.stroke(); }
    g.beginPath(); g.moveTo(-0.042, -0.036); g.quadraticCurveTo(0, kind === 'kulit' ? -0.06 : -0.012, 0.042, -0.036); g.quadraticCurveTo(0.044, 0.05, 0.016, 0.088); g.lineTo(-0.016, 0.088); g.quadraticCurveTo(-0.044, 0.05, -0.042, -0.036); g.closePath(); fillInk(g, KU, 0.011); g.beginPath(); g.moveTo(-0.014, 0.086); g.lineTo(0.014, 0.086); g.lineTo(0.01, 0.112); g.lineTo(-0.01, 0.112); g.closePath(); fillInk(g, TUA, 0.008);
    g.beginPath(); g.moveTo(-0.012, -0.012); g.quadraticCurveTo(-0.018, 0.03, -0.006, 0.07); g.lineWidth = 0.005; g.strokeStyle = 'rgba(140,90,10,.55)'; g.stroke(); }
  g.restore();
}
/** hats: anchor = head centre (same frame as the head texture) */
export function hatTex(who: Who, view: View): PartTex | null {
  const L = LOOKS[who]; if (!L.hat) return null;
  const k = L.headK ?? 1, rx = SK.RX * k, ry = SK.RY * k, col = L.hatCol!, band = L.hatBand ?? INK, by0 = -ry * 0.58;
  const sd = view === 'side' ? 1 : 0;
  // SHAPE: hats sit askew (front: per-character tilt; side: brim snapped down at the front), brims are lenses with pointed,
  // up-turned tips (was flat ellipses), crowns are tapered with a pinch (was rounded domes)
  const tilt = L.hat === 'peci' ? 0 : view === 'side' ? (L.hat === 'cloche' ? 0.04 : 0.07) : view === 'back' ? -SHAPES[who].tilt : SHAPES[who].tilt;
  return mk(`hat:${who}:${view}`, L.hat === 'caping' ? rx * 4.4 : rx * 3.4, ry * 2.6, L.hat === 'caping' ? rx * 2.2 : rx * 1.7, ry * 1.85, 1100, (g) => {
    const by = L.hat === 'cloche' ? by0 - 0.025 : L.hat === 'cap' ? by0 + 0.01 : by0;
    g.translate(0, by); g.rotate(tilt); g.translate(0, -by);
    /** brim lens: pointed tips lifted by `up`; half = front (lower) half only */
    const lens = (cx: number, hw: number, th: number, up: number, half: boolean) => {
      g.beginPath(); g.moveTo(cx - hw, by - up);
      if (!half) g.quadraticCurveTo(cx, by - th * 1.9, cx + hw, by - up); else g.quadraticCurveTo(cx, by + th * 0.1, cx + hw, by - up);
      g.quadraticCurveTo(cx, by + th * 2.1, cx - hw, by - up); g.closePath(); fillInk(g, col);
    };
    if (L.hat === 'fedora') {
      lens(sd * 0.03, rx * 1.42, 0.036, 0.03, false);
      const C = () => { g.moveTo(-rx * 0.78, by); g.lineTo(-rx * 0.68, by - 0.15); g.quadraticCurveTo(-rx * 0.56, by - 0.205, -rx * 0.22, by - 0.19); g.lineTo(-rx * 0.02, by - 0.155);
        g.lineTo(rx * 0.2, by - 0.195); g.quadraticCurveTo(rx * 0.58, by - 0.205, rx * 0.7, by - 0.15); g.lineTo(rx * 0.8, by); g.closePath(); };
      inkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.04, 0.0, '#c8bccf');
      g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = band; g.beginPath(); g.moveTo(-rx, by - 0.05); g.lineTo(rx, by - 0.058); g.lineTo(rx, by - 0.008); g.lineTo(-rx, by - 0.008); g.closePath(); g.fill(); g.restore();
      g.beginPath(); C(); inkS(g);
      brush(g, [-rx * 0.12, by - 0.17], [-rx * 0.06, by - 0.13], [-rx * 0.02, by - 0.11], 0.002, 0.007, 0.001);
      lens(sd * 0.03, rx * 1.42, 0.036, 0.03, true);
    } else if (L.hat === 'boater') {
      lens(sd * 0.02, rx * 1.34, 0.032, 0.012, false);
      const C = () => { g.moveTo(-rx * 0.74, by); g.lineTo(-rx * 0.66, by - 0.125); g.lineTo(rx * 0.66, by - 0.125); g.lineTo(rx * 0.74, by); g.closePath(); };
      inkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill(); g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = band; g.fillRect(-rx, by - 0.062, rx * 2, 0.042);
      g.lineWidth = 0.004; g.strokeStyle = 'rgba(122,59,34,.45)'; for (let x = -rx * 0.7; x < rx * 0.7; x += 0.02) { g.beginPath(); g.moveTo(x, by - 0.125); g.lineTo(x + 0.01, by - 0.062); g.stroke(); } g.restore();
      g.beginPath(); C(); inkS(g); g.beginPath(); ell(g, 0, by - 0.125, rx * 0.66, 0.026); fillInk(g, col);
      lens(sd * 0.02, rx * 1.34, 0.032, 0.012, true);
    } else if (L.hat === 'cloche') {
      // bell pulled down on one side (asymmetric hem dipping toward the flower)
      const C = () => { g.moveTo(-rx * 1.12, by + 0.05); g.bezierCurveTo(-rx * 1.2, by - 0.24, rx * 1.14, by - 0.22, rx * 1.14, by + 0.09); g.lineTo(rx * 1.22, by + 0.13);
        g.quadraticCurveTo(rx * 0.3, by + 0.02, -rx * 1.0, by + 0.09); g.lineTo(-rx * 1.12, by + 0.05); g.closePath(); };
      inkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.04, 0.02, '#c8bccf');
      g.save(); g.beginPath(); C(); g.clip(); g.beginPath(); g.moveTo(-rx * 1.2, by + 0.01); g.quadraticCurveTo(0, by - 0.06, rx * 1.2, by + 0.05); g.lineWidth = 0.035; g.strokeStyle = band; g.stroke(); g.restore();
      g.beginPath(); C(); inkS(g);
      const fx = sd ? -rx * 0.45 : rx * 0.62; // flower
      for (let i = 0; i < 5; i++) { const a = i * 1.2566; g.beginPath(); g.arc(fx + Math.cos(a) * 0.022, by - 0.04 + Math.sin(a) * 0.022, 0.019, 0, 7); fillInk(g, '#f2e3c0', 0.005); }
      g.beginPath(); g.arc(fx, by - 0.04, 0.014, 0, 7); fillInk(g, '#f2b234', 0.005);
    } else if (L.hat === 'topibunga') {
      topiBungaDraw(g, rx, by + 0.075, view === 'back');
    } else if (L.hat === 'blangkon') {
      // BLANGKON (engine v5.9): a Javanese batik headcloth, folded and pressed: a snug dome, crossing pleats over the brow, the knot (mondolan) at the back
      const w0 = rx * 1.03, y0 = by + 0.07, h = 0.2;
      if (sd) { g.beginPath(); g.ellipse(-rx * 1.0, y0 - 0.02, 0.05, 0.042, 0.2, 0, 7); fillInk(g, col); }
      const C = () => { g.moveTo(-w0, y0 + 0.012); g.bezierCurveTo(-w0 * 1.04, y0 - h * 0.95, -w0 * 0.5, y0 - h * 1.18, 0, y0 - h * 1.12); g.bezierCurveTo(w0 * 0.5, y0 - h * 1.18, w0 * 1.04, y0 - h * 0.95, w0, y0 + 0.012); g.quadraticCurveTo(0, y0 - 0.02, -w0, y0 + 0.012); g.closePath(); };
      inkUnder(g, C, 0.6); g.beginPath(); C(); g.fillStyle = col; g.fill();
      g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = band; let r = 0; for (let y = y0 - h * 1.15; y < y0 + 0.02; y += 0.034, r++) for (let x = -w0 + (r % 2) * 0.021; x < w0; x += 0.042) { g.beginPath(); g.ellipse(x, y, 0.0085, 0.0052, r % 2 ? 0.8 : -0.8, 0, 7); g.fill(); }
      if (view === 'front') { g.lineWidth = 0.007; g.strokeStyle = INK; for (const s of [-1, 1]) for (const q of [0, 1, 2]) { g.beginPath(); g.moveTo(s * w0 * 1.05, y0 - 0.052 - q * 0.032); g.quadraticCurveTo(s * w0 * 0.45, y0 - 0.075 - q * 0.036, -s * w0 * 0.03, y0 - 0.012 - q * 0.03); g.stroke(); } g.fillStyle = band; g.beginPath(); g.moveTo(-0.03, y0 + 0.0); g.lineTo(0, y0 - 0.062); g.lineTo(0.03, y0 + 0.0); g.closePath(); g.fill(); g.lineWidth = 0.006; g.stroke(); }
      else if (sd) { g.lineWidth = 0.007; g.strokeStyle = INK; for (const q of [0, 1, 2]) { g.beginPath(); g.moveTo(-w0 * 0.95, y0 - 0.02 - q * 0.02); g.quadraticCurveTo(0, y0 - 0.07 - q * 0.045, w0 * 1.02, y0 - 0.02 - q * 0.036); g.stroke(); } }
      g.restore(); celBand(g, C, 0.04, 0.02, '#c8bccf'); g.beginPath(); C(); inkS(g);
      if (view === 'back') { g.beginPath(); g.ellipse(0, y0 + 0.0, 0.062, 0.05, 0, 0, 7); fillInk(g, col); g.beginPath(); g.moveTo(-0.045, y0 - 0.005); g.quadraticCurveTo(0, y0 - 0.03, 0.045, y0 - 0.005); g.lineWidth = 0.006; g.stroke(); }
    } else if (L.hat === 'kupluk') {
      // KUPLUK (engine v5.5): a knitted cap: ribbed turn-up over the brow, round crown, a small bobble
      const w0 = rx * 0.97, y0 = by + 0.035;
      g.beginPath(); g.arc(0, y0 - 0.215, 0.034, 0, 7); fillInk(g, band, 0.009);
      const C = () => { g.moveTo(-w0 * 0.97, y0 - 0.03); g.bezierCurveTo(-w0 * 0.95, y0 - 0.25, w0 * 0.95, y0 - 0.25, w0 * 0.97, y0 - 0.03); g.closePath(); };
      inkUnder(g, C, 0.6); g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.04, 0.02, '#c8bccf');
      g.save(); g.beginPath(); C(); g.clip(); g.lineWidth = 0.005; g.strokeStyle = 'rgba(20,16,30,.5)'; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * w0 * 0.23, y0); g.quadraticCurveTo(i * w0 * 0.2, y0 - 0.13, i * w0 * 0.05, y0 - 0.21); g.stroke(); } g.restore(); g.beginPath(); C(); inkS(g);
      const B = () => { g.moveTo(-w0 * 1.04, y0 + 0.012); g.quadraticCurveTo(-w0 * 1.08, y0 - 0.03, -w0 * 1.0, y0 - 0.06); g.quadraticCurveTo(0, y0 - 0.09, w0 * 1.0, y0 - 0.06); g.quadraticCurveTo(w0 * 1.08, y0 - 0.03, w0 * 1.04, y0 + 0.012); g.quadraticCurveTo(0, y0 - 0.014, -w0 * 1.04, y0 + 0.012); g.closePath(); };
      g.beginPath(); B(); g.fillStyle = band; g.fill(); g.save(); g.beginPath(); B(); g.clip(); g.lineWidth = 0.005; g.strokeStyle = 'rgba(20,16,30,.45)'; for (let x = -w0; x <= w0 + 0.01; x += w0 / 7) { g.beginPath(); g.moveTo(x, y0 - 0.1); g.lineTo(x, y0 + 0.03); g.stroke(); } g.restore(); g.beginPath(); B(); inkS(g);
    } else if (L.hat === 'udeng') {
      // UDENG (engine v5.2): a white Balinese headcloth wrapped round the brow, a taller wing on one side, a small knot at the front
      const w0 = rx * 1.05, y0 = by + 0.05;
      const C = () => { g.moveTo(-w0, y0 + 0.02); g.lineTo(-w0 * 1.02, y0 - 0.06); g.quadraticCurveTo(-w0 * 0.55, y0 - 0.17, -w0 * 0.05, y0 - 0.075); g.quadraticCurveTo(w0 * 0.4, y0 - 0.27, w0 * 0.95, y0 - 0.16); g.lineTo(w0, y0 + 0.02); g.quadraticCurveTo(0, y0 - 0.01, -w0, y0 + 0.02); g.closePath(); };
      inkUnder(g, C, 0.6); g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.03, 0.02, '#d8cfc0'); g.save(); g.beginPath(); C(); g.clip(); g.beginPath(); g.moveTo(-w0, y0 - 0.005); g.quadraticCurveTo(0, y0 - 0.035, w0, y0 - 0.005); g.lineWidth = 0.02; g.strokeStyle = band; g.stroke(); g.restore(); g.beginPath(); C(); inkS(g);
      if (!sd) { for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, y0 - 0.05); g.quadraticCurveTo(s * 0.035, y0 - 0.13, s * 0.06, y0 - 0.115); g.quadraticCurveTo(s * 0.05, y0 - 0.06, 0, y0 - 0.05); g.closePath(); fillInk(g, col, 0.007); } g.beginPath(); g.arc(0, y0 - 0.045, 0.02, 0, 7); fillInk(g, band, 0.006); }
    } else if (L.hat === 'peci') {
      // PECI (songkok): black velvet, flat oval top, straight sides, slightly narrower at the top; worn straight, low on the brow
      const w0 = rx * 0.98, w1 = rx * 0.86, h = 0.13, y0 = by + 0.035;
      const C = () => { g.moveTo(-w0, y0); g.lineTo(-w1, y0 - h); g.quadraticCurveTo(0, y0 - h - 0.018, w1, y0 - h); g.lineTo(w0, y0); g.quadraticCurveTo(0, y0 + 0.02, -w0, y0); g.closePath(); };
      inkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill();
      g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(rx * 0.25, y0 - h - 0.03, rx * 0.3, h + 0.06); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(-w0, y0 - 0.03, w0 * 2, 0.012);
      if (L.hatBand) { g.fillStyle = L.hatBand; g.fillRect(-w0 - 0.02, y0 - 0.068, w0 * 2 + 0.04, 0.1); g.lineWidth = 0.005; g.strokeStyle = 'rgba(90,50,10,.7)'; for (let x = -w0; x < w0; x += 0.03) { g.beginPath(); g.moveTo(x, y0 - 0.068); g.lineTo(x + 0.03, y0 + 0.02); g.moveTo(x + 0.03, y0 - 0.068); g.lineTo(x, y0 + 0.02); g.stroke(); } g.beginPath(); g.moveTo(-w0, y0 - 0.068); g.lineTo(w0, y0 - 0.068); g.lineWidth = 0.007; g.strokeStyle = INK; g.stroke(); }   // songkok recca
      g.restore();
      g.beginPath(); C(); inkS(g);
      if (!sd) { g.beginPath(); g.ellipse(0, y0 - h - 0.004, w1 * 0.98, 0.016, 0, Math.PI, Math.PI * 2); g.lineWidth = 0.005; g.strokeStyle = 'rgba(255,255,255,.25)'; g.stroke(); }
    } else if (L.hat === 'mahkota') {
      // raksasa crown: gold band with three tall points, jewels, a red rim (original design, wayang-flavoured)
      const w0 = rx * 1.02, y0 = by + 0.02;
      const C = () => { g.moveTo(-w0, y0); g.lineTo(-w0 * 0.95, y0 - 0.09); g.lineTo(-w0 * 0.72, y0 - 0.2); g.lineTo(-w0 * 0.5, y0 - 0.11); g.lineTo(0, y0 - 0.3); g.lineTo(w0 * 0.5, y0 - 0.11);
        g.lineTo(w0 * 0.72, y0 - 0.2); g.lineTo(w0 * 0.95, y0 - 0.09); g.lineTo(w0, y0); g.quadraticCurveTo(0, y0 + 0.03, -w0, y0); g.closePath(); };
      inkUnder(g, C, 0.6); g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.03, 0.02, '#e0a040');
      g.beginPath(); C(); inkS(g);
      g.beginPath(); g.moveTo(-w0, y0 - 0.01); g.quadraticCurveTo(0, y0 + 0.02, w0, y0 - 0.01); g.lineWidth = 0.03; g.strokeStyle = '#b2302a'; g.stroke();
      for (const [x, y, r, c2] of [[0, y0 - 0.14, 0.03, '#2fa0a0'], [-w0 * 0.72, y0 - 0.1, 0.02, '#c8302a'], [w0 * 0.72, y0 - 0.1, 0.02, '#c8302a']] as [number, number, number, string][]) { g.beginPath(); g.arc(x, y, r, 0, 7); fillInk(g, c2, 0.006); }
    } else if (L.hat === 'caping') {
      // CAPING: the farmer's woven conical bamboo hat - a wide shallow cone over the head, woven rings, a dark rim
      const y0 = by + 0.03, w = rx * 2.05, hgt = 0.2;
      const C = () => { g.moveTo(-w, y0); g.lineTo(0, y0 - hgt); g.lineTo(w, y0); g.quadraticCurveTo(0, y0 + 0.05, -w, y0); g.closePath(); };
      inkUnder(g, C, 0.6); g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.04, 0.02, '#c8a058');
      g.save(); g.beginPath(); C(); g.clip(); g.lineWidth = 0.004; g.strokeStyle = 'rgba(122,80,30,.5)';
      for (let k = 1; k < 5; k++) { const u = k / 5; g.beginPath(); g.moveTo(-w * u, y0 - hgt * (1 - u)); g.quadraticCurveTo(0, y0 - hgt * (1 - u) + 0.02 * u, w * u, y0 - hgt * (1 - u)); g.stroke(); }
      for (const a of [-0.7, -0.35, 0, 0.35, 0.7]) { g.beginPath(); g.moveTo(0, y0 - hgt); g.lineTo(a * w, y0 + 0.02); g.stroke(); } g.restore();
      g.beginPath(); C(); inkS(g);
      g.beginPath(); g.moveTo(-w, y0); g.quadraticCurveTo(0, y0 + 0.05, w, y0); g.lineWidth = 0.014; g.strokeStyle = '#7a5022'; g.stroke();
    } else if (L.hat === 'cap') {
      // crown puffs forward over a pointed peak (side) / a shield-shaped peak (front)
      const C = sd ? () => { g.moveTo(-rx * 1.06, by + 0.02); g.bezierCurveTo(-rx * 1.2, by - 0.2, rx * 1.0, by - 0.23, rx * 1.22, by - 0.01); g.quadraticCurveTo(0, by + 0.05, -rx * 1.06, by + 0.02); g.closePath(); }
        : () => { g.moveTo(-rx * 1.08, by + 0.02); g.bezierCurveTo(-rx * 1.24, by - 0.17, rx * 1.1, by - 0.21, rx * 1.14, by - 0.0); g.quadraticCurveTo(0, by + 0.05, -rx * 1.08, by + 0.02); g.closePath(); };
      inkUnder(g, C, 0.6);
      g.beginPath(); C(); g.fillStyle = col; g.fill(); celBand(g, C, 0.04, 0.02, '#c8bccf');
      g.save(); g.beginPath(); C(); g.clip(); g.lineWidth = 0.004; g.strokeStyle = 'rgba(36,23,38,.35)';
      for (const a of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.moveTo(sd * rx * 0.1, by - 0.13); g.lineTo(a * rx * 1.4, by + 0.03); g.stroke(); } g.restore();
      g.beginPath(); C(); inkS(g);
      g.beginPath(); g.arc(sd * rx * 0.1, by - 0.13, 0.016, 0, 7); fillInk(g, col, 0.006);
      g.beginPath();
      if (sd) { g.moveTo(rx * 0.2, by + 0.015); g.lineTo(rx * 1.5, by + 0.07); g.quadraticCurveTo(rx * 1.0, by + 0.075, rx * 0.25, by + 0.05); g.closePath(); }
      else { g.moveTo(-rx * 0.8, by + 0.02); g.quadraticCurveTo(0, by - 0.005, rx * 0.8, by + 0.02); g.lineTo(rx * 0.66, by + 0.06); g.quadraticCurveTo(0, by + 0.09, -rx * 0.66, by + 0.06); g.closePath(); }
      fillInk(g, col);
    }
  });
}

// ---------- face layers (shared by everybody; anchor = their own centre) ----------
export type Expr = 'neutral' | 'happy' | 'fake' | 'sad' | 'smirk' | 'worried' | 'surprised' | 'closed' | 'wink' | 'angry' | 'smug' | 'tired' | 'proud'
  | 'rage' | 'grin' | 'shock' | 'yawn' | 'perih' | 'panik' | 'nyanyi' | 'lihatBawah';   // keramas (engine v5.2): eyes squeezed shut > < (soap), the same shouting; singing
    // FACES: peak-only expressions (teeth grid / big open mouth) - the defaults are small asymmetric mouths
type EyeK = 'dot' | 'happy' | 'wide' | 'half' | 'closed' | 'wink' | 'tired' | 'blink' | 'lid' | 'squint' | 'bawah';
type BrowK = 'flat' | 'up' | 'high' | 'worried' | 'angry' | 'smirk';
export type MouthK = 'line' | 'smile' | 'grin' | 'teeth' | 'frown' | 'smirk' | 'o' | 'wavy' | 'pant' | 'grit';
// FACES: RC default = lidded deadpan eye + thick angled brow + small (10-15 % HW) asymmetric mouth; teeth grids only for rage / fake / grin
export const EXPR: Record<Expr, {e: EyeK; b: BrowK; m: MouthK}> = {
  neutral: {e: 'lid', b: 'flat', m: 'line'}, happy: {e: 'happy', b: 'up', m: 'smile'}, fake: {e: 'wide', b: 'high', m: 'teeth'},
  sad: {e: 'dot', b: 'worried', m: 'frown'}, smirk: {e: 'half', b: 'smirk', m: 'smirk'}, worried: {e: 'wide', b: 'worried', m: 'wavy'},
  surprised: {e: 'wide', b: 'high', m: 'o'}, closed: {e: 'closed', b: 'flat', m: 'smile'}, wink: {e: 'wink', b: 'smirk', m: 'smirk'},
  angry: {e: 'lid', b: 'angry', m: 'frown'}, smug: {e: 'half', b: 'smirk', m: 'smile'}, tired: {e: 'tired', b: 'worried', m: 'pant'}, proud: {e: 'lid', b: 'up', m: 'smirk'},
  rage: {e: 'dot', b: 'angry', m: 'grit'}, grin: {e: 'wide', b: 'up', m: 'grin'}, shock: {e: 'wide', b: 'high', m: 'teeth'},
  perih: {e: 'squint', b: 'worried', m: 'wavy'}, panik: {e: 'squint', b: 'high', m: 'teeth'}, nyanyi: {e: 'happy', b: 'up', m: 'o'}, lihatBawah: {e: 'bawah', b: 'worried', m: 'wavy'},   // api (engine v6.5): wide eyes, the pupils down, looking at one's own feet
 
  yawn: {e: 'closed', b: 'up', m: 'o'},   // bintit (engine v3.6): a big yawn - eyes squeezed shut, round open mouth
};
export type Vis = 'M' | 'A' | 'E' | 'O';
const EX = 0.075;   // eye half spacing
/** q = pupil offset step (-2..2, toward the gaze target) for eyes that have whites; black-oval eyes move as a whole (rig) */
export function eyesTex(k: EyeK, q = 0): PartTex {
  q = Math.max(-2, Math.min(2, Math.round(q))); const px = q * 0.0085;
  return mk(`eyes:${k}:${q}`, 0.32, 0.16, 0.16, 0.08, 1300, (g) => {
    for (const s of [-1, 1]) {
      const x = s * EX; let kk = k;
      if (k === 'wink') kk = s > 0 ? 'happy' : 'dot';
      g.beginPath();
      if (kk === 'dot') { ell(g, x, 0, 0.019, 0.027); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x - 0.006, -0.01, 0.0055, 0, 7); g.fillStyle = '#fff'; g.fill(); }
      else if (kk === 'bawah') { ell(g, x, 0, 0.034, 0.038); fillInk(g, '#fff', 0.008); g.beginPath(); g.arc(x + px, 0.02, 0.014, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x + px - 0.004, 0.015, 0.004, 0, 7); g.fillStyle = '#fff'; g.fill(); }
      else if (kk === 'wide') { ell(g, x, 0, 0.034, 0.038); fillInk(g, '#fff', 0.008); g.beginPath(); g.arc(x + px, 0.004, 0.014, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x + px - 0.004, -0.001, 0.004, 0, 7); g.fillStyle = '#fff'; g.fill(); }
      else if (kk === 'lid') { // FACES: RC deadpan - tall black oval, flat upper lid cutting across the top third, lid bar tilts down toward the nose
        g.save(); g.beginPath(); g.moveTo(x - 0.05, -0.006 + s * 0.002); g.lineTo(x + 0.05, -0.006 - s * 0.002); g.lineTo(x + 0.05, 0.06); g.lineTo(x - 0.05, 0.06); g.closePath(); g.clip();
        g.beginPath(); ell(g, x, 0.004, 0.0205, 0.03); g.fillStyle = INK; g.fill(); g.restore();
        brush(g, [x - s * 0.031, -0.0075 - 0.0005], [x, -0.0075], [x + s * 0.031, -0.0055], 0.009, 0.0095, 0.004); }
      else if (kk === 'happy') brush(g, [x - 0.026, 0.0075], [x, -0.0315], [x + 0.026, 0.0075], 0.004, 0.013, 0.004);   // SHAPE: tapered arcs
      else if (kk === 'closed') brush(g, [x - 0.0224, -0.003], [x, 0.027], [x + 0.0224, -0.003], 0.004, 0.012, 0.004);
      else if (kk === 'squint') { g.beginPath(); g.moveTo(x - s * -0.026, -0.024); g.lineTo(x - s * 0.022, 0.002); g.lineTo(x - s * -0.026, 0.026); g.lineWidth = 0.0125; g.strokeStyle = INK; g.stroke(); }   // > <
      else if (kk === 'blink') { g.moveTo(x - 0.022, 0.004); g.quadraticCurveTo(x, 0.01, x + 0.022, 0.004); g.lineWidth = 0.01; g.strokeStyle = INK; g.stroke(); }
      else if (kk === 'half' || kk === 'tired') {
        g.ellipse(x, 0, 0.02, 0.026, 0, 0, Math.PI); g.closePath(); g.fillStyle = INK; g.fill();
        g.beginPath(); g.moveTo(x - 0.03, -0.001); g.lineTo(x + 0.03, -0.001); g.lineWidth = 0.009; g.strokeStyle = INK; g.stroke();
        if (kk === 'tired') { g.beginPath(); g.arc(x, 0.012, 0.026, Math.PI * 0.2, Math.PI * 0.8); g.lineWidth = 0.004; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke(); }
      }
    }
  });
}
/** SHAPE: brows are wedges - thick blunt inner end (24 mm), tapering to a point outside (was a uniform 15 mm stroke) */
export function browsTex(k: BrowK): PartTex {
  return mk(`brows3:${k}`, 0.36, 0.15, 0.18, 0.075, 1300, (g) => {
    for (const s of [-1, 1]) {
      // FACES: RC brows are blunt dark slabs 4-6 % HW thick, ~23 % HW long, close to the eyes, always tilted
      const i = s * 0.022, o = s * 0.134, W0 = 0.029, WM = 0.026, W1 = 0.011;
      const b = (y0: number, cy: number, y1: number, w0 = W0) => brush(g, [i, y0], [(i + o) / 2, cy], [o, y1], w0, WM, W1);
      if (k === 'flat') b(0.01, -0.004, -0.004);
      else if (k === 'up') b(0.002, -0.026, -0.002);
      else if (k === 'high') b(-0.016, -0.044, -0.018);
      else if (k === 'worried') b(-0.024, -0.008, 0.012);
      else if (k === 'angry') b(0.022, 0.002, -0.014, 0.028);
      else if (k === 'smirk') { if (s > 0) b(-0.012, -0.042, -0.014); else b(0.012, 0.008, 0.004); }
    }
  });
}
export function mouthTex(m: MouthK, v: Vis): PartTex {
  return mk(`mouth2:${m}:${v}`, 0.28, 0.2, 0.14, 0.08, 1300, (g) => {
    const L = 0.0095; g.strokeStyle = INK; g.lineWidth = L;
    const openD = (w: number, h: number, teeth = true) => { // open "D" mouth with tongue + top teeth
      const P = () => { g.moveTo(-w, -0.012); g.quadraticCurveTo(0, -0.022, w, -0.012); g.quadraticCurveTo(w * 0.95, h, 0, h); g.quadraticCurveTo(-w * 0.95, h, -w, -0.012); g.closePath(); };
      g.beginPath(); P(); g.fillStyle = '#6a1e2a'; g.fill();
      g.save(); g.beginPath(); P(); g.clip(); g.beginPath(); ell(g, 0, h, w * 0.65, h * 0.5); g.fillStyle = '#e8737a'; g.fill();
      if (teeth) { g.fillStyle = '#fff'; g.fillRect(-w, -0.03, w * 2, 0.026); }
      g.restore(); g.beginPath(); P(); inkS(g, L);
    };
    const teethBox = (w: number, h: number, gap: number) => { // rounded box of teeth (reference "grin")
      const P = () => { const r = Math.min(h / 2, 0.02); g.moveTo(-w + r, -h / 2); g.lineTo(w - r, -h / 2); g.quadraticCurveTo(w, -h / 2, w, -h / 2 + r); g.lineTo(w, h / 2 - r); g.quadraticCurveTo(w, h / 2, w - r, h / 2); g.lineTo(-w + r, h / 2); g.quadraticCurveTo(-w, h / 2, -w, h / 2 - r); g.lineTo(-w, -h / 2 + r); g.quadraticCurveTo(-w, -h / 2, -w + r, -h / 2); g.closePath(); };
      g.beginPath(); P(); g.fillStyle = gap > 0 ? '#6a1e2a' : '#fff'; g.fill();
      g.save(); g.beginPath(); P(); g.clip(); g.fillStyle = '#fff';
      if (gap > 0) { g.fillRect(-w, -h / 2, w * 2, (h - gap) / 2); g.fillRect(-w, gap / 2, w * 2, (h - gap) / 2); }
      g.lineWidth = 0.005; g.strokeStyle = INK; const n = Math.round(w / 0.019);
      for (let i = -n + 1; i < n; i++) { g.beginPath(); g.moveTo(i * (w / n), -h / 2); g.lineTo(i * (w / n), h / 2); g.stroke(); }
      g.beginPath(); g.moveTo(-w, gap > 0 ? -gap / 2 : 0); g.lineTo(w, gap > 0 ? -gap / 2 : 0); if (gap > 0) { g.moveTo(-w, gap / 2); g.lineTo(w, gap / 2); } g.stroke();
      g.restore(); g.beginPath(); P(); inkS(g, L);
    };
    const talkOpen = v !== 'M';
    if (m === 'teeth' || m === 'grit') {
      const w = m === 'teeth' ? 0.06 : 0.048;   // FACES: peak-only (rage / fake / shock)
      teethBox(w, v === 'A' ? 0.06 : v === 'O' ? 0.055 : 0.042, v === 'A' ? 0.022 : v === 'O' ? 0.016 : v === 'E' ? 0.008 : 0);
      if (m === 'teeth') { g.beginPath(); g.moveTo(-w - 0.012, -0.016); g.quadraticCurveTo(-w - 0.004, -0.004, -w, 0.0); g.moveTo(w + 0.012, -0.016); g.quadraticCurveTo(w + 0.004, -0.004, w, 0.0); g.lineWidth = 0.007; g.stroke(); }
      return;
    }
    if (talkOpen) {
      // FACES: talking shapes stay small (A ~14 % HW); only 'grin' opens wide
      if (v === 'A') openD(m === 'grin' ? 0.058 : 0.036, m === 'grin' ? 0.065 : 0.045, m === 'grin');
      else if (v === 'E') openD(m === 'grin' ? 0.06 : 0.038, 0.026, m === 'grin');
      else { g.beginPath(); ell(g, 0.003, 0.01, 0.019, 0.025); g.fillStyle = '#6a1e2a'; g.fill(); inkS(g, L); }
      return;
    }
    g.beginPath();
    // FACES: RC mouths are SMALL (10-15 % HW = 50-75 mm) and asymmetric - one corner higher / off-centre
    if (m === 'line') brush(g, [-0.024, 0.005], [0.004, 0.008], [0.03, -0.005], 0.004, 0.0105, 0.005);
    else if (m === 'smile') brush(g, [-0.03, -0.002], [0.0, 0.024], [0.036, -0.016], 0.004, 0.0115, 0.005);
    else if (m === 'grin') openD(0.058, 0.065);
    else if (m === 'frown') brush(g, [-0.03, 0.01], [-0.004, -0.012], [0.028, 0.018], 0.005, 0.011, 0.004);
    else if (m === 'smirk') { brush(g, [-0.026, 0.008], [0.008, 0.014], [0.036, -0.012], 0.004, 0.0105, 0.006); g.beginPath(); g.moveTo(0.032, -0.02); g.quadraticCurveTo(0.043, -0.011, 0.038, -0.003); g.lineWidth = 0.0055; g.stroke(); }
    else if (m === 'o') { ell(g, 0.004, 0.008, 0.016, 0.021); g.fillStyle = '#6a1e2a'; g.fill(); inkS(g, L); }
    else if (m === 'wavy') { g.moveTo(-0.03, 0.006); for (let i = 1; i <= 5; i++) g.lineTo(-0.03 + i * 0.0125, (i % 2 ? -0.005 : 0.005) - i * 0.0015); g.lineWidth = 0.0075; g.stroke(); }
    else if (m === 'pant') { ell(g, 0, 0.012, 0.03, 0.026); g.fillStyle = '#6a1e2a'; g.fill(); g.save(); g.clip(); g.beginPath(); ell(g, 0, 0.034, 0.02, 0.014); g.fillStyle = '#e8737a'; g.fill(); g.restore(); g.beginPath(); ell(g, 0, 0.012, 0.03, 0.026); inkS(g, L); }
  });
}
/** per-character face accessories that move with the face: glasses, mustache, blush (anchor = head centre) */
export function accTex(who: Who): PartTex {
  const L = LOOKS[who];
  return mk(`acc2:${who}`, 0.44, 0.32, 0.22, 0.16, 1200, (g) => {
    g.fillStyle = 'rgba(232,110,100,.14)'; for (const s of [-1, 1]) { g.beginPath(); ell(g, s * 0.128, 0.058, 0.03, 0.018); g.fill(); }
    if (L.mustache) { const P = () => { g.moveTo(0, 0.045); g.bezierCurveTo(-0.02, 0.03, -0.065, 0.03, -0.07, 0.065); g.quadraticCurveTo(-0.035, 0.062, 0, 0.07); g.quadraticCurveTo(0.035, 0.062, 0.07, 0.065); g.bezierCurveTo(0.065, 0.03, 0.02, 0.03, 0, 0.045); g.closePath(); };
      g.beginPath(); P(); fillInk(g, L.hair === '#dedbe4' ? '#bfbac6' : L.hair, 0.007); }
    if (L.fangs) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.05 - 0.014, 0.098); g.lineTo(s * 0.05 + 0.014, 0.098); g.lineTo(s * 0.05 + s * 0.004, 0.142); g.closePath(); fillInk(g, '#fffaf0', 0.006); }
    if (L.glasses) { for (const s of [-1, 1]) { g.beginPath(); g.arc(s * EX, 0.006, 0.043, 0, 7); g.lineWidth = 0.0075; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); }
      g.beginPath(); g.moveTo(-EX + 0.043, 0.001); g.quadraticCurveTo(0, -0.011, EX - 0.043, 0.001); g.lineWidth = 0.0065; g.stroke(); }
  });
}
/** sapu (engine v4.2): the beard (anchor = head centre, drawn over the face and under the mouth): a mouth hole so the mouth reads */
export function beardTex(who: Who): PartTex | null {
  const L = LOOKS[who];
  if (L.topeng) return mk(`topeng:${who}`, 0.44, 0.4, 0.22, 0.12, 1200, (g) => {   // jendela: a burglar's eye mask with white eye holes, and stubble round the mouth
    let q = 7; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
    g.save(); g.beginPath(); ell(g, 0, 0.13, 0.15, 0.088); g.clip(); g.fillStyle = 'rgba(70,60,84,.17)'; g.beginPath(); g.rect(-0.2, 0.074, 0.4, 0.2); ell(g, 0, 0.112, 0.056, 0.028); g.fill('evenodd'); g.restore(); g.fillStyle = 'rgba(40,30,44,.8)'; for (let i = 0; i < 80; i++) { const a = rn() * Math.PI * 1.1 - 0.16, d = 0.62 + 0.38 * rn(), x = Math.cos(a) * 0.155 * d, y = 0.075 + Math.sin(a) * 0.135 * d; if (Math.hypot(x / 0.062, (y - 0.112) / 0.034) < 1 || y < 0.07) continue; g.beginPath(); g.arc(x, y, 0.0048, 0, 7); g.fill(); }
    const M = () => { g.moveTo(0, -0.036); g.quadraticCurveTo(0.09, -0.066, 0.15, -0.034); g.quadraticCurveTo(0.158, 0.03, 0.105, 0.05); g.quadraticCurveTo(0.04, 0.056, 0, 0.022); g.quadraticCurveTo(-0.04, 0.056, -0.105, 0.05); g.quadraticCurveTo(-0.158, 0.03, -0.15, -0.034); g.quadraticCurveTo(-0.09, -0.066, 0, -0.036); g.closePath(); };
    g.beginPath(); M(); fillInk(g, '#2a2434', 0.008); for (const e of [-1, 1]) { g.beginPath(); ell(g, e * EX, 0.004, 0.041, 0.034); g.fillStyle = '#ffffff'; g.fill(); }
  });
  if (!L.beard) return null;
  const long = L.beard === 'long', H = long ? 1.05 : 0.5;
  return mk(`beard:${who}`, 0.66, H, 0.33, 0.12, 1000, (g) => {
    const col = L.beardCol ?? L.hair, hi = /^#[c-f]/i.test(col) ? '#8f9fb6' : '#4a3a34';
    const P = () => {
      g.moveTo(-0.215, -0.05); g.bezierCurveTo(-0.245, 0.06, -0.25, 0.17, -0.2, 0.25);
      if (long) { g.bezierCurveTo(-0.2, 0.42, -0.17, 0.62, -0.1, 0.8); g.quadraticCurveTo(-0.06, 0.86, -0.03, 0.84); g.lineTo(0, 0.9); g.lineTo(0.03, 0.84);
        g.quadraticCurveTo(0.06, 0.86, 0.1, 0.8); g.bezierCurveTo(0.17, 0.62, 0.2, 0.42, 0.2, 0.25); }
      else { g.quadraticCurveTo(-0.16, 0.33, -0.09, 0.35); g.lineTo(-0.05, 0.38); g.lineTo(0, 0.36); g.lineTo(0.05, 0.38); g.lineTo(0.09, 0.35); g.quadraticCurveTo(0.16, 0.33, 0.2, 0.25); }
      g.bezierCurveTo(0.25, 0.17, 0.245, 0.06, 0.215, -0.05);
      g.bezierCurveTo(0.2, 0.0, 0.18, 0.04, 0.15, 0.05); g.bezierCurveTo(0.09, 0.06, 0.06, 0.04, 0.0, 0.05); g.bezierCurveTo(-0.06, 0.04, -0.09, 0.06, -0.15, 0.05);
      g.bezierCurveTo(-0.18, 0.04, -0.2, 0.0, -0.215, -0.05); g.closePath();
      g.moveTo(0.07, 0.112); g.ellipse(0, 0.112, 0.07, 0.042, 0, 0, Math.PI * 2, true); };
    g.beginPath(); P(); g.fillStyle = col; g.fill('evenodd'); g.lineWidth = OUT; g.strokeStyle = INK; g.stroke();
    // strands
    g.strokeStyle = hi; g.lineWidth = 0.008;
    const n = long ? 9 : 7;
    for (let i = 0; i < n; i++) { const x = -0.16 + (0.32 * i) / (n - 1), y0 = 0.17 + Math.abs(x) * 0.2, y1 = long ? 0.45 + 0.3 * (1 - Math.abs(x) / 0.2) : 0.28 - Math.abs(x) * 0.15;
      if (Math.abs(x) < 0.07 && !long) continue;
      g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 0.02 * Math.sin(i * 1.7), (y0 + y1) / 2, x * 0.9, y1); g.stroke(); }
    for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 0.2, 0.0); g.quadraticCurveTo(sx * 0.215, 0.1, sx * 0.17, 0.2); g.stroke(); }
  });
}
// ---------- props ----------
/** wicker basket hanging from the hand (anchor = top of the handle) */
export function basketTex(): PartTex {
  return mk('basket', 0.4, 0.36, 0.2, 0.03, 900, (g) => {
    g.beginPath(); g.arc(0, 0.13, 0.12, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 0.026; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.012; g.strokeStyle = '#a8703a'; g.stroke();
    for (const [x, y, r, c] of [[-0.07, 0.115, 0.045, '#e8483a'], [0.05, 0.1, 0.05, '#f2b234'], [-0.01, 0.1, 0.04, '#7aa04a'], [0.1, 0.12, 0.035, '#d0532f']] as [number, number, number, string][]) { g.beginPath(); g.arc(x, y, r, 0, 7); fillInk(g, c, 0.008); }
    g.beginPath(); g.moveTo(-0.07, 0.07); g.lineTo(-0.06, 0.045); g.lineWidth = 0.008; g.strokeStyle = INK; g.stroke();
    const P = () => { g.moveTo(-0.16, 0.13); g.lineTo(0.16, 0.13); g.lineTo(0.13, 0.3); g.quadraticCurveTo(0, 0.315, -0.13, 0.3); g.closePath(); };
    g.beginPath(); P(); g.fillStyle = '#c8914a'; g.fill();
    g.save(); g.beginPath(); P(); g.clip(); g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,.45)';
    for (let y = 0.15; y < 0.31; y += 0.03) { g.beginPath(); for (let x = -0.16; x <= 0.16; x += 0.02) g.lineTo(x, y + Math.sin(x * 160) * 0.006); g.stroke(); }
    for (let x = -0.15; x < 0.16; x += 0.04) { g.beginPath(); g.moveTo(x, 0.13); g.lineTo(x * 0.85, 0.31); g.stroke(); } g.restore();
    celBand(g, P, 0.03, -0.01);
    g.beginPath(); P(); inkS(g, 0.01);
    g.beginPath(); g.rect(-0.17, 0.12, 0.34, 0.03); fillInk(g, '#a8703a', 0.008);
  });
}
/** bintit (engine v3.6): a swollen red bump on the upper lid of the character's right eye (image left); k = size 0..1 */
/** pesan (engine v6.4): one eye swollen shut by a bee sting, as big as a guava (s = -1 image left, 1 image right); covers the whole eye; anchor = its centre. Comic: a shiny pink bump, a thin slit, two lashes, a sting dot */
export function bengkakTex(s: -1 | 1): PartTex { return mk(`bengkak:${s}`, 0.27, 0.25, 0.135, 0.125, 1500, (g) => { rawInk++; g.save(); g.scale(s, 1); const C = () => { g.moveTo(0.1, 0.0); g.bezierCurveTo(0.104, 0.062, 0.05, 0.09, 0, 0.088); g.bezierCurveTo(-0.058, 0.09, -0.102, 0.056, -0.1, -0.004); g.bezierCurveTo(-0.1, -0.068, -0.05, -0.098, 0.004, -0.096); g.bezierCurveTo(0.06, -0.096, 0.1, -0.06, 0.1, 0.0); g.closePath(); };
  g.beginPath(); C(); g.lineWidth = 0.022; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ff9a8e'; g.fill(); g.save(); g.beginPath(); C(); g.clip(); g.beginPath(); ell(g, 0.0, 0.088, 0.12, 0.06); g.fillStyle = '#f2646c'; g.fill(); g.beginPath(); ell(g, 0.03, -0.045, 0.05, 0.036); g.fillStyle = 'rgba(244,84,92,.55)'; g.fill(); g.restore();
  g.beginPath(); g.moveTo(-0.076, 0.012); g.quadraticCurveTo(0, 0.056, 0.076, 0.01); g.lineWidth = 0.013; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); for (const [x, y, a, b] of [[-0.05, 0.03, -0.062, 0.05], [0.0, 0.036, 0.0, 0.058], [0.05, 0.028, 0.064, 0.047]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.lineWidth = 0.009; g.stroke(); }
  g.beginPath(); ell(g, -0.042, -0.052, 0.026, 0.014); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); g.beginPath(); g.arc(0.03, -0.045, 0.011, 0, 7); g.fillStyle = '#c01a2a'; g.fill(); g.restore(); rawInk--; }); }
/** pesan (engine v6.4): a red motorbike helmet with a white stripe, anchor = head centre, in head units; visor 0 = pushed up, 1 = down over the eyes */
export function helmTex(visor: 0 | 1): PartTex { return mk(`acc:helm${visor}`, 0.84, 0.84, 0.42, 0.47, 1000, (g) => { const S = () => { g.moveTo(-0.312, 0.13); g.bezierCurveTo(-0.37, -0.2, -0.22, -0.35, 0, -0.35); g.bezierCurveTo(0.22, -0.35, 0.37, -0.2, 0.312, 0.13); g.quadraticCurveTo(0.27, 0.19, 0.222, 0.14); g.bezierCurveTo(0.255, 0.0, 0.2, -0.105, 0, -0.11); g.bezierCurveTo(-0.2, -0.105, -0.255, 0.0, -0.222, 0.14); g.quadraticCurveTo(-0.27, 0.19, -0.312, 0.13); g.closePath(); };
  inkUnder(g, S, 0.8); g.beginPath(); S(); g.fillStyle = '#f0262e'; g.fill(); celBand(g, S, 0.05, 0.02, '#d8a8b0'); g.save(); g.beginPath(); S(); g.clip(); g.beginPath(); g.moveTo(-0.05, -0.4); g.lineTo(-0.062, 0); g.lineTo(0.062, 0); g.lineTo(0.05, -0.4); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.beginPath(); ell(g, -0.18, -0.2, 0.026, 0.07); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); g.restore(); g.beginPath(); S(); inkS(g, 0.014);
  const V = () => { if (visor) { g.moveTo(-0.262, -0.085); g.quadraticCurveTo(0, -0.165, 0.262, -0.085); g.quadraticCurveTo(0.28, 0.0, 0.236, 0.062); g.quadraticCurveTo(0, 0.105, -0.236, 0.062); g.quadraticCurveTo(-0.28, 0.0, -0.262, -0.085); } else { g.moveTo(-0.275, -0.1); g.quadraticCurveTo(0, -0.36, 0.275, -0.1); g.quadraticCurveTo(0.265, -0.045, 0.24, -0.05); g.quadraticCurveTo(0, -0.205, -0.24, -0.05); g.quadraticCurveTo(-0.265, -0.045, -0.275, -0.1); } g.closePath(); };
  g.beginPath(); V(); g.fillStyle = visor ? 'rgba(96,206,255,.42)' : 'rgba(110,212,255,.9)'; g.fill(); if (visor) { g.save(); g.beginPath(); V(); g.clip(); g.beginPath(); g.moveTo(0.1, -0.2); g.lineTo(0.17, -0.2); g.lineTo(0.09, 0.14); g.lineTo(0.02, 0.14); g.closePath(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); g.restore(); } g.beginPath(); V(); inkS(g, 0.013); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 0.272, -0.052, 0.024, 0, 7); fillInk(g, '#ffd23a', 0.01); }
  g.beginPath(); g.moveTo(-0.25, 0.16); g.quadraticCurveTo(-0.16, 0.285, 0, 0.292); g.quadraticCurveTo(0.16, 0.285, 0.25, 0.16); g.lineWidth = 0.018; g.strokeStyle = INK; g.stroke(); }); }
/** pesan (engine v6.4): a paper megaphone in front of the mouth, anchor = its narrow end, opening toward +x */
export function corongTex(): PartTex { return mk('acc:corong', 0.5, 0.42, 0.04, 0.21, 1100, (g) => { const P = () => { g.moveTo(0, -0.03); g.lineTo(0.36, -0.15); g.quadraticCurveTo(0.42, 0, 0.36, 0.15); g.lineTo(0, 0.03); g.closePath(); }; inkUnder(g, P, 0.8); g.beginPath(); P(); g.fillStyle = '#ffd23a'; g.fill(); g.save(); g.beginPath(); P(); g.clip(); g.fillStyle = '#ff7a2e'; g.fillRect(0.12, -0.2, 0.05, 0.4); g.fillRect(0.24, -0.2, 0.05, 0.4); g.restore(); g.beginPath(); P(); inkS(g, 0.013); g.beginPath(); ell(g, 0.36, 0, 0.045, 0.15); fillInk(g, '#8a3a1a', 0.012); }); }
/** the guava on 1 x 1 around its centre, r = radius; a ripe yellow one with its calyx and a leaf */
export function jambuDraw(g: G, r: number, daun = true) { rawInk++; g.lineJoin = 'round'; const P = () => { g.moveTo(0, -r * 0.98); g.bezierCurveTo(r * 0.6, -r * 1.0, r * 1.0, -r * 0.3, r * 0.96, r * 0.22); g.bezierCurveTo(r * 0.9, r * 0.8, r * 0.4, r * 1.02, 0, r * 1.0); g.bezierCurveTo(-r * 0.4, r * 1.02, -r * 0.9, r * 0.8, -r * 0.96, r * 0.22); g.bezierCurveTo(-r * 1.0, -r * 0.3, -r * 0.6, -r * 1.0, 0, -r * 0.98); g.closePath(); };
  if (daun) { g.beginPath(); g.moveTo(0, -r * 0.95); g.quadraticCurveTo(r * 0.5, -r * 1.9, r * 1.35, -r * 1.35); g.quadraticCurveTo(r * 0.8, -r * 0.75, 0, -r * 0.95); g.closePath(); fillInk(g, '#3fb04a', r * 0.13); g.beginPath(); g.moveTo(0, -r * 0.9); g.lineTo(-r * 0.12, -r * 1.35); g.lineWidth = r * 0.2; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); P(); g.lineWidth = r * 0.26; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ffe03a'; g.fill(); g.save(); g.beginPath(); P(); g.clip(); g.beginPath(); ell(g, r * 0.3, r * 0.75, r * 1.1, r * 0.55); g.fillStyle = '#b8d83a'; g.fill(); g.beginPath(); ell(g, -r * 0.42, -r * 0.35, r * 0.2, r * 0.32); g.fillStyle = 'rgba(255,255,255,.85)'; g.fill(); g.restore(); g.beginPath(); for (const a of [-0.6, 0, 0.6]) { g.moveTo(0, r * 0.84); g.lineTo(Math.sin(a) * r * 0.26, r * (0.84 + 0.16 * Math.cos(a))); } g.lineWidth = r * 0.1; g.strokeStyle = INK; g.stroke(); rawInk--; }
/** mangga (engine v6.6): a big mango around its centre, r = half height: the bean outline with its little beak, stem and a leaf; mentah = green, matang = golden with a red cheek, gigit = green with a bite taken out of the top */
export function manggaDraw(g: G, r: number, kind: 'mentah' | 'matang' | 'gigit', daun = true) { rawInk++; g.lineJoin = 'round'; g.lineCap = 'round'; const M = kind === 'matang', P = () => { g.moveTo(-r * 0.1, -r * 0.98); g.bezierCurveTo(r * 0.55, -r * 1.12, r * 0.95, -r * 0.55, r * 0.86, r * 0.02); g.bezierCurveTo(r * 0.8, r * 0.5, r * 0.45, r * 0.95, -r * 0.02, r * 1.0); g.bezierCurveTo(-r * 0.3, r * 1.03, -r * 0.52, r * 0.9, -r * 0.6, r * 0.66); g.bezierCurveTo(-r * 0.98, r * 0.25, -r * 0.86, -r * 0.86, -r * 0.1, -r * 0.98); g.closePath(); };
  if (kind !== 'gigit') { g.beginPath(); g.moveTo(-r * 0.02, -r * 0.92); g.lineTo(r * 0.02, -r * 1.36); g.lineWidth = r * 0.27; g.strokeStyle = INK; g.stroke(); g.lineWidth = r * 0.12; g.strokeStyle = '#9a6a3a'; g.stroke(); if (daun) { g.beginPath(); g.moveTo(r * 0.02, -r * 1.12); g.quadraticCurveTo(r * 0.55, -r * 1.75, r * 1.4, -r * 1.2); g.quadraticCurveTo(r * 0.75, -r * 0.85, r * 0.02, -r * 1.12); g.closePath(); fillInk(g, '#2f9a44', r * 0.12); } }
  g.beginPath(); P(); g.lineWidth = r * 0.24; g.strokeStyle = INK; g.stroke(); g.fillStyle = M ? '#ffc21e' : '#8fe03a'; g.fill(); g.save(); g.beginPath(); P(); g.clip(); g.beginPath(); ell(g, r * 0.5, r * 0.62, r * 0.9, r * 0.75); g.fillStyle = M ? '#ff9a1a' : '#5fc02e'; g.fill(); if (M) { g.beginPath(); ell(g, r * 0.62, -r * 0.62, r * 0.75, r * 0.6); g.fillStyle = '#ff5a2a'; g.fill(); }
  g.beginPath(); ell(g, -r * 0.4, -r * 0.3, r * 0.17, r * 0.36); g.fillStyle = 'rgba(255,255,255,.8)'; g.fill(); g.restore();
  if (kind === 'gigit') { const Q = () => { g.moveTo(-r * 1.1, -r * 1.3); g.lineTo(-r * 0.78, -r * 0.3); g.quadraticCurveTo(-r * 0.62, -r * 0.02, -r * 0.4, -r * 0.24); g.quadraticCurveTo(-r * 0.2, r * 0.12, r * 0.06, -r * 0.16); g.quadraticCurveTo(r * 0.34, r * 0.08, r * 0.5, -r * 0.26); g.quadraticCurveTo(r * 0.76, -r * 0.06, r * 0.98, -r * 0.4); g.lineTo(r * 1.3, -r * 1.3); g.closePath(); }; g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); Q(); g.fill(); g.restore(); g.save(); g.beginPath(); P(); g.clip(); g.beginPath(); g.moveTo(-r * 0.86, -r * 0.42); g.quadraticCurveTo(-r * 0.62, -r * 0.02, -r * 0.4, -r * 0.24); g.quadraticCurveTo(-r * 0.2, r * 0.12, r * 0.06, -r * 0.16); g.quadraticCurveTo(r * 0.34, r * 0.08, r * 0.5, -r * 0.26); g.quadraticCurveTo(r * 0.76, -r * 0.06, r * 1.0, -r * 0.42); g.lineWidth = r * 0.5; g.strokeStyle = '#f8ffd0'; g.stroke(); g.lineWidth = r * 0.12; g.strokeStyle = INK; g.stroke(); g.restore(); }
  rawInk--; }
export function styeTex(k: number): PartTex {
  const q = Math.max(1, Math.min(4, Math.round(k * 4)));
  return mk(`stye:${q}`, 0.14, 0.1, 0.07, 0.055, 1300, (g) => {
    const rx = 0.022 + 0.008 * q, ry = 0.01 + 0.0045 * q;   // a puffy red upper lid, the bintil a bead on its rim
    g.beginPath(); ell(g, 0, 0, rx, ry); fillInk(g, '#e8705a', 0.006);
    g.beginPath(); g.arc(0.012, ry * 0.6, 0.006 + 0.0025 * q, 0, 7); fillInk(g, '#d8302a', 0.004);
    g.beginPath(); ell(g, -0.008, -ry * 0.3, rx * 0.45, ry * 0.35); g.fillStyle = 'rgba(255,210,190,.7)'; g.fill();
  });
}
export function sweatTex(): PartTex {
  return mk('sweat', 0.07, 0.1, 0.035, 0.02, 900, (g) => {
    g.beginPath(); g.moveTo(0, -0.008); g.quadraticCurveTo(0.03, 0.035, 0.018, 0.055); g.quadraticCurveTo(0, 0.07, -0.018, 0.055); g.quadraticCurveTo(-0.03, 0.035, 0, -0.008); g.closePath(); fillInk(g, '#9fd8f0', 0.007);
    g.beginPath(); ell(g, -0.007, 0.042, 0.005, 0.009); g.fillStyle = '#fff'; g.fill();
  });
}
// ---------- gerhana hand props (engine v3.1): anchor = the grip point; the body of the prop extends toward +x (inward for the left hand) ----------
/** tangga (engine v6.1): a boiled corn cob lying along x, its grip (stalk end) at 0,0, the tip at x -0.3; gigit = a bite eaten out of the middle */
export function jagungDraw(g: G, gigit = false) { g.lineJoin = 'round'; g.lineCap = 'round';
  for (const [a, l] of [[0.28, 0.075], [-0.3, 0.07], [0, 0.085]] as [number, number][]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(-0.02, -0.018); g.quadraticCurveTo(l * 0.7, -0.024, l, 0); g.quadraticCurveTo(l * 0.7, 0.024, -0.02, 0.018); g.closePath(); g.fillStyle = a ? '#7cc04a' : '#a4dc62'; g.fill(); g.lineWidth = 0.007; g.strokeStyle = INK; g.stroke(); g.restore(); }
  const P = () => { g.beginPath(); g.moveTo(0.005, -0.036); g.quadraticCurveTo(-0.12, -0.056, -0.22, -0.045); g.quadraticCurveTo(-0.305, -0.03, -0.305, 0); g.quadraticCurveTo(-0.305, 0.03, -0.22, 0.045); g.quadraticCurveTo(-0.12, 0.056, 0.005, 0.036); g.closePath(); };
  P(); g.lineWidth = 0.02; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ffcf1f'; g.fill(); g.save(); P(); g.clip();
  for (let r = 0; r < 5; r++) for (let i = 0; i < 15; i++) { const x = -0.3 + i * 0.0212 + (r % 2) * 0.0105, y = -0.04 + r * 0.02; g.beginPath(); g.ellipse(x, y, 0.0094, 0.0088, 0, 0, 7); g.fillStyle = (i * 3 + r) % 4 ? '#ffe35a' : '#fff09a'; g.fill(); g.lineWidth = 0.0032; g.strokeStyle = '#d8890e'; g.stroke(); }
  if (gigit) { g.beginPath(); for (let i = 0; i < 5; i++) g.ellipse(-0.215 + i * 0.029, -0.044, 0.021, 0.034, 0, 0, 7); g.fillStyle = '#fff2c8'; g.fill(); g.lineWidth = 0.005; g.strokeStyle = '#d89a3a'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-0.205 + i * 0.029, -0.036); g.lineTo(-0.202 + i * 0.029, -0.02); g.stroke(); } }
  g.restore(); }
export const UPRIGHT_PROPS = new Set(['mangga', 'manggaG', 'manggaM', 'jambu', 'lapbasah', 'jagung', 'jagungG', 'jagungD', 'jaring', 'jaringT', 'pisangK', 'pisangG', 'pisangH', 'pisangI', 'topiT', 'piringP', 'kepalnasi', 'piringnasi3', 'piringnasi2', 'piringnasi1', 'piringnasi0', 'emberG', 'emberK', 'karung', 'karungK', 'pgoreng', 'bolaB', 'suapnasi', 'bola', 'tas', 'tongkat', 'panci', 'wajan', 'tutup', 'ember', 'kaleng', 'kalengBuka', 'kendi', 'kerupuk', 'senter', 'piring', 'obor', 'rambutan', 'kacang', 'rujak', 'buku', 'kertas', 'nilai100', 'nampan', 'bantal', 'sirih', 'bedak', 'kaosnyi', 'sabun', 'cangkul', 'jari', 'sapu', 'bunga', 'semangka', 'kulit', 'sapuijuk', 'sapuijukR', 'sampo', 'baskom', 'gayung', 'ijuk', 'sisir', 'kalender', 'gayungT', 'bibit', 'esteh', 'ikanasin', 'piala',
  'payung0', 'payung1', 'payung2', 'payung3', 'payungB1', 'payungB2', 'payungT', 'payungX0', 'payungX1', 'payungX2', 'payungX3', 'bayiG', 'bayiGN0', 'bayiGN1', 'bayiGS', 'payungL',
  'ceker', 'tulangceker', 'mangkukceker', 'bukuCakar', 'bukuRapi', 'bukuSampul', 'bukuPolos', 'sendoksayur', 'kukusanD', 'kukusanI', 'kukusanK', 'kukusanDB', 'centong', 'spons', 'bajuB', 'senterB', 'sisirA']);   // kukusan (engine v4.9)   // payung (engine v4.8)

// ---------- payung (engine v4.8) ----------
const PAY_R = '#e8302a', PAY_D = '#b81c22', TIRAI_C = '#3a9ad0', TIRAI_D = '#2a78aa';
function payungDraw(g: G, name: string) {
  const long = name === 'payungL'; if (long) name = 'payung0';
  const open = /^payung[0-3X]/.test(name), ph = open ? +name.slice(-1) / 4 * (Math.PI / 4) : 0, drape = name.startsWith('payungX');
  g.save(); g.rotate(0.3);   // the shaft leans in over the head (mirrored for the right hand)
  // J handle under the grip, the shaft
  g.beginPath(); g.moveTo(0, -0.02); g.lineTo(0, 0.07); g.quadraticCurveTo(0, 0.13, -0.05, 0.13); g.quadraticCurveTo(-0.1, 0.13, -0.1, 0.08); g.lineWidth = 0.034; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.02; g.strokeStyle = '#6a3a22'; g.stroke();
  const top = name === 'payungT' ? -0.95 : -0.9;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, top + 0.02 - (long ? 0.5 : 0)); g.lineWidth = 0.026; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.012; g.strokeStyle = '#c9ccd2'; g.stroke();
  if (name === 'payungT') {   // furled: a slim red spindle, a strap, the pointed tip
    const P = () => { g.moveTo(0, -0.2); g.quadraticCurveTo(0.075, -0.32, 0.045, -0.62); g.lineTo(0.008, -0.9); g.lineTo(-0.008, -0.9); g.lineTo(-0.045, -0.62); g.quadraticCurveTo(-0.075, -0.32, 0, -0.2); g.closePath(); };
    g.beginPath(); P(); fillInk(g, PAY_R, 0.016); celBand(g, P, 0.03, 0, '#c8b0c0'); g.beginPath(); P(); inkS(g, 0.016);
    g.beginPath(); g.moveTo(-0.06, -0.42); g.lineTo(0.06, -0.45); g.lineWidth = 0.022; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.012; g.strokeStyle = PAY_D; g.stroke();
    g.beginPath(); g.moveTo(-0.012, -0.9); g.lineTo(0, -1.0); g.lineTo(0.012, -0.9); g.closePath(); fillInk(g, '#f2c230', 0.008);
    g.restore(); return;
  }
  if (long) g.translate(0, -0.5);
  const rx = name === 'payungB1' ? 0.2 : name === 'payungB2' ? 0.42 : 0.62, rimY = name === 'payungB1' ? -0.66 : name === 'payungB2' ? -0.6 : -0.55, apexY = -0.9, ry = name === 'payungB1' ? 0.03 : 0.075;
  const dome = () => { g.moveTo(-rx, rimY); g.bezierCurveTo(-rx * 0.95, rimY - 0.26, -rx * 0.42, apexY, 0, apexY); g.bezierCurveTo(rx * 0.42, apexY, rx * 0.95, rimY - 0.26, rx, rimY); g.quadraticCurveTo(0, rimY + ry * 2.2, -rx, rimY); g.closePath(); };
  // the underside (dark) peeking below the rim, then the dome
  g.beginPath(); g.ellipse(0, rimY + 0.004, rx, ry, 0, 0, Math.PI * 2); fillInk(g, '#7a1418', 0.014);
  g.beginPath(); dome(); fillInk(g, PAY_R, 0.016);
  // panels between the ribs that face us (alternate shades), the ribs, the pointed rib tips
  const N = 8, tip = (a: number): [number, number] => [rx * Math.cos(a), rimY + ry * Math.sin(a)];
  const rib = (a: number) => { const [x, y] = tip(a); g.moveTo(0, apexY); g.quadraticCurveTo(x * 0.98, (apexY + rimY) / 2 - 0.2 * (1 - Math.abs(Math.cos(a)) * 0.3), x, y); };
  g.save(); g.beginPath(); dome(); g.clip();
  for (let i = 0; i < N; i++) {
    const a0 = ph + i * 2 * Math.PI / N, a1 = a0 + 2 * Math.PI / N; if (Math.sin((a0 + a1) / 2) < -0.05) continue;
    if (i % 2) continue;
    const [x0, y0] = tip(a0), [x1, y1] = tip(a1);
    g.beginPath(); g.moveTo(0, apexY); g.quadraticCurveTo(x0 * 0.98, (apexY + rimY) / 2 - 0.2, x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + ry * 0.9, x1, y1);
    g.quadraticCurveTo(x1 * 0.98, (apexY + rimY) / 2 - 0.2, 0, apexY); g.closePath(); g.fillStyle = PAY_D; g.fill();
  }
  celBand(g, dome, 0.08, 0.03, '#d8b8c8');
  g.restore();
  for (let i = 0; i < N; i++) { const a = ph + i * 2 * Math.PI / N; if (Math.sin(a) < -0.15) continue;
    g.beginPath(); rib(a); g.lineWidth = 0.011; g.strokeStyle = 'rgba(36,23,38,.75)'; g.stroke(); }
  g.beginPath(); dome(); inkS(g, 0.016);
  if (rx > 0.5) for (let i = 0; i < N; i++) { const a = ph + i * 2 * Math.PI / N; if (Math.sin(a) < -0.2) continue; const [x, y] = tip(a);
    g.beginPath(); g.moveTo(x - 0.012, y); g.lineTo(x + Math.cos(a) * 0.03, y + 0.03); g.lineTo(x + 0.012, y); g.closePath(); fillInk(g, '#e8e8ee', 0.006); }
  g.beginPath(); g.ellipse(-rx * 0.35, apexY + 0.1, rx * 0.16, 0.035, -0.5, 0, 7); g.fillStyle = 'rgba(255,255,255,.45)'; g.fill();
  // the pointed top (ujungnya runcing)
  g.beginPath(); g.moveTo(-0.018, apexY + 0.005); g.lineTo(0, apexY - 0.11); g.lineTo(0.018, apexY + 0.005); g.closePath(); fillInk(g, '#f2c230', 0.01);
  if (drape) {   // the blue curtain hooked on the umbrella: hangs over the left half and down below the rim, a few rings still on its top
    const C = () => { g.moveTo(-rx * 0.15, apexY + 0.02); g.quadraticCurveTo(-rx * 0.7, apexY + 0.06, -rx * 1.02, rimY + 0.02); g.lineTo(-rx * 1.08, rimY + 0.36);
      g.quadraticCurveTo(-rx * 0.92, rimY + 0.3, -rx * 0.8, rimY + 0.38); g.quadraticCurveTo(-rx * 0.66, rimY + 0.3, -rx * 0.52, rimY + 0.4); g.quadraticCurveTo(-rx * 0.4, rimY + 0.22, -rx * 0.3, rimY + 0.12);
      g.quadraticCurveTo(-rx * 0.12, rimY - 0.02, 0.06, rimY - 0.1); g.quadraticCurveTo(0.02, apexY + 0.12, -rx * 0.15, apexY + 0.02); g.closePath(); };
    g.beginPath(); C(); fillInk(g, TIRAI_C, 0.016); celBand(g, C, 0.05, 0.02, '#b8c0e0');
    g.save(); g.beginPath(); C(); g.clip(); g.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 9; i++) { const x = -rx * 1.0 + (i % 3) * rx * 0.33 + (Math.floor(i / 3) % 2) * 0.08, y = apexY + 0.15 + Math.floor(i / 3) * 0.17; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * 0.017, y + Math.sin(a) * 0.017, 0.012, 0.012, 0, 0, 7); g.fill(); } }
    g.restore();
    for (const [x, y] of [[-rx * 0.5, rimY + 0.14], [-rx * 0.85, rimY + 0.2], [-rx * 0.66, rimY + 0.24]]) { g.beginPath(); g.moveTo(x, y - 0.12); g.lineTo(x + 0.01, y + 0.05); g.lineWidth = 0.008; g.strokeStyle = TIRAI_D; g.stroke(); }
    g.beginPath(); C(); inkS(g, 0.016);
    for (const x of [-rx * 0.6, -rx * 0.35]) { g.beginPath(); g.arc(x, apexY + 0.1 + (x + rx) * 0.05, 0.025, 0, 7); g.lineWidth = 0.008; g.strokeStyle = '#c9ccd2'; g.stroke(); }
  }
  g.restore();
}
// ---------- the baby in Ibu's arms (engine v4.8): swaddled in a yellow dotted cloth, lying across her chest, head up toward her left ----------
function bayiDraw(g: G, name: string) {
  const S = () => { g.moveTo(-0.04, 0.02); g.quadraticCurveTo(-0.07, -0.06, 0.02, -0.11); g.lineTo(0.3, -0.21); g.quadraticCurveTo(0.38, -0.2, 0.36, -0.1); g.lineTo(0.08, 0.06); g.quadraticCurveTo(-0.02, 0.09, -0.04, 0.02); g.closePath(); };
  g.beginPath(); S(); fillInk(g, '#f6d85a', 0.012); celBand(g, S, 0.02, 0.03, '#e0c8a0');
  g.save(); g.beginPath(); S(); g.clip(); g.fillStyle = '#ffffff'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(-0.03 + (i % 5) * 0.08 + Math.floor(i / 5) * 0.03, 0.03 - Math.floor(i / 5) * 0.08 - (i % 5) * 0.03, 0.012, 0, 7); g.fill(); } g.restore();
  g.beginPath(); S(); inkS(g, 0.012);
  // the head (a knit cap), the face
  const hx = 0.37, hy = -0.19, crying = name.startsWith('bayiGN'), alt = name === 'bayiGN1';
  g.beginPath(); g.arc(hx, hy, 0.088, 0, 7); fillInk(g, '#e6b38a', 0.012);
  g.beginPath(); g.arc(hx - 0.005, hy - 0.02, 0.09, Math.PI * 1.08, Math.PI * 1.98); g.closePath(); fillInk(g, '#f2a0b8', 0.01);
  g.beginPath(); g.arc(hx - 0.004, hy - 0.112, 0.022, 0, 7); fillInk(g, '#f2a0b8', 0.008);
  g.lineWidth = 0.009; g.strokeStyle = INK;
  if (crying) {   // eyes squeezed shut (> <), mouth wide open, tears, a wobble
    for (const s of [-1, 1]) { const ex = hx + s * 0.032; g.beginPath(); g.moveTo(ex - s * 0.014, hy - 0.015); g.lineTo(ex + s * 0.008, hy - 0.002); g.lineTo(ex - s * 0.014, hy + 0.01); g.stroke(); }
    g.beginPath(); g.ellipse(hx, hy + 0.045, 0.026, alt ? 0.028 : 0.022, 0, 0, 7); fillInk(g, '#c8302a', 0.008);
    g.fillStyle = '#7fd0f4'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(hx + s * 0.05, hy + 0.02 + (alt ? 0.012 : 0), 0.008, 0.016, 0, 0, 7); g.fill(); }
    g.lineWidth = 0.008; for (const [dx, dy, a] of [[0.1, -0.05, -0.4], [0.115, 0.0, 0], [0.1, 0.05, 0.4]]) { g.beginPath(); g.moveTo(hx + dx, hy + dy); g.lineTo(hx + dx + Math.cos(a) * 0.035, hy + dy + Math.sin(a) * 0.035); g.stroke(); }
  } else {
    for (const s of [-1, 1]) { g.beginPath(); g.arc(hx + s * 0.032, hy - 0.004, 0.013, 0.2, Math.PI - 0.2); g.stroke(); }   // closed eyes / happy arcs
    g.beginPath(); if (name === 'bayiGS') g.arc(hx, hy + 0.03, 0.018, 0.2, Math.PI - 0.2); else g.ellipse(hx, hy + 0.038, 0.008, 0.005, 0, 0, 7); g.stroke();
    g.fillStyle = 'rgba(240,120,120,.45)'; for (const s of [-1, 1]) { g.beginPath(); g.arc(hx + s * 0.052, hy + 0.022, 0.014, 0, 7); g.fill(); }
  }
}

// ---------- kukusan (engine v4.9): the cone-shaped woven bamboo rice steamer ----------
/** the cone drawn point UP, rim centre at the origin; w = half width of the rim, h = height (m). Woven diagonal strips, a thick split-bamboo rim tied with rattan */
export function kukusanDraw(g: G, w: number, h: number, lw = 0.013) {
  const dip = w * 0.13, C = () => { g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.44, -h * 0.6, -w * 0.05, -h * 0.985); g.quadraticCurveTo(0, -h * 1.02, w * 0.05, -h * 0.985); g.quadraticCurveTo(w * 0.44, -h * 0.6, w, 0); g.quadraticCurveTo(0, dip * 2, -w, 0); g.closePath(); };
  inkUnder(g, C, 0.8); g.beginPath(); C(); g.fillStyle = '#e6bd6a'; g.fill();
  g.save(); g.beginPath(); C(); g.clip();
  // the weave: two families of strips running up the cone to the point, crossing each other (a lattice of darker and lighter diamonds)
  const N = 9, M = 7;
  for (let j = 0; j < M; j++) { const v0 = 1 - Math.pow(1 - j / M, 1.0), v1 = 1 - Math.pow(1 - (j + 1) / M, 1.0);
    for (let i = -N; i < N; i++) { if ((i + j) % 2) continue; const X = (u: number, v: number) => u * w * (1 - v) * 1.02, Y = (u: number, v: number) => -h * v + dip * (1 - u * u) * (1 - v);
      const a = i / N, b = (i + 1) / N; g.beginPath(); g.moveTo(X(a, v0), Y(a, v0)); g.lineTo(X(b, v0), Y(b, v0)); g.lineTo(X(b, v1), Y(b, v1)); g.lineTo(X(a, v1), Y(a, v1)); g.closePath(); g.fillStyle = 'rgba(170,108,36,.5)'; g.fill(); } }
  g.lineWidth = w * 0.014; g.strokeStyle = 'rgba(110,64,20,.55)';
  for (let i = -N; i <= N; i++) { const a = i / N; g.beginPath(); g.moveTo(a * w * 1.02, dip * (1 - a * a)); g.lineTo(0, -h); g.stroke(); }
  for (let j = 1; j < M; j++) { const v = j / M; g.beginPath(); g.moveTo(-w * (1 - v), -h * v); g.quadraticCurveTo(0, -h * v + dip * 1.7 * (1 - v), w * (1 - v), -h * v); g.stroke(); }
  g.fillStyle = 'rgba(255,240,200,.28)'; g.beginPath(); g.moveTo(w * 0.2, 0); g.lineTo(w * 0.02, -h); g.lineTo(w * 0.62, 0); g.closePath(); g.fill();   // the lit side
  g.restore(); celBand(g, C, w * 0.13, 0, '#c9a070');
  g.beginPath(); C(); inkS(g, lw);
  // the rim: a split-bamboo hoop with rattan ties
  const R = () => { g.moveTo(-w * 1.03, -h * 0.035); g.quadraticCurveTo(0, dip * 2 - h * 0.05, w * 1.03, -h * 0.035); g.lineTo(w * 1.03, h * 0.045); g.quadraticCurveTo(0, dip * 2 + h * 0.06, -w * 1.03, h * 0.045); g.closePath(); };
  g.beginPath(); R(); fillInk(g, '#c88a3a', lw * 0.85);
  for (const u of [-0.82, -0.5, -0.17, 0.17, 0.5, 0.82]) { const y = dip * (1 - u * u); g.beginPath(); g.moveTo(u * w - w * 0.03, y - h * 0.045); g.lineTo(u * w + w * 0.03, y + h * 0.05); g.lineWidth = w * 0.05; g.strokeStyle = '#7a4a1e'; g.stroke(); }
}
/** oyen (engine v6.3): an empty plastic basin worn upside down as a helmet, rim centre at the origin */
export function baskomKepTex(): PartTex { return mk('acc:baskomkep', 1.0, 0.6, 0.5, 0.46, 900, (g) => { const w = 0.4, h = 0.33, C = () => { g.moveTo(-w, 0); g.lineTo(-w * 0.72, -h * 0.9); g.quadraticCurveTo(-w * 0.68, -h, -w * 0.55, -h); g.lineTo(w * 0.55, -h); g.quadraticCurveTo(w * 0.68, -h, w * 0.72, -h * 0.9); g.lineTo(w, 0); g.quadraticCurveTo(0, 0.09, -w, 0); g.closePath(); };
  inkUnder(g, C, 0.8); g.beginPath(); C(); g.fillStyle = '#ffd02e'; g.fill(); celBand(g, C, 0.07, 0.0, '#e0b8a0'); g.save(); g.beginPath(); C(); g.clip(); g.beginPath(); g.moveTo(-0.24, -h); g.lineTo(-0.33, 0.05); g.lineTo(-0.25, 0.05); g.lineTo(-0.18, -h); g.closePath(); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); g.restore(); g.beginPath(); C(); inkS(g, 0.014);
  g.beginPath(); g.moveTo(-w * 1.09, -0.03); g.quadraticCurveTo(0, 0.065, w * 1.09, -0.03); g.lineTo(w * 1.09, 0.018); g.quadraticCurveTo(0, 0.125, -w * 1.09, 0.018); g.closePath(); fillInk(g, '#ffe27a', 0.013); }); }
/** worn on the head: rim centre = anchor, in head units (the rig scales it by headK) */
export const KUKUSAN_W = 0.395, KUKUSAN_H = 0.56;
export function kukusanTex(): PartTex { return mk('acc:kukusan', 0.9, 0.78, 0.45, 0.62, 900, (g) => kukusanDraw(g, KUKUSAN_W, KUKUSAN_H)); }
/** a crown of nangka (jackfruit) leaves pinned together: glossy oval leaves standing on a leaf band; anchor = head centre */
export function daunTex(k: number, view: View): PartTex {
  return mk(`acc:daun:${view}`, 0.8, 0.52, 0.4, 0.47, 1000, (g) => { const rx = SK.RX, y0 = -SK.RY * 0.42;
    const leaf = (x: number, y: number, a: number, L: number, c: string) => { g.save(); g.translate(x, y); g.rotate(a); const P = () => { g.moveTo(0, 0.01); g.bezierCurveTo(-L * 0.42, -L * 0.25, -L * 0.36, -L * 0.8, 0, -L); g.bezierCurveTo(L * 0.36, -L * 0.8, L * 0.42, -L * 0.25, 0, 0.01); g.closePath(); };
      g.beginPath(); P(); fillInk(g, c, 0.009); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L * 0.88); g.lineWidth = 0.006; g.strokeStyle = '#dcec9a'; g.stroke();
      for (const s of [-1, 1]) for (const v of [0.35, 0.55, 0.73]) { g.beginPath(); g.moveTo(0, -L * v); g.lineTo(s * L * 0.2, -L * (v + 0.12)); g.lineWidth = 0.004; g.stroke(); } g.restore(); };
    for (const [u, L, c] of [[-0.86, 0.15, '#3f8a34'], [0.86, 0.15, '#3f8a34'], [-0.58, 0.19, '#5aa83e'], [0.58, 0.19, '#5aa83e'], [-0.29, 0.22, '#3f9434'], [0.29, 0.22, '#3f9434'], [0, 0.26, '#6ab844']] as [number, number, string][]) leaf(u * rx * 1.02, y0 - 0.02 + 0.05 * u * u, u * 0.55, L, c);
    const B = () => { g.moveTo(-rx * 1.06, y0 + 0.03); g.quadraticCurveTo(0, y0 - 0.075, rx * 1.06, y0 + 0.03); g.lineTo(rx * 1.05, y0 + 0.085); g.quadraticCurveTo(0, y0 - 0.01, -rx * 1.05, y0 + 0.085); g.closePath(); };
    g.beginPath(); B(); fillInk(g, '#2f7a30', 0.01);
    for (const u of [-0.72, -0.36, 0, 0.36, 0.72]) { g.beginPath(); g.arc(u * rx, y0 + 0.0 + 0.05 * u * u, 0.016, 0, 7); fillInk(g, u === 0 ? '#f2b82a' : '#f2dc6a', 0.005); }
  });
}
// ---------- mandi (engine v5.4) ----------
/** the football: centre (x, y), radius r */
export function bolaDraw(g: G, x: number, y: number, r: number, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = '#fbfbf6'; g.fill(); g.save(); g.clip();
  const pen = (px: number, py: number, q: number) => { g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; g.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q); } g.closePath(); g.fillStyle = INK; g.fill(); };
  pen(0, 0, r * 0.31); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2, u = Math.cos(a), v = Math.sin(a); pen(u * r * 0.93, v * r * 0.93, r * 0.27); g.beginPath(); g.moveTo(u * r * 0.3, v * r * 0.3); g.lineTo(u * r * 0.68, v * r * 0.68); g.lineWidth = r * 0.06; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.arc(-r * 0.12, -r * 0.14, r, 0, 7); g.lineWidth = r * 0.24; g.strokeStyle = 'rgba(120,100,150,.0)'; g.stroke(); g.restore(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.lineWidth = OUT; g.strokeStyle = INK; g.stroke(); g.restore();
}
/** the round belly under the shirt (engine v5.4), anchor = the centre of the bulge. kind 'baju' = the shirt stretched over it, its number big; 'buka' = the hem
 *  pulled up over it: the football shows underneath */
export const PERUT_R = 0.225, PERUT_Y = 0.085;
export function perutTex(who: Who, view: View, kind: 'baju' | 'buka', mud: boolean): PartTex {
  const L = LOOKS[who], r = PERUT_R, side = view === 'side';
  return mk(`perut:${who}:${side}:${kind}:${mud}`, 0.62, 0.62, 0.31, 0.31, 1000, (g) => {
    const C = () => { g.ellipse(0, 0, r, r * 0.98, 0, 0, Math.PI * 2); };
    if (kind === 'buka') bolaDraw(g, 0, 0.012, r * 0.93, 0.25);
    const dome = () => { if (kind === 'baju') C(); else { g.moveTo(-r * 1.0, -0.01); g.bezierCurveTo(-r * 1.02, -r * 1.3, r * 1.02, -r * 1.3, r * 1.0, -0.01); g.quadraticCurveTo(r * 0.5, 0.05, 0, -0.012); g.quadraticCurveTo(-r * 0.5, 0.05, -r * 1.0, -0.01); g.closePath(); } };
    g.beginPath(); dome(); g.fillStyle = L.main; g.fill(); g.save(); g.clip();
    if (L.dots) { g.fillStyle = L.dots; for (let y = -r; y < r; y += 0.06) for (let x = -r; x < r; x += 0.07) { g.beginPath(); g.arc(x, y, 0.01, 0, 7); g.fill(); } }
    g.beginPath(); C(); g.save(); g.globalCompositeOperation = 'multiply'; g.beginPath(); g.rect(-1, -1, 2, 2); g.arc(-0.03, -0.045, r * 0.99, 0, Math.PI * 2, true); g.fillStyle = SHADE; g.fill(); g.restore();
    if (L.num && !side && kind === 'baju') { g.font = `900 0.2px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 0.02; g.strokeStyle = INK; g.strokeText(L.num, 0, -0.01); g.fillStyle = L.stripe ?? '#fff'; g.fillText(L.num, 0, -0.01); }
    g.lineWidth = 0.007; g.strokeStyle = 'rgba(36,23,38,.45)'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * r * 0.98, -r * 0.55); g.quadraticCurveTo(s * r * 0.75, -r * 0.42, s * r * 0.62, -r * 0.2); g.stroke(); g.beginPath(); g.moveTo(s * r * 0.96, r * 0.5); g.quadraticCurveTo(s * r * 0.74, r * 0.42, s * r * 0.6, r * 0.3); if (kind === 'baju') g.stroke(); }
    if (who === 'ujang' || who === 'bocahsunda') { g.beginPath(); g.moveTo(-0.018, r * 0.2); g.quadraticCurveTo(0, r * 0.2 + 0.026, 0.018, r * 0.2); g.lineWidth = 0.011; g.lineCap = 'round'; g.strokeStyle = 'rgba(36,23,38,.75)'; g.stroke(); if (L.stripe) { g.beginPath(); g.ellipse(0, -r * 1.12, r * 1.0, r * 0.62, 0, 0.32, Math.PI - 0.32); g.lineWidth = 0.036; g.strokeStyle = L.stripe; g.stroke(); } }   // mangga (v6.6): the navel shows through the stretched shirt, the stripe bends round the bulge
    if (mud) { lumpurBlob(g, -r * 0.52, r * 0.42, 0.05, 3); lumpurBlob(g, r * 0.56, -r * 0.3, 0.036, 8); if (kind === 'baju') { lumpurBlob(g, r * 0.4, r * 0.6, 0.042, 5); lumpurBlob(g, -r * 0.62, -r * 0.36, 0.026, 11); } }
    g.beginPath(); g.ellipse(-r * 0.42, -r * 0.55, r * 0.22, r * 0.1, -0.7, 0, 7); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); g.restore();
    g.beginPath(); dome(); inkS(g, OUT * 1.05);
  });
}
/** the bare middle under a lifted shirt: anchor = hips, drawn over the body; the hem is bunched at the chest */
export function singkapTex(who: Who): PartTex {
  const L = LOOKS[who]; return mk('singkap:' + who, 0.6, 0.6, 0.3, 0.45, 1000, (g) => { const w = 0.168;
    g.beginPath(); g.moveTo(-w, -0.29); g.quadraticCurveTo(-w * 1.09, -0.12, -w * 1.02, 0.01); g.lineTo(w * 1.02, 0.01); g.quadraticCurveTo(w * 1.09, -0.12, w, -0.29); g.closePath(); g.fillStyle = FACE; g.fill(); inkS(g, OUT * 0.8);
    g.beginPath(); g.arc(0, -0.09, 0.013, 0.2, 2.9); g.lineWidth = 0.008; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(-w * 1.12, -0.33); g.lineTo(w * 1.12, -0.33); g.quadraticCurveTo(w * 1.3, -0.27, w * 1.08, -0.235); g.quadraticCurveTo(0, -0.2, -w * 1.08, -0.235); g.quadraticCurveTo(-w * 1.3, -0.27, -w * 1.12, -0.33); g.closePath(); fillInk(g, L.main, 0.009);
    g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,.5)'; for (const x of [-0.1, -0.03, 0.05, 0.11]) { g.beginPath(); g.moveTo(x, -0.31); g.lineTo(x * 0.9, -0.24); g.stroke(); } }); }
const lumpurBlob = (g: G, x: number, y: number, r: number, s: number) => { const P = () => { for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, q = r * (0.78 + 0.36 * hash(i % 14 + s, s * 3)), px = x + Math.cos(a) * q * 1.15, py = y + Math.sin(a) * q; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.closePath(); };
  g.beginPath(); P(); g.fillStyle = '#7a5230'; g.fill(); g.lineWidth = 0.006; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(x - r * 0.2, y - r * 0.25, r * 0.35, r * 0.18, -0.4, 0, 7); g.fillStyle = 'rgba(214,170,120,.7)'; g.fill(); };
// ---------- jongkok (engine v5.6): the octopus, its bucket, the plate of rice ----------
export const GURITA = {a: '#ff6f9c', d: '#d8406f', p: '#ffd3e0'};
/** a path that starts at (x, y) heading `a0` (0 = right, + = down), length L, bending as ang(u) */
export function jalur(x: number, y: number, L: number, ang: (u: number) => number, n = 46): Pt[] { const o: Pt[] = [[x, y]]; for (let i = 1; i <= n; i++) { const a = ang((i - 0.5) / n); x += Math.cos(a) * L / n; y += Math.sin(a) * L / n; o.push([x, y]); } return o; }
/** one octopus arm along pts, radius r0 -> r1; suckers on side suck (1 / -1), 0 = none */
export function tentakel(g: G, pts: Pt[], r0: number, r1: number, suck: 1 | -1 | 0 = 1, ink = 0.0085) {
  const n = pts.length, R = (i: number) => r1 + (r0 - r1) * Math.pow(1 - i / (n - 1), 0.85), all = (e: number, c: string, dx = 0, dy = 0) => { g.fillStyle = c; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(pts[i][0] + dx, pts[i][1] + dy, Math.max(0.002, R(i) + e), 0, 7); g.fill(); if (i) { g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); } } };
  all(ink, INK); all(0, GURITA.d); g.fillStyle = GURITA.a; for (let i = 0; i < n; i++) { const r = R(i); g.beginPath(); g.arc(pts[i][0] - r * 0.13, pts[i][1] - r * 0.13, r * 0.86, 0, 7); g.fill(); }
  if (suck) { let d = 0.012; for (let i = 1; i < n - 1; i++) { const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], q = Math.hypot(dx, dy) || 1e-6, r = R(i); d -= q; if (d > 0) continue; d = r * 1.25; const x = pts[i][0] - dy / q * r * 0.5 * suck, y = pts[i][1] + dx / q * r * 0.5 * suck; g.beginPath(); g.arc(x, y, r * 0.4, 0, 7); g.fillStyle = GURITA.p; g.fill(); g.beginPath(); g.arc(x, y, r * 0.15, 0, 7); g.fillStyle = GURITA.d; g.fill(); } }
}
/** the octopus's head: centre (x, y) = between the eyes, s = scale (1 = a mantle ~0.2 m wide) */
export function guritaKepala(g: G, x: number, y: number, s: number, mata: 'buka' | 'kedip' | 'rindu' | 'senang' = 'buka', lx = 0, ly = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); const P = () => { g.moveTo(-0.075, 0.055); g.bezierCurveTo(-0.1, 0.02, -0.085, -0.02, -0.1, -0.06); g.bezierCurveTo(-0.125, -0.15, -0.06, -0.205, 0.0, -0.205); g.bezierCurveTo(0.06, -0.205, 0.125, -0.15, 0.1, -0.06); g.bezierCurveTo(0.085, -0.02, 0.1, 0.02, 0.075, 0.055); g.quadraticCurveTo(0, 0.085, -0.075, 0.055); g.closePath(); };
  g.beginPath(); P(); g.fillStyle = GURITA.a; g.fill(); g.save(); g.clip(); g.beginPath(); g.ellipse(0.07, -0.02, 0.075, 0.2, -0.15, 0, 7); g.fillStyle = 'rgba(216,64,111,.35)'; g.fill(); g.fillStyle = GURITA.d; for (const [u, v, r] of [[-0.05, -0.15, 0.016], [0.0, -0.175, 0.01], [0.045, -0.14, 0.014], [-0.015, -0.12, 0.009], [0.075, -0.09, 0.009]]) { g.beginPath(); g.arc(u, v, r, 0, 7); g.fill(); } g.beginPath(); g.ellipse(-0.052, -0.165, 0.022, 0.012, -0.7, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); g.restore(); g.beginPath(); P(); g.lineWidth = 0.0115; g.strokeStyle = INK; g.stroke();
  for (const e of [-1, 1]) { g.beginPath(); g.ellipse(e * 0.066, 0.03, 0.019, 0.011, 0, 0, 7); g.fillStyle = 'rgba(255,255,255,.4)'; g.fill();
    if (mata === 'kedip' || mata === 'senang') { g.beginPath(); if (mata === 'senang') g.arc(e * 0.043, -0.012, 0.022, Math.PI * 1.1, Math.PI * 1.9); else { g.moveTo(e * 0.043 - 0.024, -0.02); g.lineTo(e * 0.043 + 0.024, -0.02); } g.lineWidth = 0.0095; g.strokeStyle = INK; g.stroke(); continue; }
    g.beginPath(); g.ellipse(e * 0.043, -0.02, 0.036, 0.04, 0, 0, 7); fillInk(g, '#ffffff', 0.009); const px = e * 0.043 + lx * 0.014, py = -0.018 + ly * 0.016; g.beginPath(); g.ellipse(px, py, 0.019, 0.022, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(px + 0.006, py - 0.008, 0.007, 0, 7); g.fillStyle = '#fff'; g.fill();
    if (mata === 'rindu') { g.beginPath(); g.moveTo(e * 0.012, -0.075); g.lineTo(e * 0.074, -0.058); g.lineWidth = 0.01; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(px - 0.006, py + 0.009, 0.005, 0, 7); g.fillStyle = '#fff'; g.fill(); } }
  g.beginPath(); if (mata === 'rindu') { g.moveTo(-0.014, 0.05); g.quadraticCurveTo(0, 0.038, 0.014, 0.05); } else { g.moveTo(-0.02, 0.034); g.quadraticCurveTo(0, 0.056, 0.02, 0.034); } g.lineWidth = 0.0085; g.strokeStyle = INK; g.stroke(); g.restore();
}
/** the yellow fishing bucket, rim centre at the origin; isi: 0 = empty, 1 = the octopus looks out over the rim with waving arms, 2 = only two arm tips, ph 0..1 = phase of the loop, mata */
export function emberDraw(g: G, isi: 0 | 1 | 2, ph: number, mata: 'buka' | 'kedip' | 'senang' = 'buka', lx = 0, naik = 1) {
  const w = 0.19, W = Math.PI * 2 * ph; g.beginPath(); g.ellipse(0, 0, w, 0.036, 0, 0, 7); fillInk(g, '#8a5a12', 0.011); g.beginPath(); g.ellipse(0, 0.012, w * 0.88, 0.022, 0, 0, 7); g.fillStyle = '#4fb4d8'; g.fill();
  if (isi) { const lengan = (x: number, s: number, L: number, q: number) => tentakel(g, jalur(x, 0.02, L, (u) => -Math.PI / 2 + s * (0.25 + 2.6 * u * u) + 0.32 * Math.sin(W + q - u * 3.2) * (0.3 + u)), 0.026, 0.008, s > 0 ? 1 : -1);
    if (isi === 1) { lengan(-0.12, -1, 0.25, 0); lengan(0.125, 1, 0.27, 1.7); g.save(); g.beginPath(); g.rect(-0.5, -0.6, 1, 0.625); g.clip(); guritaKepala(g, 0.0, -0.035 + 0.12 * (1 - naik) + 0.006 * Math.sin(W), 0.95, mata, lx, 0.2); g.restore(); } else { lengan(-0.06, -1, 0.17, 0); lengan(0.09, 1, 0.13, 2); } }
  const P = () => { g.moveTo(-w, 0); g.quadraticCurveTo(0, 0.075, w, 0); g.lineTo(w * 0.8, 0.31); g.quadraticCurveTo(0, 0.352, -w * 0.8, 0.31); g.closePath(); };
  g.beginPath(); P(); g.fillStyle = '#ffc82e'; g.fill(); celBand(g, P, 0.045, 0, '#eec27a'); g.beginPath(); P(); inkS(g); g.beginPath(); g.moveTo(-w * 0.95, 0.075); g.quadraticCurveTo(0, 0.142, w * 0.95, 0.075); g.lineTo(w * 0.915, 0.125); g.quadraticCurveTo(0, 0.19, -w * 0.915, 0.125); g.closePath(); g.fillStyle = '#ff8a2a'; g.fill();
  g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(0, 0.075, w, 0); g.lineWidth = 0.026; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.012; g.strokeStyle = '#ffe07a'; g.stroke();
  if (isi === 1) for (const [x, r] of [[-0.075, 0.03], [0.085, 0.032]]) { tentakel(g, jalur(x, 0.0, 0.1, (u) => Math.PI / 2 + (x < 0 ? 1 : -1) * (0.2 + 1.8 * u * u), 20), r * 0.8, 0.009, 0); }
}
/** a plate of rice with a fried fish, centre at the origin; n = 3 full .. 0 empty */
export function piringNasiDraw(g: G, n: number) { g.beginPath(); g.ellipse(0, 0.02, 0.165, 0.05, 0, 0, 7); fillInk(g, '#ffffff', 0.011); g.beginPath(); g.ellipse(0, 0.016, 0.152, 0.042, 0, 0, 7); g.lineWidth = 0.009; g.strokeStyle = '#2f7fd8'; g.stroke(); g.beginPath(); g.ellipse(0, 0.016, 0.115, 0.028, 0, 0, 7); g.fillStyle = '#e4e8f2'; g.fill();
  if (n > 0) { const r = [0, 0.055, 0.078, 0.098][n], h = [0, 0.05, 0.085, 0.125][n]; const P = () => { g.moveTo(-0.03 - r, 0.02); g.bezierCurveTo(-0.03 - r, -h * 1.15, -0.03 + r, -h * 1.15, -0.03 + r, 0.02); g.quadraticCurveTo(-0.03, 0.045, -0.03 - r, 0.02); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#fffdf6', 0.0095); g.strokeStyle = 'rgba(180,165,150,.9)'; g.lineWidth = 0.0055; for (const [x, y, a] of [[-0.5, -0.25, 0.6], [0.1, -0.5, -0.5], [0.45, -0.1, 0.2], [-0.1, -0.05, 1.1]]) { const u = -0.03 + x * r, v = y * h; g.beginPath(); g.moveTo(u - Math.cos(a) * 0.009, v - Math.sin(a) * 0.009); g.lineTo(u + Math.cos(a) * 0.009, v + Math.sin(a) * 0.009); g.stroke(); } }
  if (n > 1) { g.save(); g.translate(0.085, 0.0); g.rotate(-0.12); g.beginPath(); g.moveTo(-0.055, 0.0); g.quadraticCurveTo(-0.01, -0.045, 0.04, -0.006); g.lineTo(0.074, -0.03); g.lineTo(0.068, 0.024); g.lineTo(0.04, 0.006); g.quadraticCurveTo(-0.01, 0.034, -0.055, 0.0); g.closePath(); fillInk(g, '#d8842a', 0.0085); g.beginPath(); g.arc(-0.034, -0.005, 0.0055, 0, 7); g.fillStyle = INK; g.fill(); g.lineWidth = 0.005; g.strokeStyle = '#8a4a12'; for (const x of [-0.01, 0.01, 0.027]) { g.beginPath(); g.moveTo(x, -0.014); g.lineTo(x - 0.006, 0.01); g.stroke(); } g.restore(); } }
export const GUR_N = 24;
/** the octopus on somebody's waist (anchor = the hips, over the body): 'benjol' = only a bump under the shirt at the side, 'lengan' = the bump and one long arm hanging out from under the hem,
 *  'peluk' = the shirt is up: the whole octopus holds on to the belly. ph = 0..GUR_N-1 of its loop, k = 0..8 how far the arm is out, liar = wild wriggling, pj = arm length */
export function guritaTex(who: Who, mode: 'benjol' | 'lengan' | 'peluk', ph: number, k: number, liar: boolean, pj: number, mata: 'buka' | 'kedip' | 'senang' = 'buka'): PartTex {
  const L = LOOKS[who], W = ph / GUR_N * Math.PI * 2; return mk(`gurita:${who}:${mode}:${ph}:${k}:${liar}:${pj}:${mata}`, 1.02 + (pj > 0.5 ? 0.2 : 0), 0.98 + (pj > 0.5 ? 0.3 : 0), 0.44, 0.42, 820, (g) => {
    const A = liar ? 0.85 : 0.42, lengan = (x: number, y: number) => { const len = pj * k / 8; if (k > 0) tentakel(g, jalur(x, y, len, (u) => { const v = u * k / 8; return (Math.PI / 2 - 1.0 * Math.pow(1 - Math.min(1, v * 2.4), 1.5) * (mode === 'peluk' ? 1 : 1.25)) - (v > 0.62 ? 5.2 * Math.pow((v - 0.62) / 0.38, 1.6) : 0) + A * Math.sin(W - v * 4.2) * (0.25 + 0.95 * v) - (liar ? 0.35 * v : 0); }), 0.041, 0.0095, -1); };
    if (mode === 'peluk') { const q = (x: number, y: number, l: number, f: (u: number) => number, r = 0.03, s: 1 | -1 = 1) => tentakel(g, jalur(x, y, l, f), r, 0.009, s), w = Math.sin(W), v = Math.sin(W + 1.4);
      lengan(0.115, -0.07); q(0.02, -0.1, 0.33, (u) => Math.PI * (0.96 + 0.1 * Math.sin(u * 3)) + 1.9 * Math.pow(u, 4) + 0.06 * w); q(0.03, -0.06, 0.3, (u) => Math.PI * 0.9 - 0.25 * u - 2.4 * Math.pow(u, 5) + 0.07 * v, 0.031, -1); q(0.1, -0.12, 0.2, (u) => 0.15 - 2.6 * u * u + 0.12 * v, 0.027, -1);
      q(-0.01, -0.13, 0.37, (u) => Math.PI * 1.06 + 1.25 * u + 0.5 * Math.sin(W - u * 2.4) * u, 0.027, 1); guritaKepala(g, 0.055, -0.125, 0.86, mata, -0.5 + 0.3 * w, -0.5); return; }
    g.translate(0.035, -0.05); lengan(0.17, 0.005); const by = -0.045 + 0.006 * Math.sin(W * 2), B = () => { g.moveTo(0.075, 0.03); g.bezierCurveTo(0.085, by - 0.13, 0.245, by - 0.12, 0.238, by + 0.012); g.quadraticCurveTo(0.232, 0.052, 0.19, 0.05); g.quadraticCurveTo(0.12, 0.052, 0.075, 0.03); g.closePath(); };
    g.beginPath(); B(); g.fillStyle = L.main; g.fill(); celBand(g, B, 0.03, -0.01, '#b8c8a0'); g.save(); g.beginPath(); B(); g.clip(); if (L.stripe) void 0; g.beginPath(); g.ellipse(0.13, by - 0.055, 0.03, 0.012, -0.5, 0, 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); g.restore(); g.beginPath(); g.moveTo(0.1, by - 0.075); g.bezierCurveTo(0.14, by - 0.115, 0.242, by - 0.1, 0.238, by + 0.012); g.quadraticCurveTo(0.232, 0.052, 0.19, 0.05); g.quadraticCurveTo(0.12, 0.052, 0.075, 0.03); g.lineWidth = OUT; g.strokeStyle = INK; g.stroke();
  }); }
/** covered in mud (PersonP.mud 2): many more splashes than mudTex, some running down */
export function lumpurTex(kind: 'head' | 'body'): PartTex {
  if (kind === 'head') return mk('acc:lumpur', 0.66, 0.66, 0.33, 0.33, 1000, (g) => { for (const [x, y, r, s] of [[-0.18, 0.07, 0.05, 2], [0.19, 0.06, 0.044, 5], [0.12, 0.175, 0.03, 8], [-0.1, 0.185, 0.024, 11], [-0.15, -0.13, 0.036, 14], [0.17, -0.11, 0.028, 17], [0.225, -0.02, 0.018, 20], [-0.235, -0.03, 0.02, 23], [0.02, 0.205, 0.014, 26]] as [number, number, number, number][]) lumpurBlob(g, x, y, r, s); });
  return mk('lumpur:body', 0.5, 0.68, 0.25, 0.54, 1000, (g) => { for (const [x, y, r, s] of [[-0.08, -0.12, 0.056, 3], [0.075, -0.05, 0.06, 6], [0.09, -0.3, 0.036, 9], [-0.07, -0.0, 0.046, 12], [-0.1, -0.36, 0.03, 4], [0.03, -0.42, 0.022, 7], [0.02, 0.03, 0.03, 10], [-0.11, -0.24, 0.02, 13], [0.12, -0.17, 0.024, 16]] as [number, number, number, number][]) lumpurBlob(g, x, y, r, s); }); }
/** mud splashes: 'head' (cheek, forehead, chin) and 'body' (belly, side); anchor = head centre / hips */
export function mudTex(kind: 'head' | 'body'): PartTex {
  const blob = (g: G, x: number, y: number, r: number, s: number) => { const P = () => { for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, q = r * (0.8 + 0.3 * hash(i % 14 + s, s * 3)); const px = x + Math.cos(a) * q * 1.15, py = y + Math.sin(a) * q; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.closePath(); };
    g.beginPath(); P(); fillInk(g, '#7a5230', 0.006); g.beginPath(); ell(g, x - r * 0.2, y - r * 0.25, r * 0.35, r * 0.18, -0.4); g.fillStyle = 'rgba(214,170,120,.7)'; g.fill(); };
  if (kind === 'head') return mk('acc:mud', 0.6, 0.6, 0.3, 0.3, 1000, (g) => { blob(g, -0.165, 0.085, 0.042, 2); blob(g, 0.18, 0.055, 0.034, 5); blob(g, 0.11, 0.165, 0.026, 8); blob(g, -0.1, 0.175, 0.018, 11); });
  return mk('mud:body', 0.5, 0.6, 0.25, 0.5, 1000, (g) => { blob(g, -0.07, -0.13, 0.05, 3); blob(g, 0.06, -0.06, 0.056, 6); blob(g, 0.05, -0.27, 0.032, 9); blob(g, -0.05, -0.02, 0.04, 12); blob(g, -0.03, -0.32, 0.018, 4); });
}
// ---------- ceker (engine v5.0): chicken feet to eat, hands that turn into chicken feet, the exercise book ----------
/** one cooked chicken foot, y-DOWN, the grip at the origin, toes up; bare = only the bone left */
export function cekerDraw(g: G, bare = false, k = 1) {
  g.save(); g.scale(k, k); const col = bare ? '#f6efdc' : '#eda83a', dk = bare ? '#d8caa4' : '#c47a1e';
  const toe = (x0: number, y0: number, x1: number, y1: number, bx: number, by: number, w: number) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(bx, by, x1, y1); g.lineCap = 'round'; g.lineWidth = w + 0.016; g.strokeStyle = INK; g.stroke(); };
  const T: [number, number, number, number, number, number, number][] = [[0, -0.075, -0.066, -0.15, -0.045, -0.1, 0.022], [0, -0.075, 0.066, -0.15, 0.045, -0.1, 0.022], [0, -0.075, 0, -0.175, -0.008, -0.12, 0.024], [0, -0.06, 0.05, -0.03, 0.04, -0.055, 0.018]];
  rawInk++;
  for (const t of T) toe(...t); g.beginPath(); g.moveTo(0, 0.05); g.lineTo(0, -0.07); g.lineWidth = 0.05; g.strokeStyle = INK; g.stroke();
  for (const t of T) { g.beginPath(); g.moveTo(t[0], t[1]); g.quadraticCurveTo(t[4], t[5], t[2], t[3]); g.lineWidth = bare ? t[6] * 0.6 : t[6]; g.strokeStyle = col; g.stroke(); }
  g.beginPath(); g.moveTo(0, 0.05); g.lineTo(0, -0.07); g.lineWidth = bare ? 0.022 : 0.034; g.strokeStyle = col; g.stroke();
  if (!bare) { g.beginPath(); g.arc(0, -0.074, 0.026, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = 0.005; g.strokeStyle = dk; for (const y of [0.03, 0.008, -0.014, -0.036]) { g.beginPath(); g.moveTo(-0.014, y); g.quadraticCurveTo(0, y + 0.008, 0.014, y); g.stroke(); }
    for (const [x, y] of [[-0.036, -0.112], [0.036, -0.112], [0, -0.125], [0, -0.148]]) { g.beginPath(); g.arc(x, y, 0.009, 0.4, 2.8); g.stroke(); }
    g.fillStyle = 'rgba(255,240,190,.75)'; g.beginPath(); g.ellipse(-0.008, -0.02, 0.004, 0.02, 0, 0, 7); g.fill(); }
  else { g.beginPath(); g.arc(-0.012, 0.056, 0.014, 0, 7); g.fillStyle = col; g.fill(); g.beginPath(); g.arc(0.012, 0.056, 0.014, 0, 7); g.fill(); }
  g.fillStyle = bare ? '#e8dcbc' : '#fff0c8'; for (const [x, y, a] of [[-0.071, -0.157, -0.7], [0.071, -0.157, 0.7], [0, -0.184, 0]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-0.008, 0.006); g.lineTo(0, -0.02); g.lineTo(0.008, 0.006); g.closePath(); g.fill(); g.lineWidth = 0.004; g.strokeStyle = INK; g.stroke(); g.restore(); }
  rawInk--; g.restore();
}
/** a hand turned into a live chicken foot: anchor = wrist, toes along +y (away from the wrist, like handTex), three long scaly toes with claws */
export function cekerHandTex(): PartTex { return mk('hand:ceker', 0.36, 0.34, 0.18, 0.07, 1000, (g) => { const Y = '#f8bc2c', D = '#c8801a'; rawInk++;
  const T: [number, number, number, number, number][] = [[-0.125, 0.15, -0.07, 0.07, 0.034], [0.125, 0.15, 0.07, 0.07, 0.034], [0, 0.2, 0.012, 0.1, 0.038], [0.07, -0.02, 0.05, 0.03, 0.026]];
  g.lineCap = 'round'; for (const [x, y, bx, by, w] of T) { g.beginPath(); g.moveTo(0, 0.03); g.quadraticCurveTo(bx, by, x, y); g.lineWidth = w + 0.021; g.strokeStyle = INK; g.stroke(); } g.beginPath(); g.moveTo(0, -0.045); g.lineTo(0, 0.03); g.lineWidth = 0.066; g.strokeStyle = INK; g.stroke();
  for (const [x, y, bx, by, w] of T) { g.beginPath(); g.moveTo(0, 0.03); g.quadraticCurveTo(bx, by, x, y); g.lineWidth = w; g.strokeStyle = Y; g.stroke(); } g.beginPath(); g.moveTo(0, -0.045); g.lineTo(0, 0.03); g.lineWidth = 0.046; g.strokeStyle = Y; g.stroke(); g.beginPath(); g.arc(0, 0.035, 0.034, 0, 7); g.fillStyle = Y; g.fill();
  g.lineWidth = 0.006; g.strokeStyle = D; for (const y of [-0.035, -0.012, 0.012]) { g.beginPath(); g.moveTo(-0.019, y); g.quadraticCurveTo(0, y + 0.01, 0.019, y); g.stroke(); } for (const [x, y] of [[0.003, 0.09], [0.003, 0.125], [0.001, 0.16], [-0.055, 0.075], [-0.088, 0.112], [0.055, 0.075], [0.088, 0.112]]) { g.beginPath(); g.moveTo(x - 0.013, y - 0.004); g.quadraticCurveTo(x, y + 0.007, x + 0.013, y - 0.004); g.stroke(); }
  for (const [x, y, a] of [[-0.135, 0.163, 0.75], [0.135, 0.163, -0.75], [0, 0.222, 0], [0.082, -0.028, -2.0]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-0.015, -0.012); g.quadraticCurveTo(-0.008, 0.02, 0, 0.036); g.quadraticCurveTo(0.008, 0.02, 0.015, -0.012); g.closePath(); g.fillStyle = '#fff6e0'; g.fill(); g.lineWidth = 0.008; g.strokeStyle = INK; g.stroke(); g.restore(); } rawInk--; }); }
/** a red comb on the crown (he feels like a chicken); anchor = head centre */
export function jenggerTex(): PartTex { return mk('acc:jengger', 0.4, 0.3, 0.2, 0.42, 1000, (g) => { const P = () => { g.moveTo(-0.12, -0.225); g.bezierCurveTo(-0.17, -0.33, -0.09, -0.37, -0.06, -0.3); g.bezierCurveTo(-0.06, -0.43, 0.05, -0.43, 0.05, -0.305); g.bezierCurveTo(0.09, -0.38, 0.17, -0.33, 0.12, -0.225); g.quadraticCurveTo(0, -0.27, -0.12, -0.225); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#e83a2e', 0.012); celBand(g, P, 0.02, 0.02, '#d08a90'); }); }

// a single-stroke handwriting font (baseline 0, x-height 50, y DOWN): only the letters the story writes
const GL: Record<string, [string, number]> = {
  E: ['M44 -94 L8 -94 L8 0 L46 0 M8 -49 L38 -49', 58], m: ['M6 -50 L6 0 M6 -34 C10 -54 32 -54 32 -30 L32 0 M32 -34 C36 -54 58 -54 58 -30 L58 0', 70], a: ['M42 -38 C30 -58 4 -50 6 -22 C8 4 32 6 42 -14 M42 -50 L42 -8 C42 0 46 1 50 0', 58],
  k: ['M8 -98 L8 0 M38 -50 L8 -22 M17 -30 L42 0', 50], ',': ['M10 -5 L3 17', 24], i: ['M8 -50 L8 0 M8 -71 L8 -68', 22], n: ['M6 -50 L6 0 M6 -34 C10 -54 38 -56 38 -28 L38 0', 50], t: ['M16 -84 L16 -12 C16 2 28 2 34 -4 M2 -52 L32 -52', 42],
  c: ['M42 -40 C30 -58 4 -50 6 -24 C8 4 34 4 44 -10', 52], e: ['M8 -26 L44 -26 C46 -56 8 -60 6 -24 C6 4 34 6 44 -8', 54], r: ['M6 -50 L6 0 M6 -30 C10 -48 22 -54 34 -47', 40], l: ['M8 -98 L8 -8 C8 0 14 1 20 0', 28], g: ['M42 -38 C30 -58 4 -50 6 -22 C8 4 32 6 42 -14 M42 -50 L42 22 C42 44 14 46 6 30', 58], '.': ['M6 -2 L7 -1', 18], ' ': ['', 34],
  b: ['M8 -98 L8 0 M8 -30 C14 -56 44 -54 44 -25 C44 6 14 4 8 -16', 54], u: ['M6 -50 L6 -18 C8 6 36 4 38 -18 M38 -50 L38 0', 50], d: ['M42 -38 C30 -58 4 -50 6 -22 C8 4 32 6 42 -14 M42 -98 L42 0', 54],
};
const pathOf = (g: G, d: string) => { const q = d.match(/[MLC]|-?[\d.]+/g) ?? []; let i = 0; const n = () => +q[i++]; while (i < q.length) { const c = q[i++]; if (c === 'M') g.moveTo(n(), n()); else if (c === 'L') g.lineTo(n(), n()); else g.bezierCurveTo(n(), n(), n(), n(), n(), n()); } };
/** neat handwriting: text at (x, y = baseline), x-height h/2; k = 0..1 how much of it has been written */
export function tulisRapi(g: G, text: string, x: number, y: number, h: number, col: string, k = 1) { const s = h / 100, N = Math.round(text.length * k); let cx = x; rawInk++;
  for (let i = 0; i < N; i++) { const [d, adv] = GL[text[i]] ?? GL[' ']; g.save(); g.translate(cx, y); g.scale(s, s); g.beginPath(); pathOf(g, d); g.restore(); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = h * 0.105; g.strokeStyle = col; g.stroke(); cx += adv * s; } rawInk--; return cx; }
export const lebarRapi = (t: string, h: number) => [...t].reduce((s, c) => s + (GL[c] ?? GL[' '])[1] * h / 100, 0);
/** "chicken scratches": toe marks, wobbly hooks and crossings on n rows inside the box; k = 0..1 written so far */
export function tulisCakar(g: G, x0: number, y0: number, w: number, h: number, rows: number, col: string, k = 1, seed = 3) { let q = seed * 7919 + 11; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647); const per = 6, N = rows * per, done = Math.round(N * k), rh = h / rows; rawInk++; g.lineCap = 'round';
  for (let i = 0; i < N; i++) { const row = Math.floor(i / per), cx = x0 + w * ((i % per) + 0.5) / per + (r() - 0.5) * w * 0.05, cy = y0 + rh * (row + 0.55) + (r() - 0.5) * rh * 0.45, a = (r() - 0.5) * 1.5, L = rh * (0.42 + r() * 0.3), t = r(), j = [r(), r(), r(), r()]; if (i >= done) continue;
    g.save(); g.translate(cx, cy); g.rotate(a); g.beginPath();
    if (t < 0.62) { for (const s of [-0.62, 0, 0.62]) { g.moveTo(0, L * 0.35); g.lineTo(Math.sin(s + (j[0] - 0.5) * 0.3) * L * 0.95, L * 0.35 - Math.cos(s) * L * 0.95); } g.moveTo(0, L * 0.35); g.lineTo((j[1] - 0.5) * L * 0.3, L * 0.75); }
    else if (t < 0.82) { g.moveTo(-L * 0.6, 0); g.quadraticCurveTo(-L * 0.2, -L * (0.6 + j[0]), 0, 0); g.quadraticCurveTo(L * 0.2, L * (0.5 + j[1] * 0.6), L * 0.6, -L * 0.3); }
    else { g.moveTo(-L * 0.5, -L * 0.4); g.lineTo(L * 0.5, L * 0.4); g.moveTo(L * 0.4, -L * 0.5); g.lineTo(-L * 0.4, L * 0.35); g.moveTo(-L * 0.5, L * 0.1); g.lineTo(L * 0.6, 0); }
    g.lineWidth = rh * 0.1; g.strokeStyle = col; g.stroke(); g.restore(); } rawInk--; }
/** the open exercise book seen from the front, (0,0) = its centre, w x h (y DOWN) */
export function bukuDraw(g: G, w: number, h: number, kind: string, k = 1) { const x = -w / 2, y = -h / 2, lw = w * 0.018;
  if (kind === 'bukuSampul') { for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, y + h * 0.02); g.lineTo(s * w / 2, y); g.lineTo(s * w / 2, y + h); g.lineTo(0, y + h * 1.0); g.closePath(); fillInk(g, s < 0 ? '#2f7fd0' : '#3a8ee0', lw); }
    g.beginPath(); g.rect(w * 0.1, y + h * 0.22, w * 0.32, h * 0.34); fillInk(g, '#fffdf4', lw * 0.6); g.fillStyle = INK; g.font = `900 ${h * 0.12}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); { const z = h * 0.12 / 100; g.font = '900 100px "Archivo Black", Impact, sans-serif'; g.translate(w * 0.26, y); g.scale(z, z); g.fillText('BUKU', 0, h * 0.33 / z); g.fillText('UDIN', 0, h * 0.47 / z); } g.restore();
    g.beginPath(); g.moveTo(0, y + h * 0.02); g.lineTo(0, y + h); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); return; }
  g.beginPath(); g.rect(x - w * 0.015, y - h * 0.01, w * 1.03, h * 1.04); fillInk(g, '#2f7fd0', lw); g.beginPath(); g.rect(x, y, w, h); g.fillStyle = '#fffdf4'; g.fill();
  g.fillStyle = 'rgba(120,110,140,.16)'; g.fillRect(-w * 0.035, y, w * 0.07, h); g.lineWidth = w * 0.005; g.strokeStyle = 'rgba(70,130,210,.55)'; const n = 6; for (let i = 1; i <= n; i++) { g.beginPath(); g.moveTo(x + w * 0.02, y + h * i / (n + 0.6)); g.lineTo(-w * 0.03, y + h * i / (n + 0.6)); g.moveTo(w * 0.03, y + h * i / (n + 0.6)); g.lineTo(x + w * 0.98, y + h * i / (n + 0.6)); g.stroke(); }
  g.strokeStyle = 'rgba(230,80,90,.6)'; for (const X of [x + w * 0.06, w * 0.06]) { g.beginPath(); g.moveTo(X, y); g.lineTo(X, y + h); g.stroke(); }
  g.beginPath(); g.moveTo(0, y); g.lineTo(0, y + h); g.lineWidth = lw * 0.7; g.strokeStyle = 'rgba(36,23,38,.55)'; g.stroke();
  if (kind === 'bukuCakar') { tulisCakar(g, x + w * 0.07, y + h * 0.02, w * 0.41, h * 0.95, 4, '#1f2f6a', cl01(k * 2), 5); tulisCakar(g, w * 0.07, y + h * 0.02, w * 0.41, h * 0.95, 4, '#1f2f6a', cl01(k * 2 - 1), 9); }
  if (kind === 'bukuRapi') { const T: [string, number, number][] = [['Emak,', x + w * 0.1, 0.42], ['minta', x + w * 0.1, 0.78], ['ceker', w * 0.055, 0.42], ['lagi.', w * 0.055, 0.78]], tot = 20; let c = Math.round(tot * k); const H = Math.min(h * 0.33, ...T.map(([t]) => h * 0.33 * (w * 0.355) / lebarRapi(t, h * 0.33))); for (const [t, X, Y] of T) { const m = Math.min(t.length, Math.max(0, c)); tulisRapi(g, t, X, y + h * Y, Math.min(H, H * (w * 0.4) / lebarRapi(t, H)), '#1f3fa8', m / t.length); c -= t.length; } }
  if (kind === 'bukuLatih') { const T: [string, number, number][] = [['a a a a', x + w * 0.09, 0.27], ['b b b', x + w * 0.09, 0.56], ['c c c c', x + w * 0.09, 0.85], ['d d d', w * 0.08, 0.27], ['e e e e', w * 0.08, 0.56], ['m m m', w * 0.08, 0.85]]; let c = Math.round(36 * k); for (const [t, X, Y] of T) { const m = Math.min(t.length, Math.max(0, c)); tulisRapi(g, t, X, y + h * Y, h * 0.2, '#1f3fa8', m / t.length); c -= t.length; } }
  g.beginPath(); g.rect(x, y, w, h); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
/** a deep bowl of chicken-feet soup, (0,0) = the middle of its rim, r = rim half width */
export function mangkukDraw(g: G, r: number, full = true) {
  if (full) for (const [x, a, k] of [[-0.45, -0.5, 1], [0.05, 0.1, 1.1], [0.5, 0.55, 0.95]] as [number, number, number][]) { g.save(); g.translate(x * r, -r * 0.1); g.rotate(a); cekerDraw(g, false, r * 4.4 * k); g.restore(); }
  const B = () => { g.moveTo(-r, 0); g.quadraticCurveTo(-r * 0.85, r * 0.86, -r * 0.42, r * 0.92); g.lineTo(r * 0.42, r * 0.92); g.quadraticCurveTo(r * 0.85, r * 0.86, r, 0); g.quadraticCurveTo(0, r * 0.26, -r, 0); g.closePath(); };
  g.beginPath(); B(); fillInk(g, '#f8f6f0', r * 0.09); celBand(g, B, r * 0.18, -r * 0.05, '#cfd6e6'); g.save(); g.beginPath(); B(); g.clip(); for (let i = -3; i <= 3; i++) { g.save(); g.translate(i * r * 0.3, r * 0.46 - i * i * r * 0.022); g.fillStyle = i % 2 ? '#e8402a' : '#2f8a4a'; for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * r * 0.07, Math.sin(a) * r * 0.07, r * 0.055, 0, 7); g.fill(); } g.restore(); } g.restore();
  g.beginPath(); B(); inkS(g, r * 0.09); }
/** keramas (engine v5.2): a tear-off wall calendar, JUMAT KLIWON in big letters (centre at the origin, y down) */
export function kalenderDraw(g: CanvasRenderingContext2D, w: number, h: number) {
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fillStyle = '#fffdf4'; g.fill(); g.beginPath(); g.rect(-w / 2, -h / 2, w, h * 0.17); g.fillStyle = '#d8302a'; g.fill(); g.beginPath(); g.moveTo(-w / 2, -h / 2 + h * 0.17); g.lineTo(w / 2, -h / 2 + h * 0.17); g.lineWidth = 0.008; g.strokeStyle = INK; g.stroke();
  for (const u of [-0.3, -0.1, 0.1, 0.3]) { g.beginPath(); g.arc(u * w, -h / 2 + 0.012, 0.015, 0, 7); g.fillStyle = '#e8e4da'; g.fill(); g.lineWidth = 0.006; g.stroke(); }
  const t = (q: string, y: number, sz: number, c: string) => { g.font = `900 ${sz}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(q, 0, y); };
  t('KALENDER', -h / 2 + h * 0.095, w * 0.115, '#fff'); t('JUMAT', -h * 0.2, w * 0.235, '#241726'); t('KLIWON', h * 0.0, w * 0.215, '#d8302a');
  g.lineWidth = 0.004; g.strokeStyle = 'rgba(36,23,38,.35)'; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = -w * 0.4 + c * w * 0.133, y = h * 0.2 + r * h * 0.1; g.beginPath(); g.arc(x, y, w * 0.032, 0, 7); g.fillStyle = r === 1 && c === 4 ? '#d8302a' : 'rgba(36,23,38,.2)'; g.fill(); }
  g.beginPath(); g.ellipse(-w * 0.4 + 4 * w * 0.133, h * 0.3, w * 0.07, w * 0.062, 0, 0, 7); g.lineWidth = 0.009; g.strokeStyle = '#d8302a'; g.stroke();
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.lineWidth = 0.014; g.strokeStyle = INK; g.stroke();
}
/** keramas (engine v5.2): a big ijuk broom head (y down from the binding at y0) with a bite missing where a fistful was pulled out */
export function sapuKepala(g: CanvasRenderingContext2D, y0: number, gap = true) {
  const P = () => { g.moveTo(-0.08, y0 + 0.05); g.lineTo(0.08, y0 + 0.05); g.quadraticCurveTo(0.12, y0 + 0.15, 0.185, y0 + 0.24); if (gap) { g.lineTo(0.13, y0 + 0.235); g.lineTo(0.09, y0 + 0.13); g.lineTo(0.05, y0 + 0.14); g.lineTo(0.035, y0 + 0.25); } g.lineTo(-0.185, y0 + 0.24); g.quadraticCurveTo(-0.12, y0 + 0.15, -0.08, y0 + 0.05); g.closePath(); };
  g.beginPath(); P(); fillInk(g, '#33201a', 0.011); g.save(); g.beginPath(); P(); g.clip(); g.strokeStyle = '#7a5444'; g.lineWidth = 0.005; for (let i = -9; i <= 9; i++) { g.beginPath(); g.moveTo(i * 0.008, y0 + 0.06); g.quadraticCurveTo(i * 0.012, y0 + 0.14, i * 0.02, y0 + 0.24); g.stroke(); } g.restore();
  g.beginPath(); g.rect(-0.088, y0 - 0.01, 0.176, 0.07); fillInk(g, '#c8823e', 0.009); g.beginPath(); g.moveTo(-0.085, y0 + 0.025); g.lineTo(0.085, y0 + 0.025); g.lineWidth = 0.009; g.strokeStyle = '#7a4a22'; g.stroke();
}
// ---------- keramas (engine v5.2): long hair, foam, dust ----------
/** the long hair hanging from the head (anchor = head centre): drawn behind the body (front / side view) or over it (back view) */
export function rambutTex(who: Who, view: View, dust = false): PartTex {
  const L = LOOKS[who], k = L.headK ?? 1, rx = SK.RX * k, wet = !!L.basah, E = 0.86;
  return mk(`rambut:${who}:${view}:${dust ? 1 : 0}`, 1.1, 1.24, 0.55, 0.28, 850, (g) => {
    const tip: [number, number][] = [];
    const P = () => { if (view === 'side') { g.moveTo(rx * 0.1, -0.2); g.quadraticCurveTo(-rx * 1.05, -0.2, -rx * 1.08, 0.0); g.bezierCurveTo(-rx * 1.3, 0.3, -rx * 1.42, 0.5, -rx * 1.25, E - 0.02); g.lineTo(-rx * 1.08, E - 0.08); g.lineTo(-rx * 0.95, E + 0.03); g.lineTo(-rx * 0.78, E - 0.07); g.lineTo(-rx * 0.58, E - 0.02); g.bezierCurveTo(-rx * 0.35, 0.5, -rx * 0.2, 0.3, rx * 0.1, 0.1); g.closePath(); return; }
      const w = wet ? 1.12 : 1.34, n = wet ? 5 : 7; g.moveTo(-rx * 1.0, -0.12); g.bezierCurveTo(-rx * 1.12, 0.18, -rx * w * 1.04, 0.35, -rx * w, 0.6); g.quadraticCurveTo(-rx * w * 1.02, E - 0.1, -rx * w * 0.86, E - 0.01);
      for (let i = 1; i <= n; i++) { const u0 = -0.86 + 1.72 * (i - 0.5) / n, u1 = -0.86 + 1.72 * i / n; g.lineTo(rx * w * u0, E - (wet ? 0.17 : 0.085)); g.lineTo(rx * w * u1, E + (i % 2 ? 0.045 : -0.005) * (i < n ? 1 : -0.2)); }
      g.quadraticCurveTo(rx * w * 1.02, E - 0.1, rx * w, 0.6); g.bezierCurveTo(rx * w * 1.04, 0.35, rx * 1.12, 0.18, rx * 1.0, -0.12); g.closePath(); }; void tip;
    g.beginPath(); P(); fillInk(g, L.hair); celBand(g, P, 0.03, 0.02, '#c9bccc'); g.save(); g.beginPath(); P(); g.clip();
    for (let i = -6; i <= 6; i++) { const u = i / 6, x0 = view === 'side' ? -rx * (0.5 + 0.4 * u) : rx * 0.92 * u, x1 = view === 'side' ? -rx * (0.92 + 0.38 * u) : rx * (wet ? 1.05 : 1.26) * u; brush(g, [x0, 0.05], [x0 * 0.4 + x1 * 0.6 + (i % 2 ? 0.02 : -0.02), 0.42], [x1, E - 0.05], 0.002, i % 3 ? 0.007 : 0.011, 0.001, i % 3 ? 'rgba(130,86,68,.75)' : 'rgba(20,10,12,.6)'); }
    if (wet) for (const [u, y] of [[-0.8, 0.3], [-0.45, 0.45], [0.15, 0.36], [0.6, 0.5], [0.85, 0.28]] as [number, number][]) brush(g, [rx * u, y], [rx * u * 1.05, y + 0.1], [rx * u * 1.08, y + 0.2], 0.001, 0.014, 0.001, 'rgba(190,226,250,.9)');
    if (dust) for (let i = 0; i < 26; i++) { const x = (hash(i * 1.7 + 2) - 0.5) * 2.4 * rx, y = 0.05 + hash(i * 2.3 + 5) * 0.75; g.beginPath(); g.ellipse(x, y, 0.02 + 0.03 * hash(i + 3), 0.012 + 0.016 * hash(i + 8), hash(i) * 3, 0, 7); g.fillStyle = i % 3 ? 'rgba(206,170,120,.62)' : 'rgba(232,206,160,.7)'; g.fill(); }
    g.restore(); g.beginPath(); P(); inkS(g);
    if (dust) for (const [x, y, a, c] of (view === 'side' ? [[-0.27, 0.34, 0.6, '#7ab84a'], [-0.22, 0.56, -0.7, '#d8a03a'], [-0.32, 0.7, 1.9, '#d8a03a']] : [[-0.29, 0.34, 0.6, '#7ab84a'], [0.31, 0.5, -0.7, '#d8a03a'], [-0.3, 0.68, 1.9, '#d8a03a']]) as [number, number, number, string][]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -0.045); g.quadraticCurveTo(0.035, 0, 0, 0.045); g.quadraticCurveTo(-0.035, 0, 0, -0.045); g.closePath(); fillInk(g, c, 0.007); g.beginPath(); g.moveTo(0, -0.03); g.lineTo(0, 0.04); g.lineWidth = 0.004; g.strokeStyle = 'rgba(60,50,20,.7)'; g.stroke(); g.restore(); }
  });
}
/** dust and a leaf on the crown (anchor = head centre) */
export function debuTex(): PartTex { return mk('acc:debu', 0.76, 0.5, 0.38, 0.36, 1000, (g) => { const rx = SK.RX, ry = SK.RY;
  for (let i = 0; i < 20; i++) { const a = Math.PI * (1.06 + 0.88 * hash(i * 1.9 + 4)), r = 0.72 + 0.26 * hash(i * 3.1 + 7), x = Math.cos(a) * rx * r * 1.02, y = -ry * 0.08 + Math.sin(a) * ry * r; g.beginPath(); g.ellipse(x, y, 0.016 + 0.024 * hash(i + 2), 0.009 + 0.013 * hash(i + 6), hash(i) * 3, 0, 7); g.fillStyle = i % 3 ? 'rgba(206,170,120,.75)' : 'rgba(236,212,168,.85)'; g.fill(); }
  for (const [x, y, a, c] of [[-rx * 0.55, -ry * 0.86, 0.9, '#7ab84a'], [rx * 0.62, -ry * 0.78, -0.5, '#d8a03a']] as [number, number, number, string][]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -0.055); g.quadraticCurveTo(0.042, 0, 0, 0.055); g.quadraticCurveTo(-0.042, 0, 0, -0.055); g.closePath(); fillInk(g, c, 0.008); g.beginPath(); g.moveTo(0, -0.04); g.lineTo(0, 0.05); g.lineWidth = 0.005; g.strokeStyle = 'rgba(60,50,20,.7)'; g.stroke(); g.restore(); } }); }
/** foam: a heap of round white suds, drawn as one outlined mass (circles [x, y (down), r]) with soft blue-lilac shading and a few bubbles */
export function busaDraw(g: CanvasRenderingContext2D, C: [number, number, number][], ow: number, bubbles: [number, number, number][] = []) {
  g.fillStyle = INK; for (const [x, y, r] of C) { g.beginPath(); g.arc(x, y, r + ow, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; for (const [x, y, r] of C) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.save(); g.beginPath(); for (const [x, y, r] of C) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip();
  for (const [x, y, r] of C) { g.beginPath(); g.arc(x, y, r * 0.9, 0.25, 1.75); g.lineWidth = r * 0.2; g.strokeStyle = 'rgba(150,186,228,.5)'; g.stroke(); g.beginPath(); g.arc(x, y, r * 0.96, 0.5, 1.5); g.lineWidth = ow * 0.5; g.strokeStyle = 'rgba(70,90,140,.55)'; g.stroke(); } g.restore();
  for (const [x, y, r] of bubbles) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = 'rgba(214,238,255,.95)'; g.fill(); g.lineWidth = ow * 0.55; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.28, 0, 7); g.fillStyle = '#fff'; g.fill(); }
}
export const BUSA_Y0 = 0.075, BUSA_H = 0.95;   // the foam mountain stands on y0 (up from the head centre, head units) and is this tall at busa = 1
export function busaTex(): PartTex { return mk('acc:busa', 0.96, 1.36, 0.48, 1.16, 900, (g) => { const C: [number, number, number][] = [], rx = SK.RX, y0 = -BUSA_Y0;
  for (let i = 0; i < 9; i++) { const u = i / 8 * 2 - 1; C.push([u * rx * 1.08, y0 - 0.02 - 0.085 * (1 - u * u), 0.07 + 0.012 * (i % 2)]); }   // the hem over the hairline
  for (const s of [-1, 1]) C.push([s * rx * 1.16, y0 + 0.07, 0.062], [s * rx * 1.12, y0 + 0.15, 0.045]);
  const N = 7; for (let j = 1; j <= N; j++) { const v = j / N, hw = 0.33 * Math.pow(1 - v, 0.8) + 0.012, y = y0 - 0.08 - (BUSA_H - 0.16) * v, n = Math.max(1, Math.round(6 * (1 - v)) + 1), r = 0.115 * (1 - 0.52 * v); for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) * 2 - 1 : 0.0; C.push([u * hw + 0.018 * Math.sin(j * 2.3 + i), y + 0.02 * Math.cos(i * 2.1 + j), r * (0.9 + 0.22 * hash(i * 3 + j * 7))]); } }
  busaDraw(g, C, 0.0145, [[-0.16, y0 - 0.36, 0.034], [0.13, y0 - 0.24, 0.026], [0.05, y0 - 0.58, 0.028], [-0.05, y0 - 0.2, 0.02], [0.2, y0 - 0.12, 0.022], [-0.27, y0 - 0.14, 0.02]]); }); }
/** foam running down over the brow, the cheeks and the nose tip (the eyes stay visible, squeezed shut) */
export function busaMataTex(): PartTex { return mk('acc:busamata', 0.7, 0.5, 0.35, 0.22, 1000, (g) => { busaDraw(g, [[-0.205, -0.07, 0.046], [-0.215, 0.0, 0.04], [-0.208, 0.062, 0.03], [0.21, -0.075, 0.046], [0.218, -0.01, 0.036], [-0.09, -0.12, 0.04], [0.02, -0.125, 0.044], [0.11, -0.115, 0.04]], 0.0095); }); }
/** a small pennant stuck in the top of the foam mountain (anchor = the pole's foot) */
export function benderaTex(): PartTex { return mk('acc:bendera', 0.26, 0.3, 0.05, 0.27, 1000, (g) => { g.beginPath(); g.moveTo(0, 0.02); g.lineTo(0, -0.24); g.lineWidth = 0.024; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.011; g.strokeStyle = '#d8954a'; g.stroke(); g.beginPath(); g.moveTo(0.006, -0.235); g.lineTo(0.17, -0.175); g.lineTo(0.006, -0.115); g.closePath(); fillInk(g, '#ff6a3a', 0.011); }); }
export function propTex(name: string): PartTex {
  const steel = '#c9ccd2', dk = '#8a8e98';
  switch (name) {
    case 'jagung': case 'jagungG': return mk('prop:' + name, 0.44, 0.2, 0.36, 0.1, 1100, (g) => jagungDraw(g, name === 'jagungG'));   // tangga (v6.1): a boiled corn cob held level in both hands: the grip at its right end
    case 'mangga': case 'manggaG': case 'manggaM': return mk('prop:' + name, 0.4, 0.44, 0.2, 0.3, 1200, (g) => { g.translate(0, -0.1); manggaDraw(g, 0.105, name === 'manggaM' ? 'matang' : name === 'manggaG' ? 'gigit' : 'mentah'); });   // mangga (v6.6): a mango on the fist: green, bitten, ripe
    case 'jambu': return mk('prop:jambu', 0.36, 0.4, 0.18, 0.28, 1200, (g) => { g.translate(0, -0.085); jambuDraw(g, 0.1); });   // pesan (v6.4): a guava held up in the fist
    case 'lapbasah': return mk('prop:lapbasah', 0.34, 0.3, 0.17, 0.12, 1100, (g) => { rawInk++; g.lineJoin = 'round'; const P = () => { g.moveTo(-0.115, -0.05); g.quadraticCurveTo(0, -0.085, 0.115, -0.05); g.quadraticCurveTo(0.135, 0.02, 0.112, 0.082); g.quadraticCurveTo(0, 0.108, -0.112, 0.082); g.quadraticCurveTo(-0.135, 0.02, -0.115, -0.05); g.closePath(); }; g.beginPath(); P(); g.lineWidth = 0.022; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#f4fcff'; g.fill(); g.save(); g.beginPath(); P(); g.clip(); g.fillStyle = '#5ac8f0'; g.fillRect(-0.2, 0.034, 0.4, 0.022); g.fillStyle = 'rgba(120,200,235,.45)'; g.fillRect(-0.2, 0.066, 0.4, 0.06); g.restore(); g.beginPath(); g.moveTo(-0.04, -0.06); g.quadraticCurveTo(-0.05, -0.02, -0.02, 0.01); g.lineWidth = 0.008; g.strokeStyle = 'rgba(60,110,140,.7)'; g.stroke();
      for (const [x, y] of [[-0.06, 0.128], [0.05, 0.138]]) { g.beginPath(); g.moveTo(x, y - 0.024); g.quadraticCurveTo(x + 0.018, y + 0.008, x, y + 0.016); g.quadraticCurveTo(x - 0.018, y + 0.008, x, y - 0.024); fillInk(g, '#5ac8f0', 0.007); } rawInk--; });   // a wet folded cloth, two drops
    case 'jagungD': return mk('prop:jagungD', 0.2, 0.44, 0.1, 0.32, 1100, (g) => { g.rotate(Math.PI / 2 - 0.12); g.translate(0.02, 0); jagungDraw(g, true); });   // the same cob upright, hugged to the chest
    case 'jaring': return mk('prop:jaring', 0.56, 1.0, 0.24, 0.82, 900, (g) => {   // hutan (v6.0): a butterfly net held up: a bamboo pole, a red hoop, a white bag blown to one side
      g.beginPath(); g.moveTo(0, 0.14); g.lineTo(0, -0.42); g.lineWidth = 0.034; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.021; g.strokeStyle = '#e0b860'; g.stroke();
      const B = () => { g.moveTo(-0.13, -0.57); g.quadraticCurveTo(-0.12, -0.36, 0.1, -0.4); g.quadraticCurveTo(0.3, -0.42, 0.27, -0.52); g.quadraticCurveTo(0.2, -0.5, 0.13, -0.57); g.closePath(); }; g.beginPath(); B(); g.fillStyle = 'rgba(255,255,255,.96)'; g.fill(); g.save(); g.beginPath(); B(); g.clip(); g.lineWidth = 0.005; g.strokeStyle = '#9ab4c8'; for (let i = -8; i < 12; i++) { g.beginPath(); g.moveTo(i * 0.04, -0.7); g.lineTo(i * 0.04 + 0.16, -0.3); g.moveTo(i * 0.04 + 0.16, -0.7); g.lineTo(i * 0.04, -0.3); g.stroke(); } g.restore(); g.beginPath(); B(); g.lineWidth = 0.012; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.ellipse(0, -0.57, 0.135, 0.05, 0, 0, 7); g.lineWidth = 0.04; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.022; g.strokeStyle = '#f0402e'; g.stroke(); });
    case 'pisangK': case 'pisangG': case 'pisangH': case 'pisangI': return mk('prop:' + name, 0.34, 0.44, 0.17, 0.28, 1000, (g) => pisangDraw(g, ({pisangK: 'kupas', pisangG: 'gigit', pisangH: 'separuh', pisangI: 'kulit'} as Record<string, PisangK>)[name], 1.12));   // monyet (v5.9)
    case 'topiT': return mk('prop:topiT', 0.84, 0.44, 0.42, 0.33, 1000, (g) => topiBungaDraw(g, 0.27, -0.03));   // Tini's hat held by its brim
    case 'piringP': return mk('prop:piringP', 0.42, 0.2, 0.04, 0.1, 900, (g) => { g.beginPath(); g.ellipse(0.17, -0.01, 0.19, 0.05, 0, 0, 7); fillInk(g, '#ffffff', 0.011); g.beginPath(); g.ellipse(0.17, -0.014, 0.13, 0.03, 0, 0, 7); g.lineWidth = 0.007; g.strokeStyle = '#3f8fd0'; g.stroke(); });
    case 'ceker': return mk('prop:ceker', 0.24, 0.32, 0.12, 0.23, 1000, (g) => cekerDraw(g, false, 1.08));
    case 'tulangceker': return mk('prop:tulangceker', 0.24, 0.32, 0.12, 0.23, 1000, (g) => cekerDraw(g, true, 1.0));
    case 'mangkukceker': return mk('prop:mangkukceker', 0.5, 0.52, 0.06, 0.33, 900, (g) => { g.translate(0.17, -0.03); mangkukDraw(g, 0.17); });   // held at its left rim
    case 'bukuCakar': case 'bukuRapi': case 'bukuSampul': case 'bukuPolos': return mk('prop:' + name, 0.56, 0.4, 0.05, 0.23, 1300, (g) => { g.translate(0.2, -0.03); bukuDraw(g, 0.44, 0.3, name); });   // ceker: the open book, held at its left edge (left hand)
    case 'sendoksayur': return mk('prop:sendoksayur', 0.14, 0.42, 0.07, 0.06, 900, (g) => { g.beginPath(); g.rect(-0.011, -0.05, 0.022, 0.3); fillInk(g, '#c9ccd2', 0.006); g.beginPath(); g.ellipse(0, 0.28, 0.052, 0.045, 0, 0, 7); fillInk(g, '#c9ccd2', 0.008); });
    case 'panci': return mk('prop:panci', 0.42, 0.3, 0.03, 0.12, 900, (g) => {   // aluminium pot held by its side handle
      g.beginPath(); g.rect(-0.02, -0.02, 0.07, 0.035); fillInk(g, '#3a2a24', 0.006);
      const P = () => { g.moveTo(0.04, -0.07); g.lineTo(0.34, -0.07); g.lineTo(0.33, 0.1); g.quadraticCurveTo(0.19, 0.13, 0.05, 0.1); g.closePath(); };
      g.beginPath(); P(); fillInk(g, steel); celBand(g, P, 0.04, 0, '#aab0ba'); g.beginPath(); P(); inkS(g);
      g.beginPath(); g.ellipse(0.19, -0.07, 0.15, 0.025, 0, 0, 7); fillInk(g, '#e4e6ea', 0.007);
      g.beginPath(); g.moveTo(0.09, -0.02); g.lineTo(0.12, 0.07); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.6)'; g.stroke(); });
    case 'wajan': return mk('prop:wajan', 0.62, 0.24, 0.03, 0.08, 900, (g) => {   // black iron wok on a wooden handle
      g.beginPath(); g.rect(-0.02, -0.018, 0.2, 0.036); fillInk(g, '#8a5a32', 0.006);
      const P = () => { g.moveTo(0.17, -0.04); g.lineTo(0.58, -0.04); g.quadraticCurveTo(0.56, 0.11, 0.375, 0.12); g.quadraticCurveTo(0.19, 0.11, 0.17, -0.04); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#3a3a40'); g.beginPath(); g.ellipse(0.375, -0.04, 0.205, 0.03, 0, 0, 7); fillInk(g, '#5a5a62', 0.007);
      g.beginPath(); g.moveTo(0.26, 0.0); g.quadraticCurveTo(0.3, 0.07, 0.36, 0.08); g.lineWidth = 0.01; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); });
    case 'tutup': return mk('prop:tutup', 0.34, 0.34, 0.17, 0.17, 900, (g) => {   // pot lid seen face-on (a cymbal), grip = knob
      g.beginPath(); g.arc(0, 0, 0.15, 0, 7); fillInk(g, '#d8dbe0'); g.beginPath(); g.arc(0, 0, 0.11, 0, 7); g.lineWidth = 0.006; g.strokeStyle = 'rgba(36,23,38,.35)'; g.stroke();
      g.beginPath(); g.arc(-0.05, -0.05, 0.05, 3.3, 4.6); g.lineWidth = 0.014; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); g.beginPath(); g.arc(0, 0, 0.03, 0, 7); fillInk(g, '#3a2a24', 0.006); });
    case 'ember': return mk('prop:ember', 0.36, 0.4, 0.18, 0.03, 900, (g) => {   // plastic bucket hanging from its bail
      g.beginPath(); g.arc(0, 0.13, 0.13, Math.PI * 1.08, Math.PI * 1.92); g.lineWidth = 0.02; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.009; g.strokeStyle = '#2f6fb0'; g.stroke();
      const P = () => { g.moveTo(-0.15, 0.12); g.lineTo(0.15, 0.12); g.lineTo(0.12, 0.36); g.lineTo(-0.12, 0.36); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#2f8ad0'); celBand(g, P, 0.03, 0, '#a8c8e8'); g.beginPath(); P(); inkS(g); g.beginPath(); g.rect(-0.16, 0.11, 0.32, 0.03); fillInk(g, '#2f6fb0', 0.007); });
    case 'kaleng': case 'kalengBuka': return mk('prop:' + name, 0.3, 0.34, 0.15, 0.17, 900, (g) => {   // square kerupuk tin with a round glass window
      g.scale(0.66, 0.66);
      const P = () => { g.rect(-0.17, -0.18, 0.34, 0.38); };
      g.beginPath(); P(); fillInk(g, '#e8402a'); g.beginPath(); g.rect(-0.17, -0.18, 0.34, 0.06); fillInk(g, '#f2b234', 0.007);
      g.beginPath(); g.arc(0, 0.04, 0.11, 0, 7); fillInk(g, '#f4eedc', 0.008);
      for (const [x, y, r] of [[-0.04, 0.0, 0.045], [0.04, 0.03, 0.05], [-0.02, 0.08, 0.05], [0.05, 0.1, 0.035]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, r, 0, 7); fillInk(g, '#f8e6b8', 0.004); }
      g.beginPath(); g.arc(-0.04, -0.01, 0.07, 3.4, 4.4); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke();
      if (name === 'kalengBuka') { g.beginPath(); g.rect(-0.2, -0.26, 0.4, 0.05); fillInk(g, '#f2b234', 0.007); for (const [x, y] of [[-0.09, -0.21], [0.02, -0.23], [0.1, -0.2]]) { g.beginPath(); g.moveTo(x - 0.04, y); g.lineTo(x, y - 0.03); g.lineTo(x + 0.05, y - 0.005); g.lineTo(x + 0.01, y + 0.02); g.closePath(); fillInk(g, '#f8e6b8', 0.004); } } });
    case 'kendi': return mk('prop:kendi', 0.36, 0.46, 0.18, 0.06, 900, (g) => {   // clay jug of the water of immortality, glowing at the spout
      g.beginPath(); g.arc(0, -0.04, 0.07, 0, 7); g.fillStyle = 'rgba(200,255,255,.45)'; g.fill();
      const P = () => { g.moveTo(-0.035, -0.03); g.lineTo(0.035, -0.03); g.lineTo(0.03, 0.08); g.bezierCurveTo(0.2, 0.1, 0.18, 0.36, 0, 0.37); g.bezierCurveTo(-0.18, 0.36, -0.2, 0.1, -0.03, 0.08); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#c8783a'); celBand(g, P, 0.04, 0, '#e0a070'); g.beginPath(); P(); inkS(g);
      g.beginPath(); g.moveTo(-0.12, 0.2); g.quadraticCurveTo(0, 0.24, 0.12, 0.2); g.lineWidth = 0.014; g.strokeStyle = '#e8c060'; g.stroke(); });
    case 'kerupuk': return mk('prop:kerupuk', 0.2, 0.2, 0.06, 0.1, 900, (g) => {   // a broken piece of kerupuk
      g.beginPath(); g.moveTo(0.0, -0.05); g.lineTo(0.1, -0.07); g.lineTo(0.14, 0.0); g.lineTo(0.09, 0.06); g.lineTo(0.03, 0.04); g.closePath(); fillInk(g, '#f8e6b8', 0.007);
      for (const [x, y] of [[0.05, -0.02], [0.09, 0.02], [0.06, 0.01]]) { g.beginPath(); g.arc(x, y, 0.006, 0, 7); g.fillStyle = 'rgba(200,140,60,.6)'; g.fill(); } });
    case 'senter': return mk('prop:senter', 0.3, 0.12, 0.03, 0.06, 900, (g) => {
      g.beginPath(); g.rect(-0.02, -0.025, 0.18, 0.05); fillInk(g, '#2a3a5a', 0.006); g.beginPath(); g.rect(0.15, -0.04, 0.06, 0.08); fillInk(g, '#c9ccd2', 0.006); g.beginPath(); g.rect(0.205, -0.03, 0.012, 0.06); g.fillStyle = '#fff6c0'; g.fill(); });
    case 'tongkat': return mk('prop:tongkat', 0.12, 1.16, 0.06, 0.42, 900, (g) => {   // beringin: a goat herder's long bamboo stick, held a third of the way down
      g.beginPath(); g.moveTo(0, -0.4); g.lineTo(0, 0.72); g.lineWidth = 0.034; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.022; g.strokeStyle = '#c8a458'; g.stroke();
      for (const y of [-0.22, 0.12, 0.45]) { g.beginPath(); g.moveTo(-0.017, y); g.lineTo(0.017, y); g.lineWidth = 0.006; g.strokeStyle = INK; g.stroke(); } });
    case 'sapu': return mk('prop:sapu', 0.5, 1.04, 0.25, 0.3, 900, (g) => {   // nisan: sapu lidi, a bundle of palm-rib sticks tied at the grip, fanning out at the bottom
      for (let i = -7; i <= 7; i++) { g.beginPath(); g.moveTo(i * 0.003, -0.28); g.lineTo(i * 0.004, 0.32); g.quadraticCurveTo(i * 0.012, 0.5, i * 0.016, 0.72); g.lineWidth = 0.007; g.strokeStyle = INK; g.stroke();
        g.lineWidth = 0.0035; g.strokeStyle = i % 2 ? '#d8b86a' : '#c8a458'; g.stroke(); }
      for (const y of [-0.05, 0.28]) { g.beginPath(); g.rect(-0.03, y, 0.06, 0.035); fillInk(g, '#8a4a2a', 0.005); } });
    case 'bunga': return mk('prop:bunga', 0.3, 0.2, 0.15, 0.12, 900, (g) => {   // nisan: a small woven bowl of flower petals (tabur bunga): red, white, yellow
      g.beginPath(); g.moveTo(-0.12, -0.03); g.lineTo(0.12, -0.03); g.quadraticCurveTo(0.11, 0.06, 0.0, 0.065); g.quadraticCurveTo(-0.11, 0.06, -0.12, -0.03); g.closePath(); fillInk(g, '#b88a4a', 0.006);
      for (const [x, y, c] of [[-0.08, -0.04, '#e8304a'], [-0.04, -0.06, '#fbf6ea'], [0.0, -0.045, '#f2c234'], [0.045, -0.06, '#e8304a'], [0.085, -0.04, '#fbf6ea'], [-0.02, -0.075, '#e8304a'], [0.03, -0.035, '#fbf6ea']] as [number, number, string][]) {
        g.beginPath(); g.arc(x, y, 0.022, 0, 7); fillInk(g, c, 0.004); } });
    // ---- biji (engine v4.1): a watermelon slice (red flesh, black seeds, green rind), and the eaten rind ----
    // ---- nasi (engine v3.6): a piece of tempe goreng, a small eating spoon, a phone (drama on screen), a crumpled tissue, a bundle of rice seedlings ----
    case 'tempe': return mk('prop:tempe', 0.16, 0.12, 0.03, 0.06, 900, (g) => {
      g.beginPath(); g.rect(0.0, -0.035, 0.11, 0.07); fillInk(g, '#b8782a', 0.006);
      for (const [x, y] of [[0.02, -0.015], [0.05, 0.01], [0.08, -0.02], [0.035, 0.02], [0.09, 0.015]]) { g.beginPath(); g.ellipse(x, y, 0.009, 0.006, 0, 0, 7); g.fillStyle = '#e8c070'; g.fill(); } });
    case 'sendokk': return mk('prop:sendokk', 0.06, 0.2, 0.03, 0.03, 900, (g) => {
      g.beginPath(); g.rect(-0.006, -0.02, 0.012, 0.12); fillInk(g, steel, 0.004); g.beginPath(); g.ellipse(0, 0.12, 0.02, 0.03, 0, 0, 7); fillInk(g, steel, 0.005);
      g.beginPath(); g.ellipse(-0.004, 0.115, 0.008, 0.014, 0, 0, 7); g.fillStyle = 'rgba(255,255,255,.7)'; g.fill(); });
    case 'hp': return mk('prop:hp', 0.19, 0.34, 0.095, 0.03, 900, (g) => {   // held at its lower end, the phone stands up out of the fist (+y), screen to the viewer
      g.scale(1.55, 1.55);
      g.beginPath(); g.rect(-0.04, 0.005, 0.08, 0.17); fillInk(g, '#22222a', 0.006);
      g.beginPath(); g.rect(-0.032, 0.015, 0.064, 0.15); g.fillStyle = '#ff9ad0'; g.fill();
      g.beginPath(); g.ellipse(0, 0.09, 0.02, 0.026, 0, 0, 7); g.fillStyle = '#3a8acb'; g.fill(); g.beginPath(); g.ellipse(0, 0.085, 0.013, 0.017, 0, 0, 7); g.fillStyle = '#e8b48a'; g.fill();
      g.fillStyle = '#241726'; g.beginPath(); g.ellipse(-0.005, 0.09, 0.002, 0.003, 0, 0, 7); g.ellipse(0.005, 0.09, 0.002, 0.003, 0, 0, 7); g.fill();
      g.fillStyle = '#9fd8f0'; g.beginPath(); g.ellipse(-0.006, 0.08, 0.002, 0.004, 0, 0, 7); g.ellipse(0.006, 0.08, 0.002, 0.004, 0, 0, 7); g.fill(); });
    case 'tisu': return mk('prop:tisu', 0.12, 0.12, 0.03, 0.06, 900, (g) => {
      g.beginPath(); g.moveTo(0.0, 0.0); g.lineTo(0.03, -0.04); g.lineTo(0.07, -0.03); g.lineTo(0.09, 0.0); g.lineTo(0.07, 0.04); g.lineTo(0.03, 0.035); g.closePath(); fillInk(g, '#fbfaf6', 0.006);
      g.beginPath(); g.moveTo(0.03, -0.02); g.lineTo(0.06, 0.01); g.moveTo(0.045, 0.025); g.lineTo(0.07, -0.01); g.lineWidth = 0.003; g.strokeStyle = 'rgba(120,130,150,.6)'; g.stroke(); });
    case 'bibit': return mk('prop:bibit', 0.14, 0.3, 0.07, 0.27, 900, (g) => {   // a bundle of rice seedlings held at the roots
      for (const a of [-0.35, -0.15, 0.05, 0.25, 0.4]) { g.beginPath(); g.moveTo(0, 0.0); g.quadraticCurveTo(a * 0.1, -0.12, a * 0.18, -0.24); g.lineWidth = 0.008; g.strokeStyle = '#5cb84a'; g.stroke(); }
      g.beginPath(); g.ellipse(0, -0.01, 0.025, 0.02, 0, 0, 7); fillInk(g, '#8a6a3a', 0.004); });
    // ---- keramas (engine v5.2) ----
    case 'sampo': return mk('prop:sampo', 0.2, 0.36, 0.1, 0.24, 1100, (g) => {   // a green shampoo bottle gripped at its middle, SAMPO on the label
      g.beginPath(); g.rect(-0.028, -0.205, 0.056, 0.06); fillInk(g, '#ffffff', 0.007); g.beginPath(); g.moveTo(0.0, -0.205); g.lineTo(0.0, -0.225); g.lineTo(0.05, -0.225); g.lineWidth = 0.02; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.009; g.strokeStyle = '#fff'; g.stroke();
      const P = () => { g.moveTo(-0.045, -0.15); g.lineTo(0.045, -0.15); g.quadraticCurveTo(0.082, -0.12, 0.08, -0.07); g.lineTo(0.074, 0.09); g.quadraticCurveTo(0, 0.112, -0.074, 0.09); g.lineTo(-0.08, -0.07); g.quadraticCurveTo(-0.082, -0.12, -0.045, -0.15); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#3fbf5a'); celBand(g, P, 0.02, 0, '#a8d8b0'); g.beginPath(); P(); inkS(g, 0.01); g.beginPath(); g.rect(-0.077, -0.075, 0.154, 0.075); fillInk(g, '#fffbe8', 0.006); g.font = `900 0.044px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1f7a3a'; g.fillText('SAMPO', 0, -0.036);
      g.beginPath(); g.moveTo(-0.055, -0.1); g.lineTo(-0.05, -0.12); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke(); });
    case 'baskom': return mk('prop:baskom', 0.62, 0.3, 0.04, 0.07, 900, (g) => {   // a blue plastic basin held by its rim (left hand), the bowl toward the body
      const P = () => { g.moveTo(-0.02, 0.0); g.lineTo(0.54, 0.0); g.quadraticCurveTo(0.5, 0.17, 0.4, 0.19); g.lineTo(0.12, 0.19); g.quadraticCurveTo(0.02, 0.17, -0.02, 0.0); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#3a8fe0'); celBand(g, P, 0.035, 0, '#a8c4e4'); g.beginPath(); P(); inkS(g); g.beginPath(); g.ellipse(0.26, 0.0, 0.29, 0.034, 0, 0, 7); fillInk(g, '#6ab4f4', 0.009); g.beginPath(); g.ellipse(0.26, 0.006, 0.24, 0.02, 0, 0, 7); g.fillStyle = '#2a6fb8'; g.fill(); });
    case 'karung': return mk('prop:karung', 0.62, 0.7, 0.31, 0.1, 900, (g) => {   // jendela: a thief's full sack hanging from the fist, tied at the neck, one patch
      const P = () => { g.moveTo(-0.06, 0.03); g.bezierCurveTo(-0.3, 0.1, -0.32, 0.5, -0.16, 0.55); g.quadraticCurveTo(0.02, 0.6, 0.18, 0.54); g.bezierCurveTo(0.32, 0.46, 0.27, 0.1, 0.06, 0.03); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#c89a5a', 0.013); celBand(g, P, 0.05, 0, '#c0a890'); g.beginPath(); P(); inkS(g, 0.013);
      g.beginPath(); g.moveTo(-0.07, 0.03); g.lineTo(-0.11, -0.07); g.lineTo(-0.03, -0.045); g.lineTo(0.02, -0.085); g.lineTo(0.05, -0.04); g.lineTo(0.11, -0.06); g.lineTo(0.07, 0.03); g.closePath(); fillInk(g, '#d8ac6a', 0.011); g.beginPath(); g.rect(-0.075, 0.012, 0.15, 0.03); fillInk(g, '#8a3a2a', 0.008);
      g.save(); g.translate(0.05, 0.33); g.rotate(0.15); g.beginPath(); g.rect(-0.075, -0.07, 0.15, 0.14); fillInk(g, '#a8743a', 0.008); g.restore(); });
    case 'karungK': return mk('prop:karungK', 0.5, 0.42, 0.25, 0.07, 1100, (g) => { g.scale(0.76, 0.58);   // jendela: a thief's full sack hanging from the fist, tied at the neck, one patch
      const P = () => { g.moveTo(-0.06, 0.03); g.bezierCurveTo(-0.3, 0.1, -0.32, 0.5, -0.16, 0.55); g.quadraticCurveTo(0.02, 0.6, 0.18, 0.54); g.bezierCurveTo(0.32, 0.46, 0.27, 0.1, 0.06, 0.03); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#c89a5a', 0.013); celBand(g, P, 0.05, 0, '#c0a890'); g.beginPath(); P(); inkS(g, 0.013);
      g.beginPath(); g.moveTo(-0.07, 0.03); g.lineTo(-0.11, -0.07); g.lineTo(-0.03, -0.045); g.lineTo(0.02, -0.085); g.lineTo(0.05, -0.04); g.lineTo(0.11, -0.06); g.lineTo(0.07, 0.03); g.closePath(); fillInk(g, '#d8ac6a', 0.011); g.beginPath(); g.rect(-0.075, 0.012, 0.15, 0.03); fillInk(g, '#8a3a2a', 0.008);
      g.save(); g.translate(0.05, 0.33); g.rotate(0.15); g.beginPath(); g.rect(-0.075, -0.07, 0.15, 0.14); fillInk(g, '#a8743a', 0.008); g.restore(); });
    case 'pgoreng': return mk('prop:pgoreng', 0.3, 0.18, 0.15, 0.09, 1200, (g) => {   // jendela: one piece of pisang goreng (crisp golden batter)
      g.rotate(-0.25); const P = () => { g.moveTo(-0.11, 0.0); g.bezierCurveTo(-0.12, -0.05, -0.05, -0.06, -0.02, -0.045); g.bezierCurveTo(0.02, -0.065, 0.1, -0.05, 0.115, 0.0); g.bezierCurveTo(0.12, 0.05, 0.05, 0.055, 0.0, 0.045); g.bezierCurveTo(-0.05, 0.06, -0.11, 0.045, -0.11, 0.0); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#f2a52e', 0.011); g.fillStyle = '#ffcf6a'; g.beginPath(); g.ellipse(-0.03, -0.018, 0.045, 0.014, 0, 0, 7); g.fill(); g.fillStyle = '#c87818'; for (const [x, y] of [[0.05, 0.015], [-0.06, 0.02], [0.02, 0.025], [0.075, -0.012]]) { g.beginPath(); g.arc(x, y, 0.007, 0, 7); g.fill(); } });
    case 'gayung': return mk('prop:gayung', 0.46, 0.26, 0.41, 0.08, 1000, (g) => {   // a pink water dipper held at the end of its handle; the cup points away from the holder (right hand)
      g.scale(-1, 1); g.beginPath(); g.rect(-0.02, -0.018, 0.2, 0.036); fillInk(g, '#ff7ab0', 0.007); const P = () => { g.moveTo(0.16, -0.05); g.lineTo(0.38, -0.05); g.lineTo(0.355, 0.13); g.lineTo(0.185, 0.13); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#ff7ab0'); celBand(g, P, 0.025, 0, '#e0b0c8'); g.beginPath(); P(); inkS(g, 0.011); g.beginPath(); g.ellipse(0.27, -0.05, 0.112, 0.02, 0, 0, 7); fillInk(g, '#8fd4f4', 0.007); });
    case 'gayungT': return mk('prop:gayungT', 0.46, 0.42, 0.42, 0.34, 1000, (g) => {   // the dipper raised and tipped: the handle goes up and outward, the cup is turned over to pour (its lip at (-0.33, -0.1))
      g.scale(-1, 1); g.save(); g.rotate(-0.62); g.beginPath(); g.rect(-0.02, -0.018, 0.2, 0.036); fillInk(g, '#ff7ab0', 0.007); g.translate(0.2, 0); g.rotate(1.35); const P = () => { g.moveTo(-0.075, -0.1); g.lineTo(0.09, -0.1); g.lineTo(0.07, 0.07); g.lineTo(-0.055, 0.07); g.closePath(); }; g.beginPath(); P(); fillInk(g, '#ff7ab0'); celBand(g, P, 0.025, 0, '#e0b0c8'); g.beginPath(); P(); inkS(g, 0.011); g.beginPath(); g.ellipse(0.008, -0.1, 0.084, 0.018, 0, 0, 7); fillInk(g, '#8fd4f4', 0.007); g.restore(); });
    case 'kalender': return mk('prop:kalender', 0.62, 0.78, 0.04, 0.5, 900, (g) => { g.translate(0.27, -0.12); kalenderDraw(g, 0.52, 0.66); });   // the wall calendar held up at its left edge (left hand)
    case 'ijuk': return mk('prop:ijuk', 0.36, 0.52, 0.18, 0.15, 1000, (g) => {   // a fistful of long dark palm fibres (it looks just like hair)
      const rnd = (i: number) => hash(i * 3.7 + 1.3); g.lineCap = 'round'; for (const [w, c] of [[0.02, INK], [0.009, '#33201a']] as [number, string][]) for (let i = 0; i < 26; i++) { const a = (i / 25 - 0.5) * 2, l = 0.24 + 0.09 * rnd(i); g.beginPath(); g.moveTo(a * 0.018, -0.02); g.bezierCurveTo(a * 0.05, 0.08, a * 0.1 + 0.02 * (rnd(i + 40) - 0.5), l * 0.7, a * 0.135 + 0.03 * (rnd(i + 9) - 0.5), l); g.lineWidth = w; g.strokeStyle = c; g.stroke(); if (i % 2 === 0) { g.beginPath(); g.moveTo(a * 0.018, 0.0); g.quadraticCurveTo(a * 0.05, -0.06, a * 0.075, -0.1 - 0.03 * rnd(i + 5)); g.stroke(); } }
      for (let i = 0; i < 6; i++) { const a = (i / 5 - 0.5) * 1.7; g.beginPath(); g.moveTo(a * 0.02, 0.02); g.quadraticCurveTo(a * 0.07, 0.12, a * 0.11, 0.22); g.lineWidth = 0.004; g.strokeStyle = '#7a5444'; g.stroke(); } });
    case 'spons': return mk('prop:spons', 0.24, 0.26, 0.12, 0.19, 1100, (g) => {   // cermin: a round fluffy powder puff held by its ribbon loop, powder on it
      g.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = i % 2 ? 0.071 : 0.08; g.lineTo(Math.cos(a) * r, -0.085 + Math.sin(a) * r); } g.closePath(); fillInk(g, '#ffd9e6', 0.008); g.beginPath(); g.arc(0, -0.092, 0.045, 0, 7); g.fillStyle = '#ffffff'; g.fill();
      g.beginPath(); g.moveTo(-0.045, -0.02); g.quadraticCurveTo(0, 0.02, 0.045, -0.02); g.lineTo(0.04, 0.012); g.quadraticCurveTo(0, 0.05, -0.04, 0.012); g.closePath(); fillInk(g, '#ff5f8f', 0.007); });
    case 'senterB': return mk('prop:senterB', 0.38, 0.16, 0.05, 0.08, 1000, (g) => {   // cermin: a big torch, switched on
      g.beginPath(); g.rect(-0.03, -0.03, 0.19, 0.06); fillInk(g, '#e8402a', 0.008); g.beginPath(); g.moveTo(0.16, -0.032); g.lineTo(0.225, -0.058); g.lineTo(0.225, 0.058); g.lineTo(0.16, 0.032); g.closePath(); fillInk(g, '#c9ccd2', 0.008); g.beginPath(); g.ellipse(0.23, 0, 0.018, 0.055, 0, 0, 7); fillInk(g, '#fff6b0', 0.006); g.beginPath(); g.rect(0.05, -0.042, 0.04, 0.014); g.fillStyle = '#ffd23a'; g.fill(); });
    case 'sisirA': return mk('prop:sisirA', 0.3, 0.2, 0.15, 0.1, 1100, (g) => {   // cermin: a comb held at its spine, teeth toward the head (-x)
      for (let i = 0; i < 9; i++) { g.beginPath(); g.rect(-0.075, -0.085 + i * 0.019, 0.07, 0.0105); fillInk(g, '#ffd98a', 0.004); } g.beginPath(); g.rect(-0.012, -0.095, 0.034, 0.18); fillInk(g, '#e8954a', 0.008); });
    case 'sisir': return mk('prop:sisir', 0.16, 0.3, 0.08, 0.05, 1100, (g) => {   // a wooden comb held at its end, a few strands caught in it
      for (let i = 0; i < 9; i++) { g.beginPath(); g.rect(-0.07, 0.03 + i * 0.021, 0.075, 0.0115); fillInk(g, '#e8b060', 0.004); } g.beginPath(); g.moveTo(-0.004, -0.03); g.lineTo(0.032, -0.03); g.lineTo(0.032, 0.225); g.lineTo(-0.004, 0.225); g.closePath(); fillInk(g, '#d8954a', 0.008); });
    case 'sapuijukR': return mk('prop:sapuijukR', 0.44, 1.42, 0.22, 0.8, 900, (g) => {   // the broom with a fistful missing from its bristles
      g.beginPath(); g.moveTo(0, -0.78); g.lineTo(0, 0.36); g.lineWidth = 0.05; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.032; g.strokeStyle = '#e8b45a'; g.stroke(); sapuKepala(g, 0.36); });
    case 'sapuijuk': return mk('prop:sapuijuk', 0.44, 1.42, 0.22, 0.8, 900, (g) => {   // sapu (engine v4.2): an indoor broom: long wooden handle, a black ijuk head at the bottom (head on the floor when held at the hip)
      g.beginPath(); g.moveTo(0, -0.78); g.lineTo(0, 0.4); g.lineWidth = 0.046; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.03; g.strokeStyle = '#d8a860'; g.stroke();
      g.beginPath(); g.rect(-0.08, 0.38, 0.16, 0.06); fillInk(g, '#d84a2a', 0.007);
      g.beginPath(); g.moveTo(-0.08, 0.44); g.lineTo(0.08, 0.44); g.lineTo(0.15, 0.6); g.lineTo(-0.15, 0.6); g.closePath(); fillInk(g, '#2a2224', 0.008);
      g.strokeStyle = '#6a5a54'; g.lineWidth = 0.006; for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(i * 0.012, 0.46); g.lineTo(i * 0.025, 0.59); g.stroke(); } });
    case 'esteh': return mk('prop:esteh', 0.16, 0.26, 0.08, 0.13, 900, (g) => {   // kucing: a plastic cup of es teh with a sealed lid and a straw
      g.beginPath(); g.moveTo(0.012, -0.05); g.lineTo(0.03, -0.122); g.lineWidth = 0.012; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.007; g.strokeStyle = '#e8303a'; g.stroke();
      const P = () => { g.moveTo(-0.045, -0.055); g.lineTo(0.045, -0.055); g.lineTo(0.035, 0.075); g.lineTo(-0.035, 0.075); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#b8642a', 0.006);
      for (const [x, y] of [[-0.018, -0.03], [0.014, -0.01], [-0.008, 0.02]]) { g.beginPath(); g.rect(x, y, 0.022, 0.02); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); }
      g.beginPath(); g.moveTo(-0.03, -0.045); g.lineTo(-0.024, 0.06); g.lineWidth = 0.007; g.strokeStyle = 'rgba(255,255,255,.5)'; g.stroke();
      g.beginPath(); g.ellipse(0, -0.055, 0.048, 0.012, 0, 0, 7); fillInk(g, '#e8f0f4', 0.005); });
    // ---- linglung (engine v4.7): a football held under the hand, a school backpack / office bag held by its strap ----
    case 'bolaB': return mk('prop:bolaB', 0.46, 0.46, 0.16, 0.3, 900, (g) => bolaDraw(g, 0.07, -0.07, 0.18, 0.2));   // mandi (v5.4): the real-size football carried on the hip, the hand at its lower side
    case 'kepalnasi': return mk('prop:kepalnasi', 0.2, 0.2, 0.1, 0.16, 1200, (g) => {   // jongkok (v5.6): one clean ball of rice on the fist
      const P = () => { g.moveTo(-0.052, -0.03); g.bezierCurveTo(-0.072, -0.07, -0.05, -0.108, -0.018, -0.106); g.bezierCurveTo(0.012, -0.124, 0.058, -0.104, 0.058, -0.066); g.bezierCurveTo(0.066, -0.04, 0.044, -0.014, 0.0, -0.014); g.quadraticCurveTo(-0.04, -0.012, -0.052, -0.03); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#fffdf6', 0.0085); g.lineCap = 'round'; for (const [x, y, a] of [[-0.026, -0.07, 0.6], [0.008, -0.086, -0.5], [0.03, -0.056, 0.2], [-0.006, -0.046, 1.1]]) { g.beginPath(); g.moveTo(x - Math.cos(a) * 0.006, y - Math.sin(a) * 0.006); g.lineTo(x + Math.cos(a) * 0.006, y + Math.sin(a) * 0.006); g.lineWidth = 0.0045; g.strokeStyle = '#c9b48e'; g.stroke(); } });
    case 'suapnasi': return mk('prop:suapnasi', 0.26, 0.26, 0.13, 0.2, 1100, (g) => {   // mandi (v5.4): a handful of rice heaped on the fingertips (above the fist)
      const C: [number, number, number][] = [[-0.052, -0.066, 0.036], [0.052, -0.066, 0.036], [0, -0.07, 0.044], [-0.028, -0.108, 0.036], [0.03, -0.106, 0.036], [0, -0.13, 0.03]]; const P = () => { g.beginPath(); for (const [x, y, r] of C) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
      P(); g.lineWidth = 0.017; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fffdf6'; g.fill(); g.strokeStyle = 'rgba(190,170,150,.9)'; g.lineWidth = 0.006; for (const [x, y, a] of [[-0.045, -0.075, 0.6], [0.03, -0.1, -0.5], [0.0, -0.06, 0.2]]) { g.beginPath(); g.moveTo(x - Math.cos(a) * 0.012, y - Math.sin(a) * 0.012); g.lineTo(x + Math.cos(a) * 0.012, y + Math.sin(a) * 0.012); g.stroke(); } });
    case 'bola': return mk('prop:bola', 0.24, 0.24, 0.12, 0.02, 900, (g) => {
      g.beginPath(); g.arc(0, 0.1, 0.095, 0, 7); fillInk(g, '#f8f8f4', 0.007);
      for (const [x, y] of [[0, 0.1], [-0.06, 0.05], [0.06, 0.05], [-0.05, 0.16], [0.05, 0.16]]) { g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; g.lineTo(x + Math.cos(a) * 0.022, y + Math.sin(a) * 0.022); } g.closePath(); g.fillStyle = '#241726'; g.fill(); } });
    case 'tas': return mk('prop:tas', 0.28, 0.34, 0.14, 0.02, 900, (g) => {
      g.beginPath(); g.moveTo(-0.04, 0.06); g.quadraticCurveTo(0, -0.01, 0.04, 0.06); g.lineWidth = 0.018; g.strokeStyle = '#1e3a6a'; g.stroke();
      g.beginPath(); g.roundRect(-0.1, 0.05, 0.2, 0.25, 0.04); fillInk(g, '#2a5aa8', 0.007); g.beginPath(); g.roundRect(-0.07, 0.17, 0.14, 0.09, 0.02); fillInk(g, '#3a7ad0', 0.005);
      g.beginPath(); g.moveTo(-0.05, 0.21); g.lineTo(0.05, 0.21); g.lineWidth = 0.008; g.strokeStyle = '#f2b234'; g.stroke(); });
    // ---- payung (engine v4.8): the red umbrella held up by its shaft beside the head (grip = the hand), canopy leaning over the head;
    //      payung0..3 = open, spinning (the panels and ribs turn), payungX0..3 = open with the blue curtain draped over it,
    //      payungB1/B2 = half open, payungT = closed (furled); the baby held in Ibu's arms (bayiG calm, bayiGN0/1 crying, bayiGS smiling) ----
    case 'payung0': case 'payung1': case 'payung2': case 'payung3': case 'payungX0': case 'payungX1': case 'payungX2': case 'payungX3':
    case 'payungB1': case 'payungB2': case 'payungT': return mk('prop:' + name, 1.6, 1.3, 0.48, 1.12, 640, (g) => payungDraw(g, name));
    case 'payungL': return mk('prop:payungL', 1.6, 1.8, 0.48, 1.62, 640, (g) => { g.translate(0, 0); payungDraw(g, 'payungL'); });   // a longer shaft: the canopy sits 0.5 higher (over Ibu's head)
    case 'bayiG': case 'bayiGN0': case 'bayiGN1': case 'bayiGS': return mk('prop:' + name, 0.62, 0.48, 0.1, 0.34, 900, (g) => bayiDraw(g, name));
    // ---- kukusan (engine v4.9): held by its rim, the cone OUTSIDE the hand (away from the body). D = an adult's hand (scale ~0.95), K = a kid's hand (scale 0.63): the same real size; DB = point down (washing, dripping) ----
    case 'kukusanD': return mk('prop:kukusanD', 0.78, 0.62, 0.69, 0.5, 900, (g) => { g.translate(-0.29, 0); kukusanDraw(g, 0.293, 0.415, 0.0095); });
    case 'kukusanI': return mk('prop:kukusanI', 0.78, 0.62, 0.09, 0.5, 900, (g) => { g.translate(0.29, 0); kukusanDraw(g, 0.293, 0.415, 0.0095); });   // the cone INSIDE the hand: held against the body
    case 'kukusanDB': return mk('prop:kukusanDB', 0.78, 0.62, 0.69, 0.12, 900, (g) => { g.translate(-0.29, 0); g.scale(1, -1); kukusanDraw(g, 0.293, 0.415, 0.0095); });
    case 'kukusanK': return mk('prop:kukusanK', 1.1, 0.86, 1.01, 0.7, 800, (g) => { g.translate(-0.435, 0); kukusanDraw(g, 0.442, 0.627, 0.0135); });
    case 'centong': return mk('prop:centong', 0.2, 0.5, 0.1, 0.14, 900, (g) => {   // a long wooden rice paddle, blade down
      g.beginPath(); g.moveTo(0, -0.1); g.lineTo(0, 0.2); g.lineWidth = 0.034; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.02; g.strokeStyle = '#b07a42'; g.stroke();
      g.beginPath(); ell(g, 0, 0.26, 0.045, 0.075); fillInk(g, '#c08a4e', 0.008); });
    case 'piala': return mk('prop:piala2', 0.26, 0.38, 0.13, 0.29, 900, (g) => {   // kuku (v4.7): a small gold trophy held by its stem: cup with handles above the hand, a black base under it
      const G = '#f2c230', D = '#c8901a';
      g.beginPath(); g.rect(-0.05, 0.03, 0.1, 0.05); fillInk(g, '#2a2224', 0.006);
      g.beginPath(); g.rect(-0.035, 0.0, 0.07, 0.03); fillInk(g, D, 0.005);
      g.beginPath(); g.rect(-0.012, -0.08, 0.024, 0.08); fillInk(g, G, 0.005);
      for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 0.075, -0.2, 0.035, 0.045, 0, 0, 7); g.lineWidth = 0.022; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.012; g.strokeStyle = G; g.stroke(); }
      const C = () => { g.moveTo(-0.08, -0.27); g.lineTo(0.08, -0.27); g.quadraticCurveTo(0.08, -0.1, 0.0, -0.085); g.quadraticCurveTo(-0.08, -0.1, -0.08, -0.27); g.closePath(); };
      g.beginPath(); C(); fillInk(g, G, 0.007);
      g.beginPath(); g.moveTo(-0.05, -0.25); g.quadraticCurveTo(-0.05, -0.15, -0.02, -0.12); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.65)'; g.stroke();
      g.beginPath(); g.ellipse(0, -0.27, 0.08, 0.018, 0, 0, 7); fillInk(g, '#f8dc70', 0.005);
      g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.014 : 0.032; g.lineTo(Math.cos(a) * r, -0.185 + Math.sin(a) * r); } g.closePath(); g.fillStyle = '#ffffff'; g.fill(); });
    case 'ikanasin': return mk('prop:ikanasin', 0.14, 0.28, 0.07, 0.03, 900, (g) => {   // kucing: a piece of ikan asin held by its tail, hanging head down
      g.beginPath(); g.moveTo(0, 0.02); g.lineTo(-0.03, -0.015); g.lineTo(0.03, -0.015); g.closePath(); fillInk(g, '#a8906a', 0.005);
      const P = () => { g.moveTo(0, 0.02); g.quadraticCurveTo(0.045, 0.1, 0.03, 0.2); g.quadraticCurveTo(0.0, 0.245, -0.03, 0.2); g.quadraticCurveTo(-0.045, 0.1, 0, 0.02); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#c8b080', 0.006);
      for (const y of [0.07, 0.11, 0.15]) { g.beginPath(); g.moveTo(-0.025, y); g.lineTo(0.025, y + 0.01); g.lineWidth = 0.004; g.strokeStyle = 'rgba(90,60,30,.55)'; g.stroke(); }
      g.beginPath(); g.arc(0.008, 0.205, 0.007, 0, 7); g.fillStyle = INK; g.fill(); });
    case 'semangka': case 'kulit': { const eaten = name === 'kulit'; return mk('prop:' + name, 0.34, 0.24, 0.17, 0.2, 900, (g) => {
      const R = () => { g.moveTo(-0.15, 0.0); g.quadraticCurveTo(0.0, 0.05, 0.15, 0.0); g.lineTo(0.0, -0.19); g.closePath(); };
      g.beginPath(); g.moveTo(-0.16, 0.005); g.quadraticCurveTo(0.0, 0.065, 0.16, 0.005); g.quadraticCurveTo(0.0, 0.03, -0.16, 0.005); g.closePath(); fillInk(g, '#3a8a3a', 0.007);
      g.beginPath(); g.moveTo(-0.145, 0.0); g.quadraticCurveTo(0.0, 0.04, 0.145, 0.0); g.quadraticCurveTo(0.0, 0.022, -0.145, 0.0); g.closePath(); g.fillStyle = '#e8f4c8'; g.fill();
      if (eaten) { g.beginPath(); g.moveTo(-0.13, -0.002); g.quadraticCurveTo(0.0, 0.02, 0.13, -0.002); g.quadraticCurveTo(0.0, -0.03, -0.13, -0.002); g.closePath(); fillInk(g, '#f08a8a', 0.005); return; }
      g.beginPath(); R(); fillInk(g, '#e8303a', 0.007);
      g.beginPath(); g.moveTo(-0.1, -0.01); g.lineTo(0.0, -0.13); g.lineTo(0.0, -0.02); g.closePath(); g.fillStyle = 'rgba(255,150,150,.45)'; g.fill();
      for (const [x, y] of [[-0.07, -0.03], [0.0, -0.05], [0.07, -0.03], [-0.03, -0.09], [0.035, -0.09], [0.0, -0.13]] as [number, number][]) { g.beginPath(); g.ellipse(x, y, 0.009, 0.015, 0, 0, 7); g.fillStyle = '#1e1612'; g.fill(); } }); }
    case 'obor': return mk('prop:obor', 0.22, 1.12, 0.11, 0.98, 900, (g) => {   // magrib: bamboo torch held upright, flame on top (grip near the bottom)
      g.beginPath(); g.rect(-0.022, -0.62, 0.044, 0.74); fillInk(g, '#c8a060', 0.006);
      for (const y of [-0.42, -0.18]) { g.beginPath(); g.moveTo(-0.022, y); g.lineTo(0.022, y); g.lineWidth = 0.006; g.strokeStyle = INK; g.stroke(); }
      g.beginPath(); g.rect(-0.034, -0.68, 0.068, 0.08); fillInk(g, '#5a3a22', 0.006);
      const F = () => { g.moveTo(-0.07, -0.69); g.quadraticCurveTo(-0.09, -0.78, -0.03, -0.84); g.quadraticCurveTo(-0.02, -0.9, 0.0, -0.95); g.quadraticCurveTo(0.03, -0.88, 0.05, -0.82); g.quadraticCurveTo(0.1, -0.76, 0.07, -0.69); g.closePath(); };
      g.beginPath(); F(); fillInk(g, '#ff8a2a', 0.006);
      g.beginPath(); g.moveTo(-0.035, -0.7); g.quadraticCurveTo(-0.04, -0.77, 0.0, -0.85); g.quadraticCurveTo(0.04, -0.77, 0.035, -0.7); g.closePath(); g.fillStyle = '#ffe27a'; g.fill(); });
    // ---- pintu (engine v3.2): a woven basket of rambutans hanging from its handle, a plate of peanuts, a plate of rujak ----
    case 'rambutan': return mk('prop:rambutan', 0.42, 0.42, 0.21, 0.03, 900, (g) => {
      g.beginPath(); g.arc(0, 0.17, 0.15, Math.PI * 1.1, Math.PI * 1.9); g.lineWidth = 0.022; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.011; g.strokeStyle = '#c8a060'; g.stroke();
      for (const [x, y] of [[-0.1, 0.17], [-0.03, 0.15], [0.05, 0.16], [0.11, 0.18], [-0.06, 0.2], [0.02, 0.2], [0.08, 0.21]] as [number, number][]) {
        g.beginPath(); g.arc(x, y, 0.045, 0, 7); fillInk(g, '#d8302a', 0.006);
        for (let k = 0; k < 8; k++) { const a = k * 0.785; g.beginPath(); g.moveTo(x + Math.cos(a) * 0.04, y + Math.sin(a) * 0.04); g.lineTo(x + Math.cos(a) * 0.06, y + Math.sin(a) * 0.06); g.lineWidth = 0.007; g.strokeStyle = '#3f8a3e'; g.stroke(); } }
      const P = () => { g.moveTo(-0.17, 0.2); g.lineTo(0.17, 0.2); g.lineTo(0.13, 0.38); g.lineTo(-0.13, 0.38); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#c8954a');
      for (let y = 0.24; y < 0.37; y += 0.045) { g.beginPath(); g.moveTo(-0.16, y); g.lineTo(0.16, y); g.lineWidth = 0.006; g.strokeStyle = 'rgba(90,50,20,.55)'; g.stroke(); }
      for (let x = -0.13; x < 0.14; x += 0.05) { g.beginPath(); g.moveTo(x, 0.2); g.lineTo(x * 0.8, 0.38); g.lineWidth = 0.005; g.strokeStyle = 'rgba(90,50,20,.45)'; g.stroke(); }
      g.beginPath(); P(); inkS(g); });
    case 'kacang': case 'rujak': return mk('prop:' + name, 0.36, 0.16, 0.03, 0.08, 900, (g) => {   // enamel plate held at the rim, a heap on it
      const rnd = ((s0: number) => () => ((s0 = (s0 * 16807 + 11) % 2147483647) / 2147483647))(name === 'kacang' ? 7 : 13);
      for (let k = 0; k < 11; k++) { const x = 0.07 + rnd() * 0.17, y = -0.015 - rnd() * 0.04;
        if (name === 'kacang') { g.beginPath(); g.ellipse(x, y, 0.024, 0.012, rnd() * 3, 0, 7); fillInk(g, ['#d8b070', '#c89a5a', '#e8c890'][k % 3], 0.004); }
        else { g.beginPath(); g.rect(x - 0.016, y - 0.012, 0.032, 0.024); fillInk(g, ['#8fc050', '#f2d040', '#f0a040', '#e8e0a0'][k % 4], 0.004); } }
      if (name === 'rujak') { g.beginPath(); g.ellipse(0.16, -0.02, 0.05, 0.016, 0, 0, 7); g.fillStyle = 'rgba(120,50,20,.85)'; g.fill(); }
      g.beginPath(); g.ellipse(0.15, 0.0, 0.15, 0.035, 0, 0, 7); fillInk(g, '#f4f0e6', 0.007); g.beginPath(); g.ellipse(0.15, 0.0, 0.15, 0.035, 0, 0, 7); g.lineWidth = 0.008; g.strokeStyle = '#2f6fb0'; g.stroke(); });
    case 'piringnasi3': case 'piringnasi2': case 'piringnasi1': case 'piringnasi0': { const n = +name.slice(-1); return mk('prop:' + name, 0.42, 0.32, 0.04, 0.2, 1000, (g) => { g.translate(0.165, 0); piringNasiDraw(g, n); }); }   // jongkok: a plate of rice and fish held at its left rim, n = how much is left
    case 'emberG': case 'emberK': return mk('prop:' + name, 1.02, 0.84, 0.7, 0.42, 900, (g) => { g.translate(-0.185, -0.012); emberDraw(g, name === 'emberG' ? 1 : 0, 0); });   // the hand holds the rim
    case 'piring': return mk('prop:piring', 0.34, 0.12, 0.03, 0.04, 900, (g) => {   // enamel plate held at the rim
      g.beginPath(); g.ellipse(0.15, 0.0, 0.15, 0.035, 0, 0, 7); fillInk(g, '#f4f0e6', 0.007); g.beginPath(); g.ellipse(0.15, 0.0, 0.15, 0.035, 0, 0, 7); g.lineWidth = 0.008; g.strokeStyle = '#2f6fb0'; g.stroke(); });
    case 'sendok': return mk('prop:sendok', 0.12, 0.42, 0.06, 0.04, 900, (g) => {   // steel ladle (handle along +y from the fist)
      g.beginPath(); g.rect(-0.012, -0.03, 0.024, 0.3); fillInk(g, steel, 0.006); g.beginPath(); g.ellipse(0, 0.3, 0.045, 0.04, 0, 0, 7); fillInk(g, steel, 0.007); g.beginPath(); g.ellipse(0, 0.29, 0.025, 0.018, 0, 0, 7); g.fillStyle = dk; g.fill(); });
    // ---- terasi (engine v5.7): a woven bamboo hand fan (handle along +y from the fist), a skewer with a block of terasi at its end ----
    case 'kipas': return mk('prop:kipas', 0.4, 0.46, 0.2, 0.05, 900, (g) => {
      g.beginPath(); g.rect(-0.016, -0.04, 0.032, 0.17); fillInk(g, '#a8683a', 0.007); const P = () => { g.beginPath(); g.moveTo(-0.05, 0.1); g.quadraticCurveTo(-0.2, 0.16, -0.17, 0.34); g.quadraticCurveTo(0, 0.42, 0.17, 0.34); g.quadraticCurveTo(0.2, 0.16, 0.05, 0.1); g.closePath(); }; P(); fillInk(g, '#f2cf7a', 0.011);
      g.save(); P(); g.clip(); g.lineWidth = 0.016; for (let i = -9; i < 10; i++) { g.strokeStyle = i % 2 ? '#e2a94e' : '#d8453a'; g.beginPath(); g.moveTo(i * 0.05 - 0.2, 0.05); g.lineTo(i * 0.05 + 0.2, 0.45); g.stroke(); } g.strokeStyle = 'rgba(120,60,20,.35)'; g.lineWidth = 0.009; for (let i = -9; i < 10; i++) { g.beginPath(); g.moveTo(i * 0.05 + 0.2, 0.05); g.lineTo(i * 0.05 - 0.2, 0.45); g.stroke(); } g.restore(); P(); g.lineWidth = 0.013; g.strokeStyle = INK; g.stroke(); });
    case 'bajuB': return mk('prop:bajuB', 0.72, 0.72, 0.36, 0.05, 900, (g) => {   // jemur: Awang's favourite shirt, wet, held up by its shoulders
      const I = '#241726'; g.lineJoin = 'round'; g.lineCap = 'round'; const f = (c: string, w = 0.014) => { g.fillStyle = c; g.fill(); g.lineWidth = w; g.strokeStyle = I; g.stroke(); };
      for (const q of [-1, 1]) { g.beginPath(); g.moveTo(q * 0.13, 0.03); g.quadraticCurveTo(q * 0.27, 0.08, q * 0.29, 0.3); g.lineTo(q * 0.19, 0.33); g.quadraticCurveTo(q * 0.17, 0.2, q * 0.12, 0.16); g.closePath(); f('#1f7fe0'); }
      g.beginPath(); g.moveTo(-0.15, 0.02); g.quadraticCurveTo(0, 0.09, 0.15, 0.02); g.quadraticCurveTo(0.19, 0.24, 0.16, 0.5); g.quadraticCurveTo(0.08, 0.54, 0.02, 0.5); g.quadraticCurveTo(-0.08, 0.55, -0.17, 0.5); g.quadraticCurveTo(-0.19, 0.26, -0.15, 0.02); g.closePath(); f('#ffd02e');
      g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.045 : 0.1; g.lineTo(Math.cos(a) * r, 0.28 + Math.sin(a) * r); } g.closePath(); f('#f0342a', 0.011); g.fillStyle = I; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * 0.022, 0.275, 0.009, 0.013, 0, 0, 7); g.fill(); } g.beginPath(); g.arc(0, 0.295, 0.02, 0.3, Math.PI - 0.3); g.lineWidth = 0.008; g.strokeStyle = I; g.stroke();
      for (const [x, y] of [[-0.12, 0.57], [0.04, 0.59], [0.24, 0.41]]) { g.beginPath(); g.moveTo(x, y - 0.035); g.quadraticCurveTo(x + 0.026, y + 0.012, x, y + 0.02); g.quadraticCurveTo(x - 0.026, y + 0.012, x, y - 0.035); g.closePath(); f('#8fdcff', 0.008); } });
    case 'terasi': return mk('prop:terasi', 0.2, 0.46, 0.1, 0.05, 900, (g) => {
      g.beginPath(); g.rect(-0.01, -0.04, 0.02, 0.32); fillInk(g, '#d8a05a', 0.006); g.beginPath(); g.roundRect(-0.07, 0.2, 0.14, 0.17, 0.03); fillInk(g, '#8a3a34', 0.011); g.beginPath(); g.roundRect(-0.045, 0.225, 0.05, 0.05, 0.015); g.fillStyle = '#b8605a'; g.fill(); g.fillStyle = '#5a1f22'; for (const [x, y] of [[0.03, 0.3], [-0.03, 0.32], [0.035, 0.24]]) { g.beginPath(); g.arc(x, y, 0.009, 0, 7); g.fill(); } });
    case 'sutil': return mk('prop:sutil', 0.12, 0.42, 0.06, 0.04, 900, (g) => {   // wok spatula
      g.beginPath(); g.rect(-0.014, -0.03, 0.028, 0.2); fillInk(g, '#8a5a32', 0.006); g.beginPath(); g.rect(-0.01, 0.16, 0.02, 0.08); fillInk(g, steel, 0.005); g.beginPath(); g.moveTo(-0.05, 0.23); g.lineTo(0.05, 0.23); g.lineTo(0.045, 0.33); g.lineTo(-0.045, 0.33); g.closePath(); fillInk(g, steel, 0.007); });
    // ---- cicak (engine v3.3): whiteboard marker, pencil, an open exercise book, a stack of test sheets, the test with a red 100 ----
    case 'spidol': return mk('prop:spidol', 0.1, 0.24, 0.05, 0.04, 900, (g) => {
      g.beginPath(); g.rect(-0.016, -0.03, 0.032, 0.15); fillInk(g, '#f4f0e6', 0.005); g.beginPath(); g.rect(-0.016, 0.1, 0.032, 0.05); fillInk(g, '#2f5fb0', 0.005);
      g.beginPath(); g.moveTo(-0.009, 0.15); g.lineTo(0.009, 0.15); g.lineTo(0.004, 0.18); g.lineTo(-0.004, 0.18); g.closePath(); fillInk(g, '#2f5fb0', 0.004); });
    case 'pensil': return mk('prop:pensil', 0.08, 0.24, 0.04, 0.05, 900, (g) => {
      g.beginPath(); g.rect(-0.011, -0.04, 0.022, 0.15); fillInk(g, '#f2b234', 0.004); g.beginPath(); g.rect(-0.011, -0.05, 0.022, 0.02); fillInk(g, '#e86a8a', 0.004);
      g.beginPath(); g.moveTo(-0.011, 0.11); g.lineTo(0.011, 0.11); g.lineTo(0, 0.15); g.closePath(); fillInk(g, '#f0d8b0', 0.004); g.beginPath(); g.moveTo(-0.004, 0.137); g.lineTo(0.004, 0.137); g.lineTo(0, 0.15); g.closePath(); g.fillStyle = INK; g.fill(); });
    case 'buku': return mk('prop:buku', 0.36, 0.2, 0.03, 0.12, 900, (g) => {   // an open exercise book held at its edge
      g.beginPath(); g.moveTo(0.0, -0.02); g.lineTo(0.15, 0.0); g.lineTo(0.3, -0.02); g.lineTo(0.3, -0.1); g.lineTo(0.15, -0.08); g.lineTo(0.0, -0.1); g.closePath(); fillInk(g, '#f8f6ee', 0.006);
      for (let y = -0.085; y < -0.02; y += 0.016) { g.beginPath(); g.moveTo(0.02, y + 0.004); g.lineTo(0.13, y + 0.016); g.moveTo(0.17, y + 0.016); g.lineTo(0.28, y + 0.004); g.lineWidth = 0.003; g.strokeStyle = 'rgba(47,95,176,.5)'; g.stroke(); }
      g.beginPath(); g.moveTo(0.15, 0.0); g.lineTo(0.15, -0.08); g.lineWidth = 0.005; g.strokeStyle = INK; g.stroke(); });
    // ---- rezeki (engine v3.4): a round tray of kue held level at its rim: klepon (green balls), lapis (layered slices), kue cucur (brown discs) ----
    case 'nampan': return mk('prop:nampan', 0.56, 0.22, 0.03, 0.1, 900, (g) => {
      const kue: [number, number, string][] = [[0.1, -0.03, 'c'], [0.17, -0.035, 'l'], [0.24, -0.03, 'k'], [0.31, -0.035, 'l'], [0.38, -0.03, 'c'], [0.14, -0.075, 'k'], [0.21, -0.08, 'k'], [0.28, -0.075, 'c'], [0.35, -0.075, 'k']];
      for (const [x, y, t] of kue) {
        if (t === 'k') { g.beginPath(); g.arc(x, y, 0.028, 0, 7); fillInk(g, '#5cb84a', 0.005); g.beginPath(); g.arc(x - 0.008, y - 0.006, 0.006, 0, 7); g.fillStyle = '#f4f0e6'; g.fill(); }
        else if (t === 'l') { for (let k = 0; k < 4; k++) { g.beginPath(); g.rect(x - 0.03, y + 0.02 - k * 0.013, 0.06, 0.013); g.fillStyle = k % 2 ? '#f4e6c8' : '#c8402a'; g.fill(); } g.beginPath(); g.rect(x - 0.03, y - 0.032, 0.06, 0.052); g.lineWidth = 0.005; g.strokeStyle = INK; g.stroke(); }
        else { g.beginPath(); g.ellipse(x, y, 0.034, 0.02, 0, 0, 7); fillInk(g, '#8a4a22', 0.005); g.beginPath(); g.ellipse(x, y - 0.004, 0.02, 0.008, 0, 0, 7); g.fillStyle = '#b06a32'; g.fill(); } }
      g.beginPath(); g.ellipse(0.25, 0.0, 0.25, 0.04, 0, 0, 7); fillInk(g, '#c8954a', 0.008);
      g.beginPath(); g.ellipse(0.25, -0.004, 0.2, 0.024, 0, 0, 7); g.lineWidth = 0.006; g.strokeStyle = 'rgba(90,50,20,.5)'; g.stroke(); });
    case 'kertas': case 'nilai100': return mk('prop:' + name, 0.32, 0.4, 0.02, 0.33, 900, (g) => {   // a test sheet held at its lower corner
      g.beginPath(); g.rect(0, -0.32, 0.26, 0.34); fillInk(g, '#fbfaf4', 0.007);
      g.fillStyle = INK; g.font = `900 0.03px ${'"Archivo Black", Impact, sans-serif'}`; g.textAlign = 'left'; g.fillText('ULANGAN', 0.02, -0.28);
      for (let y = -0.24; y < -0.02; y += 0.03) { g.beginPath(); g.moveTo(0.02, y); g.lineTo(name === 'nilai100' ? 0.12 : 0.23, y); g.lineWidth = 0.004; g.strokeStyle = 'rgba(36,23,38,.45)'; g.stroke(); }
      if (name === 'nilai100') { g.save(); g.translate(0.18, -0.15); g.rotate(-0.2); g.strokeStyle = '#d8202a'; g.lineWidth = 0.012; g.beginPath(); g.ellipse(0, 0, 0.075, 0.06, 0, 0, 7); g.stroke();
        g.fillStyle = '#d8202a'; g.font = `900 0.07px ${'"Archivo Black", Impact, sans-serif'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('100', 0, 0.004); g.restore(); } });
    // ---- bantal (engine v3.5): a white bed pillow held at one end, a TV remote, a bunch of betel leaves, a cup of bedak dingin ----
    case 'bantal': return mk('prop:bantal', 0.46, 0.26, 0.02, 0.13, 900, (g) => {
      g.scale(0.74, 0.76);
      const P = () => { g.moveTo(0.02, -0.12); g.quadraticCurveTo(0.3, -0.17, 0.58, -0.12); g.quadraticCurveTo(0.62, 0.0, 0.58, 0.12); g.quadraticCurveTo(0.3, 0.17, 0.02, 0.12); g.quadraticCurveTo(-0.02, 0.0, 0.02, -0.12); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#f6f2ea', 0.008); celBand(g, P, 0.05, 0, '#e2dccc'); g.beginPath(); P(); inkS(g);
      for (let x = 0.12; x < 0.52; x += 0.1) { g.beginPath(); g.arc(x, -0.02 + (x * 7 % 2) * 0.04, 0.018, 0, 7); g.fillStyle = 'rgba(120,170,220,.55)'; g.fill(); } });
    case 'remote': return mk('prop:remote', 0.08, 0.26, 0.04, 0.04, 900, (g) => {
      g.beginPath(); g.rect(-0.025, -0.0, 0.05, 0.22); fillInk(g, '#2a2a30', 0.006);
      g.beginPath(); g.arc(0, 0.185, 0.009, 0, 7); g.fillStyle = '#e8402a'; g.fill();
      for (let y = 0.04; y < 0.15; y += 0.025) for (const x of [-0.011, 0.011]) { g.beginPath(); g.arc(x, y, 0.006, 0, 7); g.fillStyle = '#b8bcc8'; g.fill(); } });
    // ---- bintit (engine v3.6): Mas Bayu's towel hanging from his hand, a bar of soap, a handful of marbles ----
    // ---- pelangi (engine v3.8): Pak Karso's hoe (held upright: the grip at the hands, the blade near the ground, biting forward) and
    //      Joko's stiff crooked index finger poking up out of his fist ----
    case 'cangkul': return mk('prop:cangkul', 0.42, 0.86, 0.08, 0.2, 900, (g) => {
      g.beginPath(); g.rect(-0.018, -0.16, 0.036, 0.74); fillInk(g, '#a8743e', 0.006);
      g.beginPath(); g.moveTo(-0.03, 0.55); g.lineTo(0.3, 0.5); g.lineTo(0.31, 0.62); g.lineTo(-0.03, 0.64); g.closePath(); fillInk(g, '#8a8e98', 0.007);
      g.beginPath(); g.moveTo(0.0, 0.56); g.lineTo(0.28, 0.53); g.lineWidth = 0.012; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
      g.beginPath(); g.ellipse(0.18, 0.64, 0.08, 0.02, 0, 0, 7); g.fillStyle = 'rgba(110,80,50,.7)'; g.fill(); });
    case 'jari': return mk('prop:jari', 0.27, 0.34, 0.1, 0.27, 900, (g) => {
      g.scale(1.7, 1.7);
      const F = () => { g.moveTo(-0.018, -0.01); g.lineTo(-0.022, -0.075); g.quadraticCurveTo(-0.02, -0.1, 0.0, -0.105); g.lineTo(0.055, -0.135); g.quadraticCurveTo(0.075, -0.13, 0.07, -0.11);
        g.lineTo(0.02, -0.08); g.lineTo(0.018, -0.01); g.closePath(); };
      g.beginPath(); F(); fillInk(g, '#b07a52', 0.008);
      g.beginPath(); g.moveTo(-0.016, -0.06); g.lineTo(0.012, -0.06); g.moveTo(0.012, -0.1); g.lineTo(0.03, -0.088); g.lineWidth = 0.004; g.strokeStyle = 'rgba(70,40,20,.6)'; g.stroke();
      g.beginPath(); g.ellipse(0.06, -0.123, 0.009, 0.006, -0.5, 0, 7); g.fillStyle = '#f2d8c4'; g.fill(); });
    case 'handuk': return mk('prop:handuk', 0.3, 0.5, 0.08, 0.03, 900, (g) => {
      const P = () => { g.moveTo(-0.06, -0.01); g.lineTo(0.12, -0.01); g.lineTo(0.14, 0.44); g.quadraticCurveTo(0.03, 0.47, -0.07, 0.43); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#f27a9a', 0.007); for (const y of [0.36, 0.4]) { g.beginPath(); g.moveTo(-0.065, y); g.lineTo(0.135, y); g.lineWidth = 0.012; g.strokeStyle = '#fbe0e8'; g.stroke(); } });
    case 'sabun': return mk('prop:sabun', 0.12, 0.08, 0.06, 0.06, 900, (g) => {
      g.beginPath(); g.rect(-0.04, -0.05, 0.08, 0.04); fillInk(g, '#8fd0f0', 0.005); g.beginPath(); g.arc(-0.02, -0.06, 0.012, 0, 7); g.arc(0.015, -0.065, 0.009, 0, 7); g.fillStyle = '#fff'; g.fill(); });
    case 'sirih': return mk('prop:sirih', 0.26, 0.3, 0.13, 0.04, 900, (g) => {
      for (const [x, y, r] of [[-0.05, 0.12, -0.4], [0.05, 0.13, 0.4], [0, 0.18, 0]] as [number, number, number][]) { g.save(); g.translate(x, y); g.rotate(r);
        g.beginPath(); g.moveTo(0, -0.1); g.quadraticCurveTo(0.075, -0.04, 0, 0.1); g.quadraticCurveTo(-0.075, -0.04, 0, -0.1); g.closePath(); fillInk(g, '#3f9a3a', 0.006);
        g.beginPath(); g.moveTo(0, -0.09); g.lineTo(0, 0.08); g.lineWidth = 0.004; g.strokeStyle = '#8acb6a'; g.stroke(); g.restore(); }
      g.beginPath(); g.rect(-0.012, 0.0, 0.024, 0.05); fillInk(g, '#5a8a3a', 0.004); });
    case 'bedak': return mk('prop:bedak', 0.16, 0.16, 0.08, 0.12, 900, (g) => {
      g.beginPath(); g.moveTo(-0.06, -0.1); g.lineTo(0.06, -0.1); g.lineTo(0.05, 0.0); g.lineTo(-0.05, 0.0); g.closePath(); fillInk(g, '#f2b0c8', 0.006);
      for (const [x, y] of [[-0.03, -0.11], [0.0, -0.12], [0.03, -0.11], [-0.015, -0.13], [0.015, -0.13]]) { g.beginPath(); g.arc(x, y, 0.017, 0, 7); fillInk(g, '#fbfaf2', 0.004); } });
    // ---- pantai (engine v3.6): a lifeguard's whistle, the souvenir kaos (green, a crowned queen's face printed on it) held up ----
    case 'peluit': return mk('prop:peluit', 0.1, 0.06, 0.05, 0.03, 900, (g) => {
      g.beginPath(); g.ellipse(0.01, 0.0, 0.03, 0.022, 0, 0, 7); fillInk(g, '#e8e8f0', 0.005); g.beginPath(); g.rect(-0.045, -0.012, 0.03, 0.02); fillInk(g, '#e8e8f0', 0.005); });
    case 'kaosnyi': return mk('prop:kaosnyi', 0.5, 0.5, 0.25, 0.02, 900, (g) => {
      const P = () => { g.moveTo(-0.13, 0.02); g.lineTo(-0.24, 0.1); g.lineTo(-0.2, 0.18); g.lineTo(-0.13, 0.14); g.lineTo(-0.13, 0.45); g.lineTo(0.13, 0.45); g.lineTo(0.13, 0.14); g.lineTo(0.2, 0.18); g.lineTo(0.24, 0.1); g.lineTo(0.13, 0.02); g.quadraticCurveTo(0, 0.07, -0.13, 0.02); g.closePath(); };
      g.beginPath(); P(); fillInk(g, '#2fa84a', 0.008);
      g.beginPath(); g.ellipse(0, 0.25, 0.07, 0.085, 0, 0, 7); fillInk(g, '#f2d8c0', 0.005);
      g.beginPath(); g.moveTo(-0.06, 0.17); g.lineTo(-0.05, 0.13); g.lineTo(-0.025, 0.16); g.lineTo(0, 0.12); g.lineTo(0.025, 0.16); g.lineTo(0.05, 0.13); g.lineTo(0.06, 0.17); g.closePath(); fillInk(g, '#e8b830', 0.004);
      g.fillStyle = '#1a1214'; for (const x of [-0.025, 0.025]) { g.beginPath(); g.arc(x, 0.24, 0.008, 0, 7); g.fill(); }
      g.beginPath(); g.arc(0, 0.28, 0.02, 0.2, Math.PI - 0.2); g.lineWidth = 0.005; g.strokeStyle = '#a02a2a'; g.stroke(); });
    default: return mk('prop:stick', 0.1, 0.42, 0.05, 0.04, 900, (g) => {   // wooden beater (kentongan / pan)
      g.beginPath(); g.moveTo(-0.014, -0.03); g.lineTo(0.014, -0.03); g.lineTo(0.02, 0.3); g.quadraticCurveTo(0, 0.33, -0.02, 0.3); g.closePath(); fillInk(g, '#a8703a', 0.006); });
  }
}
