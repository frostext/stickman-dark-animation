function flower(x,y,v,i){
 if(v<=.005)return
 at(x,y,.068*sin(2*t+i),v,()=>{
 let h=102+58*sin(i*871)
 quad([0,0],[18,-h*.5],[0,-h],mint,4)
 for(let j of [-1,1])oval(15*j+7,-h*.4-j*9,20,8,j==1?'#52cf88':'#1a855e',-j*.68)
 let col=[rose,orange,violet,A,B][i%5]
 glow(0,-h,48,col,.44)
 for(let k=0;k<7;k++){
 let a=k*tau/7+t*.14+i,p=vec(a,15)
 oval(p[0],p[1]-h,14,7.8,col,a)}
 circle(0,-h,10,'#663412');circle(0,-h,7,A)
 })}
function pot(x,y,angle,amt,cracked,rot){
 at(x,y,angle,rot,()=>{
 let shape=[[-38,-54],[38,-54],[32,-37],[52,-11],[49,22],[31,50],[-31,50],[-49,22],[-52,-11],[-32,-37]]
 poly(shape,grad(c.createLinearGradient(-48,0,54,0),'#9b3f2b','#fcb879','#a54027'));line(shape.concat([shape[0]]),'#ffcb9a',3)
 c.save();path(shape);c.clip()
 if(amt>.001){let yy=48-95*amt
 box(-56,yy,114,114,grad(c.createLinearGradient(0,yy,0,56),'#67edff','#1684ce','#35468e'));line([[-50,yy],[50,yy]],B,4)}
 c.restore()
 if(cracked)line([[34,-36],[13,-15],[26,-8],[3,5],[20,13],[-2,31],[8,51]],'#28131a',5)
 box(-41,-56,82,13,'#cf7246',5,'#ffca93',2)
 })}
function garden(tm){
 t=tm
 let y=1180,fill=s(.36,1.34),amount=fill*(1-s(2.11,15.74)),end=s(21.1,28)
 let pathOf=(tm,i)=>[155,365,578,782][i]+(i<3?1960:1952)*S(tm,2.86+.06*i,14.55+i*.14)
 let shots=[[0,779,1036,2.51],[1.41,697,1009,1.49],[2.84,563,1003,1.14],[4.19,616,1066,1.14],[5.91,1022,1076,1.59],[7.2,1338,1024,1.48],[8.81,1461,1018,1.11],[10.46,1971,1049,1.17],[12.12,2473,1014,1.33],[14.51,2527,1001,1.14],[15.78,2652,1102,2.23],[17.34,2681,1080,2.43],[18.92,2393,1022,1.27],[20.14,2398,1087,1.19],[21.66,2081,1111,1.69],[23.89,1416,1051,1.31],[25.33,1398,959,1.09],[27.21,2369,981,1.02],[28.99,2512,988,1.35],[31.2,2361,959,1.01],[33,2340,951,.96]]
 film(t,shots,()=>{
 base(-490,3422,y,'#a8c0b4',505)
 box(-512,y+11,4371,1600,grad(c.createLinearGradient(0,y,0,y+465),"#0c172a16","#0c111ef6","#020506"));for(let j=0;j<4;j++){
 let xx=[155,365,578,782][j]+60,dy=944
 line([[xx-50,363],[xx-50,dy-86],[xx,dy-86],[xx,dy-52]],iron,16)
 box(xx-15,dy-63,30,18,D,4,iron)
 if(t<1.53){
 rim([[xx,dy-48],[xx,1062]],C,7)
 for(let i=0;i<7;i++)circle(xx+sin(i*5+t*9)*7,dy-51+((i*19+t*310)%163),3,B)}
 }
 seed=421
 for(let i=0;i<95;i++){
 let x=825+19*i,dt=21.63+(2123-x)*.003
 let v=s(dt,dt+.85)
 if(x>2210)v=s(21.74+(x-2200)*.006,22.51+(x-2200)*.006)
 let h=.41+rnd()*.68
 if(abs(x-eyeX)<801){
 flower(x,y+5+16*sin(i*44),v*h,i)
 if(i%5==0)star(x<=2210?dt+.52:22.14+(x-2200)*.006,x,y-100*h,A,38)}
 }
 if(t>2.01)for(let j=0;j<62;j++){
 let a=1.85+j*.226,dt=t-a
 if(dt<0)break
 let px=pathOf(a,3)+59
 if(dt<.44){let py=y-45+45*(dt/.44)**2;oval(px,py,4.3,7.7,C)}
 else if(t<25.6){fade((1-s(20,25))*.84,()=>oval(px,y+6,15,2.8,C));star(a+.43,px,y,C,19)}
 }
 for(let i=0;i<4;i++){
 let hero=i==3,face=hero&&t>18.06?-1:1
 let x=pathOf(t,i),v=hero?w(3.26,3.98,14.48,15.15):w(2.86+i*.06,3.37+i*.06,13.98+i*.14,14.55+i*.14)
 let smile=hero?end:1-w(20.4,21.06,24.73,26.35)
 let drop=hero?s(16.17,17.18):0,shame=hero?w(15.34,16.06,20.72,21.84):0
 let p=man(hero?4:i,x,y,{face,scale:.79,walk:v,g:t>25.8&&hero,m:shame?'sad':t>20.55&&t<24.84?'shock':hero&&t<19.1?'':'smile',
 sad:shame,look:.57*shame-.28*end,body:.09+.13*v,clap:end,arms:(q)=>[lerp(add(q,[63,34+21*shame]),add(q,[44,-53]),end),lerp(add(q,[25,44]),add(q,[-43,-45]),end)]})
 let hand=p.hands[0],drop2=hero?drop:s(24.16+i*.25,24.91+i*.25)
 let px=L(hand[0]+face*11,x+74,drop2),py=L(hand[1]+5,y-39,drop2)
 pot(px,py,drop2*(hero?.35:0)+v*.057*cos(10*t),hero?amount:fill,hero,.74)
 if(hero){pop(2.46,p,C);pop(20.86,p,A);star(17.16,px,y,orange,47)}
 else{pop(20.84+i*.29,p,A)
 if(t>14.24+i*.16&&t<20.48)fade(w(14.24+i*.16,14.8,19.82,20.48),()=>label(x,y-245,'FULL',C,28,109))}
 if(hero&&t>15.52)fade(w(15.53,16.14,19.86,20.58),()=>label(x,y-241,'EMPTY',R,32,148))
 }
 if(t>25.56){
 let v=s(25.67,27.95)
 flower(2813,1141,v*1.73,9)
 for(let i=0;i<10;i++){
 let a=t*1.42+57*i,dx=2380+sin(a)*497,dy=964-155*sin(2.41*a)
 at(dx,dy,.55*sin(a*3),v+.0001,()=>{for(let j of [-1,1])oval(j*8,0,9+5*sin(t*23),14,accents[i%5],j*.48);line([[0,0],[0,12]],B,3)})}
 star(27.31,2813,1005,A,99)}
 },{back:()=>vista(.08+.92*end,996,eyeX,0)})
 sub(t,29.41,33,'Look what you grew.',A,395,69)
}
animate(garden,33)
