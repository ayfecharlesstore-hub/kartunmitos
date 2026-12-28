// DATA - "Jangan Menyebut Buaya di Sungai, Nanti Buayanya Datang": a sampan on the wide Kapuas (upper Kapuas, West Kalimantan). x along the river, the camera on the +z side.
// The boat's floor is y 0 at rest, the water at WY. x 0 = Igo and Kakek Lunsa; x LX = the legend's sampan on the same river; x RX = the yard of their house (its own set).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];
export const WY = -0.1, LX = -42, RX = 0, ZB = -15;
/** seats: Igo at the bow side, close to Kakek (scared), Kakek Lunsa at the stern side */
export const IGO: V3 = [-0.74, -0.03, 0.02], IGO_P: V3 = [0.1, -0.03, 0.04], KAKEK: V3 = [0.8, -0.17, 0.0], EMBER: V3 = [-0.29, 0.02, 0.08];
export const PAPAN = 0.24;                                    // the height of the seat boards (Igo stands on his)
/** the drifting log: its middle, afloat beside the boat (between the boat and the camera) */
export const LOG: V3 = [-0.28, WY, 0.92], LOG_L = 2.7, LOG_R = 0.2;
export const TOKP: V3 = [0.3, WY + 0.22, 0.92];               // where the paddle knocks
// the legend
export const L_ANAK: V3 = [LX - 0.74, -0.03, 0.02], L_TETUA: V3 = [LX + 0.8, -0.17, 0.0], L_BUAYA: V3 = [LX + 0.02, WY - 0.24, 1.2];
// ---- the yard (set 'rumah'): the house front behind, the log as a bench ----
export const BANGKU: V3 = [RX - 0.05, 0.27, 0.6], R_IGO: V3 = [RX - 0.34, 0.1, 0.85], R_KAKEK: V3 = [RX + 0.56, -0.04, 0.85], RZ = -1.9, RF = 0.9;
