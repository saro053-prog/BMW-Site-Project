import React, { useState, useRef, useEffect } from 'react';
import { Flame, Timer, Award, ChevronRight, Play, Pause, Volume2, VolumeX, X, Maximize2 } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import VehicleImage from '../common/VehicleImage';

export default function MPerformanceShowcase({ onExploreM }) {
  const [lapTime] = useState('7:25.23');
  const [isRevving, setIsRevving] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const inlineVideoRef = useRef(null);
  const modalVideoRef = useRef(null);

  useEffect(() => {
    if (inlineVideoRef.current) {
      inlineVideoRef.current.volume = 1.0;
    }
  }, [isPlayingVideo]);

  useEffect(() => {
    if (isModalOpen) {
      // Immediately pause and mute inline background video so two videos NEVER play audio simultaneously
      if (inlineVideoRef.current) {
        inlineVideoRef.current.pause();
      }
      setIsPlayingVideo(false);
      if (modalVideoRef.current) {
        modalVideoRef.current.volume = 1.0;
      }
    }
  }, [isModalOpen]);

  const handleOpenTheater = () => {
    sound.playClick();
    let resumeTime = 0;
    if (inlineVideoRef.current) {
      resumeTime = inlineVideoRef.current.currentTime || 0;
      inlineVideoRef.current.pause();
    }
    setIsPlayingVideo(false);
    setIsModalOpen(true);
    setTimeout(() => {
      if (modalVideoRef.current) {
        if (resumeTime > 0) modalVideoRef.current.currentTime = resumeTime;
        modalVideoRef.current.volume = 1.0;
        modalVideoRef.current.play().catch(() => {});
      }
    }, 60);
  };

  const handleCloseTheater = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsModalOpen(false);
  };

  const handleIgniteM = () => {
    setIsRevving(true);
    sound.playEngineRoar();
    setTimeout(() => setIsRevving(false), 1200);
  };

  const handleTogglePlay = () => {
    sound.playClick();
    setIsPlayingVideo(prev => {
      const next = !prev;
      if (next && modalVideoRef.current) {
        modalVideoRef.current.pause();
      }
      return next;
    });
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
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex h-1.5 w-32 rounded-full overflow-hidden mb-6">
          <div className="flex-1 bg-[#0066B1]" />
          <div className="flex-1 bg-[#001E50]" />
          <div className="flex-1 bg-[#E21A1A]" />
        </div>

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

        <div className="relative rounded-3xl glass-panel border border-white/10 overflow-hidden mb-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 relative h-80 sm:h-[460px] overflow-hidden bg-black group">
              {isPlayingVideo && !isModalOpen ? (
                <div className="relative w-full h-full bg-black">
                  <video
                    ref={inlineVideoRef}
                    src="/videos/bmw_user_m_power_track_53s_hd.mp4"
                    autoPlay
                    loop
                    playsInline
                    controls
                    muted={isMuted}
                    className="w-full h-full object-contain bg-black contrast-[1.04] saturate-[1.06]"
                  />
                  <div className="absolute top-4 right-4 z-30 flex items-center space-x-2">
                    <button
                      onClick={() => setIsMuted(prev => !prev)}
                      className="p-2 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 backdrop-blur-md transition-all cursor-pointer"
                      title={isMuted ? "Unmute Audio" : "Mute Audio"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-green-400" />}
                    </button>
                    <button
                      onClick={handleOpenTheater}
                      className="p-2 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 backdrop-blur-md transition-all cursor-pointer"
                      title="Fullscreen Cinema View"
                    >
                      <Maximize2 className="w-4 h-4 text-sky-400" />
                    </button>
                    <button
                      onClick={() => setIsPlayingVideo(false)}
                      className="px-3 py-1.5 rounded-full bg-red-600/80 hover:bg-red-600 text-white font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer"
                    >
                      CLOSE FILM
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <VehicleImage
                    src="/images/bmw_models/bmw-m4-coupe.jpg"
                    alt="BMW M High-Performance Machine"
                    vehicleName="BMW M Track Machine"
                    className="w-full h-full object-cover filter contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-[#0f1015] pointer-events-none" />
                  
                  <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-red-500/30 text-[10px] font-mono tracking-widest text-red-400 uppercase z-10">
                    CIRCUIT VALIDATED // NORDSCHLEIFE
                  </div>
                </>
              )}
            </div>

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

              <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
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

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={handleTogglePlay}
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-red-600/15 hover:bg-red-600/30 border border-red-500/40 text-red-300 hover:text-white font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
                  >
                    {isPlayingVideo ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-red-400" />
                        <span>PAUSE TRACK REEL</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-red-400" />
                        <span>WATCH M TRACK REEL (0:53)</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleOpenTheater}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                    title="Open Fullscreen Cinema View"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>THEATER VIEW</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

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

      {/* Fullscreen Cinema Modal for 0:53 M Track Reel */}
      {isModalOpen && (
        <div
          onClick={handleCloseTheater}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 modal-scroll-lock"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-zinc-950 rounded-3xl border border-red-500/40 overflow-hidden shadow-[0_0_80px_rgba(226,26,26,0.4)]"
          >
            <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/60">
              <div className="flex items-center space-x-3">
                <div className="flex h-1.5 w-16 rounded-full overflow-hidden">
                  <div className="flex-1 bg-[#0066B1]" />
                  <div className="flex-1 bg-[#001E50]" />
                  <div className="flex-1 bg-[#E21A1A]" />
                </div>
                <span className="font-mono text-xs text-white uppercase tracking-widest">
                  BMW M POWER // 0:53 CINEMATIC TRACK REEL
                </span>
              </div>
              <button
                onClick={handleCloseTheater}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <video
                ref={modalVideoRef}
                src="/videos/bmw_user_m_power_track_53s_hd.mp4"
                autoPlay
                controls
                playsInline
                className="w-full h-full object-contain contrast-[1.04] saturate-[1.06]"
              />
            </div>
            <div className="p-4 bg-zinc-950/80 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>ACOUSTICS: HIGH-FIDELITY STEREO UNCOMPRESSED</span>
              <span className="text-red-400 font-semibold">M DIVISION TRACK PROVING GROUND</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

