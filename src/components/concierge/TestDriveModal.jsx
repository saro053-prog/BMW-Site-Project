import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ArrowRight, ArrowLeft, AlertTriangle, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLiveVehicles, useLiveDealers } from '../../hooks/useLiveCatalogData';
import { sound } from '../../utils/soundEngine';

const TIME_SLOTS = [
  '10:00 - 11:30 (Morning Session)',
  '14:00 - 15:30 (Afternoon Drive)',
  '17:00 - 18:30 (Sunset Experience)',
];

export default function TestDriveModal({ isOpen, onClose, initialVehicle, initialDealer, initialSpec }) {
  const liveVehicles = useLiveVehicles();
  const liveDealers = useLiveDealers();
  const [step, setStep] = useState(1);
  const [userSelectedVehicleId, setUserSelectedVehicleId] = useState(null);
  const [userSelectedDealerId, setUserSelectedDealerId] = useState(null);

  const selectedVehicleId = userSelectedVehicleId || initialVehicle?.id || liveVehicles[0]?.id;
  const selectedDealerId = userSelectedDealerId || initialDealer?.id || liveDealers[0]?.id;

  const [preferredDate, setPreferredDate] = useState('2026-11-01');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [busySlots, setBusySlots] = useState([]);

  const [deliveryDate, setDeliveryDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 21); // Default 3 weeks express delivery
    return d.toISOString().split('T')[0];
  });
  const [deliveryType, setDeliveryType] = useState('Express Atelier Handover (2-3 Weeks)');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    hasLicense: true,
  });
  const [errors, setErrors] = useState({});
  const [bookingCode, setBookingCode] = useState('');
  const [bookingStatus, setBookingStatus] = useState('PENDING');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetAndClose = useCallback(() => {
    sound.playClick();
    setStep(1);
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
    if (step === 4 && isOpen) {
      timer = setTimeout(() => {
        resetAndClose();
      }, 3500);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [step, isOpen, resetAndClose]);

  useEffect(() => {
    let isMounted = true;
    const targetDate = preferredDate || '2026-11-01';

    fetch(`/api/bookings/busy-slots?car_id=${selectedVehicleId}&dealer_id=${selectedDealerId}&date=${targetDate}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (isMounted && data?.busy_slots) {
          setBusySlots(data.busy_slots);
        }
      })
      .catch((err) => console.error('Error fetching busy slots:', err));

    return () => {
      isMounted = false;
    };
  }, [selectedVehicleId, selectedDealerId, preferredDate]);

  if (!isOpen) return null;

  const currentVehicle = liveVehicles.find((v) => v.id === selectedVehicleId) || liveVehicles[0];
  const currentDealer = liveDealers.find((d) => d.id === selectedDealerId) || liveDealers[0];

  const handleNextStep = async () => {
    sound.playClick();

    if (step === 2) {
      if (busySlots.includes(timeSlot)) {
        setErrors({
          slot: `This vehicle (${currentVehicle.name}) is already reserved on ${preferredDate} for ${timeSlot}. Please select an available slot.`,
        });
        return;
      }
      setErrors({});
      setStep(3);
      return;
    }

    if (step === 3) {
      const errs = {};
      if (!formData.firstName.trim()) errs.firstName = 'First name is required';
      if (!formData.lastName.trim()) errs.lastName = 'Last name is required';
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email is required';
      if (!formData.phone.trim()) errs.phone = 'Contact number is required';
      if (!formData.hasLicense) errs.hasLicense = 'Valid driver license is required for insurance';

      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }

      setErrors({});
      setIsSubmitting(true);

      const bookingPayload = {
        car_model_id: currentVehicle.id,
        dealership_id: currentDealer.id,
        dealership_name: currentDealer.name,
        dealership_city: currentDealer.city,
        customer_first_name: formData.firstName,
        customer_last_name: formData.lastName,
        customer_email: formData.email,
        customer_phone: formData.phone,
        preferred_date: preferredDate || '2026-11-01',
        time_slot: timeSlot,
        has_license: formData.hasLicense ? 1 : 0,
        configured_paint_name: initialSpec?.paint || 'Isle of Man Green Metallic',
        configured_paint_hex: initialSpec?.paintHex || '#0d4a38',
        configured_wheels: initialSpec?.wheels || '19"/20" M Double-Spoke 826 M',
        configured_interior: initialSpec?.interior || 'Merino Black Leather with M Carbon Bucket Seats',
        delivery_target_date: deliveryDate,
        delivery_type: deliveryType,
        notes: `Delivery Target: ${deliveryDate} (${deliveryType})` + (initialSpec ? ` | Configured Spec: ${initialSpec.paint} with ${initialSpec.wheels}` : ' | Official Factory Delivery')
      };

      try {
        let response;
        try {
          response = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingPayload),
          });
        } catch {
          await new Promise((r) => setTimeout(r, 600));
          response = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingPayload),
          });
        }

        const data = await response.json();

        if (response.status === 409 || data.code === 'SLOT_ALREADY_BOOKED' || !data.success) {
          setErrors({
            submit: data.error || 'This vehicle is already reserved for the selected date and time slot. Please choose another slot.',
          });
          setIsSubmitting(false);
          setStep(2);
          return;
        }

        setBookingCode(data.booking.booking_code);
        setBookingStatus(data.booking.status || 'PENDING');
        setStep(4);

        sound.playChime();
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0066B1', '#00A3E0', '#FFFFFF', '#F59E0B']
        });
      } catch (err) {
        console.error('Booking submission error:', err);
        setErrors({ submit: 'Network error communicating with BMW Concierge server. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setStep((s) => s + 1);
  };

  const handlePrevStep = () => {
    sound.playClick();
    setErrors({});
    setStep((s) => s - 1);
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
        className="relative w-full max-w-2xl rounded-3xl glass-panel border border-white/20 bg-zinc-950/95 overflow-hidden shadow-2xl my-auto flex flex-col max-h-[90vh]"
      >
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between shrink-0 bg-zinc-950/90 backdrop-blur-md z-10">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-white">
              VIP TEST DRIVE CONCIERGE // STEP 0{step} OF 04
            </h3>
          </div>

          <button
            onClick={resetAndClose}
            className="p-2 rounded-full border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          className="p-6 sm:p-8 overflow-y-auto flex-1 overscroll-contain"
        >
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-sky-400 block mb-1">
                  1. SELECT VEHICLE MODEL
                </span>
                <h4 className="text-xl font-light text-white">Choose your test drive vehicle</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Scroll through available models below to select your desired BMW architecture.
                </p>
              </div>

              {initialSpec && (
                <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-400/30 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-4 h-4 rounded-full border border-white" style={{ backgroundColor: initialSpec.paintHex || '#0284c7' }} />
                    <span className="text-xs text-white font-medium">{initialSpec.paint}</span>
                    <span className="text-zinc-500">•</span>
                    <span className="text-[11px] font-mono text-sky-300">{initialSpec.wheels}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400">STUDIO BESPOKE SPEC</span>
                </div>
              )}

              <div
                data-lenis-prevent="true"
                onWheel={(e) => e.stopPropagation()}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1 overscroll-contain"
              >
                {liveVehicles.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => {
                      sound.playClick();
                      setUserSelectedVehicleId(v.id);
                    }}
                    className={`p-3.5 rounded-xl border flex items-center space-x-3 transition-all cursor-pointer ${
                      selectedVehicleId === v.id
                        ? 'border-sky-400 bg-sky-500/10 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                        : 'glass-panel border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="w-14 h-10 rounded-lg overflow-hidden bg-black shrink-0">
                      <img src={v.heroImage} alt={v.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-medium text-white block truncate">{v.name}</span>
                      <span className="text-[10px] text-zinc-400 font-mono block">{v.powerHp} HP • {v.acceleration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-sky-400 block mb-1">
                  2. EXPERIENCE ATELIER & APPOINTMENT
                </span>
                <h4 className="text-xl font-light text-white">Select destination & preferred timing</h4>
              </div>

              {(errors.slot || errors.submit) && (
                <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-start space-x-2.5 animate-shake">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  <div>
                    <span className="font-semibold block">SLOT ALREADY BOOKED:</span>
                    <span>{errors.slot || errors.submit}</span>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  Select Experience Center:
                </label>
                <div
                  data-lenis-prevent="true"
                  onWheel={(e) => e.stopPropagation()}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1 overscroll-contain"
                >
                  {liveDealers.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => {
                        sound.playClick();
                        setUserSelectedDealerId(d.id);
                        setErrors({});
                      }}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedDealerId === d.id
                          ? 'border-sky-400 bg-sky-500/10 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                          : 'border-white/10 bg-white/5 hover:border-white/20'
                      }`}
                    >
                      <span className="text-xs font-medium text-white block">{d.name}</span>
                      <span className="text-[10px] text-zinc-400 font-mono block">{d.city}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                    Preferred Test Drive Date:
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setErrors({});
                    }}
                    className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                    Time Slot:
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => {
                      setTimeSlot(e.target.value);
                      setErrors({});
                    }}
                    className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/50 cursor-pointer"
                  >
                    {TIME_SLOTS.map((slot) => {
                      const isOccupied = busySlots.includes(slot);
                      return (
                        <option
                          key={slot}
                          value={slot}
                          disabled={isOccupied}
                          className={isOccupied ? 'bg-zinc-900 text-red-400' : 'bg-zinc-900 text-white'}
                        >
                          {slot} {isOccupied ? '❌ [ALREADY BOOKED]' : '✓ [AVAILABLE]'}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono text-sky-400 uppercase tracking-wider">
                    EXPECTED VEHICLE DELIVERY / HANDOVER DATE:
                  </label>
                  <span className="text-[10px] font-mono text-zinc-400">Atelier Allocation Tool</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      const d = new Date();
                      d.setDate(d.getDate() + 21);
                      setDeliveryDate(d.toISOString().split('T')[0]);
                      setDeliveryType('Express Atelier Handover (2-3 Weeks)');
                    }}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      deliveryType.startsWith('Express')
                        ? 'border-sky-400 bg-sky-500/15 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase text-sky-300 block">EXPRESS ATELIER</span>
                    <span className="text-xs text-white block mt-0.5 font-medium">~2–3 Weeks</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      const d = new Date();
                      d.setDate(d.getDate() + 45);
                      setDeliveryDate(d.toISOString().split('T')[0]);
                      setDeliveryType('Bavarian Factory Build (6-8 Weeks)');
                    }}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      deliveryType.startsWith('Bavarian')
                        ? 'border-sky-400 bg-sky-500/15 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase text-sky-300 block">FACTORY BUILD</span>
                    <span className="text-xs text-white block mt-0.5 font-medium">~6–8 Weeks</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      const d = new Date();
                      d.setDate(d.getDate() + 3);
                      setDeliveryDate(d.toISOString().split('T')[0]);
                      setDeliveryType('In-Stock Priority Delivery (72 Hours)');
                    }}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      deliveryType.startsWith('In-Stock')
                        ? 'border-sky-400 bg-sky-500/15 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase text-sky-300 block">IN-STOCK PICKUP</span>
                    <span className="text-xs text-white block mt-0.5 font-medium">72 Hours</span>
                  </button>
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-400">Target Delivery Date:</span>
                    <span className="text-sky-300 font-mono font-medium">{deliveryDate}</span>
                  </div>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/50"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-sky-400 block mb-1">
                  3. CLIENT INFORMATION
                </span>
                <h4 className="text-xl font-light text-white">Confirm VIP reservation details</h4>
              </div>

              {errors.submit && (
                <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-start space-x-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  <span>{errors.submit}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    First Name:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alexander"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                      errors.firstName ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                    }`}
                  />
                  {errors.firstName && <span className="text-[10px] text-red-400 mt-1 block">{errors.firstName}</span>}
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Last Name:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Vance"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                      errors.lastName ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                    }`}
                  />
                  {errors.lastName && <span className="text-[10px] text-red-400 mt-1 block">{errors.lastName}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Email Address:
                  </label>
                  <input
                    type="email"
                    placeholder="alexander@luxury.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                      errors.email ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                    }`}
                  />
                  {errors.email && <span className="text-[10px] text-red-400 mt-1 block">{errors.email}</span>}
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Phone Number:
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full p-2.5 rounded-xl bg-white/5 border text-xs text-white focus:outline-none ${
                      errors.phone ? 'border-red-500' : 'border-white/10 focus:border-sky-400/50'
                    }`}
                  />
                  {errors.phone && <span className="text-[10px] text-red-400 mt-1 block">{errors.phone}</span>}
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasLicense}
                    onChange={(e) => setFormData({ ...formData, hasLicense: e.target.checked })}
                    className="w-4 h-4 rounded bg-white/5 border-white/20 text-sky-500 focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="text-xs text-zinc-300">
                    I confirm I hold a valid, unrestricted driver's license for automotive insurance coverage.
                  </span>
                </label>
                {errors.hasLicense && <span className="text-[10px] text-red-400 mt-1 block">{errors.hasLicense}</span>}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 text-center animate-scale-in">
              <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />
                <div className="relative w-20 h-20 rounded-full border-2 border-emerald-400/80 bg-gradient-to-tr from-emerald-500/20 via-emerald-400/30 to-sky-600/30 flex items-center justify-center shadow-[0_0_35px_rgba(16,185,129,0.5)]">
                  <Check className="w-10 h-10 text-white stroke-[2.5] animate-bounce" />
                </div>
              </div>

              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-mono text-emerald-300 uppercase tracking-widest">
                  VIP TEST DRIVE REQUEST LOGGED
                </span>
                <h4 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                  Your Test Drive Is Confirmed!
                </h4>
                <p className="text-sm text-emerald-400 font-mono">
                  Your Test Drive Request Has Been Submitted Successfully!
                </p>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-emerald-400/30 text-left space-y-4 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />

                <div className="flex justify-between items-start border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                      RESERVATION REFERENCE
                    </span>
                    <span className="text-xl font-mono font-semibold text-white tracking-wider text-emerald-300">
                      {bookingCode}
                    </span>
                  </div>

                  <div className="flex flex-col items-end space-y-1">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-mono uppercase tracking-wider flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{bookingStatus} REVIEW</span>
                    </span>
                    <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
                      ATELIER CONCIERGE CONFIRMED
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 uppercase block">VEHICLE</span>
                    <strong className="text-white">{currentVehicle.name}</strong>
                    <span className="text-zinc-400 block text-[11px]">{currentVehicle.powerHp} HP • {currentVehicle.powertrain}</span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 uppercase block">ATELIER LOCATION</span>
                    <strong className="text-white">{currentDealer.name}</strong>
                    <span className="text-zinc-400 block text-[11px]">{currentDealer.city}</span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 uppercase block">CLIENT NAME</span>
                    <strong className="text-white">{formData.firstName} {formData.lastName}</strong>
                    <span className="text-zinc-400 block text-[11px]">{formData.email}</span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] text-zinc-400 uppercase block">REQUESTED SLOT</span>
                    <strong className="text-white">{preferredDate}</strong>
                    <span className="text-zinc-400 block text-[11px]">{timeSlot}</span>
                  </div>

                  <div className="col-span-2 pt-2 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="font-mono text-[10px] text-amber-400 uppercase block">TARGET VEHICLE HANDOVER / DELIVERY</span>
                      <strong className="text-white font-mono text-sm">{deliveryDate}</strong>
                      <span className="text-zinc-400 block text-[10px]">{deliveryType}</span>
                    </div>

                    {initialSpec && (
                      <div>
                        <span className="font-mono text-[10px] text-amber-400 uppercase block">BESPOKE ATELIER CONFIGURATION</span>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span className="w-3 h-3 rounded-full border border-white" style={{ backgroundColor: initialSpec.paintHex || '#0284c7' }} />
                          <strong className="text-white text-xs">{initialSpec.paint}</strong>
                        </div>
                        <span className="text-zinc-400 block text-[10px]">{initialSpec.wheels}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>STATUS: PENDING CONCIERGE VALIDATION</span>
                  <span>SHEER DRIVING PLEASURE</span>
                </div>
              </div>

              <p className="text-[11px] font-mono text-zinc-500">
                Returning automatically to showroom in a moment...
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-3.5 rounded-xl bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
                >
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>✓ OK — RETURN TO SHOWROOM</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {step < 4 && (
          <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-black/60 flex items-center justify-between shrink-0">
            {step > 1 ? (
              <button
                onClick={handlePrevStep}
                className="px-4 py-2 rounded-xl border border-white/15 text-xs text-zinc-300 hover:text-white flex items-center space-x-1 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>PREVIOUS</span>
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleNextStep}
              disabled={isSubmitting}
              className={`px-6 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer shadow-lg ${
                isSubmitting ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              <span>{isSubmitting ? 'VERIFYING AVAILABILITY...' : step === 3 ? 'SUBMIT RESERVATION REQUEST' : 'CONTINUE'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

