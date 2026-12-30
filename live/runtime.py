"""Fetch the pinned Windows x64 Node runtime for packaging only."""
from pathlib import Path
import base64,hashlib,io,tarfile,urllib.request
target=Path('node.exe')
def verify(data):
 if hashlib.sha256(data).hexdigest()!='33b1bc1a8aca11fd5a4f2699e51019c63c0af30cf437701d07af69be7706771b':
  raise ValueError('Node binary mismatch')
if target.exists():
 verify(target.read_bytes())
else:
 url='https://registry.npmjs.org/node-win-x64/-/node-win-x64-22.14.0.tgz'
 with urllib.request.urlopen(url,timeout=120) as response:
  blob=response.read()
 if base64.b64encode(hashlib.sha512(blob).digest()).decode()!='aJVQDEh4+V+WjbIS/8y83kiqDZGqzhAekQaQMtf5o1nPXFNcQAA7yIRSMJOm3V019gGPkiRASfQUoLxs1bsIGg==':
  raise ValueError('Node package mismatch')
 with tarfile.open(fileobj=io.BytesIO(blob),mode='r:gz') as archive:
  data=archive.extractfile('package/bin/node.exe').read()
 verify(data)
 target.write_bytes(data)
