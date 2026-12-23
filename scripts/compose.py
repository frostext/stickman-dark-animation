"""Render one trusted score with its own random streams, stems and cue log."""
import sys, json, wave, csv
from pathlib import Path
import numpy as np
engine=Path(__file__).resolve().parent/'engine'
project, dest=map(Path,sys.argv[1:])
plan=json.loads((project/'project.json').read_text())
classic=plan.get("classic",False)
def evaluate(filename,env):
    exec(compile(filename.read_text(),str(filename),'exec'),env)
base={'plan':plan,'__name__':'synth'}
evaluate(engine/'sound.py',base)
env=dict(base,classic=classic)
evaluate(engine/'instruments.py',env)
score=project/'score.py'
events=[]
def cue(frame,event,arg):
    if event!='call' or frame.f_back.f_code.co_filename!=str(score):return
    code=frame.f_code
    if code.co_filename not in (str(engine/'instruments.py'),str(engine/'sound.py')):return
    if code.co_name in ('T','colored','osc','tone','space'):return
    args=[frame.f_locals[x] for x in code.co_varnames[:code.co_argcount]]
    if code.co_name=='mix':args=[args[1],*args[3:]]
    start=float(args[0])
    events.append((round(start*60),round(start*48000),round(start,6),code.co_name,frame.f_back.f_lineno,repr(args[1:])))
sys.setprofile(cue)
try:evaluate(score,env)
finally:sys.setprofile(None)
evaluate(engine/'mix.py',env)
dest.mkdir(parents=True,exist_ok=True)
with (dest/'events.csv').open('w',newline='') as handle:
    out=csv.writer(handle)
    out.writerow(['nearest_frame','sample','seconds','sound','score_line','parameters_after_time'])
    out.writerows(sorted(events))
for key in ('music','fx','v'):
    x=env[key]
    if x.shape!=(2,round(48000*plan['seconds'])) or not np.isfinite(x).all():raise ValueError('Bad audio '+key)
    peak=float(np.max(np.abs(x)))
    if key=='v' and not 0.0001<peak<1:raise ValueError('Empty or clipped mix')
    divisor=1 if key=='v' else max(1,peak/.96)
    if divisor>1:print(key,'listening stem attenuation factor',divisor)
    with wave.open(str(dest/(('mix' if key=='v' else key)+'.wav')),'wb') as handle:
        handle.setparams((2,2,48000,0,'NONE','NONE'))
        handle.writeframes((x.T*(32760/divisor)).astype('<i2').tobytes())

