// DATA - "Jangan Menunjuk Pelangi, Nanti Jarinya Bengkok": where things stand in the three places of the story.
//   sawah  - 06_magrib's rice field behind the kampung (spine pematang SPINE_X from the path at z 19.3 into the plots)
//   kamar  - 09_rezeki's bedroom at x 80 (bed along z, headboard at the back wall; the room is open toward +z)
//   teras  - 07_pintu's rumah panggung (facade at z 0, stairs at x 30, raised floor 1.3) in the kampung yard
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
import {SPINE_X, PZ, PATH_Z} from '../06_magrib/magribData';
import {BED, RINA_BED} from '../09_rezeki/rezekiData';
import {FLOOR, STAIR, RISE, RUN} from '../07_pintu/pintuData';
export {SPINE_X, PZ, PATH_Z};

// ---- the sawah after the rain: the three kids run up the spine to the junction with the cross dike at PZ[2]; Pak Karso hoes the dike east of it
export const JZ = PZ[2];                                  // 33.5: the cross dike
export const JOKO_S: V3 = [SPINE_X + 0.75, 0, JZ];       // Joko steps out onto the cross dike (east arm)
export const LALA_S: V3 = [SPINE_X, 0, JZ + 0.05];        // Lala on the junction
export const RIAN_S: V3 = [SPINE_X - 0.95, 0, JZ];        // Rian on the cross dike (west arm)
export const KARSO_S: V3 = [SPINE_X + 3.0, 0, JZ];       // Pak Karso on the cross dike, facing west at the kids, hoe biting the dike
export const RUN0 = PATH_Z + 0.4;                         // where the kids start running (on the path at the spine's foot)
// legenda (sepia): an old man and a child on another junction of the field
export const LEG_KID: V3 = [-7, 0, PZ[3]], LEG_KAKEK: V3 = [-5.7, 0, PZ[3]];
// sawah2: Lala, Rian and Joko small in the middle of the open field (the dikes of plot row 3), then walking home down the spine
export const OPEN_A: V3 = [-11.0, 0, PZ[3]], OPEN_B: V3 = [-9.8, 0, PZ[3]], OPEN_C: V3 = [-12.2, 0, PZ[3]];
export const BOLT: V3 = [-11, 0, 76];                       // the lightning strikes the far edge of the field (behind the trees)
// rainbow: a painted arc on a sky band; theta = direction from the band's centre (THREE cylinder: x = sin, z = cos)
export const SAWAH_RB = {c: [-12, -6, 30] as V3, theta: 0.05, r: 150};
export const TERAS_RB = {c: [30, -6, 2] as V3, theta: 0.0, r: 150};

// ---- the bedroom (x 80): Joko sits up in bed against the pillow, Mak comes in from the open (+z) side
export const JOKO_BED: V3 = RINA_BED;                    // [79.5, 0, -1.0], sitting, facing +z
export const MAK_IN: V3 = [81.2, 0, 3.3], MAK_BED: V3 = [80.62, 0, -0.35];
export const LALA_IN: V3 = [80.9, 0, 3.3], LALA_BED: V3 = [80.5, 0, -0.25];
export const RIAN_IN: V3 = [81.7, 0, 3.3], RIAN_BED: V3 = [81.3, 0, 0.2];
// tidur (that night): Joko lying on his side along the bed (head at the headboard), hugging the guling; the camera on the east side
export const LIE: V3 = [79.42, 0, 0.18];                  // feet (the roll pivot); the body reaches toward -z
export const LIE_LIFT = 0.92;                             // lift (m, scaled) so the rolled body rests on the mattress
export const GULING = {x: 79.62, y: BED.h + 0.12, z0: -0.52, z1: -0.06, r: 0.085};
export const JEPIT: V3 = [79.6, BED.h + 0.05, 0.02];    // the pinned hand peeking out under his hip
export const BED_TOP = BED.h;

// ---- the teras: Joko sits on the top tread of the stairs; the friends and Pak Karso in the yard
export const JOKO_STEP: V3 = [STAIR.x, FLOOR - 0.33, 0.45];
export const LALA_YARD: V3 = [28.4, 0, 2.3], RIAN_YARD: V3 = [27.6, 0, 2.85], KARSO_YARD: V3 = [31.55, 0, 2.55];
export const KARSO_GATE: V3 = [30.0, 0, 5.4];
export const stairTop = (i: number) => ({y: i * RISE, z: STAIR.z1 - i * RUN});
