const assert=require('assert/strict'),fs=require('fs'),os=require('os'),path=require('path')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'voy04-'))
process.env.VOYAGE_DATA=dir
process.env.VOYAGE_SEED='SHELL-42'
;(async()=>{
 const s=await require('./simulation.cjs')()
 function show(keys=[],action=''){
  const b=s.tick({w:1280,h:720,dx:0,dy:0,dt:1/60,wheel:0,keys,action})
  const line=i=>b.toString('ascii',824+120*i,824+120*(i+1)).split('\0')[0]
  return {line,mode:b.readFloatLE(48),route:b.readFloatLE(52),count:b.readFloatLE(804)}
 }
 show([],'beach')
 let r=show(['Tab'])
 assert.equal(r.mode,1);assert.equal(r.line(0),'SHELL-42');assert.equal(r.count,1)
 assert(r.line(4)&&r.line(7)&&r.line(21))
 show()
 assert.equal(show(['Digit3']).route,1)
 assert.equal(show([],'spot0').route,-1)
 assert.equal(show(['Tab']).mode,0)
 s.dispose()
 const saved=JSON.parse(fs.readFileSync(path.join(dir,'progress.json')))
 assert(new Map(saved).has('alienSim01.world.SHELL-42'))
 console.log('PASS journal, seed, history, gear, wildlife, routes, sights, save')
})().finally(()=>fs.rmSync(dir,{recursive:true,force:true}))
