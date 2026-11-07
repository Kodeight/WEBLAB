export const floorFragmentShader = /* glsl */ `
uniform vec2 u_cells;
uniform float u_alpha;
uniform sampler2D u_reflTex;
uniform float u_hasRefl;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFar;

void main() {
  float fade = 1.0 - smoothstep(0.2, 0.95, vFar);
  if (fade < 0.005) {
    discard;
  }

  vec3 col = vec3(0.0);

  // Contact shadow under the ribbon
  col *= 1.0 - 0.55 * exp(-14.0 * abs(vFar));

  // Grid lines
  vec2 g = vec2(vUv.x * u_cells.x, vFar * u_cells.y);
  vec2 gridFrac = abs(fract(g) - 0.5);
  vec2 gridFw = fwidth(g);
  vec2 lineX = 1.0 - smoothstep(0.0, 1.5 * gridFw.x, gridFrac.x);
  vec2 lineY = 1.0 - smoothstep(0.0, 1.5 * gridFw.y, gridFrac.y);
  float line = max(lineX.x, lineY.x);

  // Hairlines at 8% white
  col += line * 0.08 * fade;

  // Reflection on lines
  if (u_hasRefl > 0.5 && line > 0.01) {
    vec2 reflUv = gl_FragCoord.xy / vec2(1920.0, 1080.0); // normalize screen UV
    vec4 reflColor = texture2D(u_reflTex, reflUv);
    float weight = vFar > 0.0 ? exp(-6.0 * vFar) : exp(2.2 * vFar);
    col += reflColor.rgb * line * 0.5 * weight * fade;
  }

  gl_FragColor = vec4(col, u_alpha * fade);
}
`;
