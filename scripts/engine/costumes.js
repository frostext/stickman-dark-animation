const accents=['#78efbf','#f8a8d4','#bda8ff','#55dfff',A],ids=[0,1,2,3,4],light='#fff0b2'
function curve(t,arr){
 let i=1;while(i<arr.length&&arr[i][0]<t)i++
 if(i===arr.length)return arr[i-1].slice(1)
 let a=arr[i-1],b=arr[i],l=arr[i-2]||a,r=arr[i+1]||b,d=b[0]-a[0],v=sat((t-a[0])/d)
 return a.slice(1).map((p,j)=>{j++
 let q=b[j],m=d*(q-l[j])/(b[0]-l[0]),n=d*(r[j]-p)/(r[0]-a[0])
 return L(p,q,v*v*(3-2*v))+v*(1-v)*((1-v)*m-v*n)})
}
function striped(x,y,w,color,sl=1){
 c.save();c.beginPath();c.rect(x,y,w,12);c.clip()
 for(let i=-24;i<w;i+=23)line([[x+i,y+12],[x+i+8*sl,y]],color,10);c.restore()}
function letters(s,x,y,sz,col,maxw,wt='900'){
 c.save();c.fillStyle=col;c.font=wt+' '+sz+'px "'+signFont+'"';c.textAlign='center';c.textBaseline='middle';inkText(s,x,y,maxw);c.restore()}
function hat(x,y,a,sz){
 at(x,y,a,sz,()=>{box(-23,-29,46,33,'#1a2637',5,'#b9c6dd',2);box(-22,-9,44,9,R);box(-32,0,67,5,'#486076',2,'#e0efff',1.6)})}
function style(i,t,speed=0){
 let col=accents[i]
 return(q,u,hands,h)=>{
 let [x,y]=u
 if(i===0){oval(x-2,y-16,24,13,col,-.14);line([[x-24,y-11],[x+32,y-15]],col,6)}
 if(i===1){circle(x-15,y-24,11,'#97a6c5');for(let j of [-1,1])oval(x-12+j*8,y-20,9,5,col,-j*.48);circle(x-12,y-20,3,B)}
 if(i===2){for(let j of [1,16])ring(x+j,y-2,7.7,'#413d68',2.4);line([[x-18,y-7],[x-6,y-3]],'#413d68',2);poly([add(q,[-4,1]),add(q,[5,1]),add(q,[10,22]),add(q,[5,29]),add(q,[1,22])],col)}
 if(i===3){
 ring(x-1,y-1,26,col,5,PI,2*PI)
 box(x-27,y-8,12,23,'#2678a1',5,C,2);box(x+19,y-7,8,19,col,3)
 }
 if(i===4||i===3){
 let p=lerp(u,q,.81),len=i==4?78:47
 let pts=Array.from({length:19},(_,j)=>{let f=j/18;return [p[0]-f*len*(.55+.48*speed),p[1]+(30-37*speed)*f+f*(6*sin(8*t-8*f)+4*cos(14*t-6*f))]})
 line(pts,col+'35',17);line(pts,col,10);line(pts.map(([a,b])=>[a,b-3]),i==4?'#fff3bc':'#d7fcff',2)
 line([add(p,[-12,-1]),add(p,[13,0])],col,11)
 }
 }}
