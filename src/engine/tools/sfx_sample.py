"""Labelled listening sample: one card per sound (number + name + what it is), audio level-matched.
usage: python3 -I sample.py <lib_dir> <work_dir> <out.mp4>"""
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
L, W, OUT = sys.argv[1:4]; SR = 44100
ITEMS = [
 ('r_kokok','Ayam jantan berkokok (dekat)'), ('r_kokok_jauh','Ayam berkokok dari jauh'),
 ('r_kentongan','Kentongan: tok-tok-tok'), ('r_tok','Kentongan satu ketukan'),
 ('r_klik','Saklar lampu'), ('r_lampu_kedip','Lampu berkedip / nyala'),
 ('r_gembok','Gembok dicek / digoyang'), ('r_pintu_buka','Pintu dibuka'), ('r_pintu_derit','Pintu kayu berderit'),
 ('r_langkah','Langkah kaki di kerikil'), ('r_panci','Panci / tutup panci'), ('r_kompor','Kompor gas'),
 ('r_kepak','Kepak sayap ayam'), ('r_anjing','Anjing menggonggong (jauh)'), ('r_burung_hantu','Burung hantu malam'),
 ('r_menguap','Orang menguap'), ('r_kriuk','Makan kerupuk'), ('r_whoosh','Whoosh pergantian adegan'),
 ('r_rolling','Rolling door warung dibuka'), ('r_tawa_anak','Anak-anak tertawa'), ('r_tawa_ramai','Orang ramai tertawa / ngobrol'),
 ('bed_malam','LATAR malam: jangkrik'), ('bed_pagi','LATAR pagi: burung'), ('bed_warga','LATAR warga ngobrol'),
]
def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
def arms(x):
    h=441; n=len(x)//h; e=np.sqrt((x[:n*h].reshape(n,h)**2).mean(1)); a=e[e>e.max()*0.0316]; return np.sqrt((a**2).mean())
tok = load(f'{L}/r_tok.wav')
k = np.zeros(int(SR*1.3), np.float32)
for i,t in enumerate([0,0.3,0.6]): j=int(t*SR); k[j:j+len(tok)] += tok[:len(k)-j]*(1,0.9,1)[i]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'{L}/r_kentongan.wav'],input=k.tobytes(),check=True)
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
fb, fs = ImageFont.truetype(F, 64), ImageFont.truetype(F, 40)
segs=[]; audio=[]; t=0
for i,(n,desc) in enumerate(ITEMS,1):
    x = load(f'{L}/{n}.wav'); bed = n.startswith('bed_')
    if bed: x = x[:SR*5]; x[-SR//2:] *= np.linspace(1,0,SR//2)
    x = x*(0.05 if bed else 0.18)/arms(x)
    x = np.concatenate([np.zeros(int(SR*0.5),np.float32), x, np.zeros(int(SR*0.8),np.float32)])
    audio.append(x); d=len(x)/SR
    im = Image.new('RGB',(720,1280),(24,26,38)); g=ImageDraw.Draw(im)
    g.text((360,470),f'{i} / {len(ITEMS)}',font=fs,fill=(150,160,190),anchor='mm')
    words=desc.split(); lines=[]; cur=''
    for w in words:
        if g.textlength(cur+' '+w,font=fb)>640 and cur: lines.append(cur); cur=w
        else: cur=(cur+' '+w).strip()
    lines.append(cur)
    for j,ln in enumerate(lines): g.text((360,580+j*84),ln,font=fb,fill=(255,236,170),anchor='mm')
    g.text((360,800+84*(len(lines)-1)),n,font=fs,fill=(120,200,255),anchor='mm')
    p=f'{W}/c{i:02d}.png'; im.save(p); segs.append((p,d))
A=np.concatenate(audio); pk=np.abs(A).max(); A*= min(1,0.95/pk)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'{W}/a.wav'],input=A.astype(np.float32).tobytes(),check=True)
with open(f'{W}/list.txt','w') as f:
    for p,d in segs: f.write(f"file '{p}'\nduration {d:.4f}\n")
    f.write(f"file '{segs[-1][0]}'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{W}/list.txt','-i',f'{W}/a.wav','-vf','fps=10,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','28','-c:a','aac','-b:a','160k','-shortest',OUT],check=True)
print('ok', round(len(A)/SR,1),'s')
