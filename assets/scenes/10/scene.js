function ship10(x,y,a,sz,fire,col,no){
 at(x,y,a,sz,()=>{
 if(fire>.005){
 let f=(116+27*sin(67*t))*fire
 glow(0,51,164*fire,sun,.75)
 for(let j of [1,.66,.35])poly([[-21*j,0],[0,f*j],[21*j,0]],j==1?R:j>.6?A:B)
 for(let i=0;i<12;i++){let u=(i/12+2.61*t)%1;fade(1-u,()=>circle(sin(i*33)*u*38,23+f*u*1.6,3+u*4,i%2?A:B))}}
 for(let j of [-1,1])poly([[j*16,-73],[j*52,-27],[j*51,0],[j*13,-19]],col)
 box(-35,-158,70,141,grad(c.createLinearGradient(-35,0,35,0),'#707e99','#ffffff','#9aa7bb'),8,B,2)
 poly([[-35,-151],[-22,-184],[0,-210],[22,-184],[35,-151]],col)
 box(-23,-16,46,14,ink,2,iron);circle(0,-118,22,'#10283c');ring(0,-118,21,col,4);ring(0,-118,13,'#abdfff',3,3.44,4.89)
 letters(no,0,-60,29,ink,53)
 })}
function luna(tm){
 t=tm
 let a=[1.06,6.04,11.33],lands=[4.07,9.52,15.12],docks=[345,551,753]
 let positions=[[0,525,941,1.35],[1.13,535,961,1.35],[2.14,489,716,1.37],[3.34,404,778,1.45],[4.07,364,1067,1.39],[5.53,523,965,1.01],[6.9,558,741,1.31],[8.08,655,423,1.17],[9.5,579,1001,1.23],[10.94,547,1023,1.23],[12.45,564,501,1.16],[13.13,616,147,1.43],[14.15,767,443,1.23],[15.11,763,1032,1.35],[16.57,559,1041,1.03],[17.94,469,1105,1.76],[19.12,452,1090,1.67],[20.54,542,935,1.11],[22.68,541,830,1.09],[24.29,549,916,1.15],[25.54,549,813,.95],[26.71,536,272,1.19],[28.1,534,-872,1.32],[29.6,549,-2156,1.23],[30.98,511,-3142,1.02],[32.64,507,-3380,1.08],[34.87,611,-3362,1.37],[36.41,676,-3361,1.64],[38.23,592,-3495,1.01],[40,558,-3497,.99]]
 let lift=u(24.69,32.25),sy=1179-4399*(lift*lift*(3-2*lift)),moon=s(29.35,32.24),enter=s(30,32.34),failures=lands.reduce((v,h)=>v+b(h,.48),0),join=s(19.34,22.46)
 film(t,positions,()=>{
 seed=442
 for(let j=0;j<255;j++){
 let x=rnd()*1508-190,yy=rnd()*6893-5150
 if(abs(yy-eyeY)<1270){
 let w=.49+.37*cos(t*3+j)
 if(j%11==0)spark(x,yy,10*w,B);else circle(x,yy,.7+w*2,B)}}
 if(eyeY>-1160){
 base(-652,1738,1220)
 for(let j=0;j<2;j++){
 let x=27+j*1015
 line([[x,1216],[x,425]],iron,5)
 for(let k=0;k<10;k++){line([[x,1190-77*k],[x-42,1152-77*k],[x,1113-77*k]],'#3e5268',4)}
 glow(x,438,60,R,.62);circle(x,436,8,R)}
 if(t<24.81&&!(t>1&&t<4.2||t>5.9&&t<9.7||t>11.25&&t<15.16))label(531,480,t<4.93?'TEST 01':t<10.16?'TEST 02':t<16.4?'TEST 03':t<20.16?'ONE MORE?':'TEST 04',t>19.8?A:B,52,378)
 box(412,1178,266,43,D,8,iron,4);striped(422,1197,244,A)
 }
 if(eyeY>-1160){
 for(let i=0;i<3;i++){
 let start=a[i],land=lands[i],dock=docks[i],v=prog(t,start,land),q=S(t,19.11+i*.61,20.78+i*.65)
 let base=1178,xx=L(543,dock,v),high=[461,764,1126][i]
 if(i>0&&t<start-.92)continue
 if(v<1){
 let yy=base-high*arc(v),rot=(i===0?-1:1)*tau*s(start+(land-start)*.45,land-.18)
 let show=i==0?1:S(t,start-.92,start-.35)
 ship10(xx,yy,rot,show*.97,v>.02&&v<.51?1:0,accents[i],'0'+(i+1))
 star(start,543,1180,sun,99)
 if(v>.5&&v<.84){glow(xx,yy,115,R,.51);for(let z=0;z<3;z++)line([[xx+56+z*10,yy-85],[xx+68+z*13,yy-109]],R,4)}
 }else{
 let rx=L(dock-61,543+(i-1)*94,q),ry=L(i==1?1169:1201,1179,q)-175*arc(q)
 if(t<24.69)ship10(rx,ry,1.32*(1-q),.59+.65*q,0,accents[i],'0'+(i+1))
  
 }
 blast(land,dock,1151,orange,.81)
 star(20.78+i*.65,543+(i-1)*94,1093,A,111)
 }
 }
 if(t>29){
 fade(moon,()=>{
 glow(837,-3812,306,C,.42);circle(837,-3812,130,grad(c.createRadialGradient(789,-3855,1,846,-3812,158),'#ccf8ff','#438dfd','#102e60','#041023'))
 c.save();c.beginPath();c.arc(837,-3812,129,0,tau);c.clip()
 seed=278
 for(let j=0;j<17;j++){let x=712+rnd()*248,yy=-3950+rnd()*255;oval(x,yy,54,16,j%2?'#8ee7b6':'#a7eaff',-.3)}
 c.restore();glow(865,-3777,151,'#0e1d39',.96)
 let gy=-3220+576*(1-enter)
 poly([[-411,gy+125],[80,gy+27],[435,gy],[908,gy],[1556,gy+157],[1556,gy+2271],[-411,gy+2271]],grad(c.createLinearGradient(0,gy,0,gy+598),'#a8b7ca','#4f5973','#121629','#030712'))
 seed=875
 for(let i=0;i<37;i++){
 let x=rnd()*1534-182,yy=gy+92+427*rnd(),rr=11+63*rnd()
 oval(x,yy,rr,rr*.26,'#2c365483');oval(x,yy+3,rr*.95,rr*.18,'#141a345e')}
 })
 }
 if(t>=24.69){
 for(let i=0;i<3;i++){
 let a=27.36+abs(1-i)*.43,k=i==1?0:max(0,t-a)
 let rx=543+(i-1)*(94+326*k*k),ry=sy+472*k*k
 if(k<1.47)ship10(rx,ry,(i-1)*k*2.22,1.24,i==1?(1-s(31.71,32.23)):1-s(a,a+.12),accents[i],i===1?'02':'0'+(i+1))
 if(i!=1)star(a,543+(i-1)*94,sy,C,83)
 }}
 if(t>19.43){
 let show=s(19.45,21.63)
 at(543,sy-207,0,max(.001,show),()=>{
 poly([[-113,24],[-39,-73],[39,-73],[113,24]],A)
 box(-53,-150,106,122,grad(c.createLinearGradient(-54,0,54,0),'#47627e','#eaf5ff','#778ca4'),10,B,3)
 poly([[-54,-142],[0,-218],[54,-142]],A)
 circle(0,-97,39,ink);ring(0,-97,38,A,5)
 if(t>23.46&&t<33.81){
 circle(0,-96,20,A);eyes(-4,-96,'smile',t);line([[-18,-77],[16,-77]],A,6)}
 })
 star(23.45,540,sy-302,A,76)}
 if(eyeY>-1160){
 for(let j=0;j<4;j++){
 let id=[0,4,3,1][j],hero=id===4
 let x=[106,247,836,948][j],assemble=w(16.31+j*.24,18.42+j*.13,20.11,22.28),hop=up(25.17+.22*j,.73)
 let result=lands.reduce((q,h)=>q+w(h,h+.37,h+1.18,h+1.82),0)
 if(hero){x+=155*assemble+280*s(22.01,23.45)}
 else x+=assemble*(j===0?147:-124)
 let jump=hero?u(22.22,23.48):0
 if(!hero||jump<1){
 let p=man(id,x,1220-hero*(244*jump+172*arc(jump))-113*hop,{face:j>=2?-1:1,scale:.71,g:t>21.79,jump:hero?arc(jump):hop,walk:w(16.4+j*.24,16.86+j*.25,18.12,18.65)+w(20.29,20.87,21.92,22.33),
 sad:result,duck:.21*result+.49*assemble*(1-join),look:-.77+.94*assemble,shock:failures,cheer:s(24.83,25.21),point:assemble,m:t>18.38?'smile':result?'sad':'shock'})
 if(hero)pop(18.12,p,A)
 }}
 }
 blast(24.68,553,1186,sun,1.46)
 if(t>=32.25){
 flecks(32.25,545,-3234,iron,1.43);star(32.24,543,-3219,B,127)
 let v=u(33.79,35.9)
 if(v>0){
 let xx=543+216*v,yy=-3220-286*(1-v)-169*arc(v)
 let hero=man(4,xx,yy,{scale:.77,jump:arc(v),body:.24*arc(v),duck:b(35.91,.6)*.66,m:'smile',g:1,wave:s(36.36,36.96),arms:q=>[add(q,[52,17]),add(q,[-49,16-69*s(36.41,37.12)])]})
 ring(...hero.head,28,'#cbf4ff',3)
 let a=s(36.14,36.73)
 if(a>0)at(802,-3222,0,a,()=>{flag(0,0,t);letters('04',46,-207,36,ink,81)})
 blast(36.72,806,-3226,A,.71)
 }}
 },{shake:12*failures+12*w(24.58,24.82,25.57,26.72)+7*b(32.24,.41),tint:'#243162'})
 sub(t,37.76,40,'Built from every failure.',A,282,65)
}
animate(luna,40)
