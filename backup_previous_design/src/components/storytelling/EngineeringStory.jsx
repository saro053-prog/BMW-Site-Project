import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ENGINEERING_SCENES } from '../../data/engineeringScenes';
import { sound } from '../../utils/soundEngine';
import { Info, Volume2, ChevronRight, ChevronLeft, Wind, Gauge, Shield } from 'lucide-react';

export default function EngineeringStory() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const sectionRef = useRef(null);

  const activeScene = ENGINEERING_SCENES[activeSceneIndex];

  // Smooth scene change
  const handleSelectScene = useCallback((index) => {
    sound.playClick();
    setActiveSceneIndex(index);
    setActiveHotspot(null);
  }, []);

  const handleHotspotClick = (spot) => {
    sound.playChime();
    setActiveHotspot(activeHotspot === spot ? null : spot);
  };

  const handlePlaySceneAudio = () => {
    if (activeScene.step === 4 || activeScene.step === 8) {
      sound.playEngineRoar();
    } else {
      sound.playElectricWhoosh();
    }
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setActiveSceneIndex((prev) => Math.min(ENGINEERING_SCENES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setActiveSceneIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#05070b] text-white pt-28 pb-24 px-6 sm:px-10 lg:px-16 border-t border-white/10 select-none overflow-visible"
    >
      {/* Background Ambience Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Top Header (Properly spaced below the 64px fixed navbar) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-sky-400 font-mono text-xs uppercase tracking-[0.3em] mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span>BMW INNOVATION // STORYTELLING</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extralight tracking-tight text-white uppercase">
              THE ANATOMY OF <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-sky-400">PERFORMANCE</span>
            </h2>
          </div>

          {/* Quick Scene Stepper Bar */}
          <div className="flex items-center space-x-3">
            <span className="text-xs font-mono text-zinc-400">
              SCENE <span className="text-sky-300 font-semibold">{String(activeSceneIndex + 1).padStart(2, '0')}</span> / {String(ENGINEERING_SCENES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center space-x-1.5">
              {ENGINEERING_SCENES.map((s, idx) => (
                <button
                  key={s.step}
                  onClick={() => handleSelectScene(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSceneIndex
                      ? 'w-7 bg-sky-400 shadow-[0_0_12px_#38bdf8]'
                      : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                  }`}
                  aria-label={`Jump to scene ${s.step}: ${s.title}`}
                  title={`Scene 0${s.step}: ${s.title}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Dual-Column Stage: Permanent Specification Panel (LEFT) + Vehicle Visual Stage (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* ========================================================
              LEFT COLUMN: PERMANENT SPECIFICATION & TELEMETRY PANEL
              Sticky top-28 so it stays visible throughout all scrolling!
             ======================================================== */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 z-20 flex flex-col space-y-5">
            
            {/* Primary Specification Cockpit Card */}
            <div className="glass-panel border border-white/15 rounded-2xl p-6 sm:p-7 bg-zinc-950/85 backdrop-blur-xl shadow-2xl">
              
              {/* Header Badge */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-400">
                  TECHNICAL SPECIFICATION
                </span>
                <span className="text-xs font-mono text-sky-400 font-medium">
                  SCENE 0{activeScene.step} // 08
                </span>
              </div>

              {/* Prominent Active Benchmark Spec (Aerodynamics, Axle Balance, Power, etc.) */}
              <div className="mb-6">
                <div className="text-xs uppercase tracking-wider text-sky-400 font-mono flex items-center space-x-1.5">
                  <Gauge className="w-3.5 h-3.5" />
                  <span>{activeScene.specLabel}</span>
                </div>
                <div className="text-4xl sm:text-5xl font-extralight tracking-tight text-white mt-1">
                  {activeScene.specValue}
                </div>
                <p className="text-xs text-zinc-300 mt-2 font-light leading-relaxed">
                  {activeScene.specDetail}
                </p>
              </div>

              {/* Integrated Benchmark Grid (Cd Value, Axle Balance & Core Specs) */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center space-x-1 text-[10px] font-mono uppercase text-zinc-400">
                    <Wind className="w-3 h-3 text-sky-400" />
                    <span>AERODYNAMICS</span>
                  </div>
                  <span className="text-base font-mono text-white font-medium mt-1 block">
                    Cd 0.23
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono block">
                    Active air curtain
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center space-x-1 text-[10px] font-mono uppercase text-zinc-400">
                    <Shield className="w-3 h-3 text-sky-400" />
                    <span>AXLE BALANCE</span>
                  </div>
                  <span className="text-base font-mono text-white font-medium mt-1 block">
                    50 : 50
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono block">
                    Munich equilibrium
                  </span>
                </div>
              </div>

              {/* Audio Acoustic Simulation Button */}
              <button
                onClick={handlePlaySceneAudio}
                className="w-full py-3 px-4 rounded-xl border border-sky-500/30 hover:border-sky-400/60 bg-sky-500/10 hover:bg-sky-500/20 text-xs text-sky-300 hover:text-white flex items-center justify-center space-x-2.5 transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-sky-400" />
                <span className="uppercase tracking-widest text-[11px] font-mono">ACOUSTIC FREQUENCY SIMULATION</span>
              </button>

            </div>

            {/* Scene Stepper Navigation List */}
            <div className="glass-panel border border-white/10 rounded-2xl p-4 bg-zinc-950/70 backdrop-blur-md hidden sm:block">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block mb-2 px-2">
                EXPLORE 8-STAGE ANATOMY
              </span>
              <div className="space-y-1">
                {ENGINEERING_SCENES.map((scene, idx) => (
                  <button
                    key={scene.step}
                    onClick={() => handleSelectScene(idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                      idx === activeSceneIndex
                        ? 'bg-sky-500/20 text-white border border-sky-500/40'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span className="truncate">
                      0{scene.step} // {scene.title}
                    </span>
                    <span className="text-[10px] text-sky-400 ml-2">
                      {scene.specValue}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ========================================================
              RIGHT COLUMN: VEHICLE VISUAL STAGE & INTERACTIVE HOTSPOTS
             ======================================================== */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Visual Vehicle Stage with Preloaded Image Stack (Smooth 60fps, No Re-Mounts) */}
            <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl">
              
              {/* Stack of all 8 scene images to eliminate image reload flickering */}
              {ENGINEERING_SCENES.map((scene, idx) => (
                <div
                  key={scene.step}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out will-change-[opacity] ${
                    idx === activeSceneIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={scene.image}
                    alt={scene.title}
                    className="w-full h-full object-cover object-center filter brightness-95 contrast-105"
                    loading="eager"
                  />
                  {/* Subtle contrast grading */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
                </div>
              ))}

              {/* Interactive Hotspots Overlay for Active Scene */}
              {activeScene.hotspots && activeScene.hotspots.map((spot, i) => (
                <div
                  key={i}
                  className="absolute z-20"
                  style={{ top: `${spot.y}%`, left: `${spot.x}%` }}
                >
                  <button
                    onClick={() => handleHotspotClick(spot)}
                    className="relative group p-2 flex items-center justify-center cursor-pointer"
                    aria-label={`Hotspot: ${spot.label}`}
                  >
                    <span className="absolute w-8 h-8 rounded-full bg-sky-400/30 animate-ping" />
                    <span className="relative w-4 h-4 rounded-full bg-sky-400 border-2 border-white shadow-[0_0_15px_#38bdf8] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    </span>
                  </button>

                  {/* Hotspot Floating Tooltip */}
                  {activeHotspot === spot && (
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-64 glass-panel p-3.5 rounded-xl border border-sky-400/50 shadow-2xl z-40 text-left animate-fade-in bg-zinc-950/95">
                      <div className="flex items-center space-x-1.5 text-sky-400 text-[10px] font-mono uppercase tracking-widest mb-1">
                        <Info className="w-3 h-3" />
                        <span>{spot.label}</span>
                      </div>
                      <p className="text-xs text-zinc-200 font-light leading-relaxed">
                        {spot.detail}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {/* Bottom Caption Overlay on the Car Visual */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between">
                <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-300">
                  {activeScene.caption}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleSelectScene(Math.max(0, activeSceneIndex - 1))}
                    disabled={activeSceneIndex === 0}
                    className="p-2 rounded-lg bg-black/60 hover:bg-white/20 text-white disabled:opacity-30 border border-white/10 transition-all cursor-pointer"
                    aria-label="Previous scene"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleSelectScene(Math.min(ENGINEERING_SCENES.length - 1, activeSceneIndex + 1))}
                    disabled={activeSceneIndex === ENGINEERING_SCENES.length - 1}
                    className="p-2 rounded-lg bg-black/60 hover:bg-white/20 text-white disabled:opacity-30 border border-white/10 transition-all cursor-pointer"
                    aria-label="Next scene"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Narrative Story Box (Sits cleanly below the visual, never hiding the specification panel!) */}
            <div className="glass-panel border border-white/15 rounded-2xl p-6 sm:p-7 bg-zinc-950/80 backdrop-blur-xl">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-sky-400 block mb-1">
                {activeScene.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
                {activeScene.title}
              </h3>
              <p className="text-sm text-zinc-200 font-light mt-2.5 leading-relaxed">
                {activeScene.description}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}