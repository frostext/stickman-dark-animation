function noteFly(x,y,a,sz,col){
 at(x,y,a,sz,()=>{glow(0,-12,71,col,.4);oval(0,0,12,8,col,-.35);line([[9,-1],[9,-48],[35,-54],[35,-10]],col,5);oval(26,-10,12,8,col,-.23)})}
function tune(tm){
 t=tm
 let band=s(12.73,18.97),party=s(22.62,25.12),solo=s(.44,1.35)
 let shots=[[0,309,932,2.26],[1.75,367,947,1.81],[2.64,541,1196,1.28],[3.66,547,928,2.05],[5.26,537,1204,1.42],[6.42,782,939,2.01],[7.99,559,1170,1.33],[9.41,569,1098,1.01],[11.36,729,981,1.56],[12.64,818,963,1.99],[14.28,550,1022,1.11],[15.43,300,969,1.81],[17.63,690,1001,1.32],[19.11,573,1117,1.03],[20.63,523,1396,1.72],[21.79,551,1388,1.73],[23.61,552,1073,1.01],[25.76,523,1134,.94],[28.46,561,1150,1.09],[31,539,1105,1.01]]
 film(t,shots,()=>{
 let stage=1070
 for(let i=0;i<5;i++){
 let x=78+235*i,y=403,ax=x+(148+88*party)*sin(2.11*t+i),col=[C,rose,A,mint,violet][i]
 line([[x,-50],[x,y]],'#45546a',4);box(x-23,y-9,46,34,ink,4,iron)
 glow(x,y+33,85,col,.44);oval(x,y+21,19,5,col)
 fade(.19+.29*party,()=>poly([[x-14,y+25],[x+14,y+25],[ax+152,stage],[ax-152,stage]],grad(c.createLinearGradient(x,y,ax,stage),col+'88',col+'19')))
 }
 base(-1060,2070,stage)
 base(-1060,2070,1560)
 let down=0
 for(let i=0;i<3;i++){
 let start=i*2.72,fail=start+2.17,turn=[14.52,16.44,18.36][i],x=305+i*229
 let inPlay=w(start-.26,start+.17,fail-.13,fail+.02)+s(turn-.15,turn+.04)
 let onset=t<12?start:turn,amp=inPlay,move=sin((t-onset)*PI/.24),hop=amp*abs(move)*.16
 let ax=x+sin(4*t+i)*4*inPlay
 let p=man([0,1,2][i],ax,stage-11*hop,{jump:hop,scale:.79,g:t>=turn,body:amp*(.14+.085*move),look:.42*amp,sad:w(fail,fail+.61,turn-.83,turn-.12),shock:w(fail-.12,fail+.06,fail+.39,fail+.61),m:t>turn?'smile':t>=fail?'sad':'',arms:q=>i===0?[[45,-124-32*move*amp],[-27,-129+27*move*amp]]:i===1?[[73,-153],[-9,-89+24*move*amp]]:[[60,-108+11*move*amp],[22,-110-11*move*amp]]})
 if(!i){
 for(let j of [-1,1]){let h=p.hands[j<0?1:0];line([h,add(h,[j*22,27])],light,4);line([[ax+j*39,stage],[ax+j*39,stage-64]],iron,4);box(ax+j*39-31,stage-63,62,36,'#8e373d',6,B,3);oval(ax+j*39,stage-63,31,6,B)}
 circle(ax,stage-36,36,'#1a2939');ring(ax,stage-36,36,B,4);spark(ax,stage-36,16,mint)
 }else if(i===1){
 at(ax+4,stage-73,-.54+.09*move*amp,1,()=>{
 line([[0,0],[98,0]],'#a77555',12);oval(90,0,13,9,cream)
 oval(0,0,36,29,rose);oval(22,0,26,24,'#f489b7');circle(14,0,12,'#35182d');line([[-16,1],[99,1]],B,2)
 oval(-9,move*amp*11,5,6,B)})
 }else{
 for(let k of [-1,1])line([[ax+24+k*55,stage-78],[ax+24-k*55,stage]],iron,5)
 box(ax-54,stage-83,159,29,ink,4,iron,3)
 for(let j=0;j<13;j++){box(ax-51+j*12,stage-81,10,24,inPlay&&floor(t*14)%13==j?A:B);if(j%4)box(ax-55+j*12,stage-81,6,15,ink)}
 }
 pop(fail,p,R);star(turn,x,914,accents[i],86)
 for(let j=0;j<6;j++){
 let dt=(t-onset-.48*j)
 if(t>=12)dt=t-turn-.48*j
 if(dt<0)continue
 let v=dt%(6*.48)
 if(t<12&&dt>2.78)continue
 fade(amp*(1-S(v,1.75,2.75)),()=>noteFly(x+v*73+54*sin(v*3+j),stage-169-v*152,.37*sin(5*v),.63,accents[i]))}
 }
 let kid=man(3,1194-274*s(8.96,11.38),stage,{face:-1,scale:.63,walk:w(8.94,9.33,11.03,11.54),body:.15*sin(7*t)*band,m:'smile',point:w(12.04,12.75,18.46,18.9),g:t>12.56,
 arms:q=>[add(q,[58,-11+cos((t-12.6)*PI/.24)*39*s(12.16,12.6)]),add(q,[-48,43-74*band])]})
 if(t>11.74){let v=kid.hands[0]
 line([v,add(v,[-55,-26+31*cos((t-12.6)*PI/.24)])],A,4)
 spark(...v,11,A)}
 
 for(let i=0;i<3;i++){
 let x=314+223*i,h=party*abs(sin((t-22.68)*PI/.48+i*.7))
 let j=man(i==2?0:2,x,1560-86*h,{face:i===2?-1:1,scale:.89,look:-.42,m:party?'smile':'mad',jump:h,cheer:party,g:t>22.64+.48*i,point:w(2.02+i*2.72,2.15+i*2.72,2.62+i*2.72,3+i*2.72)})
 if(i===1)hat(...add(j.head,[0,-18]),.2*h,.84)
 box(x-107,1464,214,95,'#142035',6,iron,3)
 let on=t>2.17+i*2.72,yes=t>22.64+i*.48
 let col=yes?mint:on?R:iron
 let press=up(2.17+i*2.72,.31)
 box(x+44,1445+12*press,42,18,col,5)
 if(on){
 glow(x,1513,122,col,.46)
 if(yes)line([[x-27,1511],[x-4,1531],[x+31,1489]],mint,10)
 else for(let j of [-1,1])line([[x-21,1512-j*21],[x+21,1512+j*21]],R,9)
 star(2.17+i*2.72,x,1513,R,88);star(22.64+i*.48,x,1513,mint,149)
 }
 }
 if(t>24)for(let j=0;j<32;j++){
 let v=((t-24)*.39+j*.138)%1
 fade(s(24,24.72)*sin(v*PI),()=>noteFly(540+450*cos(j*8.31+v),1120-1039*v,.4*sin(j+6*t),.8,accents[j%5]))}
 },{tint:'#3f225d',shake:6*(b(2.17,.28)+b(4.89,.28)+b(7.61,.28))})
 sub(t,-1,2.08,'Solo auditions',B,308,64);sub(t,11.48,16.97,'One more try.',A,304,66);sub(t,18.22,19.58,'Together.',A,310,67);confetti(24.02)
}
animate(tune,31)
