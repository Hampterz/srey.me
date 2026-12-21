import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ArrowUpRight, Box, RotateCw, Grid3x3, RefreshCw } from 'lucide-react';
import { MODEL_BASE_URL, MODELS_3D } from '../data/portfolio';

export default function CarGarage() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const currentModelRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const autoRotateRef = useRef(true);
  const wireframeRef = useRef(false);

  const [selected, setSelected] = useState(MODELS_3D[0]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    if (currentModelRef.current) {
      currentModelRef.current.traverse((child) => {
        if (child.isMesh && child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            m.wireframe = wireframe;
          });
        }
      });
    }
  }, [wireframe]);

  // Initialize Three.js scene once
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      setError('WebGL is unavailable in this browser.');
      setLoading(false);
      return undefined;
    }

    const width = el.clientWidth || 640;
    const height = el.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x18181b);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.2, 2.0, 4.8);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.0;
    controls.maxDistance = 12.0;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.4;
    controls.target.set(0, 0.5, 0);
    controlsRef.current = controls;

    // Bright studio lighting so dark & metallic car paint pops cleanly
    const hemi = new THREE.HemisphereLight(0xffffff, 0x4b5563, 2.2);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 3.0);
    key.position.set(6, 9, 6);
    scene.add(key);

    const frontFill = new THREE.DirectionalLight(0xf1f5f9, 1.8);
    frontFill.position.set(-2, 3, 8);
    scene.add(frontFill);

    const rim = new THREE.DirectionalLight(0xff7740, 1.4);
    rim.position.set(-6, 5, -5);
    scene.add(rim);

    const sideFill = new THREE.DirectionalLight(0xdbeafe, 1.3);
    sideFill.position.set(7, 2, -3);
    scene.add(sideFill);

    // Architectural studio floor grid
    const grid = new THREE.GridHelper(16, 24, 0x52525b, 0x2a2a2f);
    grid.position.y = 0;
    scene.add(grid);

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(el);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Load selected GLB model
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return undefined;

    let cancelled = false;
    setLoading(true);
    setProgress(0);
    setError('');

    const loader = new GLTFLoader();
    const url = `${MODEL_BASE_URL}${selected.file}`;

    loader.load(
      url,
      (gltf) => {
        if (cancelled) return;

        if (currentModelRef.current) {
          scene.remove(currentModelRef.current);
          currentModelRef.current.traverse((child) => {
            if (child.isMesh) {
              child.geometry?.dispose();
            }
          });
        }

        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 3.6 / maxDim;
        root.scale.setScalar(scale);

        // Recenter XZ and place wheels flush on grid y=0
        const scaledBox = new THREE.Box3().setFromObject(root);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        root.position.x -= scaledCenter.x;
        root.position.z -= scaledCenter.z;
        root.position.y -= scaledBox.min.y;

        root.traverse((child) => {
          if (child.isMesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => {
              m.wireframe = wireframeRef.current;
            });
          }
        });

        scene.add(root);
        currentModelRef.current = root;

        if (controlsRef.current && cameraRef.current) {
          controlsRef.current.target.set(0, 0.55, 0);
          cameraRef.current.position.set(4.1, 1.9, 4.7);
          controlsRef.current.update();
        }

        setLoading(false);
        setProgress(100);
      },
      (xhr) => {
        if (cancelled) return;
        if (xhr.total > 0) {
          setProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      () => {
        if (cancelled) return;
        setError(`Could not load ${selected.file}.`);
        setLoading(false);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [selected]);

  const resetCamera = () => {
    if (controlsRef.current && cameraRef.current) {
      controlsRef.current.target.set(0, 0.55, 0);
      cameraRef.current.position.set(4.1, 1.9, 4.7);
      controlsRef.current.update();
    }
  };

  return (
    <section id="garage" className="border-t border-[var(--border)] scroll-mt-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
              <span style={{ color: 'var(--accent)' }}>02</span>
              <span>/</span>
              <span>3D Assets — Live Viewport</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
              3D Garage
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[var(--fg-secondary)] max-w-xl">
              Inspect all 11 automotive <code className="font-mono-tech text-[13px] px-1 py-0.5 bg-[var(--bg-subtle)] border border-[var(--border)]">.glb</code> models directly from my public <span className="text-[var(--fg)]">3d-assets</span> repository using Three.js. Drag to orbit, scroll to zoom.
            </p>
          </div>
          <a
            href="https://github.com/Hampterz/3d-assets"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            Hampterz/3d-assets <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border)] bg-[var(--bg-elevated)]">
          {/* Viewport */}
          <div className="lg:col-span-8 relative border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[#0c0c0c]">
            <div ref={containerRef} className="w-full h-[360px] sm:h-[440px] cursor-grab active:cursor-grabbing" />

            {/* Top HUD */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <div className="px-2.5 py-1 bg-black/75 border border-[#2a2a2a] font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#e4e4e0] flex items-center gap-2">
                <Box size={11} style={{ color: 'var(--accent)' }} />
                <span>{selected.label}</span>
                <span className="text-[#888]">· {selected.size}</span>
              </div>
              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  title="Toggle auto-rotate"
                  className={`px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.06em] border flex items-center gap-1 transition-colors ${
                    autoRotate
                      ? 'bg-[#ff4d00]/15 border-[#ff4d00] text-[#ff7338]'
                      : 'bg-black/75 border-[#2a2a2a] text-[#bdbdb7] hover:text-white'
                  }`}
                >
                  <RotateCw size={11} />
                  <span className="hidden sm:inline">Orbit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWireframe((v) => !v)}
                  title="Toggle wireframe"
                  className={`px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.06em] border flex items-center gap-1 transition-colors ${
                    wireframe
                      ? 'bg-[#ff4d00]/15 border-[#ff4d00] text-[#ff7338]'
                      : 'bg-black/75 border-[#2a2a2a] text-[#bdbdb7] hover:text-white'
                  }`}
                >
                  <Grid3x3 size={11} />
                  <span className="hidden sm:inline">Wire</span>
                </button>
                <button
                  type="button"
                  onClick={resetCamera}
                  title="Reset camera"
                  className="p-1 bg-black/75 border border-[#2a2a2a] text-[#bdbdb7] hover:text-white transition-colors"
                >
                  <RefreshCw size={12} />
                </button>
              </div>
            </div>

            {/* Loading Overlay */}
            {loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 pointer-events-none">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#e4e4e0] mb-2">
                  Loading {selected.file}{progress > 0 ? ` — ${progress}%` : '...'}
                </div>
                <div className="w-44 h-[2px] bg-[#2a2a2a] overflow-hidden">
                  <div
                    className="h-full transition-all duration-150"
                    style={{ width: `${Math.max(12, progress)}%`, backgroundColor: 'var(--accent)' }}
                  />
                </div>
              </div>
            )}

            {/* Error Overlay */}
            {error && !loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 px-6 text-center">
                <p className="font-mono-tech text-xs text-[#e4e4e0]">{error}</p>
              </div>
            )}
          </div>

          {/* Model Picker */}
          <div className="lg:col-span-4 flex flex-col max-h-[440px]">
            <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
              <span>Select Model ({MODELS_3D.length})</span>
              <span>File Size</span>
            </div>
            <div className="divide-y divide-[var(--border)] overflow-y-auto flex-1">
              {MODELS_3D.map((model, idx) => {
                const isActive = model.file === selected.file;
                return (
                  <button
                    key={model.file}
                    type="button"
                    onClick={() => setSelected(model)}
                    className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)]'
                        : 'hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono-tech text-[10px]"
                          style={{ color: isActive ? 'var(--accent)' : 'var(--fg-muted)' }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={`text-sm truncate ${isActive ? 'font-semibold text-[var(--fg)]' : 'text-[var(--fg-secondary)]'}`}>
                          {model.label}
                        </span>
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--fg-muted)] truncate pl-6 mt-0.5">
                        {model.file}
                      </div>
                    </div>
                    <span className="font-mono-tech text-[10px] text-[var(--fg-muted)] shrink-0">
                      {model.size}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
