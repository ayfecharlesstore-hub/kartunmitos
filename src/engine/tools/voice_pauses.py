#!/usr/bin/env python3
"""Voice pause tidy (engine v4.3, from 16_beringin / 17_biji / 18_sapu). The user asks for this on every video:
check the pauses of the voiceover and fix the ones that are too long or too short. Speech is NEVER cut:
edits happen only in the middle of a silence (0.06 s kept at each edge), with 10 ms fades.

  python3 voice_pauses.py gaps  voice.wav [words.json] [--thr -40] [--min 0.15]
      every silence >= --min s: start, end, length and the words on both sides (from words.json if given),
      plus a ready edits.tsv template (start end newdur note) with the current length - change newdur where needed.
  python3 voice_pauses.py apply in.wav out.wav edits.tsv
      edits.tsv lines: 'start end newdur note' (original times of one silence) and optionally 'tail X' (silence added at the end).
      Prints before -> after for every edit and the peak of each removed piece (must stay below about -40 dBFS = silence).
  python3 voice_pauses.py level voice.wav a-b [a-b ...]
      rms / peak / spectral centroid / 60 ms envelope of time spans (tell a breath, a laugh, a hum or a word apart).

Typical targets that worked (Gemini TTS, Indonesian): sentence gap 0.35-0.5 s, paragraph / scene change 0.75-1.0 s,
"long pause" asked in the script 1.2-1.5 s, comma 0.2-0.3 s, suspense before a reveal 0.5-0.6 s, tail +0.8-1.0 s.
Then level the result (gain + soft limiter, Gemini peaks are high):
  ffmpeg -i out.wav -af "volume=<X>dB,alimiter=limit=0.89:level=false" -ac 1 voice.wav   (aim ~ -16 to -18 LUFS, peak <= -1 dBFS)
Re-run ASR on the edited voice for words.json (times move), and tell the user the old and new length and the biggest changes."""
import sys, json, re, subprocess, wave
import numpy as np

def load(path):
    sr = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate',
                                      '-of', 'csv=p=0', path]).decode().strip() or 24000)
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-']), np.float32).copy()
    return x, sr

def arg(flag, default):
    return float(sys.argv[sys.argv.index(flag) + 1]) if flag in sys.argv else default

def gaps():
    wav = sys.argv[2]; thr = arg('--thr', -40); mind = arg('--min', 0.15)
    words = []
    if len(sys.argv) > 3 and sys.argv[3].endswith('.json'):
        d = json.load(open(sys.argv[3])); words = d['words'] if isinstance(d, dict) and 'words' in d else d
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', f'silencedetect=noise={thr}dB:d={mind}', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    st = [float(v) for v in re.findall(r'silence_start: ([0-9.]+)', log)]; en = [float(v) for v in re.findall(r'silence_end: ([0-9.]+)', log)]
    def w(o): return str(o.get('word') or o.get('w') or o.get('text') or '').strip()
    def s0(o): return float(o.get('start', o.get('s', 0)))
    def e0(o): return float(o.get('end', o.get('e', 0)))
    print('# start end newdur note   (newdur = current length; edit it)')
    for a, b in zip(st, en):
        if a < 0.05: continue
        before = [w(o) for o in words if e0(o) <= a + 0.05][-2:]; after = [w(o) for o in words if s0(o) >= b - 0.05][:2]
        print(f'{a:.2f} {b:.2f} {b - a:.2f} {" ".join(before)}|{" ".join(after)}')

def apply():
    src, dst, ed = sys.argv[2:5]
    x, sr = load(src); edits, tail = [], 0.0
    for ln in open(ed):
        p = ln.split()
        if not p or p[0].startswith('#'): continue
        if p[0] == 'tail': tail = float(p[1]); continue
        edits.append((float(p[0]), float(p[1]), float(p[2])))
    edits.sort(); out = []; pos = 0; F = int(0.01 * sr); keep = int(0.06 * sr); log = []
    for a, b, nd in edits:
        A, B = int(a * sr), int(b * sr); mid = (A + B) // 2; d = (B - A) / sr
        if abs(nd - d) < 0.005: continue
        if nd < d:
            rm = int((d - nd) * sr); c0 = mid - rm // 2; c1 = c0 + rm
            if c0 < A + keep // 2 or c1 > B - keep // 2: sys.exit(f'{a}-{b}: cannot shorten {d:.2f} -> {nd:.2f} s without touching the edges')
            lv = 20 * np.log10(np.max(np.abs(x[c0:c1])) + 1e-9)
            head = x[pos:c0].copy(); head[-F:] *= np.linspace(1, 0, F); out.append(head); pos = c1
            x[c1:c1 + F] *= np.linspace(0, 1, F)
            log.append(f'{a:6.2f}-{b:6.2f}  {d:.2f} -> {nd:.2f} s  (removed piece peak {lv:.0f} dBFS{"  <- LOUD: speech? check" if lv > -40 else ""})')
        else:
            add = int((nd - d) * sr); head = x[pos:mid].copy(); head[-F:] *= np.linspace(1, 0, F)
            out.append(head); out.append(np.zeros(add, np.float32)); pos = mid; x[mid:mid + F] *= np.linspace(0, 1, F)
            log.append(f'{a:6.2f}-{b:6.2f}  {d:.2f} -> {nd:.2f} s  (silence added)')
    out.append(x[pos:]); out.append(np.zeros(int(tail * sr), np.float32)); y = np.concatenate(out)
    wv = wave.open(dst, 'wb'); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(sr)
    wv.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()); wv.close()
    print('\n'.join(log)); print(f'length {len(x) / sr:.2f} -> {len(y) / sr:.2f} s (tail +{tail:.2f})')

def level():
    x, sr = load(sys.argv[2])
    for sp in sys.argv[3:]:
        a, b = map(float, sp.split('-')); y = x[int(a * sr):int(b * sr)]
        rms = 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9); pk = 20 * np.log10(np.max(np.abs(y)) + 1e-9)
        Y = np.abs(np.fft.rfft(y * np.hanning(len(y)))); f = np.fft.rfftfreq(len(y), 1 / sr); c = (Y * f).sum() / (Y.sum() + 1e-9)
        n = int(0.02 * sr); fr = y[:len(y) // n * n].reshape(-1, n); env = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
        print(f'{sp:12s} rms {rms:6.1f} pk {pk:6.1f} centroid {c:6.0f} Hz  env', ' '.join(f'{v:.0f}' for v in env[::3]))

if __name__ == '__main__':
    {'gaps': gaps, 'apply': apply, 'level': level}.get(sys.argv[1] if len(sys.argv) > 1 else '', lambda: sys.exit(__doc__))()
