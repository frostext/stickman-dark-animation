const mapping=mode==='map'
let row=null
function sat(x){return x<0?0:x>1?1:x}
function L(x,y,v){return x+(y-x)*v}
function S(t,a,b){const x=sat((t-a)/(b-a));return x*x*(3-2*x)}
function win(t,a,b,d,e){return S(t,a,b)*(1-S(t,d,e))}
function K(t,keys){
 let i=keys.findIndex(q=>q[0]>t)
 if(i<1)return keys[i===0?0:keys.length-1].slice(1)
 let a=keys[i-1],b=keys[i]
 return a.slice(1).map((x,j)=>L(x,b[j+1],S(t,a[0],b[0])))
}
function sampleWalk(t){
 const exact=walk[t.toFixed(14)]
 if(exact)return exact
 const near=Object.keys(walk).reduce((a,b)=>Math.abs(b-t)<Math.abs(a-t)?b:a)
 return walk[near]
}
function inkText(...values){
 if(row){
  const m=c.getTransform(),[str,x,y,width]=values
  const w=Math.min(c.measureText(String(str)).width,width||1e6)
  row.text.push([String(str),m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f,w*Math.hypot(m.a,m.b),c.globalAlpha])
 }
 c.fillText(...values)
}

