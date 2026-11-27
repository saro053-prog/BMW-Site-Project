import React, { useEffect, useRef } from 'react';
import { ArrowDown, Play, ChevronRight, Gauge, Zap, Shield, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { sound } from '../../utils/soundEngine';

export default function HeroCinematic({ onExploreRange, onDiscoverExperience }) {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const carStageRef = useRef(null);
  const badgeBarRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.0 }
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(
        carStageRef.current,
        { opacity: 0, scale: 0.95, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2 },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(
        badgeBarRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#07080a]"
    >
      {/* Background Lighting & Studio Spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Overhead soft spotlight */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[90vw] max-w-5xl h-[500px] bg-sky-500/10 rounded-full blur-[130px]" />
        
        {/* Subtle horizon glow */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/15 to-transparent" />
      </div>

      {/* Top Editorial Headline */}
      <div className="relative z-10 text-center max-w-3xl mx-auto pt-4 sm:pt-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel-subtle text-[11px] font-mono text-sky-400 uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>THE NEXT GENERATION // 2026 FLEET</span>
        </div>

        <h1
          ref={headlineRef}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight text-white uppercase"
        >
          ENGINEERED TO <span className="font-semibold text-metallic">MOVE YOU.</span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-2.5 text-xs sm:text-base text-zinc-400 font-light tracking-wide max-w-lg mx-auto"
        >
          Discover the world of BMW. Where uncompromising luxury,
          visionary design, and track-born precision unite.
        </p>
      </div>

      {/* Centerpiece Hero Car Stage with Illuminated Kidney Grille */}
      <div
        ref={carStageRef}
        className="relative z-10 w-full max-w-4xl mx-auto my-auto flex flex-col items-center justify-center py-2"
      >
        {/* Iconic Glow Kidney Grille Vector Glow */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-24 opacity-80 pointer-events-none">
          <svg
            className="w-full h-full text-sky-400 drop-shadow-[0_0_20px_rgba(56,189,248,0.4)]"
            viewBox="0 0 300 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="M 142 20 C 135 15, 95 12, 65 22 C 35 32, 25 55, 25 75 C 25 95, 45 105, 80 105 C 115 105, 138 98, 142 80 Z"
              className="animate-pulse"
            />
            <path
              d="M 158 20 C 165 15, 205 12, 235 22 C 265 32, 275 55, 275 75 C 275 95, 255 105, 220 105 C 185 105, 162 98, 158 80 Z"
              className="animate-pulse"
            />
            <line x1="65" y1="30" x2="65" y2="95" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="90" y1="25" x2="90" y2="100" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="115" y1="22" x2="115" y2="98" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="185" y1="22" x2="185" y2="98" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="210" y1="25" x2="210" y2="100" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="235" y1="30" x2="235" y2="95" strokeWidth="1" strokeOpacity="0.4" />
          </svg>
        </div>

        {/* Hero Car Visual */}
        <div className="relative w-full overflow-hidden rounded-2xl glass-panel border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] group">
          <img
            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85"
            alt="BMW M8 Gran Coupé Flagship"
            className="w-full h-64 sm:h-80 md:h-96 object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />

          {/* Sound rev button */}
          <button
            onClick={() => sound.playEngineRoar()}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2 px-4 py-2 rounded-full glass-panel hover:border-sky-400/50 text-xs text-white transition-all cursor-pointer shadow-xl group/btn"
          >
            <Play className="w-3.5 h-3.5 text-sky-400 fill-sky-400 group-hover/btn:scale-110 transition-transform" />
            <span className="tracking-wider uppercase text-[11px] font-mono">IGNITE M TWIN-TURBO ACOUSTICS</span>
          </button>
        </div>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#catalogue"
            onClick={() => {
              sound.playClick();
              if (onExploreRange) onExploreRange();
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 font-semibold text-xs uppercase tracking-[0.2em] transition-all shadow-xl hover:shadow-sky-500/20 flex items-center justify-center space-x-2 cursor-pointer group"
          >
            <span>EXPLORE THE RANGE</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#engineering"
            onClick={() => {
              sound.playClick();
              if (onDiscoverExperience) onDiscoverExperience();
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full glass-panel hover:bg-white/10 hover:border-white/30 text-white font-medium text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>DISCOVER THE EXPERIENCE</span>
          </a>
        </div>
      </div>

      {/* Bottom Telemetry Bar & Tasteful Scroll Indicator */}
      <div
        ref={badgeBarRef}
        className="relative z-10 w-full max-w-6xl mx-auto pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400"
      >
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Gauge className="w-3.5 h-3.5 text-sky-400" />
            <span className="tracking-wider uppercase text-[11px] font-mono">0–100 IN 3.0s</span>
          </div>
          <div className="flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-sky-400" />
            <span className="tracking-wider uppercase text-[11px] font-mono">738 HP OUTPUT</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <Shield className="w-3.5 h-3.5 text-sky-400" />
            <span className="tracking-wider uppercase text-[11px] font-mono">50:50 WEIGHT DISTRIBUTION</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#collage-transition"
          onClick={() => sound.playClick()}
          className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors cursor-pointer group"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono">SCROLL TO EXPLORE</span>
          <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-sky-400 group-hover:translate-y-0.5 transition-all">
            <ArrowDown className="w-3 h-3 text-sky-400 animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
