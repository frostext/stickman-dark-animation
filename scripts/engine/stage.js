const mint=accents[0],rose=accents[1],violet=accents[2],ink='#0c1422',iron='#8da5bf',cream='#fff0ac',sun='#ffa831'
let t=0,eyeX,eyeY,zoom,windSpeed
const s=(a,b)=>S(t,a,b),u=(a,b)=>prog(t,a,b),b=(a,d)=>beat(t-a,d),w=(a,c,d,e)=>win(t,a,c,d,e),k=arr=>K(t,arr),cr=arr=>curve(t,arr)
const up=(a,d=.43)=>arc(u(a,a+d)),repeat=(a,dt,n,fn)=>{for(let j=0;j<n;j++)fn(a+dt*j,j)}
function flecks(a,x,y,hue=A,scale=1,count=33){
 let dt=t-a;if(dt<0||dt>1.81)return
 seed=178
 for(let i=0;i<count;i++){
 let vx=rnd()*628-314,vy=-118-rnd()*538,v=rnd()*.57+.61,r=rnd()*6+1
 fade(1-S(dt,v,v+.44),()=>at(x+vx*scale*dt,y+(vy*dt+465*dt*dt)*scale,dt*vx*.033,scale,()=>poly([[-r,-r],[r,-r*.34],[r*.72,r],[-r*.55,r*.56]],i%4?hue:B)))}
}
function blast(a,x,y,col=A,sz=1){burst(t-a,x,y,col,sz);flecks(a,x,y,col,sz*.93)}
function star(a,x,y,col=A,r=77){flare([x,y],t-a,col,r)}
function pop(a,who,col=A,ang=-1.27){ticks(...who.head,ang,t-a,col)}
function man(i,x,y,opt={}){
 let {walk=0,step=x,scale=.81,cheer=0,jump=0,sad=0,shock=0,face=1,point=0,duck=0,lift=0,wave=0,clap=0,pull=0,body=0,look=0,run=0}=opt
 if(walk||run)walk=max(walk,run)
 let f=t*3.5+i*2.5,p=step/(scale*(run?139:95))*PI*face+.65*i,a=cos(p),v=walk
 let feet=[0,1].map(j=>{
 let q=p+j*PI,sn=sin(q),on=cos(q)
 return [L((j?23:-22)-jump*20*(j?-1:1),-(33+10*run)*sn,v),-3-(j?26:45)*jump-(23+28*run)*v*max(0,-on)]})
 let lean=body+.04*sin(f)+.32*sad+.45*duck+.14*walk+.25*run-.26*shock+.14*pull
 let opt2={id:i,g:0,dir:face,feet,lean,nod:lean+look+.46*sad-.24*cheer-.19*lift,air:jump+.19*abs(a)*v,bend:duck+.15*sad+.08*cheer+.11*shock+.2*(1-abs(a))*v,
 m:shock>.48?'shock':sad>.48?'sad':cheer+wave+clap>.18?'smile':'',mark:style(i,t,max(walk,jump,.1)),
 arms:(q,head,h)=>[0,1].map(j=>{
 let r=j?-1:1,hand=add(q,[r*(17+v*45*a+4*sin(f)),63-v*abs(a)*28-run*16])
 let move=(amount,dx,dy)=>{if(amount>0)hand=lerp(hand,add(q,[dx,dy]),min(1,amount))}
 move(sad,14*r+25,68);move(jump,54*r,-36+12*r);move(duck,45*r,44)
 move(cheer,47*r,-56+9*sin(f*3+j));move(lift,r*39,-64)
 move(pull,66,-12+27*j)
 if(!j){move(point,71,-9+6*sin(f));move(wave,40+18*sin(f*2.8),-53)}
 move(clap,54+8*r,r*(4+16*(1+cos(f*5)))-7)
 return hand}),...opt}
 return actor(t+i*.51,x,y-scale*(v*(run?10:3)*a*a+2.6*sin(f)+2.6),scale,opt2)
}
function label(x,y,msg,col=A,sz=32,width=201,angle=0){
 at(x,y,angle,1,()=>{glow(0,0,width*.84,col,.18,.46);box(-width/2,-sz*.89,width,sz*1.78,'#0a101a',6,col,3);letters(msg,0,0,sz,col,width*.88)})}
function sunup(f,h=1120,col='#f68a43'){
 if(f<=0)return
 fade(f,()=>{c.fillStyle=grad(c.createLinearGradient(0,0,0,1720),'#04091b','#1c2543','#943e42',col);c.fillRect(0,0,W,H)
 let y=h+313*(1-f),x=740-f*91;glow(x,y,810,col,.9);glow(x,y,440,A,.46);circle(x,y,148,grad(c.createLinearGradient(0,y-148,0,y+145),'#fffada','#fba858'))})
}
function vista(f,level=1280,offset=0,city=0,col='#fa9954'){
 sunup(f,level-154,col)
 for(let i=0;i<3;i++){
 seed=497+i*108
 for(let j=0;j<17;j++){
 let x=((j*129+4800-offset*(.09+i*.09))%2193+2193)%2193-480,y=level+167*i+rnd()*321,w=103+74*rnd(),co=['#392740','#211c34','#0a101e'][i]
 if(city){
 box(x,y,w,1591,co);if(rnd()>.47){box(x+w*.25,y-24,w*.5,32,co);line([[x+w*.5,y],[x+w*.5,y-56]],co,4)}
 for(let k=0;k<12;k++){let xx=x+13+(k%3)*w/4;let yy=y+23+floor(k/3)*31;if(rnd()<.47)box(xx,yy,7,12,'#ffcc7978')}
 }else{poly([[x-412,y+523],[x,y],[x+410,y+523],[x+420,y+1500],[x-411,y+1500]],co);poly([[x-82,y+106],[x,y],[x+78,y+100],[x+20,y+59],[x,y+85],[x-30,y+62]],'#b1cced31')}
 }
 }}
function film(time,shots,draw,opts={}){
 t=time;clear(t)
 let [x,y,z]=Array.isArray(shots[0])?cr(shots):shots
 let {back,shake=0,tint='#324963',roll=0}=opts
 eyeX=x;eyeY=y;zoom=z;if(row)row.camera=[x,y,z,roll,shake*sin(t*66),shake*cos(81*t)]
 if(back)back()
 glow(540,830,1080,tint,.13)
 seed=915
 for(let j=0;j<86;j++){
 let a=((rnd()*1510-.061*x+1900)%1450+1450)%1450-186,bb=(rnd()*2450+2590-.081*y-10*t)%2180-111
 fade(.185+.17*cos(j+2.5*t),()=>circle(a,bb,.7+1.43*rnd(),B))}
 at(540,960,roll,z,()=>{c.translate(-x+shake*sin(t*66),-y+shake*cos(81*t));draw()})
}
function trace(fn,age=.55,col=A,width=6,start=0){
 let a=fn(t)
 for(let j=1;j<=20;j++){let v=j/20,dt=t-v*age;if(dt<start)break
 let p=fn(dt)
 fade(1-v,()=>{line([a,p],col+'32',width*4);line([a,p],col,width*(1-v)+.3)})
 a=p}}
function confetti(a,col=A){
 let v=t-a;if(v<0||v>6)return
 seed=829
 for(let i=0;i<170;i++){
 let r=rnd()*6+2,xx=rnd()*1100+48*sin(i+4*v),yy=(v*(310+rnd()*396)-rnd()*1350)
 if(yy>-12&&yy<1919)at(xx,yy,7*v+i,1,()=>box(-r,-3,r*2,6,[col,B,C,rose][i%4]))
 }}
function wheel(x,y,r,ang,col=iron){at(x,y,ang,r/50,()=>{circle(0,0,50,ink);ring(0,0,48,col,4)
 for(let i=0;i<10;i++)line([[0,0],vec(tau*i/10,46)],col,1.8);circle(0,0,8,B)})}
function medal(x,y,col=A){
 glow(x,y,64,col,.4);circle(x,y,17,col);ring(x,y,13,'#98651a',2);spark(x,y,9,light)}
