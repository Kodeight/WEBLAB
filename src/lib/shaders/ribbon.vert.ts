export const ribbonVertexShader = /* glsl */ `
uniform float u_sheetW;
uniform float u_sheetD;
uniform float u_sheetT;
uniform float u_sheetC;
uniform float u_sheetP;
uniform float u_sheetV;
uniform float u_leanA;
uniform float u_leanW;
uniform float u_diag;
uniform float u_axis;
uniform float u_dent;
uniform float u_hover;
uniform vec2 u_res;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying float vZVal;

const float PI = 3.14159265358979323846;
const float BANK = -0.16;
const float REAR_Y = 0.1;
const float REAR_Z = 0.2;
const float VTWIST = 1.8;
const float TAIL = 1.0;
const float SHIFT = -0.2;

float rampFunc(float s) {
  float sc = clamp(s, -1.0, 1.0);
  return sc * (1.5 - 0.5 * sc * sc);
}

void main() {
  vUv = uv;

  // Local vertex coordinates
  vec3 pos = position;

  // Hover dent in local Z
  float dome = (1.0 - pow(2.0 * uv.x - 1.0, 2.0)) * (1.0 - pow(2.0 * uv.y - 1.0, 2.0));
  pos.z -= u_hover * u_dent * u_res.y * dome;

  // World position from mesh transform (includes position, rotation, scale)
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vec3 wp = worldPos.xyz;

  // Phone axis swap (if u_axis == 1, swap x and y)
  if (u_axis > 0.5) {
    float temp = wp.x;
    wp.x = wp.y;
    wp.y = temp;
  }

  float x = wp.x;

  // Shape and slope calculation
  float q = (x / u_sheetW) * u_sheetT + SHIFT;

  float bowlPrime = -2.0 * q * (1.0 + TAIL * (1.0 - q * q));
  float essPrime = PI * cos(PI * q) - 2.0 * TAIL * q * sin(PI * q);
  float shapeSlope = mix(bowlPrime, essPrime, u_sheetC) * exp(-q * q);

  float roll = BANK * (shapeSlope / PI) * u_sheetC;
  float rotAngle = roll;
  if (u_sheetV > 0.001) {
    rotAngle += VTWIST * u_sheetV * smoothstep(0.3, 0.9, abs(x / u_sheetW)) * sign(x / u_sheetW);
  }

  // Rotate (y, z) about x axis by rotAngle
  float cosA = cos(rotAngle);
  float sinA = sin(rotAngle);
  float ry = wp.y * cosA - wp.z * sinA;
  float rz = wp.y * sinA + wp.z * cosA;
  wp.y = ry;
  wp.z = rz;

  // S-curve / bowl bend in Z
  float shapeVal = mix(1.0 - q * q, sin(PI * q), u_sheetC) * exp(-TAIL * q * q);
  wp.z -= u_sheetD * shapeVal;

  // Diagonal climb and rear lift
  wp.y += u_diag * x;
  if (u_sheetV > 0.001) {
    float m = 1.0 - smoothstep(-1.0, 0.3, x / u_sheetW);
    wp.y += REAR_Y * u_sheetW * u_sheetV * m;
    wp.z += REAR_Z * u_sheetW * u_sheetV * m;
  }

  // Lean ("door")
  if (abs(u_leanW) > 0.001) {
    wp.z += u_leanA * rampFunc(x / u_leanW);
  }

  // Swap back x and y on phone
  if (u_axis > 0.5) {
    float temp = wp.x;
    wp.x = wp.y;
    wp.y = temp;
  }

  // Card scale constraint: strictly bound wp.z so perspective projection never balloons cards.
  // Camera is at (0, 0, 41.18). Clamping wp.z to [-35.0, 3.0] guarantees camera distance >= 38.18,
  // preventing cards from ever becoming excessively enlarged during heavy scrolling.
  wp.z = clamp(wp.z, -35.0, 3.0);

  vWorldPos = wp;
  vZVal = wp.z;

  float dzdx = -u_sheetD * shapeSlope * u_sheetT / u_sheetW;
  vec3 n = normalize(vec3(-dzdx, 0.0, 1.0));
  vNormal = normalMatrix * n;

  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;
