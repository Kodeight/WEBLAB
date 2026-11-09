import * as THREE from 'three';
import { Project } from '../../types/portfolio';
import { ribbonVertexShader } from '../../lib/shaders/ribbon.vert';
import { ribbonFragmentShader } from '../../lib/shaders/ribbon.frag';
import { floorVertexShader } from '../../lib/shaders/floor.vert';
import { floorFragmentShader } from '../../lib/shaders/floor.frag';

export interface RibbonSceneOptions {
  container: HTMLElement;
  projects: Project[];
  onProjectClick: (project: Project) => void;
  onHoverChange: (project: Project | null) => void;
  onLoadProgress: (loaded: number, total: number) => void;
}

interface CardItem {
  project: Project;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  material: THREE.ShaderMaterial;
  width: number;
  height: number;
  aspect: number;
  baseOffset: number;
  hoverValue: number;
  loadedValue: number;
  targetLoadedValue: number;
  overlayCanvas: HTMLCanvasElement;
  overlayTexture: THREE.CanvasTexture;
  posterTexture: THREE.Texture;
  placeholderTexture: THREE.Texture;
}

export class RibbonScene {
  private container: HTMLElement;
  private projects: Project[];
  private onProjectClick: (project: Project) => void;
  private onHoverChange: (project: Project | null) => void;
  private onLoadProgress: (loaded: number, total: number) => void;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;

  private cards: CardItem[] = [];
  private floorMesh?: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private floorMaterial?: THREE.ShaderMaterial;

  private isMobile = false;
  private unitU = 1;
  private totalStripLength = 0;
  private cardHeightPx = 380;
  private gapPx = 18;

  // Physics state
  private target = 0;
  private current = 0;
  private pendingWheel = 0;
  private lastWheelTime = 0;
  private smoothDeform = 0;

  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragLastPos = 0;
  private pointerIsActive = false;

  private hoveredCard: CardItem | null = null;
  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2(-1000, -1000);

  private animFrameId = 0;
  private clock = new THREE.Clock();
  private isDestroyed = false;

  private textureLoader = new THREE.TextureLoader();
  private sharedGeometry!: THREE.PlaneGeometry;

  // Floor reflection render target
  private reflTarget?: THREE.WebGLRenderTarget;
  private reflCamera?: THREE.PerspectiveCamera;

  constructor(options: RibbonSceneOptions) {
    this.container = options.container;
    this.projects = options.projects;
    this.onProjectClick = options.onProjectClick;
    this.onHoverChange = options.onHoverChange;
    this.onLoadProgress = options.onLoadProgress;

    this.initThree();
    this.initCards();
    // this.initFloor(); // Disabled temporarily as per request
    this.bindEvents();
    this.onResize();
    this.animate();
  }

  private initThree() {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.isMobile = width <= 649;
    this.unitU = this.isMobile ? width / 390 : width / 1500;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0D1321);

    // Exact Marika camera setup: PerspectiveCamera(53.4, aspect, 0.1, 2000) at (0, 0, 41.18)
    this.camera = new THREE.PerspectiveCamera(53.4, width / height, 0.1, 2000);
    this.camera.position.set(0, 0, 41.18);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.container.appendChild(this.renderer.domElement);

    // Reflection camera clone
    this.reflCamera = this.camera.clone();
    this.reflTarget = new THREE.WebGLRenderTarget(
      Math.floor(width / 2),
      Math.floor(height / 2),
      {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
      }
    );

    // Shared plane geometry with 96x24 subdivisions
    this.sharedGeometry = new THREE.PlaneGeometry(1, 1, 96, 24);
  }

  private createOverlayCanvas(
    title: string,
    widthPx: number,
    heightPx: number,
    isPhone: boolean,
    uUnit: number
  ): { canvas: HTMLCanvasElement; texture: THREE.CanvasTexture } {
    const dpr = Math.min(window.devicePixelRatio, 2);
    const scale = (2 * dpr) / 1.5;

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(128, Math.floor(widthPx * scale));
    canvas.height = Math.max(128, Math.floor(heightPx * scale));

    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);

    const fontU = isPhone ? 15 * uUnit : 18 * uUnit;
    const fontSize = Math.max(12, fontU);
    const insetLeft = isPhone ? 14 * uUnit : 20 * uUnit;
    const insetRight = isPhone ? 14 * uUnit : 20 * uUnit;
    const insetBottom = isPhone ? 12 * uUnit : 14 * uUnit;

    const textY = heightPx - insetBottom - fontSize * 0.5;

    // Project title on the left with high-legibility dark shadow (no full or bottom gradient overlay)
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${fontSize}px "Inter Tight", "Inter", sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.fillText(title, insetLeft, textY);

    // Reset shadow for button
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;

    // Pill button icon on the right
    const pillRadius = (isPhone ? 13 : 14) * uUnit;
    const pillCenterX = widthPx - insetRight - pillRadius;
    const pillCenterY = textY;

    ctx.beginPath();
    ctx.arc(pillCenterX, pillCenterY, pillRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(13, 19, 33, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = Math.max(1, 1 * uUnit);
    ctx.stroke();

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(1.5, 1.5 * uUnit);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const arm = 4.2 * uUnit;
    if (!isPhone) {
      // "+" icon
      ctx.beginPath();
      ctx.moveTo(pillCenterX - arm, pillCenterY);
      ctx.lineTo(pillCenterX + arm, pillCenterY);
      ctx.moveTo(pillCenterX, pillCenterY - arm);
      ctx.lineTo(pillCenterX, pillCenterY + arm);
      ctx.stroke();
    } else {
      // "->" arrow icon
      ctx.beginPath();
      ctx.moveTo(pillCenterX - arm, pillCenterY);
      ctx.lineTo(pillCenterX + arm, pillCenterY);
      ctx.moveTo(pillCenterX + 0.1 * arm, pillCenterY - 0.7 * arm);
      ctx.lineTo(pillCenterX + arm, pillCenterY);
      ctx.lineTo(pillCenterX + 0.1 * arm, pillCenterY + 0.7 * arm);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    if (this.renderer) {
      texture.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
    }

    return { canvas, texture };
  }

  private createPlaceholderPoster(): THREE.Texture {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 750;
    const ctx = canvas.getContext('2d')!;

    // Clean neutral solid dark tone matching background (NO diagonal gradient, NO light/white sheens)
    ctx.fillStyle = '#0D1321';
    ctx.fillRect(0, 0, 1280, 750);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  private calculateCoverCrop(cardAspect: number, mediaAspect: number): THREE.Vector4 {
    let scaleX = 1.0;
    let scaleY = 1.0;
    if (cardAspect > mediaAspect) {
      scaleY = mediaAspect / cardAspect;
    } else {
      scaleX = cardAspect / mediaAspect;
    }
    const offsetX = (1.0 - scaleX) * 0.5;
    const offsetY = (1.0 - scaleY) * 0.5;
    return new THREE.Vector4(offsetX, offsetY, scaleX, scaleY);
  }

  private initCards() {
    let runningOffset = 0;
    const total = this.projects.length;
    let loadedCount = 0;

    this.projects.forEach((project, index) => {
      const aspect = project.aspectRatio || 16 / 10;
      const initialH = 391;
      const initialW = initialH * aspect;

      const placeholderTex = this.createPlaceholderPoster();
      const { canvas: overlayCanvas, texture: overlayTex } = this.createOverlayCanvas(
        project.title,
        initialW,
        initialH,
        this.isMobile,
        this.unitU
      );

      const material = new THREE.ShaderMaterial({
        vertexShader: ribbonVertexShader,
        fragmentShader: ribbonFragmentShader,
        uniforms: {
          u_mediaTex: { value: placeholderTex },
          u_placeholderTex: { value: placeholderTex },
          u_overlayTex: { value: overlayTex },
          u_crop: { value: this.calculateCoverCrop(aspect, 1.6) },
          u_sheetW: { value: 33 },
          u_sheetD: { value: 6.6 },
          u_sheetT: { value: 1.15 },
          u_sheetC: { value: 1.0 },
          u_sheetP: { value: 1.0 },
          u_sheetV: { value: 0.0 },
          u_leanA: { value: -4.0 },
          u_leanW: { value: 33.0 },
          u_diag: { value: 0.03 },
          u_axis: { value: 0.0 },
          u_dent: { value: 0.035 },
          u_shade: { value: 0.0 },
          u_shadeS: { value: 0.0 },
          u_corner: { value: 20 / initialH },
          u_hover: { value: 0.0 },
          u_loaded: { value: 0.0 },
          u_res: { value: new THREE.Vector2(initialW, initialH) },
          u_alpha: { value: 1.0 },
        },
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(this.sharedGeometry, material);
      mesh.frustumCulled = false;
      mesh.userData = { index, project };
      this.scene.add(mesh);

      const cardItem: CardItem = {
        project,
        mesh,
        material,
        width: initialW,
        height: initialH,
        aspect,
        baseOffset: runningOffset,
        hoverValue: 0,
        loadedValue: 0,
        targetLoadedValue: 0,
        overlayCanvas,
        overlayTexture: overlayTex,
        posterTexture: placeholderTex,
        placeholderTexture: placeholderTex,
      };

      this.cards.push(cardItem);
      runningOffset += initialW + 18;

      // Load project desktop preview image
      if (project.desktopImage) {
        this.textureLoader.load(
          project.desktopImage,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.generateMipmaps = true;
            if (this.renderer) {
              tex.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
              try {
                this.renderer.initTexture(tex);
              } catch {}
            }
            
            // Set the final texture as the media texture
            material.uniforms.u_mediaTex.value = tex;
            
            if (tex.image && tex.image.width && tex.image.height) {
              const mediaAspect = tex.image.width / tex.image.height;
              material.uniforms.u_crop.value = this.calculateCoverCrop(cardItem.aspect, mediaAspect);
            }
            
            // Set loaded state immediately at 100% full brightness
            cardItem.targetLoadedValue = 1.0;
            cardItem.loadedValue = 1.0;
            material.uniforms.u_loaded.value = 1.0;
            material.needsUpdate = true;
            cardItem.posterTexture = tex;

            loadedCount++;
            this.onLoadProgress(loadedCount, total);
          },
          undefined,
          (err) => {
            console.warn(`[WEBLAB Hero] Failed texture load for project "${project.title}":`, err);
            cardItem.targetLoadedValue = 1.0;
            cardItem.loadedValue = 1.0;
            material.uniforms.u_loaded.value = 1.0;
            loadedCount++;
            this.onLoadProgress(loadedCount, total);
          }
        );
      } else {
        loadedCount++;
        this.onLoadProgress(loadedCount, total);
      }
    });

    this.totalStripLength = runningOffset;
  }

  private initFloor() {
    const floorGeo = new THREE.PlaneGeometry(1, 1, 48, 24);
    this.floorMaterial = new THREE.ShaderMaterial({
      vertexShader: floorVertexShader,
      fragmentShader: floorFragmentShader,
      uniforms: {
        u_leanA: { value: 0 },
        u_leanW: { value: 0 },
        u_floorO: { value: 120 },
        u_cells: { value: new THREE.Vector2(40, 20) },
        u_alpha: { value: 0.9 },
        u_reflTex: { value: null },
        u_hasRefl: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    this.floorMesh = new THREE.Mesh(floorGeo, this.floorMaterial);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.scene.add(this.floorMesh);
  }

  private onResize = () => {
    if (!this.container || this.isDestroyed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.isMobile = width <= 649;
    this.unitU = this.isMobile ? width / 390 : width / 1500;

    // Camera perspective: PerspectiveCamera(53.4, aspect, 0.1, 2000) at (0, 0, 41.18)
    this.camera.aspect = width / height;
    this.camera.fov = 53.4;
    this.camera.position.set(0, 0, 41.18);
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
    this.reflTarget?.setSize(Math.floor(width / 2), Math.floor(height / 2));

    // World size conversion factors on z = 0
    const H = Math.tan((53.4 / 2) * (Math.PI / 180)) * 41.18; // ≈ 20.71
    const W = H * (width / height);
    const k = (2 * H) / height;

    if (this.isMobile) {
      // Phone: Card width = vw - 40u, Height = width / aspect
      this.gapPx = 20 * this.unitU;
    } else {
      // Desktop: Card height = min(0.435 * vh, 550u)
      this.cardHeightPx = Math.min(0.435 * height, 550 * this.unitU);
      this.gapPx = 10 * this.unitU;
    }

    let runningOffset = 0;
    this.cards.forEach((card) => {
      if (this.isMobile) {
        card.width = width - 40 * this.unitU;
        card.height = card.width / card.aspect;
      } else {
        card.height = this.cardHeightPx;
        card.width = card.height * card.aspect;
      }

      card.baseOffset = runningOffset;
      runningOffset += (this.isMobile ? card.height : card.width) + this.gapPx;

      // World dimensions
      const worldW = card.width * k;
      const worldH = card.height * k;

      card.mesh.scale.set(worldW, worldH, 1);
      card.material.uniforms.u_res.value.set(worldW, worldH);
      card.material.uniforms.u_sheetW.value = W;
      card.material.uniforms.u_sheetT.value = this.isMobile ? 1.0 : 1.15;
      card.material.uniforms.u_sheetC.value = this.isMobile ? 0.0 : 1.0;
      card.material.uniforms.u_axis.value = this.isMobile ? 1.0 : 0.0;
      card.material.uniforms.u_leanA.value = this.isMobile ? 0.0 : -0.12 * W;
      card.material.uniforms.u_leanW.value = this.isMobile ? 0.0 : W;
      card.material.uniforms.u_diag.value = this.isMobile ? 0.0 : 0.03;
      card.material.uniforms.u_shade.value = 0.0;
      card.material.uniforms.u_shadeS.value = 0.0;
      card.material.uniforms.u_corner.value = (this.isMobile ? 15 * this.unitU : 20 * this.unitU) / card.height;

      // Re-create overlay canvas texture at new size
      card.overlayTexture.dispose();
      const { canvas, texture } = this.createOverlayCanvas(
        card.project.title,
        card.width,
        card.height,
        this.isMobile,
        this.unitU
      );
      card.overlayCanvas = canvas;
      card.overlayTexture = texture;
      card.material.uniforms.u_overlayTex.value = texture;
    });

    this.totalStripLength = runningOffset;

    // Floor placement on desktop
    if (this.floorMesh && this.floorMaterial) {
      if (this.isMobile) {
        this.floorMesh.visible = false;
      } else {
        this.floorMesh.visible = true;
        const cardWorldH = this.cardHeightPx * k;
        const floorY = -cardWorldH / 2 - 0.06 * H;
        const o = 6 * H;
        const nearEdge = Math.min(41.18 * (1.0 - Math.abs(floorY) / H) + 0.2 * H, 41.18 * 0.8);

        this.floorMesh.scale.set(W * 8, nearEdge + o, 1);
        this.floorMesh.position.set(0, floorY, (nearEdge - o) / 2);

        this.floorMaterial.uniforms.u_leanA.value = -0.12 * W;
        this.floorMaterial.uniforms.u_leanW.value = W;
        this.floorMaterial.uniforms.u_floorO.value = o;
        this.floorMaterial.uniforms.u_cells.value.set((W * 8) / (0.22 * H), o / (0.22 * H));
      }
    }
  };

  public getMaxScroll(): number {
    if (this.cards.length <= 1) return 0;
    const lastCard = this.cards[this.cards.length - 1];
    return lastCard.baseOffset;
  }

  public getTargetScroll(): number {
    return this.target;
  }

  public getCurrentScroll(): number {
    return this.current;
  }

  public pushScroll(delta: number): boolean {
    if (this.isMobile) {
      const maxScroll = this.getMaxScroll();
      const newTarget = Math.max(0, Math.min(maxScroll, this.target + delta));
      const moved = Math.abs(newTarget - this.target) > 0.01;
      this.target = newTarget;
      return moved;
    } else {
      // Desktop infinite loop: cap maximum lead between target and current to prevent velocity runaway
      const maxLead = Math.max(this.cardHeightPx * 2.0, 750);
      this.target = Math.max(
        this.current - maxLead,
        Math.min(this.current + maxLead, this.target + delta)
      );
      return true;
    }
  }

  public setScrollProgress(progress: number) {
    const maxScroll = this.getMaxScroll();
    this.target = Math.max(0, Math.min(maxScroll, progress * maxScroll));
  }

  public nextProject() {
    const step = this.cards[0] ? (this.isMobile ? this.cards[0].height + this.gapPx : this.cards[0].width + this.gapPx) : 380;
    this.pushScroll(step);
  }

  public prevProject() {
    const step = this.cards[0] ? (this.isMobile ? this.cards[0].height + this.gapPx : this.cards[0].width + this.gapPx) : 380;
    this.pushScroll(-step);
  }

  private onWheel = (e: WheelEvent) => {
    if (e.ctrlKey) return;
    const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    let delta = rawDelta;

    if (e.deltaMode === 1) delta *= 16;
    else if (e.deltaMode === 2) delta = Math.sign(rawDelta) * 120;

    const clamped = Math.max(-120, Math.min(120, delta));
    this.pushScroll(clamped);
  };

  private onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.pointerIsActive = true;
    this.isDragging = false;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.dragLastPos = this.isMobile ? e.clientY : e.clientX;

    if (e.pointerType === 'mouse') {
      this.isDragging = true;
      try {
        (this.container as HTMLElement).setPointerCapture?.(e.pointerId);
      } catch {}
    }
  };

  private onPointerMove = (e: PointerEvent) => {
    const rect = this.container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.mouse.set(x, y);

    if (!this.pointerIsActive) return;

    if (this.isDragging) {
      const currentPos = this.isMobile ? e.clientY : e.clientX;
      const delta = (this.dragLastPos - currentPos) * 2.5;
      this.dragLastPos = currentPos;
      this.pushScroll(delta);
    }
  };

  private onPointerUp = (e: PointerEvent) => {
    this.pointerIsActive = false;
    this.isDragging = false;
    try {
      (this.container as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {}
  };

  private onWindowScroll = () => {
    // Window scroll is handled by sticky hero container scroll progress listener
  };

  private onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      this.prevProject();
    } else if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      this.nextProject();
    }
  };

  private bindEvents() {
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('scroll', this.onWindowScroll, { passive: true });
    this.container.addEventListener('pointerdown', this.onPointerDown);
    this.container.addEventListener('pointermove', this.onPointerMove);
    this.container.addEventListener('pointerup', this.onPointerUp);
    this.container.addEventListener('pointercancel', this.onPointerUp);
    window.addEventListener('keydown', this.onKeyDown);
  }

  private animate = () => {
    if (this.isDestroyed) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);

    // Easing pending wheel pool with frame-rate independent exponential decay
    if (Math.abs(this.pendingWheel) > 0.01) {
      const step = this.pendingWheel * (1.0 - Math.exp(-12.0 * dt));
      this.pushScroll(step);
      this.pendingWheel -= step;
    } else {
      this.pendingWheel = 0;
    }

    // Frame-rate independent exponential damping toward target position
    const dampingRate = 7.2;
    const diff = (this.target - this.current) * (1.0 - Math.exp(-dampingRate * dt));

    // Enforce strict maximum scroll speed (2200 px/sec) to prevent chaotic acceleration
    const maxSpeed = 2200;
    const maxFrameStep = maxSpeed * dt;
    const clampedStep = Math.max(-maxFrameStep, Math.min(maxFrameStep, diff));
    this.current += clampedStep;

    // Controlled velocity calculation
    const currentVel = Math.abs(clampedStep) / Math.max(dt, 0.001);
    const normVel = Math.min(1.0, currentVel / maxSpeed);

    // Smooth dynamic deformation with exponential decay to prevent scale/shape spikes
    this.smoothDeform += (normVel - this.smoothDeform) * (1.0 - Math.exp(-6.0 * dt));

    const vh = this.container.clientHeight || window.innerHeight;
    const vw = this.container.clientWidth || window.innerWidth;
    const H = Math.tan((53.4 / 2) * (Math.PI / 180)) * 41.18;
    const W = H * (vw / vh);
    const k = (2 * H) / vh;

    // Stable 3D ribbon curve: retains subtle dynamic depth without card ballooning
    const currentD = this.isMobile
      ? H * 0.18
      : W * 0.18 * (1.0 + 0.15 * this.smoothDeform);

    const currentV = this.isMobile ? 0.0 : 0.25 * this.smoothDeform;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const cardMeshes = this.cards.map((c) => c.mesh);
    const intersects = this.raycaster.intersectObjects(cardMeshes);
    let hitCard: CardItem | null = null;
    if (intersects.length > 0 && !this.isMobile && !this.isDragging) {
      hitCard = this.cards.find((c) => c.mesh === intersects[0].object) || null;
    }

    if (hitCard !== this.hoveredCard) {
      this.hoveredCard = hitCard;
      this.onHoverChange(hitCard ? hitCard.project : null);
      this.container.style.cursor = hitCard ? 'pointer' : 'default';
    }

    const L = Math.max(this.totalStripLength, 1);
    const boundsLeft = - (L - (this.isMobile ? vh : vw)) / 2;
    this.cards.forEach((card) => {
      let worldPos = 0;

      if (this.isMobile) {
        // Mobile linear positioning: first card sits cleanly below navbar with no blank gap
        const worldH = card.height * k;
        const startY = H - (76 * k) - (worldH / 2);
        const rawOffset = card.baseOffset - this.current;
        worldPos = rawOffset * k;
        card.mesh.position.set(0, startY - worldPos, 0);
      } else {
        // Desktop continuous infinite horizontal loop
        const rawOffset = card.baseOffset - this.current;
        const wrappedPx = (((rawOffset - boundsLeft) % L) + L) % L + boundsLeft;
        worldPos = wrappedPx * k;
        card.mesh.position.set(worldPos, 0, 0);
      }

      const viewLimit = this.isMobile ? H * 3.5 : W * 3.5;
      const isVisible = Math.abs(worldPos) < viewLimit;
      card.mesh.visible = isVisible;

      if (isVisible) {
        // Smooth transitions for hover and loading
        const targetHover = this.hoveredCard === card ? 1.0 : 0.0;
        card.hoverValue += (targetHover - card.hoverValue) * (1.0 - Math.exp(-8.0 * dt));

        // Loading cross-fade transition
        if (card.loadedValue < card.targetLoadedValue) {
          card.loadedValue += (card.targetLoadedValue - card.loadedValue) * (1.0 - Math.exp(-4.0 * dt));
          if (card.targetLoadedValue - card.loadedValue < 0.001) {
            card.loadedValue = card.targetLoadedValue;
          }
        }

        card.material.uniforms.u_sheetD.value = currentD;
        card.material.uniforms.u_sheetV.value = currentV;
        card.material.uniforms.u_shade.value = 0.0;
        card.material.uniforms.u_shadeS.value = 0.0;
        card.material.uniforms.u_hover.value = card.hoverValue;
        card.material.uniforms.u_loaded.value = card.loadedValue;
        card.material.uniforms.u_alpha.value = 1.0;
      }
    });

    // Render floor reflection pass on desktop
    if (this.floorMesh && this.floorMaterial && !this.isMobile && this.reflTarget && this.reflCamera) {
      this.floorMesh.visible = false;
      this.renderer.setRenderTarget(this.reflTarget);
      this.renderer.render(this.scene, this.reflCamera);

      this.floorMesh.visible = true;
      this.renderer.setRenderTarget(null);
      this.floorMaterial.uniforms.u_reflTex.value = this.reflTarget.texture;
      this.floorMaterial.uniforms.u_hasRefl.value = 1.0;
    }

    this.renderer.render(this.scene, this.camera);
  };

  public destroy() {
    this.isDestroyed = true;
    cancelAnimationFrame(this.animFrameId);

    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.onWindowScroll);
    this.container.removeEventListener('wheel', this.onWheel);
    this.container.removeEventListener('pointerdown', this.onPointerDown);
    this.container.removeEventListener('pointermove', this.onPointerMove);
    this.container.removeEventListener('pointerup', this.onPointerUp);
    this.container.removeEventListener('pointercancel', this.onPointerUp);
    window.removeEventListener('keydown', this.onKeyDown);

    this.sharedGeometry.dispose();
    this.cards.forEach((card) => {
      card.material.uniforms.u_mediaTex.value?.dispose?.();
      card.overlayTexture.dispose();
      card.placeholderTexture.dispose();
      card.material.dispose();
    });
    this.floorMaterial?.dispose();
    this.floorMesh?.geometry.dispose();
    this.reflTarget?.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
