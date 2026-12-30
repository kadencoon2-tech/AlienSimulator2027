// Reuse the 0.6 headless input harness up to the first playable frame.
const fs=require('fs'),path=require('path')
const game=path.resolve(__dirname,'../game')
const requireGame=require('module').createRequire(game+'/Tests/look.cjs')
const harness=fs.readFileSync(game+'/Tests/look.cjs','utf8')
const src=harness.slice(0,harness.indexOf('  const move=')).replace('storage,0','storage,save')
.replace(' world.length=base',' if(pg.ready)pass(world,basisFor,meshes(),args); world.length=base')
+'\n }finally{S.dispose()}\n})\n`)\nrun(R,assert,storage,save).catch(e=>{console.error(e);process.exitCode=1})'
const index=new Function(fs.readFileSync(game+'/indexer.js','utf8')+';return indexedShapes')()
function save(world,basis,shapes,args){
 const m=index(shapes),chunks=[],f=x=>chunks.push(Buffer.from(new Float32Array(x).buffer))
 const u=x=>chunks.push(Buffer.from(new Uint32Array(x).buffer))
 u([0x31594f56,m.vertices.length/6,m.index.length,m.parts.length,world.length])
 f(args.slice(0,5));f(m.vertices);u(m.index)
 for(const p of m.parts)u([p.offset/4,p.count])
 for(const r of world){
  const c=r[6]
  f([...r.slice(0,6),c>>16&255,c>>8&255,c&255,r[10],...basis(r),r[9]])
 }
 console.log(args.slice(0,5),world.length,m.parts.length,world.find(r=>r[9]===32)?.slice(0,6))
 fs.writeFileSync(__dirname+'/Orbit.voy',Buffer.concat(chunks))
}
new Function('require','__dirname','save',src)(requireGame,game+'/Tests',save)
