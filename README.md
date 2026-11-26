# Video Skills for Claude Code

Skills for making videos and animations with Claude Code. Claude loads everything in `.claude/skills/` automatically in any session that has this repo.

| Skill | Source | Use it for |
|---|---|---|
| `remotion-*` (14 skills) | [remotion-dev/skills](https://github.com/remotion-dev/skills) | Building, previewing and rendering videos in React with Remotion |
| `lemo-opuscar` | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Short films in 99 ready-made styles; on first use it downloads its library to `~/lemo-opuscar` |
| `threejs-r3f-video` | Custom | 3D / WebGL scenes with Three.js or React Three Fiber, deterministic per frame |
| `frame-inspection-critique` | Custom | QA: extracts stills and contact sheets, scores them, fixes problems before delivery |
| `video-brief-anti-slop` | Custom | A one-page brief before any work, plus rules against generic AI filler |

## Use them

- **In a project:** copy `.claude/skills/` into that project's repo.
- **On your own computer, for every project:** copy the skill folders into `~/.claude/skills/`.
- **Lemo-Opuscar as a plugin instead:** `claude plugin marketplace add lemomo-ai/lemo-opuscar` then `claude plugin install lemo-opuscar@lemolab`.

## Updating

The Remotion and Lemo-Opuscar folders are copies (Remotion v4.0.547, Lemo-Opuscar as of 2026-11-26). To update, re-copy them from their upstream repos. Each keeps its own license.

## Requirements

Node 20+, ffmpeg (7+ for Lemo-Opuscar), Python 3.11+.
