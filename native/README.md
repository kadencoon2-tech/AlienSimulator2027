# Voyage Native 0.1

A Windows x64 renderer for Alien Simulator. Extract the entire portable folder and launch Voyage.exe. It opens fullscreen and loads Orbit.voy and shaders from beside the executable. A current OpenGL 3.3 desktop driver is required. The executable is unsigned. For a Steam shortcut, use Add a Non-Steam Game and browse to Voyage.exe.

## Explore ORBIT-51

| Input | Action |
|---|---|
| 1 | Return to the street behind the alien |
| 2 | Orbit the alien with the mouse and zoom with the wheel |
| 3 | Aerial view over the UFO |
| 4 | Eye-height view |
| F | Leave orbit at the current camera position |
| Mouse, WASD | Look and fly horizontally in free camera mode |
| Q / E, Shift | Descend / ascend, move faster |
| F11 or Alt+Enter | Switch fullscreen and windowed modes |
| Esc | Quit |

This is a graphics viewer. The world is a snapshot of the 0.6 simulation. The shader animates skin, water and foliage. Objects stay in their captured poses. Camera movement has no collisions. Gameplay, sound, destruction, creature AI and save files still belong to the 0.6 game.

## Build and test

Use Zig 0.13.0 on PATH and run build.bat in this directory. Zig invokes a C compiler and links Windows system libraries. No third-party graphics engine, browser, JavaScript runtime or package install is used at play time. Keep the included scene and shader files beside the new executable.

On Linux with Mesa, OpenGL development headers, EGL, GCC and Python with Pillow, run these commands from this directory. The probe writes three reference frames to /tmp, exercises the same renderer offscreen and checks resizing and animation. It does not exercise Win32.

    gcc -O2 -fPIC -shared probe.c -o probe.so -lGL -lm
    python3 probe.py

## Pipeline

The platform host creates a WGL context and handles the camera. voyage.c validates the scene header and indices, uploads shared meshes once and groups visible instances for indexed GPU draws. A 2048-square sun depth pass feeds a 3x3 comparison filter. The main pass uses a GGX microfacet model with Schlick Fresnel and geometry, procedural sky and distance haze. A half-float color target feeds edge smoothing, filmic compression and gamma encoding. The environment colors are analytic. There is no baked image-based lighting or full 0.6 effects parity yet.

Orbit.voy is the input for standalone builds. To regenerate it in the full 0.6 development checkout, place this directory beside game and run node export.cjs with Node 22+. The exporter reuses the local look test harness and built HTML. Those game sources are not required for compiling or running this viewer. The preset coordinates match ORBIT-51.

VOY1 uses little-endian uint32 counts for vertices, indices, mesh groups and objects after the four-byte signature. Camera XYZ, yaw and pitch are five floats. Vertices are XYZ and normal float triples. Indices are uint32. Each group stores a first index and count. Each instance has 20 floats covering position, extents, RGB in 0–255, material, column-major 3x3 basis and mesh ID.

The source and shaders in this directory are MIT licensed. The game content in Orbit.voy is excluded from the MIT grant.
