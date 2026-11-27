import React, { useState, useEffect } from 'react';
import BmwEmblem from './BmwEmblem';

export default function LuxuryPreloader({ onFinish }) {
  // Animation phases:
  // 0: Deep space darkness
  // 1: Horizon laser ignition
  // 2: BMW Emblem aura reveal
  // 3: "BMW NEXT GEN" Title Card typography reveal
  // 4: Specular light sweep across metallic letters & Tagline
  const [phase, setPhase] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    const t0 = setTimeout(() => setPhase(1), 80);
    const t1 = setTimeout(() => setPhase(2), 550);
    const t2 = setTimeout(() => setPhase(3), 1100);
    const t3 = setTimeout(() => setPhase(4), 1900);

    // Gracefully trigger exit dissolve
    const tExit = setTimeout(() => {
      setIsFading(true);
    }, 2850);

    // Unmount and hand off to Hero video
    const tDone = setTimeout(() => {
      setIsGone(true);
      if (onFinish) onFinish();
    }, 3400);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tExit);
      clearTimeout(tDone);
    };
  }, [onFinish]);

  const handleSkip = (e) => {
    e.stopPropagation();
    setIsFading(true);
    setTimeout(() => {
      setIsGone(true);
      if (onFinish) onFinish();
    }, 350);
  };

  if (isGone) return null;

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020306] select-none cursor-pointer transition-all duration-600 ease-out overflow-hidden ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="BMW NEXT GEN Title Card Animation"
    >
      {/* 1. Deep Atmospheric Vignette & Radial Bavarian Glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000 ease-out"
        style={{
          background: 'radial-gradient(circle at center, rgba(0, 102, 177, 0.24) 0%, rgba(2, 6, 18, 0.7) 45%, #020306 85%)',
          opacity: phase >= 1 ? 1 : 0,
        }}
      />

      {/* 2. Anamorphic Horizon Laser Flare Sweep */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none transition-all duration-1000"
        style={{
          opacity: phase >= 1 && !isFading ? 1 : 0,
          transform: `translateY(-50%) scaleX(${phase >= 1 ? 1 : 0.05})`,
        }}
      >
        {/* Rapid luminous photon head */}
        <div
          className="h-[2px] -top-[0.5px] relative w-48 bg-gradient-to-r from-transparent via-sky-300 to-transparent blur-[1px] shadow-[0_0_25px_#38bdf8]"
          style={{
            animation: 'laserPulse 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite',
          }}
        />
      </div>

      {/* 3. Subtle Cinema Film Grain / Star Dust Particles Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.035] pointer-events-none" />

      {/* 4. Central Title Card Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        
        {/* A. Official BMW Bavarian Roundel with Specular Aura */}
        <div
          className="relative mb-5 transition-all duration-900 ease-out"
          style={{
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.85)',
          }}
        >
          {/* Subtle Outer Pulsing Ring */}
          <div
            className="absolute -inset-3 rounded-full border border-sky-400/25 pointer-events-none"
            style={{
              animation: 'pulseAura 3s ease-in-out infinite',
            }}
          />
          {/* Cyan Glow Backlight */}
          <div className="absolute inset-0 rounded-full bg-sky-500/30 blur-xl pointer-events-none" />
          
          <div className="relative z-10 filter drop-shadow-[0_0_25px_rgba(0,102,177,0.85)]">
            <BmwEmblem className="w-14 h-14 md:w-16 md:h-16" />
          </div>
        </div>

        {/* B. M Motorsport Tri-Color Accent Line */}
        <div
          className="flex items-center gap-1.5 mb-5 transition-all duration-700 ease-out"
          style={{
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? 'scaleX(1)' : 'scaleX(0)',
          }}
        >
          <div className="w-6 h-[2px] bg-[#0066b1] shadow-[0_0_8px_#0066b1]" />
          <div className="w-6 h-[2px] bg-[#2b547e]" />
          <div className="w-6 h-[2px] bg-[#e21a1a] shadow-[0_0_8px_#e21a1a]" />
        </div>

        {/* C. Primary Cinematic Title: "BMW NEXT GEN" */}
        <div className="overflow-hidden py-2">
          {/* Brand "BMW" */}
          <h1
            className="font-black text-white text-5xl sm:text-7xl md:text-8xl tracking-[0.22em] uppercase leading-none transition-all duration-1000 ease-out select-none"
            style={{
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.94)',
              textShadow: '0 0 45px rgba(255,255,255,0.25), 0 0 90px rgba(0,102,177,0.45)',
            }}
          >
            <span className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              BMW
            </span>
          </h1>

          {/* Sub-Title "NEXT GEN" with Futuristic Specular Sheen */}
          <div
            className="relative mt-2 md:mt-3 transition-all duration-1000 ease-out select-none"
            style={{
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
            }}
          >
            <h2 className="font-extralight text-2xl sm:text-4xl md:text-5xl tracking-[0.45em] sm:tracking-[0.55em] uppercase text-sky-200">
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-sky-300 via-white to-sky-300 bg-clip-text text-transparent font-medium">
                  NEXT
                </span>
                <span className="mx-2 md:mx-4 opacity-40 font-thin">·</span>
                <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent font-semibold shadow-cyan-500/50">
                  GEN
                </span>

                {/* Shimmer Light Reflection Sweep Across "NEXT GEN" */}
                {phase >= 4 && (
                  <span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-90 blur-[1px] pointer-events-none"
                    style={{
                      animation: 'titleShimmer 1.4s ease-in-out forwards',
                    }}
                  />
                )}
              </span>
            </h2>
          </div>
        </div>

        {/* D. High-Concept Cinematic Tagline & Telemetry */}
        <div
          className="mt-6 md:mt-8 flex flex-col items-center gap-2 transition-all duration-900 ease-out"
          style={{
            opacity: phase >= 4 ? 1 : 0,
            transform: phase >= 4 ? 'translateY(0)' : 'translateY(15px)',
          }}
        >
          {/* Architectural futuristic badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-slate-300">
              VISION 2026 // FORWARDISM
            </span>
          </div>

          <p className="font-sans text-xs md:text-sm tracking-[0.35em] uppercase text-slate-400/80 font-light mt-1">
            The Shape of Future Performance
          </p>
        </div>

      </div>

      {/* 5. Minimal Cinematic Shutter Line at Bottom */}
      <div
        className="absolute bottom-10 inset-x-0 flex flex-col items-center gap-3 transition-opacity duration-700"
        style={{ opacity: phase >= 2 ? 0.7 : 0 }}
      >
        <div className="flex items-center gap-3 text-[10px] tracking-[0.25em] text-white/40 uppercase font-mono">
          <span>INITIALIZING LUXURY EXPERIENCE</span>
          <span className="w-1 h-1 rounded-full bg-sky-400 animate-ping" />
        </div>

        {/* Interactive "SKIP" Prompt */}
        <button
          onClick={handleSkip}
          className="group flex items-center gap-1.5 text-[11px] font-mono tracking-[0.2em] text-white/50 hover:text-sky-300 transition-colors uppercase py-1 px-3 rounded border border-white/5 hover:border-sky-400/30 bg-black/40 backdrop-blur-sm"
        >
          <span>ENTER SITE</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>

      {/* Embedded High-Performance Animations */}
      <style>{`
        @keyframes laserPulse {
          0% { transform: translateX(-120%); opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translateX(350%); opacity: 0; }
        }
        @keyframes pulseAura {
          0%, 100% { transform: scale(1); opacity: 0.25; }
          50% { transform: scale(1.15); opacity: 0.65; }
        }
        @keyframes titleShimmer {
          0% { transform: translateX(-150%) skewX(-25deg); opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translateX(250%) skewX(-25deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
