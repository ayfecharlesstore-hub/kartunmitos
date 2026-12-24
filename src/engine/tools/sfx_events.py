import sys, subprocess, numpy as np
def load(p, sr=44100):
    raw = subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw, np.float32), sr
def events(x, sr, thr=-30, gap=0.25):
    h = int(sr*0.02); n = len(x)//h
    r = 20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-9)
    pk = r.max(); on = r > pk+thr; ev=[]; i=0
    while i<n:
        if on[i]:
            j=i
            while j<n and (on[j] or on[j:j+int(gap/0.02)].any()): j+=1
            ev.append((i*0.02, j*0.02, r[i:j].max()-pk)); i=j
        else: i+=1
    return ev
if __name__=='__main__':
    for p in sys.argv[1:]:
        x,sr=load(p); ev=events(x,sr)
        print(p, f'{len(x)/sr:.1f}s', len(ev), ' '.join(f'{a:.2f}-{b:.2f}({m:.0f})' for a,b,m in ev[:12]))
