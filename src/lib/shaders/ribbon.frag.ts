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
  
  // Sample media texture, placeholder, and text overlay
  vec4 mediaColor = texture2D(u_mediaTex, mediaUv);
  vec4 placeholderColor = texture2D(u_placeholderTex, vUv);
  vec4 overlayColor = texture2D(u_overlayTex, vUv);

  // Blend from solid midnight placeholder to project image at 100% original brightness and colors
  vec3 baseMedia = mix(placeholderColor.rgb, mediaColor.rgb, u_loaded);

  // Combine title text and pill icon overlay
  vec3 rgb = mix(baseMedia, overlayColor.rgb, overlayColor.a);

  // 2. Signed-distance rounded corners in card aspect space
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
  #include <colorspace_fragment>
}
`;
