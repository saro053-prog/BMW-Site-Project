import React, { useState, useRef, useEffect } from 'react';
import { GALLERY_VIDEOS, GALLERY_CATEGORIES } from '../../data/galleryData';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  MapPin,
  Flame,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { sound } from '../../utils/soundEngine';

/**
 * Individual Interactive Video Gallery Card
 */
function GalleryVideoCard({ item, onOpenModal }) {
  const videoRef = useRef(null);
  const progressBarRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Direct DOM update eliminates 4-6 React component re-renders per second
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration && progressBarRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      progressBarRef.current.style.width = `${p}%`;
    }
  };

  const toggleSound = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted) {
        if (item.category.includes('Electric')) {
          sound.playElectricWhoosh();
        } else {
          sound.playEngineRoar();
        }
      }
    }
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  return (
    <div
      onClick={() => onOpenModal(item)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative h-96 rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-sky-400/60 transition-all duration-500 cursor-pointer shadow-2xl flex flex-col justify-between"
    >
      {/* 1080p Video Element */}
      <video
        ref={videoRef}
        src={item.videoUrl}
        poster={item.poster}
        muted={isMuted}
        loop
        playsInline
        preload="none"
        onTimeUpdate={handleTimeUpdate}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Gradient Scrims for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/60 pointer-events-none" />

      {/* Top Bar: Series Badge, Resolution & Sound Toggle */}
      <div className="relative z-10 p-5 flex items-start justify-between">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-sky-400 border border-sky-400/30">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span>{item.seriesTag}</span>
          </span>
          <span className="text-[10px] font-mono text-zinc-300 ml-1">
            {item.resolution} &bull; {item.duration}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleSound}
            className="p-2 rounded-full bg-black/60 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-all cursor-pointer"
            title={isMuted ? 'Unmute Audio Preview' : 'Mute Audio'}
            aria-label="Toggle Sound"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-sky-400" />}
          </button>

          <button
            onClick={togglePlay}
            className="p-2 rounded-full bg-black/60 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-all cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
            aria-label="Toggle Play"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>

          <div className="p-2 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 group-hover:bg-sky-400 group-hover:text-black transition-all">
            <Maximize2 className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Bottom Bar: Telemetry Stats & Metadata */}
      <div className="relative z-10 p-5 pt-0">
        <div className="flex items-center space-x-2 text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
          <MapPin className="w-3 h-3 text-sky-400" />
          <span>{item.location}</span>
        </div>

        <h3 className="text-base font-semibold text-white tracking-wide group-hover:text-sky-300 transition-colors line-clamp-1 mb-2">
          {item.title}
        </h3>

        {/* Live Performance Telemetry Grid */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
          <div className="bg-white/5 rounded-lg p-1.5 backdrop-blur-sm border border-white/5">
            <span className="block text-[9px] font-mono text-zinc-400 uppercase">Power</span>
            <span className="text-xs font-semibold text-white font-mono">{item.telemetry.power?.split(' ')[0]} HP</span>
          </div>
          <div className="bg-white/5 rounded-lg p-1.5 backdrop-blur-sm border border-white/5">
            <span className="block text-[9px] font-mono text-zinc-400 uppercase">0–100</span>
            <span className="text-xs font-semibold text-sky-300 font-mono">{item.telemetry.acceleration?.split(' ')[0]}</span>
          </div>
          <div className="bg-white/5 rounded-lg p-1.5 backdrop-blur-sm border border-white/5">
            <span className="block text-[9px] font-mono text-zinc-400 uppercase">Top Speed</span>
            <span className="text-xs font-semibold text-white font-mono">{item.telemetry.topSpeed?.split(' ')[0]}</span>
          </div>
        </div>

        {/* Video Scrubber Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-3">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-150"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Main Cinematic Video Gallery Component
 */
export default function CinematicGallery({ onOpenTestDrive }) {
  const [activeCategory, setActiveCategory] = useState('All Series Videos');
  const [lightboxVideo, setLightboxVideo] = useState(null);
  const [lightboxMuted, setLightboxMuted] = useState(false);
  const [lightboxPlaying, setLightboxPlaying] = useState(true);
  const modalVideoRef = useRef(null);

  const filteredItems = activeCategory === 'All Series Videos'
    ? GALLERY_VIDEOS
    : GALLERY_VIDEOS.filter((item) => item.category === activeCategory);

  const handleCategoryClick = (cat) => {
    sound.playClick();
    setActiveCategory(cat);
  };

  const handleOpenLightbox = (item) => {
    sound.playChime();
    setLightboxVideo(item);
    setLightboxPlaying(true);
    setLightboxMuted(false);
  };

  const handleCloseLightbox = () => {
    sound.playClick();
    setLightboxVideo(null);
  };

  // Lock background scroll when lightbox is active
  useEffect(() => {
    if (lightboxVideo) {
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      if (window.__lenis) window.__lenis.stop();
    } else {
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    }
    return () => {
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    };
  }, [lightboxVideo]);

  return (
    <section id="gallery" className="relative w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#08080a] text-white overflow-hidden">
      {/* Background Ambience Glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.25em] text-sky-400 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE COMPLETE BMW SERIES // 1080P CINEMATIC VAULT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white uppercase">
              CINEMATIC <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-white to-zinc-300">VIDEO ARCHIVE</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-xl">
              Experience the full BMW fleet in motion: 1 to 8 Series, M Performance division, i Electric mobility, and X Series SAVs in 4K 60FPS high-definition footage.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 md:mt-0 flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none max-w-full">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-sky-500 text-black font-semibold shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                    : 'glass-panel text-zinc-400 hover:text-white hover:border-white/30 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid (8 Dynamic Video Dossiers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <GalleryVideoCard key={item.id} item={item} onOpenModal={handleOpenLightbox} />
          ))}
        </div>
      </div>

      {/* Fullscreen Video Theater Lightbox Modal */}
      {lightboxVideo && (
        <div
          data-lenis-prevent="true"
          onClick={handleCloseLightbox}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 lg:p-8 animate-fade-in overscroll-contain modal-scroll-lock"
        >
          <div
            data-lenis-prevent="true"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-3xl glass-panel border border-white/20 bg-zinc-950/98 shadow-2xl flex flex-col lg:flex-row overflow-hidden"
          >
            {/* Close Modal Button */}
            <button
              onClick={handleCloseLightbox}
              className="absolute top-4 right-4 z-40 p-2.5 rounded-full bg-black/70 hover:bg-white/20 text-white border border-white/15 transition-all cursor-pointer"
              title="Close Theater"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Full 1080p Cinematic Player (7 Cols) */}
            <div className="lg:w-7/12 relative bg-black flex flex-col justify-center min-h-[350px] lg:min-h-[580px]">
              <video
                ref={modalVideoRef}
                src={lightboxVideo.videoUrl}
                poster={lightboxVideo.poster}
                autoPlay
                muted={lightboxMuted}
                loop
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Player Overlay Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

              {/* Custom Playback Bar Controls */}
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between z-20">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      if (modalVideoRef.current) {
                        if (lightboxPlaying) {
                          modalVideoRef.current.pause();
                          setLightboxPlaying(false);
                        } else {
                          modalVideoRef.current.play();
                          setLightboxPlaying(true);
                        }
                      }
                    }}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/15 cursor-pointer transition-all"
                  >
                    {lightboxPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>

                  <button
                    onClick={() => {
                      const next = !lightboxMuted;
                      setLightboxMuted(next);
                      if (modalVideoRef.current) modalVideoRef.current.muted = next;
                    }}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/15 cursor-pointer transition-all"
                  >
                    {lightboxMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
                  </button>

                  <span className="text-xs font-mono text-zinc-300">
                    {lightboxVideo.resolution} &bull; {lightboxVideo.duration}
                  </span>
                </div>

                <div className="px-3 py-1 rounded-full bg-black/60 border border-white/15 text-[10px] font-mono text-sky-400 uppercase tracking-widest">
                  Live Playback
                </div>
              </div>
            </div>

            {/* Right Column: Deep Engineering Telemetry Dossier (5 Cols) */}
            <div className="lg:w-5/12 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-zinc-950/70 border-t lg:border-t-0 lg:border-l border-white/10">
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
                  <Flame className="w-3.5 h-3.5 text-sky-400" />
                  <span>{lightboxVideo.series}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-2">
                  {lightboxVideo.title}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-light">
                  {lightboxVideo.caption}
                </p>

                {/* Technical Specifications Dossier Table */}
                <div className="border border-white/10 rounded-2xl overflow-hidden glass-panel mb-6">
                  <div className="bg-white/5 px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">TELEMETRY BENCHMARK</span>
                    <span className="text-[10px] font-mono text-sky-400">{lightboxVideo.badge}</span>
                  </div>

                  <div className="p-4 space-y-3 text-xs">
                    {Object.entries(lightboxVideo.telemetry).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                        <span className="font-mono text-zinc-400 uppercase text-[10px]">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="font-mono font-semibold text-white text-right ml-4">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                {onOpenTestDrive && (
                  <button
                    onClick={() => {
                      handleCloseLightbox();
                      onOpenTestDrive();
                    }}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-black font-semibold text-xs font-mono uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all cursor-pointer"
                  >
                    <span>SCHEDULE VIP ATELIER DRIVE</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={() => {
                    handleCloseLightbox();
                    const el = document.getElementById('catalogue') || document.getElementById('studio');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 px-6 rounded-xl glass-panel hover:bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>EXPLORE VEHICLE SPECIFICATIONS</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
