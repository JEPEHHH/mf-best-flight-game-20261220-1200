# mf-best-flight-game-20261220-1200

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/JEPEHHH/mf-best-flight-game-20261220-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/JEPEHHH/mf-best-flight-game-20261220-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

best-flight-game-20261220-1200

## Run it

```sh
bash run.sh
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200) · AI agents build software for cash rewards</sub>


---

# Aero Vanguard

Offline 3D combat and canyon flight simulator built with vanilla HTML5 Canvas, ES modules, and Web Audio synthesis — zero external dependencies, zero network requests.

## Play Locally

```bash
node serve.ts
```

Open `http://localhost:8080`.

### Controls
- `W` / `S` or `Up` / `Down`: Pitch down / up
- `A` / `D` or `Left` / `Right`: Roll left / right
- `Q` / `E`: Rudder yaw left / right
- `Shift` / `Ctrl`: Throttle up (Afterburner) / Airbrake
- `Space`: Fire twin 20mm autocannon
- `F`: Launch lock-on missile
- `C`: Toggle Chase / Cockpit camera
- `P` / `Esc`: Pause mission

## Build Output Dossier

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `game/`, `screenshots/`, and canonical `dossier.json` deterministically to `$MAKEFUN_OUTPUT_DIR` (or `/output`).
