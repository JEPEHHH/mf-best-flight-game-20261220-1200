// Procedural canyon, archipelago, runway, canyon bridges, and volumetric cloud field.

import { clamp, smoothstep } from './math3d.js';
import { fbm2D } from './random.js';

export const SEA_LEVEL = 0;

/** Centerline X coordinate of Redspine Gorge canyon as a function of world Z. */
export function canyonCenterX(z) {
  return Math.sin(z * 0.00072) * 320 + Math.sin(z * 0.00175 + 0.9) * 125;
}

/** Half-width of the carved canyon floor at coordinate Z. */
export function canyonHalfWidth(z) {
  return 112 + Math.sin(z * 0.0014 + 0.4) * 24;
}

/** Deterministic terrain elevation at world (x, z). Sea level is 0. */
export function sampleTerrainHeight(x, z) {
  const cx = canyonCenterX(z);
  const distCanyon = Math.abs(x - cx);
  const halfW = canyonHalfWidth(z);

  // Broad archipelago ridge & island macro shape
  const macro = fbm2D(x * 0.00055 + 11.3, z * 0.00055 - 7.1, 4);
  const detail = fbm2D(x * 0.0022 - 4.2, z * 0.0022 + 19.7, 3);
  const crags = Math.abs(fbm2D(x * 0.0013 + 3.1, z * 0.0013 + 5.7, 3) - 0.5) * 2;

  // Dramatic canyon walls flanking the winding river corridor
  const wallRise = smoothstep(halfW * 0.65, halfW * 1.45, distCanyon);
  const wallFall = 1 - smoothstep(halfW * 3.1, halfW * 6.8, distCanyon);
  const canyonWall = wallRise * wallFall * (270 + detail * 150 + crags * 110);

  // Archipelago islands outside the canyon spine
  const islandMask = smoothstep(0.46, 0.74, macro);
  const islandPeak = islandMask * (340 + crags * 210 + detail * 80);

  // Combine canyon massif and outer volcanic islands
  let height = Math.max(canyonWall, islandPeak) - 18;

  // Carve the central canyon river channel cleanly down to sea level
  const riverCarve = 1 - smoothstep(halfW * 0.42, halfW * 0.92, distCanyon);
  height = height * (1 - riverCarve * 0.96) - riverCarve * 8;

  // Flatten the Vanguard Airbase plateau near (x = 460, z = -340)
  const dxBase = Math.abs(x - 460);
  const dzBase = Math.abs(z + 340);
  if (dxBase < 160 && dzBase < 380) {
    const blendX = 1 - smoothstep(95, 160, dxBase);
    const blendZ = 1 - smoothstep(280, 380, dzBase);
    const baseBlend = blendX * blendZ;
    height = height * (1 - baseBlend) + 26 * baseBlend;
  }

  return Math.max(SEA_LEVEL, height);
}

/** Surface normal estimate via central differences for directional terrain shading. */
export function sampleTerrainNormal(x, z, eps = 18) {
  const hL = sampleTerrainHeight(x - eps, z);
  const hR = sampleTerrainHeight(x + eps, z);
  const hD = sampleTerrainHeight(x, z - eps);
  const hU = sampleTerrainHeight(x, z + eps);
  const nx = hL - hR;
  const ny = 2 * eps;
  const nz = hD - hU;
  const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
  return { x: nx * inv, y: ny * inv, z: nz * inv };
}

/** Biome base albedo RGB based on height, slope, and proximity to the redrock canyon. */
export function sampleTerrainColor(x, z, height, slopeY) {
  if (height <= SEA_LEVEL + 0.5) {
    return [18, 62, 102];
  }

  const distCanyon = Math.abs(x - canyonCenterX(z));
  const canyonFactor = 1 - smoothstep(220, 680, distCanyon);
  const steep = clamp(1 - slopeY, 0, 1);

  // Coastal sand & turquoise shoal edge
  if (height < 14) {
    const t = height / 14;
    return [
      198 - t * 34,
      174 - t * 24,
      132 - t * 26,
    ];
  }

  // Canyon red sandstone cliffs vs verdant coastal hills
  const grassR = 64 + steep * 72;
  const grassG = 104 - steep * 18;
  const grassB = 64 + steep * 18;

  const canyonR = 166 + steep * 34 - (height > 260 ? 22 : 0);
  const canyonG = 98 + steep * 12 + (height > 260 ? 14 : 0);
  const canyonB = 72 + steep * 8 + (height > 260 ? 24 : 0);

  let r = grassR + (canyonR - grassR) * canyonFactor;
  let g = grassG + (canyonG - grassG) * canyonFactor;
  let b = grassB + (canyonB - grassB) * canyonFactor;

  // Exposed basalt rock at mid-high elevation
  if (height > 175) {
    const rockT = smoothstep(175, 290, height);
    r = r * (1 - rockT) + 126 * rockT;
    g = g * (1 - rockT) + 112 * rockT;
    b = b * (1 - rockT) + 108 * rockT;
  }

  // Alpine snow-dusted mountain ridges
  if (height > 325) {
    const snowT = smoothstep(325, 420, height) * clamp(slopeY * 1.2, 0.25, 1);
    r = r * (1 - snowT) + 236 * snowT;
    g = g * (1 - snowT) + 240 * snowT;
    b = b * (1 - snowT) + 248 * snowT;
  }

  return [r, g, b];
}

/** Generate persistent scenic landmarks: canyon bridges, clouds, airbase runway. */
export function createWorldEnvironment(rng) {
  const bridges = [];
  const bridgeZs = [720, 1980, 3260, 4620, 5940];
  for (let i = 0; i < bridgeZs.length; i += 1) {
    const z = bridgeZs[i];
    const cx = canyonCenterX(z);
    const halfSpan = canyonHalfWidth(z) * 1.25;
    const deckY = 122 + (i % 2) * 28;
    bridges.push({
      x: cx,
      y: deckY,
      z,
      halfSpan,
      width: 24,
      archHeight: 38,
    });
  }

  const clouds = [];
  for (let i = 0; i < 64; i += 1) {
    const z = rng.range(-1200, 7600);
    const x = canyonCenterX(z) + rng.range(-2400, 2400);
    const y = rng.range(410, 860);
    const puffs = [];
    const puffCount = rng.int(3, 5);
    for (let p = 0; p < puffCount; p += 1) {
      puffs.push({
        ox: rng.range(-110, 110),
        oy: rng.range(-18, 28),
        oz: rng.range(-85, 85),
        rx: rng.range(72, 145),
        ry: rng.range(28, 54),
      });
    }
    clouds.push({ x, y, z, puffs });
  }

  const runway = {
    x: 460,
    y: 26.8,
    z: -340,
    width: 44,
    length: 440,
  };

  return { bridges, clouds, runway };
}
