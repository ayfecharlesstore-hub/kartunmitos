// STAGE - "Kalau Ada Burung Hantu di Atap, Ada Kabar Buruk". Frame f = voice time f / 30 (frame 0 = the still thumbnail).
// Takes (cut only when time / place changes): malam1 (Friday night on the lane: the roofs, Nenek telling the kids "kata orang tua dulu",
// the owl flies in and lands on Pak Karyo's roof, Bu Karyo pale, Pak Karyo pretends calm, can't sleep) -> pagi (the warung: the
// mothers whisper; the pos ronda: the men wonder) -> malam2 (the owl again) -> malam3 (and again, hooting) -> loteng (Pak Karyo climbs
// into the attic with a torch: dozens of rats, holed rice sacks, the owl at the vent) -> sawah (a rumah burung hantu on a pole, a
// farmer) -> akhir (day: a rumah burung hantu on Pak Karyo's roof, the owl peeking; a rat runs off). Myth framing: "kata orang tua dulu".
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {DARTO, BALAI} from '../../engine/kits/kampung/kampungData';
import {RONDA} from '../04_gerhana/gerhanaData';
import {WORDS} from './timeline';
import {OWL_ROOF, KARYO_N, BUKARYO_N, KARYO_HOUSE, HATCH, KARYO_L, SACKS, VENT, RUBUHA_SAWAH, RUBUHA_ROOF, PETANI} from './hantuData';
import type {OwlP, RatP} from './hantuKit';
export {TOTAL, shotAt};

export type HFx = {night: boolean; owl: OwlP | null; owl2: OwlP | null; rats: RatP[]; beam: {from: V3; to: V3; on: number} | null; rubuha: 'none' | 'sawah' | 'roof'; ronda: boolean};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: HFx};

const F = (s: number) => Math.round(s * 30);
const says = (t: number, a: number, b: number) => WORDS.some(([, s, e]) => s >= a - 0.01 && e <= b + 0.01 && t >= s - 0.03 && t <= e + 0.03);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
type Act = Parameters<typeof seq>[1];

export const T = {kata: 5.58, malam: 11.32, tiba: 13.5, kuk: 14.84, seekor: 16.86, hinggap: 18.04, mata: 19.88, bu: 21.68, pak: 22.94, pakEnd: 24.5, tenang: 24.66, tidur: 26.08,
  pagi: 28.24, ibu: 29.92, bapak: 31.6, kira: 33.36, kiraEnd: 34.9, malam2: 35.04, malam3: 36.88, akhirnya: 38.72, senter: 41.48, ternyata: 42.18, tikus: 44.1, karung: 45.0,
  bukan: 46.52, berburu: 49.44, pemangsa: 50.42, petani: 52.9, sekarang: 55.3, kabar: 58.28, tapi: 60.42};
export const LAND = 17.8;   // the owl lands on the roof ("hinggap")

const SKY_IN: V3 = [3.0, 9.0, -9.0];            // the owl comes in over the roofs from behind the houses
const OWL_FACE: V3 = [OWL_ROOF[0], OWL_ROOF[1] + 0.3, OWL_ROOF[2]];
const BALAI_SEAT: V3 = [BALAI[0] - 0.3, 0, BALAI[2] + 0.05];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sh = shotAt(f).name;
  const fx: HFx = {night: true, owl: null, owl2: null, rats: [], beam: null, rubuha: 'none', ronda: false};
  const add = (who: string, p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: who as any, p, ...seq(f, list), ...o});
  const go = (who: string, path: [number, number, number][], list: Act, o: Partial<PersonP> = {}, wexpr?: Expr) => {
    const s0 = path[0][0], end = path[path.length - 1][0], [x, z] = pathAt(path, f);
    const pre = list.filter(([tt]) => tt < s0), mid = list.filter(([tt]) => tt >= s0 && tt <= end), later = list.filter(([tt]) => tt > end);
    const last = (mid.length ? mid[mid.length - 1] : pre[pre.length - 1]) ?? [0, 'idle', 'neutral'];
    const L: Act = [...(pre.length ? pre : [[0, 'idle', (last[2] ?? 'neutral') as Expr]] as Act), [s0, 'walk', wexpr ?? (mid[0]?.[2] ?? last[2])],
      [end, last[1] === 'walk' ? 'idle' : last[1], last[2]], ...later];
    add(who, [x, 0, z], L, o);
  };

  if (sh === 'thumb') {
    fx.owl = {p: OWL_ROOF, pose: 'stare', s: 0.8};
    add('bukaryo', BUKARYO_N, [[0, 'ears', 'shock']], {gaze: OWL_FACE});
    add('karyo', KARYO_N, [[0, 'point', 'surprised']], {gaze: OWL_FACE, sweat: true});
  } else if (sh === 'malam1') {
    // the owl: flies in at "Tiba-tiba", lands on the roof, stares down, hoots now and then
    if (t >= T.tiba) {
      if (t < LAND) { const u = sm((t - T.tiba) / (LAND - T.tiba)); fx.owl = {p: lerp3(SKY_IN, OWL_ROOF, u), pose: 'fly', s: 0.8, dir: -1}; }
      else fx.owl = {p: OWL_ROOF, pose: t >= T.mata && t < T.bu ? 'stare' : (t >= T.kuk && t < 16.6) || (t > 26.5 && t < 27.4) ? 'hoot' : 'perch', s: 0.62};
    }
    // Nenek on her balai tells two kids "kata orang tua dulu" (the myth), then they hurry in at "kampung sudah sepi"
    if (t < T.malam + 0.9) {
      add('nenek', BALAI_SEAT, [[0, 'idle', 'neutral'], [F(T.kata), 'talk', 'smug'], [F(8.14), 'point', 'worried'], [F(10.1), 'shake', 'worried']], {sit: true, gaze: [BALAI_SEAT[0] + 1.0, 0.7, BALAI_SEAT[2] + 0.9]});
      add('anak1', [BALAI[0] + 0.75, 0, BALAI[2] + 0.95], [[0, 'idle', 'happy'], [F(T.kata), 'idle', 'surprised'], [F(8.6), 'ears', 'shock']], {gaze: [BALAI_SEAT[0], 0.95, BALAI_SEAT[2]]});
      add('anak3', [BALAI[0] + 1.45, 0, BALAI[2] + 0.75], [[0, 'idle', 'happy'], [F(T.kata), 'idle', 'worried'], [F(9.0), 'ears', 'shock']], {gaze: [BALAI_SEAT[0], 0.95, BALAI_SEAT[2]]});
    }
    // Bu Karyo comes out at "Bu Karyo langsung pucat" (door 9.2), Pak Karyo after her; she points up; he pretends calm; then he can't sleep
    if (t >= T.bu - 0.6) go('bukaryo', [[F(T.bu - 0.6), KARYO_HOUSE.door, 0.6], [F(T.bu + 0.5), BUKARYO_N[0], BUKARYO_N[2]]],
      [[0, 'idle', 'shock'], [F(T.bu + 0.5), 'ears', 'shock'], [F(T.pak), 'point', 'shock'], [F(T.tenang), 'ears', 'worried'], [F(T.tidur), 'idle', 'worried']],
      {talk: says(t, T.pak, T.pakEnd), gaze: t < T.pak ? OWL_FACE : t < T.tenang ? [KARYO_N[0], 1.6, KARYO_N[2]] : OWL_FACE});
    if (t >= T.bu - 0.2) go('karyo', [[F(T.bu - 0.2), KARYO_HOUSE.door, 0.6], [F(T.bu + 0.8), KARYO_N[0], KARYO_N[2]]],
      [[0, 'idle', 'surprised'], [F(T.bu + 0.8), 'idle', 'worried'], [F(T.tenang), 'cross', 'smug'], [F(T.tidur), 'tired', 'tired'], [F(27.3), 'scratch', 'worried']],
      {gaze: t < T.tenang ? OWL_FACE : t < T.tidur ? [BUKARYO_N[0], 1.5, BUKARYO_N[2]] : OWL_FACE, sweat: t >= T.tidur});
  } else if (sh === 'pagi') {
    fx.night = false; fx.ronda = true;
    // the warung: Pak Darto behind the counter, the mothers whisper in front (hands at mouth / ears), glancing at Pak Karyo's roof
    add('darto', DARTO, [[0, 'idle', 'neutral'], [F(T.ibu + 0.4), 'lookSide', 'surprised']], {gaze: [2.4, 1.5, 3.2]});
    const roofLook: V3 = [7.6, 4.0, -0.6];
    add('ibu1', [1.6, 0, 3.1], [[0, 'talk', 'worried'], [F(30.6), 'ears', 'shock']], {gaze: t < 30.6 ? [2.5, 1.45, 3.5] : roofLook, talk: t > T.ibu && t < 31.5 && (f % 20) < 12});
    add('ibu3', [2.5, 0, 3.6], [[0, 'idle', 'worried'], [F(T.ibu), 'pat', 'worried'], [F(31.0), 'idle', 'shock']], {gaze: [1.6, 1.45, 3.1]});
    add('narti', [3.5, 0, 3.2], [[0, 'idle', 'neutral'], [F(T.ibu + 0.3), 'lookSide', 'worried'], [F(30.8), 'point', 'worried']], {gaze: t < 30.8 ? [2.5, 1.45, 3.6] : roofLook});
    // the pos ronda: two men sit on its floor, Pak RT and Kakek stand; "Kira-kira siapa yang kena, ya?"
    const R0 = RONDA;
    add('peronda1', [R0.x - 0.45, 0, R0.z + 0.3], [[0, 'idle', 'worried'], [F(T.kira), 'think', 'worried']], {sit: true, gaze: [R0.x + 2.0, 1.5, R0.z + 1.9]});
    add('peronda2', [R0.x + 0.45, 0, R0.z + 0.3], [[0, 'shrug', 'worried'], [F(T.kira), 'idle', 'surprised']], {sit: true, gaze: [R0.x + 2.0, 1.5, R0.z + 1.9]});
    add('pakrt', [R0.x + 2.0, 0, R0.z + 1.9], [[0, 'cross', 'neutral'], [F(T.kira), 'talk', 'worried'], [F(34.6), 'shrug', 'worried']], {talk: says(t, T.kira, T.kiraEnd), gaze: [R0.x, 1.0, R0.z + 0.3]});
    add('kakek', [R0.x - 1.5, 0, R0.z + 1.5], [[0, 'idle', 'neutral'], [F(T.kira + 0.5), 'think', 'worried']], {gaze: [R0.x + 2.0, 1.5, R0.z + 1.9]});
  } else if (sh === 'malam2' || sh === 'malam3') {
    // the owl again on the roof; Pak Karyo peeks out of his door (night 2), both of them out, aghast (night 3: the owl hoots)
    const n3 = sh === 'malam3';
    fx.owl = {p: OWL_ROOF, pose: n3 ? (t > 37.4 ? 'hoot' : 'stare') : 'perch', s: 0.62};
    add('karyo', [KARYO_HOUSE.door, 0, 0.75], [[0, n3 ? 'ears' : 'idle', n3 ? 'shock' : 'worried']], {gaze: OWL_FACE, sweat: true});
    if (n3) add('bukaryo', [KARYO_HOUSE.door + 0.9, 0, 1.0], [[0, 'ears', 'shock']], {gaze: OWL_FACE});
  } else if (sh === 'loteng') {
    // Pak Karyo rises through the hatch with the torch, switches it on, creeps to the sacks: dozens of rats; holed sacks; the owl at the vent
    const up = sm((t - T.akhirnya) / 1.6), y = -1.15 * (1 - up);
    const walkU = sm((t - T.ternyata) / 1.4), kp = lerp3([HATCH[0], y, HATCH[2]], KARYO_L, walkU);
    add('karyo', [kp[0], t < T.ternyata ? y : 0, kp[2]], [[0, 'idle', 'worried'], [F(T.senter), 'hold', 'worried'], [F(T.ternyata), 'walk', 'worried'], [F(T.ternyata + 1.4), 'hold', 'worried'],
      [F(T.tikus), 'hold', 'shock'], [F(T.karung), 'hold', 'shock'], [F(T.bukan + 0.4), 'hold', 'surprised'], [F(T.berburu), 'facepalm', 'grin']],
      {held: {R: 'senter'}, gaze: t < T.ternyata ? [60.5, 0.6, -0.6] : t < T.bukan ? [61.6, 0.4, -1.0] : [VENT[0], VENT[1], VENT[2]], sweat: t > T.tikus && t < T.bukan});
    const on = t >= T.senter ? sm((t - T.senter) / 0.15) : 0;
    const aim: V3 = t < T.tikus ? [60.5, 0.3, -0.4] : t < T.bukan ? [61.6, 0.3, -1.0] : [VENT[0], VENT[1], VENT[2]];
    fx.beam = {from: [kp[0] + 0.28, (t < T.ternyata ? y : 0) + 0.78, kp[2] + 0.05], to: aim, on};
    // rats: at "puluhan tikus" they burst out from behind the sacks and scurry about; they freeze and flee when the owl appears
    if (t >= T.tikus - 0.3) { const n = 14; for (let i = 0; i < n; i++) { const a = i * 2.39, r0 = 0.5 + (i % 5) * 0.28, sp = 0.7 + (i % 3) * 0.25, tt = t - T.tikus + 0.3;
      const ang = a + tt * sp * (i % 2 ? 1 : -1), cx = 61.4, cz = -0.9, flee = t > T.bukan + 0.6 ? (t - T.bukan - 0.6) * 1.6 : 0;
      const x = cx + Math.cos(ang) * (r0 + flee), z = cz + Math.sin(ang) * (r0 * 0.7 + flee * 0.3);
      if (Math.abs(x - LX_IN(x)) > 0.01) continue;
      fx.rats.push({p: [x, 0, Math.max(-2.3, Math.min(2.3, z))], dir: Math.sin(ang) * (i % 2 ? 1 : -1) > 0 ? -1 : 1, run: true}); } }
    if (t >= T.bukan - 0.2) fx.owl = {p: [VENT[0] - 0.12, VENT[1] - 0.3, VENT[2]], pose: t > T.berburu - 0.6 ? 'hoot' : 'stare', s: 0.5};
    void SACKS;
  } else if (sh === 'sawah') {
    // a rumah burung hantu on a pole in the rice; a farmer on the dike points to it; the owl peeks out of the hole
    fx.night = false; fx.rubuha = 'sawah';
    fx.owl = {p: [RUBUHA_SAWAH[0], 4.1 + 0.18, RUBUHA_SAWAH[2] + 0.28], pose: t > 53.2 ? 'peek' : 'perch', s: 0.32};
    add('bapak', PETANI, [[0, 'idle', 'happy'], [F(51.3), 'point', 'happy'], [F(T.petani), 'present', 'proud'], [F(54.2), 'proud', 'happy']], {gaze: t < 51.3 ? 'cam' : [RUBUHA_SAWAH[0], 4.3, RUBUHA_SAWAH[2]]});
  } else {
    // akhir: day; a rumah burung hantu on Pak Karyo's roof ridge, the owl peeking; the couple smile; a rat legs it down the lane
    fx.night = false; fx.rubuha = 'roof';
    fx.owl = {p: [RUBUHA_ROOF[0], RUBUHA_ROOF[1] + 0.18, RUBUHA_ROOF[2] + 0.28], pose: t > T.kabar && t < 59.3 ? 'hoot' : 'peek', s: 0.32};
    add('karyo', KARYO_N, [[0, 'proud', 'happy'], [F(T.kabar), 'idle', 'smug'], [F(T.tapi), 'cheer', 'grin']], {gaze: t < 57.2 ? [RUBUHA_ROOF[0], 5.2, RUBUHA_ROOF[2]] : 'cam'});
    add('bukaryo', BUKARYO_N, [[0, 'idle', 'happy'], [F(T.kabar), 'pat', 'happy'], [F(T.tapi), 'cheer', 'grin']], {gaze: t < 57.2 ? [RUBUHA_ROOF[0], 5.2, RUBUHA_ROOF[2]] : 'cam'});
    if (t >= T.tapi - 0.4) { const u = (t - T.tapi + 0.4) * 3.2; fx.rats.push({p: [6.0 - u, 0, 3.4], dir: 1, run: true}); }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
/** rats stay inside the attic */
function LX_IN(x: number) { return Math.min(63.2, Math.max(56.8, x)); }
