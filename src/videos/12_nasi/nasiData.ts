// DATA - "Makan Harus Habis, Nanti Nasinya Menangis": the dapur of Nenek Ijah's kampung house around the origin. The kitchen counter
// (stove, rice cooker, dish rack, water jug) runs along the back wall z = Z0 under a window; the dining table stands in the middle;
// the family sits on the back side of the table and faces +z (the camera side); Nenek sits at the west end facing +x.
// The east wall has the doorway to the dark hallway (lorong) with the light switch just inside it; the hanging lamp is over the table.
// Raka's bedroom at night = 09_rezeki's kamar (KX 80). The rice field = 06_magrib's sawah (z 20-53, behind the kampung).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const X0 = -3.0, X1 = 3.0, Z0 = -3.6, Z1 = 3.6, CEIL = 2.8, WT = 0.12;
export const DOOR = {z0: 0.35, z1: 1.3, h: 2.05};                       // east doorway to the hallway
export const SWITCH: V3 = [X1 - 0.02, 1.28, 1.55];                      // the light switch on the east wall, right of the doorway (seen from inside)
export const WIN = {x0: -2.3, x1: -1.0, y0: 1.15, y1: 2.0};               // window over the counter
export const COUNTER = {x0: -2.95, x1: 0.7, z0: Z0, z1: Z0 + 0.6, h: 0.82};
export const LEMARI = {x0: 1.35, x1: 2.45, z0: Z0, z1: Z0 + 0.5, h: 1.75};   // food cupboard (lemari makan) with glass doors
export const TABLE = {x: 0.0, z: -0.95, w: 1.5, d: 0.84, h: 0.66};
export const LAMP: V3 = [0.0, CEIL - 0.75, -0.95];                        // the bulb over the table
// chairs (seat centre) and where each person's card stands (just in front of the seat's front edge, toward the table)
export const SEAT_H = 0.45;
export const CH_RAKA = {x: -0.35, z: -1.84}, CH_SARI = {x: 0.42, z: -1.84}, CH_NENEK = {x: -1.25, z: -0.95};
export const CUSHION = 0.1;
export const KID_UP = SEAT_H - 0.31 + CUSHION + 0.06;   // a kid (scale 0.62) sits with the hips at ~0.31 m: raise the card to the seat
export const RAKA_SEAT: V3 = [CH_RAKA.x, KID_UP, CH_RAKA.z + 0.21 + 0.03];
export const SARI_SEAT: V3 = [CH_SARI.x, SEAT_H - 0.43 + CUSHION, CH_SARI.z + 0.21 + 0.03];
export const NENEK_SEAT: V3 = [CH_NENEK.x + 0.21 + 0.03, CUSHION, CH_NENEK.z];
// what is on the table (y = table top)
export const TOP = TABLE.h;
export const PLATE_RAKA: V3 = [-0.33, TOP, -1.12], PLATE_SARI: V3 = [0.42, TOP, -1.12], PLATE_NENEK: V3 = [-0.58, TOP, -0.82];
export const SAYUR: V3 = [0.05, TOP, -0.72], TEMPE: V3 = [-0.22, TOP, -0.62], SAMBAL: V3 = [0.36, TOP, -0.66], BAKUL: V3 = [0.6, TOP, -0.85];
export const PLATE_LEG: V3 = [0.0, TOP, -0.7];   // legenda: the crying rice, front centre of the table
// night: Raka at the doorway, Nenek coming from the hallway, then both inside by the switch; later beside the table's east end
export const HALL_X = X1 + 0.75;
export const RAKA_DOOR: V3 = [X1 - 0.55, 0, 0.85];
export const NENEK_SWITCH: V3 = [X1 - 0.45, 0, 1.55];
export const RAKA_TABLE: V3 = [1.6, 0, -0.72], NENEK_TABLE: V3 = [1.05, 0, -0.84];
// Raka's bed (09_rezeki kamar)
export const RAKA_BED: V3 = [79.5, 0.14, -1.0];
// sawah: Pak Tani planting in a young plot (06_magrib PX/PZ grid: plot i=1, j=2 is a young one)
export const TANI: V3 = [-19.2, 0, 35.6];

export function dapurSolids(): Box[] {
  const o: Box[] = [];
  o.push([X0 - WT, X1 + WT, 0, CEIL, Z0 - WT, Z0, 'wall back'], [X0 - WT, X1 + WT, 0, CEIL, Z1, Z1 + WT, 'wall front'], [X0 - WT, X0, 0, CEIL, Z0, Z1, 'wall W']);
  o.push([X1, X1 + WT, 0, CEIL, Z0, DOOR.z0, 'wall E'], [X1, X1 + WT, 0, CEIL, DOOR.z1, Z1, 'wall E'], [X1, X1 + WT, DOOR.h, CEIL, DOOR.z0, DOOR.z1, 'wall E lintel']);
  o.push([X0 - WT, X1 + WT, CEIL, CEIL + 0.1, Z0 - WT, Z1 + WT, 'ceiling']);
  o.push([COUNTER.x0, COUNTER.x1, 0, COUNTER.h, COUNTER.z0, COUNTER.z1, 'counter']);
  o.push([LEMARI.x0, LEMARI.x1, 0, LEMARI.h, LEMARI.z0, LEMARI.z1, 'lemari']);
  const T = TABLE; o.push([T.x - T.w / 2, T.x + T.w / 2, 0, T.h, T.z - T.d / 2, T.z + T.d / 2, 'table']);
  for (const C of [CH_RAKA, CH_SARI]) o.push([C.x - 0.2, C.x + 0.2, 0, SEAT_H, C.z - 0.2, C.z + 0.2, 'chair']);
  o.push([CH_NENEK.x - 0.2, CH_NENEK.x + 0.2, 0, SEAT_H, CH_NENEK.z - 0.2, CH_NENEK.z + 0.2, 'chair']);
  // hallway beyond the door: its far wall and side walls
  o.push([HALL_X + 0.65, HALL_X + 0.8, 0, CEIL, -3, 4, 'hall wall']);
  return o;
}
