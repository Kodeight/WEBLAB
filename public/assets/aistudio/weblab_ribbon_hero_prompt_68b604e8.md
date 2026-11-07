# REVERSE-ENGINEERED MASTER PROMPT: WEBLAB WebGL 3D Ribbon Hero

Use the prompt below in AI Studio or any LLM workspace to recreate the exact WebGL ribbon hero built for your portfolio.

---

```markdown
# PROMPT: WebGL 3D Ribbon Hero for Personal Portfolio

Recreate the exact single, full-screen, dark midnight portfolio hero with an interactive 3D WebGL card ribbon and perspective grid reflection floor using Three.js and custom GLSL ShaderMaterials.

---

## 1. IDENTITY & PORTFOLIO DATA PIPELINE

### Source of Truth
- Data Source: Real portfolio projects retrieved from `https://abdelhalimkouraba.netlify.app` (or your configured REST API `/api/projects`).
- Strictly NO demonstration projects, NO mock data arrays, NO Marika Lindfors content, and NO video loop texture swaps.
- Every project card on the WebGL ribbon must load real horizontal landscape desktop screenshots (aspect ratio >= 1.25).

### Project Model Properties
Each project record must contain:
- `id`: Unique string slug (e.g., `cloud-jets`, `eclipse`, `umi-lounge`).
- `title` / `caption`: Project title.
- `category`: Project classification.
- `technologies`: Tech stack string (e.g., `React // Tailwind // Node.js`).
- `description`: Project description.
- `desktopImage`: Full URL to horizontal landscape preview (e.g., `https://abdelhalimkouraba.netlify.app/cloudjets.webp`).
- `aspectRatio`: 1.777 (16:9 landscape aspect ratio).
- `url`: Live project destination URL.

---

## 2. WEBGL SCENE SETUP & CAMERA ARCHITECTURE

### Three.js Environment
- Three.js Version: `three@0.160.0`.
- Background Color: Deep Midnight Navy (`#0D1321` / `0x0D1321`).
- Color Space: `THREE.SRGBColorSpace`.
- Pixel Ratio: `Math.min(window.devicePixelRatio, 2)`.

### Camera & Perspective Settings
- `PerspectiveCamera`: Field of View `53.4°`, Aspect Ratio `window.innerWidth / window.innerHeight`, Near `0.1`, Far `2000`.
- Camera Position: `(0, 0, 41.18)`, looking at `(0, 0, 0)`.
- Mirror Camera: Secondary cloned camera mirrored under the reflection plane for real-time WebGL floor reflection rendering (`WebGLRenderTarget` at half resolution).

---

## 3. PERSPECTIVE GRID FLOOR & REFLECTION SHADER

### Geometry & Setup
- `PlaneGeometry(1, 1, 48, 24)` rotated `-Math.PI / 2` on X-axis.
- Placed dynamically under the card ribbon on desktop devices. Hidden on mobile (`vw <= 649px`).

### Floor Vertex Shader
```glsl
uniform float u_sheetW;
uniform float u_runO;
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFar;

void main() {
  vUv = uv;
  vec4 wPos = modelMatrix * vec4(position, 1.0);
  vFar = -wPos.z / max(0.0001, u_runO);
  float leanA = -0.12 * u_sheetW;
  float leanW = u_sheetW;
  if (abs(leanW) > 0.0001) {
    float s = clamp(wPos.x / leanW, -1.0, 1.0);
    float ramp = s * (1.5 - 0.5 * s * s);
    wPos.z += leanA * ramp;
  }
  vWorldPos = wPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * wPos;
}
```

### Floor Fragment Shader
```glsl
uniform float u_alpha;
uniform float u_sheetW;
uniform vec2 u_cells;
uniform mat4 u_reflectMatrix;
uniform sampler2D u_reflectTex;
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFar;

void main() {
  float fade = 1.0 - smoothstep(0.2, 0.95, vFar);
  float contact = 1.0 - 0.55 * exp(-14.0 * abs(vFar));
  vec2 g = vec2(vUv.x * u_cells.x, vFar * u_cells.y);
  vec2 fw = fwidth(g);
  vec2 f = abs(fract(g) - 0.5);
  float lineX = 1.0 - smoothstep(0.0, 1.5 * max(0.0001, fw.x), f.x);
  float lineY = 1.0 - smoothstep(0.0, 1.5 * max(0.0001, fw.y), f.y);
  float line = max(lineX, lineY);
  vec3 col = vec3(line * 0.08 * fade);
  vec3 wp = vWorldPos;
  float lightX = -0.6 * u_sheetW;
  wp.x -= (vWorldPos.x - lightX) * 0.35 * abs(vFar);
  vec4 rPos = u_reflectMatrix * vec4(wp, 1.0);
  vec2 rUv = (rPos.xy / max(0.0001, rPos.w)) * 0.5 + 0.5;
  float edges = smoothstep(0.0, 0.1, rUv.x) * smoothstep(1.0, 0.9, rUv.x) * smoothstep(0.0, 0.1, rUv.y) * smoothstep(1.0, 0.9, rUv.y);
  float weight = (vFar >= 0.0) ? exp(-6.0 * vFar) : exp(2.2 * vFar);
  vec4 refColor = texture2D(u_reflectTex, rUv);
  col += refColor.rgb * line * 0.5 * weight * edges * fade;
  col *= contact;
  gl_FragColor = vec4(col, u_alpha * fade);
}
```

---

## 4. PROJECT CARD GLSL SHADERS & 3D S-RIBBON DEFORMATION

### Card Geometry & Canvas Texture Overlay
- Geometry: `PlaneGeometry(1, 1, 96, 24)`.
- 2D Canvas Overlay Texture (`u_overlay`): Dynamic 2D canvas containing title typography ("Inter Tight"), dark rounded badge (`#0D1321`), and clean directional arrow `↗` / `+` icon mapped seamlessly onto each 3D card.

### Card Vertex Shader
```glsl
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
varying vec3 vWorldPos;
varying float vWx;
varying float vDome;

const float PI = 3.141592653589793;
const float BANK = -0.16;
const float REAR_Y = 0.1;
const float REAR_Z = 0.2;
const float VTWIST = 1.8;
const float TAIL = 1.0;
const float SHIFT = -0.2;

float calcShape(float q, float c) {
  return mix(1.0 - q * q, sin(PI * q), c) * exp(-TAIL * q * q);
}

float calcShapeSlope(float q, float c) {
  float bowl_prime = -2.0 * q * (1.0 + TAIL * (1.0 - q * q));
  float ess_prime = PI * cos(PI * q) - 2.0 * TAIL * q * sin(PI * q);
  return mix(bowl_prime, ess_prime, c) * exp(-q * q);
}

void main() {
  vUv = uv;
  vec2 qDome = 2.0 * uv - 1.0;
  float dome = max(0.0, 1.0 - qDome.x * qDome.x) * max(0.0, 1.0 - qDome.y * qDome.y);
  vDome = dome;
  vec3 pos = position;
  pos.z -= u_hover * u_dent * u_res.y * dome;
  vec4 wPos = modelMatrix * vec4(pos, 1.0);
  float wx = wPos.x;
  float wy = wPos.y;
  float wz = wPos.z;
  if (u_axis > 0.5) { float t = wx; wx = wy; wy = t; }
  float q = (wx / max(0.0001, u_sheetW)) * u_sheetT + SHIFT;
  float rollAngle = BANK * (calcShapeSlope(q, u_sheetC) / PI) * u_sheetC;
  if (u_sheetV > 0.0) {
    float signX = (wx >= 0.0) ? 1.0 : -1.0;
    rollAngle += VTWIST * u_sheetV * smoothstep(0.3, 0.9, abs(wx / max(0.0001, u_sheetW))) * signX;
  }
  float cosA = cos(rollAngle);
  float sinA = sin(rollAngle);
  float newY = wy * cosA - wz * sinA;
  float newZ = wy * sinA + wz * cosA;
  wy = newY; wz = newZ;
  wz += -u_sheetD * calcShape(q, u_sheetC);
  wy += u_diag * wx;
  if (u_sheetV > 0.0) {
    float m = 1.0 - smoothstep(-1.0, 0.3, wx / max(0.0001, u_sheetW));
    wy += REAR_Y * u_sheetW * u_sheetV * m;
    wz += REAR_Z * u_sheetW * u_sheetV * m;
  }
  if (abs(u_leanW) > 0.0001) {
    float s = clamp(wx / u_leanW, -1.0, 1.0);
    float ramp = s * (1.5 - 0.5 * s * s);
    wz += u_leanA * ramp;
  }
  vWx = wx;
  if (u_axis > 0.5) { float t2 = wx; wx = wy; wy = t2; }
  wPos.xyz = vec3(wx, wy, wz);
  vWorldPos = wPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * wPos;
}
```

### Card Fragment Shader
```glsl
uniform sampler2D u_media;
uniform sampler2D u_overlay;
uniform vec4 u_crop;
uniform float u_sheetW;
uniform float u_sheetD;
uniform float u_sheetT;
uniform float u_sheetC;
uniform float u_sheetV;
uniform float u_leanA;
uniform float u_leanW;
uniform float u_axis;
uniform float u_dent;
uniform float u_hover;
uniform float u_shade;
uniform float u_shadeS;
uniform float u_corner;
uniform float u_alpha;
uniform vec2 u_res;
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vWx;
varying float vDome;

const float PI = 3.141592653589793;
const float BANK = -0.16;
const float VTWIST = 1.8;
const float TAIL = 1.0;
const float SHIFT = -0.2;

float calcShapeFrag(float q, float c) {
  return mix(1.0 - q * q, sin(PI * q), c) * exp(-TAIL * q * q);
}

float calcShapeSlopeFrag(float q, float c) {
  float bowl_prime = -2.0 * q * (1.0 + TAIL * (1.0 - q * q));
  float ess_prime = PI * cos(PI * q) - 2.0 * TAIL * q * sin(PI * q);
  return mix(bowl_prime, ess_prime, c) * exp(-q * q);
}

void main() {
  vec2 mediaUv = u_crop.xy + vUv * u_crop.zw;
  vec4 media = texture2D(u_media, mediaUv);
  vec4 overlay = texture2D(u_overlay, vUv);
  vec3 rgb = mix(media.rgb, overlay.rgb, overlay.a);
  float q = (vWx / max(0.0001, u_sheetW)) * u_sheetT + SHIFT;
  float zVal = -u_sheetD * calcShapeFrag(q, u_sheetC);
  float depth = clamp((u_sheetD - zVal) / (2.0 * max(0.0001, u_sheetD)), 0.0, 1.0);
  depth = clamp(depth + u_hover * 0.15 * vDome, 0.0, 1.0);
  rgb = mix(rgb, vec3(0.05, 0.07, 0.12), u_shade * 0.8 * pow(depth, max(0.01, u_shadeS)));
  vec3 L = normalize(vec3(-0.4, 0.5, 1.0));
  float slopeVal = calcShapeSlopeFrag(q, u_sheetC);
  float dz_dx = -u_sheetD * slopeVal * (u_sheetT / max(0.0001, u_sheetW));
  if (abs(u_leanW) > 0.0001) {
    float s = clamp(vWx / u_leanW, -1.0, 1.0);
    float leanSlope = 1.5 * (1.0 - s * s);
    dz_dx += (u_leanA / u_leanW) * leanSlope;
  }
  vec2 qDome = 2.0 * vUv - 1.0;
  float d_dome_dx = -4.0 * qDome.x * max(0.0, 1.0 - qDome.y * qDome.y) / max(0.001, u_res.x);
  dz_dx -= u_hover * u_dent * u_res.y * d_dome_dx;
  float rollAngle = BANK * (slopeVal / PI) * u_sheetC;
  if (u_sheetV > 0.0) {
    float signX = (vWx >= 0.0) ? 1.0 : -1.0;
    rollAngle += VTWIST * u_sheetV * smoothstep(0.3, 0.9, abs(vWx / max(0.0001, u_sheetW))) * signX;
  }
  vec3 n = normalize(vec3(-dz_dx, sin(rollAngle), cos(rollAngle)));
  if (u_axis > 0.5) { n = vec3(n.y, n.x, n.z); }
  float ndotl = dot(n, L) * 0.5 + 0.5;
  rgb *= 1.0 - 0.12 * (1.0 - ndotl);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 hDir = normalize(L + viewDir);
  float spec = pow(max(0.0, dot(n, hDir)), 48.0) * 0.35;
  rgb += spec;
  float aspect = u_res.x / max(0.001, u_res.y);
  vec2 halfB = vec2(aspect * 0.5, 0.5) - vec2(u_corner);
  vec2 p = abs((vUv - 0.5) * vec2(aspect, 1.0)) - halfB;
  float dist = length(max(p, 0.0)) + min(max(p.x, p.y), 0.0) - u_corner;
  float fw = fwidth(dist);
  float alphaCorner = 1.0 - smoothstep(0.0, max(0.0001, fw), dist);
  float alpha = alphaCorner * u_alpha;
  gl_FragColor = vec4(rgb, alpha);
}
```

---

## 5. VIRTUAL SCROLL PHYSICS & MOBILE STACK RESPONSIVENESS

1. **Virtual Scroll Mechanics**:
   - Captures wheel, touch drag, and key events.
   - Updates target scroll position with smooth momentum easing.
   - Dynamic velocity deepening: faster scroll increases `curD` depth displacement and `curV` twist angle.
   - Continuous looping curve layout: seamless wrapping when sliding past bounds.

2. **Mobile Device Adaptability**:
   - On screens `<= 649px`: switches from horizontal 3D curve to vertical looping stack (`u_axis = 1.0`, `u_sheetC = 0.0`).
   - Floor mesh is set to `visible = false` on mobile.

3. **Smooth Scroll-Fade Listener**:
   - Listens to document scroll. When scrolling past 40% of hero height (`window.scrollY > 0.4 * window.innerHeight`), smoothly fades `canvas.style.opacity` to `0` and sets `pointer-events: none` to prevent interference with downstream sections.

4. **Card Hover Denting & Navigation**:
   - Raycasts pointer NDC coords against warped card bounding boxes in world space.
   - Triggers dent deformation (`u_hover`) and changes mouse cursor to `pointer`.
   - On card click, navigates directly to the project's detail page (`/work/${card.slug}`) or external URL.
```

Description: Create master prompt file for reverse engineering the WebGL 3D Ribbon Hero without Marika projects, customized for Abdelhalim Kouraba's portfolio.
TargetFile: /.aistudio/artifacts/brain/54d60bcd-caed-449d-901a-a84987531a9a/weblab_ribbon_hero_prompt.md
Overwrite: true
