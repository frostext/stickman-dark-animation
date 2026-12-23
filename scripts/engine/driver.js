function animate(draw,seconds){
 const count=Math.round(seconds*60)
 if(seconds!==plan.seconds||Math.abs(count-seconds*60)>1e-6)throw Error('Scene and project durations must agree on a 60 fps frame boundary')
 const atFrame=i=>{
  if(!Number.isInteger(i)||i<0||i>=count)throw Error('Frame out of range '+i)
  if(mapping)row={frame:i,seconds:i/60,sample:i*800,camera:null,cast:[],text:[]}
  draw(i/60)
  if(mapping){
   if(!row.camera||row.camera[2]<=0)throw Error('Check camera at '+i)
   const json=JSON.stringify(row,(_,v)=>{
    if(typeof v!=='number')return v
    if(!Number.isFinite(v))throw Error('Nonfinite at '+i)
    return Math.round(v*10000)/10000
   })
   fs.writeSync(1,json+'\n')
  }
 }
 if(mode==='movie'||mode==='draft'||mapping){
  for(let i=0;i<count;i+=(mode==='draft'?4:1)){
   atFrame(i)
   if(!mapping){
    const data=can.data()
    for(let j=0;j<data.length;){try{j+=fs.writeSync(1,data,j,data.length-j)}catch(e){if(e.code!=='EAGAIN')throw e;Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,2)}}
    if(i%300===0)console.error(i+'/'+count)
   }
  }
 }else if(mode==='frame'){
  atFrame(Number(args[1]));fs.writeFileSync(args[0],can.toBuffer('image/png'))
 }else if(mode==='board'){
  const times=args.slice(1).map(Number),cols=Math.min(4,times.length)
  const board=createCanvas(cols*270,Math.ceil(times.length/cols)*480),ctx=board.getContext('2d')
  times.forEach((tm,i)=>{
   let n=Math.min(count-1,Math.round(60*tm))
   atFrame(n)
   let x=i%cols*270,y=Math.floor(i/cols)*480
   ctx.drawImage(can,x,y,270,480)
   ctx.fillStyle='#030810de';ctx.fillRect(x,y+453,151,27)
   ctx.fillStyle='#FFFFFF';ctx.font='bold 14px "'+signFont+'"'
   ctx.fillText('f '+n+'    '+(n/60).toFixed(3)+' s',x+9,y+471)
  })
  fs.writeFileSync(args[0],board.toBuffer('image/jpeg',95))
 }else throw Error(mode)
}

