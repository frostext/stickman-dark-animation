function geode(tm){
 t=tm
 let y=1350,r=651,breaks=22.42,split=s(breaks,23.72),after=s(23,25.8)
 let hits=[[1.07,3.11,5.26],[10.3,13.81,16.22],[11.55,13.81,16.22],[12.73,13.81,16.22]]
 let shake=hits.flat().reduce((z,h)=>z+4*b(h,.32),0)
 let shots=[[0,454,1084,1.91],[1.13,486,1118,2.11],[2.31,547,1001,1.26],[4.18,587,968,1.11],[5.34,457,1112,1.92],[6.61,310,1157,1.52],[8.34,579,972,.91],[10.48,730,1056,1.37],[11.68,468,972,1.42],[12.79,720,909,1.27],[14.32,650,975,1.18],[16.56,648,955,1.19],[18,539,1062,1.07],[19.36,255,1150,2.14],[21.37,523,1204,2.58],[22.48,550,1190,2.29],[23.74,627,962,1.21],[25.97,641,852,1.08],[27.54,640,1004,1.15],[30.5,642,921,1.04],[32,644,924,1.09]]
 film(t,shots,()=>{
 seed=497
 for(let j=-5;j<18;j++){
 let x=j*95
 poly([[x-80,-162],[x,68],[x+66,-98],[x+17,421+259*rnd()]],'#162131')
 poly([[x-80,1850],[x,1426-301*rnd()],[x+76,1845]],'#0d1926')
 }
 base(-882,2389,y);box(-885,y+312,3305,1523,"#040609")
 for(let j=0;j<5;j++){let x=81+j*301,v=418+58*sin(8*j)
 line([[x,-230],[x,v]],'#4a586b',4);glow(x,v,185,sun,.32+.08*sin(19*t+j));circle(x,v,12,light);poly([[x-22,v-4],[x,v-32],[x+22,v-4]],iron)}
 let platform=1-s(16.62,17.96)
 for(let i of [-1,1]){
 let xx=r+i*450;c.save();c.translate(xx,0);c.scale(-i,1);xx=0
 box(xx-604,1090+258*(1-platform),767,29,'#1f3141',3,'#708798',2);striped(-604,1099+258*(1-platform),753,'#96784b');for(let k=0;k<3;k++)line([[-63-k*91,1119+258*(1-platform)],[-63-k*91,1346]],iron,5)
 line([[xx-604,1090+258*(1-platform)],[xx+163,1090+258*(1-platform)]],iron,3);c.restore()}
 let spread=s(23.7,26.66)
 if(t>=breaks){
 glow(r,1108,741,C,.7)
 for(let j=0;j<5;j++){
 let a=-PI/2+(j-2)*.553
 let x=r+cos(a)*422*spread,v=1136-(76-350*sin(a))*spread+8*sin(t*3+j)
 diamond(x,v,.91-.389*spread,.09*sin(j+t),t);star(26.12+j*.123,x,v,C,92)
 }}
 if(t<24.7)for(let side of [-1,1]){
 let dt=max(0,t-breaks)
 fade(1-s(23.37,24.47),()=>at(r+side*dt*364,y-112*arc(dt)+155*dt**2,side*dt*.87,1,()=>{
 c.scale(side,1)
 let rock=[[-1,0],[121,0],[169,-84],[172,-300],[155,-440],[68,-490],[-1,-503]]
 poly(rock,grad(c.createLinearGradient(0,-507,156,-32),'#374357','#1d2939','#101925'));line(rock,'#93a6b8',3)
 poly([[67,-485],[155,-437],[167,-306],[115,-355],[70,-262],[26,-359]],'#4c5a6890')
 poly([[171,-301],[167,-83],[120,-4],[65,-130]],'#0d1825')
 let u=0
 for(let j=0;j<7;j++){
 let pt=[169-j*26,-124-24*j+(j%2?45:0)]
 let ratio=s([1.07,5.26,10.3,11.55,13.81,16.22,22.42][j],[1.41,5.65,10.64,11.89,14.12,16.58,22.61][j])
 if(ratio)rim([pt,lerp(pt,[143-j*26,-148-24*j+((j+1)%2?45:0)],ratio)],C,1.7+2*after)
 }
 let v=s(22.35,22.81)
 fade(v,()=>rim([[0,0],[59,-104],[4,-205],[48,-293],[5,-405],[0,-502]],C,9))
 }))}
 for(let i=0;i<4;i++){
 let side=i%2?-1:1,top=i>1,ref=r-side*(top?316:324),start=[355,1190,71,1345][i],walk=i? s(6.32+i*.43,9.66+i*.43):1
 let x=L(start,ref,walk)-side*((top?114:-20)*s(16.55,18.06))
 if(!i)x-=30*s(17.14,18.66)
 let f=y-(top?260*platform:0)
 let swing=0,ready=0,stand=1
 for(let a of hits[i]){
 swing+=w(a-.37,a,a+.12,a+.67);ready+=w(a-1,a-.47,a-.37,a);stand-=.23*b(a,.43)
 star(a,r-side*166,f-109,C,98)
 flecks(a,r-side*166,f-116,iron,.38,18)
 }
 let tired=w(16.45,17.11,22.51,23.47)+(!i?w(5.59,6.21,8.26,9.54):0)
 let done=s(22.53,23.74)
 let sc=.84,wd=i?w(6.31+i*.43,6.77+i*.43,9.11+i*.43,9.67+i*.43):w(17.14,17.5,18.29,18.7)
 let joy=up(26.18+i*.19,.81)+up(28+i*.14,.8)
 let p=man([4,0,1,2][i],x,f-88*joy,{scale:sc,face:side,walk:wd,body:.51*swing-.36*ready,duck:.46*swing+.31*tired,sad:tired,jump:joy,look:-.54*done,cheer:done,m:done>.45?'smile':swing?'mad':tired?'hurt':'',g:t>25.12+i*.18,
 arms:q=>[lerp(add(q,[38+21*swing,13+54*tired-58*ready]),add(q,[46,-55]),done),lerp(add(q,[22+15*swing,33-48*ready]),add(q,[-50,-48]),done)]})
 if(done<1)fade((1-done)*(1-s(17.12,18.17)),()=>at(...p.hands[0],0,1,()=>{c.scale(side*.56,.56);pick(0,0,-.84-1.46*ready+.98*swing+1.46*tired,.51)}))
 pop(22.63+i*.09,p,C)
 }
 let v=s(17.59,20.26),bounce=up(18.71,1.01)
 let small=man(3,L(-13,441,v),y-bounce*203,{scale:.52,walk:w(17.59,18.03,20.04,20.45),jump:bounce,look:-.48*s(22.53,23.35),point:w(21.28,22.4,22.87,23.63),g:t>22.45,cheer:after,m:t>22.5?'smile':''})
 if(t>17.53&&t<22.63){let p=small.hands[0];circle(...p,9,A);glow(...p,43,A,.42)}
 star(22.42,479,1269,A,98);blast(22.8,r,1060,C,1.22);flecks(23,r,1145,iron,1.12,49)
 },{shake:shake+17*b(22.76,.67),tint:'#133654'})
 sub(t,28.23,32,'Every hit counted.',A,307,73)
}
animate(geode,32)
