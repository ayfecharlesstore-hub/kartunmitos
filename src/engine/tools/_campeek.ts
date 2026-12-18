import {camAt} from '../camera/camera';
import {stage} from '@story/stage';
for (const f of process.argv.slice(2).map(Number)) {
  const c: any = camAt(f / 30); const s: any = stage(f);
  const ppl = (s.people ?? s.chars ?? []).map((p: any) => `${p.who ?? p.name}@${(p.p ?? p.pos ?? []).map((v: number) => v.toFixed(2))}`).join(' ');
  console.log(f, 'cam', JSON.stringify(c.p ?? c.pos), 'look', JSON.stringify(c.l), 'fov', c.fov?.toFixed?.(1), '|', ppl.slice(0, 400));
}
