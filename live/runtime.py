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

# Pinned native Web Audio backend. No runtime downloads.
addon=Path('audio.node')
if not addon.exists():
 url='https://registry.npmjs.org/node-web-audio-api/-/node-web-audio-api-1.0.7.tgz'
 with urllib.request.urlopen(url,timeout=120) as response:
  blob=response.read()
 if base64.b64encode(hashlib.sha512(blob).digest()).decode()!='J1Po8THiPdh8ZOc6p8qrZau+DRK2HJkSyjGpaPGdbB5T+lugl2OmzSzc56nmESkWSEww9J30AjeAOdm94E5TBA==':
  raise ValueError('Audio package mismatch')
 with tarfile.open(fileobj=io.BytesIO(blob),mode='r:gz') as archive:
  addon.write_bytes(archive.extractfile('package/node-web-audio-api.win32-x64-msvc.node').read())
if hashlib.sha256(addon.read_bytes()).hexdigest()!='8aec998459c408d5cd4639cf0321ed400da7ac6be12be85ae4c376f0fcc03829':
 raise ValueError('Audio runtime mismatch')
