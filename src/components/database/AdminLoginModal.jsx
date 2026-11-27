import React, { useState, useEffect } from 'react';
import { X, Lock, KeyRound, ShieldAlert, ArrowRight } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function AdminLoginModal({ isOpen, onClose, onSuccess }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const scrollPosRef = React.useRef(0);

  useEffect(() => {
    if (isOpen) {
      scrollPosRef.current = window.scrollY || document.documentElement.scrollTop;
      document.body.classList.add('modal-open');
      if (window.__lenis) window.__lenis.stop();
    } else {
      document.body.classList.remove('modal-open');
      const targetY = scrollPosRef.current;
      if (window.__lenis) {
        window.__lenis.start();
        if (targetY > 0) {
          window.__lenis.scrollTo(targetY, { immediate: true });
        }
      } else if (targetY > 0) {
        window.scrollTo({ top: targetY, behavior: 'instant' });
      }
    }
    return () => {
      document.body.classList.remove('modal-open');
      const targetY = scrollPosRef.current;
      if (window.__lenis) {
        window.__lenis.start();
        if (targetY > 0) {
          window.__lenis.scrollTo(targetY, { immediate: true });
        }
      } else if (targetY > 0) {
        window.scrollTo({ top: targetY, behavior: 'instant' });
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setPasscode('');
    setError('');
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passcode === 'admin123' || passcode === 'bmw2026') {
      sound.playChime();
      const code = passcode;
      setPasscode('');
      setError('');
      onSuccess(code);
    } else {
      sound.playClick();
      setError('Access Denied: Invalid Master Admin Passcode.');
    }
  };

  return (
    <div
      data-lenis-prevent="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in overscroll-contain modal-scroll-lock"
    >
      <div
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl glass-panel border border-white/20 bg-zinc-950/95 overflow-hidden shadow-2xl p-6 sm:p-8"
      >
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
          aria-label="Close admin login"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-400/30 text-sky-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(56,189,248,0.25)]">
            <Lock className="w-7 h-7" />
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-sky-400 block mb-1">
              RESTRICTED ACCESS
            </span>
            <h3 className="text-xl font-light text-white tracking-wide">
              BMW Concierge <span className="font-semibold text-metallic">Admin Portal</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed font-light">
              Enter the master passcode to inspect SQLite records and approve or cancel pending reservations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2 text-left">
            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1.5">
                Master Passcode:
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter passcode (e.g. admin123)"
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400/60"
                />
              </div>
              {error && (
                <div className="mt-2 p-2.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center space-x-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-semibold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] flex items-center justify-center space-x-2 cursor-pointer mt-2"
            >
              <span>UNLOCK ADMIN CONSOLE</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 text-center">
              <span className="text-[10px] font-mono text-zinc-500">
                Hint for demo / viva evaluation: <code>admin123</code> or <code>bmw2026</code>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

