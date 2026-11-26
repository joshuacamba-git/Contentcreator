---
name: threejs-r3f-video
description: Build 3D and WebGL scenes for video with Three.js or React Three Fiber (R3F), including inside Remotion via @remotion/three. Use when a video, animation, logo reveal, product shot or explainer needs 3D objects, cameras, lighting, shaders, particles or GLTF models, or when the user mentions Three.js, R3F, drei, WebGL or shaders.
---

# Three.js / React Three Fiber for video

## Golden rule: deterministic frames
Video is rendered frame by frame, so never animate from wall-clock time.
- Drive every motion from the frame number: `const t = frame / fps`. Use `useCurrentFrame()` in Remotion and a `frame` uniform/prop in plain Three.js.
- Never use `useFrame((_, delta) => …)` accumulation, `clock.getElapsedTime()`, `Math.random()` per frame, or physics that steps in real time. Use a seeded RNG (e.g. mulberry32) created once.
- Particles and noise: compute position as a pure function of (index, t).

## Remotion integration
- `npm i three @react-three/fiber @react-three/drei @remotion/three` (match the versions Remotion's docs list).
- Wrap scenes in `<ThreeCanvas width={width} height={height}>` from `@remotion/three`, not `<Canvas>`.
- Load models with `useGLTF` and textures with `useTexture`. Put assets in `public/` and reference them via `staticFile()`.
- Render with `--gl=angle` (or `--gl=swangle` in headless CI without a GPU). Also read the `remotion-markup` skill's `3d.md`.

## Plain Three.js (standalone render)
- `renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })`. Set `renderer.setPixelRatio(1)` and size it to the exact output resolution.
- Expose `window.renderFrame(n)` that sets the scene state for frame n and calls `renderer.render`. Drive it from Playwright, screenshot each frame, then encode with `ffmpeg -framerate 30 -i f_%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 out.mp4`.

## Look and craft
- Color: `renderer.outputColorSpace = SRGBColorSpace` and `toneMapping = ACESFilmicToneMapping`. Set texture colorSpace on albedo maps only.
- Lighting: use an HDRI environment (drei `<Environment>` with a local .hdr file, no CDN at render time) plus one key light that casts shadows. Avoid flat ambient-only light.
- Camera: prefer slow, motivated moves (dolly, orbit arc, push-in) with ease-in-out. Use a 35–50mm equivalent FOV (~30–40°) for products, and keep the horizon level unless tilting is the point.
- Depth: add subtle fog, depth of field (`@react-three/postprocessing`), contact shadows, and a ground plane. Bloom only on emissive accents.
- Performance: instancing for >100 repeated meshes, merge static geometry, dispose of geometries and textures between scenes.

## Shaders
- Use `shaderMaterial` from drei. Pass `uTime = frame / fps` as a uniform, never real time.
- Keep the noise functions (simplex/curl) in a shared GLSL chunk.

## Checklist before rendering
1. Scrub to frames 0, middle, last: does it look identical on re-render? (determinism)
2. No z-fighting, no clipping through the camera near plane, no black textures (check the colorSpace and asset paths).
3. Run the `frame-inspection-critique` skill on the stills.
