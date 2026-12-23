const {PI,sin,cos,exp,pow,sqrt,hypot,atan2,abs,min,max,floor}=Math, tau=2*PI
const W=1080,H=1920,can=createCanvas(mapping?2:W,mapping?2:H);let c=can.getContext('2d'),labels={},seed=1
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const add=([x,y],[a,b])=>[x+a,y+b],vec=(a,r)=>[cos(a)*r,sin(a)*r],lerp=([x,y],[a,b],u)=>[L(x,a,u),L(y,b,u)]
function path(A){c.beginPath();c.moveTo(...A[0]);for(let i=1;i<A.length;i++)c.lineTo(...A[i])}
function poly(A,col){path(A);c.closePath();c.fillStyle=col;c.fill()}
function line(A,col,w){path(A);c.lineJoin='round';c.lineCap='round';c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function fade(v,fn){if(v<=0)return;c.save();c.globalAlpha*=sat(v);fn();c.restore()}
function grad(g,...colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function glow(x,y,r,col,a=1,asp=1){if(a<=0)return;c.save();c.translate(x,y);c.scale(1,asp);c.globalAlpha*=sat(a);let q=c.createRadialGradient(0,0,0,0,0,r);for(let [v,k] of [[0,'ff'],[.22,'81'],[.52,'29'],[1,'00']])q.addColorStop(v,col+k);c.fillStyle=q;c.fillRect(-r,-r,2*r,2*r);c.restore()}
function spark(x,y,r,col){glow(x,y,r*2,col,.56);poly([[x-r,y],[x-r*.12,y-r*.1],[x,y-r*1.28],[x+r*.11,y-r*.1],[x+r,y],[x+r*.11,y+r*.1],[x,y+r*1.28],[x-r*.12,y+r*.1]],'#f3ffff')}
function rim(A,col,w){line(A,col+'16',w*3.4);line(A,col+'3a',w*1.75);line(A,col,w)}
let jewel=[[-108,-30],[-65,-78],[58,-78],[108,-30],[0,95],[-53,-28],[51,-28],[1,-77],[0,-26]]
function diamond(x,y,s,rot,t,alpha=1){
c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);glow(0,0,262,'#00ccff',.39*alpha);glow(0,-14,153,'#47eeff',.38*alpha)
let f=[[0,1,5],[1,5,7],[5,7,8],[7,8,6],[7,6,2],[2,6,3],[0,5,4],[5,8,4],[8,6,4],[6,3,4]],cl=['#61efff','#d8ffff','#8cffff','#ecffff','#9cfaff','#38e6ff','#02b2f9','#63edff','#15d8ff','#038fd9']
for(let i=0;i<f.length;i++){
let q=f[i].map(k=>jewel[k]);poly(q,grad(c.createLinearGradient(0,-68,0,94),cl[i],i%2?'#007ada':'#064697'));line(q.concat([q[0]]),'#b8ffffaa',1.6);fade(.44*pow(max(0,cos(i*.81-t*5)),6),()=>poly(q,'#ffffff'))}
line(jewel.slice(0,5).concat([jewel[0]]),'#baffff',3);line([jewel[0],jewel[3]],'#eeffff',3)
spark(-66,-77,17+17*pow(cos(t*4),6),'#adffff');spark(52,-28,21*pow(sin(t*5),4),'#ccffff');c.restore()
}
function pick(x,y,a){
c.save();c.translate(x,y);c.rotate(a)
line([[-35,0],[151,0]],'#291e14',16);line([[-34,0],[150,0]],grad(c.createLinearGradient(0,-6,0,6),'#ffe1ac','#b76c35','#79401e'),12)
line([[-32,0],[-7,0]],'#554138',14)
for(let h=-32;h<0;h+=7)line([[h,-6],[h+2,6]],'#c1a584',2)
let blade=[[106,-81],[135,-53],[153,-12],[154,12],[138,48],[112,76],[126,43],[130,4],[125,-41]]
poly(blade,grad(c.createLinearGradient(0,-76,0,76),'#ecffff','#6e8394','#e4f6ff','#9daab9'));line(blade.slice(0,6),'#eefaff',3)
poly([[124,-13],[160,-12],[160,12],[124,14]],'#63747e');circle(140,0,7,'#243444');circle(139,-1,3,'#cfdae9');c.restore()
}

const A='#ffce45',B='#f4f8ff',C='#6eeeff'
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
function text(msg,x,y,sz,color=B,alpha=1){
 fade(alpha,()=>{c.font='600 '+sz+'px "'+titleFont+'"';c.textAlign='center';c.textBaseline='middle';let w=c.measureText(msg).width;x=max(w/2+28,min(1030-w/2,x));c.shadowBlur=sz*.45;c.shadowColor=color==A?'#ffa000ac':'#a6c6ff80';c.fillStyle=color;inkText(msg,x,y);})
}
function clear(t){
 c.fillStyle='#010204';c.fillRect(0,0,W,H)
 seed=122;for(let j=0;j<88;j++){let x=rnd()*1110,y=(rnd()*1920+t*(2+6*rnd()))%1920;fade(.05+.15*(.5+.5*cos(t+j*3)),()=>circle(x+9*sin(j+t*.5),y,rnd()*1.4+.2,B))}
}
function flare([x,y],t,hue=A,r=80){
 if(t<0||t>.84)return
 let v=exp(-t*5)
 glow(x,y,r*1.6,hue,v)
 seed=724
 for(let k=0;k<19;k++){let a=rnd()*tau,d=(1-exp(-t*6))*r*(.4+rnd()),pt=add([x,y+80*t*t],vec(a,d));fade(v*1.7,()=>line([pt,add(pt,vec(a,17*v))],hue,2+rnd()*2))}
}
function hinge(a,b,len,side){
 let d=max(.00001,dist(a,b)),h=sqrt(max(0,len*len-d*d/4))*side
 return [(a[0]+b[0])/2-(b[1]-a[1])/d*h,(a[1]+b[1])/2+(b[0]-a[0])/d*h]
}
function doll(g,hip,lean,feet,hands,options={}){
 let {face=1,nod=lean,scale=1,legs,elbows,knees,back=0,prop,shins=51}=options
 let {shoulder,head}=body(hip,lean,nod,scale)
 let col=g?A:B,core=g?'#fff5b8':'#fff',halo=g?'#ffaa0a':'#b5d4fe',dark=g?'#cc8611':'#9eaebe'
 function stroke(P,w,light){w*=max(scale,.87);line(P,halo+'15',w*3);line(P,halo+'2f',w*1.62);line(P,light?col:dark,w);line(P,light?core:col,w*.4)}
 glow(...head,91*scale,halo,g?.34:.18)
 for(let i of [1,0]){
 let e=feet[i],k=legs?legs[i][1]:knees?knees[i]:hinge(hip,e,shins*scale,-face)
 stroke([hip,k,e,add(e,[face*8*scale,0])],5.3,!i)
 }
 function arm(i){let h=hands[i],el=elbows?elbows[i]:hinge(shoulder,h,37*scale,face)
 stroke([shoulder,el,h],5.1,!i);circle(...h,3.8*scale,i?col:core)}
 arm(1);stroke([hip,shoulder,head],6,1)
 if(prop)prop()
 arm(0)
 let [x,y]=head;c.save();c.translate(x,y);c.scale(scale,scale);glow(0,0,48,halo,.6)
 let q=grad(c.createRadialGradient(13,-11,2,6,-5,33),...(g?['#fff7b4','#ffdb42','#f4ac0a','#944301']:['#ffffff','#f1f4ff','#a3aebe','#465260']))
 circle(0,0,24,q);c.strokeStyle=col;c.lineWidth=1.45;c.stroke()
 c.beginPath();c.arc(.5,0,21,-1.12,.56);c.strokeStyle=core;c.lineWidth=1.7;c.stroke();c.restore()
}
function body(hip,lean,nod=lean,s=1){let shoulder=add(hip,vec(lean-PI/2,58*s)),head=add(shoulder,vec(nod-PI/2,32*s));return {shoulder,head}}
function rest(sh,face=1,q=0){
return [add(sh,[face*(15+q*48),64-abs(q)*42]),add(sh,[face*(-12-44*q),67-abs(q)*36])]
}
