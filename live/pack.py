from pathlib import Path
import sys,struct,shutil
items=['node.exe','audio.node','audio.cjs','coast.mp3','simulation.cjs','Notices.txt']+sorted(str(p).replace(chr(92),'/') for pat in ['shaders/*','Lighting/*.ktx'] for p in Path().glob(pat))
Path('files.h').write_text('static const wchar_t *resources[]={\n'+''.join('L"'+p+'",\n' for p in items)+'NULL};\n')
if 'pack' in sys.argv:
 with open('AlienSimulator_Voyage_0.4.exe','wb') as out:
  out.write(Path('host.exe').read_bytes())
  offset=out.tell()
  for name in items:
   with open(name,'rb') as f:
    out.write(struct.pack('<I',Path(name).stat().st_size))
    shutil.copyfileobj(f,out)
  out.write(struct.pack('<II',offset,0x56593230))
