zig cc -target x86_64-windows-gnu -O2 win.c -o host.exe -lopengl32 -lgdi32 -luser32 -lwinmm -lxinput1_4 -lcomdlg32 -Wl,/subsystem:windows -s
