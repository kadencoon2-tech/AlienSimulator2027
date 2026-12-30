# Alien Simulator 2027

[Voyage Native 0.1](native/README.md) is the standalone C and OpenGL rendering project. Build it from the native folder with Zig 0.13.0. The ORBIT-51 scene is included. The renderer is MIT licensed. The game models and scene are excluded from that license.

The native viewer lets you explore the neighborhood with a free camera and inspect the alien. The playable Electron game remains a separate build. Its 0.6 development notes below require the full game checkout and do not apply to the native viewer.

---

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

The 0.6 game content is separate from the MIT renderer. Third-party notices travel with the full game checkout.

The couch import uses Blender 4.3. Run blender -b --factory-startup -P game/Couch/bake.py and check game/Couch/bounds.json against homes.js when changing the model. The rear shell travels with the removable hatch. The four feet belong to the frame. The remaining interactions use simplified rigid bodies.
