> **Inherited rendering notes.** This document describes the Saltwatch foundation of Alien Simulator. Any original scene measurements and images refer to those earlier builds. For current checks see CHECKS.md in the project root.

# Golden-hour image-based lighting

These three [KTX 1](https://registry.khronos.org/KTX/specs/1.0/ktxspec.v1.html) files capture the **High** browser renderer at time zero, in clear weather with the original island panorama. The browser builds its lighting textures at runtime and refreshes the cubes when the sky changes. These exports let you inspect or reuse the initial lighting elsewhere. The s&box project uses its own EXR sky material and engine probes.

| File | Layout | Sampling |
| --- | --- | --- |
| `golden_specular.ktx` | Six 256 × 256 RGBA16F faces, 9 mips | Look up the reflection vector with trilinear filtering at mip `8 × roughness`. |
| `golden_irradiance.ktx` | Six 32 × 32 RGBA16F faces, 1 mip | Sample with the world-space normal. The diffuse convolution already includes division by π. |
| `brdf.ktx` | 128 × 128 RG16F, 1 mip | Sample with clamped N·V along X and perceptual roughness along Y. R is the Fresnel scale, G the bias. |

All values are linear, uncompressed half floats. Keep the OpenGL face order +X, −X, +Y, −Y, +Z, −Z with +Y up in the game. Preserve the original framebuffer rows. The first LUT row is the smoothest. Cube alpha is one. Avoid automatic sRGB conversion, vertical flips and replacement mip generation.

## Using the maps

For the isotropic reflection, multiply the sampled radiance by `min(F0, 0.995) × scale + bias`. The game's [ambient shader](../shaders/ibl.glsl) adds directional taps for brushed surfaces and applies diffuse energy weighting and occlusion. The island probe includes a simulated ground and tree horizon. [The probe shader](../shaders/probe.glsl) limits bright sky channels to 6 before convolution. The original HDRI retains the brighter sun.

The [specular filter](../shaders/prefilter.glsl) keeps the first level sharp and uses 24, 48 or 96 GGX samples per texel on progressively rougher levels. The [diffuse filter](../shaders/irradiance.glsl) averages 64 cosine-weighted directions. The [lookup integrator](../brdf.js) uses 256 samples per texel, independent of the sky.

## Reproduce or verify

From the project root, run `python3 Tests/ktx.py Lighting/*.ktx` to verify the headers, dimensions, mip sizes and file lengths. This requires only Python 3.

To regenerate all three files, build the game HTML first, then run `python3 Tests/bake.py` with Python Playwright and Chromium available. Set `SALTWATCH_CHROMIUM` to a Chromium executable if using a local installation. The script instruments a temporary copy of the HTML and reads the actual WebGL 2 cubemap faces immediately after filtering. It calls the bundled `ggxTable(128, 256)` for the LUT. WebGL 2 with renderable floating-point textures is required.

The bake checks every saved component against the source within half-float rounding tolerance. Two runs on Chromium with SwiftShader produced identical files. The specular peak fell from 6.0 at level zero to 0.575684 at level eight. The diffuse peak was 0.686523. Switching to a test RGBE panorama changed the +Y face of both endpoint specular mips and the diffuse cube. The exported data comes exclusively from the initial golden-hour pass. Other GPUs may round differently.
