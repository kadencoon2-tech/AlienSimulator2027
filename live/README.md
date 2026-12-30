# Alien Simulator · Voyage 0.3

Windows x64 development build. Start AlienSimulator_Voyage_0.3.exe. The host unpacks the simulation, runtime, notices, shaders and lighting data to a temporary session under %LOCALAPPDATA%\Voyage02, starts a local Node 22 child process for the simulation and opens fullscreen. It removes the session on normal exit. Allow about 100 MB of working disk space. No network connection or installed Node runtime is needed to play. The file is unsigned. Use Steam's Add a Non-Steam Game option for a local shortcut.

## Try the first five minutes

1. Walk toward the blue house with WASD. Move the mouse to look. V changes perspective. Y orbits the alien and the wheel adjusts distance.
2. F equips VYRA. Hold left click, release to cast and click during the return to chain a catch. Right click inspects at rest or recalls in flight. F holsters.
3. Press Home to stand behind the couch, then E to pull its cushions out. End moves to the front. Home cycles through the three houses. With 1, click to lift a piece, hold the next click to charge, then release to throw. Right click drops it.
4. Press 8 for the street, 2 to cut with the laser, 3 for gravity or 4 for repair. The wheel adjusts reach or width. Shift and click expands certain actions. 0 resets the block and discards its destruction state. 6 cycles normal, slow and frozen physics. Period steps a frozen scene.
5. X launches the saucer outside. Fly with WASD, Space and Ctrl. V swaps views. Use 1 to pick up objects. X lands on suitable terrain. 7 returns to the beach.

H pauses with a guide. J hides HUD. Tab opens a condensed journal with routes on 1–5 and training on Q/W/E. E interacts. F2 toggles free camera. G changes quality, K motion blur, B gentle motion, N fog, L sky, M sound. F11 or Alt+Enter switches fullscreen. Esc exits. Use --seed=ORBIT-51 or another alphanumeric island name on the command line.

## Saves

Progress and district changes are stored separately from 0.6 in %LOCALAPPDATA%\Voyage02. Use one instance at a time. F6 exports Mariner-SEED.json. For an older Mariner-04 save, keep a backup, copy the file into this directory as import.json, start on its matching seed and press F7 on the street. Confirm to replace the current block. Simulation errors are logged in simulation.log. The game retains gameplay progression rather than an exact snapshot of every moving object.

## Source build

Run build.bat in this directory with Zig 0.13 and Python 3.11+ on PATH. runtime.py retrieves and verifies the pinned Windows Node binary if absent. simulation.cjs already includes the game sources, mesh data and Rapier. The optional bundle.cjs regeneration step needs the separate 0.6 development tree at ../game and Node 22+. Edit simulation.cjs directly for a standalone checkout. The native host and shaders are covered by LICENSE. Game models and gameplay content remain separate. See Notices.txt for third-party terms.

## Renderer and tests

The C renderer receives transforms, indexed skin and eyelid streams, point lights, HUD text and sound events through local pipes. GPU passes use two snapped sun cascades with receiver gradients and blocker-dependent filter widths, HDR maps, split-sum IBL, GGX, material detail, approximate transmission and anisotropic environment highlights, screen-space depth occlusion, sampled haze, bright-pass bloom, edge filtering, camera blur and filmic mapping. High mode on OpenGL 4.3+ adds depth prepass, maximum-depth pyramid, GPU visibility compaction, multi-draw indirect and a 16 by 9 by 24 light grid with up to 24 active lights. Set VOYAGE_GL33=1 to force the instanced fallback. Experimental VOYAGE_BINDLESS=1 opts into resident environment handles on compatible Windows drivers. The bindless path has not been hardware-tested.

Run node keys.cjs, python pipetest.py and node replay.cjs. For offscreen Linux tests with EGL, OpenGL headers, GCC and Pillow, run the following after replay.

    gcc -O2 -fPIC -shared probe.c -o probe.so -lGL -lm
    python3 probe.py
    VOYAGE_GL33=1 python3 probe.py

The offscreen replay checks the live renderer and eight scene states without the Win32 HUD. The Windows executable has been cross-compiled and its payload verified. A Windows gameplay run and RTX performance measurements are outstanding.

## 0.3 controls and rendering

Use an Xbox-compatible XInput controller. The left stick moves and the right stick looks. Click the sticks to sprint and orbit. A interacts, B toggles flight, X equips VYRA and Y switches views. RT casts or uses a tool and LT recalls or inspects. LB descends or crouches and RB jumps or rises. The D-pad cycles tools horizontally and adjusts reach vertically. Start opens the guide. View opens the route chart. On the chart, use the D-pad to select routes, A for wildlife, LB/RB/X for training and B to close.

I imports a local 2:1 Radiance .hdr panorama up to 4096 by 2048. O restores the original sky. Custom panoramas use mipmapped lighting approximations. The default sky uses the original split-sum prefiltered maps. The native pass uses a generated tangent-space normal texture, metallic-roughness Cook–Torrance lighting for sun and local lights, adaptive 3 by 3 PCF, floating-point RGBA16F targets, half-resolution view-space SSAO, an emissive mask for bloom, an ACES filmic fit and the piecewise sRGB transfer function.

F3 shows FPS and internal resolution. F8 starts a frame-interval capture and F9 exports frames.csv under the existing Voyage02 save directory. Recording stops automatically at 1800 frames. Close competing sessions first. The internal render target starts at up to 1440 pixels tall and scales down to 75 percent of that starting resolution under load. UI stays at output resolution. The target is 60 fps. No hardware-specific rate is guaranteed.

The original spatial sound graph and VYRA effects use node-web-audio-api 1.0.7 with the coastal field recording. runtime.py also fetches and verifies the audio addon on the build machine. audio.cjs contains its bundled JavaScript adapter. Windows may require the x64 Visual C++ Redistributable for this addon. The compact stereo synthesizer remains available if the backend cannot load or VOYAGE_BASIC_AUDIO is set. M toggles sound. The default Linux tests use fallback audio. For silent graph tests install the matching Linux x64 GNU addon as audio-linux.node, then set VOYAGE_AUDIO_TEST=1 and run node controller.cjs and python pipetest.py.

## Scope

0.3 keeps the simulation and saves from 0.2. It uses a native route chart and HUD in place of the full browser menus. The original illustrated journal, family photo, browser benchmark dashboard and in-menu seed editor remain absent. Use the seed launch argument and frame-time export above. The package is unsigned. The live simulation, silent audio graph and rendering paths were exercised on Linux. Win32 startup, physical controller input, speaker output, the optional bindless driver path and target GPU performance still require Windows testing.
