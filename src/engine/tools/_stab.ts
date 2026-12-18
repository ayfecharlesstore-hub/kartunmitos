import {stability} from '../check/check_stability';
for (const i of stability()) if (['CAMJUMP', 'POP', 'SNAP', 'CAMSHAKE'].includes(i.kind)) console.log(i.kind, i.key, 'f' + i.f, i.msg);
