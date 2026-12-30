zig cc -target x86_64-windows-gnu -O2 win.c -o Voyage.exe -lopengl32 -lgdi32 -luser32 -Wl,/subsystem:windows -s
