import React, { useState } from 'react';
import { Flame, Timer, Award, ChevronRight } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import VehicleImage from '../common/VehicleImage';

/**
 * MPerformanceShowcase Component
 * Highlights the high-performance BMW M division heritage, benchmark lap times, and telemetry metrics.
 */
export default function MPerformanceShowcase({ onExploreM }) {
  const [lapTime] = useState('7:25.23');
  const [isRevving, setIsRevving] = useState(false);

  // Trigger engine rev simulation and sound
  const handleIgniteM = () => {
    setIsRevving(true);
    sound.playEngineRoar();
    setTimeout(() => setIsRevving(false), 1200);
  };

  const mHighlights = [
    {
      metric: '738 HP',
      label: 'PEAK OUTPUT',
      desc: 'BMW XM Label Red: Most powerful M production engine ever engineered',
    },
    {
      metric: '3.0s',
      label: '0–100 KM/H',
      desc: 'Instantaneous launch control with M xDrive variable all-wheel drive',
    },
    {
      metric: '800°C+',
      label: 'THERMAL RESISTANCE',
      desc: 'M Carbon Ceramic brake rotors providing relentless track endurance',
    },
    {
      metric: '10-STAGE',
      label: 'DRIFT CONTROL',
      desc: 'M Traction Control allowing fine-tuned yaw angle thresholds',
    },
  ];

  return (
    <section
      id="m-power"
      className="relative w-full py-28 px-4 sm:px-6 lg:px-8 carbon-pattern text-white overflow-hidden border-y border-red-500/20"
    >
      {/* Background Lighting & M Glow Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* M Tricolor Ribbon Bar (Blue, Purple, Red) */}
        <div className="flex h-1.5 w-32 rounded-full overflow-hidden mb-6">
          <div className="flex-1 bg-[#0066B1]" />
          <div className="flex-1 bg-[#001E50]" />
          <div className="flex-1 bg-[#E21A1A]" />
        </div>

        {/* Section Headline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-red-500">
              HIGH-PERFORMANCE MOTORSPORT DIVISION
            </span>
            <h2 className="text-4xl sm:text-6xl font-extralight tracking-tight text-white uppercase mt-2">
              BMW M.{' '}
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-white">
                BORN ON THE TRACK.
              </span>
            </h2>
          </div>

          <div className="mt-6 lg:mt-0 flex items-center space-x-4">
            <button
              onClick={handleIgniteM}
              className={`px-6 py-3.5 rounded-full border border-red-500/50 bg-red-600/20 hover:bg-red-600/30 text-white font-mono text-xs uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer shadow-[0_0_25px_rgba(226,26,26,0.3)] ${
                isRevving ? 'scale-105 border-red-400 ring-2 ring-red-500/50' : ''
              }`}
            >
              <Flame className="w-4 h-4 text-red-500 animate-pulse" />
              <span>{isRevving ? 'TWIN-TURBO ROARING...' : 'REV M TWIN-TURBO V8'}</span>
            </button>
          </div>
        </div>

        {/* M Centerpiece Stage: Visual & Telemetry */}
        <div className="relative rounded-3xl glass-panel border border-white/10 overflow-hidden mb-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Visual Media - Authentic BMW M Track Car */}
            <div className="lg:col-span-7 relative h-80 sm:h-[460px] overflow-hidden bg-black">
              <VehicleImage
                src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85"
                alt="BMW M High-Performance Machine"
                vehicleName="BMW M Track Machine"
                className="w-full h-full object-cover filter contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-[#0f1015] pointer-events-none" />
              <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-red-500/30 text-[10px] font-mono tracking-widest text-red-400 uppercase z-10">
                CIRCUIT VALIDATED // NORDSCHLEIFE
              </div>
            </div>

            {/* M Lap Telemetry & Philosophy */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">
                  <Timer className="w-4 h-4 text-red-500" />
                  <span>NÜRBURGRING BENCHMARK LAP</span>
                </div>

                <div className="text-5xl font-mono font-light text-white tracking-tight text-metallic">
                  {lapTime}
                </div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase block mt-1">
                  OFFICIAL LAP TIME // 20.832 KM CIRCUIT
                </span>

                <p className="mt-6 text-sm text-zinc-300 font-light leading-relaxed">
                  Every M automobile is honed on the world’s most grueling proving ground:
                  the Nürburgring Nordschleife. Our engineers calibrate damper rebound, differential
                  vectoring, and oil starvation pumps under sustained 1.4G lateral acceleration.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center">
                    <Award className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-white block">50+ Years of M</span>
                    <span className="text-[10px] text-zinc-400 font-mono">1972 — Present</span>
                  </div>
                </div>

                <a
                  href="#catalogue"
                  onClick={() => {
                    sound.playClick();
                    if (onExploreM) onExploreM();
                  }}
                  className="inline-flex items-center space-x-1.5 text-xs font-mono uppercase text-red-400 hover:text-red-300 tracking-wider"
                >
                  <span>SEE ALL M MODELS</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Performance Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mHighlights.map((highlight, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl glass-panel border border-white/10 hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 group"
            >
              <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block">
                {highlight.label}
              </span>
              <span className="text-3xl font-light text-white tracking-tight my-2 block group-hover:text-red-400 transition-colors">
                {highlight.metric}
              </span>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                {highlight.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
