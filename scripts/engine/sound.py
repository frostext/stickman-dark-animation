import sys
import numpy as np, json,wave
from numpy import exp,sin,cos,pi
duration=plan["seconds"]
r=np.random.default_rng(487)
sr=48000
N=round(duration*sr)
music=np.zeros((2,N))
fx=np.zeros_like(music)
def T(d):return np.arange(round(d*sr))/sr
def tone(n):return 440*2**((n-69)/12)
def osc(f,t):return sin(2*pi*f*t)
def mix(a,start,b,amp,pan=0):
 if start < 0 or abs(pan)>1: raise ValueError((start,pan))
 s=int(round(start*sr));l=min(len(b),N-s)
 if l>0:a[:,s:s+l]+=amp*b[None,:l]*np.array([[np.sqrt(1-pan)],[np.sqrt(1+pan)]])
def colored(t,lo,hi):
 f=np.fft.rfftfreq(len(t),1/sr)
 x=np.fft.irfft(np.fft.rfft(r.standard_normal(len(t)))*np.exp(-(f/hi)**2)*(1-np.exp(-(f/lo)**2)),n=len(t))
 return x/(x.std()+1e-7)
def piano(start,n,vol=1,pan=0,decay=1):
 t=T(3.9*decay);f=tone(n);v=0
 for i,a in enumerate([1,.43,.24,.12,.072,.03,.017],1):
  h=f*i*(1+.00012*i*i)
  v+=a*(.56*osc(h,t)+.44*osc(h*1.0016,t))*exp(-t*(.99+i*.39)/decay)
 v*=1-exp(-t*160)
 v+=colored(t,170,2600)*.026*exp(-t*31)
 mix(music,start,v,.127*vol,pan)
def pad(start,d,notes,amp):
 t=T(d+1.3);env=np.minimum(1,t/.39)**1.2*np.clip((d+1.3-t)/1.55,0,1)**1.5
 for n in notes:
  f=tone(n)
  for det,pan in [(-.0022,-.67),(.0011,.67),(0,.01)]:
   u=t+det*t+.00023*sin(t*3+r.random()*3)
   v=osc(f,u)+.24*osc(f*2,u)+.113*osc(f*3,u)+.042*osc(f*4,u)
   mix(music,start,v*env*(.79+.2*cos(t*2+r.random()*5)),amp*.012,pan)
def boom(time,n,amp,d=.65):
 t=T(d*2);f=tone(n)
 v=sin(2*pi*(f*t-2.1*exp(-t*26)))+.36*osc(2*f,t)
 mix(fx,time,v*(1-exp(-t*380))*exp(-t*4/d),amp)
def wind(s,d,A,fr=1100,pan=0):
 t=T(d);env=sin(pi*t/d)**2
 mix(fx,s,env*(.62*colored(t,90,420)+.45*colored(t,480,fr)),A,pan)
def clang(s,f,a,pan,d):
 t=T(1.3*d)
 chord=sum(v*osc(f*h,t)*exp(-t*(3+2*i)/d) for i,(h,v) in enumerate([(1,1),(2.64,.5),(4.04,.18),(5.4,.13)]))
 mix(fx,s,chord*(1-exp(-t*1550)),a,pan)
def stone(s,v,pan,kind):
 t=T(.49)
 v1=.5*colored(t,1100,6500)*exp(-t*76)+.84*colored(t,230,1700)*exp(-t*31)+.8*colored(t,90,480)*exp(-t*19)
 mix(fx,s,v1*(1-exp(-t*1700)),.125*v,pan)
 clang(s+.003,kind,.076*v,pan,.41)
 boom(s,41,.25*v,.59)
 for j in range(13):
  dt=r.uniform(.035,.49);t=T(.074)
  mix(fx,s+dt,exp(-91*t)*(colored(t,450,4400)+.83*osc(r.uniform(450,1500),t)),.045*v*(.55-dt),r.uniform(-.6,.6))
def space(a,level):
 v=a.copy()
 for j in range(21):
  dt=.042+j*.037+r.uniform(0,.021)
  i=int(sr*dt)
  v[:,i:]+=a[::-1,:-i]*level*exp(-dt*3.6)*r.choice([-1,1])
 return v
