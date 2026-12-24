// engine v3: write the story's SFX cues (+ optional ambience BEDS) as JSON for mix_sfx.py
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/sfx_dump.ts out/<id>_sfx.json
import * as M from '@story/sfx';
import {writeFileSync} from 'fs';
const SFX = (M as any).SFX as any[], BEDS = ((M as any).BEDS ?? []) as any[];
writeFileSync(process.argv[2] ?? 'sfx.json', JSON.stringify([...[...SFX].sort((a, b) => a.t - b.t), ...BEDS.map((b) => ({...b, bed: true}))]));
console.log(SFX.length, 'cues,', BEDS.length, 'beds');
