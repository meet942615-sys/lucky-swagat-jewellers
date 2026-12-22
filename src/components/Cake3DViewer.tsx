import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  AlertCircle,
  Box,
  Maximize2,
  MessageCircle,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface Cake3DViewerProps {
  cakeModel: string;
  productName: string;
  startingPrice: number;
  currency: string;
  fallbackImage: string;
  whatsappUrl: string;
  onClose: () => void;
}

type ViewerStatus = 'loading' | 'ready' | 'error';

const DEFAULT_CAMERA_OFFSET = new THREE.Vector3(2.35, 1.85, 2.75);
const MIN_ZOOM_DISTANCE = 1.65;
const MAX_ZOOM_DISTANCE = 5.4;

function disposeSceneObject(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of materials) {
        if (!mat) continue;
        for (const value of Object.values(mat)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}

export function Cake3DViewer({
  cakeModel,
  productName,
  startingPrice,
  currency,
  fallbackImage,
  whatsappUrl,
  onClose,
}: Cake3DViewerProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [status, setStatus] = useState<ViewerStatus>('loading');
  const [progress, setProgress] = useState<number>(8);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.72, 0));
  const defaultCamPosRef = useRef<THREE.Vector3>(DEFAULT_CAMERA_OFFSET.clone());
  const requestRenderRef = useRef<() => void>(() => {});

  // Lock body scroll while viewer is open & bind Escape
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      }
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [onClose]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    setStatus('loading');
    setProgress(10);
    setErrorMessage('');

    // Probe software WebGL renderer to stay smooth in headless / software GPUs
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const glProbe =
        probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!glProbe) {
        setStatus('error');
        setErrorMessage('Interactive 3D rendering is not supported on this browser.');
        return;
      }
      const dbg = glProbe.getExtension('WEBGL_debug_renderer_info');
      const rendererName = dbg
        ? String(glProbe.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
        : '';
      isSoftwareGl =
        /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
    } catch {
      isSoftwareGl = false;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? 'low-power' : 'high-performance',
        alpha: false,
      });
    } catch {
      setStatus('error');
      setErrorMessage('Could not initialize the 3D viewer context.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 280);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.setAttribute('aria-label', `Interactive 3D view of ${productName}`);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4efe9);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.copy(DEFAULT_CAMERA_OFFSET);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.9;
    controls.enablePan = false;
    controls.minDistance = MIN_ZOOM_DISTANCE;
    controls.maxDistance = MAX_ZOOM_DISTANCE;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    controls.target.copy(defaultTargetRef.current);
    controls.update();
    controlsRef.current = controls;

    // Warm studio 3-point lighting
    const hemiLight = new THREE.HemisphereLight(0xfff9f2, 0xd8c8b8, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ec, 1.9);
    keyLight.position.set(3.2, 5.2, 3.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.2;
      keyLight.shadow.camera.bottom = -2.2;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf3e8dc, 0.95);
    rimLight.position.set(-3.4, 2.8, -2.6);
    scene.add(rimLight);

    // Subtle tabletop ground disc
    const tablePlaneGeo = new THREE.CircleGeometry(3.2, 64);
    const tablePlaneMat = isSoftwareGl
      ? new THREE.MeshBasicMaterial({ color: 0xece4da })
      : new THREE.ShadowMaterial({ opacity: 0.16 });
    const tablePlane = new THREE.Mesh(tablePlaneGeo, tablePlaneMat);
    tablePlane.rotation.x = -Math.PI / 2;
    tablePlane.position.y = 0;
    tablePlane.receiveShadow = !isSoftwareGl;
    scene.add(tablePlane);

    // On-demand render scheduler with software WebGL fence gating
    let rafId = 0;
    let renderRequested = false;
    let frameInFlight = false;

    const afterDraw = (done: () => void) => {
      if (!isSoftwareGl) {
        done();
        return;
      }
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl?.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        requestAnimationFrame(done);
        return;
      }
      gl.flush();
      let polls = 0;
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        polls += 1;
        const waitStatus = gl.clientWaitSync(sync, 0, 0);
        if (
          waitStatus === gl.ALREADY_SIGNALED ||
          waitStatus === gl.CONDITION_SATISFIED ||
          waitStatus === gl.WAIT_FAILED ||
          polls >= 3
        ) {
          gl.deleteSync(sync);
          done();
        } else {
          requestAnimationFrame(poll);
        }
      };
      requestAnimationFrame(poll);
    };

    const drawFrame = () => {
      if (disposed) return;
      renderRequested = false;
      frameInFlight = true;

      if (controls.enableDamping) {
        const changed = controls.update();
        if (changed) {
          requestRender();
        }
      }
      renderer.render(scene, camera);

      afterDraw(() => {
        frameInFlight = false;
        if (renderRequested && !disposed) {
          scheduleFrame();
        }
      });
    };

    const scheduleFrame = () => {
      if (disposed || rafId !== 0) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        drawFrame();
      });
    };

    const requestRender = () => {
      if (disposed) return;
      renderRequested = true;
      if (!frameInFlight) {
        scheduleFrame();
      }
    };
    requestRenderRef.current = requestRender;

    controls.addEventListener('change', requestRender);

    // Load GLB/GLTF cake model
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let loadedModel: THREE.Object3D | null = null;

    gltfLoader.load(
      cakeModel,
      (gltf) => {
        if (disposed) {
          disposeSceneObject(gltf.scene);
          return;
        }
        const root = gltf.scene;
        loadedModel = root;

        // Normalize scale & center cleanly on tabletop
        const rawBox = new THREE.Box3().setFromObject(root);
        const rawSize = new THREE.Vector3();
        rawBox.getSize(rawSize);
        const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z, 0.001);
        const scale = 2.05 / maxDim;
        root.scale.setScalar(scale);
        root.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(root);
        const center = new THREE.Vector3();
        scaledBox.getCenter(center);

        root.position.x -= center.x;
        root.position.z -= center.z;
        root.position.y -= scaledBox.min.y;
        root.updateMatrixWorld(true);

        const finalBox = new THREE.Box3().setFromObject(root);
        const finalSize = new THREE.Vector3();
        finalBox.getSize(finalSize);

        root.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = !isSoftwareGl;
            child.receiveShadow = !isSoftwareGl;
          }
        });

        scene.add(root);

        const targetY = Math.max(finalSize.y * 0.48, 0.5);
        const currentAspect = container.clientWidth / Math.max(container.clientHeight, 1);
        const portraitDistScale = currentAspect < 0.85 ? 1.52 : 1.0;
        defaultTargetRef.current.set(0, targetY, 0);
        defaultCamPosRef.current.set(
          2.25 * portraitDistScale,
          targetY + 1.12 * portraitDistScale,
          2.55 * portraitDistScale
        );

        controls.target.copy(defaultTargetRef.current);
        camera.position.copy(defaultCamPosRef.current);
        controls.update();

        renderer.render(scene, camera);
        setProgress(100);
        setStatus('ready');
        requestRender();
      },
      (xhr) => {
        if (disposed) return;
        if (xhr.total && xhr.total > 0) {
          const pct = Math.min(96, Math.max(12, Math.round((xhr.loaded / xhr.total) * 100)));
          setProgress(pct);
        }
      },
      () => {
        if (disposed) return;
        setStatus('error');
        setErrorMessage(
          'Unable to load the 3D cake model right now. Showing standard studio preview below.'
        );
      }
    );

    let lastW = width;
    let lastH = height;
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.round(Math.max(entry.contentRect.width, 280));
        const h = Math.round(Math.max(entry.contentRect.height, 260));
        if (w === lastW && h === lastH) continue;
        lastW = w;
        lastH = h;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        renderer.render(scene, camera);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    // Initial clear render before model finishes streaming
    requestRender();

    return () => {
      disposed = true;
      if (rafId !== 0) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      dracoLoader.dispose();
      if (loadedModel) {
        scene.remove(loadedModel);
        disposeSceneObject(loadedModel);
      }
      tablePlaneGeo.dispose();
      tablePlaneMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cakeModel, productName]);

  const handleZoomStep = useCallback((direction: 'in' | 'out') => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    const offset = camera.position.clone().sub(controls.target);
    const currentDist = offset.length();
    const factor = direction === 'in' ? 0.8 : 1.25;
    const nextDist = THREE.MathUtils.clamp(
      currentDist * factor,
      MIN_ZOOM_DISTANCE,
      MAX_ZOOM_DISTANCE
    );
    offset.setLength(nextDist);
    camera.position.copy(controls.target).add(offset);
    controls.update();
    requestRenderRef.current();
  }, []);

  const handleResetView = useCallback(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    controls.target.copy(defaultTargetRef.current);
    camera.position.copy(defaultCamPosRef.current);
    controls.update();
    requestRenderRef.current();
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = modalRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement && el.requestFullscreen) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else {
        setIsFullscreen((prev) => !prev);
      }
    } catch {
      // If iframe policy blocks native fullscreen, toggle expanded presentation cleanly
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-3d-title"
      data-testid="cake-3d-viewer"
      data-model-status={status}
      data-model-loaded={status === 'ready' ? 'true' : 'false'}
      className={`fixed inset-0 z-50 bg-[#1F1A17]/80 flex items-center justify-center ${
        isFullscreen ? 'p-0' : 'p-0 sm:p-5'
      }`}
    >
      <div
        className={`relative w-full h-full flex flex-col bg-[#F4EFE9] overflow-hidden border border-[#E5DDD4] shadow-2xl ${
          isFullscreen ? 'rounded-none max-w-none max-h-none' : 'sm:rounded-2xl sm:max-w-5xl sm:h-[88vh]'
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#FAF8F5] border-b border-[#E5DDD4] shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#6B2D2B]">
              <Box className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Interactive 360° Cake Studio</span>
            </div>
            <h2
              id="viewer-3d-title"
              className="font-display text-lg sm:text-xl font-semibold text-[#1F1A17] truncate"
            >
              {productName}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="w-10 h-10 rounded-xl bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] text-[#1F1A17] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close 3D viewer"
              className="w-10 h-10 rounded-xl bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] text-[#1F1A17] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Interactive 3D Viewport */}
        <div className="relative flex-1 min-h-[280px] bg-[#F4EFE9]">
          {/* Dedicated isolated Three.js Canvas container */}
          <div
            ref={mountRef}
            className="w-full h-full select-none"
            style={{ touchAction: 'none' }}
          />

          {/* Loading Indicator Overlay */}
          {status === 'loading' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4EFE9] px-6 text-center z-10">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#E5DDD4] flex items-center justify-center mb-4">
                <Box className="w-6 h-6 text-[#6B2D2B] animate-pulse" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-semibold text-[#1F1A17]">
                Loading 3D Cake...
              </p>
              <p className="text-xs text-[#5C534D] mt-1 tabular-nums">{progress}% prepared</p>
              <div className="w-56 h-1.5 bg-[#E5DDD4] rounded-full overflow-hidden mt-3">
                <div
                  className="h-full bg-[#6B2D2B] transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Clean Fallback Error Overlay */}
          {status === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAF8F5] p-6 text-center z-10">
              <div className="max-w-md w-full bg-white rounded-2xl border border-[#E5DDD4] p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-center gap-2 text-[#6B2D2B] text-sm font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>3D Model Unavailable</span>
                </div>
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F2EDE7]">
                  <SafeImage
                    src={fallbackImage}
                    alt={productName}
                    loading="eager"
                    fallbackTitle={productName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#5C534D] leading-relaxed">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Top-center subtle gesture hint */}
          {status === 'ready' && (
            <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#E5DDD4] text-[11px] font-medium text-[#5C534D] shadow-sm whitespace-nowrap">
              Drag to rotate • Pinch to zoom
            </div>
          )}

          {/* Mobile & Desktop Camera Toolbar */}
          {status === 'ready' && (
            <div
              role="toolbar"
              aria-label="3D view controls"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-5 flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/95 border border-[#E5DDD4] shadow-md"
            >
              <button
                type="button"
                onClick={() => handleZoomStep('in')}
                aria-label="Zoom in"
                title="Zoom in"
                className="w-10 h-10 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EDE7] text-[#1F1A17] flex items-center justify-center border border-[#E5DDD4] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleZoomStep('out')}
                aria-label="Zoom out"
                title="Zoom out"
                className="w-10 h-10 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EDE7] text-[#1F1A17] flex items-center justify-center border border-[#E5DDD4] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset view"
                title="Reset view"
                className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-[#FAF8F5] hover:bg-[#F2EDE7] text-xs font-semibold text-[#1F1A17] border border-[#E5DDD4] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Bottom Order Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#FAF8F5] border-t border-[#E5DDD4] shrink-0">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#5C534D] block">
              Starting Price
            </span>
            <span className="font-display text-xl font-semibold text-[#1F1A17] tabular-nums">
              {currency}
              {startingPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-[#1F1A17] bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order This Cake</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
