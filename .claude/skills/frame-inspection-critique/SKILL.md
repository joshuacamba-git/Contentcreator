---
name: frame-inspection-critique
description: Inspect and critique rendered video frames before delivery. Extracts stills and contact sheets from a video or animation, looks at them, and scores composition, typography, color, motion, timing and technical defects, then fixes the issues found. Use after rendering any video, animation, GIF or motion graphic, when the user asks for feedback/critique/QA on a video, or before saying a video is done.
---

# Frame inspection and critique

Never call a video finished without looking at its frames. Rendering successfully proves nothing about how it looks.

## 1. Extract evidence
```bash
# key stills: first, last, and every N seconds
ffprobe -v error -show_entries format=duration -of csv=p=0 in.mp4
ffmpeg -v error -i in.mp4 -vf "fps=1/2,scale=640:-1" frames/f_%03d.png
ffmpeg -v error -sseof -0.1 -i in.mp4 -frames:v 1 frames/last.png
# contact sheet (one image to scan the whole piece)
ffmpeg -v error -i in.mp4 -vf "fps=1,scale=320:-1,tile=6x4" -frames:v 1 sheet.png
# motion check: dense frames around each transition
ffmpeg -v error -ss <t-0.5> -t 1 -i in.mp4 -vf "fps=12,scale=320:-1,tile=6x2" trans_<t>.png
# audio levels, if audio
ffmpeg -i in.mp4 -af loudnorm=print_format=summary -f null - 2>&1 | tail -12
```
For Remotion, use `npx remotion still <comp> --frame=N`. For HTML animations, use Playwright screenshots at chosen times. Read every image with the Read tool. Do not guess.

## 2. Critique rubric (score 1–5 each, with frame references)
- **Hook (first 1–2 s):** Is something compelling on screen at frame 0? A blank or black opening frame is a fail for social.
- **Composition:** Is there a clear focal point and visual hierarchy? Does it respect safe areas (9:16: keep text out of the top ~14% and bottom ~20% for UI overlays)? Are margins consistent?
- **Typography:** Can the text be read at phone size and in each frame's on-screen time (≈ 3 words/sec minimum)? No widows, clipped glyphs, or text over busy backgrounds without contrast.
- **Color and contrast:** Check WCAG-ish contrast on text, a coherent palette (≤ 3 main hues + neutrals), and no banding in gradients.
- **Motion:** Easing on every move (no linear UI slides), purposeful direction, no simultaneous competing animations, consistent speed vocabulary.
- **Timing and rhythm:** Do the scene lengths fit the content? Are cuts on beats if there is music? Is there a hold at the end for the CTA (≥ 1.5 s)?
- **Technical:** Check the resolution and aspect ratio, dropped or duplicate frames, flicker, aliasing, z-fighting, missing assets (empty boxes, fallback fonts), audio clipping (true peak > -1 dBTP), and loudness (social ≈ -14 LUFS).
- **Brief fit:** Does it deliver the message and CTA from the brief? Run the `video-brief-anti-slop` checks.

## 3. Report and fix
Write a short table: issue · frame/timestamp · severity (blocker / should / nice) · fix. Fix the blockers and shoulds, re-render, and re-inspect only the frames that changed. Repeat until there are no blockers. When reporting to the user, say what you checked and attach the contact sheet.
