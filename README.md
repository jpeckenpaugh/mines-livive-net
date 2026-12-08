[![Livive](docs/assets/livive-banner.png)](https://www.livive.net/)

# 💣 MINES.livive.net — RL Minesweeper Arcade Cabinet

> **Human Intuition vs. 9 ONNX Neural Policies** — Play deterministic 8×8 Minesweeper seeds, inspect live action-mask and confidence heatmaps, race an RL policy side-by-side, or watch all 9 checkpoints compete in lockstep.

[![Play Now on Livive](https://img.shields.io/badge/▶_PLAY_NOW-mines.livive.net-10b981?style=for-the-badge)](https://mines.livive.net/)

[![Demo](docs/assets/demos/latest/demo.gif)](https://mines.livive.net/)

## Modes

- **PLAY** — Classic 8×8 Minesweeper with first-click safety and deterministic `?seed=` sharing.
- **AI** — Step or autoplay any of the 9 ONNX model checkpoints with live confidence heatmaps.
- **RACE** — Head-to-head match: human vs. RL policy on the same seed.
- **CONCURRENT** — Simultaneous lockstep race of all 9 ONNX checkpoints.
- **MODELS** — Architecture breakdown and evaluation metrics.

## Quick Start

```bash
# Serve locally
python3 -m http.server 8000

# Or via Docker
docker compose -f docker/compose.yaml up --build

# Run unit tests
npm test
```

For design specs, training notes, and architecture details, see [`docs/`](docs/).

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/mines-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/mines-livive-net)
