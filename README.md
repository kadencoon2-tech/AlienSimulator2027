# Alien Simulator 0.6 • Voyage

Desktop build from the Mouse Look branch with the revised 18-piece couch, four wooden feet, enlarged rear shell, three upholstery shaders and rear suction. See PLAY.txt for controls. The old game/README.md and earlier test records describe the inherited releases.

## Windows x64 build

Run from the repository root with Node 22+ and Python 3. Download electron-v45.8.2-win32-x64.zip from https://github.com/electron/electron/releases/tag/v45.8.2 and keep it outside the repository. The packager checks its pinned SHA-256.

    node engine/test.cjs
    node game/build.cjs
    node game/Tests/suite.cjs
    python package.py ../electron-v45.8.2-win32-x64.zip ../Portable

Keep the legacy intermediate name game/Alien_Simulator_0.5.html for the tests. package.py copies it as resources/app/Game.html. The desktop host uses a sandboxed Electron window with Node disabled for the game, local files, no external browser launch, and fullscreen switching via F11 or Alt+Enter. This is a portable folder. Distribute every file including licenses. Windows signing, target GPU frame rates and Steamworks integration remain unverified.

## Source boundaries

Keep this full repository private. Only engine/ is offered under MIT. Game models, audio, logos and other game content are excluded from that grant. Third-party licenses remain in game/NOTICE.txt and game/vendor. The engine folder is authoritative during builds. The game directory also has compatibility copies for standalone experiments. Run node sync.cjs after changing renderer files to update them for legacy tests.

The couch import uses Blender 4.3. Run blender -b --factory-startup -P game/Couch/bake.py and check game/Couch/bounds.json against homes.js when changing the model. The rear shell travels with the removable hatch. The four feet belong to the frame. The remaining interactions use simplified rigid bodies.
