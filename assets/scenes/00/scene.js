const T0=[.39,1.87,3.35,4.83,6.62],land=T0.map(s=>s+2.02),X=[126,291,462,914,660],size=[.72,.69,.72,.59,.76],ground=1960,deck=620
function letter(x,y,a,s,red=0,split=0,gold=0){
 at(x,y,a,s,()=>{
 if(red)glow(0,0,118,gold?A:R,.26)
 let jag=[[5,-49],[-7,-30],[5,-23],[-6,-8],[8,7],[-5,22],[6,33],[-2,49]]
 for(let j of (split?[1,-1]:[1])){
 at(j*split*26,split*(j===1?-21:13),j*split*.39,1,()=>{
 if(split){path(jag.concat([[j*74,49],[j*74,-49]]));c.closePath();c.clip()}
 box(-64,-43,128,86,grad(c.createLinearGradient(-50,-43,38,43),'#ffffff','#c7d6e8'),3,B,2)
 circle(-45,-24,10,'#7990a9')
 for(let i=0;i<2;i++)line([[-28,-29+i*9],[i?15:44,-29+i*9]],'#7892a3',4)
 for(let i=0;i<4;i++)line([[-48,-2+i*10],[i==3?28:48,-2+i*10]],'#a0afc5',3)
 if(red)at(0,4,-.136,1,()=>{let h=gold?'#ce7316':'#c21f2e';box(-58,-15,116,30,'#fff4ec',2,h,3);letters('REJECTED',0,1,21,h,109)})
 })
 }
 })
}
function origami(x,y,a,s,fold,t,col,gold=0){
 if(s<=.002)return
 at(x,y,a,s,()=>{
 let b=fold,k=1-b
 let p=[64+39*b,0],tail=[-64+27*b,7*b],d=[-64-19*b,-43+11*b],e=[-64+25*b,43-11*b],f=[-64-25*b,43-33*b]
 let sky=gold?'#ffd976':col,ink=gold?'#995514':'#36527b'
 function facet(Aa,l,h){poly(Aa,grad(c.createLinearGradient(-62,-24,49,35),l,h));line(Aa.concat([Aa[0]]),'#fffefeac',.94)}
 glow(1,0,179,sky,.35*b,.5)
 facet([d,[-8+49*k,-12-31*k],[64+39*b,-43*k],p,tail],B,sky)
 facet([tail,p,e],ink,sky)
 facet([tail,e,[-11,7],p],sky,ink)
 facet([f,[-7+71*k,3+40*k],[p[0],43*k],p,[-43,1]],B,sky)
 line([d,p],B,1.5);line([f,p],B,1.5)
 if(k>.01)fade(k,()=>at(-13,0,-.16-.2*b,1-b*.62,()=>{box(-45,-12,91,24,'#fffbed',2,R,2);letters('REJECTED',0,1,17,'#c92739',84)}))
 if(b>.7)line([[-67,-26],[-41,-14],[-57,-8]],gold?'#ad5317':ink,2.1)
 })
}
function bits(t,x,y,color,scale=1,n=30){
 if(t<0||t>1.41)return
 seed=703
 for(let i=0;i<n;i++){
 let dx=rnd()*660-330,dy=-90-rnd()*399,u=rnd()*.41+.38,w=rnd()*6+2
 fade(1-S(t,u,u+.44),()=>at(x+dx*scale*t,y+(dy*t+440*t*t)*scale,t*dx*.04,scale,()=>poly([[-w,-w],[w,-w*.4],[w*.6,w],[-w*.7,w*.6]],i%4?color:B)))}
}
function scene(t,cx,cy,z){
 clear(t)
 let rise=S(t,29.2,35.7)
 if(rise){
 c.fillStyle=grad(c.createLinearGradient(0,0,0,1830),'#020615','#101832','#63323a','#fc9c47');fade(rise,()=>c.fillRect(0,0,1080,1920))
 let sx=695-154*S(t,32,39),sy=1580-370*S(t,32,39)
 fade(rise,()=>{glow(sx,sy,870,'#ff9331',.84);glow(sx,sy,410,'#ffcb53',.61);circle(sx,sy,156,grad(c.createLinearGradient(0,sy-155,0,sy+154),'#fffbdb','#ffaf52'))})
 }
 glow(523,751,1030,'#436589',.105*(1-rise))
 seed=882
 for(let j=0;j<135;j++){
 let a=(rnd()*1650-.055*cx+2200)%1350-123,b=(rnd()*2200+2590-.099*cy-8*t)%2200-100
 fade((.19+.16*sin(t*1.9+j))*(1-rise*.6),()=>circle(a,b,rnd()*1.52+.58,B))}
 let city=S(t,28.42,33.62)
 if(city)fade(city,()=>{
 for(let i=0;i<3;i++){
 seed=157+i*19
 for(let j=-4;j<16;j++){
 let x=((j+4)*112+2100-(24+i*30)*t)%2010-335,y=1290+(1-city)*603+175*i+rnd()*347,w=53+66*rnd()
 let col=['#422840','#211e36','#0d1325'][i]
 box(x,y,w,1011,col);if(rnd()>.42){box(x+w*.25,y-24,w*.5,32,col);line([[x+w*.5,y],[x+w*.5,y-56]],col,4)}
 for(let k=0;k<9;k++){let xx=x+13+(k%3)*w/4;let yy=y+23+floor(k/3)*31;if(rnd()<.56)box(xx,yy,7,11,'#ffd49071')}
 }
 }})
}
function pit(t){
 let ink='#5d7389'
 for(let i of [0,1])at(i?1080:0,0,0,1,()=>{
 c.scale(i?-1:1,1)
 box(-1000,deck,1028,3000,'#0b121e')
 line([[26,deck],[26,ground]],ink,4)
 for(let j=0;j<10;j++){let y=686+j*124
 poly([[28,y],[39,y+14],[39,y+37],[28,y+49]],'#273647')
 circle(31,y+23,3,'#8cacc7')}
 base(-735,365,deck,'#becadd',90)
 box(20,deck+8,345,28,'#253548',2)
 striped(46,deck+15,304,'#72839b',i?1:-1)
 line([[362,deck],[362,deck+35],[26,deck+35]],ink,3)
 poly([[27,deck+35],[176,deck+35],[27,deck+175]],'#101926')
 line([[31,deck+173],[178,deck+37]],'#374f66',3)
 })
 base(-120,1220,ground,'#c9d6e6',295)
 glow(540,ground-10,757,'#466288',.18,.32)
 for(let i=0;i<28;i++)line([[540+(i-14)*65,ground+9],[540+(i-14)*96,ground+193]],'#8db5dc12',1.8)
 let open=0
 for(let s of T0)open+=win(t,s+.32,s+.565,s+.88,s+1.049)
 for(let i of [0,1])at(i?715:365,deck,(i?-1:1)*open*1.43,1,()=>{
 c.scale(i?-1:1,1)
 if(t<28.4){box(0,0,174,20,'#182532',3,ink,3);line([[0,0],[173,0]],open?R:B,4);striped(7,4,159,'#a55449')}
 circle(0,10,10,'#2c374a');circle(0,10,5,B)
 })
}



function office(t){
 let d=T0.reduce((a,s)=>a+win(t,s-.31,s,s+.08,s+.33),0)
 let shock=S(t,28.48,28.83)
 let back=win(t,28.61,29.12,29.39,30.82)
 let swerve=.025*sin(t*2)+back*.38*sin(t*11)
 at(785,102,swerve,1,()=>{
 for(let j of [-1,1])line([[j*92,0],[j*92,96]],'#617181',3)
 glow(0,145,194,'#48ebba',.24*(1-shock),.56)
 box(-140,96,280,85,'#0e1c25',8,'#6fa49e',3)
 type('NOW HIRING',0,137,41,shock?R:G,258,10)
 })
 let sign=win(t,29.24,29.72,31.3,31.86)
 let a=actor(t,837,620,.99,{id:5,dir:-1,lean:.14+.39*d-.34*back,nod:.04+.35*d-.75*shock,m:t<28.4?'mad':'shock',bend:d*.5+.5*back,
 arms:(q,u,h)=>[add(q,[62,-36+54*d-30*shock]),add(q,[-24,58-104*sign])],
 mark:(q,u)=>{let [a,b]=q;poly([[a-8,b],[a+7,b],[a+2,b+10],[a+14,b+43],[a+7,b+50],[a-2,b+42],[a-3,b+10]],R)
 let [x,y]=u;line([[x-6,y+7],[x+5,y+6],[x+15,y+8],[x+22,y+6]],'#2c2831',4)}})
 let p=a.hands[0],h=max(0,t-28.7)
 if(h<2.1)hat(a.head[0]+h*229,a.head[1]-20-h*633+422*h*h,-.18*d+9*h,.96)
 box(708,516,271,104,grad(c.createLinearGradient(0,516,0,620),'#30445b','#111a29'),4,'#9dabbc',3)
 box(696,507,295,16,'#455568',5,'#dce7f8',2)
 box(752,546,184,46,'#142030',3,'#8da4b8',2)
 letters('INTERVIEWS',844,570,24,'#bfccde',167)
 if(h<1.2)at(p[0]-32-43*d+210*h,p[1]+6*d-490*h+552*h*h,.09-.09*d-h*9,1,()=>{
 line([[0,0],[32+43*d,-9]],"#da6158",9);box(-11,-5,22,36,'#d54c43',6);circle(0,-5,17,R);box(-44,23,88,18,'#d6433a',5,'#ff9e99');box(-40,39,80,6,'#ff9893',1)})
 for(let s of T0){
 flare([651,514],t-s,R,69)
 if(t>s&&t<s+.88){
 let u=t-s
 fade(1-S(u,.41,.84),()=>at(521,365-34*u,-.11,.86+beat(u,.23)*.18,()=>{
 glow(0,0,254,R,.28,.42);box(-157,-36,314,72,'#240c19',4,R,5);letters('REJECTED',0,0,54,R,296)}))}
 }
 ticks(...a.head,-1.4,t-28.87,A)
 if(t>28.4){
 let v=t-28.4
 for(let i of [-1,1])if(v<1.31)at(540+i*(87+v*363),620-v*460+v*v*729,v*6*i,1,()=>{box(-82,-10,164,20,D,3,'#9db5d8');striped(-77,-6,148,R)})
 burst(v,535,602,A,1.26);bits(v,521,597,'#87a8c8',1.31,51)}
}
const foldAt=[16.49,15.91,15.35,18.48,11.64],jumpAt=[18.14,17.59,17.04,24.13,14.79],launchAt=[18.76,18.21,17.66,24.69,15.49]
function lineUp(t,i){
 let x=538-i*201,s=size[i],pose
 let pace=0
 for(let n=0;n<i;n++){
 let v=t-T0[n]
 if(v<.91)break
 if(v>=1.43){x+=201;continue}
 let tp=prog(v,.91,1.43)
 let p=sampleWalk(tp*1.29)
 let r=201/(224*.83)
 x+=p.hip[0]*r
 pose={hip:[0,p.hip[1]],legs:p.legs.map(leg=>leg.map(([dx,dy])=>[(dx-p.hip[0])*r/s,dy])),sway:p.sway}
 pace=p.sway;break
 }
 return [x,pose,pace]
}
function people(t,i){
 let s=T0[i],g=ground,l=land[i],f=foldAt[i],h=jumpAt[i],a=launchAt[i],sz=size[i],hero=i===4,kid=i===3
 let [x,pose,pace]=lineUp(t,i)
 let fall=prog(t,s+.39,l),hit=beat(t-l,.49),confuse=win(t,s,s+.11,s+.29,s+.64),fly=arc(fall)
 let y=L(deck,g,fall**1.76)
 x=L(x,X[i],S(fall,.34,1))
 let slump=win(t,l,l+.54,f-.83,f-.19),watch=win(t,13.42,14.19,15.17,f+1),reach=kid?win(t,20.07,20.61,21.83,22.41):0
 let turn=kid?S(t,8.91,9.23):0
 let pack=win(t,f-.48,f,f+.99,f+1.6)
 let look=hero?win(t,9.85,10.56,11.01,11.6):0
 let lean=.08+.09*abs(pace)-.34*confuse+.16*fly+.43*hit+.36*slump+.18*pack-.3*watch-.14*reach
 let nod=lean+.44*slump-.75*watch+.32*pack-.52*reach-.42*look
 let bend=hit*.81+.21*slump+.31*confuse
 let m=t<s-1?'smile':t<s?'':t<l?'shock':t<l+.4?'hurt':t<f-.42?'sad':''
 if(watch>.42)m='shock'
 if(t>f+.23)m='smile'
 let split=kid?S(t,l+.18,l+.62)*.17+.98*S(t,19.13,19.58):0
 if(kid&&t>=18.85){m=t<19.5?'shock':'sad';lean+=.47*win(t,21.61,22.36,23.41,24.07);nod+=.92*win(t,21.61,22.36,23.41,24.07)-.6*S(t,23.54,24.17)}
 let jump=prog(t,h,a)
 if(t>=a&&!kid)return
 let fold=kid?0:prog(t,f,f+(hero?1.64:.92))
 let rel=kid?S(t,19.97,20.08):S(t,f+(hero?1.65:.91),f+(hero?1.9:1.15))
 let toss=hero?win(t,13.04,13.43,13.79,14.3):0
 if(!kid){
 y-=jump*60+(hero?159:121)*arc(jump)
 bend+=.82*beat(t-h+.35,.35)
 lean+=.16*jump-.25*toss;nod+=.86*win(t,h-.96,h-.43,h,h+.38)-.58*toss
 }
 let face=turn>.5?-1:1,sc=sz
 let hold=hero?.6+.4*win(t,10.6,11.61,13.1,13.71):.62
 let p=lerp([94,-109],[74,-118],pack)
 p=lerp(p,[62,-61],slump);p=lerp(p,[99,-151],fly)
 p=lerp(p,[90,-169],toss)
 p[1]+=6*sin(t*5+i)+22*hit+6*sin(20*t)*pack-12*confuse
 if(kid){hold+=.47*win(t,18.47,19.18,19.68,19.97);p[0]+=17*win(t,18.52,19.17,19.77,19.97)}
 let arm1=add(p,[-52*hold,16*hold]),arm2=add(p,[-5,32*hold])
 let jumpkid=kid?prog(t,24.05,24.59):0
 if(kid&&t>=24.59)return
 if(kid){
 x-=jumpkid*65;y-=jumpkid*98+48*arc(jumpkid)
 if(t>=19.97){let drop=prog(t,19.97,20.59)
 letter(883-63*drop,1905+37*drop**2,-.14+1.52*drop,sz*(.66-.31*drop),1,1.11+drop)
 }}
 let opt={dir:face,pose,g:false,m,lean,nod,bend,air:fly+jumpkid+arc(jump),angle:fly*(i%2?.59:-.5)*sin(4.72*fall),stride:pace,mark:style(i,t,fly+.4*abs(pace)),
 arms:(q,u)=>[lerp(arm1,add(q,[22+48*jump+26*reach+19*jumpkid,62-95*jump-115*reach-110*jumpkid]),rel),lerp(lerp(arm2,add(q,[-61,-40]),fly),add(q,[-19-44*jump,62-91*jump]),rel)],
 prop:()=>{
 if(rel<1&&(!hero||t<13.39)&&(!kid||t<19.97)){
 fade(hero?1:1-rel,()=>{let ax=face*p[0],ay=p[1]
 c.save();c.scale(face,1)
 if(!fold)letter(ax,ay,.052*sin(t*5+i)-slump*.22,hold,t>=s,split)
 else origami(ax,ay,-.26*toss,hold*(1-.32*fold),S(fold,0,1),t,accents[i],hero)
 c.restore()})}}}
 let actorInfo=actor(t+i*.52,x,y,sc,{...opt,id:i})
 if(t<l){ticks(...actorInfo.head,-1.61,t-s,R)}
 if(t>l&&t<l+1.46){bits(t-l,x,g,'#c6d4e7',.4);flare([x,g],t-l,B,78)}
 if(t>f-.7)ticks(...actorInfo.head,-1.53,t-f+.51,accents[i])
 if(kid)flare([871,1886],t-19.39,R,38);if(kid)ticks(...actorInfo.head,-1.65,t-19.23,R)
 if(hero&&t>10.84)glow(...actorInfo.hands[0],96,A,S(t,10.84,11.48)*(1-rel)*.4)
}



const paths=[]
paths[4]=[
 [13.39,726,1843,-.32,.268],[13.81,869,1719,-.66,.34],[14.19,862,1619,-2.74,.41],[14.64,540,1604,-3.51,.59],[14.98,484,1754,-5.13,.95],[15.49,660,1900,-6.283,1.36],
 [15.96,776,1751,-6.85,1.38],[16.82,745,1418,-6.52,1.4],[17.78,544,1098,-6.58,1.4],[18.97,540,872,-6.49,1.4],[20.46,514,856,-6.39,1.4],[21.47,473,903,-6.2,1.41],[22.07,463,963,-6.13,1.42],[22.59,396,1047,-5.79,1.42],[23.16,459,1339,-5.53,1.41],[23.88,598,1711,-5.91,1.43],[24.59,679,1760,-6.31,1.31],
 [25.18,696,1724,-6.39,1.39],[26.24,668,1584,-6.44,1.62],[26.9,574,1519,-6.32,1.63],[27.39,518,1350,-6.61,1.63],[28.65,543,618,-6.68,1.63],[29.49,509,58,-6.55,1.64],[30.49,439,-380,-6.48,1.65],[31.48,481,-710,-6.73,1.66],[32.41,509,-1190,-6.57,1.69],[33.65,711,-1699,-6.51,1.74],[34.96,854,-1949,-6.47,1.79],[35.95,1024,-2011,-6.38,1.78],[37.59,1306,-2138,-6.37,1.78],[40,1800,-2200,-6.36,1.8]]
for(let i=0;i<3;i++){
 let a=launchAt[i],x=X[i],y=ground
 let side=[188,856,218][i],r=[1122,984,804][i],go=[30.21,29.65,29.12][i]
 let right=[-22,334,20][i],up=[263,228,-276][i]
 paths[i]=[
 [foldAt[i]+.9,x+46,1883,-.06,.27],[a-.53,x+62,1843,-.45,.52],[a,x,1900,0,1.03],[a+.53,x+42,1613,-.52,1.07],
 [a+1.34,side,1264-i*126,-.22,1.08],[21.57,side+19,r,.02,1.09],[23.62,side-36,r+124,.14,1.09],[25.67,side+19,r+83,.02,1.1],[27.39,side,r+173,-.07,1.11],
 [28.31,side,992+125*(2-i),-.19,1.11],[go-.28,510+(i===1?52:-43),824,-.48,1.14],[go,537,626,-.46,1.14],
 [go+.67,[236,816,283][i],210,-.4,1.14],[31.59,[187,869,224][i],[-194,-487,-763][i],-.47,1.17],
 [32.75,[219,856,188][i],[-751,-1178,-1388][i],-.43,1.19],[33.74,[280,899,274][i],[-1175,-1363,-1714][i],-.29,1.22],
 [35.77,600+right*1.33,-1996+up*1.44,-.19,1.28],[37.59,973+right,-2170+up*1.24,-.1,1.26],[40,1467+right,-2223+up*1.28,-.05,1.31]]
}
function plane(t,i){
 let p=curve(t,paths[i])
 p[1]+=sin(t*3.22+i)*9*(win(t,launchAt[i],launchAt[i]+1.3,23,23.9)+S(t,30,32))
 p[2]+=.047*sin(t*4+i)*S(t,launchAt[i],launchAt[i]+.75)
 return p
}
function wake(t,i){
 let col=accents[i],s=paths[i][0][0],length=.71+.54*win(t,26.9,28,33,34)
 let [x0,y0,a0,z0]=plane(t,i)
 for(let k of [-1,1]){
 let pts=[]
 for(let j=0;j<=30;j++){
 let dt=length*j/30
 if(t-dt<s)break
 let [x,y,a,z]=plane(t-dt,i)
 let p=add(add([x,y],vec(a,-69*z)),vec(a+PI/2,(-8+17*k)*z))
 pts.push(p)
 if(j>0&&j%2==0){
 let strength=(1-j/31)*(.8+.15*sin(t*7))
 fade(strength,()=>{
 line(pts.slice(-3),col+'30',18*z);line(pts.slice(-3),col+'65',6*z);line(pts.slice(-3),i==4?light:B,2*z)
 })
 }
 }}
 seed=71+817*i
 for(let j=0;j<39;j++){
 let f=(rnd()+t*1.14)%1,ff=f*length
 if(t-ff<s)continue
 let [x,y,a,z]=plane(t-ff,i)
 let pt=add([x+rnd()*f*98-f*65,y+f*94*(rnd()-.22)],vec(a,-64*z))
 fade((1-f)*.9,()=>circle(...pt,1+2.3*rnd(),j%4?col:B))
 }
}
function band(t,x,y){
 let f=S(t,35.74,37.5)
 if(f<.01)return
 let l=456*f,ax=x-159,ay=y+7,head=ax-74*f
 let yp=(u)=>ay+48*f+8*sin(u*.018+t*5)*f+u*.078
 let aa=[],bb=[]
 for(let j=0;j<=42;j++){
 let u=l*j/42
 aa.push([head-u,yp(u)-53*f]);bb.push([head-u,yp(u)+53*f])
 }
 line([[ax,ay],[head,yp(0)-53*f]],light,2.2)
 line([[ax,ay],[head,yp(0)+53*f]],light,2.2)
 let p=aa.concat([[head-l+29*f,yp(l)]],bb.slice().reverse())
 poly(p,grad(c.createLinearGradient(head-l,0,head,0),'#ffe09a','#ffb519','#ffec9a'))
 line(p.concat([p[0]]),light,3)
 if(f>.55)fade(S(f,.55,.95),()=>at(head-l*.47,yp(l*.42),-.079,1,()=>{
 letters("WE'RE HIRING",0,0,53,'#26182a',l*.82)
 }))
}
function flyPerson(t,i){
 let hero=i===4,a=launchAt[i],sz=size[i],col=accents[i]
 if(t<paths[i][0][0])return
 let [x,y,r,s]=plane(t,i)
 let saved=S(t,25.25,26.54)
 let urgency=win(t,21.33,22.07,24.46,25.94),bend=win(t,23.79,24.55,24.88,25.91)
 let joy=S(t,30.44,32.56),celebrate=win(t,26.19,26.87,27.15,27.81)
 let launch=win(t,a-.02,a+.14,a+.21,a+.79)
 let punch=win(t,27.12,28.13,29.25,30.65)
 if(hero){band(t,x,y);glow(x,y,284*s,A,.16,.47)}
 if(t>=a){
 let tu=t+i,hs=hero?56*S(t,23.6,24.49):0
 let fun=hero?celebrate:win(t,26.09+i*.14,26.55+i*.13,27.09,27.51)
 let w=hero?bend:0, hoist=win(t,24.87,25.32,25.5,25.97)
 let aa=hero?.17+.53*urgency+.51*bend+.24*launch+.18*punch:.12+.37*launch+.24*punch
 let nod=hero?aa+.37*urgency-.61*punch-.32*joy:aa-.62*win(t,24,25,26,26.7)-.64*punch
 let dir=hero?1:(i===1&&t<29.68?-1:1)
 let expressions=hero?(t<21.26?'smile':t<22.43?'shock':t<24.74?'mad':t<27.11?'smile':t<29.41?'mad':'smile'):(t>20.3&&t<24.67?'shock':'smile')
 let wave=joy*(.51+.43*sin(t*8.5+i))
 let act
 at(x,y,r,1,()=>{
 act=actor(t+i*.71,hs,5,sz,{id:i,g:hero||t>31.08+i*.21,dir,lean:aa,nod,bend:.28+.6*launch+.47*w+.11*sin(4.2*t+i),stride:.55,m:expressions,mark:style(i,t,1),
 arms:(q,u,h)=>[
 lerp(add(q,[43+21*punch,47-93*fun-91*joy-85*punch+16*wave]),[96,-159*hoist],max(w,hero?hoist:0)),
 lerp(add(q,[-57,16-68*fun-52*wave]),add(q,[-48,43]),w)]})
 if(hero&&t>=26.23){
 let u=S(t,26.23,26.68)
 let p=act.q
 actor(t+1.47,-55,3-53*(1-u),size[3],{id:3,g:t>=26.53,lean:.17+.17*punch,nod:-.28*punch,m:'smile',mark:style(3,t,1),bend:.18+.54*beat(t-26.63,.38),
 arms:q=>[add(q,[56,23-53*punch-62*joy]),add(q,[-44,-43-12*sin(10*t)])]})
 }
 })
 if(hero){
 let world=([p,q])=>[x+p*cos(r)-q*sin(r),y+p*sin(r)+q*cos(r)]
 let grip=world(act.hands[0])
 ticks(...world(act.head),-.51,t-21.74,C)
 if(t>=24.59&&t<26.23){
 let v=prog(t,25.16,26.23),vv=S(t,25.16,26.23),release=S(t,25.19,25.42)
 let ka=-.54*arc(v),nx=L(grip[0]+43,x+130-191*vv+24*sin(2*PI*v),release),ny=L(grip[1]+102,y+8*(1-v)-208*arc(v)-41,release)
 let p=[nx,ny-59],rh=[grip[0]-nx,grip[1]-ny]
 let val=[-(rh[0]*cos(ka)+(rh[1]+59)*sin(ka))/.59,(-rh[0]*sin(ka)+(rh[1]+59)*cos(ka))/.59-100]
 actor(t+1.47,nx,ny,.59,{id:3,dir:v<.56?-1:1,angle:ka,air:.64*arc(v),lean:.1,m:v>.26?'smile':'shock',mark:style(3,t,1),
 arms:q=>[lerp(val,add(q,[48,31]),release),add(q,[-52,33-68*vv])]})
 }
 flare([809,1752],t-24.59,A,137)
 burst(t-26.54,x-53,y-69,A,.59)
 }
 }
 origami(x,y+14*s,r,s,1,t,col,hero||t>31.08+i*.21)
 flare([X[i],1900],t-a,col,126)
 if(hero)burst(t-a,660,1904,A,.56)
 else flare([x,y],t-31.08-i*.21,A,102)
}
function fleet(t){
 for(let i of [0,1,2,4])if(t>=paths[i][0][0])wake(t,i)
 for(let i of [0,1,2,4])flyPerson(t,i)
}



const shots=[[0,646,423,1.56],[.48,649,436,1.65],[1.24,533,602,1.07],[2.29,533,883,.92],[3.43,533,1040,.86],[4.37,516,492,1.14],[5.34,554,602,1.28],[6.27,649,459,1.55],[6.73,639,464,1.73],[7.18,608,529,1.45],[7.75,567,933,1.49],[8.59,651,1768,1.79],[8.95,635,1812,1.75],[9.85,540,1668,1.01],[10.72,562,1718,1.08],[11.69,682,1849,2.74],[12.82,712,1854,3.26],[13.47,730,1804,2.43],[14.51,653,1736,1.4],[15.51,533,1650,1.03],[16.65,478,1562,1.05],[17.99,521,1351,.97],[18.59,551,1395,.94],[19.34,838,1846,2.84],[20.23,854,1817,2.6],[21.27,545,1388,.93],[21.89,467,919,1.71],[22.39,431,952,2.14],[23.07,458,1180,1.46],[23.91,663,1637,1.47],[24.65,787,1745,2.49],[25.14,775,1681,2.22],[26.34,682,1486,1.9],[26.98,600,1401,1.38],[27.67,521,1100,.98],[28.45,539,653,.96],[28.86,547,561,1.02],[29.58,614,402,1.32],[30.36,581,348,1.16],[31.31,546,-96,1.11],[32.81,550,-1060,.98],[33.67,614,-1541,1.06],[34.88,822,-1992,1.53],[35.79,967,-2110,1.71],[37.61,1153,-2208,1.1],[39.18,1438,-2255,1.12],[40,1610,-2280,1.15]]
function film(t){
 let [cx,cy,z]=curve(t,shots)
 let shake=0
 for(let u of [...T0,8.64,15.49,24.59,28.4])shake+=beat(t-u,.26)*sin((t-u)*89)*(u==28.4?19:5)
 if(row)row.camera=[cx,cy,z,0,-shake,-shake*.58]
 scene(t,cx,cy,z)
 cam(cx+shake,cy+shake*.58,z,()=>{
 if(cy+1020/z>36){
 pit(t)
 if(cy-1080/z<610)office(t)
 for(let i of ids)people(t,i)
 }
 if(t>=13.38&&typeof fleet==='function')fleet(t)
 })
}
animate(film,40)
