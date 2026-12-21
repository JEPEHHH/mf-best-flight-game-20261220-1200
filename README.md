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
