import React, { useState, useMemo } from 'react';
import { BMW_VEHICLES, CATEGORIES } from '../../data/vehiclesData';
import VehicleCard from './VehicleCard';
import VehicleDetailModal from './VehicleDetailModal';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function VehicleCatalogue({ onOpenTestDrive }) {
  const [activeCategory, setActiveCategory] = useState('All Models');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const filteredVehicles = useMemo(() => {
    return BMW_VEHICLES.filter((vehicle) => {
      // Category match
      let matchCat = true;
      if (activeCategory === 'Sedans') {
        matchCat = vehicle.category === 'Sedan';
      } else if (activeCategory === 'SUVs') {
        matchCat = vehicle.category === 'SUVs';
      } else if (activeCategory === 'Coupes & Roadsters') {
        matchCat = vehicle.category === 'Coupes & Roadsters';
      } else if (activeCategory === 'Electric Vehicles') {
        matchCat = vehicle.isElectric === true;
      } else if (activeCategory === 'BMW M Models') {
        matchCat = vehicle.isM === true;
      }

      // Search match
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        vehicle.name.toLowerCase().includes(q) ||
        vehicle.series.toLowerCase().includes(q) ||
        vehicle.tagline.toLowerCase().includes(q) ||
        vehicle.modelCode.toLowerCase().includes(q) ||
        vehicle.category.toLowerCase().includes(q);

      return matchCat && matchSearch;
    }).sort((a, b) => {
      if (sortBy === 'acceleration') {
        return parseFloat(a.acceleration) - parseFloat(b.acceleration);
      }
      if (sortBy === 'power') {
        return b.powerHp - a.powerHp;
      }
      if (sortBy === 'price-low') {
        const pA = parseInt(a.price.replace(/[^0-9]/g, '')) || 0;
        const pB = parseInt(b.price.replace(/[^0-9]/g, '')) || 0;
        return pA - pB;
      }
      if (sortBy === 'price-high') {
        const pA = parseInt(a.price.replace(/[^0-9]/g, '')) || 0;
        const pB = parseInt(b.price.replace(/[^0-9]/g, '')) || 0;
        return pB - pA;
      }
      return 0; // default featured order
    });
  }, [activeCategory, searchQuery, sortBy]);

  const handleCategorySelect = (cat) => {
    sound.playClick();
    setActiveCategory(cat);
  };

  return (
    <section id="catalogue" className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-[#05070b]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.25em] text-sky-400 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE COMPLETE FLEET</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white uppercase">
              BMW VEHICLE <span className="font-semibold text-metallic">COLLECTION</span>
            </h2>
          </div>

          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-slate-400 max-w-md font-light">
            Explore the entire spectrum of sheer driving pleasure. From electrified avant-garde
            to high-revving BMW M track weapons.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#0c1017]/85 backdrop-blur-2xl p-4 rounded-2xl border border-white/10 mb-8 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-xl shadow-black/40">
          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white font-semibold shadow-lg shadow-blue-500/25 border border-sky-400/40'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & Sort Selector */}
          <div className="flex items-center space-x-3 w-full lg:w-auto">
            {/* Search */}
            <div className="relative flex-1 lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search model, series..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400/50 focus:bg-white/[0.08] transition-all"
              />
            </div>

            {/* Sort Selector */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => {
                  sound.playClick();
                  setSortBy(e.target.value);
                }}
                className="appearance-none pl-3 pr-8 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-zinc-300 focus:outline-none focus:border-sky-400/50 cursor-pointer"
              >
                <option value="featured" className="bg-zinc-900 text-white">Featured</option>
                <option value="acceleration" className="bg-zinc-900 text-white">Fastest (0–100 km/h)</option>
                <option value="power" className="bg-zinc-900 text-white">Highest Output (HP)</option>
                <option value="price-low" className="bg-zinc-900 text-white">Price: Low to High</option>
                <option value="price-high" className="bg-zinc-900 text-white">Price: High to Low</option>
              </select>
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Vehicle Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onOpenDetails={(v) => {
                  sound.playChime();
                  setSelectedVehicle(v);
                }}
                onOpenTestDrive={onOpenTestDrive}
              />
            ))}
          </div>
        ) : (
          <div className="glass-panel p-16 rounded-2xl border border-white/10 text-center">
            <p className="text-zinc-400 text-sm font-light">
              No BMW models found matching "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Models');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono uppercase text-sky-400 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Vehicle Detail Fullscreen Modal */}
      {selectedVehicle && (
        <VehicleDetailModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
          onOpenTestDrive={onOpenTestDrive}
        />
      )}
    </section>
  );
}
