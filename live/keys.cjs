const assert=require('assert')
;(async()=>{
 const sim=await require('./simulation.cjs')()
 const tick=(...keys)=>sim.tick({keys,w:1920,h:1080,dt:1/60,dx:1,dy:0,wheel:0})
 for(const k of ['Tab','Digit3','Tab','KeyY','KeyY','KeyF','Mouse2','Mouse0','KeyF','Digit2','Digit3','Digit4','Digit5','Digit1','KeyV','KeyX','Space','KeyV','KeyX','Home','KeyE','End','Digit0','Digit7','Tab','Tab','Digit8','KeyG','KeyL','KeyN','KeyK','KeyB','F2','F2','KeyJ','KeyJ','Digit6','Digit6','Period','Digit6']){
  try{tick(k);tick()}catch(e){console.error(k);throw e}
 }
 const z=sim.state().z
 for(let i=0;i<25;i++)tick('KeyW')
 assert(Math.abs(z-sim.state().z)>.05)
 sim.dispose();console.log('PASS key replay, journal, flight, couch, tools and walking')
})().catch(e=>{console.error(e.stack.slice(0,600));process.exitCode=1})
