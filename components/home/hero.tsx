"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Volume2, VolumeX, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SimpleTempleCenterpiece } from "@/components/3d/temple-centerpiece-simple";

const heroParticles = Array.from({ length: 24 }, (_, index) => {
  const left = (index * 37) % 100;
  const top = (index * 53) % 100;
  return {
    id: index,
    left: `${left}%`,
    top: `${top}%`,
    duration: 4 + (index % 5) * 0.4,
    delay: (index % 7) * 0.2,
  };
});

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  
  useEffect(() => {
    // Animate hero elements on load
    const timer = setTimeout(() => {
      const title = document.querySelector(".hero-title");
      const subtitle = document.querySelector(".hero-subtitle");
      const cta = document.querySelector(".hero-cta");
      const scroll = document.querySelector(".hero-scroll");
      
      if (title) {
        title.classList.add("animate-fade-in");
      }
      if (subtitle) {
        setTimeout(() => subtitle.classList.add("animate-fade-in"), 200);
      }
      if (cta) {
        setTimeout(() => cta.classList.add("animate-fade-in"), 400);
      }
      if (scroll) {
        setTimeout(() => scroll.classList.add("animate-fade-in"), 600);
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  const scrollToContent = () => {
    const element = document.getElementById("hero-content");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 50%, rgba(242, 202, 80, 0.04) 0%, transparent 70%)`,
      }}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 hero-background"
        style={{ y, opacity }}
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(242, 202, 80, 0.06) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(242, 202, 80, 0.06) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 50%, rgba(242, 202, 80, 0.06) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface to-surface-container z-0" />
      
      {/* Silk Texture Overlay */}
      <div className="absolute inset-0 silk-texture opacity-40 z-[1]" />
      
      {/* Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.06)_0%,_transparent_60%)] z-[2]" />
      
      {/* Temple Silhouette Background */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-[3] opacity-20"
        style={{ y, scale }}
        animate={{
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-64 h-64 md:w-80 md:h-80 relative">
          {/* Temple Silhouette SVG */}
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="templeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8b7355" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {/* Temple Tower */}
            <path
              d="M100 20 L80 60 L80 140 L120 140 L120 60 Z"
              fill="url(#templeGradient)"
              stroke="#d4af37"
              strokeWidth="2"
            />
            {/* Temple Base */}
            <rect x="70" y="140" width="60" height="20" fill="url(#templeGradient)" stroke="#d4af37" strokeWidth="2" />
            {/* Temple Details */}
            <path d="M85 60 L85 40 M115 60 L115 40" stroke="#d4af37" strokeWidth="1" fill="none" />
            <circle cx="100" cy="35" r="3" fill="#d4af37" />
            {/* Decorative Elements */}
            <path d="M70 80 Q100 70 130 80" stroke="#d4af37" strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M70 100 Q100 90 130 100" stroke="#d4af37" strokeWidth="1" fill="none" opacity="0.6" />
          </svg>
        </div>
      </motion.div>
      
      {/* Particle Effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-[4]"
      >
        {heroParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-primary/20 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            style={{ y }}
            className="space-y-6"
          >
            <motion.h1 
              className="hero-title font-display text-6xl md:text-7xl lg:text-8xl font-bold text-primary mb-6 tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              VIRAASAT
            </motion.h1>
            <motion.p 
              className="hero-subtitle font-body text-xl md:text-2xl text-on-surface-variant mb-6 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              The Living Memory of Indian Art & Civilization
            </motion.p>
            <motion.p 
              className="hero-subtitle font-body text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              A Premium Cinematic Digital Museum Experience
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              size="lg"
              onClick={scrollToContent}
              className="group"
            >
              Begin Journey
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const audio = document.querySelector(".hero-audio");
                if (audio) {
                  audio.classList.toggle("hidden");
                }
              }}
            >
              <Volume2 className="mr-2 h-5 w-5" />
              <VolumeX className="h-5 w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        className="hero-scroll absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary/60 hover:text-primary transition-colors cursor-pointer z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { duration: 0.8, delay: 1.0 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
      >
        <span className="font-label-caps text-label-caps tracking-[0.3em]">SCROLL</span>
        <ChevronDown className="w-6 h-6" />
      </motion.button>

      {/* 3D Temple Preview */}
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 z-20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
      >
        <div className="w-full h-full">
          <SimpleTempleCenterpiece />
        </div>
      </motion.div>

      {/* Mouse Reactive Gradient */}
      <div className="absolute inset-0 pointer-events-none z-[5] mix-blend-overlay">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,202,80,0.04)_0%,_transparent_50%)]" />
      </div>
    </section>
  );
}
