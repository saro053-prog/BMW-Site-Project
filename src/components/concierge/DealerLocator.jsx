import React, { useState } from 'react';
import { FLAGSHIP_DEALERS } from '../../data/dealersData';
import { MapPin, Phone, Mail, Clock, Compass } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function DealerLocator({ onBookAtelier }) {
  const [selectedDealer, setSelectedDealer] = useState(FLAGSHIP_DEALERS[0]);

  const handleSelectDealer = (dealer) => {
    sound.playClick();
    setSelectedDealer(dealer);
  };

  return (
    <section id="dealers" className="relative w-full py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel-subtle text-[11px] font-mono text-sky-400 uppercase tracking-widest mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>GLOBAL NETWORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white uppercase">
            BMW EXPERIENCE <span className="font-semibold text-metallic">ATELIERS</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-zinc-400 font-light">
            Step inside our flagship experience centers worldwide for bespoke VIP consultations,
            factory deliveries, and closed-circuit test track sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {FLAGSHIP_DEALERS.map((dealer) => (
              <div
                key={dealer.id}
                onClick={() => handleSelectDealer(dealer)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedDealer.id === dealer.id
                    ? 'border-sky-400/50 bg-sky-500/10 shadow-[0_0_20px_rgba(56,189,248,0.15)]'
                    : 'glass-panel border-white/10 hover:border-white/25 bg-zinc-950/60'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest block">
                      {dealer.city}
                    </span>
                    <h4 className="text-base font-medium text-white mt-0.5">{dealer.name}</h4>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                    {dealer.type}
                  </span>
                </div>

                <div className="mt-4 flex items-center space-x-4 text-xs text-zinc-400">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span className="truncate">{dealer.address}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 glass-panel rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
            <div className="relative h-64 sm:h-72 overflow-hidden bg-black">
              <img
                key={selectedDealer.id}
                src={selectedDealer.image}
                alt={selectedDealer.name}
                loading="eager"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/dealers/madurai_atelier.jpg';
                }}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-sky-400/30 text-[10px] font-mono tracking-widest text-sky-400 uppercase">
                FLAGSHIP ATELIER ARCHITECTURE
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block">
                    FEATURED DESTINATION
                  </span>
                  <h3 className="text-2xl font-light text-white mt-1">{selectedDealer.name}</h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">ADDRESS</span>
                    <span className="text-zinc-200">{selectedDealer.address}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">OPERATING HOURS</span>
                    <span className="text-zinc-200">{selectedDealer.hours}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">TELEPHONE</span>
                    <span className="text-zinc-200 font-mono">{selectedDealer.phone}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono uppercase text-zinc-500 text-[10px] block">VIP CONCIERGE</span>
                    <span className="text-zinc-200 font-mono truncate block">{selectedDealer.email}</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-3">
                  EXCLUSIVE SANCTUARY PRIVILEGES
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedDealer.features.map((feat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-sky-500/10 border border-sky-400/20 text-xs text-sky-300 font-mono"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-zinc-400 font-light">
                  Direct appointment scheduling with certified BMW client advisors.
                </span>

                <button
                  onClick={() => {
                    sound.playChime();
                    onBookAtelier(selectedDealer);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg"
                >
                  SCHEDULE ATELIER VISIT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

