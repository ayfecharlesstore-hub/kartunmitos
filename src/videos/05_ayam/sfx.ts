// SOUND EFFECTS - "Ayam": every cue on the frame of its visible event (rooster crow poses from stage.ts ayamPose, kentongan hit
// frames, the switch frame, the morning shutter); the one whoosh is on the only cut. 30 % of the voice (mix_sfx.py).
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.4, 'kokok', 'the rooster throws its head back and crows (open)', 0.3),
  cue(17.37, 'tok', 'Pak RT strikes the kentongan', 0.3),
  cue(23.53, 'click', 'the man with the torch tries the padlock', 0.25),
  cue(24.68, 'pop_soft', '"Aman." - he straightens up, pleased', 0.25),
  cue(26.8, 'pop_soft', '"Mati." - stove checked', 0.2),
  cue(28.6, 'swish', 'he shrugs at the full clothesline', 0.2),
  cue(33.75, 'kokok', 'the second, louder crow', 0.3),
  cue(37.4, 'swish', 'the kids dart behind their fathers', 0.25),
  cue(40.0, 'pop', 'Dimas points up', 0.25),
  cue(45.1, 'ding', 'the floodlight blazes (Terang.)', 0.2),
  cue(54.97, 'kokok', 'the rooster crows at its fake sunrise', 0.25),
  cue(58.03, 'click', 'Pak RT flips the switch: the light goes out', 0.3),
  cue(60.6, 'boing', 'everyone bursts out laughing', 0.25),
  cue(63.68, 'whoosh_soft', 'cut to the next morning', 0.3),
  cue(68.6, 'swish', 'Pak RT bursts out of his door, late', 0.3),
  cue(68.93, 'shutter', "Darto's shutter goes up", 0.25),
];
