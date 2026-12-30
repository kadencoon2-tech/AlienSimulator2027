// Stereo scene layers. The coastal field recording is embedded.
// Noise bursts, resonators and low impacts respond to contact on the simulation clock.
const studio=(()=>{
 let ctx,bus,mix,noise,wind,sea,airGain,enabled=true,ready=false,dripAt=0
 let ocean,forest,road,electric,drive,wild,relic,breath,cavity,hush,engine,motor,resonance,coastPoint=[0,-9]
 let last=-10,coastAt=-10,songAt=1,side=1,flight=false,activeFoot=1
 const {sin,cos,abs,hypot,min,max,exp,random}=Math
 const clip01=v=>min(1,max(0,v))
 // World right is +X when the view faces +Z. WebAudio expects forward -Z.
 // Sources move in the listener frame to support 360 degree orbit on browsers
 // that expose either AudioParam positions or the older setPosition method.
 function unit(reference=4){
  let input=ctx.createGain(),cut=ctx.createBiquadFilter(),pan=ctx.createPanner()
  cut.type='lowpass';cut.frequency.value=12000;cut.Q.value=-3
  pan.panningModel='equalpower';pan.distanceModel='inverse'
  pan.refDistance=reference;pan.rolloffFactor=1.14;pan.maxDistance=140
  input.gain.value=0;input.connect(cut).connect(pan).connect(mix)
  return {input,cut,pan}
 }
 function smooth(param,v,seconds=.056){param.setTargetAtTime(v,ctx.currentTime,seconds)}
 // Line segment vs solid footprint. Ignore small decorative pieces, and
 // the collider containing an emitter. Cut both air and high frequencies.
 function screened(x,z,X,Z){
  if(typeof walls==='undefined')return false
  let dx=X-x,dz=Z-z,rx=1/(abs(dx)<.00001?.00001:dx),rz=1/(abs(dz)<.00001?.00001:dz)
  for(let n=0;n<walls.length;n++){
   const w=walls[n],u=w[0]-x,v=w[1]-z,a=w[2]*.5,b=w[3]*.5
   if(max(a,b)<.43||abs(X-w[0])<=a&&abs(Z-w[1])<=b)continue
   if(abs(u)>abs(dx)+a||abs(v)>abs(dz)+b)continue
   let lo=u*rx-a*abs(rx),hi=u*rx+a*abs(rx)
   if(max(.003,lo,v*rz-b*abs(rz))<min(.997,hi,v*rz+b*abs(rz)))return true
  }
  return false
 }
 function place(s,x,z,yaw,X,Z,height,level,muffled=false){
  let dx=X-x,dz=Z-z
  let blocked=level>0&&(muffled||!flight&&screened(x,z,X,Z))
  let u=dx*cos(yaw)-dz*sin(yaw),v=-dx*sin(yaw)-dz*cos(yaw)
  if(s.pan.positionX){
   smooth(s.pan.positionX,u);smooth(s.pan.positionZ,v);smooth(s.pan.positionY,height)
  }else s.pan.setPosition(u,height,v)
  smooth(s.cut.frequency,blocked?810:v>1?5300:14500,.12)
  smooth(s.input.gain,level*(blocked?.35:1),.115)
 }
 function filtered(input,f,q,amp,type='bandpass'){
  const src=ctx.createBufferSource(),band=ctx.createBiquadFilter(),g=ctx.createGain()
  src.buffer=noise;src.loop=true;band.type=type;band.frequency.value=f;band.Q.value=q;g.gain.value=amp
  src.connect(band).connect(g).connect(input);src.start(0,random()*2.8)
  return band
 }
 function hum(input,hz,level,type='sine'){
  let o=ctx.createOscillator(),g=ctx.createGain()
  o.type=type;o.frequency.value=hz;g.gain.value=level
  o.connect(g).connect(input);o.start()
  return o.frequency
 }
 function setupLayers(){
  mix=ctx.createGain();mix.connect(bus)
  // Two non-harmonic, progressively darkening echo paths. Feedback stays
  // below unity and the wet return can be changed without cutting the dry mix.
  cavity=ctx.createGain();cavity.gain.value=.05;cavity.connect(bus)
  for(const [l,r,d] of [[.041,-.57,.31],[.079,.69,.42]]){
   const delay=ctx.createDelay(.3),bounce=ctx.createGain(),pan=ctx.createStereoPanner(),damp=ctx.createBiquadFilter()
   delay.delayTime.value=l;pan.pan.value=r;damp.frequency.value=3300;damp.Q.value=-6;bounce.gain.value=d
   mix.connect(delay).connect(damp).connect(pan).connect(cavity)
   damp.connect(bounce).connect(delay)
  }
  ocean=unit(8);forest=unit(12);road=unit(10);electric=unit(2.8)
  drive=unit(3.5);wild=unit(9);relic=unit(5)
  filtered(forest.input,2260,.75,.17);filtered(forest.input,551,.52,.34)
  motor=hum(road.input,64,.093,'triangle')
  filtered(road.input,712,.76,.56);filtered(road.input,132,.72,1.19)
  hum(electric.input,120,.103);hum(electric.input,238.6,.034,'triangle')
  filtered(electric.input,3140,5,.17)
  engine=hum(drive.input,67,.126,'triangle');hum(drive.input,101.47,.042)
  filtered(drive.input,352,.6,.389)
  resonance=hum(relic.input,94,.145);hum(relic.input,95.34,.063)
  filtered(relic.input,935,7,.48)
  breath=ctx.createGain();breath.gain.value=0;breath.connect(mix)
  hush=filtered(breath,815,1.31,.74)
  filtered(breath,3100,1.17,.142)
 }
 const noop=()=>{}
 const clip=(name,loop)=>{let el=new Audio(MEDIA[name]);el.loop=loop;el.preload='auto';return el}
 function start(){
  if(ctx){if(ctx.state==='suspended')ctx.resume().catch(noop);return}
  try{
   const AC=require('./audio.cjs').AudioContext
   ctx=new AC(process.platform==='win32'?{latencyHint:'interactive'}:{sinkId:{type:'none'}})
   let limiter=ctx.createDynamicsCompressor()
   bus=ctx.createGain();bus.gain.value=enabled?.74:0;bus.connect(limiter).connect(ctx.destination)
   noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
   let data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   setupLayers()
   wind=ctx.createBufferSource();wind.buffer=noise;wind.loop=true
   let cut=ctx.createBiquadFilter();cut.frequency.value=560
   airGain=ctx.createGain();airGain.gain.value=.027;wind.connect(cut).connect(airGain).connect(mix);wind.start()
   ready=true
   const mp3=fs.readFileSync(path.join(__dirname,'coast.mp3'))
   ctx.decodeAudioData(mp3.buffer.slice(mp3.byteOffset,mp3.byteOffset+mp3.byteLength)).then(buffer=>{
    sea=ctx.createBufferSource();sea.buffer=buffer;sea.loop=true;sea.connect(ocean.input);sea.start()
    if(process.env.VOYAGE_AUDIO_TEST)console.error('Coast decoded',buffer.duration)
   }).catch(console.error)
  }catch(err){console.warn('Audio unavailable',err)}
 }
 function envelope(node,dur,volume,delay=0,pan=0,rise=.003){
  let g=ctx.createGain(),p=ctx.createStereoPanner(),at=ctx.currentTime+delay
  if(typeof pan==='number')p.pan.value=Math.max(-1,Math.min(1,pan));g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(volume,at+rise);g.gain.exponentialRampToValueAtTime(.00001,at+dur)
  if(typeof pan==='object')node.connect(g).connect(pan.input)
  else node.connect(g).connect(p).connect(mix)
  return at
 }
 function tone(f,len,v,delay=0,pan=0,mult=1,type='sine'){
  if(!ready)return
  let o=ctx.createOscillator(),s=envelope(o,len,v,delay,pan)
  o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*mult,s+len)
  o.start(s);o.stop(s+len)
 }
 function hiss(f,end,len,v,delay=0,pan=0,rise=.008){
  if(!ready)return
  let o=ctx.createBufferSource(),q=ctx.createBiquadFilter()
  q.type='bandpass';q.Q.value=.85;o.buffer=noise;o.connect(q)
  let s=envelope(q,len,v,delay,pan,rise)
  q.frequency.setValueAtTime(f,s);q.frequency.exponentialRampToValueAtTime(end,s+len)
  o.start(s,Math.random());o.stop(s+len)
 }
 function clang(v=1,p=0){
  let f=.88+Math.random()*.26
  hiss(3700,650,.24,.24*v,0,p)
  ;[458,792,1320,2050,3085].forEach((n,i)=>tone(f*n,.78-i*.1,.061*v/(1+i*.26),.002,p,.995))
  tone(157,.31,.105*v,0,p,.32)
 }
 function bells(){
  for(let i=0;i<3;i++)for(let [hz,amp] of [[158,.088],[314,.068],[371,.03],[475,.036],[817,.018],[1348,.012]])tone(hz,3.8,amp,i*1.38,.22,.999)
 }
 function creature(species){
  if(species===0){
   for(let i=1;i<=6;i++)tone(82*i,1.04,.092/(1+i*.46),.02,.22,1.38)
   tone(119,.77,.101,.44,.15,.69,'triangle');hiss(490,170,.64,.047,.42,.2)
  }else if(species===1){
   for(let k=0;k<8;k++)tone(343+20*Math.sin(k),.16,.048,.078*k,.22,.86,'triangle')
  }else if(species===2){
   for(let k=0;k<3;k++){tone(665-42*k,.117,.05,.19*k,.16,.39);hiss(940,350,.16,.069,.19*k,.08)}
  }else{
   for(let k=0;k<2;k++){tone(195,.189,.066,.24*k,-.18,1.95,'triangle');hiss(840,480,.2,.104,.22*k,-.21)}
  }
 }
 function purr(){
  for(let k=0;k<43;k++){
   let breath=.61+.36*Math.sin(k*.257)
   tone(93+breath*8,.088,.032*breath,.046*k,.26,.77)
   hiss(358,135,.089,.041*breath,.046*k,.25,.017)
  }
 }
 function chirp(){
  for(let [n,m,d,w] of [[2230,1.33,.01,.14],[2990,.76,.103,.19],[2150,1.68,.35,.12],[3160,.71,.432,.17]])tone(n,w,.022,d,-.42,m)
  for(let k=0;k<3;k++)hiss(2100,390,.27,.045,k*.09,-.38)
 }
 function shore(x,z){
  let X=0,Z=-9,near=Infinity
  if(typeof coastRows!=='undefined')for(let i=0;i<coastRows.length;i+=2){
   const row=coastRows[i],dz=row.z-z
   const u=i===0||i===coastRows.length-1?min(row.right,max(x,row.left)):abs(x-row.left)<abs(x-row.right)?row.left:row.right
   let dd=(u-x)**2+dz*dz
   if(dd<near){near=dd;X=u;Z=row.z}
  }
  return [X,Z]
 }
 // Persistent emitters update at 30 Hz. Their AudioParams interpolate at
 // sample rate. Bird and insect calls use the same occluded forest emitter.
 function update(x,z,storm,opt={}){
  if(!ready)return
  const tm=ctx.currentTime
  if(tm-last<1/30)return
  last=tm
  const {yaw=0,time=tm,speed=0,cave=z>120,night=0,indoors=abs(x)<3&&abs(z)<3,street=60,streetLamp=null,boost=0,crash=null}=opt
  flight=!!opt.flight
  const outside=cave?0:flight?.47:1,nearRoad=exp(-max(0,street)*.084)
  const elevation=flight?-8:0
  // Match the visual rib expansion. Airflow peaks on each moving stroke,
  // and quiets to nearly zero during the pause at maximum chest volume.
  let phase=time*1.795,flow=phase-.34*cos(phase),full=.5+.5*sin(flow)
  let inhale=cos(flow)>0,rate=clip01(speed/7.)
  smooth(hush.frequency,inhale?1120+250*full:615+146*full)
  smooth(breath.gain,(flight?.005:.038+.049*rate)*(.04+.96*abs(cos(flow)))*(inhale?.77:1),.063)
  smooth(cavity.gain,cave?.272:indoors?.155:flight?.015:.037+.052*nearRoad,.18)
  if(tm>=coastAt){coastPoint=shore(x,z);coastAt=tm+.24}
  place(ocean,x,z,yaw,...coastPoint,elevation-1,.84*outside,indoors)
  smooth(airGain.gain,cave?.009:indoors?.017:.036+.068*storm+.01*sin(time*.73)+.052*rate*+flight,.29)
  let treeline=clip01((z+4)*.075),fern=outside*(.31+.69*treeline)
  place(forest,x,z,yaw,-5.8,17,5+elevation,fern*(.167+.145*storm+.052*sin(time*.76)),indoors)
  place(wild,x,z,yaw,6.5,12,3.4+elevation,outside*(1.-.89*storm),indoors)
  if(!cave&&tm>songAt){
   songAt=tm+1.6+random()*(night>.5?1.32:5.2)
   if(night>.5){
    let f=3210+random()*440
    for(let j=0;j<5;j++)tone(f,.083,.0094,j*.094,wild,1.039,'triangle')
   }else{
    let f=1790+random()*495
    tone(f,.272,.021,0,wild,1.42)
    tone(f*1.217,.167,.019,.11,wild,.75)
    tone(f*.81,.183,.014,.32,wild,1.32)
   }
  }
  if(cave&&tm>dripAt){
   dripAt=tm+2.8+random()*4.6
   let p=random()*1.8-.9
   tone(776,.27,.013,0,p,2.2);tone(764,.59,.005,.2,p*.8,1.7)
  }
  const [lx,lz]=streetLamp||[0,20],urban=nearRoad*outside
  let pass=sin(.328*time),fall=exp(-5*pass*pass)
  smooth(motor,51+29*fall-8*pass,.19)
  place(road,x,z,yaw,lx+pass*21,lz+7,elevation-1,urban*(.083+.145*fall)*(1-.59*night),indoors)
  place(electric,x,z,yaw,lx,lz,3.1+elevation,urban*(.079+.229*night)*(.89+.11*sin(14*time)),indoors)
  smooth(engine,62+rate*28+clip01(Number(boost)||0)*14,.13)
  place(drive,x,z,yaw,x,z-.4,1.3,flight?.321+.127*rate:0)
  smooth(resonance,94+1.74*sin(time*.92))
  if(crash)place(relic,x,z,yaw,crash[0],crash[1],elevation,exteriorLevel(outside,time),indoors)
 }
 function exteriorLevel(outside,time){return outside*(.239+.081*sin(time*1.63))}
 function step(spot,run){
  activeFoot=spot;side=-side
  let k=typeof run==='boolean'?(run?1:.74):.48+.58*clip01((Number(run)||0)/6.3)
  const pan=side*.17,f=.93+random()*.14
  if(spot===0){
   tone(134*f,.21,.074*k,0,pan,.44);hiss(1050,290,.17,.094*k,0,pan)
   tone(283*f,.143,.026*k,.023,pan,.78)
  }else if(spot===1){
   hiss(2790*f,573,.32,.128*k,0,pan,.017);hiss(5100,1820,.24,.034*k,.048,pan,.042)
  }else if(spot===3){
   tone(184*f,.107,.064*k,0,pan,.59);hiss(2050*f,573,.14,.107*k,0,pan)
   hiss(3400*f,1250,.112,.047*k,.067,pan)
  }else{
   hiss(1640*f,490,.29,.12*k,0,pan)
   if(spot!==4)hiss(4200*f,1890,.354,.063*k,.044,-pan,.069)
  }
  tone(98*f,.18,.061*k,0,pan,.57);hiss(4400*f,2200,.15,.029*k,.038,pan)
 }
 function land(power=1){
  let k=.36+.64*clip01(Number(power)||0)
  tone(105,.357,.127*k,0,0,.337);hiss(457,118,.28,.159*k,0,0,.015)
  hiss(activeFoot===0?922:activeFoot===3?2480:3180,530,.34,.104*k,.037,.18,.014)
 }
 // Two independent, lazily started field emitters. Vary the pitch under
 // load without retriggering their attacks on every simulation tick.
 const fields=[null,null]
 function fieldVoice(channel,mode,power=0,load=0,level=0,pan=0,t=0){
  if(!ready)return
  let voice=fields[channel],tick=ctx.currentTime
  if(!enabled)mode=''
  if(voice&&voice.mode!==mode){
   smooth(voice.volume.gain,0,.027)
   const tail=voice
   const unplug=()=>{tail.stereo.disconnect();tail.volume.disconnect();for(const src of tail.sources)src.disconnect()}
   tail.sources[0].onended=unplug
   for(const src of tail.sources)src.stop(tick+.2)
   fields[channel]=voice=null
  }
  if(!mode)return
  const laser=mode==='laser',gravity=channel===1
  if(!voice){
   const volume=ctx.createGain(),stereo=ctx.createStereoPanner(),sources=[]
   volume.gain.value=0;stereo.pan.value=pan
   volume.connect(stereo).connect(mix)
   const source=(type,amp)=>{
    const node=type?ctx.createOscillator():ctx.createBufferSource(),atten=ctx.createGain()
    if(type){node.type=type;node.frequency.value=60}
    else {node.buffer=noise;node.loop=true}
    atten.gain.value=amp
    node.connect(atten)
    sources.push(node)
    node.start()
    return {node,atten}
   }
   const low=source('sine',.087),beat=source('sine',.054),edge=source('triangle',laser?.035:.019)
   const texture=source(null,laser?.121:.072),band=ctx.createBiquadFilter()
   band.type='bandpass';band.frequency.value=520;band.Q.value=laser?2.3:1.3
   texture.atten.connect(band).connect(volume)
   for(let layer of [low,beat,edge])layer.atten.connect(volume)
   fields[channel]=voice={volume,stereo,sources,low:low.node.frequency,beat:beat.node.frequency,
    edge:edge.node.frequency,filter:band.frequency,mode,last:tick-1}
  }
  if(tick-voice.last<.028)return
  voice.last=tick
  const strain=sin(t*(11+load*9)),spin=sin(t*(gravity?2.3:laser?29:5.5))
  const hz=gravity?54+spin*6:laser?74+power*51+5*spin:81-23*load+31*power+2.7*strain
  smooth(voice.low,hz,.097)
  smooth(voice.beat,hz+(gravity?1.6:laser?8:3+load*4),.09)
  smooth(voice.edge,hz*(gravity?2.19:laser?5.12:3.15)+spin*4,.053)
  smooth(voice.filter,(laser?1830:gravity?390:659)*(1+.43*power+.12*spin+.16*load*strain),.041)
  smooth(voice.volume.gain,level*(.63+.32*power+.08*spin+.18*load),.046)
  smooth(voice.stereo.pan,pan,.048)
 }
 return {start,update,step,land,hiss,tone,creature,bells,chirp,purr,clang,fieldVoice,
  mute(){enabled=!enabled;if(ready)bus.gain.setTargetAtTime(enabled?.74:0,ctx.currentTime,.04)},
  get effectPort(){return ready?{ctx,mix,noise}:null},
  get enabled(){return enabled},
  close(){ctx?.close().catch(noop)},
  pause(v){if(ready)(v?ctx.suspend():ctx.resume()).catch(noop)}
 }
})()
let soundscape=fallback
if((process.platform==='win32'||process.env.VOYAGE_AUDIO_TEST)&&!process.env.VOYAGE_BASIC_AUDIO){
 try{studio.start();if(studio.effectPort)soundscape=studio}catch(e){console.error(e)}
}
