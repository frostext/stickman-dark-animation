function lantern(x,y,sz,heat,q=0){
 at(x,y,q,sz,()=>{
 glow(0,-34,219,A,.65*heat)
 let body=grad(c.createLinearGradient(0,-89,0,2),...(heat?['#ff5335','#ffad31','#fff8ba']:['#142035','#283046','#182333']))
 box(-33,-87,66,84,body,15,heat?light:iron,2)
 for(let j=1;j<=3;j++)line([[-30,-86+j*20],[30,-86+j*20]],'#38211c40',1.4)
 oval(0,-6,26,6,heat?light:iron)
 line([[-21,-4],[0,20],[21,-4]],heat?A:iron,2)
 if(heat)glow(0,-16,66,A,.71)
 })}
function night(time){
 t=time
 let fail=s(.98,1.21),flash=b(.68,.2)+b(.95,.29),f=1210,save=s(23,27.6)
 let shots=[[0,544,970,1.12],[1.21,544,901,.91],[2.75,524,895,.83],[4.01,212,1082,2.02],[5.83,188,1092,2.49],[7.84,228,1010,2.08],[9.11,316,1050,2.03],[10.97,440,1008,1.81],[13.03,672,1019,1.78],[15.67,847,1024,1.97],[16.93,670,1003,1.29],[18.55,533,896,1.02],[20.18,523,581,1.06],[21.82,501,269,1.15],[23.19,543,133,1],[24.98,539,272,.89],[26.82,540,535,.8],[30,540,509,.85]]
 film(t,shots,()=>{
 seed=745
 for(let j=0;j<24;j++){
 let x=j*86-462,top=845+rnd()*443
 box(x,top,84,1330,'#0d1728',2,'#1d2b40',2);if(j%3==1){line([[x+43,top],[x+43,top-59]],iron,2);circle(x+43,top-59,4,R)}
 for(let row=0;row<16;row++)for(let k=0;k<3;k++){
 let yy=top+24+row*43,lit=rnd()>.32&&(t<.9+(j%4)*.15||t>23.86+abs(x-540)/253+row*.08)
 box(x+11+23*k,yy,14,21,lit?(j%2?'#ffe897':'#ffb346'):'#182339',2)}
 }
 for(let j=0;j<5;j++){
 let x=131+201*j,y=f,a=6.44+j*2.25,hit=t>=a,go=17.84+j*.37,fly=prog(t,go,go+4.24)
 base(x-98,x+96,y,'#9baacc',308)
 for(let i=0;i<5;i++)for(let m=0;m<3;m++)box(x-73+m*56,y+38+57*i,32,34,(t<a&&t>1.22)?'#1b2a43':(hit?'#f8b04d':'#fcedbf'),3)
 let left=w(a-2.21,a-1.6,a-.04,a+.68),pass=w(a+.22,a+.82,a+1.1,a+1.74),head=s(go-.76,go-.14),id=[4,0,1,2,3][j]
 let pose=man(id,x-21,y,{scale:.73,face:1,shock:w(1.1+j*.17,1.6+j*.13,2.73,3.18),sad:w(2.94,3.44,a-2,a-.31),g:hit,look:.41*left-.64*head,m:hit?'smile':t<1?'smile':t<2.8?'shock':'sad',
 arms:(q)=>[add(q,[75,36-75*head]),add(q,[-41-16*left,49-71*pass-77*head])]})
 let [ax,ay]=pose.hands[0],lx=ax,ly=ay-10
 if(j===0&&t>3.85&&t<a){
 let v=prog(t,4.03,6.44)
 let xx=x-50+76*v,yy=y-90-56*arc(v)
 glow(xx,yy,94,A,.67);spark(xx,yy,10+5*cos(29*t),A)
 if(t<5.3)star(4.32,xx,yy,A,44)
 }
 if(j<4&&t>a+1&&t<a+2.25){
 let path=tm=>{let v=prog(tm,a+1,a+2.25);return [x+35+201*v,1090-132*arc(v)]}
 trace(path,.48,A,3,a+1);let p=path(t);spark(...p,18,A);glow(...p,72,sun,.8)}
 let drift=(j-2)*27*fly+42*sin(t*1.9+j)*fly
 lx+=drift;ly-=fly*(944+j*42)+max(0,t-go-4.24)*157
 lantern(lx,ly,.65,hit?1:0,.09*sin(t*3+j))
 pop(1.12+j*.15,pose,R);star(a,ax,1090,A,114);star(go,ax,ay,A,75)
 }
 if(t>=18.3){
 seed=543
 for(let i=0;i<49;i++){
 let p=(i/49)*tau,xx=540+16*21*sin(p)**3,yy=289-21*(13*cos(p)-5*cos(2*p)-2*cos(3*p)-cos(4*p))
 let st=18.41+rnd()*3.51,ox=rnd()*1200-60,oy=1230+568*rnd(),v=prog(t,st,24.52+1.29*rnd())
 if(v>0){let z=v*v*(3-2*v)
 lantern(L(ox,xx,z)+29*sin(i+2*t)*(1-z),L(oy,yy,z)+3*sin(2*t+i),(.24+.22*z)*(1+.13*b(26.23,1.22)+.1*b(27.73,1.15)),1,.13*cos(t*2+i))}
 }}
 glow(540,202,663,sun,.39*save)
 },{back:()=>{glow(540,666,926,'#3c5abc',.13+.34*(1-fail)+.31*save+flash*.68)
 if(t>.54&&t<1.41)fade(flash,()=>{rim([[801,0],[537,249],[620,240],[497,446],[611,418],[415,942]],'#99deff',6);glow(480,911,431,C,.64)})},shake:flash*16})
 sub(t,26.21,30,'Light travels.',A,279,75)
}
animate(night,30)
