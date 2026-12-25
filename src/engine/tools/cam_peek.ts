// Quick camera look (engine v3.4, from 09_rezeki): prints camera position, look point and fov plus every person's position at the frames given.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/tools/cam_peek.ts 40 50 60
import {camAt} from '../camera/camera';
import {stage} from '@story/stage';
for (const f of process.argv.slice(2).map(Number)) {
  const c: any = camAt(f / 30); const s: any = stage(f);
  const ppl = (s.people ?? s.chars ?? []).map((p: any) => `${p.who ?? p.name}@${(p.p ?? p.pos ?? []).map((v: number) => v.toFixed(2))}`).join(' ');
  console.log(f, 'cam', JSON.stringify(c.p ?? c.pos), 'look', JSON.stringify(c.l), 'fov', c.fov?.toFixed?.(1), '|', ppl.slice(0, 400));
}
