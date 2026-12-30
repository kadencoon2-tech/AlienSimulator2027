# Alien Simulator 2027

[Voyage 0.4](live/README.md) runs Alien Simulator's live game simulation in a Windows x64 fullscreen host. Start in the live folder. Run build.bat with Zig 0.13.0 and Python 3.11+ to package a single executable. The first build retrieves the pinned Node and desktop audio runtimes. The packaged game runs offline.

The native renderer and shaders are MIT licensed. The game assets and game logic remain separate. See [notices](live/Notices.txt) for dependencies.

[Voyage 0.1](native/README.md) remains available as a static viewer. The original Electron 0.6 checkout is separate. The live build does not need that checkout unless you regenerate the simulation from the original source modules.
