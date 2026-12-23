// Run trusted scene code from its project folder in a fresh process per render.
const fs=require('node:fs'),path=require('node:path')
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas')
const [project,mode,...args]=process.argv.slice(2)
const engine=path.join(__dirname,'engine')
const read=(base,file)=>fs.readFileSync(path.join(base,file),'utf8')
const families=new Set(GlobalFonts.families.map(x=>x.family))
const fonts=path.resolve(__dirname,'../assets/fonts')
function font(system,file,alias){
 if(process.env.GLOW_FONTS!=='bundled'&&families.has(system)) return system
 if(!GlobalFonts.registerFromPath(path.join(fonts,file),alias)) throw Error('Font unavailable '+file)
 return alias
}
const titleFont=font('Avenir Next','Poppins-Bold.ttf','Reel Title')
const signFont=font('Helvetica Neue','LiberationSans-Bold.ttf','Reel Sign')
if(project==='--doctor'){
 console.log(JSON.stringify({node:process.version,canvas:require('@napi-rs/canvas/package.json').version,titleFont,signFont}))
 process.exit(0)
}
const plan=JSON.parse(read(project,'project.json'))
const code=['time.js','draw.js','actors.js','costumes.js',...(plan.classic?[]:['stage.js']),'driver.js'].map(n=>read(engine,n)).concat(read(project,'scene.js')).join('\n;\n')
const render=new Function('plan','mode','args','createCanvas','fs','titleFont','signFont','walk',code)
render(plan,mode,args,createCanvas,fs,titleFont,signFont,plan.classic?JSON.parse(read(project,'walk.json')):{})

