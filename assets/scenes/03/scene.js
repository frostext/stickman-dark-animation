function snip(x,y,a,sz,open){
 at(x,y,a,sz,()=>{
 for(let j of [-1,1])at(0,0,j*(.12+.41*open),1,()=>{
 ring(-40,j*-5,13,A,6);line([[-28,-j*6],[0,0]],A,6)
 poly([[-4,-6],[62,-3],[2,6]],j==1?'#a3bddc':B);circle(0,0,4,'#ac6f1f')
 })})}
function puppet(tm){
 t=tm
 let end=s(17.69,19.15),dance=w(3.9,4.5,8.82,9.28),proud=s(22.4,23.78),y=1300
 let shots=[[0,542,768,1.19],[1.42,512,895,1.08],[3.17,538,909,1.12],[5.6,547,855,1.1],[7.39,489,1093,1.31],[9.42,250,1149,2.04],[10.71,228,1210,2.69],[12.54,225,1128,2.43],[13.89,341,1034,1.76],[15.68,623,955,1.34],[17.62,708,1005,1.34],[18.56,534,649,1.08],[19.64,512,959,1.15],[21.37,538,1124,1.33],[24.19,529,1035,1.17],[27.4,535,1080,1.43],[30,540,1000,1.22]]
 let spin=13.06,move=tm=>curve(tm,[[spin,238,1115],[13.51,246,960],[14.97,455,906],[16.31,660,946],[17.68,858,990],[18.38,1067,758],[19.02,1516,1194]])
 film(t,shots,()=>{
 base(-660,1880,y)
 for(let x of [-106,1182])for(let j=0;j<4;j++){
 let a=(x<0?1:-1)*j
 box(x+a*29-88,-730,98,2040,grad(c.createLinearGradient(x-80+29*a,0,x+29*a,0),'#270a1f','#781629','#2f0616'),40)}
 let cmd=t<1.66?'SMILE':t<4.05?'BOW':t<9.2?'DANCE':'OBEY'
 let top=481-560*end
 if(end<1){
 let sh=sin(14*t)*4*w(13.32,14.8,17.9,18.66)
 label(540+sh,top+87,cmd,R,50,297)
 let blink=1-.96*b(1.71,.21)-.92*b(4.09,.24)-.89*b(9.21,.24)
 glow(540,top-64,222,R,.47)
 at(540+sh,top-64,.07*sin(5*t),1,()=>{
 c.scale(1,blink);c.beginPath();c.moveTo(-126,0);c.quadraticCurveTo(0,-116,126,0);c.quadraticCurveTo(0,116,-126,0);c.fillStyle='#290b14';c.fill();c.strokeStyle=R;c.lineWidth=5;c.stroke()
 let xx=t>9?-49+100*s(13,17.9):36*sin(t*3)
 circle(xx,0,37,R);circle(xx,0,22,ink);circle(xx+8,-9,8,B)})
 line([[152,top+168],[929,top+168]],'#c33041',9)
 for(let j of [-1,1])line([[540+j*118,top+126],[540+j*254,top+168]],'#a24354',5)}
 let people=[]
 for(let i=0;i<4;i++){
 let id=[4,1,3,0][i],x=218+i*211
 let cut=[13.51,14.97,16.31,17.68][i],free=s(cut,cut+.32),bow=w(1.68,2.09,3.37,3.97),search=i==0?w(9.32,10.59,11.02,12.37):0
 let d=i==0?w(9.23,10.51,12.47,13.18):0
 let swing=sin(6.18*(t-4.43))*dance,jump=(i==1||i==2)?pow(max(0,cos(5.25*(t-23.61))),1.47)*proud:0
 let air=abs(swing)
 let yy=y-132*air-144*jump-33*(1-search)*(1-free)*w(9.11,9.72,17.61,18.07)
 let pick=w(19.6,20.37,20.83,21.92)
 let side=i==3||i==0,rope=side?s(20.03,21.78):0
 let p=man(id,x,yy,{scale:.86,g:t>cut,face:i>1&&t>19?-1:1,body:bow*.74+.94*search+.28*swing+.42*pick,look:.43*search-.62*w(cut,cut+.52,19.2,20.1),jump:max(air,jump),angle:swing*.26,duck:.38*bow+.86*search+.65*pick+.64*b(cut+.12,.42),m:t<1.64?'smile':t<cut?'sad':'smile',
 arms:q=>[0,1].map(j=>{
 let a=j?-1:1
 let pt=add(q,[a*51,-42+18*swing*a-10*sin(t*3)])
 pt=lerp(pt,add(q,[a*35,61]),free)
 if(i===0&&!j){pt=lerp(pt,[85,-19],search);pt=lerp(pt,add(q,[60,-41]),w(11.17,12.37,12.89,13.41))}
 if(!j&&side)pt=lerp(pt,add(q,[64,24+31*sin(5.25*(t-23.61))*proud]),rope)
 if(!side)pt=lerp(pt,add(q,[a*51,-37]),max(jump,.66*proud))
 return pt})})
 people.push(p)
 for(let j=0;j<2;j++){
 let anchor=[x+(j?-49:49),top+168],hand=p.hands[j],a=S(t,cut,cut+.82)
 if(t<cut)rim([anchor,hand],'#dc4459',2.1)
 else if(a<1){fade(1-a,()=>{quad(anchor,add(anchor,[sin(t*23)*41,122]),lerp([x,958],anchor,a),R,3)
 line([[x+39*j,L(966,y,a)],hand],R,2)})}
 let x1=x+46*(j?1:-1)
 fade(s(cut,cut+.84)*(1-s(20.27,21.82)),()=>quad([x1-91,y],[x1,y-24-12*j],[x1+97,y],R,3))
 }
 if(i==0){pop(9.43,p,A);if(t<spin){
 let v=s(10.61,11.14),h=lerp([296,y-12],p.hands[0],v)
 snip(h[0]+12*v,h[1]-5*v,-.04-.99*v,.68,.15+.7*v)
 if(t>8&&t<10.67)spark(310,1282,10+9*sin(5*t),A)}}
 star(cut,x,[960,906,946,990][i],A,126)
 }
 if(t>=spin&&t<19){
 let v=move(t);trace(move,.24,A,2.5,spin)
 let close=0;for(let a of [13.51,14.97,16.31,17.68])close+=b(a-.13,.27)
 snip(...v,-1.36+.25*sin(t*4),.83,1-close)}
 if(t>20.44){
 let p=people[0].hands[0],q=people[3].hands[0],v=s(20.44,21.96)
 let h=L(y+41,1118+311*cos(5.25*(t-23.61)),proud)
 quad(lerp([247,y],p,v),[548,h],lerp([809,y],q,v),A,5)
 for(let j=0;j<5;j++)star(23.61+j*tau/5.25,540,1294,A,64)}
 blast(17.97,540,450,R,.94)
 },{shake:8*b(17.91,.44),tint:t<18?'#6b1935':'#5a3b18'})
 sub(t,26.63,30,'Your move.',A,430,82)
}
animate(puppet,30)
