// Binary simulation host. Node provides WebAssembly for the existing Rapier world.
const fs=require('fs'),path=require('path')
console.log=console.warn=console.error.bind(console)
const saveDir=process.env.VOYAGE_DATA
const data=new Map()
if(process.env.VOYAGE_SEED)globalThis.location={hash:'#'+process.env.VOYAGE_SEED}
if(saveDir){
 fs.mkdirSync(saveDir,{recursive:true})
 try{for(const [k,v] of JSON.parse(fs.readFileSync(path.join(saveDir,'progress.json'))))data.set(k,v)}catch{}
}
function persist(){
 if(!saveDir)return
 const f=path.join(saveDir,'progress.json')
 try{fs.writeFileSync(f+'.tmp',JSON.stringify([...data]));fs.renameSync(f+'.tmp',f)}catch(e){console.error(e.message)}
}
const storage={getItem:k=>data.get(k),setItem(k,v){if(data.get(k)!==v){data.set(k,v);persist()}},removeItem(k){data.delete(k);persist()}}
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
const uint=a=>bytes(Uint32Array.from(a)), floats=a=>bytes(Float32Array.from(a))
const text=(s,size=120)=>{const b=Buffer.alloc(size);b.write(String(s||'').replace(/<[^>]+>/g,' ').replace(/[^ -~]/g,' ').replace(/ +/g,' ').trim(),0,size-1);return b}
function game(localStorage){
 const nodes=new Map(),handlers={},DEFAULT_SEED='ORBIT-51'
 let innerWidth=1280,innerHeight=720
 const window={addEventListener:(k,fn)=>{handlers[k]=fn}}
 const document={getElementById(k){if(!nodes.has(k))nodes.set(k,{style:{setProperty(n,v){this[n]=v}},dataset:{},classList:{add(){},remove(){},toggle(){}},setAttribute(n,v){this[n]=v}});return nodes.get(k)},body:{classList:{toggle(){}}}}
 const cues=[]
 function cue(f,end,d,v,noise,pan=0,lag=0){
  if(cues.length<8*7&&[f,end,d,v,pan,lag].every(Number.isFinite))cues.push(f,end,d,v,noise,pan,lag)
 }
 const navigator={},canvas={},requestAnimationFrame=()=>{},fallback=new Proxy({
  enabled:true,
  tone(f,d,v,lag=0,pan=0,mult=1){cue(f,f*mult,d,v,0,pan,lag)},
  hiss(f,end,d,v,lag=0,pan=0){cue(f,end,d,v,1,pan,lag)},
  clang(v=1){cue(734,310,.3,.09*v,0)},
  step(){cue(125,48,.15,.09,0)},
  chirp(){cue(940,1760,.18,.05,0)}
 },{get:(o,k)=>o[k]??(()=>{})})
 document.exitPointerLock=()=>{}
 canvas.requestPointerLock=()=>{document.pointerLockElement=canvas}
 document.pointerLockElement=canvas
 let params
 const renderer={highAvailable:true,draw(...args){params=args}}
 /*EMBED*/
 const base=world.length
 const mesh=indexedShapes(meshes())
 const key=(code,h)=>handlers[h?'keydown':'keyup']({code,preventDefault(){}})
 const tap=code=>{key(code,true);key(code,false)}
 const rows=new Float32Array(65536*20)
 function pack(lo,hi,start){
  let j=start*20
  for(let i=lo;i<hi;i++){
   let r=world[i],c=r[6]
   if(j>=rows.length)throw Error('Scene exceeds stream capacity')
   for(let k=0;k<6;k++)rows[j++]=r[k]
   rows[j++]=(c>>16)&255;rows[j++]=(c>>8)&255;rows[j++]=c&255;rows[j++]=r[10]
   rows.set(basisFor(r),j);j+=9;rows[j++]=r[9]
  }
  return j/20
 }
 let inputHistory=0,oldZone=-2,staticCount=0
 function render(){
  world.length=base;drawScene();display()
  const opt=params.at(-1),zone=opt.zone,zoneId=zone?zone.start:-1
  const refresh=oldZone!==zoneId
  oldZone=zoneId
  if(refresh)staticCount=pack(zone?zone.start:0,zone?zone.end:surfaceEnd,0)
  const end=pack(base,world.length,staticCount)
  const firstPerson=staticCount+params[9]-base
  alien.updateMesh(true)
  const lights=opt.lights.slice(0,8*24)
  const vy=!el('vyra').hidden&&pg.vyra
  const hudOn=!hud.ui.hidden
  const lines=[vy?'VYRA   /   '+vy.phase.toUpperCase()+'   x'+vy.chain:hud.tag.textContent,
    vy?(el('vState').textContent||''):hud.objective.textContent,
    hud.flash.textContent||(!hud.speech.hidden?hud.line.textContent:''),
    vy?'CLICK   CAST / CATCH     RIGHT   INSPECT     F   HOLSTER':hud.action.innerHTML,
    aboard()?'WASD   FLIGHT    SPACE / CTRL   ALTITUDE    V   CAMERA    X   LAND':hud.tip.textContent]
  if(!hud.route.hidden&&!pg.activeZone()&&hudOn){
   const angle=parseFloat(String(hud.arrow.style.transform).slice(7))
   if(Number.isFinite(angle))lines[3]+='   /   '+(Math.abs(Math.sin(angle))<.14?(Math.cos(angle)>0?'AHEAD':'BEHIND'):Math.sin(angle)>0?'RIGHT':'LEFT')+'   '+hud.metres.textContent
  }
  if(!hud.vitals.hidden)lines[0]+='   '+hud.hp.textContent+'   '+hud.coin.textContent
  if(panel==='journal')lines.splice(0,5,seedName+'  /  '+el('rank').textContent,el('statTitle').textContent+'    '+el('xpText').textContent,el('routeNote').textContent,'1  STORY     2  MOSSBELL     3  EMBER     4  TIDEGLASS     5  SURVEY','Q / W / E   TRAIN STRIKE / SUIT / ARMOR      TAB   CLOSE')
  if(panel==='note')lines.splice(0,5,'VALE    /    THE THIRD BELL','The guard awaits you on the pine road.','Follow the blue banners into the woods.','E   Fold the letter','')
  const header=uint([0x34594f56,staticCount,end,refresh?1:0,mesh.animated.length,lights.length/8,hudOn?(vy?2:hud.cross.hidden?0:1):0,firstPerson])
  const map=[x,z,a,hp/maxHP(),panel==='journal'?1:panel?2:0,track,vy?vy.charge:0,vy?vy.chain:0,...gates.slice(0,3).flatMap(g=>[g.x,g.z]),0,-5,-49,2.45,14,1.8]
  // Fixed-width display data. Authoritative inventory and routes stay in the simulation.
  const value=id=>el(id).textContent||''
  const progress=id=>parseFloat(el(id).style.width)||0
  const unlocked=[0,1,2,3].map(i=>known(i)?1:0)
  const history=panel==='journal'?[...data.keys()].filter(k=>k.startsWith('alienSim01.world.')).map(k=>canonicalSeed(k.slice(17))).filter(Boolean).sort():[]
  const detail=[seedName,value('points'),value('recent'),value('sightings'),
   ...gear.map((v,i)=>(v?grades[v]+' '+slots[i]:[level?'Tuned emitter':'Pulse emitter','Dermal layer','Wrist shield'][i])+'   /   +'+bonus(i)+[' strike',' HP',' armor'][i]),
   ...survey.map((s,i)=>known(i)?s[2]+' / '+s[4]:['West beach','Cottage trail','East beach','Beyond the pines'][i]),
   value('vName'),value('vNote'),value('vTag'),el('duel').hidden?'':value('enemyName'),
   el('finding').hidden?'':value('foundName'),value('foundDesc'),value('foundXP'),value('lootToast'),
   hud.speech.hidden?'':hud.talker.textContent,skies[look]+' / '+mist[fogMode]+' fog',
   ...Array.from({length:8},(_,i)=>history[(inputHistory+i)%history.length]||'')]
  const gauges=[xp%100,...unlocked,progress('enemyBar'),el('progress').hidden?0:progress('progressLine'),
   100-(+el('vProgress').style.strokeDashoffset||0),vy&&!el('vCue').hidden?1:0,
   vy&&!el('vAim').hidden?parseFloat(el('vAim').style.left):-1,parseFloat(el('vAim').style.top)||0,
   history.length,...perks,points()]
  const out=[header,floats(map),floats([...params.slice(0,7),opt.night,opt.fogScale,params[7]?1:0,opt.motion?1:0,params[8]]),...lines.map(s=>text(hudOn||panel?s:'')),floats(gauges),...detail.map(v=>text(v)),floats(lights),uint([cues.length/7]),floats(cues)]
  cues.length=0
  for(const {loc,stream} of mesh.animated)out.push(uint([loc.start,stream.byteLength]),bytes(stream))
  out.push(bytes(rows.subarray(refresh?0:staticCount*20,end*20)))
  return Buffer.concat(out)
 }
 return pg.loading.then(()=>{
  if(!pg.ready)throw Error('Physics initialization failed')
  if(fx===fallback)pg.vyra.onCue=(kind,chain,pan)=>{
   const f=({throw:425,catch:820,perfect:1030,nova:126,fling:460,lock:610,equip:340,recall:295})[kind]
   if(f)cue(f,f*(kind==='throw'?.24:1.6+chain*.16),.32,.13,0,pan)
  }
  tap('Enter')
  const boot=Buffer.concat([uint([0x31594f56,mesh.vertices.length/6,mesh.index.length,mesh.parts.length,0]),floats([0,0,0,0,0]),bytes(mesh.vertices),bytes(mesh.index),uint(mesh.parts.flatMap(p=>[p.offset/4,p.count]))])
  let prev=new Set(),lastPad=0,selected=1


  function tick(input){
   innerWidth=canvas.clientWidth=input.w;innerHeight=canvas.clientHeight=input.h
   const curr=new Set(input.keys)
   inputHistory=Math.max(0,input.history|0)
   if(input.action==='quick')pg.quick()
   if(input.action==='beach')pg.travel(false)
   if(panel==='journal'&&['spot0','spot1'].includes(input.action))el(input.action).onclick()
   if(input.action==='story'&&!panel)pg.travel(false)
   if(input.mute!=null&&fx===studio&&!!input.mute===fx.enabled)fx.mute()
   const [buttons,lx,ly,rx,ry,lt,rt]=input.pad||[0,0,0,0,0,0,0]
   const edge=buttons&~lastPad;lastPad=buttons
   function bind(mask,code){if(buttons&mask)curr.add(code)}
   bind(32,'Tab')
   if(panel){
    if(panel==='journal'){
     if(edge&8192)curr.add('Tab')
     if(edge&1)curr.add('Digit1')
     if(edge&2)curr.add('Digit2')
     if(edge&4)curr.add('Digit3')
     if(edge&8)curr.add('Digit4')
     if(edge&4096)curr.add('Digit5')
     bind(256,'KeyQ');bind(512,'KeyW');bind(16384,'KeyE')
    }else bind(4096,'KeyE')
   }else{
    bind(4096,'KeyE');bind(8192,'KeyX');bind(16384,'KeyF');bind(32768,'KeyV')
    bind(64,'ShiftLeft');bind(128,'KeyY');bind(512,'Space');bind(256,'ControlLeft')
    if(edge&4)selected=selected===1?5:selected-1
    if(edge&8)selected=selected===5?1:selected+1
    if(edge&12)curr.add('Digit'+selected)
    if(buttons&3)input.wheel=(buttons&1?-1:1)*input.dt*420
    if(rt>36)curr.add('Mouse0')
    if(lt>36)curr.add('Mouse2')
   }
   const axis=v=>Math.sign(v)*Math.max(0,Math.abs(v)/32768-.18)/.82
   padS=axis(lx);padF=axis(ly)
   input.dx+=axis(rx)*input.dt*1130;input.dy-=axis(ry)*input.dt*850
   for(const code of prev)if(!curr.has(code))code.startsWith('Mouse')?handlers.mouseup({button:+code.at(-1)}):key(code,false)
   handlers.mousemove({target:canvas,movementX:input.dx,movementY:input.dy})
   for(const code of curr)if(!prev.has(code)){
    if(code==='F6'||code==='F7'){
     try{
      if(!saveDir||cave||panel||engaged||expedition.scan||stage===1)throw Error('Return to the street')
      if(code==='F6'){
       save()
       const record={format:'Mariner-04',seed:seedName,player:JSON.parse(localStorage.getItem(keySave)),district:JSON.parse(pg.sim.encode())}
       fs.writeFileSync(path.join(saveDir,'Mariner-'+seedName+'.json'),JSON.stringify(record))
       flash('EXPORTED    /    '+seedName,2)
      }else{
       const file=path.join(saveDir,'import.json')
       if(fs.statSync(file).size>16777216)throw Error('Invalid file')
       fieldKit.adopt(JSON.parse(fs.readFileSync(file,'utf8')))
      }
     }catch{flash('CHECK SAVE FILE AND MATCHING ISLAND',3)}
     continue
    }
    if(panel==='journal'&&/^Digit[1-5]$/.test(code)){
     const n=+code.at(-1);el(n===5?'speciesCount':'dest'+(n-1)).onclick();continue
    }
    if(panel==='journal'&&['KeyQ','KeyW','KeyE'].includes(code)){
     const item=el('learn'+'QWE'.indexOf(code.at(-1)));if(!item.disabled)item.onclick();continue
    }
    if(code.startsWith('Mouse')){if(!panel)canvas.onmousedown({button:+code.at(-1)})}
    else key(code,true)
   }
   if(input.wheel&&!panel)handlers.wheel({deltaY:input.wheel,preventDefault(){}})
   prev=curr
   if(!paused)advanceFrame(Math.min(.1,input.dt))
   if(!paused)fx.update(x,z,max(rain,storm),{yaw:portraitRig.on?a+portraitRig.theta+PI:a,time:t,speed,cave:!!cave,night:moon,flight:aboard(),boost:run,indoors:abs(x)<3&&abs(z)<3,street:streetDistance(x,z),streetLamp:nearestLamp(x,z),crash:[14,1.8]})
   return render()
  }
  return {boot,tick,pause:v=>fx.pause(v),state:()=>({audio:!!studio.effectPort,x,z,flight:aboard(),vyra:pg.vyra.phase,bodies:pg.sim.bodies.size,stat:pg.sim.stat,third}),dispose:()=>{studio.close();save();pg.sim.save();pg.sim.dispose()}}
 })
}
module.exports=()=>game(storage)
if(require.main===module)game(storage).then(async sim=>{
 process.stdout.write(sim.boot)
 const rl=require('readline').createInterface({input:process.stdin,terminal:false})
 for await(const line of rl){
  if(line==='pause'||line==='resume'){sim.pause(line==='pause');continue}
  const output=sim.tick(JSON.parse(line))
  if(!process.stdout.write(output))await require('events').once(process.stdout,'drain')
 }
 sim.dispose()
}).catch(e=>{console.error(e);process.exitCode=1})
