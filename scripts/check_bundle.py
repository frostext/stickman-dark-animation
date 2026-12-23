"""Check the shipped skill from a new folder. Run before editing."""
import csv,gzip,hashlib,json,sys,subprocess as sp,tempfile
from pathlib import Path
from fractions import Fraction
sys.dont_write_bytecode=True
from reel import ROOT,ASSETS,load,need,doctor,sha,out
def main():
    receipt=json.loads((ROOT/'inventory.json').read_text())
    for path,metadata in receipt['files'].items():
        f=ROOT/path
        need(f.is_file() and f.stat().st_size==metadata['bytes'] and sha(f)==metadata['sha256'],'Changed or missing '+path)
    print(receipt['edition'],len(receipt['files']),'files checked')
    doctor()
    total=0
    for i in range(11):
        k=f'{i:02d}'
        p=load(ASSETS/'scenes'/k)
        n=round(p['seconds']*60)
        total+=n
        if receipt['edition']=='complete':
            root=ASSETS/'masters'
            film=next(root.glob((k+'-' if i else 'Room-')+'*.mp4'))
            v,a=json.loads(out(['ffprobe','-v','error','-show_streams','-of','json',film]))['streams']
            need((v['width'],v['height'],Fraction(v['avg_frame_rate']),int(v['nb_frames']))==(1080,1920,60,n),k+' video')
            need(a['codec_name']=='aac' and int(a['sample_rate'])==48000 and a['channels']==2 and abs(float(a['duration'])-p['seconds'])<.03,k+' audio')
            sound=json.loads(out(['ffprobe','-v','error','-show_streams','-of','json',root/(k+'.flac')]))['streams'][0]
            need(sound['codec_name']=='flac' and int(sound['sample_rate'])==48000 and sound['channels']==2 and round(float(sound['duration'])*48000)==800*n,k+' FLAC')
            count=0
            with gzip.open(ASSETS/'maps'/(k+'.jsonl.gz'),'rt') as h:
                for j,z in enumerate(h):
                    r=json.loads(z)
                    need(r['frame']==j and r['sample']==800*j and abs(r['seconds']-j/60)<.00006 and r['camera'][2]>0,k+' frame '+str(j))
                    count+=1
            need(count==n,k+' incomplete map')
            with (ASSETS/'maps'/(k+'-audio.csv')).open() as h:
                need(any(csv.DictReader(h)),k+' missing cues')
    need(total==22260,'Example duration mismatch')
    with tempfile.TemporaryDirectory() as td:
        for job,key,args in [('frame','starter',['93']),('board','00',['.39','6.1','28.4','38'])]:
            dest=Path(td)/('pose.png' if job=='frame' else 'poses.jpg')
            sp.run([sys.executable,ROOT/'scripts/reel.py',job,key,dest,*args],check=True)
            need(dest.stat().st_size>1024,'Empty preview')
    print('Passed. 11 project sources representing',total,'frames, plus the motion study.')
if __name__=='__main__':main()

