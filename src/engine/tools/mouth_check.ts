// v4.4 MOUTH SYNC, fast alone (~20 s): every eat / gigit / drink frame - is the held prop at the mouth?
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/mouth_check.ts
import {mouthSync} from '../check/check_stability';
const l = mouthSync(); for (const i of l) console.log(i.kind.padEnd(10), `f${i.f}`.padEnd(6), i.key.padEnd(12), i.msg);
console.log(`\n${l.length} mouth-sync issues (MOUTH = hard, MOUTHPROP = warn)`);
