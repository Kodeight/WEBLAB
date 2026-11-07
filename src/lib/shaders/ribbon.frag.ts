export const ribbonFragmentShader = /* glsl */ `
uniform sampler2D u_mediaTex;
uniform sampler2D u_placeholderTex;
uniform sampler2D u_overlayTex;
uniform vec4 u_crop; // (offsetX, offsetY, scaleX, scaleY)
uniform float u_sheetD;
uniform float u_shade;
uniform float u_shadeS;
uniform float u_corner;
uniform float u_alpha;
uniform float u_hover;
uniform float u_loaded; // 0.0 to 1.0 transition
uniform vec2 u_res;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying float vZVal;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 d = abs(p) - b + vec2(r);
  return min(max(d.x, d.y), 0.0) + length(max(d, vec2(0.0))) - r;
}

void main() {
  // 1. Cover crop media UV
  vec2 mediaUv = u_crop.xy + vUv * u_crop.zw;
  
  // Sample both media and placeholder for smooth transition
  vec4 mediaColor = texture2D(u_mediaTex, mediaUv);
  vec4 placeholderColor = texture2D(u_placeholderTex, vUv);
  vec4 overlayColor = texture2D(u_overlayTex, vUv);

  // Cross-fade between placeholder and real media
  vec3 baseRgb = mix(placeholderColor.rgb, mediaColor.rgb, u_loaded);

  // Composite overlay over media (overlay is 100% transparent except for bottom gradient & caption)
  // The overlay contains the project title and button at the bottom
  vec3 rgb = mix(baseRgb, overlayColor.rgb, overlayColor.a);

  // 2. Depth darkening with site blue background color
  if (u_shade > 0.01) {
    float depth = clamp((u_sheetD - vZVal) / (2.0 * max(u_sheetD, 0.001)), 0.0, 1.0);
    rgb = mix(rgb, vec3(0.051, 0.075, 0.129), u_shade * 0.35 * pow(depth, u_shadeS));
  }

  // 3. Lighting & Sheen
  vec3 N = normalize(vNormal);
  vec3 L = normalize(vec3(-0.4, 0.5, 1.0));
  float NdotL = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
  rgb *= (1.0 - 0.12 * (1.0 - NdotL));

  // Specular sheen
  vec3 V = normalize(vec3(0.0, 0.0, 41.18) - vWorldPos);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 48.0) * 0.35;
  rgb += vec3(spec);

  // Hover subtle sheen highlight
  if (u_hover > 0.01) {
    rgb *= (1.0 + 0.08 * u_hover);
  }

  // 4. Signed-distance rounded corners in card aspect space
  float aspect = u_res.x / max(u_res.y, 0.001);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 b = vec2(aspect * 0.5, 0.5);
  float dist = sdRoundedBox(p, b, u_corner);

  float fw = fwidth(dist);
  float alphaMask = 1.0 - smoothstep(-fw, fw, dist);

  if (alphaMask < 0.005) {
    discard;
  }

  gl_FragColor = vec4(rgb, alphaMask * u_alpha);
}
`;
