// Core simulation constants, aerodynamic tuning, atmospheric palettes, and mission presets.

export const STEP = 1 / 60;
export const VIEW = Object.freeze({ width: 1280, height: 720, fovDeg: 64, near: 2.5, far: 4400 });

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSE = 'pause';
export const SCREEN_DEBRIEF = 'debrief';

export const CAMERA_CHASE = 'chase';
export const CAMERA_COCKPIT = 'cockpit';

export const MISSION_MODES = Object.freeze([
  {
    id: 'canyon',
    name: 'CANYON GAUNTLET',
    subtitle: 'Thread high-speed boost gates through Redspine Gorge while eliminating patrol drones.',
    duration: 135,
    ringTarget: 10,
    enemyTarget: 6,
    timeOfDay: 'sunset',
  },
  {
    id: 'combat',
    name: 'AIR SUPERIORITY',
    subtitle: 'Intercept hostile drone squadrons and neutralize mountain radar uplinks.',
    duration: 150,
    ringTarget: 6,
    enemyTarget: 10,
    timeOfDay: 'golden',
  },
  {
    id: 'free',
    name: 'FREE SORTIE',
    subtitle: 'Open-sky flight across the archipelago with unlimited ordnance and respawnable targets.',
    duration: 240,
    ringTarget: 12,
    enemyTarget: 8,
    timeOfDay: 'daylight',
  },
]);

export const AIRCRAFT = Object.freeze({
  minSpeed: 68,
  stallSpeed: 84,
  cruiseSpeed: 165,
  maxSpeed: 268,
  afterburnerSpeed: 345,
  accelRate: 135,
  afterburnerAccel: 225,
  brakeDecel: 180,
  pitchRate: 1.55,
  rollRate: 2.45,
  yawRate: 0.78,
  gravity: 24,
  liftFactor: 0.29,
  dragBase: 0.00048,
  inducedDrag: 0.018,
  maxHull: 100,
  maxEnergy: 100,
  afterburnerDrain: 24,
  afterburnerRegen: 14,
  maxMissiles: 12,
  cannonCooldown: 0.085,
  missileCooldown: 1.05,
  lockRange: 1450,
  lockConeCos: 0.89,
  lockTime: 0.85,
  ceiling: 1250,
  collisionRadius: 7.5,
});

export const WEAPONS = Object.freeze({
  bulletSpeed: 980,
  bulletLife: 1.55,
  bulletDamage: 18,
  missileSpeed: 490,
  missileTurnRate: 3.15,
  missileLife: 4.8,
  missileDamage: 100,
  enemyBulletSpeed: 420,
  enemyBulletDamage: 8,
});

export const PALETTES = Object.freeze({
  sunset: {
    skyTop: [12, 24, 58],
    skyMid: [45, 72, 122],
    skyHorizon: [242, 146, 86],
    sunColor: [255, 224, 152],
    sunDir: [-0.36, 0.21, 0.91],
    fogColor: [188, 128, 104],
    waterDeep: [14, 42, 76],
    waterShallow: [26, 82, 118],
    waterSpec: [255, 198, 126],
    cloudLit: [255, 214, 174],
    cloudShadow: [82, 76, 110],
    ambient: [0.38, 0.34, 0.42],
    sunLight: [1.05, 0.82, 0.62],
  },
  golden: {
    skyTop: [16, 44, 92],
    skyMid: [62, 114, 168],
    skyHorizon: [245, 188, 124],
    sunColor: [255, 238, 182],
    sunDir: [0.42, 0.27, 0.87],
    fogColor: [184, 166, 144],
    waterDeep: [14, 54, 96],
    waterShallow: [34, 108, 138],
    waterSpec: [255, 226, 156],
    cloudLit: [255, 240, 216],
    cloudShadow: [96, 112, 142],
    ambient: [0.42, 0.44, 0.50],
    sunLight: [1.04, 0.92, 0.74],
  },
  daylight: {
    skyTop: [20, 68, 142],
    skyMid: [76, 148, 214],
    skyHorizon: [198, 228, 248],
    sunColor: [255, 248, 214],
    sunDir: [0.34, 0.46, 0.82],
    fogColor: [168, 206, 232],
    waterDeep: [16, 64, 118],
    waterShallow: [36, 126, 160],
    waterSpec: [255, 248, 208],
    cloudLit: [252, 254, 255],
    cloudShadow: [122, 148, 178],
    ambient: [0.45, 0.50, 0.58],
    sunLight: [1.0, 0.97, 0.88],
  },
});

export const HUD_COLORS = Object.freeze({
  primary: '#5ef2a8',
  cyan: '#58d5ff',
  amber: '#ffba49',
  danger: '#ff5266',
  white: '#eef7ff',
  muted: 'rgba(196, 226, 246, 0.65)',
});

export const SCORING = Object.freeze({
  ringBase: 250,
  ringCenterBonus: 150,
  droneKill: 400,
  gunshipKill: 650,
  radarKill: 500,
  comboWindow: 8.5,
  maxCombo: 8,
  speedBonusScale: 0.8,
});
