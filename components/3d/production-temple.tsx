"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

// Optimized temple geometry with better performance
function TempleModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  useEffect(() => {
    if (!groupRef.current) return;
    
    let animationId: number;
    const startTime = Date.now();
    
    const animate = () => {
      if (groupRef.current) {
        const time = (Date.now() - startTime) * 0.001;
        
        // Very subtle cinematic rotation - reduced for performance
        groupRef.current.rotation.y = Math.sin(time * 0.05) * 0.02;
        
        // Minimal floating motion
        groupRef.current.position.y = Math.sin(time * 0.2) * 0.05;
      }
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  // Optimized temple geometry with reduced complexity
  const templeGroup = new THREE.Group();
  
  // Main tower (simplified for performance)
  const towerGeometry = new THREE.ConeGeometry(1.2, 3, 6);
  const towerMaterial = new THREE.MeshPhongMaterial({ 
    color: 0xd4af37,
    emissive: 0xd4af37,
    emissiveIntensity: 0.05, // Reduced for performance
    shininess: 80
  });
  const tower = new THREE.Mesh(towerGeometry, towerMaterial);
  tower.position.y = 1.5;
  tower.castShadow = true;
  tower.receiveShadow = false; // Optimized
  templeGroup.add(tower);

  // Base structure
  const baseGeometry = new THREE.BoxGeometry(2.5, 0.8, 2.5);
  const baseMaterial = new THREE.MeshPhongMaterial({ 
    color: 0x8b7355,
    shininess: 60
  });
  const base = new THREE.Mesh(baseGeometry, baseMaterial);
  base.position.y = -0.4;
  base.receiveShadow = true;
  templeGroup.add(base);

  // Simplified decorative elements (reduced from 12 to 6 for performance)
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const radius = 1.8;
    
    // Small decorative spheres
    const decorGeometry = new THREE.SphereGeometry(0.08, 6, 6);
    const decorMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xffd700,
      emissive: 0xffd700,
      emissiveIntensity: 0.2
    });
    const decor = new THREE.Mesh(decorGeometry, decorMaterial);
    decor.position.set(
      Math.cos(angle) * radius,
      1,
      Math.sin(angle) * radius
    );
    decor.castShadow = true;
    templeGroup.add(decor);
  }

  // Temple crown
  const crownGeometry = new THREE.SphereGeometry(0.2, 6, 6);
  const crownMaterial = new THREE.MeshPhongMaterial({ 
    color: 0xffd700,
    emissive: 0xffd700,
    emissiveIntensity: 0.3
  });
  const crown = new THREE.Mesh(crownGeometry, crownMaterial);
  crown.position.y = 4.5;
  templeGroup.add(crown);

  return (
    <primitive ref={groupRef} object={templeGroup} />
  );
}

// Optimized lighting setup
function SceneLighting() {
  return (
    <>
      {/* Optimized ambient lighting */}
      <ambientLight intensity={0.3} color="#f2ca50" />
      
      {/* Main key light with optimized shadows */}
      <directionalLight
        position={[8, 12, 8]}
        intensity={1.0}
        color="#f2ca50"
        castShadow
        shadow-mapSize-width={1024} // Reduced for performance
        shadow-mapSize-height={1024}
        shadow-camera-far={30}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      
      {/* Subtle fill light */}
      <directionalLight
        position={[-8, 6, -8]}
        intensity={0.3}
        color="#8b7355"
      />
      
      {/* Minimal rim light */}
      <pointLight
        position={[0, 15, 0]}
        intensity={0.6}
        color="#ff9933"
        distance={20}
        decay={2}
      />
    </>
  );
}

// Main 3D Scene with optimizations
function TempleScene() {
  return (
    <>
      <SceneLighting />
      <TempleModel />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={6}
        maxDistance={20}
        autoRotate={true}
        autoRotateSpeed={0.2} // Slower rotation for cinematic feel
        maxPolarAngle={Math.PI * 0.8}
        minPolarAngle={Math.PI * 0.2}
        enableDamping={true}
        dampingFactor={0.08} // Smoother controls
      />
      <PerspectiveCamera 
        makeDefault 
        position={[0, 3, 12]} 
        fov={50} 
      />
      {/* Simple dark background */}
      <color attach="background" args={["#0a0a0a"]} />
    </>
  );
}

// Loading component with better UX
function LoadingFallback() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="relative">
        <div className="w-16 h-16 border-2 border-temple-gold/30 border-t-transparent rounded-full animate-spin mb-6" />
        <div className="absolute inset-0 w-16 h-16 border-2 border-temple-gold/20 border-t-transparent rounded-full animate-spin animation-delay-150" />
      </div>
      <p className="text-caption font-mono text-ivory-cream/60 mt-4">
        Loading Sacred Architecture
      </p>
      <p className="text-xs font-mono text-ivory-cream/40">
        Preparing 3D Temple Experience
      </p>
    </div>
  );
}

// Main export with production optimizations
export function ProductionTemple() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isWebGLSupported, setIsWebGLSupported] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // Optimized capability checking
    const checkCapabilities = () => {
      try {
        // WebGL support check
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2') || 
                    canvas.getContext('webgl') || 
                    canvas.getContext('experimental-webgl');
        setIsWebGLSupported(!!gl);
        
        // Reduced motion preference
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setIsReducedMotion(prefersReduced);
        
        // Simulate optimized loading
        setTimeout(() => setIsLoaded(true), 1200); // Faster loading
        
      } catch (e) {
        setHasError(true);
        console.error('WebGL capability check failed:', e);
      }
    };

    checkCapabilities();
  }, []);

  // Production-ready fallback
  if (hasError || !isWebGLSupported || isReducedMotion) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-museum-black via-stone-charcoal to-temple-shadow">
        <div className="text-center max-w-lg">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-temple-gold to-stone-charcoal rounded-lg flex items-center justify-center">
            <span className="text-4xl">🏛️</span>
          </div>
          <h3 className="text-2xl font-display text-temple-gold mb-3">
            South Indian Temple Architecture
          </h3>
          <p className="text-body text-ivory-cream/90 mb-4">
            Experience the grandeur of Dravidian temple architecture with towering gopurams, 
            intricate stone carvings, and sacred geometry that defines South Indian spiritual spaces.
          </p>
          <div className="space-y-3 text-left glass-panel-dark p-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-temple-gold rounded-full" />
              <span className="text-body text-ivory-cream/80">
                Monumental gopuram gateways reaching toward heavens
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-temple-gold rounded-full" />
              <span className="text-body text-ivory-cream/80">
                Intricate stone carvings depicting divine stories
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-temple-gold rounded-full" />
              <span className="text-body text-ivory-cream/80">
                Sacred geometry and mathematical precision
              </span>
            </div>
          </div>
        </div>
        <p className="text-caption font-mono text-ivory-cream/60 mt-4">
          {isReducedMotion ? "3D animation disabled for accessibility" : "WebGL not supported on this device"}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      {!isLoaded ? (
        <LoadingFallback />
      ) : (
        <Canvas
          shadows
          camera={{ position: [0, 3, 12], fov: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            failIfMajorPerformanceCaveat: false, // Better compatibility
            preserveDrawingBuffer: false, // Memory optimization
            logarithmicDepthBuffer: true // Performance optimization
          }}
          className="w-full h-full"
          onCreated={() => console.log('Production temple canvas created')}
        >
          <TempleScene />
        </Canvas>
      )}
    </div>
  );
}
