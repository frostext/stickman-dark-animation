def note(t,n,v=.5,pan=.1):
 u=T(1.42);f=tone(n)
 x=(osc(f,u)+.38*osc(2.004*f,u)+.19*osc(f*3.02,u)+.1*osc(f*4.061,u))*exp(-u*6)*(1-exp(-420*u))
 mix(music,t,x,.132*v,pan)
def step(s,v=1,pan=0):
 u=T(.16)
 a=(colored(u,73,480)*.71+colored(u,820,4200)*.23)*exp(-31*u)*(1-exp(-820*u))
 mix(fx,s,a,.115*v,pan)
 boom(s+.011,44,.14*v,.42)
def ping(t,n,v=.5):
 clang(t,tone(n),.077*v,-.16,1.33)
 clang(t+.081,tone(n+7),.041*v,.26,1.52)
def applause(t):
 for i in range(34):
  u=T(.068);mix(fx,t+r.uniform(0,.39),colored(u,650,3700)*exp(-u*r.uniform(42,100)),r.uniform(.014,.039),r.uniform(-.85,.85))
def beat(t,vol=.5):
 boom(t,35,.15*vol,.83)
 u=T(.135);mix(music,t,colored(u,4000,8400)*exp(-42*u),.014*vol,.15)
def flourish(s,n):
 for i,j in enumerate([0,4,7,12]):piano(s+i*.117,n+j,.68-i*.08,.25-i*.16,.75)

def scoop(s,f,g,d,v=.11,p=0):
 t=T(d);x=sin(2*pi*(f*t+(g-f)*t*t/(2*d)))
 mix(fx,s,x*sin(pi*t/d)**.72,v,p)

D=[38,45,53,57,62];F=[41,48,53,57,60];Bb=[34,41,53,57,62];C=[36,43,52,55,60];G=[31,38,50,58,62];Am=[33,40,52,57,60];A=[33,40,52,57,61]
def silk(start,n,d,v=.7,pan=0):
 t=T(d+.42);f=tone(n)
 env=(1-exp(-8*t))**1.32*np.minimum(1,(d+.42-t)/.47)**2
 for j in [-1,1]:
  m=t*(1+.0016*j)+.00034*sin(5.2*t)+.00021*sin(32*t+j*.17)
  a=sum(osc(f*i,m)*b for i,b in enumerate([0,.73,.3,.2,.091,.04,.027,.02]) if i)
  mix(music,start,env*a,.042*v,pan+.31*j)
def paper(s,v,pan=0,d=.23):
 u=T(d);x=colored(u,1300,7900)*.61+.32*colored(u,490,1900)
 mix(fx,s,x*(.37+.63*sin(u*198)**4)*sin(pi*u/d)**.87,.056*v,pan)
 for j in range(10):
  u=T(.044);mix(fx,s+r.uniform(.01,d*.91),colored(u,1850,7800)*exp(-151*u),.023*v,pan)
def thunk(s,v,p):
 u=T(.22)
 mix(fx,s,(colored(u,750,6900)*.52+colored(u,175,1700)*.71+osc(169,u))*(1-exp(-1800*u))*exp(-47*u),v*.22,p)
 boom(s,38,v*.25,.67)
def sweep(s,d,vol):
 u=T(d);a=colored(u,1700,8900)*.53+colored(u,380,3800)*.27
 mix(fx,s,a*(u/d)**2*.064*vol,-.17)
 u=T(1.7);mix(fx,s+d,colored(u,3600,11400)*.044*vol*exp(-3.2*u),.86,.28)
def bass(s,n,d,vol):
 u=T(d);w=osc(tone(n),u)+.25*osc(tone(n+12),u)
 mix(music,s,w*(1-exp(-35*u))*np.minimum(1,(d-u)/.24),.087*vol)
def harp(start,notes,dt=.125,v=.49):
 for j,n in enumerate(notes):
  note(start+dt*j,n,v,.41*sin(2.2*j))
  if j%2==0:ping(start+dt*j,n+12,v*.39)

ix=plan["seed"]
if not classic:r=np.random.default_rng(591+ix)
def rhythm(s,bpm,v,kind=0):
 for i in range(8):
  z=s+bpm*i/2
  if i in ([0,3,6] if kind==0 else [0,4,5]):
   boom(z,36,.129*v,.69)
  if i in [2,6]:
   q=T(.25);mix(music,z,(.67*colored(q,573,4351)+osc(199,q)*.57)*exp(-27*q),.058*v,.07)
  q=T(.092);mix(music,z,colored(q,5400,9600)*exp(-65*q),(.013+i%2*.009)*v,-.25)
def string(s,n,v=.5,pan=.12):
 q=T(1.7);f=tone(n);z=0
 for j in range(1,9):
  z+=osc(f*(j+.00019*j*j),q)*sin(j*2.41)*exp(-q*(2.6+j*.67))/(j**.84)
 z=z*(1-exp(-294*q))+colored(q,2100,6800)*.025*exp(-q*71)
 mix(music,s,z,.22*v,pan)
def strum(s,ch,v):
 for j,n in enumerate(ch):string(s+.009*j,n,v,.24)
def motif(start,bar,pattern,key,style=0,level=.85):
 for i,letter in enumerate(pattern):
  a=start+bar*i
  if letter=='-' or a>=duration-.52:continue
  h=[n+key for n in {'d':D,'f':F,'b':Bb,'c':C,'g':G,'m':Am,'a':A}[letter]]
  d=bar/8;v=level
  if style in [0,1,3,4,5]:
   pad(a,bar,h,v*(.84 if style!=5 else 1.08))
   piano(a,h[0],v*.81,-.12,bar*.6)
  else:
   note(a,h[0],.91*v,-.1)
  if style in [1,2,4,5]:bass(a,h[0],bar,.61*v)
  if style in [2,3,5]:rhythm(a,d*2,.71*v,0 if style!=3 else 1)
  if style==0:
   for j in range(4):
    piano(a+d*2*j,h[[2,4,3,1][j]]+12*(j==2),v*(.78-.07*j),.32*sin(j),1.16)
   if i%2==1:note(a+d*7,h[-1]+12,.42*v)
  if style==1:
   for j in [0,1,2,3,5,6]:
    note(a+j*d,h[[2,3,4,3,1,2,3][j]]+12,.47*v,.33*cos(j))
   silk(a,h[2],bar-.32,v)
  if style==2:
   for j in [0,2,3,5,6]:
    note(a+j*d,h[[1,2,3,1,3,2,4][j]],v*[.65,.44,.76,.6,.7][[0,2,3,5,6].index(j)],.27*cos(j))
   for j in [1,4,7]:strum(a+d*j,h[1:4],v*.56)
  if style==3:
   for j in range(8):string(a+d*j,h[[1,3,2,3,1,2,4,3][j]],.71*v,.4*cos(j*2))
   if i%2==0:silk(a,h[4],bar*1.2,v*.9)
  if style==4:
   for j in range(4):silk(a+j*d*2,h[[1,2,1,3][j]],.26,.91*v,-.12)
   piano(a+2*d,h[4],v*.45,.18,.84)
   boom(a,h[0],.119*v,1.15)
  if style==5:
   p=h[4]+12 if i%2==0 else h[3]+12
   silk(a,p,bar-.21,1.02*v,-.13)
   piano(a,p,v*.65,.23,1.2)
   for j in [0,2,3,4,6,7]:note(a+d*j,h[[2,4,3,2,4,1,3,4][j]],.51*v,.23*sin(j))
def steps(a,e,d,v):
 for z in np.arange(a,e,d):step(z,v*r.uniform(.63,1.13),r.uniform(-.3,.3))
def crowd(s,d,v):
 for i in range(int(d*29)):
  z=r.uniform(0,d);q=T(.111);mix(fx,s+z,colored(q,510,5136)*exp(-q*53),v*r.uniform(.012,.053)*(1-z/d)**.6,r.uniform(-.77,.77))
def bell(s,n,level=1):
 ping(s,n,.78*level);piano(s+.009,n-12,.41*level)
def rain(s,d,level=1):
 q=T(d)
 for pan in [-.64,.64]:
  mix(fx,s,(colored(q,490,4700)*.59+colored(q,140,830)*.7)*np.clip((d-q)*.45,0,1)*(.84+.11*sin(q*2.3)),.014*level,pan)
def build(a,z):
 sweep(a,z-a,.72);wind(a,z-a+.32,.056,2103);boom(z,33,.29,1.48)
def joy(s,n):
 harp(s,[n,n+4,n+7,n+12,n+16,n+19],.126,.55);bell(s+.38,n+12);boom(s,36,.21,.94)
