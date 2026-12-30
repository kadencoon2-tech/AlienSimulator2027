zig cc -target x86_64-windows-gnu -O2 win.c -o host.exe -lopengl32 -lgdi32 -luser32 -lwinmm -Wl,/subsystem:windows -s
