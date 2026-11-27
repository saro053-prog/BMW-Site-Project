import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX, ChevronDown, ArrowRight, Gauge, Eye, EyeOff } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

/**
 * 5 Ultra-Premium 4K Automotive Cinematic Hero Scenes
 * Curated per user specification:
 * Scene 1: Rotational Canyon Carving (Sunset Orange M2 Competition)
 * Scene 2: Alpine White M8 Coupé (Rooftop & Bridge Precision)
 * Scene 3: Track Spec M3 CS (BBS Race Wheels & Carbon Swan-Neck Wing)
 * Scene 4: 360-Degree Apex Rotation & Night Drift
 * Scene 5: M5 CS Super Sedan (Gold Bronze Accents & 627 HP)
 */
const CINEMATIC_SCENES = [
  {
    id: 'm2-canyon-carve',
    division: 'BMW M DRIVER // CANYON SPEC',
    badge: 'M2 COMPETITION // ROTATION & DRIFT',
    model: 'BMW M2 COMPETITION COUPÉ',
    headline: 'CARVE THE MOUNTAIN AT THE LIMIT',
    tagline: '453 HP S58 Twin-Turbo // 0–100 km/h in 3.9s // Sunset Orange Dynamic Drift',
    description: 'Dynamic rotational mountain carving. Ultra-low stance, razor-sharp short wheelbase, and 50:50 axle balance calibrated to conquer hairpin switchbacks.',
    src: '/videos/bmw_hero_canyon_carve.mp4',
    poster: '/images/hero/bmw_canyon_poster.jpg',
    duration: 12,
    mode: 'SPORT PLUS',
    metrics: {
      speed: '3.9s',
      speedLabel: '0–100 KM/H',
      power: '453 HP',
      powerLabel: 'S58 TWIN-TURBO',
      top: '285 KM/H',
      topLabel: 'CANYON TOP',
      chassis: '50:50 Balance',
      chassisLabel: 'AXLE RATIO'
    }
  },
  {
    id: 'm8-alpine-white',
    division: 'BMW 8 SERIES // HIGH LUXURY',
    badge: 'M8 GRAND TOURER // ALPINE WHITE',
    model: 'BMW M8 COMPETITION COUPÉ',
    headline: 'PURITY OF FORM & UNBRIDLED VELOCITY',
    tagline: '617 HP 4.4L TwinPower V8 // 0–100 in 3.1s // Deep Dish Forged Alloys',
    description: 'Refined on urban bridges and sky rooftops. High-gloss carbon aero diffuser contrasted against immaculate Alpine White paintwork and CraftedClarity glass interior.',
    src: '/videos/bmw_hero_alpine_white.mp4',
    poster: '/images/hero/bmw_i8_reveal_front.jpg',
    duration: 11,
    mode: 'TRACK DSC OFF',
    metrics: {
      speed: '3.1s',
      speedLabel: '0–100 KM/H',
      power: '617 HP',
      powerLabel: 'TWINPOWER V8',
      top: '305 KM/H',
      topLabel: 'TOP VELOCITY',
      chassis: 'M xDrive RWD-Mode',
      chassisLabel: 'DRIVETRAIN'
    }
  },
  {
    id: 'm3-track-weapon',
    division: 'BMW M MOTORSPORT // APEX SPEC',
    badge: 'M3 CS // TRACK WEAPON',
    model: 'BMW M3 CS SPECIAL EDITION',
    headline: 'FUNCTION DICTATES RACING FORM',
    tagline: '543 HP Twin-Turbo // 0–100 in 3.2s // BBS Lightweight Modulars',
    description: 'Equipped with an authentic carbon swan-neck rear wing, lightweight BBS modular wheels, and aggressive rear venturi diffusion engineered for downforce records.',
    src: '/videos/bmw_hero_track_weapon.mp4',
    poster: '/images/hero/bmw_laserlight_glow.jpg',
    duration: 11,
    mode: 'M DYNAMIC TRACK',
    metrics: {
      speed: '3.2s',
      speedLabel: '0–100 KM/H',
      power: '543 HP',
      powerLabel: 'CS BOOST SPEC',
      top: '302 KM/H',
      topLabel: 'TOP SPEED',
      chassis: 'BBS 19/20" Forged',
      chassisLabel: 'RACE WHEELS'
    }
  },
  {
    id: 'm-rotation-drift',
    division: 'BMW M MOTORSPORT // 360 ROTATION',
    badge: 'M POWER // APEX DRIFT',
    model: 'BMW M PERFORMANCE COUPÉ',
    headline: 'PRECISION VECTORING & LATERAL GRIP',
    tagline: '503 HP S58 TwinPower // 0–100 in 3.4s // 360-Degree Apex Rotation',
    description: 'Full-lock lateral acceleration around track apexes. M Differential vectoring torque with millisecond precision across aggressive asphalt transitions.',
    src: '/videos/bmw_hero_rotation_drift.mp4',
    poster: '/images/hero/bmw_laserlight_glow.jpg',
    duration: 11,
    mode: 'TRACK 2WD MODE',
    metrics: {
      speed: '3.4s',
      speedLabel: '0–100 KM/H',
      power: '503 HP',
      powerLabel: 'M TWINPOWER',
      top: '290 KM/H',
      topLabel: 'MAX VELOCITY',
      chassis: 'Active M Diff',
      chassisLabel: 'DIFFERENTIAL'
    }
  },
  {
    id: 'm5-cs-pinnacle',
    division: 'BMW M EXCLUSIVE // CS APEX',
    badge: 'M5 CS // 627 HP PINNACLE',
    model: 'BMW M5 CS SUPER SEDAN',
    headline: 'THE ULTIMATE FOUR-DOOR SUPREMACY',
    tagline: '627 HP 4.4L V8 // 0–100 in 2.9s // Gold Bronze Kidney Accents',
    description: 'Gold bronze contour accents cutting through midnight shadows. 70 kilograms lighter than standard M5 with carbon bucket seats and ferociously immediate throttle response.',
    src: '/videos/bmw_hero_m5_cs.mp4',
    poster: '/images/hero/bmw_showroom_atrium.jpg',
    duration: 12,
    mode: 'CS LAUNCH MODE',
    metrics: {
      speed: '2.9s',
      speedLabel: '0–100 KM/H',
      power: '627 HP',
      powerLabel: 'V8 HOT-V TURBO',
      top: '305 KM/H',
      topLabel: 'MAX VELOCITY',
      chassis: '-70 KG Carbon',
      chassisLabel: 'WEIGHT DIET'
    }
  }
];

export default function HeroCinematic3D({ onExploreRange, onDiscoverExperience, onOpenTestDrive }) {
  const containerRef = useRef(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [textKey, setTextKey] = useState(0);

  // 2-Second Auto-Hide Text Feature per user instruction
  const [showCenterText, setShowCenterText] = useState(true);
  const textTimeoutRef = useRef(null);

  // Reduced motion preference detection
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Dual video ping-pong buffers for ZERO stutter and seamless crossfading
  const videoPrimaryRef = useRef(null);
  const videoSecondaryRef = useRef(null);
  const [activeBuffer, setActiveBuffer] = useState('primary'); // 'primary' | 'secondary'
  const isTransitioningRef = useRef(false);
  const isVisibleRef = useRef(true);
  const switchTimeoutRef = useRef(null);
  const lastMouseMoveRef = useRef(0);

  const activeScene = CINEMATIC_SCENES[activeSceneIndex];

  // Helper to trigger 2-second auto-hide sequence
  const trigger2SecondTextIntro = useCallback(() => {
    setShowCenterText(true);
    if (textTimeoutRef.current) clearTimeout(textTimeoutRef.current);
    // Show for 2 seconds, then gracefully fade out so video is fully visible without disturbance
    textTimeoutRef.current = setTimeout(() => {
      setShowCenterText(false);
    }, 2200);
  }, []);

  // Pre-load standby buffer with the upcoming scene
  const preloadStandbyBuffer = useCallback((nextIndex, standbyVideo) => {
    if (!standbyVideo) return;
    const nextScene = CINEMATIC_SCENES[nextIndex];
    if (standbyVideo.src !== window.location.origin + nextScene.src && !standbyVideo.src.endsWith(nextScene.src)) {
      standbyVideo.src = nextScene.src;
      standbyVideo.preload = 'auto';
      standbyVideo.load();
    }
  }, []);

  // Smooth Stutter-Free Scene Transition Execution
  const executeSceneSwitch = useCallback((targetIndex) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const nextScene = CINEMATIC_SCENES[targetIndex];
    const isPrimary = activeBuffer === 'primary';
    const currentVideo = isPrimary ? videoPrimaryRef.current : videoSecondaryRef.current;
    const standbyVideo = isPrimary ? videoSecondaryRef.current : videoPrimaryRef.current;

    setActiveSceneIndex(targetIndex);
    setProgress(0);
    setTextKey((prev) => prev + 1);

    // Trigger the 2-second car title reveal, then auto-fade to pure video
    trigger2SecondTextIntro();

    if (standbyVideo) {
      if (!standbyVideo.src.endsWith(nextScene.src)) {
        standbyVideo.src = nextScene.src;
        standbyVideo.load();
      }
      standbyVideo.currentTime = 0;
      standbyVideo.play().then(() => {
        setActiveBuffer(isPrimary ? 'secondary' : 'primary');

        if (switchTimeoutRef.current) clearTimeout(switchTimeoutRef.current);
        switchTimeoutRef.current = setTimeout(() => {
          if (currentVideo) currentVideo.pause();
          isTransitioningRef.current = false;

          const upcomingIndex = (targetIndex + 1) % CINEMATIC_SCENES.length;
          preloadStandbyBuffer(upcomingIndex, currentVideo);
        }, 750);
      }).catch((err) => {
        console.warn('Playback resume handled:', err);
        setActiveBuffer(isPrimary ? 'secondary' : 'primary');
        isTransitioningRef.current = false;
      });
    } else {
      isTransitioningRef.current = false;
    }
  }, [activeBuffer, preloadStandbyBuffer, trigger2SecondTextIntro]);

  // Initial mount trigger: auto-hide after 2.2 seconds & cleanup timeouts on unmount
  useEffect(() => {
    textTimeoutRef.current = setTimeout(() => {
      setShowCenterText(false);
    }, 2200);
    return () => {
      if (textTimeoutRef.current) clearTimeout(textTimeoutRef.current);
      if (switchTimeoutRef.current) clearTimeout(switchTimeoutRef.current);
    };
  }, []);

  // When user moves mouse in Hero section, reveal text overlay (throttled to prevent frame drops)
  const handleHeroMouseMove = () => {
    const now = Date.now();
    if (now - lastMouseMoveRef.current < 200) return;
    lastMouseMoveRef.current = now;

    if (!showCenterText) {
      setShowCenterText(true);
    }
    if (textTimeoutRef.current) clearTimeout(textTimeoutRef.current);
    textTimeoutRef.current = setTimeout(() => {
      setShowCenterText(false);
    }, 2500);
  };

  // Toggle manual focus mode
  const toggleTextVisibility = (e) => {
    e.stopPropagation();
    if (textTimeoutRef.current) clearTimeout(textTimeoutRef.current);
    setShowCenterText((prev) => !prev);
  };

  // Listen for reduced motion preference changes from OS
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Initialize first playback and pre-load standby buffer
  useEffect(() => {
    const primary = videoPrimaryRef.current;
    const secondary = videoSecondaryRef.current;
    if (primary && isPlaying && !reducedMotion) {
      primary.play().catch(() => {});
    }
    if (secondary) {
      preloadStandbyBuffer(1, secondary);
    }
  }, [reducedMotion, isPlaying, preloadStandbyBuffer]);

  // Pause background video when hero is scrolled out of viewport (Performance & Battery)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      isVisibleRef.current = entry.isIntersecting;
      const v = activeBuffer === 'primary' ? videoPrimaryRef.current : videoSecondaryRef.current;
      if (v) {
        if (!entry.isIntersecting) {
          v.pause();
        } else if (isPlaying && !reducedMotion) {
          v.play().catch(() => {});
        }
      }
    }, { threshold: 0.1 });

    observer.observe(el);
    return () => observer.disconnect();
  }, [activeBuffer, isPlaying, reducedMotion]);

  // Automatic sequence progression with timeupdate
  const handleVideoTimeUpdate = (e) => {
    const v = e.target;
    if (!v.duration) return;

    const clipDuration = activeScene.duration || v.duration;
    const targetDuration = Math.min(clipDuration, v.duration);
    const currentProg = Math.min((v.currentTime / targetDuration) * 100, 100);
    setProgress(currentProg);

    // Crossfade 0.8 seconds before clip ends so next scene is 100% pre-buffered
    if (!isTransitioningRef.current && (v.currentTime >= targetDuration - 0.8 || v.duration - v.currentTime <= 0.8) && v.currentTime > 2) {
      const nextIdx = (activeSceneIndex + 1) % CINEMATIC_SCENES.length;
      executeSceneSwitch(nextIdx);
    }
  };

  const handleVideoEnded = () => {
    if (!isTransitioningRef.current) {
      const nextIdx = (activeSceneIndex + 1) % CINEMATIC_SCENES.length;
      executeSceneSwitch(nextIdx);
    }
  };

  // Play / Pause Toggle
  const handleTogglePlay = () => {
    sound.playClick();
    const v = activeBuffer === 'primary' ? videoPrimaryRef.current : videoSecondaryRef.current;
    if (!v) return;

    if (isPlaying) {
      v.pause();
      setIsPlaying(false);
    } else {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  // Sound Engine Toggle (Engine Roar / Throttle Sound)
  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      sound.playExhaustAccelerate();
    } else {
      sound.playClick();
    }
  };

  // User manually selects a scene tab
  const handleSelectSceneTab = (idx) => {
    if (idx === activeSceneIndex) return;
    sound.playClick();
    executeSceneSwitch(idx);
  };

  const handleScrollToNext = () => {
    sound.playClick();
    if (onDiscoverExperience) {
      onDiscoverExperience();
    } else {
      const el = document.getElementById('vehicle-specifications') || document.getElementById('engineering');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleHeroMouseMove}
      className="relative w-full h-screen min-h-[720px] max-h-[1150px] bg-[#07080a] text-white overflow-hidden select-none"
    >
      {/* ========================================================
          1. ZERO-STUTTER DUAL-BUFFER CINEMATIC VIDEO PLAYBACK
         ======================================================== */}
      <div className="absolute inset-0 z-0 bg-black overflow-hidden">
        
        {/* Primary Video Buffer */}
        <video
          ref={videoPrimaryRef}
          src={CINEMATIC_SCENES[0].src}
          poster={CINEMATIC_SCENES[0].poster}
          autoPlay={!reducedMotion}
          muted
          loop={false}
          playsInline
          preload="auto"
          onTimeUpdate={activeBuffer === 'primary' ? handleVideoTimeUpdate : undefined}
          onEnded={activeBuffer === 'primary' ? handleVideoEnded : undefined}
          className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-95 contrast-105 transition-opacity duration-700 ease-in-out ${
            activeBuffer === 'primary' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />

        {/* Secondary Standby Video Buffer (Crossfading with zero black frames) */}
        <video
          ref={videoSecondaryRef}
          muted
          loop={false}
          playsInline
          preload="auto"
          onTimeUpdate={activeBuffer === 'secondary' ? handleVideoTimeUpdate : undefined}
          onEnded={activeBuffer === 'secondary' ? handleVideoEnded : undefined}
          className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-95 contrast-105 transition-opacity duration-700 ease-in-out ${
            activeBuffer === 'secondary' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />

        {/* ========================================================
            LUXURY CINEMATIC GRADIENT SCRIMS (DIMS WHEN TEXT AUTO-HIDES)
           ======================================================== */}
        {/* Top Navbar Dark Gradient */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/90 via-black/40 to-transparent pointer-events-none z-20" />
        
        {/* Subtle Radial Vignette focusing eye on the vehicle */}
        <div className={`absolute inset-0 bg-radial from-transparent via-black/20 to-black/75 pointer-events-none z-20 transition-opacity duration-700 ${showCenterText ? 'opacity-100' : 'opacity-40'}`} />
        
        {/* Subtle Anamorphic Laser Horizon Beam along center */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none z-20" />

        {/* Bottom Transition Gradient leading to next section */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#08080a] via-black/80 to-transparent pointer-events-none z-20" />
      </div>

      {/* ========================================================
          2. WORLD-CLASS EDITORIAL HUD OVERLAY (AUTO-HIDE FOCUS MODE)
         ======================================================== */}
      <div className="relative z-30 w-full h-full flex flex-col justify-between px-6 sm:px-12 lg:px-16 pt-28 pb-6 pointer-events-none">
        
        {/* TOP STATUS BAR: DIVISION EYEBROW & ACOUSTIC CONTROLS */}
        <div className="flex items-center justify-between pointer-events-auto">
          
          {/* Active Division & Mode Badge */}
          <div className="flex items-center space-x-3">
            <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-black/60 backdrop-blur-xl shadow-lg">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-300 font-medium">
                {activeScene.division}
              </span>
            </div>

            <div className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-sky-400/30 bg-sky-950/40 backdrop-blur-md text-[10px] font-mono tracking-widest uppercase text-sky-400">
              <Gauge className="w-3 h-3 text-sky-400" />
              <span>{activeScene.mode}</span>
            </div>
          </div>

          {/* Interactive Playback, Sound & Cinema Mode Controls */}
          <div className="flex items-center space-x-2.5">
            {/* Manual Toggle HUD Text Visibility Button */}
            <button
              onClick={toggleTextVisibility}
              className={`p-2.5 rounded-full border backdrop-blur-xl transition-all cursor-pointer shadow-md ${
                showCenterText
                  ? 'border-white/15 bg-black/50 text-zinc-300 hover:text-white hover:bg-white/15'
                  : 'border-sky-400/60 bg-sky-500/20 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
              }`}
              title={showCenterText ? 'Hide Text (Full Cinema View)' : 'Show Vehicle Specs'}
              aria-label="Toggle Cinema Text"
            >
              {showCenterText ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={handleTogglePlay}
              className="p-2.5 rounded-full border border-white/15 bg-black/50 hover:bg-white/15 text-zinc-300 hover:text-white backdrop-blur-xl transition-all cursor-pointer shadow-md"
              title={isPlaying ? 'Pause Background Video' : 'Resume Background Video'}
              aria-label="Toggle Video Playback"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>

            {/* Sound Toggle with Live Equalizer Visualizer */}
            <button
              onClick={handleToggleSound}
              className={`px-3 py-2 rounded-full border backdrop-blur-xl transition-all cursor-pointer flex items-center space-x-2 ${
                soundEnabled
                  ? 'border-sky-400/60 bg-sky-500/20 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                  : 'border-white/15 bg-black/50 text-zinc-400 hover:text-white hover:bg-white/15'
              }`}
              title={soundEnabled ? 'Acoustic Sound Active' : 'Start Acoustic Engine Sound'}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                  <span className="flex items-end space-x-0.5 h-3">
                    <span className="w-0.5 h-full bg-sky-400 animate-pulse" />
                    <span className="w-0.5 h-2 bg-sky-400 animate-pulse delay-75" />
                    <span className="w-0.5 h-2.5 bg-sky-400 animate-pulse delay-150" />
                    <span className="w-0.5 h-1.5 bg-sky-400 animate-pulse delay-100" />
                  </span>
                  <span className="text-[10px] font-mono tracking-widest hidden md:inline">AUDIO ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono tracking-widest hidden md:inline">AUDIO OFF</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* CENTER MAIN HERO EDITORIAL (APPEARS FOR ~2s THEN AUTOMATICALLY FADES AWAY FOR PURE 4K CINEMA) */}
        <div
          key={textKey}
          className={`max-w-4xl mx-auto text-center my-auto py-2 transition-all duration-700 ease-out ${
            showCenterText
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-sky-400 bg-sky-950/70 border border-sky-400/40 px-4 py-1.5 rounded-full backdrop-blur-xl shadow-lg">
              {activeScene.badge}
            </span>
          </div>

          {/* Primary Car Name Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extralight tracking-tight text-white uppercase leading-[1.06] drop-shadow-2xl">
            THE NEW <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-sky-400">{activeScene.model}</span>
          </h1>

          {/* Tagline Subtitle */}
          <p className="mt-2.5 text-xs sm:text-sm font-mono tracking-[0.2em] text-zinc-300 uppercase">
            {activeScene.tagline}
          </p>

          {/* Luxury Narrative Description */}
          <p className="mt-3 text-xs sm:text-base text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            {activeScene.description}
          </p>

          {/* Luxury CTA Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() => (onOpenTestDrive ? onOpenTestDrive() : onDiscoverExperience?.())}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-white via-zinc-100 to-zinc-200 text-black hover:to-white font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-105 flex items-center space-x-2.5 cursor-pointer"
            >
              <span>BOOK PRIVATE TEST DRIVE</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => (onExploreRange ? onExploreRange() : onDiscoverExperience?.())}
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-sky-400/60 bg-black/60 hover:bg-white/10 text-white font-light text-xs tracking-wider uppercase backdrop-blur-xl transition-all cursor-pointer shadow-lg hover:shadow-sky-500/20"
            >
              EXPLORE VEHICLE RANGE
            </button>
          </div>
        </div>

        {/* BOTTOM HUD: SCENE NAVIGATOR PILLS & BENCHMARK METRICS */}
        <div className={`w-full max-w-5xl mx-auto pointer-events-auto space-y-3 transition-opacity duration-700 ${showCenterText ? 'opacity-100' : 'opacity-85 hover:opacity-100'}`}>
          
          {/* 5 Interactive Scene Navigator Pills with Live Filling Progress */}
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 overflow-x-auto pb-1 scrollbar-none">
            {CINEMATIC_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  onClick={() => handleSelectSceneTab(idx)}
                  className={`relative px-4 py-2 rounded-xl text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer whitespace-nowrap overflow-hidden flex items-center space-x-2 border ${
                    isActive
                      ? 'border-sky-400/70 bg-sky-950/60 text-white shadow-[0_0_15px_rgba(56,189,248,0.35)]'
                      : 'border-white/10 bg-black/50 text-zinc-400 hover:text-white hover:border-white/25 hover:bg-white/5'
                  }`}
                >
                  {/* Live Progress Bar Filling Background for Active Scene */}
                  {isActive && (
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-500/30 to-blue-600/30 transition-all duration-200 ease-linear pointer-events-none"
                      style={{ width: `${progress}%` }}
                    />
                  )}

                  <span className={`w-1.5 h-1.5 rounded-full relative z-10 ${isActive ? 'bg-sky-400 animate-pulse' : 'bg-zinc-600'}`} />
                  <span className="relative z-10 font-medium">0{idx + 1} // {scene.model.replace('BMW ', '')}</span>
                </button>
              );
            })}
          </div>

          {/* Benchmark Metrics Strip */}
          <div className="glass-panel border border-white/15 rounded-2xl p-3.5 sm:p-4 backdrop-blur-2xl bg-zinc-950/80 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* 4 Telemetry Metrics Grid */}
            <div className="grid grid-cols-4 divide-x divide-white/10 w-full sm:w-auto flex-1 text-center">
              <div className="px-2 sm:px-4">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  {activeScene.metrics.speedLabel}
                </span>
                <span className="text-base sm:text-2xl font-light text-white tracking-tight">
                  {activeScene.metrics.speed}
                </span>
              </div>

              <div className="px-2 sm:px-4">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  {activeScene.metrics.powerLabel}
                </span>
                <span className="text-base sm:text-2xl font-light text-white tracking-tight">
                  {activeScene.metrics.power}
                </span>
              </div>

              <div className="px-2 sm:px-4">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  {activeScene.metrics.topLabel}
                </span>
                <span className="text-base sm:text-2xl font-light text-white tracking-tight">
                  {activeScene.metrics.top}
                </span>
              </div>

              <div className="px-2 sm:px-4">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                  {activeScene.metrics.chassisLabel}
                </span>
                <span className="text-base sm:text-2xl font-light text-sky-400 font-mono tracking-tight">
                  {activeScene.metrics.chassis}
                </span>
              </div>
            </div>

            {/* Scroll Cue Action Button */}
            <button
              onClick={handleScrollToNext}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-sky-400/40 bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-xs font-mono tracking-wider uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md"
            >
              <span>EXPLORE SPECIFICATIONS</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </button>

          </div>

          {/* Master Sequence Continuous Progress Line */}
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 transition-all duration-200 ease-linear rounded-full shadow-[0_0_8px_#38bdf8]"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>

      </div>
    </section>
  );
}
