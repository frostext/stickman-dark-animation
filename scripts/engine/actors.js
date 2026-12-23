const R='#ff5446',G='#7bffad',D='#17212e',orange='#ff922d'
const arc=u=>4*sat(u)*(1-sat(u)),prog=(t,a,b)=>sat((t-a)/(b-a)),beat=(t,d=.36)=>t<0||t>d?0:sin(PI*t/d)
function at(x,y,ang,s,fn){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);fn();c.restore()}
function cam(x,y,z,fn){at(540,960,0,z,()=>{c.translate(-x,-y);fn()})}
function box(x,y,w,h,col,rad=0,edge='',sw=2){
 c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=col;c.fill()
 if(edge){c.strokeStyle=edge;c.lineWidth=sw;c.stroke()}}
function type(s,x,y,size,col=B,limit=1050,shine=0){
 c.save();c.font='bold '+size+'px "'+titleFont+'"';c.textAlign='center';c.textBaseline='middle'
 c.fillStyle=col;if(shine){c.shadowColor=col;c.shadowBlur=shine}
 inkText(s,x,y,limit);c.restore()}
function sub(t,a,b,msg,col=B,y=352,sz=67){
 fade(win(t,a,a+.25,b-.24,b),()=>at(513,y+14*(1-S(t,a,a+.29)),0,1+.041*beat(t-a),()=>type(msg,0,0,sz,col,882,9)))
}
function base(x,x2,y,hue='#adc7df',deep=235){
 box(x,y,x2-x,deep,grad(c.createLinearGradient(0,y,0,y+deep),'#202c3c','#0a1019','#04060900'))
 line([[x,y],[x2,y]],hue+'38',12);line([[x,y],[x2,y]],hue,4)
}
function oval(x,y,rx,ry,col,rot=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);c.fill()}
function ring(x,y,r,hue,w,a=0,b=tau){c.strokeStyle=hue;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
function quad(a,b,d,hue,w){c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...d);c.strokeStyle=hue;c.lineWidth=w;c.stroke()}
function eyes(x,y,m,t){
 let ink='#171723',shut=m==='hurt'||m==='sleep'||t%3.79<.09
 for(let i of [2,15]){
 if(shut)line([[x+i-3.4,y-2],[x+i,y],[x+i+3.3,y-2]],ink,2.3)
 else oval(x+i,y-2,2.7,m==='shock'?5.8:4.4,ink)
 if(m==='mad')line([[x+i-4,y-(i===2?13:9)],[x+i+4,y-(i===2?9:13)]],ink,2.6)
 }
 if(m==='smile'||m==='laugh')quad([x+2,y+6],[x+8,y+(m==='laugh'?18:14)],[x+15,y+5],ink,2.3)
 if(m==='shock'||m==='sleep')oval(x+9,y+9,3.6,4.3,ink)
 if(m==='hurt'||m==='sad')quad([x+2,y+11],[x+9,y+5],[x+14,y+10],ink,2.3)
}
function actor(t,x,y,s,opt={}){
 let {dir=1,g=0,m='',lean=0,nod=lean,bend=0,air=0,stride=0,angle=0,arms=null,feet=null,prop=null,pose=null,shine=0,shown=true}=opt
 let sway=stride,hips=[-bend*12,-100+31*bend+23*air+1.25*sin(t*4)],f=feet||[[-22-stride*22,-3-27*air],[21+stride*18,-3-50*air]]
 if(pose){hips=pose.hip;f=pose.legs.map(r=>r[2]);sway=pose.sway}
 let {shoulder:q,head:u}=body(hips,lean,nod)
 let hands=arms?typeof arms=='function'?arms(q,u,hips):arms:rest(q,1,sway*.88)
 let knees=pose?pose.legs.map(r=>r[1]):f.map(p=>{let v=hinge(hips,p,51,-1);v[1]=min(v[1],-5);return v})
 let world=([a,b])=>[x+s*(cos(angle)*a*dir-sin(angle)*(b+100)),y-100*s+s*(sin(angle)*a*dir+cos(angle)*(b+100))]
 if(shown)at(x,y-100*s,angle,s,()=>{
 c.scale(dir,1);c.translate(0,100)
 if(row) {
   const mtx = c.getTransform()
   const screen = ([x,y]) => [mtx.a*x+mtx.c*y+mtx.e,mtx.b*x+mtx.d*y+mtx.f]
   row.cast.push({id:opt.id??null,gold:!!g,mood:m||'neutral',facing:dir,tilt:angle,
    head:screen(u),shoulder:screen(q),hip:screen(hips),hands:hands.map(screen),
    elbows:hands.map(h=>screen(hinge(q,h,37,1))),knees:knees.map(screen),feet:f.map(screen)})
  }
 doll(g,hips,lean,f,hands,{nod,knees,prop:prop?()=>prop(hands,q):null})
 eyes(...u,m,t)
 if(opt.mark)opt.mark(q,u,hands,hips)
 if(shine||g){let p=lerp(q,hips,.24);glow(...p,82,A,.5+shine*.4);circle(...p,4,'#fff8c5')}
 })
 return {head:world(u),hands:hands.map(world),q:world(q),hip:world(hips)}
}
function flag(x,y,t,col=A){
 line([[x,y],[x,y-243]],'#adbaca',5);circle(x,y-246,6,col)
 let upper=[],lower=[];for(let j=0;j<=22;j++){let a=j/22,u=sin(a*6-t*6)*a*12;upper.push([x+119*a,y-240+u]);lower.unshift([x+119*a,y-169+u-15*a])}
 poly(upper.concat(lower),col);line(upper,'#fff1ae',2)}
function burst(t,x,y,col=A,size=1){
 if(t<0||t>1.65)return
 seed=982
 glow(x,y,281*size,col,exp(-t*10))
 for(let i=0;i<69;i++){let a=rnd()*tau,l=size*(95+rnd()*314),q=(1-exp(-t*3.4)),p=add([x,y+size*t*t*211],vec(a,q*l)),v=rnd()*5+1
 fade(1-S(t,.12,.43+1.21*rnd()),()=>line([p,add(p,vec(a+2*t,3+v*1.23+l*.21*exp(-t*9)))],i%5?col:B,v*size))}
}
function ticks(x,y,a,t,clr=B){if(t<0||t>.68)return;fade(1-S(t,.34,.68),()=>{for(let i=-1;i<=1;i++)line([add([x,y],vec(a+.52*i,39)),add([x,y],vec(a+.52*i,48+23*beat(t,.68)))],clr,4.2)})}
