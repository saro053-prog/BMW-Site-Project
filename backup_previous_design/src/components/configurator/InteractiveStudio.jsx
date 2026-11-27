import React, { useState } from 'react';
import { Sparkles, Sun, Moon, Check, ArrowRight, Volume2, BookmarkPlus } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

// Authentic BMW Individual & M Performance Exterior Finishes
const PAINTS = [
  {
    id: 'isle-of-man-green',
    name: 'Isle of Man Green Metallic',
    family: 'BMW M Exclusive',
    hex: '#0d4a38',
    gradient: {
      highlight: '#20785f',
      base: '#0d4a38',
      shadow: '#06261c',
      glow: 'rgba(13, 74, 56, 0.45)',
    },
    accent: '#34d399',
  },
  {
    id: 'toronto-red',
    name: 'Toronto Red Metallic',
    family: 'M Performance',
    hex: '#b81d24',
    gradient: {
      highlight: '#e53935',
      base: '#b81d24',
      shadow: '#5c0b0f',
      glow: 'rgba(184, 29, 36, 0.45)',
    },
    accent: '#f87171',
  },
  {
    id: 'sao-paulo-yellow',
    name: 'São Paulo Yellow Solid',
    family: 'M Track Weapon',
    hex: '#c8e200',
    gradient: {
      highlight: '#e7fb28',
      base: '#c8e200',
      shadow: '#667300',
      glow: 'rgba(200, 226, 0, 0.45)',
    },
    accent: '#facc15',
  },
  {
    id: 'marina-bay-blue',
    name: 'Marina Bay Blue Metallic',
    family: 'M Motorsport',
    hex: '#0270b8',
    gradient: {
      highlight: '#29a3f0',
      base: '#0270b8',
      shadow: '#01385c',
      glow: 'rgba(2, 112, 184, 0.45)',
    },
    accent: '#38bdf8',
  },
  {
    id: 'alpine-white',
    name: 'Alpine White Solid',
    family: 'Signature Classic',
    hex: '#f1f4f8',
    gradient: {
      highlight: '#ffffff',
      base: '#e2e8f0',
      shadow: '#94a3b8',
      glow: 'rgba(241, 244, 248, 0.35)',
    },
    accent: '#ffffff',
  },
  {
    id: 'black-sapphire',
    name: 'Black Sapphire Metallic',
    family: 'Executive Class',
    hex: '#16181d',
    gradient: {
      highlight: '#3f444e',
      base: '#16181d',
      shadow: '#08090b',
      glow: 'rgba(50, 55, 65, 0.45)',
    },
    accent: '#94a3b8',
  },
  {
    id: 'frozen-deep-grey',
    name: 'Frozen Deep Grey Matte',
    family: 'BMW Individual',
    hex: '#374151',
    gradient: {
      highlight: '#586579',
      base: '#374151',
      shadow: '#1e242d',
      glow: 'rgba(55, 65, 81, 0.4)',
    },
    accent: '#cbd5e1',
  },
];

// Forged Alloy Wheel Architectures
const WHEELS = [
  { id: 'w1', name: '19"/20" M Double-Spoke 826 M', finish: 'Bicolor Black / Silver', weight: 'Ultralight Forged', diameter: '20"' },
  { id: 'w2', name: '20" M Star-Spoke 825 M Jet Black', finish: 'Gloss Jet Black', weight: 'Track Competition', diameter: '20"' },
  { id: 'w3', name: '20" M Individual Aerodynamic 1000M', finish: 'Frozen Gold Bronze', weight: 'Centerlock Aero Spec', diameter: '20"' },
  { id: 'w4', name: '21" M V-Spoke 930 M Two-Tone', finish: 'Diamond Cut Burnished', weight: 'Flow Formed Alloy', diameter: '21"' },
];

export default function InteractiveStudio({ onOpenTestDrive }) {
  const [selectedPaint, setSelectedPaint] = useState(PAINTS[0]);
  const [selectedWheel, setSelectedWheel] = useState(WHEELS[0]);
  const [viewAngle, setViewAngle] = useState('profile'); // 'profile' (Side) | 'front34' (Front 3/4)
  const [lightingMode, setLightingMode] = useState('night'); // 'night' | 'day'
  const [savedSpecCode, setSavedSpecCode] = useState(null);
  const [isSavingSpec, setIsSavingSpec] = useState(false);

  const handleSaveSpec = async () => {
    sound.playClick();
    setIsSavingSpec(true);
    const specPayload = {
      model_name: 'BMW M4 Competition Coupé',
      paint_name: selectedPaint.name,
      paint_hex: selectedPaint.hex,
      paint_family: selectedPaint.family,
      wheel_name: selectedWheel.name,
      wheel_finish: selectedWheel.finish,
      wheel_diameter: selectedWheel.diameter,
      interior_trim: 'Merino Black Leather with M Carbon Bucket Seats',
      power_hp: 503,
      acceleration: '3.4s',
      base_msrp: '$79,100'
    };

    try {
      const res = await fetch('/api/configurations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(specPayload)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.configuration?.spec_code) {
          sound.playChime();
          setSavedSpecCode(data.configuration.spec_code);
          setTimeout(() => setSavedSpecCode(null), 5000);
          return;
        }
      }
      throw new Error('API server returned non-200');
    } catch (err) {
      console.warn('Backend unavailable, persisting configuration to local storage:', err);
      // Offline fallback: Generate authentic spec code and persist to localStorage
      const fallbackCode = `BMW-SPEC-${Math.floor(1000 + Math.random() * 9000)}-M`;
      try {
        const localConfigs = JSON.parse(localStorage.getItem('bmw_saved_configurations') || '[]');
        localConfigs.unshift({ ...specPayload, spec_code: fallbackCode, created_at: new Date().toISOString() });
        localStorage.setItem('bmw_saved_configurations', JSON.stringify(localConfigs.slice(0, 50)));
      } catch {}
      sound.playChime();
      setSavedSpecCode(fallbackCode);
      setTimeout(() => setSavedSpecCode(null), 5000);
    } finally {
      setIsSavingSpec(false);
    }
  };

  const handlePaintSelect = (paint) => {
    sound.playChime();
    setSelectedPaint(paint);
  };

  const handleWheelSelect = (wheel) => {
    sound.playClick();
    setSelectedWheel(wheel);
  };

  const handleAngleToggle = (angle) => {
    sound.playClick();
    setViewAngle(angle);
  };

  const handleLightingToggle = () => {
    sound.playClick();
    setLightingMode((prev) => (prev === 'night' ? 'day' : 'night'));
  };

  const handleIgniteSound = () => {
    sound.playExhaustAccelerate();
  };

  const handleBookSpec = () => {
    if (onOpenTestDrive) {
      onOpenTestDrive(
        {
          id: 'm4-competition',
          model_name: 'BMW M4 Competition Coupé',
          series: 'M Series',
          category: 'Coupé',
          price: '$79,100',
          power_hp: 503,
          acceleration: '3.4s',
          top_speed: '290 km/h',
        },
        null,
        {
          paint: selectedPaint.name,
          paintHex: selectedPaint.hex,
          wheels: selectedWheel.name,
          interior: 'Merino Black Leather with M Carbon Bucket Seats',
        }
      );
    }
  };

  return (
    <section id="studio" className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#07080a] overflow-hidden text-white border-t border-white/10">
      {/* Background Ambient Glow Tinted by Active Paint Color */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[160px] pointer-events-none transition-all duration-700 opacity-25"
        style={{ backgroundColor: selectedPaint.hex }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header (Atelier title cleanly removed) */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel-subtle text-[11px] font-mono text-sky-400 uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BMW 360° BESPOKE DESIGN STUDIO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white uppercase">
            CRAFT YOUR <span className="font-semibold text-metallic">M4 COMPETITION</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            Experience real-time exterior transformation. Select official BMW Individual metallic lacquers,
            forged alloy geometries, and preview dynamic lighting reflections.
          </p>
        </div>

        {/* ========================================================
            STUDIO STAGE CONTAINER (Clean, Proportional, Striking)
           ======================================================== */}
        <div className="relative rounded-3xl bg-[#0c1017]/90 backdrop-blur-2xl border border-white/15 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
          
          {/* Top Stage Control Bar */}
          <div className="px-5 sm:px-8 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-black/60 backdrop-blur-md">
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-0.5 rounded bg-sky-500/15 border border-sky-400/30 text-[10px] font-mono uppercase tracking-widest text-sky-300">
                M PERFORMANCE COUPÉ
              </span>
              <h3 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                BMW M4 Competition Coupé
              </h3>
            </div>

            {/* Quick Stage Controls */}
            <div className="flex items-center space-x-2">
              {/* View Angle Switcher */}
              <div className="inline-flex rounded-full bg-white/5 p-1 border border-white/10">
                <button
                  onClick={() => handleAngleToggle('profile')}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-all cursor-pointer ${
                    viewAngle === 'profile'
                      ? 'bg-sky-500 text-white font-semibold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  SIDE PROFILE
                </button>
                <button
                  onClick={() => handleAngleToggle('front34')}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-all cursor-pointer ${
                    viewAngle === 'front34'
                      ? 'bg-sky-500 text-white font-semibold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  FRONT 3/4
                </button>
              </div>

              {/* Exhaust Sound */}
              <button
                onClick={handleIgniteSound}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-xs font-mono text-sky-300 hover:text-white transition-all cursor-pointer"
                title="Ignite M TwinPower Exhaust Sound"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[10px] sm:text-[11px] hidden sm:inline">IGNITE EXHAUST</span>
              </button>

              {/* Day / Night Studio Lighting */}
              <button
                onClick={handleLightingToggle}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs text-zinc-300 hover:text-white transition-all cursor-pointer"
              >
                {lightingMode === 'night' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-sky-400" />
                    <span className="text-[10px] sm:text-[11px] font-mono">NIGHT STUDIO</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[10px] sm:text-[11px] font-mono">DAYLIGHT</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Visual Turntable Stage */}
          <div
            className={`relative w-full h-[320px] sm:h-[400px] lg:h-[430px] transition-colors duration-700 overflow-hidden flex items-center justify-center ${
              lightingMode === 'night'
                ? 'bg-gradient-to-b from-zinc-950 via-[#0b0c10] to-[#050608]'
                : 'bg-gradient-to-b from-zinc-800/80 via-zinc-900 to-zinc-950'
            }`}
          >
            {/* Studio Turntable Radial Floor Disc */}
            <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl h-[70px] sm:h-[90px] rounded-[100%] border border-white/10 bg-gradient-to-t from-white/5 to-transparent pointer-events-none" />
            <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 w-[75%] max-w-3xl h-[50px] sm:h-[65px] rounded-[100%] border border-sky-500/20 pointer-events-none" />

            {/* Stage Overhead Spotlight Tinted with Active Paint */}
            <div
              className="absolute top-2 left-1/2 -translate-x-1/2 w-[70vw] max-w-3xl h-[180px] rounded-full blur-[90px] pointer-events-none transition-all duration-700 opacity-40"
              style={{ backgroundColor: selectedPaint.hex }}
            />

            {/* ========================================================
                THE REAL AUTHENTIC BMW CAR (DYNAMIC METALLIC SVG ENGINE)
                Every curve, panel, window, and wheel reflects the paint!
               ======================================================== */}
            <div className="relative w-full max-w-4xl px-4 sm:px-12 flex items-center justify-center transition-all duration-500">
              
              {viewAngle === 'profile' ? (
                /* ----------------------------------------------------
                   SIDE PROFILE: ICONIC BMW M4 AERODYNAMIC SILHOUETTE
                   ---------------------------------------------------- */
                <svg
                  viewBox="0 0 1000 380"
                  className="w-full h-auto max-h-[300px] sm:max-h-[340px] drop-shadow-[0_25px_35px_rgba(0,0,0,0.95)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Dynamic Metallic Paint Gradients */}
                    <linearGradient id="bodyPaintGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={selectedPaint.gradient.highlight} />
                      <stop offset="35%" stopColor={selectedPaint.gradient.base} />
                      <stop offset="85%" stopColor={selectedPaint.gradient.shadow} />
                      <stop offset="100%" stopColor="#0a0b0d" />
                    </linearGradient>

                    <linearGradient id="hoodSheen" x1="0%" y1="0%" x2="100%" y2="30%">
                      <stop offset="0%" stopColor={selectedPaint.gradient.highlight} stopOpacity="0.8" />
                      <stop offset="50%" stopColor={selectedPaint.gradient.base} stopOpacity="0.4" />
                      <stop offset="100%" stopColor={selectedPaint.gradient.shadow} stopOpacity="0" />
                    </linearGradient>

                    <linearGradient id="glassTint" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
                      <stop offset="40%" stopColor="#0f172a" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#020617" stopOpacity="0.98" />
                    </linearGradient>

                    <linearGradient id="carbonRoof" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#18181b" />
                      <stop offset="50%" stopColor="#27272a" />
                      <stop offset="100%" stopColor="#18181b" />
                    </linearGradient>

                    {/* Wheel Rim Gradient */}
                    <radialGradient id="wheelRim" cx="50%" cy="50%" r="50%">
                      <stop offset="60%" stopColor="#27272a" />
                      <stop offset="85%" stopColor={selectedWheel.id === 'w3' ? '#b45309' : '#52525b'} />
                      <stop offset="100%" stopColor="#09090b" />
                    </radialGradient>

                    {/* Floor Drop Shadow */}
                    <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#000000" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Ground Shadow */}
                  <ellipse cx="500" cy="340" rx="430" ry="22" fill="url(#groundShadow)" />

                  {/* 1. MAIN CAR BODYWORK (Sculpted BMW M4 Coupe Silhouette) */}
                  <path
                    d="M 120 280 
                       C 110 270, 105 255, 112 245
                       C 118 238, 140 230, 170 220
                       C 230 205, 300 195, 360 190
                       C 400 160, 470 120, 560 115
                       C 680 115, 750 145, 800 190
                       C 840 200, 875 210, 895 225
                       C 915 240, 910 260, 890 280
                       C 870 290, 850 295, 830 295
                       C 820 260, 780 230, 730 230
                       C 680 230, 640 260, 630 295
                       L 380 295
                       C 370 260, 330 230, 280 230
                       C 230 230, 190 260, 180 295
                       L 135 295
                       Z"
                    fill="url(#bodyPaintGradient)"
                    stroke="#1c1f26"
                    strokeWidth="3"
                  />

                  {/* Body Aerodynamic Shoulder Highlight Crease */}
                  <path
                    d="M 170 220 
                       C 260 205, 380 198, 520 195
                       C 640 195, 760 202, 880 225"
                    stroke={selectedPaint.gradient.highlight}
                    strokeWidth="2.5"
                    strokeOpacity="0.75"
                    fill="none"
                  />

                  {/* Lower Door Sculpt Crease */}
                  <path
                    d="M 290 275 
                       C 380 270, 530 270, 620 275"
                    stroke={selectedPaint.gradient.highlight}
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                    fill="none"
                  />

                  {/* 2. M CARBON ROOF */}
                  <path
                    d="M 425 142 
                       C 475 122, 545 116, 620 118
                       C 680 120, 730 135, 760 155
                       C 730 140, 670 128, 615 126
                       C 545 126, 475 132, 425 142 Z"
                    fill="url(#carbonRoof)"
                    stroke="#09090b"
                    strokeWidth="1.5"
                  />

                  {/* 3. TINTED GREENHOUSE GLASS & HOFMEISTER KINK */}
                  {/* Front Windshield + Side Windows */}
                  <path
                    d="M 405 185 
                       C 440 150, 485 130, 545 125
                       C 645 125, 715 140, 755 185
                       L 630 185
                       L 625 132
                       C 555 130, 485 140, 435 185
                       Z"
                    fill="url(#glassTint)"
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  {/* Rear Quarter Window with Iconic BMW Hofmeister Kink */}
                  <path
                    d="M 640 185 
                       L 635 135
                       C 685 136, 730 150, 755 185
                       C 745 185, 710 185, 640 185 Z"
                    fill="url(#glassTint)"
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />

                  {/* Window Pillar (B-Pillar Gloss Black) */}
                  <line x1="632" y1="130" x2="635" y2="185" stroke="#020617" strokeWidth="4" />

                  {/* 4. M SPORT SIDE MIRROR (Signature Winglet) */}
                  <path
                    d="M 430 185 
                       C 425 178, 445 172, 465 174
                       C 470 175, 472 182, 460 185 Z"
                    fill="#0a0a0c"
                    stroke={selectedPaint.gradient.highlight}
                    strokeWidth="1"
                  />

                  {/* 5. FRONT LASER HEADLIGHT & REAR L-SHAPED TAILLIGHT */}
                  {/* Headlight */}
                  <path
                    d="M 115 248 C 130 240, 160 235, 175 233 L 165 242 C 145 245, 125 250, 115 248 Z"
                    fill="#38bdf8"
                    filter="drop-shadow(0 0 6px #38bdf8)"
                  />
                  {/* Taillight (BMW L-Shape OLED) */}
                  <path
                    d="M 885 230 C 895 235, 905 245, 898 255 L 870 250 C 878 245, 880 238, 885 230 Z"
                    fill="#ef4444"
                    filter="drop-shadow(0 0 6px #ef4444)"
                  />

                  {/* 6. FRONT AIR BREATHER & M BADGE */}
                  <rect x="290" y="215" width="6" height="35" rx="3" fill="#09090b" stroke="#27272a" strokeWidth="1" />
                  <rect x="300" y="222" width="14" height="4" rx="1" fill="#0284c7" />
                  <rect x="314" y="222" width="4" height="4" rx="1" fill="#ef4444" />

                  {/* 7. QUAD M EXHAUST OUTLETS & REAR DIFFUSER */}
                  <rect x="875" y="280" width="30" height="12" rx="3" fill="#09090b" />
                  <circle cx="888" cy="286" r="4.5" fill="#52525b" stroke="#d4d4d8" strokeWidth="1" />
                  <circle cx="898" cy="286" r="4.5" fill="#52525b" stroke="#d4d4d8" strokeWidth="1" />

                  {/* 8. FRONT WHEEL ARCH & FORGED ALLOY WHEEL */}
                  {/* Tire */}
                  <circle cx="280" cy="295" r="54" fill="#121316" stroke="#26272b" strokeWidth="6" />
                  {/* Rim */}
                  <circle cx="280" cy="295" r="42" fill="url(#wheelRim)" />
                  {/* M Performance Brake Caliper */}
                  <path d="M 258 280 A 28 28 0 0 1 270 268 L 273 275 A 20 20 0 0 0 265 284 Z" fill="#2563eb" />
                  {/* Forged Spokes */}
                  <g stroke={selectedWheel.id === 'w3' ? '#d97706' : selectedWheel.id === 'w2' ? '#18181b' : '#e4e4e7'} strokeWidth="3.5" strokeLinecap="round">
                    <line x1="280" y1="295" x2="280" y2="258" />
                    <line x1="280" y1="295" x2="315" y2="280" />
                    <line x1="280" y1="295" x2="305" y2="325" />
                    <line x1="280" y1="295" x2="255" y2="325" />
                    <line x1="280" y1="295" x2="245" y2="280" />
                  </g>
                  {/* Wheel Center BMW Roundel */}
                  <circle cx="280" cy="295" r="8" fill="#09090b" stroke="#71717a" strokeWidth="1" />
                  <circle cx="280" cy="295" r="5" fill="#0284c7" />

                  {/* 9. REAR WHEEL ARCH & FORGED ALLOY WHEEL */}
                  {/* Tire */}
                  <circle cx="730" cy="295" r="54" fill="#121316" stroke="#26272b" strokeWidth="6" />
                  {/* Rim */}
                  <circle cx="730" cy="295" r="42" fill="url(#wheelRim)" />
                  {/* Brake Caliper */}
                  <path d="M 708 280 A 28 28 0 0 1 720 268 L 723 275 A 20 20 0 0 0 715 284 Z" fill="#2563eb" />
                  {/* Forged Spokes */}
                  <g stroke={selectedWheel.id === 'w3' ? '#d97706' : selectedWheel.id === 'w2' ? '#18181b' : '#e4e4e7'} strokeWidth="3.5" strokeLinecap="round">
                    <line x1="730" y1="295" x2="730" y2="258" />
                    <line x1="730" y1="295" x2="765" y2="280" />
                    <line x1="730" y1="295" x2="755" y2="325" />
                    <line x1="730" y1="295" x2="705" y2="325" />
                    <line x1="730" y1="295" x2="695" y2="280" />
                  </g>
                  {/* Center Roundel */}
                  <circle cx="730" cy="295" r="8" fill="#09090b" stroke="#71717a" strokeWidth="1" />
                  <circle cx="730" cy="295" r="5" fill="#0284c7" />
                </svg>
              ) : (
                /* ----------------------------------------------------
                   FRONT 3/4 DYNAMIC ANGLE: TWIN KIDNEY GRILLE & LASER LIGHTS
                   ---------------------------------------------------- */
                <svg
                  viewBox="0 0 1000 380"
                  className="w-full h-auto max-h-[300px] sm:max-h-[340px] drop-shadow-[0_25px_35px_rgba(0,0,0,0.95)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="frontPaintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={selectedPaint.gradient.highlight} />
                      <stop offset="45%" stopColor={selectedPaint.gradient.base} />
                      <stop offset="85%" stopColor={selectedPaint.gradient.shadow} />
                      <stop offset="100%" stopColor="#08090b" />
                    </linearGradient>

                    <linearGradient id="hoodAngle" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={selectedPaint.gradient.highlight} />
                      <stop offset="60%" stopColor={selectedPaint.gradient.base} />
                      <stop offset="100%" stopColor={selectedPaint.gradient.shadow} />
                    </linearGradient>

                    <radialGradient id="groundShadowFront" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#000000" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Ground Shadow */}
                  <ellipse cx="500" cy="335" rx="420" ry="24" fill="url(#groundShadowFront)" />

                  {/* 1. FRONT 3/4 BODYWORK SHELL */}
                  {/* Flank Body */}
                  <path
                    d="M 490 135 
                       C 600 130, 720 145, 820 190
                       C 880 215, 915 245, 890 275
                       C 870 290, 840 295, 800 295
                       C 790 265, 750 240, 700 240
                       C 650 240, 615 265, 605 295
                       L 380 295
                       C 370 260, 320 235, 260 235
                       C 200 235, 160 260, 150 295
                       L 120 295
                       C 95 285, 90 270, 95 255
                       C 110 230, 160 215, 240 190
                       C 320 160, 420 140, 490 135 Z"
                    fill="url(#frontPaintGrad)"
                    stroke="#1a1d24"
                    strokeWidth="3"
                  />

                  {/* 2. SCULPTED HOOD WITH TWIN POWERDOMES */}
                  <path
                    d="M 230 195 
                       C 280 185, 380 178, 480 175
                       C 420 210, 350 235, 270 250
                       C 210 240, 180 220, 230 195 Z"
                    fill="url(#hoodAngle)"
                    stroke={selectedPaint.gradient.highlight}
                    strokeWidth="1.5"
                  />

                  {/* 3. TINTED WINDSHIELD & CABIN */}
                  <path
                    d="M 370 180 
                       C 410 145, 460 128, 520 125
                       C 620 125, 700 145, 740 185
                       L 490 180 Z"
                    fill="#0f172a"
                    stroke="#1e293b"
                    strokeWidth="2"
                    opacity="0.95"
                  />

                  {/* 4. ICONIC VERTICAL BMW M TWIN KIDNEY GRILLE */}
                  {/* Left Kidney */}
                  <rect x="185" y="240" width="34" height="52" rx="12" fill="#09090b" stroke="#3b82f6" strokeWidth="1.5" />
                  <line x1="193" y1="245" x2="193" y2="285" stroke="#27272a" strokeWidth="2.5" />
                  <line x1="202" y1="245" x2="202" y2="285" stroke="#27272a" strokeWidth="2.5" />
                  <line x1="211" y1="245" x2="211" y2="285" stroke="#27272a" strokeWidth="2.5" />

                  {/* Right Kidney */}
                  <rect x="225" y="238" width="34" height="52" rx="12" fill="#09090b" stroke="#3b82f6" strokeWidth="1.5" />
                  <line x1="233" y1="243" x2="233" y2="283" stroke="#27272a" strokeWidth="2.5" />
                  <line x1="242" y1="243" x2="242" y2="283" stroke="#27272a" strokeWidth="2.5" />
                  <line x1="251" y1="243" x2="251" y2="283" stroke="#27272a" strokeWidth="2.5" />

                  {/* BMW Roundel on Hood Nose */}
                  <circle cx="222" cy="232" r="6" fill="#09090b" stroke="#94a3b8" strokeWidth="1" />
                  <circle cx="222" cy="232" r="4" fill="#0284c7" />

                  {/* 5. TWIN ICONIC BMW LASER HEADLIGHTS */}
                  {/* Left Laser Light */}
                  <polygon points="120,250 165,242 160,254 125,258" fill="#38bdf8" filter="drop-shadow(0 0 6px #38bdf8)" />
                  {/* Right Laser Light */}
                  <polygon points="268,238 315,232 308,245 272,248" fill="#38bdf8" filter="drop-shadow(0 0 6px #38bdf8)" />

                  {/* 6. FRONT CARBON SPLITTER & LOWER AIR INTAKES */}
                  <path d="M 110 288 L 320 285 L 315 295 L 115 296 Z" fill="#09090b" stroke="#27272a" strokeWidth="1" />

                  {/* 7. FRONT WHEEL */}
                  <circle cx="260" cy="295" r="50" fill="#121316" stroke="#26272b" strokeWidth="6" />
                  <circle cx="260" cy="295" r="38" fill="#18181b" />
                  <g stroke={selectedWheel.id === 'w3' ? '#d97706' : '#e4e4e7'} strokeWidth="3">
                    <line x1="260" y1="295" x2="260" y2="260" />
                    <line x1="260" y1="295" x2="290" y2="280" />
                    <line x1="260" y1="295" x2="280" y2="320" />
                    <line x1="260" y1="295" x2="235" y2="320" />
                    <line x1="260" y1="295" x2="230" y2="280" />
                  </g>

                  {/* 8. REAR WHEEL */}
                  <circle cx="700" cy="295" r="50" fill="#121316" stroke="#26272b" strokeWidth="6" />
                  <circle cx="700" cy="295" r="38" fill="#18181b" />
                  <g stroke={selectedWheel.id === 'w3' ? '#d97706' : '#e4e4e7'} strokeWidth="3">
                    <line x1="700" y1="295" x2="700" y2="260" />
                    <line x1="700" y1="295" x2="730" y2="280" />
                    <line x1="700" y1="295" x2="720" y2="320" />
                    <line x1="700" y1="295" x2="675" y2="320" />
                    <line x1="700" y1="295" x2="670" y2="280" />
                  </g>
                </svg>
              )}

            </div>

            {/* Bottom-Left Live Finish Badge */}
            <div className="absolute bottom-4 left-5 z-20 flex items-center space-x-2 pointer-events-none">
              <span
                className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-md"
                style={{ backgroundColor: selectedPaint.hex }}
              />
              <span className="text-[11px] sm:text-xs font-mono tracking-wider text-zinc-300">
                {selectedPaint.name}
              </span>
            </div>
          </div>

          {/* ========================================================
              CONTROLS PANEL (PAINT FINISHES & WHEELS)
             ======================================================== */}
          <div className="p-5 sm:p-7 bg-zinc-950/95 border-t border-white/10 space-y-6">
            
            {/* 1. Exterior Paint Swatches */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-400">01 // EXTERIOR FINISH</span>
                  <span className="text-zinc-500 text-xs">â€¢</span>
                  <span className="text-xs font-medium text-white">{selectedPaint.name}</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">{selectedPaint.family}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {PAINTS.map((p) => {
                  const isActive = selectedPaint.id === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handlePaintSelect(p)}
                      className={`group relative flex items-center space-x-2 px-3 py-2 rounded-xl transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white/15 border-2 border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                          : 'bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10'
                      }`}
                      title={p.name}
                    >
                      <span
                        className="w-5 h-5 rounded-full shadow-inner border border-white/40 flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ backgroundColor: p.hex }}
                      >
                        {isActive && <Check className="w-3 h-3 text-white drop-shadow" strokeWidth={3} />}
                      </span>
                      <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                        {p.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Forged Alloy Wheels */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-400">02 // FORGED WHEELS</span>
                  <span className="text-zinc-500 text-xs">â€¢</span>
                  <span className="text-xs font-medium text-white">{selectedWheel.name}</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">{selectedWheel.finish}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {WHEELS.map((w) => {
                  const isActive = selectedWheel.id === w.id;
                  return (
                    <button
                      key={w.id}
                      onClick={() => handleWheelSelect(w)}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'border-sky-400 bg-sky-500/10 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                          : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">{w.name}</span>
                        {isActive && <Check className="w-3.5 h-3.5 text-sky-400" />}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                        <span>{w.finish}</span>
                        <span className="text-sky-300">{w.diameter}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Bottom Telemetry & Order Spec CTA */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-6 text-xs font-mono text-zinc-300">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Power</span>
                  <span className="text-white font-semibold text-sm">503 HP</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">0â€“100 km/h</span>
                  <span className="text-white font-semibold text-sm">3.4s</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Base MSRP</span>
                  <span className="text-white font-semibold text-sm">$79,100</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase">Curated Finish</span>
                  <span className="text-sky-400 font-semibold">{selectedPaint.name.split(' ')[0]}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handleSaveSpec}
                  disabled={isSavingSpec}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full border border-sky-400/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer shadow-sm"
                  title="Save custom build to Atelier SQLite Database"
                >
                  <BookmarkPlus className="w-4 h-4 text-sky-400" />
                  <span>{isSavingSpec ? 'SAVING SPEC...' : savedSpecCode ? `✓ SAVED: ${savedSpecCode}` : 'SAVE BESPOKE SPEC'}</span>
                </button>

                <button
                  onClick={handleBookSpec}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_0_25px_rgba(14,165,233,0.4)] cursor-pointer"
                >
                  <span>RESERVE THIS EXACT SPEC</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
