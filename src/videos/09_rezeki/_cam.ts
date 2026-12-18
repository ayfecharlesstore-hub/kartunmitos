import {camAt} from '../../engine/camera/camera';
import {stage} from './stage';
const r = (v: any) => [v.x, v.y, v.z].map((n: number) => n.toFixed(2)).join(',');
for (const f of [690, 700, 710, 1430, 1450, 1580]) { stage(f); const c: any = camAt(f / 30); console.log(f, 'p', r(c.p), 'l', r(c.l), 'fov', c.fov.toFixed(0)); }
