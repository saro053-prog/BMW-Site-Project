import React, { useState, useEffect } from 'react';
import { Clock, ArrowUp, Check, Globe, Lock } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import BmwEmblem from '../common/BmwEmblem';

export default function Footer({ onOpenAdminLogin }) {
  const [munichTime, setMunichTime] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setMunichTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (newsletterEmail && /\S+@\S+\.\S+/.test(newsletterEmail)) {
      try {
        await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: newsletterEmail,
            interest_category: 'VIP Atelier & M Performance Bulletin'
          })
        });
      } catch (err) {
        console.error('Newsletter subscription error:', err);
      }
      sound.playChime();
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 4000);
    }
  };

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#040508] text-white border-t border-white/10 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Brand Statement & Munich Clock */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-16 border-b border-white/10 gap-8">
          <div className="flex items-center space-x-4">
            <BmwEmblem className="w-12 h-12 shadow-xl" />
            <div>
              <span className="text-xl font-light tracking-[0.2em] text-white uppercase block">
                Bayerische Motoren Werke
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-sky-400">
                SHEER DRIVING PLEASURE
              </span>
            </div>
          </div>

          {/* Munich Headquarters Time */}
          <div className="flex items-center space-x-6 text-xs text-zinc-400 font-mono">
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-sky-400" />
              <span>HEADQUARTERS: PETUELRING 130, MUNICH</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>MUNICH TIME: {munichTime || '14:45:00'}</span>
            </div>
          </div>
        </div>

        {/* 4 Editorial Link Columns & Newsletter */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-16 border-b border-white/10 text-xs">
          <div>
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-sky-400 mb-4">
              MODELS & RANGES
            </h5>
            <ul className="space-y-2.5 text-zinc-400 font-light">
              <li><a href="#catalogue" className="hover:text-white transition-colors">BMW 3, 5, 7 Series</a></li>
              <li><a href="#catalogue" className="hover:text-white transition-colors">BMW X1, X3, X5, X7</a></li>
              <li><a href="#catalogue" className="hover:text-white transition-colors">BMW 8 Series Gran Coupé</a></li>
              <li><a href="#catalogue" className="hover:text-white transition-colors">BMW Z4 Roadster</a></li>
              <li><a href="#catalogue" className="hover:text-white transition-colors">BMW Concept Skytop</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-red-500 mb-4">
              BMW M MOTORSPORT
            </h5>
            <ul className="space-y-2.5 text-zinc-400 font-light">
              <li><a href="#m-power" className="hover:text-white transition-colors">BMW M2 Coupé</a></li>
              <li><a href="#m-power" className="hover:text-white transition-colors">BMW M3 & M3 Touring</a></li>
              <li><a href="#m-power" className="hover:text-white transition-colors">BMW M4 Competition</a></li>
              <li><a href="#m-power" className="hover:text-white transition-colors">BMW M5 Hybrid V8</a></li>
              <li><a href="#m-power" className="hover:text-white transition-colors">BMW XM Label Red</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-sky-400 mb-4">
              BMW i ELECTRIFIED
            </h5>
            <ul className="space-y-2.5 text-zinc-400 font-light">
              <li><a href="#electric" className="hover:text-white transition-colors">BMW i4 M50</a></li>
              <li><a href="#electric" className="hover:text-white transition-colors">BMW i5 Executive</a></li>
              <li><a href="#electric" className="hover:text-white transition-colors">BMW i7 Luxury Sedan</a></li>
              <li><a href="#electric" className="hover:text-white transition-colors">BMW iX Flagship SAV</a></li>
              <li><a href="#electric" className="hover:text-white transition-colors">Neue Klasse Vision</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-4">
              EXPERIENCE & ATELIERS
            </h5>
            <ul className="space-y-2.5 text-zinc-400 font-light">
              <li><a href="#dealers" className="hover:text-white transition-colors text-sky-400 font-medium">BMW Flagship Madurai</a></li>
              <li><a href="#dealers" className="hover:text-white transition-colors">BMW Welt Munich</a></li>
              <li><a href="#dealers" className="hover:text-white transition-colors">George V Atelier Paris</a></li>
              <li><a href="#dealers" className="hover:text-white transition-colors">BMW Brand Store Chennai</a></li>
              <li><a href="#dealers" className="hover:text-white transition-colors">Park Lane Mayfair London</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h5 className="text-[10px] font-mono uppercase tracking-widest text-white mb-4">
              THE BMW DISPATCH
            </h5>
            <p className="text-zinc-400 font-light text-xs mb-3">
              Receive confidential unveilings, private invitations, and track telemetry bulletins.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="client@luxury.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400/50"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>SUBSCRIBED</span>
                  </>
                ) : (
                  <span>JOIN ATELIER LIST</span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 font-mono gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 BMW AG // Next-Generation Cinematic Experience</span>
            <span className="text-zinc-600">•</span>
            <button
              onClick={() => {
                sound.playClick();
                if (onOpenAdminLogin) onOpenAdminLogin();
              }}
              className="inline-flex items-center space-x-1 text-zinc-600 hover:text-zinc-400 font-mono text-[10px] transition-colors cursor-pointer"
              title="Restricted Staff & Concierge Administration"
            >
              <Lock className="w-2.5 h-2.5 text-zinc-500" />
              <span>Staff Portal</span>
            </button>
            <span className="text-zinc-600">•</span>
            <span>Legal Notice</span>
            <span className="text-zinc-600">•</span>
            <span>Privacy Policy</span>
            <span className="text-zinc-600">•</span>
            <span>Cookies</span>
            <span className="text-zinc-600">•</span>
            <span>WLTP Energy Labels</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
          >
            <span className="text-[10px] uppercase tracking-wider">TOP OF PAGE</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
