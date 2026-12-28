// Fast framing check on frame ranges (~1 s; engine v3.4, from 09_rezeki): OCCL / CROP / FGBLOCK / CAMIN / CAMFACE only, grouped.
// Use after changing one key, before the full gates:  npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/framing_range.ts 1 100 1500 1600
import {check} from '../check/check_framing';
const a = process.argv.slice(2).map(Number);
for (let i = 0; i < a.length; i += 2) {
  const r = check(2, a[i], a[i + 1]).filter((x: any) => ['OCCL', 'CROP', 'FGBLOCK', 'CAMIN', 'CAMFACE'].includes(x.kind));
  const g = new Map<string, any[]>(); for (const x of r) { const k = x.kind + ' ' + x.key + ' ' + x.msg; g.set(k, [...(g.get(k) ?? []), x.f]); }
  for (const [k, fs] of g) console.log(k, 'f' + fs[0] + '-' + fs[fs.length - 1], 'x' + fs.length);
  console.log('range', a[i], a[i + 1], 'issues', r.length);
}
