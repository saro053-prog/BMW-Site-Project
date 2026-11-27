import React, { useState } from 'react';
// Lucide icons used for telemetry and audio feedback
import { Cpu, Volume2 } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

const SPEC_CATEGORIES = [
  { id: 'powertrain', label: 'POWERTRAIN & ENGINE' },
  { id: 'aerodynamics', label: 'AERODYNAMICS & CD' },
  { id: 'chassis', label: 'CHASSIS & DYNAMICS' },
  { id: 'cockpit', label: 'CONTROL CENTER // COCKPIT' },
];

const SPEC_DATA = {
  powertrain: [
    { label: 'Acceleration (0-100 km/h)', value: '4.4 sec', note: 'Launch control active' },
    { label: 'Electric motor output (bhp)', value: '143 hp (105 kW)', note: 'Front-axle electric synchronous' },
    { label: 'TwinPower Turbo combustion engine', value: '231 hp (170 kW)', note: 'Rear-axle 1.5L 3-cylinder turbo' },
    { label: 'Total combined system output', value: '374 hp (275 kW)', note: 'All-wheel hybrid vectoring' },
    { label: 'Cylinders / valves per cylinder', value: '3 / 4', note: 'High-precision direct injection' },
    { label: 'Engine displacement', value: '1,499 cc', note: 'Aluminium crankcase block' },
    { label: 'Stroke / bore', value: '94.6 x 82.0 mm', note: 'Optimized combustion chamber' },
    { label: 'Maximum combined torque', value: '320 Nm + 250 Nm', note: 'Peak instantaneous electric torque' },
    { label: 'Compression ratio', value: '9.5 : 1', note: 'High thermal thermodynamic efficiency' },
    { label: 'High-voltage lithium-ion battery', value: '11.6 kWh', note: 'Center tunnel low-CG placement' },
  ],
  aerodynamics: [
    { label: 'Aerodynamic Drag Coefficient', value: 'Cd 0.26', note: 'Streamlined Kamm-tail teardrop body' },
    { label: 'Active Front Air Flaps', value: 'Dynamic 3-Stage', note: 'Opens exclusively under extreme thermal demand' },
    { label: 'Air Curtains & Air Breathers', value: 'Integrated Flanks', note: 'Directs wheel well turbulence smoothly outward' },
    { label: 'Aerodynamic Roofline', value: 'Layering Design', note: 'Carbon-fiber reinforced polymer channel' },
    { label: 'Rear Floating U-Channel Spoilers', value: 'Zero Lift Profile', note: 'Generates balanced downforce at 250 km/h' },
    { label: 'Underbody Paneling', value: '100% Sealed Flat', note: 'Smooth floor pan minimizes turbulent vortices' },
  ],
  chassis: [
    { label: 'Weight Distribution', value: '49 : 51', note: 'Optimal front-to-rear sports car equilibrium' },
    { label: 'Chassis Architecture', value: 'LifeDrive CFRP', note: 'Carbon passenger cell with aluminium subframes' },
    { label: 'Braking Distance (100-0 km/h)', value: '34.0 meters', note: 'Ventilated lightweight composite rotors' },
    { label: 'Suspension Configuration', value: 'Adaptive M Dampers', note: 'Double-wishbone front / 5-link rear' },
    { label: 'Steering Mechanism', value: 'Electric EPS Servotronic', note: 'Speed-sensitive variable ratio rack' },
    { label: 'Curb Weight (DIN)', value: '1,535 kg', note: 'Lightest plug-in sports coupe in class' },
  ],
  cockpit: [
    { label: 'Cockpit Architecture', value: 'BMW Curved Display', note: 'Frameless anti-reflective floating glass' },
    { label: 'Digital Instrument Cluster', value: '12.3-inch OLED', note: 'Track telemetry and dynamic G-meter' },
    { label: 'Central Infotainment Display', value: '14.9-inch HD Touch', note: 'BMW Operating System 8.5 with QuickSelect' },
    { label: 'Head-Up Display Projection', value: 'Full Color 3D HUD', note: 'Projects shift lights and nav directly into sight' },
    { label: 'Acoustic Sound System', value: 'Harman Kardon 360W', note: '11 bespoke high-fidelity spatial speakers' },
    { label: 'Interior Upholstery', value: 'Naturally Tanned Leather', note: 'Olive leaf extract tanned exclusive hide' },
  ]
};

export default function VehicleSpecificationsShowcase() {
  const [activeCategory, setActiveCategory] = useState('powertrain');

  const handleTabChange = (catId) => {
    sound.playClick();
    setActiveCategory(catId);
  };

  const handleAcousticDemo = () => {
    sound.playEngineRoar();
  };

  return (
    <section
      id="vehicle-specifications"
      className="relative w-full bg-[#05070b] text-white py-24 px-6 sm:px-12 lg:px-16 border-t border-white/10 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-blue-900/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Top Header (Matching Reference Video) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-sky-400 font-mono text-xs uppercase tracking-[0.3em] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span>TECHNICAL DOSSIER // OFFICIAL SPECIFICATION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white flex items-center space-x-3">
              <span className="text-sky-400 font-mono font-normal">|</span>
              <span>SPECIFICATIONS</span>
            </h2>
          </div>

          {/* Quick HUD Metrics Bar (Matching Reference Frame 4) */}
          <div className="flex items-center space-x-6 sm:space-x-8 bg-zinc-950/80 border border-white/10 rounded-2xl px-6 py-3.5 backdrop-blur-md">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">0-100 KM/H</span>
              <span className="text-xl font-light text-white tracking-tight">4.4 <span className="text-xs text-sky-400 font-mono">sec</span></span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">TOTAL POWER</span>
              <span className="text-xl font-light text-white tracking-tight">374 <span className="text-xs text-sky-400 font-mono">hp</span></span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">TOP SPEED</span>
              <span className="text-xl font-light text-white tracking-tight">250 <span className="text-xs text-sky-400 font-mono">km/h</span></span>
            </div>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 border-b border-white/5 scrollbar-none">
          {SPEC_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleTabChange(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/50 shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                  : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Main Content Layout: Two-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: The Detailed Technical Specifications Table (Matching Reference Video Frame 4) */}
          <div className="lg:col-span-7 glass-panel border border-white/10 rounded-2xl p-6 sm:p-8 bg-zinc-950/70 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-400">
                BENCHMARK TELEMETRY & MEASUREMENTS
              </span>
              <span className="text-xs font-mono text-sky-400 uppercase">
                {SPEC_CATEGORIES.find(c => c.id === activeCategory)?.label}
              </span>
            </div>

            <div className="divide-y divide-white/5 space-y-1">
              {SPEC_DATA[activeCategory].map((spec, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 group hover:bg-white/[0.02] px-2 rounded-lg transition-colors"
                >
                  <div>
                    <span className="text-sm text-zinc-300 font-light group-hover:text-white transition-colors">
                      {spec.label}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-mono block mt-0.5">
                      {spec.note}
                    </span>
                  </div>

                  <div className="text-right sm:pl-4">
                    <span className="text-sm sm:text-base font-mono text-sky-300 font-medium tracking-tight">
                      {spec.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Utility Action */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={handleAcousticDemo}
                className="px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono tracking-wider uppercase text-zinc-200 hover:text-white flex items-center space-x-2 transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-sky-400" />
                <span>START ACOUSTIC EXHAUST SIMULATION</span>
              </button>

              <span className="text-[11px] font-mono text-zinc-500">
                OFFICIAL BMW AG MUNICH SPECIFICATION
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Illuminated Vehicle Visual & Feature Callouts (Matching Reference Video Frame 4 & 5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Illuminated Front Headlight Hero Card */}
            <div className="relative rounded-2xl overflow-hidden border border-white/15 glass-panel bg-zinc-950 group">
              <img
                src="/images/hero/bmw_laserlight_glow.jpg"
                alt="BMW Laserlight Illuminated Front"
                className="w-full h-72 sm:h-80 object-cover object-center filter brightness-95 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
              
              {/* Overlay Badge */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/60 border border-sky-400/40 text-[10px] font-mono uppercase tracking-widest text-sky-300 backdrop-blur-md">
                BMW LASERLIGHT 650M
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 inset-x-4 z-10">
                <h4 className="text-lg font-light text-white tracking-wide">
                  ICONIC GLOW & AERODYNAMIC DUCTING
                </h4>
                <p className="text-xs text-zinc-300 font-light mt-1">
                  Laserlight diodes project selective anti-dazzle beams twice as far as conventional full LED headlamps.
                </p>
              </div>
            </div>

            {/* Control Center of the Future Preview Card (Matching Reference Video Frame 6) */}
            <div className="glass-panel border border-white/10 rounded-2xl p-6 bg-zinc-950/80 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center space-x-2 text-sky-400 text-xs font-mono uppercase tracking-wider">
                  <Cpu className="w-4 h-4" />
                  <span>CONTROL CENTER OF THE FUTURE</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">BMW IDRIVE 8.5</span>
              </div>

              <p className="text-xs text-zinc-300 font-light leading-relaxed mb-4">
                The driver-centric architecture features curved high-resolution glass displays oriented directly toward the pilot, integrating instant real-time telemetry, torque distribution graphs, and adaptive driving modes.
              </p>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-zinc-400 block">DISPLAY CURVE</span>
                  <span className="text-sm font-mono text-white mt-0.5 block">14.9" + 12.3"</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-zinc-400 block">COCKPIT LATENCY</span>
                  <span className="text-sm font-mono text-sky-300 mt-0.5 block">&lt; 12 ms</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}