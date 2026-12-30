"""Exercise the real stream framing without direct access to the game module."""
from subprocess import Popen,PIPE
from tempfile import TemporaryDirectory
import json,struct,os,pathlib
with TemporaryDirectory() as tmp:
 p=Popen(['node','simulation.cjs'],stdin=PIPE,stdout=PIPE,env=dict(os.environ,VOYAGE_DATA=tmp))
 def read(n):
  data=p.stdout.read(n)
  assert len(data)==n
  return data
 magic,vertices,indices,parts,_=struct.unpack('<5I',read(20))
 assert magic==0x31594f56
 read(20+vertices*24+indices*4+parts*8)
 def frame(*keys):
  p.stdin.write((json.dumps(dict(w=1280,h=720,dt=.033,dx=0,dy=0,wheel=0,keys=keys))+'\n').encode())
  p.stdin.flush()
  magic,base,total,refresh,poses,lights,ui,fp=struct.unpack('<8I',read(32))
  assert magic==0x34594f56 and total>=fp>=base and poses
  read(80);read(48);labels=read(600);read(64+29*120);read(lights*32)
  read(28*struct.unpack('<I',read(4))[0])
  for i in range(poses):
   off,size=struct.unpack('<II',read(8))
   assert off+size<=vertices*24
   read(size)
  read(80*(total if refresh else total-base))
  return labels
 frame()
 assert b'VYRA' in frame('KeyF')
 frame('Mouse0')
 assert b'OUT' in frame()
 frame('Digit1')
 assert b'EXPORTED' in frame('F6')
 root=pathlib.Path(tmp)
 (root/'import.json').write_bytes(next(root.glob('Mariner*.json')).read_bytes())
 assert b'RESTORED' in frame('F7')
 frame('Tab');frame();frame('Tab');frame('KeyX')
 p.stdin.close()
 assert p.wait(timeout=8)==0 and (root/'progress.json').stat().st_size
 print('PASS pipe, VYRA, file export/import, journal, persistent shutdown')
