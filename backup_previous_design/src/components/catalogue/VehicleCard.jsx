import React from 'react';
import { Check, GitCompare, ArrowRight, Volume2 } from 'lucide-react';
import { useComparison } from '../../context/useComparison';
import { sound } from '../../utils/soundEngine';
import VehicleImage from '../common/VehicleImage';

/**
 * VehicleCard Component
 * Displays a single BMW model card with specifications, comparison toggle, and acoustic audio preview.
 */
export default function VehicleCard({ vehicle, onOpenDetails, onOpenTestDrive: _onOpenTestDrive }) {
  const { toggleVehicle, isCompared } = useComparison();
  const compared = isCompared(vehicle.id);

  // Play acoustic sound based on powertrain type
  const handlePlaySound = (event) => {
    event.stopPropagation();
    if (vehicle.isElectric) {
      sound.playElectricWhoosh();
    } else {
      sound.playEngineRoar();
    }
  };

  // Toggle vehicle comparison selection
  const handleCompareClick = (event) => {
    event.stopPropagation();
    toggleVehicle(vehicle);
  };

  // Determine badge styling based on vehicle division
  const getBadgeClass = () => {
    if (vehicle.isM) {
      return 'bg-red-950/60 border-red-500/40 text-red-300';
    }
    if (vehicle.isElectric) {
      return 'bg-sky-950/60 border-sky-400/40 text-sky-300';
    }
    return 'bg-zinc-900/60 border-white/15 text-zinc-300';
  };

  return (
    <div
      onClick={() => onOpenDetails(vehicle)}
      className="group relative rounded-2xl bg-[#0c1017]/85 backdrop-blur-xl border border-white/10 hover:border-sky-500/40 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(0,0,0,0.85),0_0_30px_rgba(0,102,177,0.2)] cursor-pointer"
    >
      {/* Ambient hover glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full blur-[70px] pointer-events-none bg-blue-500/0 group-hover:bg-blue-500/15 transition-all duration-500" />
      {/* Top Media & Badges */}
      <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-zinc-950">
        <VehicleImage
          src={vehicle.heroImage}
          alt={vehicle.name}
          vehicleName={vehicle.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Gradient Scrim for readable badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase backdrop-blur-md border ${getBadgeClass()}`}>
            {vehicle.badge || vehicle.category}
          </span>

          {/* Compare Button */}
          <button
            onClick={handleCompareClick}
            title={compared ? 'Remove from comparison' : 'Add to comparison'}
            className={`p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
              compared
                ? 'bg-sky-500 border-sky-400 text-white shadow-[0_0_15px_#0284c7]'
                : 'bg-black/50 border-white/15 text-zinc-400 hover:text-white hover:border-white/40'
            }`}
          >
            {compared ? <Check className="w-3.5 h-3.5" /> : <GitCompare className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Audio Quick Trigger */}
        <button
          onClick={handlePlaySound}
          title={vehicle.isElectric ? 'Acoustic Electric Hum' : 'TwinPower Engine Roar'}
          className="absolute bottom-3 right-3 p-2 rounded-full glass-panel hover:border-sky-400/50 text-zinc-300 hover:text-white transition-all cursor-pointer z-10"
        >
          <Volume2 className="w-3.5 h-3.5 text-sky-400" />
        </button>
      </div>

      {/* Body Information */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
            <span>{vehicle.series}</span>
            <span>{vehicle.modelCode}</span>
          </div>

          <h3 className="text-lg font-medium text-white tracking-wide mt-1 group-hover:text-sky-300 transition-colors">
            {vehicle.name}
          </h3>

          <p className="text-xs text-zinc-400 font-light mt-1 line-clamp-1">
            {vehicle.tagline}
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-white/10 bg-white/[0.02] rounded-xl text-center">
          <div>
            <span className="block text-[10px] uppercase font-mono text-slate-400">0–100 KM/H</span>
            <span className="text-sm font-bold text-sky-400 font-mono tracking-tight">{vehicle.acceleration}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase font-mono text-slate-400">OUTPUT</span>
            <span className="text-sm font-bold text-white tracking-tight">{vehicle.powerHp} HP</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase font-mono text-slate-400">DRIVE</span>
            <span className="text-xs font-semibold text-slate-300 tracking-tight truncate block">
              {vehicle.drivetrain.includes('xDrive') ? 'xDrive AWD' : 'sDrive RWD'}
            </span>
          </div>
        </div>

        {/* Footer Price & Action */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase block">{vehicle.priceNote}</span>
            <span className="text-base font-bold text-white tracking-tight">{vehicle.price}</span>
          </div>

          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 group-hover:bg-blue-600/20 border border-white/10 group-hover:border-sky-400/40 text-xs text-sky-400 group-hover:text-white transition-all duration-300">
            <span className="tracking-widest uppercase text-[10px] font-mono">EXPLORE</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
