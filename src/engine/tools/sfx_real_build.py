"""Cut CC0 BigSoundBank recordings into one-shot SFX + ambience beds (44.1 kHz mono wav).
usage: python3 -I build_lib.py <dl_dir> <out_dir>"""
import sys, subprocess
D, O = sys.argv[1], sys.argv[2]
# name: (file, start, dur, extra filter, fade_out)
LIB = {
 'r_kokok':       ('0440', 0.15, 1.95, '', 0.25),             # ayam jantan berkokok (dekat)
 'r_kokok_jauh':  ('0704', 0.25, 2.5, 'lowpass=f=3500,volume=0.6', 0.3),
 'r_kentongan':   ('1488', 0.0, 1.7, 'asetrate=44100*0.62,aresample=44100,lowpass=f=2600', 0.15),  # 4 ketukan kayu, nada diturunkan
 'r_tok':         ('1488', 0.0, 0.35, 'asetrate=44100*0.62,aresample=44100,lowpass=f=2600', 0.1),
 'r_klik':        ('0052', 0.17, 0.35, '', 0.05),             # saklar lampu
 'r_gembok':      ('2425', 0.42, 1.4, '', 0.2),               # kunci/gembok digoyang
 'r_pintu_derit': ('3205', 1.8, 1.1, '', 0.2),
 'r_pintu_buka':  ('1702', 0.05, 0.85, '', 0.15),
 'r_panci':       ('2956', 0.05, 1.3, '', 0.3),
 'r_rolling':     ('2470', 0.25, 3.2, '', 0.5),               # rolling door warung naik
 'r_whoosh':      ('1796', 0.15, 0.6, '', 0.1),
 'r_kepak':       ('2891', 0.3, 1.5, '', 0.2),                # kepak sayap
 'r_anjing':      ('2954', 0.05, 0.7, '', 0.1),
 'r_kriuk':       ('1430', 2.1, 1.6, '', 0.2),
 'r_menguap':     ('1406', 0.6, 3.6, '', 0.3),
 'r_lampu_kedip': ('2143', 0.05, 0.45, '', 0.05),
 'r_kompor':      ('0057', 0.0, 1.8, 'volume=6', 0.3),
 'r_langkah':     ('0510', 0.2, 1.6, '', 0.2),
 'r_tawa_anak':   ('1660', 0.05, 4.1, '', 0.6),
 'r_tawa_ramai':  ('0480', 5.0, 4.0, '', 0.8),
 'r_burung_hantu':('0936', 0.0, 3.0, '', 0.5),
 # ambience beds (looped by the mixer)
 'bed_malam':     ('0425', 0.04, 14.0, '', 0.0),              # jangkrik malam
 'bed_pagi':      ('0222', 9.0, 18.0, '', 0.0),               # burung pagi
 'bed_warga':     ('2969', 2.0, 20.0, '', 0.0),               # obrolan warga di luar
}
for n, (f, s, d, af, fo) in LIB.items():
    fl = (af + ',' if af else '') + 'afade=t=in:d=0.01'
    if fo: fl += f',afade=t=out:st={max(0, d - fo):.2f}:d={fo}'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s),'-t',str(d),'-i',f'{D}/{f}.mp3','-af',fl,'-ac','1','-ar','44100',f'{O}/{n}.wav'], check=True)
    print(n)
