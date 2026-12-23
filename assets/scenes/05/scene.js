function pie(x,y,sz,a=0){
 at(x,y,a,sz,()=>{glow(0,0,82,sun,.3)
 circle(0,0,41,'#a54527');ring(0,0,37,'#e39838',8);circle(0,0,32,'#ffd257')
 for(let j=0;j<6;j++){let p=vec(j*PI/3,21);circle(...p,7,'#e53f32');circle(...add(p,[3,-4]),2,light);oval(...vec(j*PI/3+.42,13),2,4,'#459456',j)}
 line([[-32,0],[32,0]],'#a54421',1.6);line([[0,-33],[0,33]],'#a54421',1.6)})}
function cv(x,y,a=0){at(x,y,a,1,()=>{box(-30,-34,60,68,B,3);letters('CV',0,-13,22,ink,52)
 for(let j=0;j<3;j++)line([[-21,j*7+3],[17,j*7+3]],iron,3)})}
function shop(tm){
 t=tm
 let y=1220,turn=s(4.67,9.87),work=s(9.29,10.57),open=s(20.42,23.12),gone=s(23.31,24.38),flip=s(31.09,31.79)
 let camKeys=[[0,457,995,1.43],[1.84,469,981,1.49],[3.31,466,962,1.47],[4.65,449,1024,1.39],[6.91,695,1014,1.38],[8.94,1233,1006,1.16],[10.73,1359,1071,1.75],[12.12,1360,938,1.91],[13.81,1433,1055,1.76],[15.96,1612,1060,1.34],[18.55,1549,992,1.12],[20.21,1422,963,1.26],[22.91,1281,913,.87],[24.82,983,953,.83],[26.49,924,1055,1.24],[28.47,1181,1044,1.49],[30.12,1184,984,1.44],[32.1,1236,958,1.41],[33.82,1250,1012,1.37],[35.86,1427,931,1.02],[37,1427,886,1.01]]
 film(t,camKeys,()=>{
 base(-770,3000,y);box(-770,y+8,3600,1633,grad(c.createLinearGradient(0,y,0,y+405),"#090b1000","#0a111ff3","#020407"))
 box(382,682,396,538,'#142031',8,iron,4);box(397,789,364,430,'#0a101b',5,iron)
 label(578,733,gone>.55?'CLOSED':'CHEFS WANTED',gone>.55?R:mint,38,357)
 for(let j=0;j<10;j++)box(399,794+j*41*gone,360,42*gone,'#263044',2,'#566678',1)
 fade(w(.85,1.25,4.13,4.59),()=>label(406,920,'3 YEARS EXPERIENCE',R,37,432,-.07))
 let bx=529+513*s(23.13,28.51),snoot=w(1,1.37,3.9,4.61)
 let boss=man(2,bx,y,{face:t<22.57?-1:1,scale:.94,point:snoot,walk:w(23.14,23.52,28.3,28.59),sad:w(22.86,23.86,30.92,32.26),m:t<22?'mad':t<30.95?'sad':t<32.42?'shock':'smile',
 ...(t>24?{arms:q=>[add(q,[57,28-34*s(27.88,28.6)]),add(q,[-22,52])]}:{})})
 hat(boss.head[0],boss.head[1]-21,.15*sin(t*5),.9)
 if(t>24&&t<32.47)cv(boss.hands[0][0]+21,boss.hands[0][1],-.1)
 pop(1.17,boss,R);pop(31.67,boss,A)
 let x=277+956*turn+70*open-78*s(26.31,28.38)
 if(open>0)at(1444,y,0,open,()=>{
 box(-310,-589,620,589,'#1f2630',14,'#e7bd71',4)
 for(let i=0;i<4;i++){box(-277+i*142,-354,124,341,grad(c.createLinearGradient(0,-350,0,-45),'#ff9a21','#6b371e','#311928'),6,'#ffdf97',4);line([[-273+i*142,-208],[-157+i*142,-208]],cream,3)}
 for(let i=0;i<12;i++)box(-312+52*i,-439,52,101,i%2?R:'#fff1be',9)
 label(0,-516,'THE FIRST SLICE',A,51,565)
 })
 let times=[11.46,14.86,16.77,18.48],toss=times.reduce((q,z)=>q+w(z-.4,z,z+.31,z+.86),0)
 let waver=w(6.7,7.33,8.28,8.79),accept=s(30.51,31.91)
 let chef=man(4,x,y,{face:t<24.54?1:-1,scale:.9,g:t>12.93,walk:w(4.62,5.16,9.4,9.95)+w(26.36,26.75,28.11,28.45),sad:w(2.14,2.78,7.07,8.12),shock:w(1.29,1.65,2,2.51),wave:w(13.06,13.36,13.84,14.49),m:t<1.4?'smile':t<2.6?'shock':t<7.17?'sad':'smile',body:.22*work*(1-open),look:-.76*toss,
 arms:q=>[add(q,[57,33-62*toss-25*accept]),add(q,[-32-7*toss,46-83*toss-67*accept])]})
 if(t<7.68)fade(1-s(7.13,7.67),()=>cv(chef.hands[0][0]+22,chef.hands[0][1],-.1+.14*sin(t*4)))
 pop(7.23,chef,A)
 let cart=1476-82*work+119*open
 for(let j of [-1,1])wheel(cart+j*91,y-33,32,-5*work+6*open)
 box(cart-135,1101,270,72,'#832727',9,'#ffc073',3);box(cart-145,1088,290,16,cream,5)
 letters('PIZZA',cart,1137,42,light,203)
 for(let i=0;i<3;i++){
 let a=14.86+[0,1.91,3.62][i],atCounter=1434+136*open
 let dx=atCounter+122+791*(1-S(t,11.84+i*1.64,a-.24))+701*s(a+1.14,a+3.2)
 if(t>a+3.25)continue;let p=man(i,dx,y,{face:t<a+1.21?-1:1,walk:w(11.83+i*1.64,12.07+i*1.64,a-.55,a-.15)+w(a+1.16,a+1.48,a+2.91,a+3.28),scale:.74,g:t>a+.91,m:'smile',point:1})
 let v=prog(t,a,a+.89)
 if(t>=a)pie(L(chef.hands[0][0],p.hands[0][0],v),L(1041,p.hands[0][1]-25,v)-231*arc(v),.87,6*v)
 star(a+.88,p.hands[0][0],p.hands[0][1],A,56)
 if(t>a+.83&&t<a+1.62){let f=prog(t,a+.83,a+1.62);medal(L(1512,1296,f),1077-158*arc(f))}
 }
 if(t>9.91&&t<14.71){let j=prog(t,11.46,12.95)
 if(t<11.46)oval(1350,1076,45+8*sin(t*17),11,cream)
 else if(j<.48)oval(1350,1062-282*arc(j),53,14,cream,j*7)
 else pie(1350,1050-277*arc(j),1.14,9*j)
 star(12.18,1355,789,A,131);star(12.97,1350,1060,A,88)}
 for(let j=0;j<3;j++){let a=[16.53,18.41,20.16][j]
 if(t>a)star(a,1330,1093,A,71)}
 if(t>21.48)for(let i=0;i<3;i++){
 let v=up(33.52+i*.14,.69)+up(35.31+i*.13,.69)
 let px=1683+121*i+692*(1-s(21.62+i*.31,24.77+i*.31))
 man(i,px,y-74*v,{face:-1,jump:v,clap:.84,walk:1-s(24.74,25.61),m:'smile',g:t>32.36})
 }
 blast(22.65,1444,802,A,1.12)
 if(t>28.8){
 let r=cos(flip*PI)
 at(1171,922,-.07+.07*flip,1,()=>{c.scale(1,abs(r)+.003);label(0,0,flip<.5?'EXPERIENCE?':'START MONDAY.',flip<.5?B:mint,40,412)})
 }
 blast(31.79,1217,899,mint,.72)
 if(t>32.47)pie(1139,1080-81*up(32.47,.72),.81,6*s(32.47,33.19))
 },{back:()=>vista(.15+.73*s(18,25),1111,eyeX,1)})
 confetti(32.07)
}
animate(shop,37)
