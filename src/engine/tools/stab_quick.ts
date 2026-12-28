// Fast stability check (~5 s; engine v3.4, from 09_rezeki): CAMJUMP / POP / SNAP / CAMSHAKE only, before the full gates.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/stab_quick.ts
import {stability} from '../check/check_stability';
for (const i of stability()) if (['CAMJUMP', 'POP', 'SNAP', 'CAMSHAKE'].includes(i.kind)) console.log(i.kind, i.key, 'f' + i.f, i.msg);
