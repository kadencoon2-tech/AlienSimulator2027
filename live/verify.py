from pathlib import Path
import struct,hashlib
from pack import items
p=Path('AlienSimulator_Voyage_0.2.exe')
with p.open('rb') as f:
 assert f.read(2)==b'MZ'
 f.seek(60);f.seek(struct.unpack('<I',f.read(4))[0])
 assert f.read(6)==b'PE\0\0d\x86'
 f.seek(-8,2)
 offset,tag=struct.unpack('<II',f.read(8))
 assert tag==0x56593230 and offset==Path('host.exe').stat().st_size
 f.seek(0)
 assert f.read(offset)==Path('host.exe').read_bytes()
 for name in items:
  n=struct.unpack('<I',f.read(4))[0]
  assert f.read(n)==Path(name).read_bytes(),name
 assert f.tell()==p.stat().st_size-8
print('Windows x64 host and',len(items),'payloads verified.',hashlib.sha256(p.read_bytes()).hexdigest())
