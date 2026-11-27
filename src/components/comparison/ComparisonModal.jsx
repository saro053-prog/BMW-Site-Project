import React, { useEffect } from 'react';
import { X, Trash2, ArrowRight, GitCompare } from 'lucide-react';
import { useComparison } from '../../context/useComparison';
import { sound } from '../../utils/soundEngine';

export default function ComparisonModal({ onOpenTestDrive }) {
  const { selectedVehicles, removeVehicle, clearAll, isCompareModalOpen, closeCompareModal } = useComparison();

  useEffect(() => {
    if (isCompareModalOpen) {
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
  }, [isCompareModalOpen]);

  if (!isCompareModalOpen) return null;

  const bestAcc = selectedVehicles.length > 0
    ? Math.min(...selectedVehicles.map((v) => parseFloat(v.acceleration) || 99))
    : 0;

  const bestHp = selectedVehicles.length > 0
    ? Math.max(...selectedVehicles.map((v) => v.powerHp || 0))
    : 0;

  return (
    <div
      data-lenis-prevent="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl overflow-y-auto animate-fade-in overscroll-contain modal-scroll-lock"
    >
      <div
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl rounded-3xl glass-panel border border-white/20 bg-zinc-950/95 overflow-hidden shadow-2xl my-auto flex flex-col max-h-[90vh]"
      >
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <GitCompare className="w-5 h-5 text-sky-400" />
            <h3 className="text-lg font-light uppercase tracking-wider text-white">
              VEHICLE SPECIFICATION <span className="font-semibold text-metallic">COMPARISON</span>
            </h3>
            <span className="text-xs font-mono text-zinc-400">({selectedVehicles.length} of 3 models)</span>
          </div>

          <div className="flex items-center space-x-3">
            {selectedVehicles.length > 0 && (
              <button
                onClick={clearAll}
                className="text-xs font-mono uppercase text-zinc-400 hover:text-red-400 transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">CLEAR ALL</span>
              </button>
            )}

            <button
              onClick={() => {
                sound.playClick();
                closeCompareModal();
              }}
              className="p-2 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
              aria-label="Close comparison modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          className="p-6 sm:p-8 overflow-y-auto flex-1 overscroll-contain"
        >
          {selectedVehicles.length === 0 ? (
            <div className="py-20 text-center">
              <GitCompare className="w-12 h-12 text-zinc-600 mx-auto mb-4 stroke-1" />
              <h4 className="text-base text-white font-medium">No Vehicles in Comparison Matrix</h4>
              <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto font-light">
                Click the compare button on any vehicle card in the catalogue to evaluate technical performance side-by-side.
              </p>
              <button
                onClick={closeCompareModal}
                className="mt-6 px-6 py-2.5 rounded-xl bg-white text-black font-semibold text-xs uppercase tracking-wider cursor-pointer"
              >
                EXPLORE CATALOGUE
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div
                className="grid gap-4"
                style={{
                  gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))`
                }}
              >
                {selectedVehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="relative glass-panel p-4 rounded-2xl border border-white/10 flex flex-col justify-between"
                  >
                    <button
                      onClick={() => removeVehicle(vehicle.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-red-500/20 text-zinc-400 hover:text-red-300 transition-all cursor-pointer z-10"
                      title="Remove vehicle"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <div className="h-32 rounded-xl overflow-hidden mb-3 bg-black">
                      <img
                        src={vehicle.heroImage}
                        alt={vehicle.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest block">
                        {vehicle.series}
                      </span>
                      <h4 className="text-sm font-medium text-white truncate">{vehicle.name}</h4>
                      <span className="text-sm font-semibold text-white mt-1 block">{vehicle.price}</span>
                    </div>

                    <button
                      onClick={() => {
                        sound.playChime();
                        closeCompareModal();
                        onOpenTestDrive(vehicle);
                      }}
                      className="mt-4 w-full py-2 rounded-xl bg-white/10 hover:bg-white text-zinc-200 hover:text-black text-[11px] font-mono uppercase tracking-wider flex items-center justify-center space-x-1 transition-all cursor-pointer"
                    >
                      <span>TEST DRIVE</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden text-xs">
                <div className="p-4 border-b border-white/5 bg-white/[0.02]">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                    0–100 KM/H ACCELERATION
                  </span>
                  <div
                    className="grid gap-4 text-center"
                    style={{ gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))` }}
                  >
                    {selectedVehicles.map((v) => {
                      const isWinner = parseFloat(v.acceleration) === bestAcc;
                      return (
                        <div
                          key={v.id}
                          className={`p-3 rounded-xl border ${
                            isWinner
                              ? 'bg-sky-500/10 border-sky-400/40 text-sky-300 font-semibold shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                              : 'bg-white/5 border-transparent text-white'
                          }`}
                        >
                          <span className="text-lg block">{v.acceleration}</span>
                          {isWinner && <span className="text-[9px] font-mono uppercase text-sky-400 tracking-wider">Fastest</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 border-b border-white/5">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                    HORSEPOWER OUTPUT
                  </span>
                  <div
                    className="grid gap-4 text-center"
                    style={{ gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))` }}
                  >
                    {selectedVehicles.map((v) => {
                      const isWinner = v.powerHp === bestHp;
                      return (
                        <div
                          key={v.id}
                          className={`p-3 rounded-xl border ${
                            isWinner
                              ? 'bg-amber-500/10 border-amber-400/40 text-amber-300 font-semibold shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                              : 'bg-white/5 border-transparent text-white'
                          }`}
                        >
                          <span className="text-lg block">{v.powerHp} HP</span>
                          {isWinner && <span className="text-[9px] font-mono uppercase text-amber-400 tracking-wider">Highest Output</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 border-b border-white/5 bg-white/[0.02]">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                    MAXIMUM TORQUE
                  </span>
                  <div
                    className="grid gap-4 text-center"
                    style={{ gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))` }}
                  >
                    {selectedVehicles.map((v) => (
                      <div key={v.id} className="p-2.5 rounded-xl bg-white/5 text-white">
                        <span className="text-base block">{v.torqueNm} Nm</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border-b border-white/5">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                    POWERTRAIN ARCHITECTURE
                  </span>
                  <div
                    className="grid gap-4 text-center"
                    style={{ gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))` }}
                  >
                    {selectedVehicles.map((v) => (
                      <div key={v.id} className="p-2.5 rounded-xl bg-white/5 text-zinc-300">
                        <span className="text-xs block leading-snug">{v.powertrain}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border-b border-white/5 bg-white/[0.02]">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                    DRIVETRAIN & TRANSMISSION
                  </span>
                  <div
                    className="grid gap-4 text-center"
                    style={{ gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))` }}
                  >
                    {selectedVehicles.map((v) => (
                      <div key={v.id} className="p-2.5 rounded-xl bg-white/5 text-zinc-300">
                        <span className="text-xs font-semibold text-white block">{v.drivetrain}</span>
                        <span className="text-[11px] text-zinc-400 block mt-1">{v.transmission || 'Electric Direct Drive'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                    TOP SPEED
                  </span>
                  <div
                    className="grid gap-4 text-center"
                    style={{ gridTemplateColumns: `repeat(${selectedVehicles.length}, minmax(0, 1fr))` }}
                  >
                    {selectedVehicles.map((v) => (
                      <div key={v.id} className="p-2.5 rounded-xl bg-white/5 text-white">
                        <span className="text-sm block">{v.topSpeed}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

