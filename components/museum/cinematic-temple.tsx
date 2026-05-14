"use client";

import { useRef, useEffect, useState, Suspense } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ProductionTemple } from "@/components/3d/production-temple";

// Fallback Component for WebGL/Performance Issues
function TempleFallback() {
  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Cinematic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 museum-light" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 40% 30%, rgba(212, 175, 55, 0.15) 0%, transparent 60%)",
              "radial-gradient(circle at 60% 70%, rgba(139, 115, 85, 0.15) 0%, transparent 60%)",
              "radial-gradient(circle at 50% 50%, rgba(255, 153, 51, 0.15) 0%, transparent 60%)",
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
      
      {/* Temple Poster */}
      <div className="relative z-10 text-center px-8">
        <motion.div
          className="glass-panel p-12 max-w-2xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <h3 className="text-3xl font-display mb-4 text-temple-gold">
            South Indian Temple Architecture
          </h3>
          <p className="text-body text-ivory-cream/90 mb-6 leading-relaxed">
            A masterpiece of Dravidian architecture, where stone becomes poetry and 
            devotion takes form through intricate carvings and towering gopurams.
          </p>
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-temple-gold rounded-full" />
              <span className="text-body text-ivory-cream/80">
                Monumental gopuram towers reaching toward heavens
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
        </motion.div>
      </div>
    </motion.div>
  );
}

export function CinematicTemple() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWebGLSupported, setIsWebGLSupported] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const rotation = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2]);
  
  const viewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(viewRef, { once: true, margin: "-100px" });
  
  // Check for WebGL support and reduced motion
  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        setIsWebGLSupported(!!gl);
      } catch (e) {
        setIsWebGLSupported(false);
      }
    };
    
    const checkReducedMotion = () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsReducedMotion(prefersReduced);
    };
    
    checkWebGL();
    checkReducedMotion();
    
    // Listen for model load
    const handleLoad = () => setModelLoaded(true);
    window.addEventListener('temple-loaded', handleLoad);
    
    return () => {
      window.removeEventListener('temple-loaded', handleLoad);
    };
  }, []);
  
  // Trigger view when in viewport and set model loaded
  useEffect(() => {
    if (inView && !isInView) {
      setIsInView(true);
      // Simulate model loading after view is triggered
      setTimeout(() => setModelLoaded(true), 2000);
    }
  }, [inView, isInView]);
  
  // Show fallback if WebGL not supported or reduced motion preferred
  if (!isWebGLSupported || isReducedMotion) {
    return (
      <section 
        ref={containerRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-museum-black via-stone-charcoal to-temple-shadow"
      >
        <TempleFallback />
      </section>
    );
  }
  
  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-museum-black via-stone-charcoal to-temple-shadow"
    >
      {/* Atmospheric Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 museum-light" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 30% 40%, rgba(212, 175, 55, 0.08) 0%, transparent 50%)",
              "radial-gradient(circle at 70% 60%, rgba(139, 115, 85, 0.08) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, rgba(255, 153, 51, 0.08) 0%, transparent 50%)",
            ]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
      
      {/* 3D Canvas Placeholder - Only render when in view */}
      <div ref={viewRef} className="absolute inset-0 z-10">
        {isInView && (
          <motion.div
            className="absolute inset-0"
            style={{ opacity, scale }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            {/* 3D Temple Centerpiece */}
            <div className="w-full h-full">
              <ProductionTemple />
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Content Overlay */}
      <motion.div 
        className="absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none"
        style={{ opacity }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: modelLoaded ? 1 : 0, y: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        <div className="text-center max-w-4xl mx-auto px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.0 }}
          >
            <h2 className="text-hero font-display mb-6">
              Sacred Architecture
            </h2>
            <p className="text-subtitle font-body mb-8">
              Where stone becomes poetry and devotion takes form
            </p>
            
            {/* Interactive Hint */}
            <motion.div
              className="glass-panel inline-block px-6 py-3"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <p className="text-caption font-mono text-ivory-cream/80">
                DRAG TO EXPLORE • SCROLL TO CONTINUE
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Loading Indicator */}
      {!modelLoaded && inView && (
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-temple-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-caption font-mono text-ivory-cream/60">
              Loading Temple Model...
            </p>
          </div>
        </motion.div>
      )}
    </section>
  );
}
