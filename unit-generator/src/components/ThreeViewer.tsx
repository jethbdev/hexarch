import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SceneConfig, ViewerRef } from '../types';
import { exportToGLTF, captureCanvasScreenshot } from '../utils/exporter';
import { getUnitById } from '../units/unitRegistry';

interface UnitInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

interface ThreeViewerProps {
  config: SceneConfig;
  selectedUnitId: string;
  onStatsUpdate?: (stats: { fps: number; triangles: number; drawCalls: number }) => void;
}

export const ThreeViewer = forwardRef<ViewerRef, ThreeViewerProps>(
  ({ config, selectedUnitId, onStatsUpdate }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Three.js Core
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const rootGroupRef = useRef<THREE.Group | null>(null);
    
    // Active Unit Instance Ref
    const activeUnitRef = useRef<UnitInstance | null>(null);

    // Helpers & lights refs
    const gridRef = useRef<THREE.GridHelper | null>(null);
    const axesRef = useRef<THREE.AxesHelper | null>(null);
    const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
    const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
    const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
    const fillLightRef = useRef<THREE.DirectionalLight | null>(null);

    // Set 45-degree isometric three-quarter hero camera angle
    const setHeroCamera = (unitId = selectedUnitId) => {
      if (!cameraRef.current || !controlsRef.current) return;
      const isArena = unitId === 'aegis-aspirants-platform';
      const isSpire = unitId.includes('spire');

      const heroDistance = isArena ? 38.0 : isSpire ? 18.0 : 7.8;
      const targetY = isArena ? 0.0 : isSpire ? 4.5 : 1.1;
      const angleRad = Math.PI / 4; // 45 deg
      const elevationRad = isArena ? Math.PI / 4.2 : Math.PI / 6; // slightly steeper for arena top-down overview

      cameraRef.current.position.set(
        heroDistance * Math.cos(elevationRad) * Math.sin(angleRad),
        heroDistance * Math.sin(elevationRad) + targetY,
        heroDistance * Math.cos(elevationRad) * Math.cos(angleRad)
      );
      controlsRef.current.target.set(0, targetY, 0);
      controlsRef.current.update();
    };

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
      getScene: () => sceneRef.current,
      getCamera: () => cameraRef.current,
      getRenderer: () => rendererRef.current,
      getRootGroup: () => rootGroupRef.current,
      setHeroCamera,
      resetCamera: setHeroCamera,
      captureScreenshot: (fileName = `${selectedUnitId}-hero.png`) => {
        if (rendererRef.current && sceneRef.current && cameraRef.current) {
          captureCanvasScreenshot(rendererRef.current, sceneRef.current, cameraRef.current, fileName);
        }
      },
      exportGLTF: async (fileName = `${selectedUnitId}-vehicle`) => {
        if (rootGroupRef.current) {
          await exportToGLTF(rootGroupRef.current, fileName);
        }
      },
      setEnergyFlux: (flux: number) => {
        activeUnitRef.current?.setEnergyFlux(flux);
      },
    }));

    // Initialize Three.js Scene
    useEffect(() => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      // 1. Scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(config.backgroundColor);
      sceneRef.current = scene;

      // 2. Camera (Perspective with hero FOV)
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
      cameraRef.current = camera;

      // 3. Renderer
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = config.exposure;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = config.castShadow;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      rendererRef.current = renderer;

      // 3.5 Tone Mapping for Clean Matte Anime Finish
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = config.exposure;

      // 4. OrbitControls
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.target.set(0, 1.1, 0);
      controls.maxPolarAngle = Math.PI / 2 + 0.05;
      controls.minDistance = 2.0;
      controls.maxDistance = 150.0;
      controlsRef.current = controls;

      setHeroCamera(selectedUnitId);

      // 5. Root Group
      const rootGroup = new THREE.Group();
      rootGroup.name = 'root_unit_group';
      scene.add(rootGroup);
      rootGroupRef.current = rootGroup;

      // 6. Lighting Rig (High-end Studio & Anime Specular Ramping)
      const ambientLight = new THREE.AmbientLight(0xffffff, config.ambientIntensity);
      scene.add(ambientLight);
      ambientLightRef.current = ambientLight;

      const hemiLight = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 0.6);
      hemiLight.position.set(0, 20, 0);
      scene.add(hemiLight);
      hemiLightRef.current = hemiLight;

      const dirLight = new THREE.DirectionalLight(0xffffff, config.directionalIntensity);
      dirLight.position.set(8, 12, 8);
      dirLight.castShadow = config.castShadow;
      dirLight.shadow.mapSize.width = 2048;
      dirLight.shadow.mapSize.height = 2048;
      dirLight.shadow.bias = -0.0005;
      scene.add(dirLight);
      dirLightRef.current = dirLight;

      const fillLight = new THREE.DirectionalLight(0xcfd8dc, 0.85);
      fillLight.position.set(-8, 6, -6);
      scene.add(fillLight);
      fillLightRef.current = fillLight;

      const rimLight = new THREE.DirectionalLight(0x00f0ff, 0.45);
      rimLight.position.set(0, -4, -8);
      scene.add(rimLight);

      // 7. Grid & Axes Helpers
      const grid = new THREE.GridHelper(16, 16, 0x94a3b8, 0xe2e8f0);
      grid.position.y = 0;
      grid.visible = config.showGrid;
      scene.add(grid);
      gridRef.current = grid;

      const axes = new THREE.AxesHelper(2);
      axes.visible = config.showAxes;
      scene.add(axes);
      axesRef.current = axes;

      // 8. Animation Loop
      let animationFrameId: number;
      let lastTime = performance.now();
      let frames = 0;
      let lastFpsUpdate = performance.now();

      const animate = (currentTime: number) => {
        animationFrameId = requestAnimationFrame(animate);

        const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
        lastTime = currentTime;
        const timeSec = currentTime / 1000;

        // Active Unit Animation update
        if (activeUnitRef.current) {
          activeUnitRef.current.update(timeSec, delta);
        }

        // Calculate FPS & Stats
        frames++;
        if (currentTime >= lastFpsUpdate + 500) {
          const fps = Math.round((frames * 1000) / (currentTime - lastFpsUpdate));
          frames = 0;
          lastFpsUpdate = currentTime;

          if (onStatsUpdate && renderer) {
            onStatsUpdate({
              fps,
              triangles: renderer.info.render.triangles,
              drawCalls: renderer.info.render.calls,
            });
          }
        }

        if (controls.autoRotate !== config.autoRotate) {
          controls.autoRotate = config.autoRotate;
          controls.autoRotateSpeed = config.autoRotateSpeed;
        }

        controls.update();
        renderer.render(scene, camera);
      };

      animate(performance.now());

      // 9. Resize Handling
      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      };

      const resizeObserver = new ResizeObserver(() => handleResize());
      resizeObserver.observe(container);

      // Cleanup
      return () => {
        cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        controls.dispose();
        renderer.dispose();
      };
    }, []);

    // Load & Mount Unit on selectedUnitId change
    useEffect(() => {
      const rootGroup = rootGroupRef.current;
      if (!rootGroup) return;

      // Dispose existing children
      while (rootGroup.children.length > 0) {
        const obj = rootGroup.children[0];
        rootGroup.remove(obj);
      }

      const unitDef = getUnitById(selectedUnitId);
      if (unitDef) {
        const unitInstance = unitDef.build();
        rootGroup.add(unitInstance.root);
        activeUnitRef.current = unitInstance;
        activeUnitRef.current.setEnergyFlux(config.energyFlux);
        setHeroCamera(selectedUnitId);
      }
    }, [selectedUnitId]);

    // Sync Dynamic Config Properties
    useEffect(() => {
      if (sceneRef.current) {
        sceneRef.current.background = new THREE.Color(config.backgroundColor);
      }
      if (rendererRef.current) {
        rendererRef.current.toneMappingExposure = config.exposure;
        rendererRef.current.shadowMap.enabled = config.castShadow;
      }
      if (ambientLightRef.current) {
        ambientLightRef.current.intensity = config.ambientIntensity;
      }
      if (dirLightRef.current) {
        dirLightRef.current.intensity = config.directionalIntensity;
        dirLightRef.current.castShadow = config.castShadow;
      }
      if (gridRef.current) {
        gridRef.current.visible = config.showGrid;
      }
      if (axesRef.current) {
        axesRef.current.visible = config.showAxes;
      }
      if (controlsRef.current) {
        controlsRef.current.autoRotate = config.autoRotate;
        controlsRef.current.autoRotateSpeed = config.autoRotateSpeed;
      }
      if (activeUnitRef.current) {
        activeUnitRef.current.setEnergyFlux(config.energyFlux);
      }
    }, [config]);

    return (
      <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block touch-none" />
      </div>
    );
  }
);

ThreeViewer.displayName = 'ThreeViewer';
