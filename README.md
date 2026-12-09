<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# mines-livive-net

A deterministic 8×8 Minesweeper arcade cabinet that pits human intuition against
nine ONNX neural policies. Inspect live confidence heatmaps and action masks, race a
policy head-to-head, or watch all nine checkpoints compete in lockstep.

[![CI](https://github.com/jpeckenpaugh/mines-livive-net/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/mines-livive-net/actions/workflows/ci.yml)
[![smoke](https://github.com/jpeckenpaugh/mines-livive-net/actions/workflows/smoke.yml/badge.svg)](https://github.com/jpeckenpaugh/mines-livive-net/actions/workflows/smoke.yml)
[![Live demo](https://img.shields.io/badge/demo-mines.livive.net-10b981?logo=githubpages&logoColor=white)](https://mines.livive.net/)

**▶ [Play in the browser](https://mines.livive.net/)** — sweep a seed yourself, step an
ONNX policy, or launch all nine models in CONCURRENT mode.

<p align="center">
  <a href="https://mines.livive.net/">
    <img src="docs/assets/demos/latest/demo.gif" alt="Minesweeper arcade cabinet demo: Play, AI heatmap, human-vs-AI race, nine-model concurrent race, and model checkpoints" width="100%">
  </a>
</p>
<p align="center"><sub>Cabinet showcase · <a href="https://mines.livive.net/">Play live</a> · <a href="https://www.livive.net/p/mines-livive-net/">Livive project page</a></sub></p>

## What it is

- **Five modes, one cabinet.** PLAY classic 8×8 / 10-mine boards, inspect any policy in
  AI, race it in RACE, run all nine in CONCURRENT, and compare them in MODELS.
- **Deterministic and shareable.** First-click safety, seeded boards, and `?seed=` links
  reproduce the same game and the same policy outcomes.
- **Nine ONNX checkpoints in-browser.** Four policy families — baseline, solver
  imitation, REINFORCE, and ablations — run through `onnxruntime-web` with no server-side inference.
- **Explainable play.** Live confidence heatmaps and action masks expose what each policy
  sees and scores, alongside architecture, training recipe, and fixed-seed eval metrics.
- **Reproducible pipeline.** A CPU Python trainer/evaluator regenerates every checkpoint,
  `models/manifest.json`, and the benchmark table; Node tests and live smoke CI verify the site.

## Quick start

```sh
npm test                       # engine and featurizer unit tests
python3 -m http.server 8000    # serve the cabinet at http://localhost:8000
```

Or run the same static site in Docker:

```sh
docker compose -f docker/compose.yaml up --build
# open http://localhost:8000
```

Retrain and re-evaluate all nine policies:

```sh
python3 -m pip install -r tools/requirements.txt
python3 tools/train.py --all
python3 tools/eval.py --seeds 500 --manifest models/manifest.json --docs docs/checkpoints.md
```

## Documentation

| Doc | Contents |
| --- | --- |
| [Checkpoint benchmarks](docs/checkpoints.md) | Fixed-seed win rates, params, sizes, recipes, and per-model notes for all nine policies |
| [Art direction](docs/design/DIRECTION.md) | Arcade cabinet design system, palette, typography, and CRT treatment |
| [POC QA report](docs/design/QA-REPORT.md) | 35-gate functional and accessibility audit with console, keyboard, and contrast evidence |
| [QA harness](docs/design/qa/README.md) | Playwright checks, screenshots, and machine-readable results |
| [Training pipeline](tools/README.md) | CPU train/eval/export commands and the nine-variation registry |

## Project layout

```
index.html      single-page arcade cabinet
src/            engine, featurizer, policy runtime, UI, and styles
models/         nine ONNX checkpoints plus manifest v2
config/         runtime defaults for board, server, and manifest
demos/          showcase video and gallery screenshots
docs/           benchmarks, art direction, QA reports, and README assets
tools/          CPU training, evaluation, ONNX export, and manifest validation
tests/          Node unit tests for the engine and featurizer
test-runner/    containerized test runner
docker/         nginx image and compose file
.github/        CI and live-site smoke workflows
```

## License

No `LICENSE` file is currently included in this repository, so the source and trained
ONNX models are all rights reserved. Add a license before redistributing or reusing them.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/mines-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/mines-livive-net)
