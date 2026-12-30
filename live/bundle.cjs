// Assemble the actual game sources without HTML, WebGL, or embedded photographs.
const fs=require('fs'),read=p=>fs.readFileSync('../game/'+p,'utf8')
const source=read('Alien_Simulator_0.5.html')
function between(a,b){
 const i=source.indexOf(a),j=source.lastIndexOf(b)
 if(i<0||j<=i)throw Error(a)
 return source.slice(i,j)
}
const pre=between('function canonicalSeed(s){','function decodeHDR(bytes){')
const sim=between('const alien=(()=>{','\n})();</script>')
const adapted=sim.replace('a,b-.21,portrait?1.04:1.49','a,b*.52-.235,portrait?1.04:1.49')
const rapier=read('vendor/rapier.cjs').split('//# sourceMappingURL=')[0]
const shell=fs.readFileSync('bridge.cjs','utf8')
const output=shell.replace('/*EMBED*/',()=>[
 'const RAPIER={};((exports)=>{'+rapier+'})(RAPIER)',
 pre,fs.readFileSync('mix.js','utf8'),read('indexer.js'),read('vyraArt.js'),adapted].join('\n;\n'))
if(/data:image\/jpeg|family\.jpg|<html/i.test(output))throw Error('Unexpected media')
fs.writeFileSync('simulation.cjs',output)
