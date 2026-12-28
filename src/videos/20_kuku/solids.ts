// SOLIDS for the checkers - the teras (17_biji), Dewi's bedroom (18_sapu's KamarSinta walls, bed, nightstand, lemari), the dream party
// table, the balai desa (pendopo floor and posts, judges' table, easel, flagpole, palms, houses). The camera alone also keeps clear of
// the teras roof and posts, the mango, the fence, the pendopo roof (padded), its posts (padded), the banner, the easel and the flagpole.
// Children and grown-ups sit on the pendopo's edge, the teras chair and the bed on purpose.
import {terasSolids, balaiSolids, balaiPosts, BALAI, BANNER, EASEL, BX, KROOM, KBED, KNIGHT, KWIN, HOUSE, ROOF, POSTS, MANGO, FENCE_Z, TABLE, type Box} from './kukuData';
const b = (x: number, z: number, hw: number, hd: number, h: number, n: string, y0 = 0): Box => [x - hw, x + hw, y0, y0 + h, z - hd, z + hd, n];
function kamarSolids(): Box[] {
  const R = KROOM, t = 0.12, o: Box[] = [];
  o.push([R.x0 - t, KWIN.x0, 0, R.h, R.z0 - t, R.z0, 'back wall'], [KWIN.x1, R.x1 + t, 0, R.h, R.z0 - t, R.z0, 'back wall'],
    [KWIN.x0, KWIN.x1, 0, KWIN.y0, R.z0 - t, R.z0, 'back wall'], [KWIN.x0, KWIN.x1, KWIN.y1, R.h, R.z0 - t, R.z0, 'back wall']);
  o.push([R.x0 - t, R.x0, 0, R.h, R.z0, R.z1, 'wall W'], [R.x1, R.x1 + t, 0, R.h, R.z0, R.z1, 'wall E'], [R.x0 - t, R.x1 + t, R.h, R.h + 0.1, R.z0 - t, R.z1, 'ceiling']);
  o.push([KBED.x0, KBED.x1, 0, KBED.h, KBED.z0, KBED.z1, 'bed'], [KBED.x0, KBED.x0 + 0.06, 0, 0.95, KBED.z0, KBED.z1, 'headboard']);
  o.push([KNIGHT.x0, KNIGHT.x1, 0, KNIGHT.h, KNIGHT.z0, KNIGHT.z1, 'nightstand'], [R.x1 - 0.56, R.x1, 0, 1.8, 1.2, 2.2, 'lemari']);
  return o;
}
export const SOLIDS: Box[] = [...terasSolids(), ...kamarSolids(), b(TABLE.x, TABLE.z, TABLE.w / 2, TABLE.d / 2, TABLE.h, 'party table'), ...balaiSolids()];
const CAM_X: Box[] = [
  [HOUSE.x0 - 0.4, HOUSE.x1 + 0.4, ROOF.y - 0.15, ROOF.y + 2.2, -HOUSE.depth, ROOF.z1 + 0.35, 'teras roof (padded)'],
  ...POSTS.map(([x, z], i): Box => b(x, z, 0.35, 0.35, ROOF.y, `teras post pad ${i}`)),
  b(MANGO[0], MANGO[2], 0.55, 0.55, 2.2, 'mango trunk (padded)'), b(MANGO[0], MANGO[2], 1.9, 1.7, 2.6, 'mango canopy', 2.0),
  [-12, 12, 0, 1.25, FENCE_Z - 0.35, FENCE_Z + 0.35, 'fence (padded)'],
  b(BALAI.x, BALAI.z, BALAI.w / 2 + 0.9, BALAI.d / 2 + 0.9, 2.2, 'pendopo roof', BALAI.post),
  ...balaiPosts().map(([x, z], i): Box => b(x, z, 0.35, 0.35, BALAI.post + 0.9, `pendopo post pad ${i}`)),
  b(BANNER.x, BANNER.z, BANNER.w / 2 + 0.3, 0.3, BANNER.h + 0.3, 'banner (padded)', BANNER.y - BANNER.h / 2 - 0.15),
  b(EASEL[0], EASEL[2], 0.7, 0.55, 1.8, 'easel (padded)'),
  b(BX - 5.6, 6.6, 0.35, 0.35, 7.2, 'flagpole (padded)'),
];
export const CAM_SOLIDS: Box[] = [...SOLIDS, ...CAM_X];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((x) => x[2] < 1.5 && !/teras floor|^bed|chair$|ceiling|balai floor/.test(x[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'kamar0', kind: 'FLOOR', why: 'Dewi lies asleep on her bed (roll PI/2, lift 0.17 on the mattress): checked in stills f970, f1000'},
  {key: 'kamar1', kind: 'FLOOR', why: 'Dewi lies asleep on her bed: checked in still f1010'},
  {key: 'kamar1~', kind: 'FLOOR', why: 'Dewi lies asleep on her bed (the move into the MCU of her face)'},
  {key: 'bangun0', kind: 'FLOOR', why: 'Dewi sits up from lying on her bed to its edge (0.45 s), checked in still f1260'},
  {key: 'siang3', kind: 'FLOOR', why: 'Dewi stands up from the pendopo edge (0.35 s lerp from the seat to the grass)'},
];
export const LOW_ZONES: [number, number, number, number, number, string][] = [];
export const LOW_WAIVERS: {from: number; to: number; why: string}[] = [];
