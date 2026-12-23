#!/usr/bin/env python3
"""Run from any working directory. Scene and score files are executable code."""
import argparse, csv, gzip, hashlib, json, math, os, re, shutil
import subprocess as sp, sys, tempfile, zipfile
from pathlib import Path
from fractions import Fraction
HERE=Path(__file__).resolve().parent
ROOT=HERE.parent
ASSETS=ROOT/'assets'
NODE=['node',str(HERE/'stage.cjs')]
FF=['ffmpeg','-nostdin','-v','error','-xerror','-y']
def need(ok,why):
    if not ok:raise ValueError(why)
def out(args):
    return sp.check_output(args,text=True).strip()
def run(*args):
    sp.run(args,check=True)
def sha(f):
    with f.open('rb') as h:return hashlib.file_digest(h,'sha256').hexdigest()
def dump(f,obj):
    f.write_text(json.dumps(obj,indent=2,ensure_ascii=False)+'\n')
def which(p):
    local=Path(p).resolve()
    if re.fullmatch(r'00|0[1-9]|10|starter',p):return ASSETS/'scenes'/p
    if local.is_dir():return local
    raise ValueError('Use a project directory, starter, or an example ID from 00 to 10')
def load(p):
    info=json.loads((p/'project.json').read_text())
    d=info['seconds']
    need(isinstance(d,(int,float)) and d>0 and abs(round(d*60)-d*60)<1e-6,'Bad seconds')
    need(info['title'].strip() and isinstance(info['seed'],int),'Missing title or seed')
    b=info['beats']
    need(0<len(b)<=80 and b==sorted(set(b)) and 0<=b[0] and b[-1]<d,'Check beats')
    for q in info.get('cues',[]):
        need(q['text'].strip() and 0<=q['start']<q['end']<=d,'Bad cue '+str(q))
    for f in ('scene.js','score.py'):need((p/f).is_file(),'Missing '+f)
    return info
def doctor():
    import numpy
    print('Python',sys.version.split()[0],'NumPy',numpy.__version__)
    print(out([*NODE,'--doctor']))
    for name in ('ffmpeg','ffprobe'):print(out([name,'-version']).splitlines()[0])
    for kind,items in [('encoders',['libx264','aac']),('filters',['ebur128','alimiter','scale','tile','select'])]:
        result=out(['ffmpeg','-hide_banner','-'+kind])
        for item in items:need(item in result,'Missing '+item)
    print('Toolchain ready')
def measure(f):
    p=sp.run(['ffmpeg','-nostdin','-hide_banner','-nostats','-xerror','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True,check=True)
    summary=p.stderr.split('Summary:')[-1]
    return [float(re.search(k+r':\s+([-\d.]+)',summary).group(1)) for k in ('I','Peak')]
def drawmap(p,dest):
    with tempfile.TemporaryFile() as tmp:
        sp.run([*NODE,p,'map'],stdout=tmp,check=True)
        tmp.seek(0)
        with gzip.open(dest,'wb',compresslevel=6) as z:shutil.copyfileobj(tmp,z)
def music(p,dest):
    run(sys.executable,HERE/'compose.py',p,dest)
def board(p,target,ts):
    run(*NODE,p,'board',target,*map(str,ts))
def render(p,plan,folder,draft=False):
    classic=plan.get('classic',False)
    music(p,folder)
    rate=15 if draft else 60
    f=folder/('draft.mp4' if draft else 'final.mp4')
    need(not f.exists(),'Choose a fresh output directory')
    db,_=measure(folder/'mix.wav')
    gain=.52 if classic else min(5.5,-15.18-db)
    filt='volume=%.3fdB,alimiter=limit=%s:attack=5:release=%s:level=0:latency=1'%(gain,'0.80' if classic else '0.81',80 if classic else 94)
    scale='scale='+('540:960:' if draft else '')+'in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709'
    with tempfile.TemporaryDirectory(dir=folder) as td:
        tmp=Path(td)/f.name
        with sp.Popen([*NODE,p,'draft' if draft else 'movie'],stdout=sp.PIPE) as image:
            try:
                sp.run([*FF,'-f','rawvideo','-pixel_format','rgba','-framerate',str(rate),'-video_size','1080x1920','-i','pipe:0','-i',folder/'mix.wav','-map','0:v:0','-map','1:a:0','-vf',scale,'-c:v','libx264','-x264-params','colorprim=bt709:transfer=bt709:colormatrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g',str(2*rate),'-threads','4' if classic else '5','-preset','ultrafast' if draft else 'veryfast','-crf','21' if draft else ('14' if classic else '15'),'-af',filt,'-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','title='+plan['title'],tmp],stdin=image.stdout,check=True)
            finally:image.stdout.close()
            need(image.wait()==0,'Scene stopped early')
        partial=folder/'unverified.mp4'
        tmp.replace(partial)
        if not draft:verify(partial,plan,folder)
        partial.replace(f)
        if not draft:
            report=json.loads((folder/'technical.json').read_text())
            report['file']=f.name
            dump(folder/'technical.json',report)
    print(f,flush=True)
def verify(f,plan,folder):
    probe=json.loads(out(['ffprobe','-v','error','-show_streams','-of','json',f]))
    streams=probe['streams']
    need(len(streams)==2,'Expected just video and audio')
    v,a=streams
    n=round(plan['seconds']*60)
    need([v.get(x) for x in ('codec_name','width','height','pix_fmt','color_space')]==['h264',1080,1920,'yuv420p','bt709'],'Wrong video spec')
    tags=[v.get(x) for x in ('color_transfer','color_primaries')]
    if f.name=='unverified.mp4':need(tags==['bt709']*2,'Missing BT.709 tags on new export')
    need(Fraction(v['r_frame_rate'])==Fraction(v['avg_frame_rate'])==60 and int(v['nb_frames'])==n,'Frame rate or count')
    need(a['codec_name']=='aac' and a['sample_rate']=='48000' and a['channels']==2 and abs(float(a['duration'])-plan['seconds'])<.03 and abs(float(a['start_time']))<.025,'Audio format or sync')
    pts=sorted(map(float,out(['ffprobe','-v','error','-select_streams','v:0','-show_entries','packet=pts_time','-of','csv=p=0',f]).splitlines()))
    need(len(pts)==n and all(abs(z-j/60)<1e-6 for j,z in enumerate(pts)),'Irregular frame timestamps')
    raw=out([*FF,'-i',f,'-an','-vf','scale=202:360:flags=area','-f','framemd5','-'])
    hashes=[z.split(',')[-1] for z in raw.splitlines() if not z.startswith('#')]
    need(len(hashes)==n,'Decode incomplete')
    repeats=[i for i in range(1,n) if hashes[i]==hashes[i-1]]
    db,peak=measure(f)
    warnings=[]
    if tags!=['bt709']*2:warnings.append('Check transfer and primaries, some original masters only tag the matrix')
    if repeats:warnings.append('Review adjacent matches in the 202 by 360 decode')
    if abs(db+15.2)>1:warnings.append('Review loudness')
    if peak> -1:warnings.append('Lower peaks before delivery')
    if min(float(a.get('bit_rate',0)),float(v.get('bit_rate',0)))<=0:warnings.append('Inspect bit rates')
    report=dict(file=f.name,sha256=sha(f),frames=n,fps=60,seconds=plan['seconds'],lufs=db,true_peak_dbtp=peak,duplicate_candidates=repeats,warnings=warnings)
    dump(folder/'technical.json',report)
    print(json.dumps(report)[:600])
    indices={0,n-1}
    for tm in plan['beats']:
        indices.update(round(tm*60)+delta for delta in (-4,0,6))
    for cue in plan.get('cues',[]):indices.add(round((cue['start']+cue['end'])*30))
    indices=sorted(j for j in indices if 0<=j<n)
    with (folder/'review-frames.csv').open('w',newline='') as h:
        wr=csv.writer(h);wr.writerow(['page','cell','frame','seconds','cue_targets'])
        for i,j in enumerate(indices):
            wr.writerow([i//16+1,i%16+1,j,round(j/60,4),' | '.join(q['text'] for q in plan.get('cues',[]) if q['start']<=j/60<q['end'])])
    expr='+'.join('eq(n\\,'+str(j)+')' for j in indices)
    run(*FF,'-i',f,'-an','-vf','select='+expr+',scale=270:480,tile=4x4','-fps_mode','vfr','-q:v','2',folder/'review-%02d.jpg')
    run(*FF,'-i',f,'-vn','-c:a','pcm_s16le',folder/'listen.wav')
def pack(target,paths):
    paths=[Path(p).resolve() for p in paths]
    need(len(paths)==len({p.name for p in paths}) and all(p.suffix.lower()=='.mp4' for p in paths),'Use uniquely named MP4 files')
    with zipfile.ZipFile(target,'x',zipfile.ZIP_STORED) as z:
        for p in paths:z.write(p,p.name)
    with zipfile.ZipFile(target) as z:
        need(z.namelist()==[p.name for p in paths] and z.testzip() is None,'Archive failed')
        for p in paths:
            with z.open(p.name) as f:need(hashlib.file_digest(f,'sha256').hexdigest()==sha(p),'Archive mismatch')
def main():
    a=argparse.ArgumentParser()
    sub=a.add_subparsers(dest='action',required=True)
    for k in ['doctor','new','audio','map','board','frame','draft','render','verify','inspect','pack']:
        q=sub.add_parser(k)
        if k=='doctor':continue
        if k=='pack':
            q.add_argument('archive');q.add_argument('files',nargs='+');continue
        q.add_argument('project')
        if k=='inspect':q.add_argument('number',type=int);continue
        q.add_argument('output',type=Path)
        if k=='frame':q.add_argument('number',type=int)
        if k=='board':q.add_argument('times',nargs='*',type=float)
        if k=='verify':q.add_argument('movie',type=Path)
    args=a.parse_args()
    k=args.action
    if k=='doctor':return doctor()
    if k=='pack':return pack(args.archive,args.files)
    if k=='inspect' and not re.fullmatch(r'00|0[1-9]|10|starter',args.project) and Path(args.project).is_dir() and (Path(args.project)/'frames.jsonl.gz').is_file():
        p=Path(args.project).resolve()
    else:
        p=which(args.project);info=load(p)
    if k=='inspect':
        path=ASSETS/'maps'/(p.name+'.jsonl.gz') if p.parent==ASSETS/'scenes' else p/'frames.jsonl.gz'
        with gzip.open(path,'rt') as f:
            for j,line in enumerate(f):
                if j==args.number:return print(json.dumps(json.loads(line),indent=2))
        raise ValueError('Frame outside map')
    dst=args.output.resolve()
    if k=='new':
        dst.mkdir(parents=True,exist_ok=False)
        for name in ('scene.js','score.py','project.json','walk.json'):
            if (p/name).is_file():shutil.copyfile(p/name,dst/name)
        print(dst);return
    if k in ('frame','map','board'):
        dst.parent.mkdir(parents=True,exist_ok=True)
        need(not dst.exists(),'Output already exists')
        if k=='frame':return run(*NODE,p,'frame',dst,str(args.number))
        if k=='map':return drawmap(p,dst)
        need(len(args.times)<=80 and all(0<=t<info['seconds'] for t in args.times),'Invalid board times')
        return board(p,dst,args.times or info['beats'])
    dst.mkdir(parents=True,exist_ok=False)
    if k=='audio':return music(p,dst)
    if k=='verify':return verify(args.movie.resolve(),info,dst)
    board(p,dst/'board.jpg',info['beats'])
    if k=='render':drawmap(p,dst/'frames.jsonl.gz')
    render(p,info,dst,k=='draft')
if __name__=='__main__':main()

