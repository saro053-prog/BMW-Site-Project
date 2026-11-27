import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, GitCompare, Menu, X, ArrowUpRight } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { useComparison } from '../../context/useComparison';
import BmwEmblem from '../common/BmwEmblem';

export default function Navbar({ onOpenTestDrive }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const { selectedVehicles, openCompareModal } = useComparison();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const nextState = sound.toggleMute();
    setIsMuted(nextState);
    if (!nextState) sound.playClick();
  };

  const navLinks = [
    { name: 'MODELS', href: '#catalogue' },
    { name: 'ENGINEERING', href: '#engineering' },
    { name: 'M POWER', href: '#m-power' },
    { name: 'ELECTRIFIED', href: '#electric' },
    { name: 'STUDIO 360°', href: '#studio' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'ATELIERS', href: '#dealers' },
  ];

  const handleLinkClick = () => {
    sound.playClick();
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0c1017]/90 backdrop-blur-2xl border-b border-white/10 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-[#05070b]/90 via-[#05070b]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official BMW Roundel Logo */}
          <a
            href="#"
            onClick={() => sound.playClick()}
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <BmwEmblem className="w-10 h-10 group-hover:scale-105 transition-transform" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-[0.25em] text-white">BMW</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-400">NextGen</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="text-xs uppercase tracking-[0.2em] text-zinc-300 hover:text-white transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-4">
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              title={isMuted ? 'Unmute Acoustic Engine' : 'Mute Acoustic Engine'}
              className="p-2 rounded-full border border-white/10 hover:border-sky-400/50 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-zinc-400" />
              ) : (
                <div className="flex items-center space-x-1">
                  <Volume2 className="w-4 h-4 text-sky-400" />
                  <span className="flex space-x-0.5 items-end h-3">
                    <span className="w-0.5 h-2 bg-sky-400 animate-pulse" />
                    <span className="w-0.5 h-3 bg-sky-400 animate-pulse delay-75" />
                    <span className="w-0.5 h-1 bg-sky-400 animate-pulse delay-150" />
                  </span>
                </div>
              )}
            </button>

            {/* Compare Drawer Trigger */}
            {selectedVehicles.length > 0 && (
              <button
                onClick={openCompareModal}
                className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full border border-sky-400/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 text-xs tracking-wider transition-all cursor-pointer animate-fade-in"
              >
                <GitCompare className="w-3.5 h-3.5" />
                <span>COMPARE ({selectedVehicles.length})</span>
              </button>
            )}

            {/* VIP Test Drive Call-To-Action */}
            <button
              onClick={() => {
                sound.playChime();
                onOpenTestDrive();
              }}
              className="hidden sm:inline-flex items-center space-x-2 px-5 py-2.5 rounded-full
                border border-sky-400/30 bg-gradient-to-r from-blue-600 via-sky-600 to-blue-700
                hover:from-blue-500 hover:to-sky-500 hover:border-sky-300/50 hover:scale-[1.02]
                text-xs font-semibold uppercase tracking-[0.16em] text-white
                transition-all duration-300 shadow-[0_0_20px_rgba(0,102,177,0.35)] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] cursor-pointer"
            >
              <span>BOOK TEST DRIVE</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sky-200" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 text-zinc-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-2xl lg:hidden flex flex-col pt-24 px-6 pb-8 border-b border-white/10">
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="text-lg font-light tracking-[0.2em] text-zinc-200 hover:text-sky-400 py-1 border-b border-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 flex flex-col space-y-3">
            {selectedVehicles.length > 0 && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCompareModal();
                }}
                className="w-full py-3 rounded-xl border border-sky-400/40 bg-sky-500/10 text-sky-300 text-xs tracking-widest uppercase flex items-center justify-center space-x-2"
              >
                <GitCompare className="w-4 h-4" />
                <span>COMPARE ({selectedVehicles.length}) MODELS</span>
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                sound.playChime();
                onOpenTestDrive();
              }}
              className="w-full py-3 rounded-xl bg-white text-black font-semibold text-xs tracking-widest uppercase flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>REQUEST VIP TEST DRIVE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
