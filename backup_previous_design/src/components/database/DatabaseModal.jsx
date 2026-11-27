  import React, { useState, useEffect } from 'react';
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
} from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export default function DatabaseModal({ isOpen, onClose, adminPasscode = 'admin123' }) {
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'configurations' | 'subscribers' | 'dealerships'
  const [bookings, setBookings] = useState([]);
  const [configurations, setConfigurations] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [dealers, setDealers] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'PENDING' | 'CONFIRMED' | 'CANCELLED'
  const [cityFilter, setCityFilter] = useState('ALL'); // 'ALL' | 'Madurai' | 'Chennai' | ...

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [healthRes, bookingsRes, configsRes, subsRes, dealersRes] = await Promise.all([
        fetch('/api/health'),
        fetch('/api/bookings'),
        fetch('/api/configurations'),
        fetch('/api/newsletter'),
        fetch('/api/dealers'),
      ]);

      if (healthRes.ok) {
        const d = await healthRes.json();
        setMetrics(d.metrics);
      }
      if (bookingsRes.ok) {
        const d = await bookingsRes.json();
        setBookings(d.data || []);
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
    } catch (err) {
      console.error('Error fetching database telemetry:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    if (isOpen) {
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      if (window.__lenis) window.__lenis.stop();

      Promise.all([
        fetch('/api/health').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/bookings').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/configurations').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/newsletter').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/dealers').then((r) => (r.ok ? r.json() : null)),
      ]).then(([healthData, bookingsData, configsData, subsData, dealersData]) => {
        if (!ignore) {
          if (healthData?.metrics) setMetrics(healthData.metrics);
          if (bookingsData?.data) setBookings(bookingsData.data);
          if (configsData?.data) setConfigurations(configsData.data);
          if (subsData?.data) setSubscribers(subsData.data);
          if (dealersData?.data) setDealers(dealersData.data);
        }
      }).catch((err) => {
        console.error('Error loading database tables:', err);
      });
    } else {
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    }

    return () => {
      ignore = true;
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Admin status update in SQLite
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
      } else {
        alert(data.error || 'Failed to update booking status.');
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Network error communicating with SQLite server.');
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = bookings.filter((b) => b.status === 'PENDING').length;
  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMED').length;
  const cancelledCount = bookings.filter((b) => b.status === 'CANCELLED').length;

  // Filter Bookings by Status, City & Search Query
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

  // Filter Studio Configurations by Search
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

  // Filter Subscribers by Search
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
        {/* Top Header */}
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

        {/* Navigation Tabs (Bookings, 360 Studio Specs, Subscribers, Dealerships) */}
        <div className="px-6 py-3 border-b border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-2">
            <button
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
              <span>ATELIERS & MADURAI ({dealers.length || 9})</span>
            </button>
          </div>

          {/* Search Box */}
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

        {/* Main Content Area */}
        <div
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          className="p-6 sm:p-8 overflow-y-auto flex-1 overscroll-contain space-y-6"
        >
          {/* TAB 1: BOOKINGS & TEST DRIVE HANDOVERS */}
          {activeTab === 'bookings' && (
            <div className="space-y-6">
              {/* Telemetry Metrics Bar */}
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

              {/* Status & City Filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Status Tabs */}
                <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-white/5 border border-white/10 self-start">
                  <button
                    onClick={() => setStatusFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'ALL' ? 'bg-sky-500 text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    ALL ({bookings.length})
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
                    onClick={() => setStatusFilter('CONFIRMED')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all cursor-pointer ${
                      statusFilter === 'CONFIRMED' ? 'bg-emerald-500 text-black font-semibold' : 'text-emerald-400 hover:text-emerald-300'
                    }`}
                  >
                    CONFIRMED ({confirmedCount})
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

                {/* City Filter Dropdown */}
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

              {/* Bookings Table with Dedicated Granular Columns */}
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
                              {b.status === 'CONFIRMED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono font-medium">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                  <span>CONFIRMED</span>
                                </span>
                              ) : b.status === 'CANCELLED' ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-red-500/15 text-red-300 border border-red-400/30 text-[10px] font-mono font-medium">
                                  <XCircle className="w-3 h-3 text-red-400" />
                                  <span>CANCELLED</span>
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
                                    onClick={() => handleUpdateStatus(b.booking_code, 'CONFIRMED')}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-[11px] font-mono transition-all cursor-pointer shadow-sm flex items-center space-x-1"
                                    title="Approve and confirm reservation"
                                  >
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>APPROVE</span>
                                  </button>
                                  <button
                                    onClick={() => handleUpdateStatus(b.booking_code, 'CANCELLED')}
                                    className="px-2.5 py-1 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white font-medium text-[11px] font-mono transition-all cursor-pointer border border-red-500/30"
                                    title="Reject reservation"
                                  >
                                    REJECT
                                  </button>
                                </div>
                              ) : b.status === 'CONFIRMED' ? (
                                <button
                                  onClick={() => handleUpdateStatus(b.booking_code, 'CANCELLED')}
                                  className="px-2.5 py-1 rounded-lg border border-white/10 hover:border-red-500/40 hover:bg-red-500/10 text-zinc-400 hover:text-red-300 text-[11px] font-mono transition-all cursor-pointer"
                                  title="Cancel confirmation"
                                >
                                  CANCEL BOOKING
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleUpdateStatus(b.booking_code, 'CONFIRMED')}
                                  className="px-2.5 py-1 rounded-lg border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/10 text-zinc-400 hover:text-emerald-300 text-[11px] font-mono transition-all cursor-pointer"
                                  title="Re-open confirmation"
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

          {/* TAB 2: 360 STUDIO BESPOKE SPECS */}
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

          {/* TAB 3: VIP NEWSLETTER SUBSCRIBERS */}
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

          {/* TAB 4: FLAGSHIP ATELIERS & MADURAI PRESENCE */}
          {activeTab === 'dealerships' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-medium text-white">Flagship Ateliers & South India Sanctuaries</h4>
                  <p className="text-xs text-zinc-400">
                    Verified dealerships in SQLite <code className="text-sky-300 font-mono">dealerships</code> table.
                  </p>
                </div>
                <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-400/20">
                  Madurai Flagship Active
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dealers.map((d) => {
                  const isMadurai = d.city.includes('Madurai');
                  return (
                    <div
                      key={d.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isMadurai
                          ? 'border-amber-400/60 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                          : 'border-white/10 bg-white/5'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-mono uppercase tracking-widest ${isMadurai ? 'text-amber-400 font-bold' : 'text-sky-400'}`}>
                          {d.city}
                        </span>
                        {isMadurai && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[9px] font-mono text-amber-300">
                            SOUTH INDIA HQ
                          </span>
                        )}
                      </div>
                      <h5 className="text-sm font-semibold text-white mb-2">{d.name}</h5>
                      <div className="space-y-1.5 text-xs text-zinc-400 font-light">
                        <div className="flex items-start space-x-1.5">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                          <span>{d.address}</span>
                        </div>
                        <div className="text-[11px] font-mono text-zinc-300">Phone: {d.phone}</div>
                        <div className="text-[11px] font-mono text-zinc-400 truncate">Email: {d.email}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Terminal Guide Tip */}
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

        {/* Modal Bottom Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-black/60 flex items-center justify-between shrink-0">
          <span className="text-xs text-zinc-400 font-mono">
            {activeTab === 'bookings'
              ? `Showing ${filteredBookings.length} of ${bookings.length} reservations`
              : activeTab === 'configurations'
              ? `Showing ${filteredConfigs.length} of ${configurations.length} 360 studio builds`
              : activeTab === 'subscribers'
              ? `Showing ${filteredSubs.length} of ${subscribers.length} newsletter subscribers`
              : `Showing ${dealers.length} flagship experience centers`}
          </span>
          <button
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
    </div>
  );
}
