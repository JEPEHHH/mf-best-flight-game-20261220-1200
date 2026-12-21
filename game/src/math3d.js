// Lightweight 3D vector, orthonormal basis, quaternion-free orientation, and projection math.

export function vec3(x = 0, y = 0, z = 0) {
  return { x, y, z };
}

export function add(a, b) {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function sub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function scale(v, s) {
  return { x: v.x * s, y: v.y * s, z: v.z * s };
}

export function dot(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function cross(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function lenSq(v) {
  return v.x * v.x + v.y * v.y + v.z * v.z;
}

export function len(v) {
  return Math.sqrt(lenSq(v));
}

export function dist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function normalize(v) {
  const l = len(v);
  if (l < 1e-6) return { x: 0, y: 0, z: 1 };
  return { x: v.x / l, y: v.y / l, z: v.z / l };
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function lerpVec3(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    z: a.z + (b.z - a.z) * t,
  };
}

/** Rotate vector `v` around unit axis `axis` by `angle` radians (Rodrigues' rotation formula). */
export function rotateAroundAxis(v, axis, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const kDotV = dot(axis, v);
  const kCrossV = cross(axis, v);
  return {
    x: v.x * c + kCrossV.x * s + axis.x * kDotV * (1 - c),
    y: v.y * c + kCrossV.y * s + axis.y * kDotV * (1 - c),
    z: v.z * c + kCrossV.z * s + axis.z * kDotV * (1 - c),
  };
}

/** Re-orthonormalize an aircraft basis { right, up, forward } to prevent floating drift. */
export function orthonormalizeBasis(basis) {
  const forward = normalize(basis.forward);
  const right = normalize(cross(basis.up, forward));
  const up = normalize(cross(forward, right));
  basis.right = right;
  basis.up = up;
  basis.forward = forward;
  return basis;
}

/** Create an aircraft basis from yaw (heading), pitch (climb), and roll (bank) in radians. */
export function basisFromEuler(yaw, pitch, roll) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  const forward = { x: sy * cp, y: sp, z: cy * cp };
  const worldUp = { x: 0, y: 1, z: 0 };
  let right = normalize(cross(worldUp, forward));
  let up = normalize(cross(forward, right));

  if (Math.abs(roll) > 1e-5) {
    right = rotateAroundAxis(right, forward, roll);
    up = rotateAroundAxis(up, forward, roll);
  }
  return orthonormalizeBasis({ right, up, forward });
}

/** Transform a local-space vector into world space using an aircraft/object basis. */
export function localToWorld(local, pos, basis) {
  return {
    x: pos.x + basis.right.x * local.x + basis.up.x * local.y + basis.forward.x * local.z,
    y: pos.y + basis.right.y * local.x + basis.up.y * local.y + basis.forward.y * local.z,
    z: pos.z + basis.right.z * local.x + basis.up.z * local.y + basis.forward.z * local.z,
  };
}

/** Transform a world-space point into camera-local space (x right, y up, z forward). */
export function worldToCamera(point, camPos, camBasis) {
  const dx = point.x - camPos.x;
  const dy = point.y - camPos.y;
  const dz = point.z - camPos.z;
  return {
    x: dx * camBasis.right.x + dy * camBasis.right.y + dz * camBasis.right.z,
    y: dx * camBasis.up.x + dy * camBasis.up.y + dz * camBasis.up.z,
    z: dx * camBasis.forward.x + dy * camBasis.forward.y + dz * camBasis.forward.z,
  };
}

/** Project a camera-space point to 2D canvas coordinates. Returns null if behind near plane. */
export function projectCameraPoint(camPt, focal, cx, cy, near = 2.0) {
  if (camPt.z <= near) return null;
  const invZ = focal / camPt.z;
  return {
    x: cx + camPt.x * invZ,
    y: cy - camPt.y * invZ,
    z: camPt.z,
    scale: invZ,
  };
}

/** RGB helper that clamps and formats to CSS rgb(). */
export function rgbString(r, g, b, alpha = 1) {
  const rr = clamp(Math.round(r), 0, 255);
  const gg = clamp(Math.round(g), 0, 255);
  const bb = clamp(Math.round(b), 0, 255);
  return alpha >= 0.999 ? `rgb(${rr},${gg},${bb})` : `rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`;
}

export function lerpColor(c0, c1, t) {
  return [
    c0[0] + (c1[0] - c0[0]) * t,
    c0[1] + (c1[1] - c0[1]) * t,
    c0[2] + (c1[2] - c0[2]) * t,
  ];
}
