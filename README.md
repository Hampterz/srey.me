# srey.me

Personal engineering portfolio for **Sreyas Rosh** (`Hampterz`) — robotics, local LLM RAG pipelines, computer vision, Linux infrastructure, and 3D assets.

## Featured Work
- **Nova SM3 Quadruped** (`My-Nova-Robot-Project`) — 12-servo robot dog build log & calibration notes
- **RAG Essay Forge** (`RAG-essay-forge`) — local 8-agent academic writing & distillation pipeline
- **Shuto No Hesi** (`shuto-no-hesi`) — retro multiplayer traffic-weaving arcade racer
- **FacialRecognition v3** (`FacialRecognition-v3`) — multi-model real-time face detection & smart attendance
- **Raspberry Pi NAS Server** — RAID 1 Linux storage build case study
- **Nebula App Store** (`nebula-app-store`) — Umbrel community app store repository
- **3D Assets Library** (`3d-assets`) — 11 automotive `.glb` models with live Three.js viewport
- **srey.me** (`srey.me`) — this portfolio site

## Local Development

```bash
npm install --legacy-peer-deps
npm run start
```

## Production Build & Deploy

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds into `build/` and deploys automatically to GitHub Pages.
