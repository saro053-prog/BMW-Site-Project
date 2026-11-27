import React, { useState, useEffect } from 'react';
import { X, Volume2, GitCompare, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { useComparison } from '../../context/useComparison';
import VehicleImage from '../common/VehicleImage';

export default function VehicleDetailModal({ vehicle, onClose, onOpenTestDrive }) {
  const [activeTab, setActiveTab] = useState('exterior');
  const [userSelectedColor, setUserSelectedColor] = useState(null);
  const [prevVehicleId, setPrevVehicleId] = useState(vehicle?.id);
  const { toggleVehicle, isCompared } = useComparison();

  useEffect(() => {
    if (vehicle) {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      document.body.classList.add('modal-open');
      if (!document.body.dataset.bmwModalScroll) {
        document.body.dataset.bmwModalScroll = String(scrollY);
      }
      if (window.__lenis) window.__lenis.stop();
    } else {
      const savedScroll = parseInt(document.body.dataset.bmwModalScroll || '-1', 10);
      document.body.classList.remove('modal-open');
      delete document.body.dataset.bmwModalScroll;
      if (savedScroll >= 0) {
        window.scrollTo({ top: savedScroll, behavior: 'instant' });
        if (window.__lenis) {
          window.__lenis.scrollTo(savedScroll, { immediate: true });
          window.__lenis.start();
        }
      } else if (window.__lenis) {
        window.__lenis.start();
      }
    }
    return () => {
      const savedScroll = parseInt(document.body.dataset.bmwModalScroll || '-1', 10);
      document.body.classList.remove('modal-open');
      delete document.body.dataset.bmwModalScroll;
      if (savedScroll >= 0) {
        window.scrollTo({ top: savedScroll, behavior: 'instant' });
        if (window.__lenis) {
          window.__lenis.scrollTo(savedScroll, { immediate: true });
          window.__lenis.start();
        }
      } else if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [vehicle]);

  if (vehicle?.id !== prevVehicleId) {
    setPrevVehicleId(vehicle?.id);
    setUserSelectedColor(null);
  }

  const selectedColor = userSelectedColor || vehicle?.colors?.[0] || null;

  if (!vehicle) return null;

  const compared = isCompared(vehicle.id);

  const handlePlaySound = () => {
    if (vehicle.isElectric) {
      sound.playElectricWhoosh();
    } else {
      sound.playEngineRoar();
    }
  };

  const handleColorChange = (col) => {
    sound.playChime();
    setUserSelectedColor(col);
  };

  return (
    <div
      data-lenis-prevent="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl overflow-y-auto animate-fade-in overscroll-contain modal-scroll-lock"
    >
      <div
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-3xl glass-panel border border-white/20 bg-zinc-950/95 overflow-hidden shadow-2xl my-auto flex flex-col max-h-[90vh]"
      >
        <div className="relative px-6 py-5 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/5 border border-white/10 text-sky-400">
              {vehicle.series}
            </span>
            <span className="text-xs font-mono text-zinc-400">{vehicle.modelCode}</span>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-1 overscroll-contain"
        >
          <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden bg-black border border-white/10">
            <VehicleImage
              src={activeTab === 'interior' ? vehicle.interiorImage : vehicle.heroImage}
              alt={vehicle.name}
              vehicleName={vehicle.name}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none" />

            {activeTab === 'exterior' && selectedColor && (
              <div
                className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none transition-all duration-700"
                style={{ backgroundColor: selectedColor.hex }}
              />
            )}

            <div className="absolute top-4 left-4 flex space-x-2 z-10">
              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('exterior');
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider backdrop-blur-md border transition-all cursor-pointer ${
                  activeTab === 'exterior'
                    ? 'bg-white text-black border-white'
                    : 'bg-black/50 text-zinc-300 border-white/15 hover:border-white/40'
                }`}
              >
                EXTERIOR
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('interior');
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider backdrop-blur-md border transition-all cursor-pointer ${
                  activeTab === 'interior'
                    ? 'bg-white text-black border-white'
                    : 'bg-black/50 text-zinc-300 border-white/15 hover:border-white/40'
                }`}
              >
                INTERIOR
              </button>
            </div>

            <button
              onClick={handlePlaySound}
              className="absolute bottom-4 right-4 flex items-center space-x-2 px-4 py-2 rounded-full glass-panel hover:border-sky-400/50 text-xs text-zinc-200 hover:text-white transition-all cursor-pointer shadow-xl z-10"
            >
              <Volume2 className="w-4 h-4 text-sky-400" />
              <span className="uppercase tracking-widest text-[11px]">
                {vehicle.isElectric ? 'PLAY SOUND' : 'IGNITE EXHAUST'}
              </span>
            </button>

            <div className="absolute bottom-4 left-4 z-10 max-w-lg">
              <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                {vehicle.name}
              </h2>
              <p className="text-xs text-zinc-300 mt-1 font-light">{vehicle.tagline}</p>
            </div>
          </div>

          {vehicle.colors && vehicle.colors.length > 0 && (
            <div className="glass-panel-subtle p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-zinc-400">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span className="uppercase font-mono tracking-wider">OFFICIAL FINISH:</span>
                <span className="text-white font-medium">{selectedColor?.name}</span>
              </div>

              <div className="flex items-center space-x-2">
                {vehicle.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => handleColorChange(c)}
                    title={c.name}
                    className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                      selectedColor?.name === c.name
                        ? 'border-white scale-125 shadow-[0_0_12px_#38bdf8]'
                        : 'border-white/30 hover:scale-110'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">ACCELERATION</span>
              <span className="text-2xl font-light text-white mt-1 block">{vehicle.acceleration}</span>
              <span className="text-[11px] text-zinc-500 font-mono">0–100 km/h</span>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">POWER OUTPUT</span>
              <span className="text-2xl font-light text-white mt-1 block">{vehicle.powerHp} HP</span>
              <span className="text-[11px] text-zinc-500 font-mono">{vehicle.torqueNm} Nm Torque</span>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">TOP SPEED</span>
              <span className="text-xl font-light text-white mt-1 block">{vehicle.topSpeed}</span>
              <span className="text-[11px] text-zinc-500 font-mono">Electronically Governed</span>
            </div>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">EFFICIENCY / RANGE</span>
              <span className="text-lg font-light text-white mt-1 block">
                {vehicle.isElectric ? vehicle.rangeWltp : vehicle.fuelConsumption}
              </span>
              <span className="text-[11px] text-zinc-500 font-mono">WLTP Combined</span>
            </div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-6">
            <h4 className="text-xs uppercase font-mono tracking-widest text-sky-400 mb-4">
              TECHNICAL SPECIFICATIONS
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 text-xs">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400 font-mono">Powertrain</span>
                <span className="text-white text-right max-w-xs">{vehicle.powertrain}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400 font-mono">Drivetrain</span>
                <span className="text-white">{vehicle.drivetrain}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400 font-mono">Transmission</span>
                <span className="text-white">{vehicle.transmission || 'Single-Speed Electric Drive'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400 font-mono">Dimensions</span>
                <span className="text-white text-right">{vehicle.dimensions || '5,000 x 1,900 x 1,450 mm'}</span>
              </div>
              {vehicle.isElectric && (
                <>
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-400 font-mono">Battery Capacity</span>
                    <span className="text-white">{vehicle.batteryKwh} kWh High-Voltage</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-400 font-mono">Charging Speed</span>
                    <span className="text-white text-right">{vehicle.chargingSpeed}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {vehicle.features && vehicle.features.length > 0 && (
            <div>
              <h4 className="text-xs uppercase font-mono tracking-widest text-sky-400 mb-3">
                KEY INNOVATIONS & EQUIPMENT
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vehicle.features.map((feat, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-start space-x-2 text-xs text-zinc-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 sm:px-8 py-5 border-t border-white/10 bg-black/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase text-zinc-500 block">{vehicle.priceNote}</span>
            <span className="text-2xl font-light text-white">{vehicle.price}</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => toggleVehicle(vehicle)}
              className={`flex-1 sm:flex-none px-5 py-3 rounded-xl border text-xs font-mono uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                compared
                  ? 'bg-sky-500 border-sky-400 text-white'
                  : 'border-white/20 bg-white/5 text-zinc-300 hover:text-white hover:border-white/40'
              }`}
            >
              {compared ? <Check className="w-4 h-4" /> : <GitCompare className="w-4 h-4" />}
              <span>{compared ? 'IN COMPARISON' : 'ADD TO COMPARE'}</span>
            </button>

            <button
              onClick={() => {
                sound.playChime();
                onClose();
                onOpenTestDrive(vehicle);
              }}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-xl cursor-pointer"
            >
              <span>BOOK TEST DRIVE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

