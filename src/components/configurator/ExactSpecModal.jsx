import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, Check, Shield, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLiveDealers } from '../../hooks/useLiveCatalogData';
import { sound } from '../../utils/soundEngine';

const AVAILABLE_PACKAGES = [
  { id: 'carbon-ext', name: 'M Carbon Exterior Package', price: 3200, desc: 'Carbon air ducts, mirror caps, rear spoiler & diffuser' },
  { id: 'drivers-pkg', name: "M Driver's Package", price: 2500, desc: 'Top speed un-governed to 290 km/h + BMW M Track Academy voucher' },
  { id: 'carbon-brakes', name: 'M Carbon Ceramic Braking System', price: 8150, desc: 'Gold-painted 6-piston fixed calipers with extreme thermal resistance' },
  { id: 'bowers-audio', name: 'Bowers & Wilkins Diamond 4D Surround', price: 3400, desc: '16 high-fidelity drivers, illuminated tweeters & 1,400W output' }
];

export default function ExactSpecModal({ isOpen, onClose, selectedPaint, selectedWheel, initialPrice = 79100 }) {
  const liveDealers = useLiveDealers();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dealerId: liveDealers[0]?.id || 'bmw-madurai',
    deliveryTiming: '4 to 6 Weeks Atelier Delivery',
    notes: '',
  });

  const [selectedPackages, setSelectedPackages] = useState(['carbon-ext']);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reservationCode, setReservationCode] = useState('');

  const handleModalClose = useCallback(() => {
    sound.playClick();
    setIsSuccess(false);
    setReservationCode('');
    setErrors({});
    onClose();
  }, [onClose]);

  const scrollPosRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      scrollPosRef.current = window.scrollY || document.documentElement.scrollTop;
      document.body.classList.add('modal-open');
      if (window.__lenis) {
        window.__lenis.stop();
      }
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

  useEffect(() => {
    let timer;
    if (isSuccess && isOpen) {
      timer = setTimeout(() => {
        handleModalClose();
      }, 3500);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isSuccess, isOpen, handleModalClose]);

  if (!isOpen) return null;

  const currentDealer = liveDealers.find((d) => d.id === formData.dealerId) || liveDealers[0];
  const packagesCost = selectedPackages.reduce((sum, pkgId) => {
    const pkg = AVAILABLE_PACKAGES.find(p => p.id === pkgId);
    return sum + (pkg ? pkg.price : 0);
  }, 0);
  const wheelsExtra = selectedWheel?.price || 0;
  const totalPriceNumber = initialPrice + packagesCost + wheelsExtra;
  const totalPriceFormatted = `$${totalPriceNumber.toLocaleString()}`;

  const togglePackage = (pkgId) => {
    sound.playClick();
    setSelectedPackages((prev) =>
      prev.includes(pkgId) ? prev.filter((p) => p !== pkgId) : [...prev, pkgId]
    );
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    sound.playClick();

    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = 'First name is required.';
    if (!formData.lastName.trim()) errs.lastName = 'Last name is required.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email is required.';
    if (!formData.phone.trim()) errs.phone = 'Contact number is required.';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const chosenPackageNames = selectedPackages
      .map(id => AVAILABLE_PACKAGES.find(p => p.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const payload = {
      model_id: 'm4-competition',
      model_name: 'BMW M4 Competition Coupé',
      customer_first_name: formData.firstName.trim(),
      customer_last_name: formData.lastName.trim(),
      customer_email: formData.email.trim().toLowerCase(),
      customer_phone: formData.phone.trim(),
      dealership_id: currentDealer?.id || 'bmw-madurai',
      dealership_name: currentDealer?.name || 'BMW KUN Exclusive Flagship Madurai',
      dealership_city: currentDealer?.city || 'Madurai',
      selected_paint_name: selectedPaint?.name || 'Isle of Man Green Metallic',
      selected_paint_hex: selectedPaint?.hex || '#0d4a38',
      selected_wheel_name: selectedWheel?.name || '19"/20" M Double-Spoke 826 M',
      selected_wheel_finish: 'Bicolor Jet Black / Diamond Turned',
      selected_interior: 'Merino Black Leather with M Carbon Bucket Seats',
      optional_packages: chosenPackageNames || 'Standard M Competition Spec',
      custom_notes: formData.notes.trim(),
      estimated_delivery: formData.deliveryTiming,
      total_price: totalPriceFormatted
    };

    try {
      let response;
      try {
        response = await fetch('/api/exact-spec-reservations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch {
        // Auto-retry once with 600ms backoff in case proxy was establishing connection
        await new Promise((r) => setTimeout(r, 600));
        response = await fetch('/api/exact-spec-reservations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const data = await response.json();

      if (response.ok && data.success) {
        setReservationCode(data.reservation?.reservation_code || 'BMW-SPEC-CONFIRMED');
        setIsSuccess(true);
        sound.playChime();

        confetti({
          particleCount: 110,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#38BDF8', '#0066B1', '#FFFFFF', '#F59E0B']
        });
      } else {
        setErrors({ submit: data.error || 'Failed to submit exact specification reservation. Please try again.' });
      }
    } catch (err) {
      console.error('Exact Spec submission error:', err);
      setErrors({ submit: 'Network error connecting to BMW Atelier service. Please ensure server is running.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xl animate-fade-in overflow-y-auto"
      onClick={handleModalClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#090b10] border border-white/15 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 bg-black/60 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-sky-400 block">
                BMW INDIVIDUAL ATELIER // BESPOKE BUILD
              </span>
              <h3 className="text-base sm:text-lg font-semibold tracking-wide text-white">
                Reserve The Exact Specification — BMW M4 Competition
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleModalClose}
            className="p-2 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
            aria-label="Close reservation modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 sm:p-12 text-center space-y-6 animate-scale-in">
            <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-sky-500/20 blur-xl animate-pulse" />
              <div className="relative w-20 h-20 rounded-full border-2 border-sky-400/80 bg-gradient-to-tr from-sky-500/20 via-sky-400/30 to-blue-600/30 flex items-center justify-center shadow-[0_0_35px_rgba(56,189,248,0.5)]">
                <Check className="w-10 h-10 text-white stroke-[2.5] animate-bounce" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-[11px] font-mono text-sky-300 uppercase tracking-widest">
                OFFICIAL SPECIFICATION DOSSIER TRANSMITTED
              </span>
              <h4 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                Your Custom Specification Request Is Submitted!
              </h4>
              <p className="text-sm text-emerald-400 font-mono">
                Your Custom BMW Specification Request Has Been Submitted Successfully!
              </p>
            </div>

            <div className="max-w-md mx-auto p-4 rounded-2xl bg-white/5 border border-white/10 text-left font-mono text-xs space-y-2">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-zinc-400">RESERVATION CODE:</span>
                <span className="text-amber-400 font-bold">{reservationCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">VEHICLE:</span>
                <span className="text-white">BMW M4 Competition Coupé</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400">CURATED PAINT:</span>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full border border-white/60" style={{ backgroundColor: selectedPaint?.hex }} />
                  <span className="text-white">{selectedPaint?.name}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">ATELIER DESTINATION:</span>
                <span className="text-white">{currentDealer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">CONFIGURED MSRP:</span>
                <span className="text-sky-400 font-bold">{totalPriceFormatted}</span>
              </div>
            </div>

            <p className="text-[11px] font-mono text-zinc-500">
              Returning automatically to the studio in a moment...
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleModalClose}
                className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-zinc-200 transition-all cursor-pointer shadow-lg"
              >
                ✓ OK — RETURN TO STUDIO
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-5 space-y-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 block border-b border-white/10 pb-2">
                  CONFIGURED SPECIFICATION
                </span>

                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] text-zinc-400 block font-mono">SELECTED FINISH</span>
                    <div className="flex items-center space-x-2.5 mt-1">
                      <div
                        className="w-5 h-5 rounded-full border-2 border-white/80 shadow-md shrink-0"
                        style={{ backgroundColor: selectedPaint?.hex }}
                      />
                      <span className="text-sm font-medium text-white">{selectedPaint?.name}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] text-zinc-400 block font-mono">WHEEL ARCHITECTURE</span>
                    <span className="text-xs text-white block mt-0.5">{selectedWheel?.name}</span>
                  </div>

                  <div>
                    <span className="text-[11px] text-zinc-400 block font-mono">INTERIOR COCKPIT</span>
                    <span className="text-xs text-white block mt-0.5">Merino Black Leather with M Carbon Bucket Seats</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-2">
                    OPTIONAL M PERFORMANCE PACKAGES
                  </span>
                  <div className="space-y-2">
                    {AVAILABLE_PACKAGES.map((pkg) => {
                      const isSelected = selectedPackages.includes(pkg.id);
                      return (
                        <div
                          key={pkg.id}
                          onClick={() => togglePackage(pkg.id)}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all flex items-start space-x-2.5 ${
                            isSelected
                              ? 'bg-sky-500/15 border-sky-400/40 text-white'
                              : 'bg-white/5 border-white/10 text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="mt-0.5 w-3.5 h-3.5 rounded bg-black/40 border-white/20 text-sky-400 focus:ring-0"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-[11px]">{pkg.name}</span>
                              <span className="font-mono text-[10px] text-sky-300">+${pkg.price.toLocaleString()}</span>
                            </div>
                            <span className="text-[10px] text-zinc-400 block leading-tight mt-0.5">{pkg.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">TOTAL ESTIMATED MSRP</span>
                  <span className="text-lg font-bold font-mono text-white">{totalPriceFormatted}</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 block border-b border-white/10 pb-2">
                  CLIENT DETAILS & ATELIER DESTINATION
                </span>

                {errors.submit && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-mono">
                    {errors.submit}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">First Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                        errors.firstName ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                      }`}
                    />
                    {errors.firstName && <span className="text-[10px] text-red-400 mt-0.5 block">{errors.firstName}</span>}
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Last Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Vance"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                        errors.lastName ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                      }`}
                    />
                    {errors.lastName && <span className="text-[10px] text-red-400 mt-0.5 block">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Email Address *</label>
                    <input
                      type="email"
                      placeholder="alexander@luxury.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                      }`}
                    />
                    {errors.email && <span className="text-[10px] text-red-400 mt-0.5 block">{errors.email}</span>}
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="+91 98421 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                      }`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-400 mt-0.5 block">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Destination Atelier *</label>
                    <select
                      value={formData.dealerId}
                      onChange={(e) => setFormData({ ...formData, dealerId: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/50"
                    >
                      {liveDealers.map((d) => (
                        <option key={d.id} value={d.id} className="bg-zinc-900 text-white">
                          {d.name} ({d.city})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Delivery Timeframe</label>
                    <select
                      value={formData.deliveryTiming}
                      onChange={(e) => setFormData({ ...formData, deliveryTiming: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/50"
                    >
                      <option value="4 to 6 Weeks Atelier Delivery">4 to 6 Weeks Atelier Delivery</option>
                      <option value="Priority Air Freight Delivery (2 Weeks)">Priority Air Freight Delivery (2 Weeks)</option>
                      <option value="VIP Munich Welt Factory Handover">VIP Munich Welt Factory Handover</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">Bespoke Atelier Notes (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Request gold bronze brake caliper contrast or custom sill engravings..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/50 resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[11px] font-mono text-zinc-400">
                    <Shield className="w-4 h-4 text-sky-400" />
                    <span>Official BMW Factory Order Dossier</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-semibold text-xs tracking-wider uppercase flex items-center space-x-2 transition-all shadow-[0_0_25px_rgba(14,165,233,0.4)] cursor-pointer ${
                      isSubmitting ? 'opacity-60 cursor-not-allowed' : ''
                    }`}
                  >
                    <span>{isSubmitting ? 'TRANSMITTING DOSSIER...' : 'SUBMIT EXACT SPECIFICATION REQUEST'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
