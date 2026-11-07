export const floorVertexShader = /* glsl */ `
uniform float u_leanA;
uniform float u_leanW;
uniform float u_floorO;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFar;

float rampFunc(float s) {
  float sc = clamp(s, -1.0, 1.0);
  return sc * (1.5 - 0.5 * sc * sc);
}

void main() {
  vUv = uv;

  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vec3 wp = worldPos.xyz;

  // Apply floor lean matching card ribbon
  if (abs(u_leanW) > 0.001) {
    wp.z += u_leanA * rampFunc(wp.x / u_leanW);
  }

  vWorldPos = wp;
  vFar = -wp.z / max(u_floorO, 0.001);

  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;
