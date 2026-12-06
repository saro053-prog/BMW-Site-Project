import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Database,
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Car,
  Building2,
  Sliders,
  Mail,
  MapPin,
  Calendar,
  AlertCircle,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  Upload,
  MessageSquare,
  BarChart3,
} from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { notifyCmsUpdated } from '../../hooks/useLiveCatalogData';

export default function DatabaseModal({ isOpen, onClose, adminPasscode = 'admin123' }) {
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'exact_specs' | 'fleet' | 'dealerships' | 'inquiries' | 'configurations' | 'subscribers'
  const [bookings, setBookings] = useState([]);
  const [exactSpecs, setExactSpecs] = useState([]);
  const [cars, setCars] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [configurations, setConfigurations] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [dealers, setDealers] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [updatingSpecCode, setUpdatingSpecCode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'REJECTED'
  const [cityFilter, setCityFilter] = useState('ALL'); // 'ALL' | 'Madurai' | 'Chennai' | ...
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimeoutRef = useRef(null);

  // CMS Editor States
  const [editingCar, setEditingCar] = useState(null);
  const [isNewCar, setIsNewCar] = useState(false);
  const [editingDealer, setEditingDealer] = useState(null);
  const [isNewDealer, setIsNewDealer] = useState(false);
  const [savingCms, setSavingCms] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const showToast = (message, type = 'success') => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage({ message, type });
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [healthRes, bookingsRes, exactSpecsRes, configsRes, subsRes, dealersRes, carsRes, inquiriesRes, analyticsRes] = await Promise.all([
        fetch('/api/health'),
        fetch('/api/bookings'),
        fetch('/api/exact-spec-reservations'),
        fetch('/api/configurations'),
        fetch('/api/newsletter'),
        fetch('/api/dealers'),
        fetch('/api/cars'),
        fetch('/api/dealer-inquiries'),
        fetch('/api/analytics/summary'),
      ]);

      if (healthRes.ok) {
        const d = await healthRes.json();
        setMetrics(d.metrics);
      }
      if (bookingsRes.ok) {
        const d = await bookingsRes.json();
        setBookings(d.data || []);
      }
      if (exactSpecsRes.ok) {
        const d = await exactSpecsRes.json();
        setExactSpecs(d.data || []);
      }
      if (configsRes.ok) {
        const d = await configsRes.json();
        setConfigurations(d.data || []);
      }
      if (subsRes.ok) {
        const d = await subsRes.json();
        setSubscribers(d.data || []);
      }
      if (dealersRes.ok) {
        const d = await dealersRes.json();
        setDealers(d.data || []);
      }
      if (carsRes.ok) {
        const d = await carsRes.json();
        setCars(d.data || []);
      }
      if (inquiriesRes.ok) {
        const d = await inquiriesRes.json();
        setInquiries(d.data || []);
      }
      if (analyticsRes.ok) {
        const d = await analyticsRes.json();
        setAnalytics(d.summary || null);
      }
    } catch (err) {
      console.error('Error fetching database telemetry:', err);
    } finally {
      setLoading(false);
    }
  };

  const scrollPosRef = useRef(0);

  useEffect(() => {
    let ignore = false;
    if (isOpen) {
      scrollPosRef.current = window.scrollY || document.documentElement.scrollTop;
      document.body.classList.add('modal-open');
      if (window.__lenis) window.__lenis.stop();

      Promise.all([
        fetch('/api/health').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/bookings').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/exact-spec-reservations').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/configurations').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/newsletter').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/dealers').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/cars').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/dealer-inquiries').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/analytics/summary').then((r) => (r.ok ? r.json() : null)),
      ]).then(([healthData, bookingsData, exactSpecsData, configsData, subsData, dealersData, carsData, inquiriesData, analyticsData]) => {
        if (!ignore) {
          if (healthData?.metrics) setMetrics(healthData.metrics);
          if (bookingsData?.data) setBookings(bookingsData.data);
          if (exactSpecsData?.data) setExactSpecs(exactSpecsData.data);
          if (configsData?.data) setConfigurations(configsData.data);
          if (subsData?.data) setSubscribers(subsData.data);
          if (dealersData?.data) setDealers(dealersData.data);
          if (carsData?.data) setCars(carsData.data);
          if (inquiriesData?.data) setInquiries(inquiriesData.data);
          if (analyticsData?.summary) setAnalytics(analyticsData.summary);
        }
      }).catch((err) => {
        console.error('Error loading database tables:', err);
      });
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
      ignore = true;
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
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

  const handleUpdateStatus = async (bookingIdentifier, newStatus) => {
    sound.playClick();
    setUpdatingId(bookingIdentifier);
    try {
      const res = await fetch(`/api/bookings/${bookingIdentifier}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          admin_passcode: adminPasscode || 'admin123',
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        setBookings((prev) =>
          prev.map((b) => (b.booking_code === bookingIdentifier || b.id === bookingIdentifier ? data.booking : b))
        );
        showToast(`✓ Booking ${bookingIdentifier} updated to ${newStatus}`, 'success');
      } else {
        showToast(data.error || 'Failed to update booking status.', 'error');
      }
    } catch (err) {
      console.error('Error updating status:', err);
      showToast('Network error communicating with SQLite server.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleUpdateExactSpecStatus = async (specCode, newStatus) => {
    sound.playClick();
    setUpdatingSpecCode(specCode);
    try {
      const res = await fetch(`/api/exact-spec-reservations/${specCode}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          admin_passcode: adminPasscode || 'admin123',
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        setExactSpecs((prev) =>
          prev.map((s) => (s.reservation_code === specCode ? data.reservation : s))
        );
        showToast(`✓ Exact Spec ${specCode} updated to ${newStatus}`, 'success');
      } else {
        showToast(data.error || 'Failed to update custom specification status.', 'error');
      }
    } catch (err) {
      console.error('Error updating exact spec status:', err);
      showToast('Network error communicating with SQLite server.', 'error');
    } finally {
      setUpdatingSpecCode(null);
    }
  };

  const handleUploadImage = async (file, onUrlReady) => {
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('admin_passcode', adminPasscode || 'admin123');
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: fd });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        onUrlReady(data.url);
        showToast('✓ Image uploaded successfully!', 'success');
      } else {
        showToast(data.error || 'Image upload failed.', 'error');
      }
    } catch {
      showToast('Network error uploading image.', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveCar = async (e) => {
    e.preventDefault();
    if (!editingCar) return;
    setSavingCms(true);
    try {
      const url = isNewCar ? '/api/admin/cars' : `/api/admin/cars/${editingCar.id}`;
      const method = isNewCar ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...editingCar, admin_passcode: adminPasscode || 'admin123' }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        if (isNewCar) {
          setCars((prev) => [data.data, ...prev]);
        } else {
          setCars((prev) => prev.map((c) => (c.id === data.data.id ? data.data : c)));
        }
        setEditingCar(null);
        notifyCmsUpdated();
        showToast(`✓ ${data.message}`, 'success');
      } else {
        showToast(data.error || 'Failed to save vehicle.', 'error');
      }
    } catch {
      showToast('Network error saving vehicle.', 'error');
    } finally {
      setSavingCms(false);
    }
  };

  const handleDeleteCar = async (carId, carName) => {
    if (!window.confirm(`Remove "${carName}" from the live website fleet?`)) return;
    try {
      const res = await fetch(`/api/admin/cars/${carId}`, {
        method: 'DELETE',
        headers: { 'X-Admin-Passcode': adminPasscode || 'admin123' },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playClick();
        setCars((prev) => prev.filter((c) => c.id !== carId));
        notifyCmsUpdated();
        showToast(`✓ "${carName}" removed from fleet.`, 'success');
      } else {
        showToast(data.error || 'Failed to delete vehicle.', 'error');
      }
    } catch {
      showToast('Network error deleting vehicle.', 'error');
    }
  };

  const handleSaveDealer = async (e) => {
    e.preventDefault();
    if (!editingDealer) return;
    setSavingCms(true);
    try {
      const url = isNewDealer ? '/api/admin/dealers' : `/api/admin/dealers/${editingDealer.id}`;
      const method = isNewDealer ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...editingDealer, admin_passcode: adminPasscode || 'admin123' }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        if (isNewDealer) {
          setDealers((prev) => [data.data, ...prev]);
        } else {
          setDealers((prev) => prev.map((d) => (d.id === data.data.id ? data.data : d)));
        }
        setEditingDealer(null);
        notifyCmsUpdated();
        showToast(`✓ ${data.message}`, 'success');
      } else {
        showToast(data.error || 'Failed to save atelier.', 'error');
      }
    } catch {
      showToast('Network error saving atelier.', 'error');
    } finally {
      setSavingCms(false);
    }
  };

  const handleDeleteDealer = async (dealerId, dealerName) => {
    if (!window.confirm(`Remove "${dealerName}" from the live website?`)) return;
    try {
      const res = await fetch(`/api/admin/dealers/${dealerId}`, {
        method: 'DELETE',
        headers: { 'X-Admin-Passcode': adminPasscode || 'admin123' },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playClick();
        setDealers((prev) => prev.filter((d) => d.id !== dealerId));
        notifyCmsUpdated();
        showToast(`✓ "${dealerName}" removed.`, 'success');
      } else {
        showToast(data.error || 'Failed to delete atelier.', 'error');
      }
    } catch {
      showToast('Network error deleting atelier.', 'error');
    }
  };

  const handleUpdateInquiryStatus = async (code, newStatus) => {
    try {
      const res = await fetch(`/api/dealer-inquiries/${code}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, admin_passcode: adminPasscode || 'admin123' }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sound.playChime();
        setInquiries((prev) => prev.map((i) => (i.inquiry_code === code ? data.inquiry : i)));
        showToast(`✓ Inquiry ${code} marked as ${newStatus}`, 'success');
      }
    } catch {
      showToast('Error updating inquiry status.', 'error');
    }
  };

  const pendingCount = bookings.filter((b) => b.status === 'PENDING').length;
  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMED').length;
  const completedCount = bookings.filter((b) => b.status === 'COMPLETED').length;
  const inProgressCount = bookings.filter((b) => b.status === 'IN_PROGRESS').length;
  const rescheduledCount = bookings.filter((b) => b.status === 'RESCHEDULED').length;
  const cancelledCount = bookings.filter((b) => b.status === 'CANCELLED' || b.status === 'REJECTED').length;

  const exactSpecPendingCount = exactSpecs.filter((s) => s.status === 'PENDING').length;
  const exactSpecConfirmedCount = exactSpecs.filter((s) => s.status === 'CONFIRMED' || s.status === 'IN_PRODUCTION').length;
  const exactSpecRejectedCount = exactSpecs.filter((s) => s.status === 'REJECTED' || s.status === 'CANCELLED').length;

  const filteredBookings = bookings.filter((b) => {
    if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
    if (cityFilter !== 'ALL') {
      const cityMatch = (b.dealership_city || b.dealership_name || '').toLowerCase();
      if (!cityMatch.includes(cityFilter.toLowerCase())) return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      b.booking_code?.toLowerCase().includes(q) ||
      b.customer_first_name?.toLowerCase().includes(q) ||
      b.customer_last_name?.toLowerCase().includes(q) ||
      b.customer_email?.toLowerCase().includes(q) ||
      b.car_name?.toLowerCase().includes(q) ||
      b.dealership_name?.toLowerCase().includes(q) ||
      b.dealership_city?.toLowerCase().includes(q) ||
      b.configured_paint_name?.toLowerCase().includes(q)
    );
  });

  const filteredExactSpecs = exactSpecs.filter((s) => {
    if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
    if (cityFilter !== 'ALL') {
      const cityMatch = (s.dealership_city || s.dealership_name || '').toLowerCase();
      if (!cityMatch.includes(cityFilter.toLowerCase())) return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.reservation_code?.toLowerCase().includes(q) ||
      s.customer_first_name?.toLowerCase().includes(q) ||
      s.customer_last_name?.toLowerCase().includes(q) ||
      s.customer_email?.toLowerCase().includes(q) ||
      s.model_name?.toLowerCase().includes(q) ||
      s.car_name?.toLowerCase().includes(q) ||
      s.dealership_name?.toLowerCase().includes(q) ||
      s.dealership_city?.toLowerCase().includes(q) ||
      s.selected_paint_name?.toLowerCase().includes(q) ||
      s.configured_paint_name?.toLowerCase().includes(q)
    );
  });

  const filteredConfigs = configurations.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.spec_code?.toLowerCase().includes(q) ||
      c.model_name?.toLowerCase().includes(q) ||
      c.paint_name?.toLowerCase().includes(q) ||
      c.wheel_name?.toLowerCase().includes(q)
    );
  });

  const filteredSubs = subscribers.filter((s) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return s.email?.toLowerCase().includes(q) || s.interest_category?.toLowerCase().includes(q);
  });

  return (
    <div
      data-lenis-prevent="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-2xl overflow-y-auto animate-fade-in overscroll-contain modal-scroll-lock"
    >
      <div
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl rounded-3xl glass-panel border border-sky-500/30 bg-zinc-950/95 overflow-hidden shadow-2xl my-auto flex flex-col max-h-[92vh]"
      >
        {toastMessage && (
          <div className="absolute top-20 right-6 z-50 animate-fade-in pointer-events-none">
            <div
              className={`px-4 py-2.5 rounded-2xl shadow-2xl border backdrop-blur-xl flex items-center space-x-2.5 text-xs font-mono tracking-wide ${
                toastMessage.type === 'error'
                  ? 'bg-rose-950/95 border-rose-500/50 text-rose-200'
                  : 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
              }`}
            >
              {toastMessage.type === 'error' ? (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              <span>{toastMessage.message}</span>
            </div>
          </div>
        )}

        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between shrink-0 bg-zinc-950/90 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-semibold text-white tracking-wide uppercase">
                  BMW ATELIER MASTER DATABASE CONSOLE
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono">
                  SQLITE PERSISTENT WAL
                </span>
              </div>
              <span className="text-xs text-zinc-400 block font-mono">
                Full-Stack ACID Storage // Fleet, Bookings, 360 Custom Specs, Newsletter & Flagships
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                fetchAllData();
              }}
              disabled={loading}
              className="p-2 rounded-xl border border-white/10 hover:border-white/25 text-zinc-400 hover:text-white transition-all cursor-pointer"
              title="Refresh database records"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-sky-400' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-2 rounded-xl border border-white/10 hover:border-white/25 text-zinc-400 hover:text-white transition-all cursor-pointer"
              aria-label="Close database portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-6 py-3 border-b border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('bookings');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'bookings'
                  ? 'bg-sky-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>TEST DRIVE & DELIVERY ({bookings.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('exact_specs');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'exact_specs'
                  ? 'bg-amber-500 text-black font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>EXACT SPEC REQUESTS ({exactSpecs.length})</span>
              {exactSpecPendingCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-400/30 text-amber-300 text-[10px] font-bold">
                  {exactSpecPendingCount} NEW
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('configurations');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'configurations'
                  ? 'bg-sky-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>360 STUDIO SPECS ({configurations.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('subscribers');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'subscribers'
                  ? 'bg-sky-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>VIP NEWSLETTER ({subscribers.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('dealerships');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'dealerships'
                  ? 'bg-sky-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>ATELIERS ({dealers.length || 9})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('fleet');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'fleet'
                  ? 'bg-emerald-500 text-black font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>MANAGE FLEET ({cars.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('inquiries');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'inquiries'
                  ? 'bg-sky-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>AREA MESSAGES ({inquiries.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab('analytics');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'analytics'
                  ? 'bg-purple-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>VISITOR ENTRY / EXIT ({analytics?.total_visits || 0})</span>
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search table records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400/50"
            />
          </div>
        </div>

        <div
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          className="p-6 sm:p-8 overflow-y-auto flex-1 overscroll-contain space-y-6"
        >
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>TOTAL BOOKINGS</span>
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">{bookings.length}</div>
                  <div className="flex items-center space-x-2 mt-1 text-[10px] font-mono">
                    <span className="text-amber-400 font-medium">{pendingCount} Pending</span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-emerald-400 font-medium">{confirmedCount} Confirmed</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>MADURAI ATELIER</span>
                    <MapPin className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-amber-400 font-mono">
                    {bookings.filter((b) => (b.dealership_city || b.dealership_name || '').includes('Madurai')).length}
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Madurai bookings in DB</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>FLEET MODELS</span>
                    <Car className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">{metrics?.cars_in_database ?? 19}</div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-1 block">car_models table</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>FLAGSHIP ATELIERS</span>
                    <Building2 className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">{dealers.length || 9}</div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-1 block">dealerships table</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 self-start">
                  <button
                    onClick={() => setStatusFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'ALL' ? 'bg-sky-500 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    ALL ({bookings.length})
                  </button>
                  <button
                    onClick={() => setStatusFilter('COMPLETED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'COMPLETED' ? 'bg-sky-500 text-black font-semibold' : 'text-sky-400 hover:text-sky-300'
                    }`}
                  >
                    COMPLETED ({completedCount})
                  </button>
                  <button
                    onClick={() => setStatusFilter('CONFIRMED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'CONFIRMED' ? 'bg-emerald-500 text-black font-semibold' : 'text-emerald-400 hover:text-emerald-300'
                    }`}
                  >
                    CONFIRMED ({confirmedCount})
                  </button>
                  <button
                    onClick={() => setStatusFilter('PENDING')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer flex items-center space-x-1 ${
                      statusFilter === 'PENDING' ? 'bg-amber-500 text-black font-semibold' : 'text-amber-400 hover:text-amber-300'
                    }`}
                  >
                    <span>PENDING</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-black/30 text-[10px]">{pendingCount}</span>
                  </button>
                  <button
                    onClick={() => setStatusFilter('IN_PROGRESS')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'IN_PROGRESS' ? 'bg-purple-500 text-white font-semibold' : 'text-purple-400 hover:text-purple-300'
                    }`}
                  >
                    IN PROGRESS ({inProgressCount})
                  </button>
                  <button
                    onClick={() => setStatusFilter('RESCHEDULED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'RESCHEDULED' ? 'bg-blue-500 text-white font-semibold' : 'text-blue-400 hover:text-blue-300'
                    }`}
                  >
                    RESCHEDULED ({rescheduledCount})
                  </button>
                  <button
                    onClick={() => setStatusFilter('CANCELLED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'CANCELLED' ? 'bg-red-500 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    CANCELLED ({cancelledCount})
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-zinc-400">ATELIER CITY:</span>
                  <select
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-sky-400"
                  >
                    <option value="ALL">All Cities / Ateliers</option>
                    <option value="Madurai">⭐ Madurai, Tamil Nadu</option>
                    <option value="Chennai">Chennai, Tamil Nadu</option>
                    <option value="Coimbatore">Coimbatore, Tamil Nadu</option>
                    <option value="Munich">Munich, Germany</option>
                    <option value="Paris">Paris, France</option>
                    <option value="London">London, UK</option>
                    <option value="New York">New York City, USA</option>
                    <option value="Tokyo">Tokyo, Japan</option>
                    <option value="Dubai">Dubai, UAE</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        <th className="p-3.5">Code</th>
                        <th className="p-3.5">Customer</th>
                        <th className="p-3.5">Configured Spec (Paint & Wheels)</th>
                        <th className="p-3.5">Destination Atelier & City</th>
                        <th className="p-3.5">Handover Target & Delivery</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Admin Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {loading ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-zinc-400 font-mono">
                            <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-sky-400" />
                            Querying SQLite test_drive_bookings table...
                          </td>
                        </tr>
                      ) : filteredBookings.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-zinc-400">
                            No reservations found matching current filters.
                          </td>
                        </tr>
                      ) : (
                        filteredBookings.map((b) => (
                          <tr key={b.id || b.booking_code} className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-mono text-sky-400 font-semibold whitespace-nowrap">
                              {b.booking_code}
                              <span className="text-[10px] text-zinc-500 block font-normal">
                                {b.created_at?.split(' ')[0]}
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className="font-medium text-white block">
                                {b.customer_first_name} {b.customer_last_name}
                              </span>
                              <span className="text-[11px] text-zinc-400 font-mono block">
                                {b.customer_email}
                              </span>
                              <span className="text-[10px] text-zinc-500 font-mono block">
                                {b.customer_phone}
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className="text-white block font-medium">{b.car_name}</span>
                              <div className="flex items-center space-x-1.5 mt-0.5">
                                <span
                                  className="w-3 h-3 rounded-full border border-white/60 shrink-0"
                                  style={{ backgroundColor: b.configured_paint_hex || '#0d4a38' }}
                                />
                                <span className="text-[11px] text-zinc-300">
                                  {b.configured_paint_name || 'Isle of Man Green'}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-400 font-mono block truncate max-w-xs mt-0.5">
                                {b.configured_wheels || '19"/20" M Double-Spoke'}
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className="text-white block font-medium">{b.dealership_name}</span>
                              <span className="text-[11px] text-sky-300 font-mono block flex items-center space-x-1">
                                <MapPin className="w-3 h-3 text-sky-400 inline" />
                                <span>{b.dealership_city || 'Madurai, Tamil Nadu'}</span>
                              </span>
                              <span className="text-[10px] text-zinc-400 font-mono block mt-0.5">
                                Slot: {b.preferred_date} @ {b.time_slot}
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className="font-mono text-amber-300 block font-medium">
                                {b.delivery_target_date || '2026-11-20'}
                              </span>
                              <span className="text-[10px] text-zinc-400 block">
                                {b.delivery_type || 'Express Atelier Handover'}
                              </span>
                            </td>

                            <td className="p-3.5 whitespace-nowrap">
                              {b.status === 'COMPLETED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30 text-[10px] font-mono font-medium">
                                  <CheckCircle2 className="w-3 h-3 text-sky-400" />
                                  <span>COMPLETED</span>
                                </span>
                              ) : b.status === 'CONFIRMED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono font-medium">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                  <span>CONFIRMED</span>
                                </span>
                              ) : b.status === 'IN_PROGRESS' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-400/30 text-[10px] font-mono font-medium animate-pulse">
                                  <Clock className="w-3 h-3 text-purple-400" />
                                  <span>IN PROGRESS</span>
                                </span>
                              ) : b.status === 'RESCHEDULED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/30 text-[10px] font-mono font-medium">
                                  <Calendar className="w-3 h-3 text-blue-400" />
                                  <span>RESCHEDULED</span>
                                </span>
                              ) : b.status === 'CANCELLED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-red-500/15 text-red-300 border border-red-400/30 text-[10px] font-mono font-medium">
                                  <XCircle className="w-3 h-3 text-red-400" />
                                  <span>CANCELLED</span>
                                </span>
                              ) : b.status === 'NO_SHOW' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-300 border border-orange-400/30 text-[10px] font-mono font-medium">
                                  <AlertCircle className="w-3 h-3 text-orange-400" />
                                  <span>NO SHOW</span>
                                </span>
                              ) : b.status === 'REJECTED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/30 text-[10px] font-mono font-medium">
                                  <XCircle className="w-3 h-3 text-rose-400" />
                                  <span>REJECTED</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-medium animate-pulse">
                                  <Clock className="w-3 h-3 text-amber-400" />
                                  <span>PENDING APPROVAL</span>
                                </span>
                              )}
                            </td>

                            <td className="p-3.5 text-right whitespace-nowrap">
                              {updatingId === b.booking_code ? (
                                <span className="text-xs font-mono text-zinc-400">Saving...</span>
                              ) : b.status === 'PENDING' ? (
                                <div className="inline-flex items-center space-x-2">
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateStatus(b.booking_code, 'CONFIRMED')}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-[11px] font-mono transition-all cursor-pointer shadow-sm flex items-center space-x-1"
                                    title="Approve and confirm test drive"
                                  >
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>APPROVE</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateStatus(b.booking_code, 'REJECTED')}
                                    className="px-2.5 py-1 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white font-medium text-[11px] font-mono transition-all cursor-pointer border border-red-500/30"
                                    title="Reject test drive"
                                  >
                                    REJECT
                                  </button>
                                </div>
                              ) : b.status === 'CONFIRMED' ? (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(b.booking_code, 'REJECTED')}
                                  className="px-2.5 py-1 rounded-lg border border-white/10 hover:border-red-500/40 hover:bg-red-500/10 text-zinc-400 hover:text-red-300 text-[11px] font-mono transition-all cursor-pointer"
                                  title="Reject confirmation"
                                >
                                  REJECT BOOKING
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(b.booking_code, 'CONFIRMED')}
                                  className="px-2.5 py-1 rounded-lg border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/10 text-zinc-400 hover:text-emerald-300 text-[11px] font-mono transition-all cursor-pointer"
                                  title="Re-approve test drive"
                                >
                                  RE-APPROVE
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'exact_specs' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-transparent">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>EXACT SPEC REQUESTS</span>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-amber-400 font-mono">{exactSpecs.length}</div>
                  <div className="flex items-center space-x-2 mt-1 text-[10px] font-mono">
                    <span className="text-amber-300 font-medium">{exactSpecPendingCount} Pending</span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-emerald-400 font-medium">{exactSpecConfirmedCount} Confirmed</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>PENDING REVIEW</span>
                    <Clock className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">{exactSpecPendingCount}</div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Awaiting Atelier slotting</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>SLOTTED / CONFIRMED</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-400 font-mono">{exactSpecConfirmedCount}</div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Production slot reserved</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-1">
                    <span>REJECTED / DECLINED</span>
                    <XCircle className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="text-2xl font-bold text-rose-400 font-mono">{exactSpecRejectedCount}</div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Declined or duplicate</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 self-start">
                  <button
                    type="button"
                    onClick={() => setStatusFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'ALL' ? 'bg-amber-500 text-black font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    ALL ({exactSpecs.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('PENDING')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer flex items-center space-x-1 ${
                      statusFilter === 'PENDING' ? 'bg-amber-500 text-black font-semibold' : 'text-amber-400 hover:text-amber-300'
                    }`}
                  >
                    <span>PENDING</span>
                    <span className="px-1.5 py-0.2 rounded-full bg-black/30 text-[10px]">{exactSpecPendingCount}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('CONFIRMED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'CONFIRMED' ? 'bg-emerald-500 text-black font-semibold' : 'text-emerald-400 hover:text-emerald-300'
                    }`}
                  >
                    CONFIRMED ({exactSpecConfirmedCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('REJECTED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'REJECTED' ? 'bg-rose-500 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    REJECTED ({exactSpecRejectedCount})
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-zinc-400">ATELIER CITY:</span>
                  <select
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="ALL">All Cities / Ateliers</option>
                    <option value="Madurai">⭐ Madurai, Tamil Nadu</option>
                    <option value="Chennai">Chennai, Tamil Nadu</option>
                    <option value="Coimbatore">Coimbatore, Tamil Nadu</option>
                    <option value="Munich">Munich, Germany</option>
                    <option value="Dubai">Dubai, UAE</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        <th className="p-3.5">Reservation Code</th>
                        <th className="p-3.5">VIP Client</th>
                        <th className="p-3.5">Custom Specification</th>
                        <th className="p-3.5">M Performance Packages</th>
                        <th className="p-3.5">Atelier & Delivery</th>
                        <th className="p-3.5">Estimated MSRP</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Admin Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {loading ? (
                        <tr>
                          <td colSpan="8" className="p-8 text-center text-zinc-400 font-mono">
                            <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-amber-400" />
                            Querying SQLite exact_spec_reservations table...
                          </td>
                        </tr>
                      ) : filteredExactSpecs.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="p-8 text-center text-zinc-400">
                            No custom specification reservations match the current filters.
                          </td>
                        </tr>
                      ) : (
                        filteredExactSpecs.map((s) => (
                          <tr key={s.id || s.reservation_code} className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-mono text-amber-400 font-semibold whitespace-nowrap">
                              {s.reservation_code}
                              <span className="text-[10px] text-zinc-500 block font-normal">
                                {s.created_at?.split(' ')[0]}
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className="font-medium text-white block">
                                {s.customer_first_name} {s.customer_last_name}
                              </span>
                              <span className="text-[11px] text-zinc-400 font-mono block">
                                {s.customer_email}
                              </span>
                              <span className="text-[10px] text-zinc-500 font-mono block">
                                {s.customer_phone}
                              </span>
                            </td>

                            <td className="p-3.5">
                              <span className="text-white block font-medium">{s.model_name || s.car_name || 'BMW M4 Competition Coupé'}</span>
                              <div className="flex items-center space-x-1.5 mt-0.5">
                                <span
                                  className="w-3 h-3 rounded-full border border-white/60 shrink-0"
                                  style={{ backgroundColor: s.selected_paint_hex || s.configured_paint_hex || '#0d4a38' }}
                                />
                                <span className="text-[11px] text-zinc-200">
                                  {s.selected_paint_name || s.configured_paint_name || 'Isle of Man Green Metallic'}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-400 font-mono block truncate max-w-xs mt-0.5">
                                Wheels: {s.selected_wheel_name || s.configured_wheels || '19"/20" M Double-Spoke'}
                              </span>
                              <span className="text-[10px] text-zinc-400 font-mono block truncate max-w-xs">
                                Interior: {s.selected_interior || s.configured_interior || 'Merino Silverstone'}
                              </span>
                            </td>

                            <td className="p-3.5">
                              {(() => {
                                let pkgs = [];
                                try {
                                  pkgs = typeof s.optional_packages === 'string' ? JSON.parse(s.optional_packages) : (s.optional_packages || []);
                                } catch {
                                  pkgs = [];
                                }
                                return pkgs.length > 0 ? (
                                  <div className="flex flex-wrap gap-1 max-w-xs">
                                    {pkgs.map((pkg, i) => (
                                      <span
                                        key={i}
                                        className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-400/30 text-[9px] font-mono leading-tight"
                                      >
                                        {pkg}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="text-[10px] text-zinc-500 font-mono">Standard M Spec</span>
                                );
                              })()}
                            </td>

                            <td className="p-3.5">
                              <span className="text-white block font-medium">{s.dealership_name}</span>
                              <span className="text-[11px] text-amber-300 font-mono block flex items-center space-x-1">
                                <MapPin className="w-3 h-3 text-amber-400 inline" />
                                <span>{s.dealership_city || 'Madurai, Tamil Nadu'}</span>
                              </span>
                              <span className="text-[10px] text-zinc-400 font-mono block mt-0.5">
                                Target: {s.estimated_delivery || s.target_delivery_date || '4 to 6 Weeks'}
                              </span>
                            </td>

                            <td className="p-3.5 font-mono">
                              <span className="text-white font-semibold block">{s.total_price || s.estimated_price || '$83,600'}</span>
                              <span className="text-[10px] text-emerald-400 block font-medium">Slot Hold Confirmed</span>
                            </td>

                            <td className="p-3.5 whitespace-nowrap">
                              {s.status === 'CONFIRMED' || s.status === 'IN_PRODUCTION' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono font-medium">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                  <span>CONFIRMED</span>
                                </span>
                              ) : s.status === 'REJECTED' || s.status === 'CANCELLED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-300 border border-rose-400/30 text-[10px] font-mono font-medium">
                                  <XCircle className="w-3 h-3 text-rose-400" />
                                  <span>REJECTED</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-medium animate-pulse">
                                  <Clock className="w-3 h-3 text-amber-400" />
                                  <span>PENDING REVIEW</span>
                                </span>
                              )}
                            </td>

                            <td className="p-3.5 text-right whitespace-nowrap">
                              {updatingSpecCode === s.reservation_code ? (
                                <span className="text-xs font-mono text-zinc-400">Updating...</span>
                              ) : s.status === 'PENDING' ? (
                                <div className="inline-flex items-center space-x-2">
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateExactSpecStatus(s.reservation_code, 'CONFIRMED')}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-[11px] font-mono transition-all cursor-pointer shadow-sm flex items-center space-x-1"
                                    title="Approve and confirm custom spec build"
                                  >
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>CONFIRM</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateExactSpecStatus(s.reservation_code, 'REJECTED')}
                                    className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white font-medium text-[11px] font-mono transition-all cursor-pointer border border-rose-500/30"
                                    title="Reject custom spec reservation"
                                  >
                                    REJECT
                                  </button>
                                </div>
                              ) : s.status === 'CONFIRMED' || s.status === 'IN_PRODUCTION' ? (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateExactSpecStatus(s.reservation_code, 'REJECTED')}
                                  className="px-2.5 py-1 rounded-lg border border-white/10 hover:border-rose-500/40 hover:bg-rose-500/10 text-zinc-400 hover:text-rose-300 text-[11px] font-mono transition-all cursor-pointer"
                                  title="Reject previously confirmed spec"
                                >
                                  REJECT SPEC
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateExactSpecStatus(s.reservation_code, 'CONFIRMED')}
                                  className="px-2.5 py-1 rounded-lg border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/10 text-zinc-400 hover:text-emerald-300 text-[11px] font-mono transition-all cursor-pointer"
                                  title="Re-approve custom spec build"
                                >
                                  RE-CONFIRM
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'configurations' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-medium text-white">360 Interactive Studio Custom Specifications</h4>
                  <p className="text-xs text-zinc-400">
                    Live records saved to SQLite <code className="text-sky-300 font-mono">studio_configurations</code> table.
                  </p>
                </div>
                <span className="text-xs font-mono text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
                  {configurations.length} Saved Builds
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        <th className="p-3.5">Spec Code</th>
                        <th className="p-3.5">Model</th>
                        <th className="p-3.5">Configured Paint</th>
                        <th className="p-3.5">Forged Wheels</th>
                        <th className="p-3.5">Interior Trim</th>
                        <th className="p-3.5">Telemetry & MSRP</th>
                        <th className="p-3.5">Created At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {filteredConfigs.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-zinc-400">
                            No studio configurations found. Use the 360 Studio on the homepage to save a spec!
                          </td>
                        </tr>
                      ) : (
                        filteredConfigs.map((c) => (
                          <tr key={c.id || c.spec_code} className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-mono text-sky-400 font-semibold">{c.spec_code}</td>
                            <td className="p-3.5 text-white font-medium">{c.model_name}</td>
                            <td className="p-3.5">
                              <div className="flex items-center space-x-2">
                                <span
                                  className="w-3.5 h-3.5 rounded-full border border-white/60 shrink-0"
                                  style={{ backgroundColor: c.paint_hex }}
                                />
                                <div>
                                  <span className="text-zinc-200 block">{c.paint_name}</span>
                                  <span className="text-[10px] text-zinc-500 font-mono block">{c.paint_family}</span>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5">
                              <span className="text-zinc-200 block">{c.wheel_name}</span>
                              <span className="text-[10px] text-zinc-500 font-mono block">{c.wheel_finish}</span>
                            </td>
                            <td className="p-3.5 text-zinc-300 max-w-xs truncate" title={c.interior_trim}>
                              {c.interior_trim}
                            </td>
                            <td className="p-3.5 font-mono">
                              <span className="text-white block font-semibold">{c.base_msrp}</span>
                              <span className="text-[10px] text-sky-300 block">{c.power_hp} HP • {c.acceleration}</span>
                            </td>
                            <td className="p-3.5 text-zinc-400 font-mono text-[11px]">{c.created_at}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subscribers' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-medium text-white">VIP Atelier Dispatch Subscribers</h4>
                  <p className="text-xs text-zinc-400">
                    Live records saved to SQLite <code className="text-sky-300 font-mono">newsletter_subscribers</code> table.
                  </p>
                </div>
                <span className="text-xs font-mono text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
                  {subscribers.length} Subscribers
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        <th className="p-3.5">ID</th>
                        <th className="p-3.5">Client Email</th>
                        <th className="p-3.5">Interest Category</th>
                        <th className="p-3.5">Subscription Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {filteredSubs.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="p-8 text-center text-zinc-400">
                            No newsletter subscribers recorded yet.
                          </td>
                        </tr>
                      ) : (
                        filteredSubs.map((s) => (
                          <tr key={s.id || s.email} className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-mono text-zinc-400">#{s.id}</td>
                            <td className="p-3.5 font-medium text-white font-mono">{s.email}</td>
                            <td className="p-3.5 text-sky-300 font-mono">{s.interest_category}</td>
                            <td className="p-3.5 text-zinc-400 font-mono">{s.subscribed_at}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fleet' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-medium text-white">Manage BMW Vehicle Fleet (No-Code CMS)</h4>
                  <p className="text-xs text-zinc-400">
                    Add new cars, update prices, edit specs, or upload new car photos directly. Changes appear live on the website!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setIsNewCar(true);
                    setEditingCar({
                      model_name: '',
                      model_code: 'G8X',
                      series: 'BMW M Series',
                      category: 'Coupes & Roadsters',
                      tagline: '',
                      price: '$85,000',
                      price_note: 'Base MSRP (Ex-Showroom)',
                      powertrain: '3.0L TwinPower Turbo Inline-6',
                      drivetrain: 'M xDrive All-Wheel Drive',
                      power_hp: 503,
                      torque_nm: 650,
                      acceleration: '3.5s',
                      top_speed: '250 km/h',
                      badge: 'NEW ARRIVAL',
                      is_electric: false,
                      is_m: true,
                      hero_image: '/images/bmw_models/bmw-m4-coupe.jpg',
                      interior_image: '/images/bmw_models/bmw_interior_cockpit.jpg',
                      features: 'M Carbon Roof, BMW Curved Display, Adaptive M Suspension',
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD NEW VEHICLE</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cars
                  .filter((c) => {
                    if (!searchQuery.trim()) return true;
                    const q = searchQuery.toLowerCase();
                    return (
                      c.model_name?.toLowerCase().includes(q) ||
                      c.series?.toLowerCase().includes(q) ||
                      c.category?.toLowerCase().includes(q)
                    );
                  })
                  .map((car) => (
                    <div key={car.id} className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden flex flex-col">
                      <div className="relative h-36 bg-black">
                        <img
                          src={car.hero_image || '/images/bmw_models/bmw-m4-coupe.jpg'}
                          alt={car.model_name}
                          className="w-full h-full object-cover"
                        />
                        {car.badge && (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/70 border border-white/15 text-[9px] font-mono text-sky-300 uppercase">
                            {car.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <span className="text-[10px] font-mono text-sky-400 uppercase">{car.series} • {car.category}</span>
                          <h5 className="text-sm font-semibold text-white mt-0.5">{car.model_name}</h5>
                          <div className="flex items-center justify-between mt-1.5 text-xs font-mono">
                            <span className="text-emerald-400 font-bold">{car.price}</span>
                            <span className="text-zinc-400">{car.power_hp} HP • {car.acceleration}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick();
                              setIsNewCar(false);
                              setEditingCar({
                                ...car,
                                features: Array.isArray(car.features) ? car.features.join(', ') : '',
                              });
                            }}
                            className="flex-1 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-black font-mono text-[11px] font-semibold flex items-center justify-center space-x-1 transition-all cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>EDIT / PRICE / IMG</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCar(car.id, car.model_name)}
                            className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500 text-rose-300 hover:text-white transition-all cursor-pointer"
                            title="Delete vehicle"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-medium text-white">Visitor Entry, Exit & Section Drop-Off Log</h4>
                <p className="text-xs text-zinc-400">
                  Exact timestamp when each visitor entered the website, when they exited, total time spent, and which section they left from.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-400/30">
                  <span className="text-[10px] font-mono text-purple-300 uppercase block">TOTAL VISITS</span>
                  <span className="text-2xl font-light text-white mt-1 block">{analytics?.total_visits || 0}</span>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
                  <span className="text-[10px] font-mono text-emerald-300 uppercase block">ACTIVE ON SITE NOW</span>
                  <span className="text-2xl font-light text-white mt-1 block">{analytics?.active_now || 0}</span>
                </div>
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-400/30">
                  <span className="text-[10px] font-mono text-rose-300 uppercase block">EXITED VISITS</span>
                  <span className="text-2xl font-light text-white mt-1 block">{analytics?.exited_count || 0}</span>
                </div>
                <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/30">
                  <span className="text-[10px] font-mono text-sky-300 uppercase block">AVG TIME SPENT</span>
                  <span className="text-2xl font-light text-white mt-1 block">{analytics?.avg_duration_sec || 0}s</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h5 className="text-xs font-mono uppercase tracking-wider text-rose-400">
                  EXIT SECTION BREAKDOWN (WHICH SECTION USERS LEAVE FROM)
                </h5>
                {(analytics?.exit_sections || []).length === 0 ? (
                  <p className="text-xs text-zinc-500">No exits recorded yet. Once a visitor closes or switches away from the site tab, their exact exit section appears here.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {analytics.exit_sections.map((item) => (
                      <div key={item.section} className="flex items-center justify-between text-xs p-3 rounded-xl bg-black/40 border border-white/5">
                        <span className="text-white font-medium truncate pr-2">{item.section}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-mono text-[11px] shrink-0">
                          {item.exits} exits
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-xl">
                <div className="px-4 py-3 border-b border-white/10 bg-white/5 text-xs font-mono uppercase text-zinc-300">
                  Exact Visitor Entry & Exit History
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono text-zinc-400 uppercase">
                        <th className="p-3">Visit #</th>
                        <th className="p-3">Entered Site At</th>
                        <th className="p-3">Exited Site At</th>
                        <th className="p-3">Time Spent</th>
                        <th className="p-3">Exit Section</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {(analytics?.visitor_logs || []).length === 0 ? (
                        <tr>
                          <td colSpan="6" className="p-6 text-center text-zinc-400">No visitor logs recorded yet.</td>
                        </tr>
                      ) : (
                        analytics.visitor_logs.map((v) => (
                          <tr key={v.id} className="hover:bg-white/5">
                            <td className="p-3 font-mono text-zinc-400">#{v.id}</td>
                            <td className="p-3 font-mono text-emerald-300">{v.entered_at}</td>
                            <td className="p-3 font-mono text-rose-300">{v.exited_at || '—'}</td>
                            <td className="p-3 font-mono text-white">{v.duration_sec > 0 ? `${v.duration_sec}s` : 'Active'}</td>
                            <td className="p-3 text-sky-300 font-medium">{v.exit_section}</td>
                            <td className="p-3 font-mono">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] border ${
                                v.status === 'ACTIVE'
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                                  : 'bg-zinc-500/15 text-zinc-300 border-zinc-400/30'
                              }`}>
                                {v.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-medium text-white">Area Concierge & Email Messages</h4>
                  <p className="text-xs text-zinc-400">
                    Direct messages sent by visitors to specific area dealership emails (Madurai, Chennai, Coimbatore, etc.).
                  </p>
                </div>
                <span className="text-xs font-mono text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-400/20">
                  {inquiries.length} Messages
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        <th className="p-3.5">Ref Code</th>
                        <th className="p-3.5">Target Area & Email</th>
                        <th className="p-3.5">Customer</th>
                        <th className="p-3.5">Message</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {inquiries.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="p-8 text-center text-zinc-400">
                            No direct area messages yet. Visitors can click any Atelier Email in the Dealers section to send a message!
                          </td>
                        </tr>
                      ) : (
                        inquiries.map((inq) => (
                          <tr key={inq.inquiry_code} className="hover:bg-white/5">
                            <td className="p-3.5 font-mono text-sky-400 font-semibold">{inq.inquiry_code}</td>
                            <td className="p-3.5">
                              <span className="text-white font-medium block">{inq.dealership_city || inq.dealership_name}</span>
                              <span className="text-[11px] font-mono text-sky-300 block">{inq.dealership_email}</span>
                            </td>
                            <td className="p-3.5">
                              <span className="text-white block">{inq.customer_name}</span>
                              <span className="text-[11px] font-mono text-zinc-400 block">{inq.customer_email}</span>
                              {inq.customer_phone && <span className="text-[10px] font-mono text-zinc-500 block">{inq.customer_phone}</span>}
                            </td>
                            <td className="p-3.5 max-w-xs">
                              <span className="text-zinc-200 font-medium block">{inq.subject}</span>
                              <span className="text-zinc-400 text-[11px] line-clamp-2">{inq.message}</span>
                            </td>
                            <td className="p-3.5 font-mono">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] border ${
                                inq.status === 'REPLIED'
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                                  : 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                              }`}>
                                {inq.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-right">
                              {inq.status !== 'REPLIED' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateInquiryStatus(inq.inquiry_code, 'REPLIED')}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-[10px] font-mono cursor-pointer"
                                >
                                  MARK REPLIED
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dealerships' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-medium text-white">Flagship Ateliers & Area Showrooms (No-Code CMS)</h4>
                  <p className="text-xs text-zinc-400">
                    Add new showrooms, upload showroom photos, or update area emails, phone numbers, and addresses.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setIsNewDealer(true);
                    setEditingDealer({
                      name: '',
                      city: '',
                      address: '',
                      phone: '+91 452 000 0000',
                      email: '',
                      type: 'Flagship Atelier',
                      hours: 'Mon - Sun: 09:30 AM - 08:00 PM',
                      image: '/images/dealers/madurai_atelier.jpg',
                      features: 'VIP Lounge, M Performance Studio, Test Track',
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD NEW ATELIER</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dealers.map((d) => {
                  const isMadurai = d.city?.includes('Madurai');
                  return (
                    <div
                      key={d.id}
                      className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                        isMadurai
                          ? 'border-amber-400/60 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                          : 'border-white/10 bg-white/5'
                      }`}
                    >
                      <div className="h-28 bg-black relative">
                        <img
                          src={d.image || '/images/dealers/madurai_atelier.jpg'}
                          alt={d.name}
                          className="w-full h-full object-cover"
                        />
                        {isMadurai && (
                          <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-amber-500/90 text-black font-bold text-[9px] font-mono">
                            SOUTH INDIA HQ
                          </span>
                        )}
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <span className={`text-[10px] font-mono uppercase tracking-widest ${isMadurai ? 'text-amber-400 font-bold' : 'text-sky-400'}`}>
                            {d.city}
                          </span>
                          <h5 className="text-sm font-semibold text-white mt-0.5">{d.name}</h5>
                          <div className="space-y-1 text-xs text-zinc-400 font-light mt-2">
                            <div className="flex items-start space-x-1.5">
                              <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{d.address}</span>
                            </div>
                            <div className="text-[11px] font-mono text-zinc-300">Phone: {d.phone}</div>
                            <div className="text-[11px] font-mono text-sky-300 truncate">Email: {d.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick();
                              setIsNewDealer(false);
                              setEditingDealer({
                                ...d,
                                features: Array.isArray(d.features) ? d.features.join(', ') : '',
                              });
                            }}
                            className="flex-1 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-black font-mono text-[11px] font-semibold flex items-center justify-center space-x-1 transition-all cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>EDIT / PHOTO</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDealer(d.id, d.name)}
                            className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500 text-rose-300 hover:text-white transition-all cursor-pointer"
                            title="Delete atelier"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-xs space-y-2">
            <div className="flex items-center space-x-2 text-sky-400 font-semibold font-mono">
              <Database className="w-4 h-4" />
              <span>TERMINAL COMMAND TO VIEW SQLITE DATABASE:</span>
            </div>
            <p className="text-zinc-300">
              You can also inspect all tables (Bookings with Madurai data, 360 Studio specs, Subscribers) in terminal anytime:
            </p>
            <div className="p-2.5 rounded-lg bg-black/60 font-mono text-[11px] text-sky-300 select-all border border-white/10">
              bun run view-db
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-white/10 bg-black/60 flex items-center justify-between shrink-0">
          <span className="text-xs text-zinc-400 font-mono">
            {activeTab === 'bookings'
              ? `Showing ${filteredBookings.length} of ${bookings.length} test drive bookings`
              : activeTab === 'exact_specs'
              ? `Showing ${filteredExactSpecs.length} of ${exactSpecs.length} custom exact spec reservations`
              : activeTab === 'fleet'
              ? `Managing ${cars.length} BMW vehicles in SQLite`
              : activeTab === 'inquiries'
              ? `Showing ${inquiries.length} area concierge messages`
              : activeTab === 'configurations'
              ? `Showing ${filteredConfigs.length} of ${configurations.length} 360 studio builds`
              : activeTab === 'subscribers'
              ? `Showing ${filteredSubs.length} of ${subscribers.length} newsletter subscribers`
              : `Managing ${dealers.length} flagship experience centers`}
          </span>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            EXIT ADMIN PORTAL
          </button>
        </div>
      </div>

      {/* VEHICLE CMS EDITOR MODAL */}
      {editingCar && (
        <div
          onClick={() => setEditingCar(null)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveCar}
            className="w-full max-w-2xl bg-[#0b0e14] border border-white/15 rounded-3xl p-6 space-y-4 text-xs my-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-base font-semibold text-white">
                {isNewCar ? 'Add New BMW Vehicle' : `Edit Vehicle: ${editingCar.model_name}`}
              </h4>
              <button type="button" onClick={() => setEditingCar(null)} className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Easy Document-Style Image Upload */}
            <div className="p-4 rounded-2xl bg-white/5 border border-dashed border-sky-400/40 flex flex-col sm:flex-row items-center gap-4">
              <img
                src={editingCar.hero_image || '/images/bmw_models/bmw-m4-coupe.jpg'}
                alt="Preview"
                className="w-32 h-20 object-cover rounded-xl border border-white/10 bg-black shrink-0"
              />
              <div className="flex-1 space-y-2">
                <span className="font-mono uppercase text-[10px] text-sky-400 block">
                  CAR PHOTO (UPLOAD LIKE A DOCUMENT)
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-semibold cursor-pointer inline-flex items-center space-x-1.5 transition-all">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Choose Image File'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUploadImage(file, (url) => setEditingCar({ ...editingCar, hero_image: url }));
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setEditingCar({ ...editingCar, hero_image: '/images/bmw_models/bmw-m4-coupe.jpg' })}
                    className="px-3 py-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-zinc-300 hover:text-rose-300 border border-white/10 cursor-pointer"
                  >
                    Reset Image
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Model Name *</label>
                <input
                  type="text"
                  required
                  value={editingCar.model_name}
                  onChange={(e) => setEditingCar({ ...editingCar, model_name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Price / Rate *</label>
                <input
                  type="text"
                  required
                  value={editingCar.price}
                  onChange={(e) => setEditingCar({ ...editingCar, price: e.target.value })}
                  placeholder="e.g. $79,100"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-emerald-400/40 text-emerald-300 font-mono font-bold"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Category</label>
                <select
                  value={editingCar.category}
                  onChange={(e) => setEditingCar({ ...editingCar, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white"
                >
                  <option value="Sedan">Sedan</option>
                  <option value="SUVs">SUVs</option>
                  <option value="Coupes & Roadsters">Coupes & Roadsters</option>
                  <option value="Electric Vehicles">Electric Vehicles</option>
                </select>
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Series</label>
                <input
                  type="text"
                  value={editingCar.series}
                  onChange={(e) => setEditingCar({ ...editingCar, series: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Power (HP)</label>
                <input
                  type="number"
                  value={editingCar.power_hp}
                  onChange={(e) => setEditingCar({ ...editingCar, power_hp: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">0–100 km/h</label>
                <input
                  type="text"
                  value={editingCar.acceleration}
                  onChange={(e) => setEditingCar({ ...editingCar, acceleration: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Badge</label>
                <input
                  type="text"
                  value={editingCar.badge || ''}
                  onChange={(e) => setEditingCar({ ...editingCar, badge: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div className="flex items-center space-x-4 pt-4">
                <label className="flex items-center space-x-2 text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingCar.is_m)}
                    onChange={(e) => setEditingCar({ ...editingCar, is_m: e.target.checked })}
                  />
                  <span>BMW M Model</span>
                </label>
                <label className="flex items-center space-x-2 text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingCar.is_electric)}
                    onChange={(e) => setEditingCar({ ...editingCar, is_electric: e.target.checked })}
                  />
                  <span>Electric (BMW i)</span>
                </label>
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Tagline / Description</label>
              <input
                type="text"
                value={editingCar.tagline || ''}
                onChange={(e) => setEditingCar({ ...editingCar, tagline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-2 border-t border-white/10">
              <button type="button" onClick={() => setEditingCar(null)} className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 hover:text-white cursor-pointer">
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingCms}
                className="px-6 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold uppercase tracking-wider cursor-pointer"
              >
                {savingCms ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ATELIER / DEALER CMS EDITOR MODAL */}
      {editingDealer && (
        <div
          onClick={() => setEditingDealer(null)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveDealer}
            className="w-full max-w-xl bg-[#0b0e14] border border-white/15 rounded-3xl p-6 space-y-4 text-xs my-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-base font-semibold text-white">
                {isNewDealer ? 'Add New BMW Atelier / Area' : `Edit Atelier: ${editingDealer.name}`}
              </h4>
              <button type="button" onClick={() => setEditingDealer(null)} className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-dashed border-sky-400/40 flex flex-col sm:flex-row items-center gap-4">
              <img
                src={editingDealer.image || '/images/dealers/madurai_atelier.jpg'}
                alt="Showroom Preview"
                className="w-32 h-20 object-cover rounded-xl border border-white/10 bg-black shrink-0"
              />
              <div className="flex-1 space-y-2">
                <span className="font-mono uppercase text-[10px] text-sky-400 block">
                  SHOWROOM PHOTO (UPLOAD LIKE A DOCUMENT)
                </span>
                <label className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-semibold cursor-pointer inline-flex items-center space-x-1.5 transition-all">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingImage ? 'Uploading...' : 'Choose Showroom Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleUploadImage(file, (url) => setEditingDealer({ ...editingDealer, image: url }));
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Showroom Name *</label>
                <input
                  type="text"
                  required
                  value={editingDealer.name}
                  onChange={(e) => setEditingDealer({ ...editingDealer, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">City / Area *</label>
                <input
                  type="text"
                  required
                  value={editingDealer.city}
                  onChange={(e) => setEditingDealer({ ...editingDealer, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Area Concierge Email *</label>
                <input
                  type="email"
                  required
                  value={editingDealer.email}
                  onChange={(e) => setEditingDealer({ ...editingDealer, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-sky-400/40 text-sky-300 font-mono"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Phone</label>
                <input
                  type="text"
                  value={editingDealer.phone}
                  onChange={(e) => setEditingDealer({ ...editingDealer, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] text-zinc-400 uppercase block mb-1">Full Address *</label>
              <input
                type="text"
                required
                value={editingDealer.address}
                onChange={(e) => setEditingDealer({ ...editingDealer, address: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-2 border-t border-white/10">
              <button type="button" onClick={() => setEditingDealer(null)} className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 hover:text-white cursor-pointer">
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingCms}
                className="px-6 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold uppercase tracking-wider cursor-pointer"
              >
                {savingCms ? 'Saving...' : 'Save Atelier'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

