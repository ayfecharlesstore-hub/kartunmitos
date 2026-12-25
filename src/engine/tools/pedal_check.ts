// v4.6 PEDAL SYNC, fast alone: every rider frame - feet on the pedals, hips on the saddle, thighs forward, natural knee bend
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/pedal_check.ts
import {pedalSync} from '../check/check_stability';
const l = pedalSync(); for (const i of l) console.log(i.kind.padEnd(10), `f${i.f}`.padEnd(6), i.key.padEnd(12), i.msg);
console.log(`\n${l.length} pedal issues (PEDAL = hard, PEDALNONE / PEDALFAST = warn)`);
